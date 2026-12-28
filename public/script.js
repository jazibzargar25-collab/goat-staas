/* Unified Player Database (single source of truth for grid, stats, search, sort & radar) */
const PLAYERS = {
  messi: {
    name: "Lionel Messi",
    short: "Messi",
    img: "messi.jpg",
    badge: "#10 ARG",
    status: "Active",
    worldCupWinner: true,
    uclWinner: true,
    goals: { value: 937, suffix: "", detail: "Official club & Argentina" },
    assists: { value: 420, suffix: "+", detail: "All-time official career" },
    dribbles: { value: 4114, suffix: "", detail: "Completed (tracked since 03/04)" },
    trophies: 45,
    trophiesText: "45",
    european: 4,
    europeanText: "4 UCL",
    worldCups: 1,
    worldCupsText: "1 (2022)",
    ballonDor: 8,
    ballonDorText: "8",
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
    short: "Ronaldo",
    img: "ronaldo.jpg",
    badge: "#7 POR",
    status: "Active",
    worldCupWinner: false,
    uclWinner: true,
    goals: { value: 991, suffix: "", detail: "845 club · 146 Portugal" },
    assists: { value: 263, suffix: "", detail: "226 club · 37 Portugal" },
    dribbles: { value: 1965, suffix: "", detail: "Completed (tracked since 03/04)" },
    trophies: 35,
    trophiesText: "35",
    european: 5,
    europeanText: "5 UCL",
    worldCups: 0,
    worldCupsText: "0",
    ballonDor: 5,
    ballonDorText: "5",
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
    short: "Neymar",
    img: "neymar.jpg",
    badge: "#10 BRA",
    status: "Active",
    worldCupWinner: false,
    uclWinner: true,
    goals: { value: 501, suffix: "", detail: "Official club & Brazil" },
    assists: { value: 296, suffix: "", detail: "Club & ~59 Brazil" },
    dribbles: { value: 3000, suffix: "+", detail: "Est. career (984 Opta top-5 leagues)" },
    trophies: 30,
    trophiesText: "30+",
    european: 2,
    europeanText: "1 UCL · 1 Lib.",
    worldCups: 0,
    worldCupsText: "0",
    ballonDor: 0,
    ballonDorText: "0",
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
    short: "Mbappé",
    img: "mbappe.jpg",
    badge: "#10 FRA",
    status: "Active",
    worldCupWinner: true,
    uclWinner: false,
    goals: { value: 461, suffix: "", detail: "Official club & France" },
    assists: { value: 188, suffix: "", detail: "Official club & France" },
    dribbles: { value: 439, suffix: "+", detail: "Top-flight leagues (since 21/22)" },
    trophies: 22,
    trophiesText: "22",
    european: 0,
    europeanText: "0",
    worldCups: 1,
    worldCupsText: "1 (2018)",
    ballonDor: 0,
    ballonDorText: "0",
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
    short: "Kane",
    img: "kane.jpg",
    badge: "#9 ENG",
    status: "Active",
    worldCupWinner: false,
    uclWinner: false,
    goals: { value: 500, suffix: "+", detail: "Tottenham · Bayern · 93 England" },
    assists: { value: 150, suffix: "+", detail: "Official club & England" },
    dribbles: { value: 160, suffix: "+", detail: "Top-5 leagues (since 21/22)" },
    trophies: 4,
    trophiesText: "4",
    european: 0,
    europeanText: "0",
    worldCups: 0,
    worldCupsText: "0",
    ballonDor: 1,
    ballonDorText: "1 (2026)",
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
    short: "Lewandowski",
    img: "lewandowski.jpg",
    badge: "#9 POL",
    status: "Active",
    worldCupWinner: false,
    uclWinner: true,
    goals: { value: 740, suffix: "+", detail: "Dortmund · Bayern · Barca · Poland" },
    assists: { value: 190, suffix: "+", detail: "Official club & Poland" },
    dribbles: { value: 120, suffix: "+", detail: "Top-5 leagues (since 21/22)" },
    trophies: 24,
    trophiesText: "24+",
    european: 1,
    europeanText: "1 UCL",
    worldCups: 0,
    worldCupsText: "0",
    ballonDor: 0,
    ballonDorText: "0",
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
    short: "Haaland",
    img: "haaland.jpg",
    badge: "#9 NOR",
    status: "Active",
    worldCupWinner: false,
    uclWinner: true,
    portraitClass: "portrait-haaland",
    goals: { value: 300, suffix: "+", detail: "Club & 68+ Norway" },
    assists: { value: 45, suffix: "+", detail: "Official club & Norway" },
    dribbles: { value: 75, suffix: "+", detail: "Top-5 leagues (since 21/22)" },
    trophies: 9,
    trophiesText: "9+",
    european: 1,
    europeanText: "1 UCL",
    worldCups: 0,
    worldCupsText: "0",
    ballonDor: 0,
    ballonDorText: "0",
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
    short: "Vini Jr.",
    img: "vinicius.jpg",
    badge: "#7 BRA",
    status: "Active",
    worldCupWinner: false,
    uclWinner: true,
    goals: { value: 120, suffix: "+", detail: "Flamengo · Real Madrid · Brazil" },
    assists: { value: 85, suffix: "+", detail: "Official club & Brazil" },
    dribbles: { value: 450, suffix: "+", detail: "La Liga tracked + 160+ UCL" },
    trophies: 12,
    trophiesText: "12+",
    european: 2,
    europeanText: "2+ UCL",
    worldCups: 0,
    worldCupsText: "0",
    ballonDor: 0,
    ballonDorText: "0",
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
    short: "Pelé",
    img: "pele.jpg",
    badge: "#10 BRA",
    status: "Legend",
    worldCupWinner: true,
    uclWinner: false,
    goals: { value: 757, suffix: "", detail: "Official FIFA (1,279 incl. friendlies)" },
    assists: { value: 10, suffix: "+", detail: "FIFA World Cup record (club untracked)" },
    dribbles: { value: null, display: "—", detail: "Not tracked in Pelé's era" },
    trophies: 25,
    trophiesText: "25+",
    european: 2,
    europeanText: "2 Lib.",
    worldCups: 3,
    worldCupsText: "3 (Record)",
    ballonDor: 0,
    ballonDorText: "0 (Hon. 2013)",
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

const PLAYER_KEYS = Object.keys(PLAYERS);
const MAX_GOALS = Math.max(...PLAYER_KEYS.map((k) => PLAYERS[k].goals.value));
const MAX_ASSISTS = Math.max(...PLAYER_KEYS.map((k) => PLAYERS[k].assists.value));
const MAX_DRIBBLES = Math.max(...PLAYER_KEYS.map((k) => PLAYERS[k].dribbles.value || 0));

/* Hero Metrics Summary */
const totalGoals = PLAYER_KEYS.reduce((sum, k) => sum + PLAYERS[k].goals.value, 0);
const totalAssists = PLAYER_KEYS.reduce((sum, k) => sum + PLAYERS[k].assists.value, 0);
const totalTrophies = PLAYER_KEYS.reduce((sum, k) => sum + PLAYERS[k].trophies, 0);
document.getElementById("metric-players").textContent = String(PLAYER_KEYS.length);
document.getElementById("metric-goals").textContent = `${totalGoals.toLocaleString()}+`;
document.getElementById("metric-assists").textContent = `${totalAssists.toLocaleString()}+`;
document.getElementById("metric-trophies").textContent = `${totalTrophies}+`;

/* Grid, Search, Filter & Sort */
const playersGrid = document.getElementById("players-grid");
const emptyState = document.getElementById("empty-state");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const filterPills = document.querySelectorAll(".filter-pill");

const statsPanel = document.getElementById("stats-panel");
const closeBtn = document.getElementById("close-btn");
const panelPlayerImg = document.getElementById("panel-player-img");
const panelPlayerTag = document.getElementById("panel-player-tag");
const panelPlayerName = document.getElementById("panel-player-name");
const panelCompareBtn = document.getElementById("panel-compare-btn");
const statGoals = document.getElementById("stat-goals");
const statGoalsDetail = document.getElementById("stat-goals-detail");
const statAssists = document.getElementById("stat-assists");
const statAssistsDetail = document.getElementById("stat-assists-detail");
const statDribbles = document.getElementById("stat-dribbles");
const statDribblesDetail = document.getElementById("stat-dribbles-detail");
const barGoals = document.getElementById("bar-goals");
const barAssists = document.getElementById("bar-assists");
const barDribbles = document.getElementById("bar-dribbles");
const primeYears = document.getElementById("prime-years");
const primeClub = document.getElementById("prime-club");
const trophiesTitle = document.getElementById("trophies-title");
const primeHighlights = document.getElementById("prime-highlights");

let currentFilter = "all";
let currentSort = "featured";
let currentSearch = "";
let activePlayer = null;
let animationFrameId = null;

function renderGrid() {
  const query = currentSearch.trim().toLowerCase();
  let keys = PLAYER_KEYS.filter((key) => {
    const p = PLAYERS[key];
    if (query && !p.name.toLowerCase().includes(query) && !p.badge.toLowerCase().includes(query)) {
      return false;
    }
    if (currentFilter === "active") return p.status === "Active";
    if (currentFilter === "worldcup") return p.worldCupWinner;
    if (currentFilter === "ucl") return p.uclWinner;
    return true;
  });

  if (currentSort === "goals") {
    keys.sort((a, b) => PLAYERS[b].goals.value - PLAYERS[a].goals.value);
  } else if (currentSort === "assists") {
    keys.sort((a, b) => PLAYERS[b].assists.value - PLAYERS[a].assists.value);
  } else if (currentSort === "trophies") {
    keys.sort((a, b) => PLAYERS[b].trophies - PLAYERS[a].trophies);
  } else if (currentSort === "dribbles") {
    keys.sort((a, b) => (PLAYERS[b].dribbles.value || -1) - (PLAYERS[a].dribbles.value || -1));
  }

  if (keys.length === 0) {
    playersGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  playersGrid.innerHTML = keys
    .map((key, idx) => {
      const p = PLAYERS[key];
      const isActive = key === activePlayer;
      const dotClass = p.status === "Legend" ? "status-dot legend" : "status-dot";
      const imgClass = p.portraitClass ? `portrait ${p.portraitClass}` : "portrait";
      const gText = `${p.goals.value.toLocaleString()}${p.goals.suffix}`;
      const aText = `${p.assists.value.toLocaleString()}${p.assists.suffix}`;
      return `
        <button
          class="profile-card${isActive ? " active" : ""}"
          type="button"
          data-player="${key}"
          aria-expanded="${String(isActive)}"
          aria-controls="stats-panel"
          style="animation-delay: ${Math.min(idx * 35, 280)}ms"
        >
          <div class="card-top-meta">
            <span class="jersey-badge">${p.badge}</span>
            <span class="status-chip"><span class="${dotClass}"></span>${p.status}</span>
          </div>
          <div class="image-frame">
            <img src="${p.img}" alt="Portrait of ${p.name}" class="${imgClass}" loading="eager" decoding="async" />
          </div>
          <h2 class="name">${p.name}</h2>
          <span class="card-era">Prime: ${p.primeYears}</span>
          <div class="mini-stats">
            <div class="mini-stat"><span class="mini-val">${gText}</span><span class="mini-lbl">Goals</span></div>
            <div class="mini-stat"><span class="mini-val">${aText}</span><span class="mini-lbl">Assists</span></div>
            <div class="mini-stat"><span class="mini-val">${p.trophiesText}</span><span class="mini-lbl">Trophies</span></div>
          </div>
        </button>
      `;
    })
    .join("");

  playersGrid.querySelectorAll("img.portrait").forEach((img) => {
    img.addEventListener("error", function retryOnce() {
      if (this.dataset.retried) return;
      this.dataset.retried = "1";
      const src = this.getAttribute("src");
      if (src) {
        this.src = `${src}?retry=${Date.now()}`;
      }
    });
  });
}

playersGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".profile-card");
  if (!card) return;
  const key = card.dataset.player;
  if (activePlayer === key) {
    hidePanel();
  } else {
    showPlayer(key);
  }
});

