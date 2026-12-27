const PLAYERS = {
  messi: {
    name: "Lionel Messi",
    goals: { value: 937, suffix: "", detail: "Official club & Argentina" },
    assists: { value: 420, suffix: "+", detail: "All-time official career" },
    dribbles: { value: 4114, suffix: "", detail: "Completed (tracked since 03/04)" },
    primeYears: "2011 – 2019",
    primeClub: "FC Barcelona Peak Era",
    trophiesTitle: "Career Trophies (45 Senior)",
    highlights: [
      "<strong>1</strong> FIFA World Cup (2022)",
      "<strong>2</strong> Copa América (2021, 2024) &amp; <strong>1</strong> Finalissima (2022)",
      "<strong>4</strong> UEFA Champions League (2006, 2009, 2011, 2015)",
      "<strong>12</strong> League Titles (10 La Liga, 2 Ligue 1)",
      "<strong>7</strong> Copa del Rey &amp; <strong>3</strong> FIFA Club World Cup",
      "<strong>1</strong> Olympic Gold Medal (2008)",
      "<strong>8</strong> Ballon d'Or &amp; <strong>6</strong> European Golden Shoe"
    ]
  },
  ronaldo: {
    name: "Cristiano Ronaldo",
    goals: { value: 991, suffix: "", detail: "845 club · 146 Portugal" },
    assists: { value: 263, suffix: "", detail: "226 club · 37 Portugal" },
    dribbles: { value: 1965, suffix: "", detail: "Completed (tracked since 03/04)" },
    primeYears: "2011 – 2018",
    primeClub: "Real Madrid Peak Era",
    trophiesTitle: "Career Trophies (35 Senior)",
    highlights: [
      "<strong>1</strong> UEFA Euro (2016) &amp; <strong>1</strong> UEFA Nations League (2019)",
      "<strong>5</strong> UEFA Champions League (2008, 2014, 2016, 2017, 2018)",
      "<strong>7</strong> League Titles (3 Premier League, 2 La Liga, 2 Serie A)",
      "<strong>4</strong> FIFA Club World Cup &amp; <strong>3</strong> UEFA Super Cup",
      "<strong>2</strong> FA Cup, <strong>2</strong> Copa del Rey, <strong>1</strong> Coppa Italia &amp; <strong>2</strong> EFL Cup",
      "<strong>5</strong> Ballon d'Or &amp; <strong>4</strong> European Golden Shoe"
    ]
  },
  neymar: {
    name: "Neymar Jr.",
    goals: { value: 501, suffix: "", detail: "Official club & Brazil" },
    assists: { value: 296, suffix: "", detail: "Club & ~59 Brazil" },
    dribbles: { value: 3000, suffix: "+", detail: "Est. career (984 Opta top-5 leagues)" },
    primeYears: "2014 – 2020",
    primeClub: "FC Barcelona &amp; PSG Peak Era",
    trophiesTitle: "Career Trophies (30+ Senior)",
    highlights: [
      "<strong>1</strong> UEFA Champions League (2015) &amp; <strong>1</strong> Copa Libertadores (2011)",
      "<strong>1</strong> FIFA Confederations Cup (2013) &amp; <strong>1</strong> Olympic Gold Medal (2016)",
      "<strong>8</strong> League Titles (2 La Liga, 5 Ligue 1, 1 Saudi Pro League)",
      "<strong>3</strong> Copa del Rey, <strong>3</strong> Coupe de France &amp; <strong>2</strong> Coupe de la Ligue",
      "<strong>1</strong> Copa do Brasil &amp; <strong>1</strong> FIFA Club World Cup (2015)"
    ]
  },
  mbappe: {
    name: "Kylian Mbappé",
    goals: { value: 461, suffix: "", detail: "Official club & France" },
    assists: { value: 188, suffix: "", detail: "Official club & France" },
    dribbles: { value: 439, suffix: "+", detail: "Top-flight leagues (since 21/22)" },
    primeYears: "2018 – Present",
    primeClub: "PSG &amp; Real Madrid Peak Era",
    trophiesTitle: "Career Trophies (22 Senior)",
    highlights: [
      "<strong>1</strong> FIFA World Cup (2018) &amp; <strong>1</strong> UEFA Nations League (2021)",
      "<strong>7</strong> Ligue 1 Titles (1 Monaco, 6 PSG)",
      "<strong>4</strong> Coupe de France &amp; <strong>2</strong> Coupe de la Ligue",
      "<strong>5</strong> Trophée des Champions",
      "<strong>1</strong> UEFA Super Cup (2024) &amp; <strong>1</strong> FIFA Intercontinental Cup (2024)"
    ]
  },
  kane: {
    name: "Harry Kane",
    goals: { value: 500, suffix: "+", detail: "Tottenham · Bayern · 93 England" },
    assists: { value: 150, suffix: "+", detail: "Official club & England" },
    dribbles: { value: 160, suffix: "+", detail: "Top-5 leagues (since 21/22)" },
    primeYears: "2017 – Present",
    primeClub: "Tottenham &amp; Bayern Munich Peak Era",
    trophiesTitle: "Career Trophies &amp; Major Honors",
    highlights: [
      "<strong>2</strong> Bundesliga (2023–24, 2025–26) — Bayern Munich",
      "<strong>1</strong> DFB-Pokal &amp; <strong>1</strong> DFL-Supercup (2025–26)",
      "<strong>1</strong> Ballon d'Or (2026) &amp; <strong>2</strong> European Golden Shoe (2024, 2026)",
      "<strong>3</strong> Premier League Golden Boot &amp; <strong>1</strong> World Cup Golden Boot (2018)"
    ]
  },
  lewandowski: {
    name: "Robert Lewandowski",
    goals: { value: 740, suffix: "+", detail: "Dortmund · Bayern · Barca · Poland" },
    assists: { value: 190, suffix: "+", detail: "Official club & Poland" },
    dribbles: { value: 120, suffix: "+", detail: "Top-5 leagues (since 21/22)" },
    primeYears: "2015 – 2022",
    primeClub: "Bayern Munich Peak Era",
    trophiesTitle: "Career Trophies &amp; Major Honors",
    highlights: [
      "<strong>1</strong> UEFA Champions League &amp; <strong>1</strong> FIFA Club World Cup (2020)",
      "<strong>10</strong> Bundesliga (2 Dortmund, 8 Bayern)",
      "<strong>4</strong> DFB-Pokal &amp; <strong>1</strong> UEFA Super Cup (2020)",
      "<strong>1</strong> Polish Ekstraklasa &amp; La Liga titles (Barcelona)",
      "<strong>2</strong> The Best FIFA Men's Player (2020, 2021) &amp; <strong>2</strong> Golden Shoe"
    ]
  },
  haaland: {
    name: "Erling Haaland",
    goals: { value: 300, suffix: "+", detail: "Club & 68+ Norway" },
    assists: { value: 45, suffix: "+", detail: "Official club & Norway" },
    dribbles: { value: 75, suffix: "+", detail: "Top-5 leagues (since 21/22)" },
    primeYears: "2022 – Present",
    primeClub: "Manchester City Peak Era",
    trophiesTitle: "Career Trophies &amp; Major Honors",
    highlights: [
      "<strong>1</strong> UEFA Champions League &amp; <strong>1</strong> FIFA Club World Cup (2023)",
      "<strong>1</strong> UEFA Super Cup (2023)",
      "<strong>2+</strong> Premier League &amp; <strong>1</strong> FA Cup (2023)",
      "<strong>2</strong> Austrian Bundesliga, <strong>1</strong> Austrian Cup &amp; <strong>1</strong> DFB-Pokal",
      "Multiple Premier League Golden Boots &amp; Gerd Müller Trophy"
    ]
  },
  vinicius: {
    name: "Vinícius Jr.",
    goals: { value: 120, suffix: "+", detail: "Flamengo · Real Madrid · Brazil" },
    assists: { value: 85, suffix: "+", detail: "Official club & Brazil" },
    dribbles: { value: 450, suffix: "+", detail: "La Liga tracked + 160+ UCL" },
    primeYears: "2021 – Present",
    primeClub: "Real Madrid Peak Era",
    trophiesTitle: "Career Trophies &amp; Major Honors",
    highlights: [
      "<strong>2+</strong> UEFA Champions League (2022 Final winner)",
      "Multiple La Liga &amp; Supercopa de España titles",
      "FIFA Club World Cup &amp; UEFA Super Cup honors",
      "<strong>1</strong> UEFA Champions League Player of the Season",
      "South American U-15 (2015) &amp; U-17 (2017) titles"
    ]
  },
  pele: {
    name: "Pelé",
    goals: { value: 757, suffix: "", detail: "Official FIFA (1,279 incl. friendlies)" },
    assists: { value: 10, suffix: "+", detail: "FIFA World Cup record (club untracked)" },
    dribbles: { value: null, display: "—", detail: "Not tracked in Pelé's era" },
    primeYears: "1958 – 1970",
    primeClub: "Santos &amp; Brazil Peak Era",
    trophiesTitle: "Career Trophies &amp; Major Honors",
    highlights: [
      "<strong>3</strong> FIFA World Cup (1958, 1962, 1970 — all-time record)",
      "<strong>2</strong> Copa Libertadores &amp; <strong>2</strong> Intercontinental Cup (1962, 1963)",
      "<strong>5</strong> Taça Brasil / Série A (1961–1965)",
      "<strong>10</strong> Campeonato Paulista &amp; <strong>3</strong> Torneio Rio-São Paulo",
      "<strong>1</strong> NASL Soccer Bowl (1977) &amp; FIFA Player of the Century"
    ]
  }
};

