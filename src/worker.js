const SESSION_COOKIE = "ballers_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days
const PBKDF2_ITERATIONS = 100000;

let schemaReady = false;

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders
    }
  });
}

function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }
  return bytes;
}

function timingSafeEqualHex(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function sha256Hex(input) {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return bytesToHex(new Uint8Array(digest));
}

async function hashPassword(password, saltHex) {
  const saltBytes = hexToBytes(saltHex);
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: saltBytes,
      iterations: PBKDF2_ITERATIONS,
      hash: "SHA-256"
    },
    keyMaterial,
    256
  );
  return bytesToHex(new Uint8Array(bits));
}

function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader) return cookies;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      cookies[key] = decodeURIComponent(val);
    } catch {
      cookies[key] = val;
    }
  }
  return cookies;
}

function sessionCookieHeader(token, maxAge = SESSION_MAX_AGE_SECONDS) {
  return `${SESSION_COOKIE}=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${maxAge}`;
}

function clearSessionCookieHeader() {
  return `${SESSION_COOKIE}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`;
}

async function ensureSchema(db) {
  if (schemaReady) return;
  await db.batch([
    db.prepare(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        password_salt TEXT NOT NULL,
        provider TEXT NOT NULL DEFAULT 'email',
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        last_login_at TEXT NOT NULL DEFAULT (datetime('now'))
      )
    `),
    db.prepare(`
      CREATE TABLE IF NOT EXISTS sessions (
        token_hash TEXT PRIMARY KEY,
        user_id INTEGER NOT NULL,
        expires_at TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `),
    db.prepare(`
      CREATE TABLE IF NOT EXISTS login_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        method TEXT NOT NULL DEFAULT 'email',
        country TEXT,
        logged_in_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `),
    db.prepare(`CREATE INDEX IF NOT EXISTS idx_login_logs_time ON login_logs (logged_in_at DESC)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions (user_id)`)
  ]);
  schemaReady = true;
}

async function createSession(db, userId) {
  const rawBytes = new Uint8Array(32);
  crypto.getRandomValues(rawBytes);
  const rawToken = bytesToHex(rawBytes);
  const tokenHash = await sha256Hex(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000).toISOString();

  await db
    .prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)")
    .bind(tokenHash, userId, expiresAt)
    .run();

  return rawToken;
}

async function getSessionUser(request, db) {
  const cookies = parseCookies(request.headers.get("Cookie"));
  const rawToken = cookies[SESSION_COOKIE];
  if (!rawToken) return null;

  const tokenHash = await sha256Hex(rawToken);
  const row = await db
    .prepare(`
      SELECT u.id, u.name, u.email, s.expires_at
      FROM sessions s
      JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ?
    `)
    .bind(tokenHash)
    .first();

  if (!row) return null;
  if (new Date(row.expires_at).getTime() <= Date.now()) {
    await db.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(tokenHash).run();
    return null;
  }

  return { id: row.id, name: row.name, email: row.email, tokenHash };
}

function logEvent(event, meta = {}) {
  console.log(JSON.stringify({ event, ...meta }));
}

function normalizeEmail(raw) {
  return typeof raw === "string" ? raw.trim().toLowerCase() : "";
}

function isValidEmail(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function handleSignup(request, env) {
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = normalizeEmail(body?.email);
  const password = typeof body?.password === "string" ? body.password : "";

  if (name.length < 2 || name.length > 60) {
    return json({ error: "Please enter a display name (2–60 characters)." }, 400);
  }
  if (!isValidEmail(email)) {
    return json({ error: "Please enter a valid email address." }, 400);
  }
  if (password.length < 6 || password.length > 128) {
    return json({ error: "Password must be at least 6 characters." }, 400);
  }

  const existing = await env.DB.prepare("SELECT id FROM users WHERE email = ?")
    .bind(email)
    .first();
  if (existing) {
    return json({ error: "An account with that email already exists. Please log in." }, 409);
  }

  const saltBytes = new Uint8Array(16);
  crypto.getRandomValues(saltBytes);
  const saltHex = bytesToHex(saltBytes);
  const passwordHash = await hashPassword(password, saltHex);

  const insertUser = await env.DB.prepare(
    "INSERT INTO users (name, email, password_hash, password_salt, provider) VALUES (?, ?, ?, ?, 'email')"
  )
    .bind(name, email, passwordHash, saltHex)
    .run();

  const userId = insertUser.meta.last_row_id;
  const country = request.headers.get("CF-IPCountry") || null;

  await env.DB.prepare(
    "INSERT INTO login_logs (user_id, name, email, method, country) VALUES (?, ?, ?, 'signup', ?)"
  )
    .bind(userId, name, email, country)
    .run();

  const rawToken = await createSession(env.DB, userId);
  logEvent("auth_signup", { userId, country });

  return json(
    { user: { name, email } },
    201,
    { "Set-Cookie": sessionCookieHeader(rawToken) }
  );
}

async function handleLogin(request, env) {
  const body = await request.json().catch(() => null);
  const email = normalizeEmail(body?.email);
  const password = typeof body?.password === "string" ? body.password : "";

  if (!isValidEmail(email) || password.length < 1) {
    return json({ error: "Please enter your email and password." }, 400);
  }

  const user = await env.DB.prepare(
    "SELECT id, name, email, password_hash, password_salt FROM users WHERE email = ?"
  )
    .bind(email)
    .first();

  if (!user) {
    return json({ error: "Invalid email or password." }, 401);
  }

  const candidateHash = await hashPassword(password, user.password_salt);
  if (!timingSafeEqualHex(candidateHash, user.password_hash)) {
    logEvent("auth_login_failed", { userId: user.id });
    return json({ error: "Invalid email or password." }, 401);
  }

  const country = request.headers.get("CF-IPCountry") || null;

  await env.DB.batch([
    env.DB.prepare("UPDATE users SET last_login_at = datetime('now') WHERE id = ?").bind(user.id),
    env.DB.prepare(
      "INSERT INTO login_logs (user_id, name, email, method, country) VALUES (?, ?, ?, 'email', ?)"
    ).bind(user.id, user.name, user.email, country)
  ]);

  const rawToken = await createSession(env.DB, user.id);
  logEvent("auth_login_success", { userId: user.id, country });

  return json(
    { user: { name: user.name, email: user.email } },
    200,
    { "Set-Cookie": sessionCookieHeader(rawToken) }
  );
}

async function handleLogout(request, env) {
  const cookies = parseCookies(request.headers.get("Cookie"));
  const rawToken = cookies[SESSION_COOKIE];
  if (rawToken && env.DB) {
    const tokenHash = await sha256Hex(rawToken);
    await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(tokenHash).run();
  }
  return json({ ok: true }, 200, { "Set-Cookie": clearSessionCookieHeader() });
}

async function handleMe(request, env) {
  const sessionUser = await getSessionUser(request, env.DB);
  if (!sessionUser) {
    return json({ user: null }, 200);
  }
  return json({ user: { name: sessionUser.name, email: sessionUser.email } }, 200);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      if (url.pathname === "/api/auth/google") {
        return json(
          { error: "Google OAuth needs a GOOGLE_CLIENT_ID configured on the Worker. Use Email login for now." },
          501
        );
      }

      if (!env.DB) {
        return json(
          { error: "Database not connected yet. Bind a Cloudflare D1 database named DB in Worker Settings -> Bindings." },
          503
        );
      }

      try {
        await ensureSchema(env.DB);

        if (url.pathname === "/api/signup" && request.method === "POST") {
          return await handleSignup(request, env);
        }
        if (url.pathname === "/api/login" && request.method === "POST") {
          return await handleLogin(request, env);
        }
        if (url.pathname === "/api/logout" && request.method === "POST") {
          return await handleLogout(request, env);
        }
        if (url.pathname === "/api/me" && request.method === "GET") {
          return await handleMe(request, env);
        }

        return json({ error: "Not found" }, 404);
      } catch (err) {
        logEvent("api_error", { path: url.pathname, message: String(err?.message || err) });
        return json({ error: "Server error. Please try again." }, 500);
      }
    }

    return env.ASSETS.fetch(request);
  }
};