searchInput.addEventListener("input", () => {
  currentSearch = searchInput.value;
  renderGrid();
});

sortSelect.addEventListener("change", () => {
  currentSort = sortSelect.value;
  renderGrid();
});

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    filterPills.forEach((el) => el.classList.remove("active"));
    pill.classList.add("active");
    currentFilter = pill.dataset.filter;
    renderGrid();
  });
});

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

  barGoals.style.width = `${Math.round((player.goals.value / MAX_GOALS) * 100)}%`;
  barAssists.style.width = `${Math.round((player.assists.value / MAX_ASSISTS) * 100)}%`;
  barDribbles.style.width = player.dribbles.value
    ? `${Math.round((player.dribbles.value / MAX_DRIBBLES) * 100)}%`
    : "0%";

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

function updateActiveCardHighlight(selectedKey) {
  playersGrid.querySelectorAll(".profile-card").forEach((card) => {
    const isActive = card.dataset.player === selectedKey;
    card.classList.toggle("active", isActive);
    card.setAttribute("aria-expanded", String(isActive));
  });
}

function showPlayer(playerKey) {
  const player = PLAYERS[playerKey];
  if (!player) return;

  const wasClosed = activePlayer === null;
  activePlayer = playerKey;
  updateActiveCardHighlight(playerKey);

  panelPlayerImg.src = player.img;
  panelPlayerImg.alt = player.name;
  panelPlayerTag.textContent = `${player.badge} · ${player.status}`;
  panelPlayerName.textContent = player.name;
  statGoalsDetail.textContent = player.goals.detail;
  statAssistsDetail.textContent = player.assists.detail;
  statDribblesDetail.textContent = player.dribbles.detail;
  primeYears.textContent = player.primeYears;
  primeClub.innerHTML = player.primeClub;
  trophiesTitle.textContent = player.trophiesTitle;
  primeHighlights.innerHTML = player.highlights.map((item) => `<li>${item}</li>`).join("");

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
  updateActiveCardHighlight(null);
  statsPanel.setAttribute("aria-hidden", "true");
  statsPanel.classList.remove("open");

  if (prevKey) {
    const prevCard = playersGrid.querySelector(`.profile-card[data-player="${prevKey}"]`);
    if (prevCard) prevCard.focus();
  }
}

