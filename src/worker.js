const SESSION_COOKIE = "ballers_session";
const OAUTH_STATE_COOKIE = "ballers_oauth_state";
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
        state TEXT,
        district TEXT,
        village_or_town TEXT,
        maps_url TEXT,
        logged_in_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `),
    db.prepare(`
      CREATE TABLE IF NOT EXISTS location_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        name TEXT,
        email TEXT,
        source TEXT NOT NULL DEFAULT 'gps',
        state TEXT,
        district TEXT,
        village_or_town TEXT,
        country TEXT,
        latitude REAL,
        longitude REAL,
        maps_url TEXT,
        recorded_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
      )
    `),
    db.prepare(`CREATE INDEX IF NOT EXISTS idx_login_logs_time ON login_logs (logged_in_at DESC)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS idx_location_logs_time ON location_logs (recorded_at DESC)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions (user_id)`)
  ]);

  // Safely add new columns to existing tables created before this update
  for (const col of ["state TEXT", "district TEXT", "village_or_town TEXT", "maps_url TEXT"]) {
    try {
      await db.prepare(`ALTER TABLE login_logs ADD COLUMN ${col}`).run();
    } catch {}
  }
  for (const col of ["village_or_town TEXT", "maps_url TEXT"]) {
    try {
      await db.prepare(`ALTER TABLE location_logs ADD COLUMN ${col}`).run();
    } catch {}
  }

  // Migrate any existing city values into village_or_town before dropping old columns
  try {
    await db
      .prepare("UPDATE login_logs SET village_or_town = city WHERE village_or_town IS NULL AND city IS NOT NULL")
      .run();
  } catch {}
  try {
    await db
      .prepare("UPDATE location_logs SET village_or_town = city WHERE village_or_town IS NULL AND city IS NOT NULL")
      .run();
  } catch {}

  // Remove deprecated region and city columns cleanly
  for (const table of ["login_logs", "location_logs"]) {
    for (const oldCol of ["region", "city"]) {
      try {
        await db.prepare(`ALTER TABLE ${table} DROP COLUMN ${oldCol}`).run();
      } catch {}
    }
  }

  // Backfill maps_url for any existing rows that already have latitude/longitude
  try {
    await db
      .prepare(
        "UPDATE location_logs SET maps_url = 'https://www.google.com/maps?q=' || latitude || ',' || longitude WHERE maps_url IS NULL AND latitude IS NOT NULL AND longitude IS NOT NULL"
      )
      .run();
  } catch {}

  schemaReady = true;
}

function getCfLocation(request) {
  const cf = request.cf || {};
  const country = request.headers.get("CF-IPCountry") || cf.country || null;
  const state = cf.region || null;
  const villageOrTown = cf.city || null;
  return { country, state, district: null, village_or_town: villageOrTown };
}

function pickGoogleComponent(components, types) {
  for (const type of types) {
    const match = components.find((c) => Array.isArray(c.types) && c.types.includes(type));
    if (match) return match;
  }
  return null;
}

async function reverseGeocodeGoogle(lat, lon, apiKey) {
  try {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${encodeURIComponent(`${lat},${lon}`)}&language=en&key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (data?.status !== "OK" || !Array.isArray(data.results) || data.results.length === 0) {
      return null;
    }

    const components = data.results.flatMap((r) => r.address_components || []);
    const state = pickGoogleComponent(components, ["administrative_area_level_1"])?.long_name || null;
    const district =
      pickGoogleComponent(components, ["administrative_area_level_2", "administrative_area_level_3"])?.long_name || null;
    const villageOrTown =
      pickGoogleComponent(components, ["locality", "sublocality_level_1", "sublocality", "administrative_area_level_3"])?.long_name || null;
    const country = pickGoogleComponent(components, ["country"])?.short_name || null;

    return { state, district, village_or_town: villageOrTown, country };
  } catch {
    return null;
  }
}

async function reverseGeocode(lat, lon, env) {
  if (env?.GOOGLE_MAPS_API_KEY) {
    const googleGeo = await reverseGeocodeGoogle(lat, lon, env.GOOGLE_MAPS_API_KEY);
    if (googleGeo && (googleGeo.state || googleGeo.district || googleGeo.village_or_town)) {
      return googleGeo;
    }
  }

  try {
    const geoUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&zoom=14&accept-language=en`;
    const res = await fetch(geoUrl, {
      headers: {
        "User-Agent": "b-allers-stats/1.0 (https://b-allers.ballknowladge.workers.dev)"
      }
    });
    if (!res.ok) return null;
    const data = await res.json();
    const addr = data?.address || {};
    return {
      state: addr.state || null,
      district: addr.state_district || addr.county || addr.city_district || addr.district || null,
      village_or_town: addr.village || addr.town || addr.suburb || addr.hamlet || addr.municipality || addr.city || null,
      country: addr.country_code ? addr.country_code.toUpperCase() : null
    };
  } catch {
    return null;
  }
}