const cards = document.querySelectorAll(".profile-card");
const statsPanel = document.getElementById("stats-panel");
const closeBtn = document.getElementById("close-btn");

const panelPlayerName = document.getElementById("panel-player-name");
const statGoals = document.getElementById("stat-goals");
const statGoalsDetail = document.getElementById("stat-goals-detail");
const statAssists = document.getElementById("stat-assists");
const statAssistsDetail = document.getElementById("stat-assists-detail");
const statDribbles = document.getElementById("stat-dribbles");
const statDribblesDetail = document.getElementById("stat-dribbles-detail");
const primeYears = document.getElementById("prime-years");
const primeClub = document.getElementById("prime-club");
const trophiesTitle = document.getElementById("trophies-title");
const primeHighlights = document.getElementById("prime-highlights");

let activePlayer = null;
let animationFrameId = null;

function stopAnimation() {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
}

function animateCounters(player) {
  stopAnimation();
  const entries = [
    { el: statGoals, target: player.goals.value, suffix: player.goals.suffix, display: player.goals.display, last: "" },
    { el: statAssists, target: player.assists.value, suffix: player.assists.suffix, display: player.assists.display, last: "" },
    { el: statDribbles, target: player.dribbles.value, suffix: player.dribbles.suffix, display: player.dribbles.display, last: "" }
  ];

  entries.forEach((entry) => {
    if (entry.target === null) {
      entry.el.textContent = entry.display || "—";
    }
  });

  const duration = 380;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);

    entries.forEach((entry) => {
      if (entry.target === null) return;
      const current = Math.round(entry.target * eased);
      const text = current.toLocaleString() + (progress === 1 ? entry.suffix : "");
      if (text !== entry.last) {
        entry.last = text;
        entry.el.textContent = text;
      }
    });

    if (progress < 1) {
      animationFrameId = requestAnimationFrame(tick);
    } else {
      animationFrameId = null;
    }
  }

  animationFrameId = requestAnimationFrame(tick);
}