closeBtn.addEventListener("click", hidePanel);
panelCompareBtn.addEventListener("click", () => {
  if (activePlayer) {
    compareP1Select.value = activePlayer;
    compareP2Select.value = activePlayer === "ronaldo" ? "messi" : "ronaldo";
  }
  openCompareModal();
});

renderGrid();

/* 2-Player Head-to-Head Comparison + SVG Radar / Web Graph */
const compareOpenBtn = document.getElementById("compare-open-btn");
const compareModal = document.getElementById("compare-modal");
const compareCloseBtn = document.getElementById("compare-close-btn");
const compareP1Select = document.getElementById("compare-p1");
const compareP2Select = document.getElementById("compare-p2");
const compareSwapBtn = document.getElementById("compare-swap-btn");
const cmpP1Img = document.getElementById("cmp-p1-img");
const cmpP1Name = document.getElementById("cmp-p1-name");
const cmpP2Img = document.getElementById("cmp-p2-img");
const cmpP2Name = document.getElementById("cmp-p2-name");
const compareTbody = document.getElementById("compare-tbody");
const radarSvg = document.getElementById("radar-svg");
const legendP1Name = document.getElementById("legend-p1-name");
const legendP2Name = document.getElementById("legend-p2-name");

function populateCompareDropdowns() {
  const optionsHtml = PLAYER_KEYS
    .map((key) => `<option value="${key}">${PLAYERS[key].name}</option>`)
    .join("");
  compareP1Select.innerHTML = optionsHtml;
  compareP2Select.innerHTML = optionsHtml;
  compareP1Select.value = "messi";
  compareP2Select.value = "ronaldo";
}