async function handleSaveLocation(request, env) {
  const body = await request.json().catch(() => null);
  const rawLat = Number(body?.latitude);
  const rawLon = Number(body?.longitude);

  if (!Number.isFinite(rawLat) || !Number.isFinite(rawLon) || rawLat < -90 || rawLat > 90 || rawLon < -180 || rawLon > 180) {
    return json({ error: "Invalid coordinates." }, 400);
  }

  const lat = Math.round(rawLat * 100000) / 100000;
  const lon = Math.round(rawLon * 100000) / 100000;
  const mapsUrl = `https://www.google.com/maps?q=${lat},${lon}`;

  const cfLoc = getCfLocation(request);
  const geo = await reverseGeocode(lat, lon, env);
  const location = {
    state: geo?.state || cfLoc.state || null,
    district: geo?.district || null,
    village_or_town: geo?.village_or_town || cfLoc.village_or_town || null,
    country: geo?.country || cfLoc.country || null,
    mapsUrl
  };

  const sessionUser = await getSessionUser(request, env.DB);
  const userId = sessionUser?.id || null;
  const userName = sessionUser?.name || "Guest";
  const userEmail = sessionUser?.email || null;

  await env.DB.prepare(
    `INSERT INTO location_logs (user_id, name, email, source, state, district, village_or_town, country, latitude, longitude, maps_url)
     VALUES (?, ?, ?, 'gps', ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      userId,
      userName,
      userEmail,
      location.state,
      location.district,
      location.village_or_town,
      location.country,
      lat,
      lon,
      mapsUrl
    )
    .run();

  if (userId) {
    await env.DB.prepare(
      `UPDATE login_logs
       SET state = COALESCE(?, state),
           district = COALESCE(?, district),
           village_or_town = COALESCE(?, village_or_town),
           country = COALESCE(?, country),
           maps_url = ?
       WHERE id = (
         SELECT id FROM login_logs WHERE user_id = ? ORDER BY logged_in_at DESC, id DESC LIMIT 1
       )`
    )
      .bind(location.state, location.district, location.village_or_town, location.country, mapsUrl, userId)
      .run();
  }

  logEvent("location_saved", { userId, state: location.state, district: location.district, village_or_town: location.village_or_town, country: location.country });
  return json({ ok: true, location }, 201);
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
  const loc = getCfLocation(request);

  await env.DB.prepare(
    "INSERT INTO login_logs (user_id, name, email, method, country, state, district, village_or_town) VALUES (?, ?, ?, 'signup', ?, ?, ?, ?)"
  )
    .bind(userId, name, email, loc.country, loc.state, loc.district, loc.village_or_town)
    .run();

  const rawToken = await createSession(env.DB, userId);
  logEvent("auth_signup", { userId, country: loc.country, state: loc.state });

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

  const loc = getCfLocation(request);

  await env.DB.batch([
    env.DB.prepare("UPDATE users SET last_login_at = datetime('now') WHERE id = ?").bind(user.id),
    env.DB.prepare(
      "INSERT INTO login_logs (user_id, name, email, method, country, state, district, village_or_town) VALUES (?, ?, ?, 'email', ?, ?, ?, ?)"
    ).bind(user.id, user.name, user.email, loc.country, loc.state, loc.district, loc.village_or_town)
  ]);

  const rawToken = await createSession(env.DB, user.id);
  logEvent("auth_login_success", { userId: user.id, country: loc.country, state: loc.state });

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

async function handleGoogleStart(request, env, url) {
  if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) {
    return json(
      { error: "Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in Worker Settings → Variables and Secrets to enable Google sign-in." },
      501
    );
  }

  const stateBytes = new Uint8Array(24);
  crypto.getRandomValues(stateBytes);
  const state = bytesToHex(stateBytes);
  const redirectUri = `${url.origin}/api/auth/google/callback`;

  const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  authUrl.searchParams.set("client_id", env.GOOGLE_CLIENT_ID);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", "openid email profile");
  authUrl.searchParams.set("state", state);
  authUrl.searchParams.set("prompt", "select_account");

  return new Response(null, {
    status: 302,
    headers: {
      Location: authUrl.toString(),
      "Set-Cookie": `${OAUTH_STATE_COOKIE}=${encodeURIComponent(state)}; HttpOnly; Secure; SameSite=Lax; Path=/api/auth/google; Max-Age=600`
    }
  });
}

async function handleGoogleCallback(request, env, url) {
  const clearStateCookie = `${OAUTH_STATE_COOKIE}=; HttpOnly; Secure; SameSite=Lax; Path=/api/auth/google; Max-Age=0`;
  const failRedirect = (reason) =>
    new Response(null, {
      status: 302,
      headers: {
        Location: `/?auth_error=${encodeURIComponent(reason)}`,
        "Set-Cookie": clearStateCookie
      }
    });

  if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) {
    return failRedirect("google_not_configured");
  }

  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookies = parseCookies(request.headers.get("Cookie"));
  const savedState = cookies[OAUTH_STATE_COOKIE];

  if (!code || !state || !savedState || !timingSafeEqualHex(state, savedState)) {
    return failRedirect("google_state_invalid");
  }

  const redirectUri = `${url.origin}/api/auth/google/callback`;
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: env.GOOGLE_CLIENT_ID,
      client_secret: env.GOOGLE_CLIENT_SECRET,
      redirect_uri: redirectUri,
      grant_type: "authorization_code"
    })
  });

  if (!tokenRes.ok) {
    logEvent("google_token_error", { status: tokenRes.status });
    return failRedirect("google_token_failed");
  }

  const tokenData = await tokenRes.json();
  const profileRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: { Authorization: `Bearer ${tokenData.access_token}` }
  });

  if (!profileRes.ok) {
    logEvent("google_profile_error", { status: profileRes.status });
    return failRedirect("google_profile_failed");
  }

  const profile = await profileRes.json();
  const email = normalizeEmail(profile.email);
  if (!isValidEmail(email) || !profile.email_verified) {
    return failRedirect("google_email_unverified");
  }

  const displayName = (profile.name || email.split("@")[0] || "User").trim().slice(0, 60);

  let user = await env.DB.prepare("SELECT id, name, email FROM users WHERE email = ?")
    .bind(email)
    .first();

  if (!user) {
    const randomSalt = new Uint8Array(16);
    const randomSecret = new Uint8Array(32);
    crypto.getRandomValues(randomSalt);
    crypto.getRandomValues(randomSecret);
    const saltHex = bytesToHex(randomSalt);
    const placeholderHash = await hashPassword(bytesToHex(randomSecret), saltHex);

    const insert = await env.DB.prepare(
      "INSERT INTO users (name, email, password_hash, password_salt, provider) VALUES (?, ?, ?, ?, 'google')"
    )
      .bind(displayName, email, placeholderHash, saltHex)
      .run();

    user = { id: insert.meta.last_row_id, name: displayName, email };
  } else {
    await env.DB.prepare("UPDATE users SET last_login_at = datetime('now') WHERE id = ?")
      .bind(user.id)
      .run();
  }

  const loc = getCfLocation(request);
  await env.DB.prepare(
    "INSERT INTO login_logs (user_id, name, email, method, country, state, district, village_or_town) VALUES (?, ?, ?, 'google', ?, ?, ?, ?)"
  )
    .bind(user.id, user.name, user.email, loc.country, loc.state, loc.district, loc.village_or_town)
    .run();

  const rawToken = await createSession(env.DB, user.id);
  logEvent("auth_google_success", { userId: user.id, country: loc.country, state: loc.state });

  const headers = new Headers();
  headers.set("Location", "/");
  headers.append("Set-Cookie", clearStateCookie);
  headers.append("Set-Cookie", sessionCookieHeader(rawToken));

  return new Response(null, { status: 302, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      if (url.pathname === "/api/auth/google/status" && request.method === "GET") {
        return json({ enabled: Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET) }, 200);
      }

      if (!env.DB) {
        return json(
          { error: "Database not connected yet. Bind a Cloudflare D1 database named DB in Worker Settings -> Bindings." },
          503
        );
      }

      try {
        await ensureSchema(env.DB);

        if (url.pathname === "/api/auth/google" && request.method === "GET") {
          return await handleGoogleStart(request, env, url);
        }
        if (url.pathname === "/api/auth/google/callback" && request.method === "GET") {
          return await handleGoogleCallback(request, env, url);
        }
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
        if (url.pathname === "/api/location" && request.method === "POST") {
          return await handleSaveLocation(request, env);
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
