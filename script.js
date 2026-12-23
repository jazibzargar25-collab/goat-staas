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
    { el: statGoals, target: player.goals.value, suffix: player.goals.suffix, last: "" },
    { el: statAssists, target: player.assists.value, suffix: player.assists.suffix, last: "" },
    { el: statDribbles, target: player.dribbles.value, suffix: player.dribbles.suffix, last: "" }
  ];

  const duration = 380;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);

    entries.forEach((entry) => {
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

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && activePlayer !== null) {
    hidePanel();
  }
});