function getBigHonorsScore(p) {
  return p.worldCups * 4 + p.european * 1.5 + p.ballonDor * 1.2;
}

function renderRadarChart(p1, p2) {
  const all = Object.values(PLAYERS);
  const maxGoals = Math.max(...all.map((p) => p.goals.value));
  const maxAssists = Math.max(...all.map((p) => p.assists.value));
  const maxDribbles = Math.max(...all.map((p) => p.dribbles.value || 0));
  const maxTrophies = Math.max(...all.map((p) => p.trophies));
  const maxBigHonors = Math.max(...all.map(getBigHonorsScore));
  const maxGA = Math.max(...all.map((p) => p.goals.value + p.assists.value));

  const axes = [
    { label: "Goals", v1: p1.goals.value / maxGoals, v2: p2.goals.value / maxGoals },
    { label: "Assists", v1: p1.assists.value / maxAssists, v2: p2.assists.value / maxAssists },
    {
      label: "Dribbles",
      v1: p1.dribbles.value ? p1.dribbles.value / maxDribbles : 0,
      v2: p2.dribbles.value ? p2.dribbles.value / maxDribbles : 0
    },
    { label: "Trophies", v1: p1.trophies / maxTrophies, v2: p2.trophies / maxTrophies },
    { label: "Big Honors", v1: getBigHonorsScore(p1) / maxBigHonors, v2: getBigHonorsScore(p2) / maxBigHonors },
    {
      label: "G + A",
      v1: (p1.goals.value + p1.assists.value) / maxGA,
      v2: (p2.goals.value + p2.assists.value) / maxGA
    }
  ];

  const cx = 210;
  const cy = 180;
  const radius = 118;
  const levels = [0.25, 0.5, 0.75, 1];
  const n = axes.length;

  function point(i, scale) {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    return [cx + Math.cos(angle) * radius * scale, cy + Math.sin(angle) * radius * scale];
  }

  function polyPoints(values) {
    return values.map((val, i) => point(i, Math.max(0, Math.min(1, val))).map((c) => c.toFixed(1)).join(",")).join(" ");
  }

  const svgParts = [];
  levels.forEach((lvl) => {
    const ringPts = axes.map((_, i) => point(i, lvl).map((c) => c.toFixed(1)).join(",")).join(" ");
    svgParts.push(
      `<polygon points="${ringPts}" fill="none" stroke="rgba(255,255,255,${lvl === 1 ? "0.22" : "0.1"})" stroke-width="1" />`
    );
  });

  axes.forEach((axis, i) => {
    const [x, y] = point(i, 1);
    svgParts.push(
      `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,0.12)" stroke-width="1" />`
    );
    const [lx, ly] = point(i, 1.24);
    svgParts.push(
      `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" fill="#e2e8f0" font-size="12.5" font-weight="700" letter-spacing="0.4">${axis.label}</text>`
    );
  });

  const v2List = axes.map((a) => a.v2);
  const v1List = axes.map((a) => a.v1);
  svgParts.push(`<polygon points="${polyPoints(v2List)}" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2.5" stroke-linejoin="round" />`);
  svgParts.push(`<polygon points="${polyPoints(v1List)}" fill="rgba(228,193,74,0.26)" stroke="#e4c14a" stroke-width="2.5" stroke-linejoin="round" />`);

  v2List.forEach((val, i) => {
    const [x, y] = point(i, Math.max(0, Math.min(1, val)));
    svgParts.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#38bdf8" stroke="#070a10" stroke-width="1.5" />`);
  });
  v1List.forEach((val, i) => {
    const [x, y] = point(i, Math.max(0, Math.min(1, val)));
    svgParts.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#e4c14a" stroke="#070a10" stroke-width="1.5" />`);
  });

  radarSvg.innerHTML = svgParts.join("");
}