function updateCardStates(selectedKey) {
  cards.forEach((card) => {
    const isActive = card.dataset.player === selectedKey;
    card.classList.toggle("active", isActive);
    card.setAttribute("aria-expanded", String(isActive));
    const hint = card.querySelector(".hint");
    if (hint) {
      hint.textContent = isActive ? "Click to hide" : "Click for stats";
    }
  });
}

function showPlayer(playerKey) {
  const player = PLAYERS[playerKey];
  if (!player) return;

  const wasClosed = activePlayer === null;
  activePlayer = playerKey;
  updateCardStates(playerKey);

  panelPlayerName.textContent = player.name;
  statGoalsDetail.textContent = player.goals.detail;
  statAssistsDetail.textContent = player.assists.detail;
  statDribblesDetail.textContent = player.dribbles.detail;
  primeYears.textContent = player.primeYears;
  primeClub.innerHTML = player.primeClub;
  trophiesTitle.textContent = player.trophiesTitle;
  primeHighlights.innerHTML = player.highlights
    .map((item) => `<li>${item}</li>`)
    .join("");

  statsPanel.setAttribute("aria-hidden", "false");
  statsPanel.classList.add("open");
  animateCounters(player);

  if (wasClosed) {
    requestAnimationFrame(() => {
      statsPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }
}

function hidePanel() {
  stopAnimation();
  const prevKey = activePlayer;
  activePlayer = null;
  updateCardStates(null);
  statsPanel.setAttribute("aria-hidden", "true");
  statsPanel.classList.remove("open");

  if (prevKey) {
    const prevCard = document.querySelector(`.profile-card[data-player="${prevKey}"]`);
    if (prevCard) prevCard.focus();
  }
}

cards.forEach((card) => {
  card.addEventListener("click", () => {
    const key = card.dataset.player;
    if (activePlayer === key) {
      hidePanel();
    } else {
      showPlayer(key);
    }
  });
});

closeBtn.addEventListener("click", hidePanel);

/* Cloudflare D1 authentication UI */
const loginOpenBtn = document.getElementById("login-open-btn");
const userMenu = document.getElementById("user-menu");
const userAvatar = document.getElementById("user-avatar");
const userNameEl = document.getElementById("user-name");
const logoutBtn = document.getElementById("logout-btn");

const loginModal = document.getElementById("login-modal");
const loginCloseBtn = document.getElementById("login-close-btn");
const loginTitle = document.getElementById("login-title");
const tabLogin = document.getElementById("tab-login");
const tabSignup = document.getElementById("tab-signup");
const authForm = document.getElementById("auth-form");
const nameGroup = document.getElementById("name-group");
const authName = document.getElementById("auth-name");
const authEmail = document.getElementById("auth-email");
const authPassword = document.getElementById("auth-password");
const authError = document.getElementById("auth-error");
const authSubmitBtn = document.getElementById("auth-submit-btn");
const googleLoginBtn = document.getElementById("google-login-btn");

let authMode = "login";

function setAuthMode(mode) {
  authMode = mode;
  const isSignup = mode === "signup";
  tabLogin.classList.toggle("active", !isSignup);
  tabLogin.setAttribute("aria-selected", String(!isSignup));
  tabSignup.classList.toggle("active", isSignup);
  tabSignup.setAttribute("aria-selected", String(isSignup));
  nameGroup.hidden = !isSignup;
  loginTitle.textContent = isSignup ? "Create account" : "Log in";
  authSubmitBtn.textContent = isSignup ? "Create account" : "Log in";
  authPassword.setAttribute("autocomplete", isSignup ? "new-password" : "current-password");
  authError.hidden = true;
}

function renderUser(user) {
  if (!user) {
    loginOpenBtn.hidden = false;
    userMenu.hidden = true;
    return;
  }
  const display = (user.name || user.email || "User").trim();
  userNameEl.textContent = display;
  userAvatar.textContent = display.charAt(0).toUpperCase();
  loginOpenBtn.hidden = true;
  userMenu.hidden = false;
}

async function fetchCurrentUser() {
  try {
    const res = await fetch("/api/me", { credentials: "same-origin" });
    if (!res.ok) {
      renderUser(null);
      return;
    }
    const data = await res.json();
    renderUser(data.user || null);
  } catch {
    renderUser(null);
  }
}

function openLoginModal() {
  setAuthMode("login");
  authForm.reset();
  loginModal.classList.add("open");
  loginModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  authEmail.focus();
}

function closeLoginModal() {
  loginModal.classList.remove("open");
  loginModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  authError.hidden = true;
  if (!loginOpenBtn.hidden) {
    loginOpenBtn.focus();
  }
}

function showAuthError(msg) {
  authError.textContent = msg;
  authError.hidden = false;
}

loginOpenBtn.addEventListener("click", openLoginModal);
loginCloseBtn.addEventListener("click", closeLoginModal);
tabLogin.addEventListener("click", () => setAuthMode("login"));
tabSignup.addEventListener("click", () => setAuthMode("signup"));

googleLoginBtn.addEventListener("click", async () => {
  authError.hidden = true;
  try {
    const res = await fetch("/api/auth/google/status");
    const data = await res.json().catch(() => ({}));
    if (data.enabled) {
      window.location.href = "/api/auth/google";
      return;
    }
    showAuthError(
      "Google sign-in isn't enabled yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in Cloudflare Worker Settings → Variables and Secrets (or use Email login below)."
    );
  } catch {
    showAuthError("Could not reach Google sign-in right now. Please use Email login below.");
  }
});

loginModal.addEventListener("click", (event) => {
  if (event.target === loginModal) {
    closeLoginModal();
  }
});

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = authEmail.value.trim();
  const password = authPassword.value;
  const name = authName.value.trim();

  if (authMode === "signup" && name.length < 2) {
    showAuthError("Please enter a display name (at least 2 characters).");
    authName.focus();
    return;
  }
  if (!email || !email.includes("@")) {
    showAuthError("Please enter a valid email address.");
    authEmail.focus();
    return;
  }
  if (password.length < 6) {
    showAuthError("Password must be at least 6 characters.");
    authPassword.focus();
    return;
  }

  authSubmitBtn.disabled = true;
  authSubmitBtn.textContent = authMode === "signup" ? "Creating..." : "Logging in...";
  authError.hidden = true;

  try {
    const endpoint = authMode === "signup" ? "/api/signup" : "/api/login";
    const payload = authMode === "signup" ? { name, email, password } : { email, password };
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      showAuthError(data.error || "Could not complete request. Please try again.");
      return;
    }

    renderUser(data.user);
    closeLoginModal();
  } catch {
    showAuthError("Network error. Please check your connection and try again.");
  } finally {
    authSubmitBtn.disabled = false;
    authSubmitBtn.textContent = authMode === "signup" ? "Create account" : "Log in";
  }
});

logoutBtn.addEventListener("click", async () => {
  try {
    await fetch("/api/logout", { method: "POST", credentials: "same-origin" });
  } catch {}
  renderUser(null);
});

fetchCurrentUser();

/* Show OAuth redirect error cleanly if Google login returned an error */
const authErrorParam = new URLSearchParams(window.location.search).get("auth_error");
if (authErrorParam) {
  openLoginModal();
  showAuthError("Google sign-in could not be completed. Please try again or use Email login.");
  window.history.replaceState({}, "", window.location.pathname);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (loginModal.classList.contains("open")) {
      closeLoginModal();
    } else if (activePlayer !== null) {
      hidePanel();
    }
  }
});