function fmtStat(stat) {
  if (stat.value === null) return stat.display || "—";
  return `${stat.value.toLocaleString()}${stat.suffix}`;
}

function renderComparison() {
  const p1 = PLAYERS[compareP1Select.value];
  const p2 = PLAYERS[compareP2Select.value];
  if (!p1 || !p2) return;

  cmpP1Img.src = p1.img;
  cmpP1Img.alt = p1.name;
  cmpP1Name.textContent = p1.short;
  cmpP2Img.src = p2.img;
  cmpP2Img.alt = p2.name;
  cmpP2Name.textContent = p2.short;
  legendP1Name.textContent = p1.name;
  legendP2Name.textContent = p2.name;

  const rows = [
    { label: "Goals", v1: p1.goals.value, v2: p2.goals.value, t1: fmtStat(p1.goals), t2: fmtStat(p2.goals) },
    { label: "Assists", v1: p1.assists.value, v2: p2.assists.value, t1: fmtStat(p1.assists), t2: fmtStat(p2.assists) },
    { label: "Dribbles", v1: p1.dribbles.value, v2: p2.dribbles.value, t1: fmtStat(p1.dribbles), t2: fmtStat(p2.dribbles) },
    {
      label: "Goal Contributions (G+A)",
      v1: p1.goals.value + p1.assists.value,
      v2: p2.goals.value + p2.assists.value,
      t1: (p1.goals.value + p1.assists.value).toLocaleString(),
      t2: (p2.goals.value + p2.assists.value).toLocaleString()
    },
    { label: "Senior Trophies", v1: p1.trophies, v2: p2.trophies, t1: p1.trophiesText, t2: p2.trophiesText },
    { label: "UCL / Libertadores", v1: p1.european, v2: p2.european, t1: p1.europeanText, t2: p2.europeanText },
    { label: "FIFA World Cup", v1: p1.worldCups, v2: p2.worldCups, t1: p1.worldCupsText, t2: p2.worldCupsText },
    { label: "Ballon d'Or", v1: p1.ballonDor, v2: p2.ballonDor, t1: p1.ballonDorText, t2: p2.ballonDorText },
    { label: "Prime Years", v1: null, v2: null, t1: p1.primeYears, t2: p2.primeYears }
  ];

  compareTbody.innerHTML = rows
    .map((row) => {
      const canCompare = row.v1 !== null && row.v2 !== null;
      const p1Wins = canCompare && row.v1 > row.v2;
      const p2Wins = canCompare && row.v2 > row.v1;
      const c1 = p1Wins ? "cmp-win-p1" : "cmp-val";
      const c2 = p2Wins ? "cmp-win-p2" : "cmp-val";
      const v1Html = p1Wins ? `<span class="cmp-badge">${row.t1}</span>` : row.t1;
      const v2Html = p2Wins ? `<span class="cmp-badge">${row.t2}</span>` : row.t2;
      return `<tr><td class="${c1}">${v1Html}</td><td class="cmp-label">${row.label}</td><td class="${c2}">${v2Html}</td></tr>`;
    })
    .join("");

  renderRadarChart(p1, p2);
}

function openCompareModal() {
  renderComparison();
  compareModal.classList.add("open");
  compareModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  compareP1Select.focus();
}

function closeCompareModal() {
  compareModal.classList.remove("open");
  compareModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  compareOpenBtn.focus();
}

populateCompareDropdowns();
compareOpenBtn.addEventListener("click", openCompareModal);
compareCloseBtn.addEventListener("click", closeCompareModal);
compareP1Select.addEventListener("change", renderComparison);
compareP2Select.addEventListener("change", renderComparison);
compareSwapBtn.addEventListener("click", () => {
  const tmp = compareP1Select.value;
  compareP1Select.value = compareP2Select.value;
  compareP2Select.value = tmp;
  renderComparison();
});
compareModal.addEventListener("click", (event) => {
  if (event.target === compareModal) closeCompareModal();
});

/* Cloudflare D1 Authentication UI */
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
  if (!loginOpenBtn.hidden) loginOpenBtn.focus();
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
  if (event.target === loginModal) closeLoginModal();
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
    await syncAllowedLocationIfPresent();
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

const authErrorParam = new URLSearchParams(window.location.search).get("auth_error");
if (authErrorParam) {
  openLoginModal();
  showAuthError("Google sign-in could not be completed. Please try again or use Email login.");
  window.history.replaceState({}, "", window.location.pathname);
}

/* Consent-based Location Permission Dialog (shown on every visit) */
const LOCATION_COORDS_KEY = "ballers_session_coords";
const locationBanner = document.getElementById("location-banner");
const locationAllowBtn = document.getElementById("location-allow-btn");
const locationDenyBtn = document.getElementById("location-deny-btn");

async function sendLocationToServer(latitude, longitude) {
  try {
    const res = await fetch("/api/location", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ latitude, longitude })
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function syncAllowedLocationIfPresent() {
  try {
    const raw = sessionStorage.getItem(LOCATION_COORDS_KEY);
    if (!raw) return;
    const coords = JSON.parse(raw);
    if (Number.isFinite(coords?.latitude) && Number.isFinite(coords?.longitude)) {
      await sendLocationToServer(coords.latitude, coords.longitude);
    }
  } catch {}
}

function initLocationPrompt() {
  if (!locationBanner || !("geolocation" in navigator)) return;
  setTimeout(() => {
    locationBanner.hidden = false;
    locationBanner.removeAttribute("hidden");
  }, 150);
}

locationDenyBtn.addEventListener("click", () => {
  try {
    sessionStorage.removeItem(LOCATION_COORDS_KEY);
  } catch {}
  locationBanner.hidden = true;
});

function showLocationToast(message, isError = false) {
  let toast = document.getElementById("loc-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "loc-toast";
    toast.className = "loc-toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.toggle("loc-toast-error", isError);
  toast.classList.add("show");
  clearTimeout(showLocationToast._timer);
  showLocationToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
}

locationAllowBtn.addEventListener("click", () => {
  locationAllowBtn.disabled = true;
  locationAllowBtn.textContent = "Requesting...";

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude } = pos.coords;
      try {
        sessionStorage.setItem(LOCATION_COORDS_KEY, JSON.stringify({ latitude, longitude }));
      } catch {}
      locationBanner.hidden = true;
      locationAllowBtn.disabled = false;
      locationAllowBtn.textContent = "Allow";
      const saved = await sendLocationToServer(latitude, longitude);
      showLocationToast(
        saved ? "Location saved successfully." : "Could not save location to database.",
        !saved
      );
    },
    (err) => {
      locationBanner.hidden = true;
      locationAllowBtn.disabled = false;
      locationAllowBtn.textContent = "Allow";
      if (err && err.code === 1) {
        try {
          sessionStorage.removeItem(LOCATION_COORDS_KEY);
        } catch {}
        showLocationToast("Location permission blocked by browser or Windows Settings.", true);
      } else if (err && err.code === 3) {
        showLocationToast("Location request timed out. Try again.", true);
      } else {
        showLocationToast("Could not get device location (check Windows Location Services).", true);
      }
    },
    { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
  );
});

initLocationPrompt();

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (compareModal.classList.contains("open")) {
      closeCompareModal();
    } else if (loginModal.classList.contains("open")) {
      closeLoginModal();
    } else if (activePlayer !== null) {
      hidePanel();
    }
  }
});
