/* ==========================================================================
   Jayson's Completed Demons List
   Data + interactions
   ========================================================================== */

"use strict";

/* ---------- Data ---------- */

const DEMONS = [
  {
    rank: 1, name: "GRIEFER", creator: "vrdr", verifier: "vrdr",
    difficulty: "Insane Demon", diffKey: "insane", official: false, stars: 10, attempts: 2610,
    gddlRank: 2566, tier: 16.38, id: 130811305, gddlId: 130811305, showcase: "GRvr1eU63mA",
    length: "Long", seconds: 71, objects: 57015,
    song: "KzX - Stalemate", songAuthor: "Kayoszx",
    enjoyment: 6.95, ratings: 161, rarity: null,
    blurb: "vrdr's GRIEF-inspired solo Insane Demon, built as a 57k-object nod to GRIEF and set to KzX's \"Stalemate.\""
  },
  {
    rank: 2, name: "Magma Bound", creator: "ScorchVx", verifier: "ScorchVx",
    difficulty: "Insane Demon", diffKey: "insane", official: false, stars: 10, attempts: 1964,
    gddlRank: 2845, tier: 15.78, id: 56568010, gddlId: 56568010, showcase: "B3C6XVjpSJ4",
    length: "Long", seconds: 97, objects: 143879,
    song: "cYsmix - Classic Pursuit", songAuthor: "cysmix",
    enjoyment: 7.86, ratings: 4456, rarity: "Epic",
    blurb: "ScorchVx's Epic-rated 2.1 Insane Demon, a cartoony lava-themed level packed with animated monsters and 143k objects. Set to cYsmix's \"Classic Pursuit.\""
  },
  {
    rank: 3, name: "CraZy II", creator: "DavJT & N R G", verifier: "DavJT",
    difficulty: "Insane Demon", diffKey: "insane", official: false, stars: 10, attempts: 2409,
    gddlRank: 2946, tier: 15.3, id: 47620786, gddlId: 47620786, showcase: "I12UqR76CPk",
    length: "Long", seconds: 86.3, objects: 85128,
    song: "Circus Contraption - Come To The Circus (DirtyPaws Remix)", songAuthor: "dirtypawsofficial",
    enjoyment: 7.37, ratings: 3187, rarity: "Epic",
    blurb: "The middle chapter of the CraZy trilogy. DavJT and N R G packed this 2.1 Insane Demon with wacky art, effects, and a full circus clown boss fight."
  },
  {
    rank: 4, name: "TENDO", creator: "gradientxd, Hadeon7 & Yoonsr", verifier: "Viprin",
    difficulty: "Insane Demon", diffKey: "insane", official: false, stars: 10, attempts: 2973,
    gddlRank: 2985, tier: 15.18, id: 67018065, gddlId: 67018065, showcase: "H0dmFLZkxO0",
    length: "Long", seconds: 65.1, objects: 60755,
    song: "Tendo", songAuthor: "infektdubstep",
    enjoyment: 7.4, ratings: 943, rarity: "Epic",
    blurb: "Epic-rated 2.1 Insane Demon hosted by gradientxd, with gameplay by Hadeon7 and art by Yoonsr. Verified by Viprin and set to infektdubstep's \"Tendo.\""
  },
  {
    rank: 5, name: "CraZy", creator: "DavJT", verifier: "DavJT",
    difficulty: "Hard Demon", diffKey: "hard", official: false, stars: 10, attempts: 1121,
    gddlRank: 3609, tier: 12.86, id: 40945673, gddlId: 40945673, showcase: "g_MP6BENHEs",
    length: "Long", seconds: 79.4, objects: 60223,
    song: "Circus Contraption - Charmed Im Sure (DirtyPaws Remix) (NEW MIX) (Instrumental)", songAuthor: "dirtypawsofficial",
    enjoyment: 6.82, ratings: 4552, rarity: "Epic",
    blurb: "The first chapter of DavJT's CraZy trilogy. An Epic-rated 2.1 Hard Demon set to DirtyPaws's remix of Circus Contraption's \"Charmed I'm Sure.\""
  },
  {
    rank: 6, name: "Jawbreaker", creator: "ZenthicAlpha", verifier: "ZenthicAlpha",
    difficulty: "Hard Demon", diffKey: "hard", official: false, stars: 10, attempts: null,
    gddlRank: 4190, tier: 11.13, id: 6939821, gddlId: 6939821, showcase: "nze1RVN_H5c",
    length: "Long", seconds: 61.5, objects: 10809,
    song: "NK - Jawbreaker", songAuthor: "Rukkus",
    enjoyment: 6.75, ratings: 7609, rarity: null,
    blurb: "ZenthicAlpha's classic Nine Circles-style Hard Demon, built around a relentless wave section and Rukkus's thumping Jawbreaker track."
  },
  {
    rank: 7, name: "HeLL", creator: "Serponge & Shig", verifier: "Serponge",
    difficulty: "Medium Demon", diffKey: "medium", official: false, stars: 10,
    gddlRank: 5206, tier: 8.05, id: 25706351, gddlId: 25706351, showcase: "gTtsrzNUJM8",
    length: "Long", seconds: 72.3, objects: 29995,
    song: "---Accelerate---", songAuthor: "Acid-Notation",
    enjoyment: 6.88, ratings: 5643, rarity: null,
    blurb: "Serponge and Shig's 2.0 Demon Gauntlet finale: Shig built the tricky gameplay, Serponge handled the design, and Acid-Notation's \"Accelerate\" drives the whole run."
  },
  {
    rank: 8, name: "Fear Me", creator: "CrisPy Dash", verifier: "CrisPy Dash",
    difficulty: "Medium Demon", diffKey: "medium", official: false, stars: 10,
    gddlRank: 5840, tier: 6.94, id: 7705437, gddlId: 7705437, showcase: "VcqWWeGgTZU",
    length: "Long", seconds: 60.4, objects: 14340,
    song: "~NK~ Fear Me (NGADm Entry)", songAuthor: "Rukkus",
    enjoyment: 6.15, ratings: 1543, rarity: null,
    blurb: "CrisPy Dash's sky-blue Nine Circles remake from the 1.9/2.0 era, packed with fake-heavy cube and ship sections before the long triple-speed wave gauntlet. Set to Rukkus's \"~NK~ Fear Me (NGADm Entry).\""
  },
  {
    rank: 9, name: "Solar Circles", creator: "D4rkGryf", verifier: "D4rkGryf",
    difficulty: "Medium Demon", diffKey: "medium", official: false, stars: 10,
    gddlRank: 6426, tier: 5.93, id: 10972106, gddlId: 10972106, showcase: "zsdXcOydyAg",
    length: "Long", seconds: 64.6, objects: 12943,
    song: "[J] - Solar Wind", songAuthor: "Jumper",
    enjoyment: 7.27, ratings: 2496, rarity: null,
    blurb: "A bright, solar-themed Medium Demon with flowing circles gameplay and a long, rhythmic second half."
  },
  {
    rank: 10, name: "B", creator: "Motleyorc & ScorchVx", verifier: "Motleyorc",
    difficulty: "Medium Demon", diffKey: "medium", official: false, stars: 10,
    gddlRank: 6535, tier: 5.81, id: 34085027, gddlId: 34085027, showcase: "ohKPqGxotao",
    length: "Long", seconds: 99.1, objects: 90696,
    song: "Beep Beep", songAuthor: "Schtiffles",
    enjoyment: 7.69, ratings: 12223, rarity: "Epic",
    blurb: "Motleyorc and ScorchVx's minimalist masterpiece. Simple black-and-white decoration hides a tricky, memory-heavy layout."
  },
  {
    rank: 11, name: "Deadlocked", creator: "RobTop", verifier: "RobTop",
    difficulty: "Easy Demon", diffKey: "easy", official: true, stars: 10,
    gddlRank: 7177, tier: 4.67, id: 20, gddlId: 3, showcase: "reZj2Xbt05Q",
    length: "Long", seconds: 99, objects: null,
    song: "Deadlocked", songAuthor: "F-777",
    enjoyment: 7.35, ratings: 15645, rarity: null,
    blurb: "The final official level of Geometry Dash 1.9. Dual portals, a monster boss fight, and an iconic F-777 soundtrack make it unforgettable."
  },
  {
    rank: 12, name: "Extinction", creator: "haoN", verifier: "haoN",
    difficulty: "Easy Demon", diffKey: "easy", official: false, stars: 10,
    gddlRank: 7327, tier: 4.22, id: 38427291, gddlId: 38427291, showcase: "JLj4vQz0Yv0",
    length: "Long", seconds: 60.9, objects: 26165,
    song: "Pyrolysis (Original Mix)", songAuthor: "KaixoMusic",
    enjoyment: 6.72, ratings: 3844, rarity: "Epic",
    blurb: "haoN's dark, apocalyptic Easy Demon, driven by fast rhythmic gameplay and a hard-hitting KaixoMusic track."
  },
  {
    rank: 13, name: "Theory of Everything 2", creator: "RobTop", verifier: "RobTop",
    difficulty: "Easy Demon", diffKey: "easy", official: true, stars: 10,
    gddlRank: 8309, tier: 3.06, id: 18, gddlId: 2, showcase: "1YI4oUUiV80",
    length: "Long", seconds: 89, objects: null,
    song: "Theory of Everything 2", songAuthor: "DJ-Nate",
    enjoyment: 7, ratings: 14638, rarity: null,
    blurb: "RobTop's second official demon and the sequel to Theory of Everything, complete with dual sections and a pulsing DJ-Nate soundtrack."
  },
  {
    rank: 14, name: "Clubstep", creator: "RobTop", verifier: "RobTop",
    difficulty: "Easy Demon", diffKey: "easy", official: true, stars: 10,
    gddlRank: 8712, tier: 2.84, id: 14, gddlId: 1, showcase: "gok5ShDXxg4",
    length: "Long", seconds: 86, objects: null,
    song: "Clubstep", songAuthor: "DJ-Nate",
    enjoyment: 6.55, ratings: 16836, rarity: null,
    blurb: "The first official demon in Geometry Dash. A landmark level that taught a generation of players how to ship, UFO, and suffer."
  },
  {
    rank: 15, name: "Blue Hell", creator: "LaZye", verifier: "LaZye",
    difficulty: "Easy Demon", diffKey: "easy", official: false, stars: 10,
    gddlRank: 9691, tier: 1.92, id: 11317271, gddlId: 11317271, showcase: "KAg9xLqoLYc",
    length: "Long", seconds: 59.7, objects: 9873,
    song: "Helix - Archetype", songAuthor: "Helix6",
    enjoyment: 6.15, ratings: 4021, rarity: null,
    blurb: "LaZye's long-running Easy Demon, mixing cube, ship, ball, and wave sections over a driving Helix track."
  },
  {
    rank: 16, name: "iSpyWithMyLittleEye", creator: "Voxicat", verifier: "Voxicat",
    difficulty: "Easy Demon", diffKey: "easy", official: false, stars: 10,
    gddlRank: 9762, tier: 1.87, id: 89886591, gddlId: 89886591, showcase: "Ow7nDnZTbDw",
    length: "Long", seconds: 99.9, objects: 42013,
    song: "BIKE", songAuthor: "tangermusic",
    enjoyment: 7.52, ratings: 11575, rarity: "Epic",
    blurb: "Voxicat's viral 2.1 showcase of transitions and optical illusions, built around a bouncy tangermusic track."
  },
  {
    rank: 17, name: "Speed Racer", creator: "ZenthicAlpha", verifier: "ZenthicAlpha",
    difficulty: "Easy Demon", diffKey: "easy", official: false, stars: 10,
    gddlRank: 9769, tier: 1.87, id: 3543219, gddlId: 3543219, showcase: "KbCbTxerElQ",
    length: "Long", seconds: 65.9, objects: 12756,
    song: "ParagonX9 - Chaoz Impact", songAuthor: "ParagonX9",
    enjoyment: 7.05, ratings: 12111, rarity: null,
    blurb: "ZenthicAlpha's classic speed-focused Easy Demon, built around constant speed portals and ParagonX9's \"Chaoz Impact.\" Includes three coins."
  },
  {
    rank: 18, name: "Impulse", creator: "MrCheeseTigrr", verifier: "MrCheeseTigrr",
    difficulty: "Easy Demon", diffKey: "easy", official: false, stars: 10,
    gddlRank: 9867, tier: 1.81, id: 393159, gddlId: 393159, showcase: "4dXDWCp2NPI",
    length: "Long", seconds: 82.9, objects: 4220,
    song: "Theory of Everything", songAuthor: "DJ-Nate",
    enjoyment: 5.11, ratings: 3259, rarity: null,
    blurb: "MrCheeseTigrr's early demon: a short, punchy level with straightforward gameplay and a catchy DJ-Nate remix."
  },
  {
    rank: 19, name: "Xstep v2", creator: "Neptune", verifier: "Neptune",
    difficulty: "Easy Demon", diffKey: "easy", official: false, stars: 10,
    gddlRank: 9893, tier: 1.79, id: 341613, gddlId: 341613, showcase: "K9rBb0HVvMg",
    length: "Long", seconds: 80.3, objects: 5268,
    song: "xStep", songAuthor: "DJVI",
    enjoyment: 5.9, ratings: 7987, rarity: null,
    blurb: "Neptune's harder remix of the classic Xstep, turning the original into a demon with tighter timings and a faster pace."
  },
  {
    rank: 20, name: "Inferiorem Modum", creator: "iITechnoDashIi", verifier: "iITechnoDashIi",
    difficulty: "Easy Demon", diffKey: "easy", official: false, stars: 10,
    gddlRank: 10005, tier: 1.31, id: 115259677, gddlId: 115259677, showcase: "L6xf9N_08Nk",
    length: "Long", seconds: 87.8, objects: 504,
    song: "Charliux - SpaceCat", songAuthor: "charliux210123",
    enjoyment: 6.75, ratings: 1019, rarity: null,
    blurb: "iITechnoDashIi's Nine Circles-style 2.2 Easy Demon, built from just ~500 objects and a swarm of particle effects. Turn off the \"No custom particles\" setting before playing — the visuals are the whole show."
  },
  {
    rank: 21, name: "iS", creator: "Grenate, Futurism & Tartofrez", verifier: "YakobNugget",
    difficulty: "Easy Demon", diffKey: "easy", official: false, stars: 10,
    gddlRank: 10028, tier: 1.25, id: 65765662, gddlId: 65765662, showcase: "KnN3KxeLku4",
    length: "Long", seconds: 85.4, objects: 84657,
    song: "Aether", songAuthor: "Geoplex",
    enjoyment: 7.02, ratings: 8795, rarity: "Epic",
    blurb: "Epic-rated 2.1 collab between Grenate, Futurism, and Tartofrez, verified by YakobNugget. A long, atmospheric Easy Demon set to Geoplex's \"Aether.\""
  },
  {
    rank: 22, name: "phjork", creator: "cerufiffy", verifier: "cerufiffy",
    difficulty: "Easy Demon", diffKey: "easy", official: false, stars: 10,
    gddlRank: 10078, tier: 1.2, id: 56587109, gddlId: 56587109, showcase: "WocTNHlbf6g",
    length: "Medium", seconds: 57, objects: 50903,
    song: "Cosmic Dolphin", songAuthor: "megawolf77",
    enjoyment: 7.43, ratings: 7511, rarity: null,
    blurb: "cerufiffy's colorful, chaotic Easy Demon, packed with 50k objects and a bouncy Cosmic Dolphin soundtrack."
  },
  {
    rank: 23, name: "Red Alert", creator: "ratliffigd", verifier: "ratliffigd",
    difficulty: "Easy Demon", diffKey: "easy", official: false, stars: 10,
    gddlRank: 10090, tier: 1.19, id: 128665322, gddlId: 128665322, showcase: "yY9KoENQpbs",
    length: "Long", seconds: 68.1, objects: 15033,
    song: "Dr. Phonics - Code Red", songAuthor: "DrPhonics",
    enjoyment: 7.34, ratings: 3136, rarity: null,
    blurb: "ratliffigd's modern Easy Demon with a red-hot color scheme and fast, sync-heavy gameplay."
  },
  {
    rank: 24, name: "Kinemortophobia", creator: "NagromX", verifier: "NagromX",
    difficulty: "Easy Demon", diffKey: "easy", official: false, stars: 10,
    gddlRank: 10110, tier: 1.17, id: 86962653, gddlId: 86962653, showcase: "AbKnAS_km4E",
    length: "Long", seconds: 64.6, objects: 55518,
    song: "cYsmix - Fright March", songAuthor: "cysmix",
    enjoyment: 7.87, ratings: 505, rarity: null,
    blurb: "NagromX's autumn-and-Halloween send-off, a 55k-object Easy Demon with three user coins and cYsmix's \"Fright March\" soundtrack."
  },
  {
    rank: 25, name: "Shiver", creator: "SpKale", verifier: "SpKale",
    difficulty: "Easy Demon", diffKey: "easy", official: false, stars: 10,
    gddlRank: 10119, tier: 1.16, id: 56210242, gddlId: 56210242, showcase: "KOm4M8ic8nk",
    length: "Long", seconds: 79.7, objects: 46504,
    song: "KgZ- Black Snow (Violin Lead)", songAuthor: "KgZ",
    enjoyment: 7.33, ratings: 11565, rarity: null,
    blurb: "SpKale's chilly Easy Demon, featuring violin-driven music and a smooth, rhythmic flow."
  },
  {
    rank: 26, name: "Platinum Adventure", creator: "Jerry Bronze V", verifier: "Jerry4",
    difficulty: "Easy Demon", diffKey: "easy", official: false, stars: 10,
    gddlRank: 10157, tier: 1.13, id: 5904109, gddlId: 5904109, showcase: "DWGGjNnU5CA",
    length: "Long", seconds: 81.3, objects: 11092,
    song: "-Endgame-", songAuthor: "Waterflame",
    enjoyment: 6.13, ratings: 14037, rarity: null,
    blurb: "Jerry Bronze V's old-school demon, remembered for its simple design and nostalgic Waterflame soundtrack."
  },
  {
    rank: 27, name: "Demon Mixed", creator: "RealOggY", verifier: "RealOggY",
    difficulty: "Easy Demon", diffKey: "easy", official: false, stars: 10,
    gddlRank: 10179, tier: 1.11, id: 566659, gddlId: 566659, showcase: "VVh_HkR17kk",
    length: "Long", seconds: 58.4, objects: 2626,
    song: "Time Machine", songAuthor: "Waterflame",
    enjoyment: 5.09, ratings: 8637, rarity: null,
    blurb: "RealOggY's classic mix of early demon gameplay, set to Waterflame's Time Machine."
  },
  {
    rank: 28, name: "Eternal", creator: "YunHaSeu14", verifier: "YunHaSeu14",
    difficulty: "Easy Demon", diffKey: "easy", official: false, stars: 10,
    gddlRank: 10225, tier: 1.05, id: 88494611, gddlId: 88494611, showcase: "Rqg12KDopUo",
    length: "Long", seconds: 88, objects: 79902,
    song: "eternal", songAuthor: "korewakosu",
    enjoyment: 7.67, ratings: 751, rarity: null,
    blurb: "YunHaSeu14's long 2.2 Easy Demon, built around korewakosu's \"eternal\" and a bright, upbeat atmosphere. Its title and description are a simple wish for eternal happiness."
  },
  {
    rank: 29, name: "The Nightmare", creator: "Jax", verifier: "Jax",
    difficulty: "Easy Demon", diffKey: "easy", official: false, stars: 10,
    gddlRank: 10229, tier: 1.04, id: 13519, gddlId: 13519, showcase: "Xl4stg-bsxk",
    length: "Long", seconds: 88.9, objects: 7939,
    song: "Polargeist", songAuthor: "Step",
    enjoyment: 5.86, ratings: 18417, rarity: null,
    blurb: "Jax's legendary first demon and one of the most-played levels in Geometry Dash history. The gateway demon for thousands of players."
  }
];

/* ---------- Derived stats ---------- */

const TOTAL_OBJECTS = DEMONS.reduce((sum, d) => sum + (d.objects || 0), 0);
const TOTAL_SECONDS = DEMONS.reduce((sum, d) => sum + d.seconds, 0);
const AVG_TIER = DEMONS.reduce((sum, d) => sum + d.tier, 0) / DEMONS.length;
const PREFERS_REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Helpers ---------- */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ESCAPES[ch]);

const fmtInt = (value) => Number(value).toLocaleString("en-US");
const fmtTier = (value) => Number(value).toFixed(2);

const DIFFICULTY_RANK = { easy: 0, medium: 1, hard: 2, insane: 3 };
const allowsAttempts = (d) => (DIFFICULTY_RANK[d.diffKey] ?? -1) >= DIFFICULTY_RANK.hard;

function fmtAttempts(d) {
  if (!allowsAttempts(d)) return null;
  return Number.isFinite(d.attempts) ? fmtInt(d.attempts) : "n/a";
}

function fmtDuration(seconds, mode = "round") {
  const total = mode === "floor" ? Math.floor(seconds) : Math.round(seconds);
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  return minutes > 0 ? `${minutes}m ${rest}s` : `${rest}s`;
}

function initials(name) {
  return name
    .replace(/[^A-Za-z0-9 ]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const byRank = (a, b) => a.rank - b.rank;

/* ---------- DOM references ---------- */

const listEl = document.getElementById("demon-list");
const listCountEl = document.getElementById("list-count");
const emptyStateEl = document.getElementById("empty-state");
const searchInput = document.getElementById("search-input");
const searchClear = document.getElementById("search-clear");
const chipsEl = document.getElementById("filter-chips");
const sortSelect = document.getElementById("sort-select");
const randomBtn = document.getElementById("random-btn");
const clearFiltersBtn = document.getElementById("clear-filters");
const statGrid = document.getElementById("stat-grid");
const difficultyBars = document.getElementById("difficulty-bars");
const ladderEl = document.getElementById("ladder");
const ladderReadout = document.getElementById("ladder-readout");
const dialog = document.getElementById("details-dialog");
const dialogContent = document.getElementById("dialog-content");
const dialogClose = document.getElementById("dialog-close");
const toastEl = document.getElementById("toast");
const navToggle = document.getElementById("nav-toggle");
const siteNav = document.getElementById("site-nav");
const backToTop = document.getElementById("back-to-top");
const siteHeader = $(".site-header");

const LADDER_DEFAULT = ladderReadout ? ladderReadout.innerHTML : "";

let activeDifficulty = "All";
let currentSort = "rank";
let toastTimer = null;

/* ---------- List rendering ---------- */

function rowTemplate(d) {
  const official = d.official ? '<span class="official-tag">Official</span>' : "";
  const attempts = fmtAttempts(d);
  return `
    <article class="demon-row" data-rank="${d.rank}" data-diff="${d.diffKey}">
      <button class="row-hit" type="button" data-open="${d.rank}" aria-label="View details for ${esc(d.name)}"></button>
      <div class="row-content">
        <div class="rank">
          <span class="rank-number">#${d.rank}</span>
          <span class="rank-sub">GDDL #${fmtInt(d.gddlRank)}</span>
        </div>
        <div class="level-cell">
          <span class="thumb">
            <span class="thumb-fallback">${esc(initials(d.name))}</span>
            <img src="https://i.ytimg.com/vi/${d.showcase}/mqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer">
          </span>
          <span class="level-text">
            <span class="level-name"><span class="level-name-text">${esc(d.name)}</span>${official}</span>
            <span class="level-meta">ID ${fmtInt(d.id)} &middot; ${d.length} &middot; ${fmtDuration(d.seconds, "floor")}</span>
            <span class="level-mobile-meta">by ${esc(d.creator)} &middot; verified by ${esc(d.verifier)} &middot; ${d.stars} &#9733;</span>
            ${attempts === null ? "" : `<span class="level-mobile-attempts">Jayson's attempts: ${esc(attempts)}</span>`}
          </span>
        </div>
        <div class="creator-cell">${esc(d.creator)}</div>
        <div class="verifier-cell">${esc(d.verifier)}</div>
        <div class="difficulty-cell">
          <span class="pill pill--${d.diffKey}"><span class="pill-dot"></span>${esc(d.difficulty)}</span>
        </div>
        <div class="gddl-cell">
          <span class="gddl-rank">#${fmtInt(d.gddlRank)}</span>
          <span class="gddl-tier">Tier ${fmtTier(d.tier)}</span>
        </div>
        <div class="attempts-cell">${attempts === null ? "" : `<span class="attempts-value${attempts === "n/a" ? " attempts-value--na" : ""}" aria-label="Jayson's attempts: ${esc(attempts)}">${esc(attempts)}</span>`}</div>
        <div class="stars-cell">
          <svg class="icon icon--xs" aria-hidden="true"><use href="#i-star"></use></svg>
          <span>${d.stars}</span>
        </div>
        <div class="actions-cell">
          <a class="row-link" href="https://www.youtube.com/watch?v=${d.showcase}" target="_blank" rel="noopener" aria-label="Watch ${esc(d.name)} showcase">
            <svg class="icon icon--sm" aria-hidden="true"><use href="#i-play"></use></svg>
          </a>
          <svg class="icon icon--sm row-chevron" aria-hidden="true"><use href="#i-chevron"></use></svg>
        </div>
      </div>
    </article>`;
}

function getVisibleDemons() {
  const query = searchInput.value.trim().toLowerCase();

  return DEMONS.filter((d) => {
    if (activeDifficulty !== "All" && d.difficulty !== activeDifficulty) return false;
    if (!query) return true;

    const haystack = [
      d.name,
      d.creator,
      d.verifier,
      d.difficulty,
      d.id,
      d.song,
      d.songAuthor,
      d.gddlRank
    ].join(" ").toLowerCase();

    return haystack.includes(query);
  }).sort((a, b) => {
    if (currentSort === "name") return a.name.localeCompare(b.name);
    return a.rank - b.rank;
  });
}

function renderList() {
  const items = getVisibleDemons();
  listEl.innerHTML = items.map(rowTemplate).join("");
  listCountEl.textContent = `${items.length} ${items.length === 1 ? "entry" : "entries"}`;
  emptyStateEl.hidden = items.length !== 0;
}

function initChipCounts() {
  $$(".chip", chipsEl).forEach((chip) => {
    const difficulty = chip.dataset.difficulty;
    const count = difficulty === "All"
      ? DEMONS.length
      : DEMONS.filter((d) => d.difficulty === difficulty).length;
    const target = $(".chip-count", chip);
    if (target) target.textContent = String(count);
  });
}

/* ---------- Stats ---------- */

function renderStats() {
  const hardest = DEMONS.reduce((best, d) => (d.gddlRank < best.gddlRank ? d : best), DEMONS[0]);
  const stats = [
    {
      label: "Demons completed",
      value: DEMONS.length,
      icon: "i-demon",
      accent: "purple",
      sub: "Every one at 100%"
    },
    {
      label: "Stars earned",
      value: DEMONS.length * 10,
      icon: "i-star",
      accent: "amber",
      sub: "10 per demon"
    },
    {
      label: "Hardest GDDL rank",
      value: hardest.gddlRank,
      prefix: "#",
      comma: true,
      icon: "i-trophy",
      accent: "cyan",
      sub: hardest.name
    },
    {
      label: "Average GDDL tier",
      value: AVG_TIER,
      decimals: 2,
      icon: "i-bolt",
      accent: "pink",
      sub: `Across all ${DEMONS.length}`
    },
    {
      label: "Objects placed",
      value: TOTAL_OBJECTS,
      comma: true,
      icon: "i-grid",
      accent: "green",
      sub: "User-made levels"
    },
    {
      label: "Total level time",
      display: fmtDuration(TOTAL_SECONDS),
      icon: "i-clock",
      accent: "blue",
      sub: "One run each"
    }
  ];

  statGrid.innerHTML = stats.map((stat) => {
    const attrs = [
      stat.decimals ? `data-decimals="${stat.decimals}"` : "",
      stat.prefix ? `data-prefix="${stat.prefix}"` : "",
      stat.comma ? 'data-format="comma"' : ""
    ].filter(Boolean).join(" ");

    const valueMarkup = stat.display
      ? `<strong class="stat-value">${esc(stat.display)}</strong>`
      : `<strong class="stat-value" data-count-to="${stat.value}" ${attrs}>0</strong>`;

    return `
      <article class="stat-card stat-card--${stat.accent}">
        <div class="stat-card-top">
          <span class="stat-icon"><svg class="icon" aria-hidden="true"><use href="#${stat.icon}"></use></svg></span>
          <span class="stat-sub">${esc(stat.sub)}</span>
        </div>
        ${valueMarkup}
        <span class="stat-label">${esc(stat.label)}</span>
      </article>`;
  }).join("");
}

function renderDifficultyBars() {
  const rows = [
    { key: "easy", label: "Easy Demon" },
    { key: "medium", label: "Medium Demon" },
    { key: "hard", label: "Hard Demon" },
    { key: "insane", label: "Insane Demon" }
  ];

  difficultyBars.innerHTML = rows.map((row) => {
    const count = DEMONS.filter((d) => d.diffKey === row.key).length;
    const percent = ((count / DEMONS.length) * 100).toFixed(1);

    return `
      <div class="bar-row">
        <div class="bar-head">
          <span class="bar-label"><span class="bar-dot bar-dot--${row.key}"></span>${row.label}</span>
          <span class="bar-value">${count} <span>&middot; ${percent}%</span></span>
        </div>
        <div class="bar-track">
          <span class="bar-fill bar-fill--${row.key}" style="--w:${percent}%"></span>
        </div>
      </div>`;
  }).join("");
}

/* ---------- Ladder ---------- */

function setLadderReadout(rank) {
  const demon = DEMONS.find((d) => d.rank === rank);
  if (!demon || !ladderReadout) return;

  ladderReadout.innerHTML = `<strong>#${demon.rank} ${esc(demon.name)}</strong><span>Tier ${fmtTier(demon.tier)} &middot; GDDL #${fmtInt(demon.gddlRank)}</span>`;

  $$(".ladder-col", ladderEl).forEach((col) => {
    col.classList.toggle("is-active", Number(col.dataset.open) === rank);
  });
}

function resetLadderReadout() {
  if (!ladderReadout) return;
  ladderReadout.innerHTML = LADDER_DEFAULT;
  $$(".ladder-col", ladderEl).forEach((col) => col.classList.remove("is-active"));
}

function renderLadder() {
  const sorted = [...DEMONS].sort((a, b) => a.gddlRank - b.gddlRank);
  const maxTier = Math.max(...DEMONS.map((d) => d.tier));

  ladderEl.innerHTML = sorted.map((d) => {
    const ratio = (0.08 + (d.tier / maxTier) * 0.92).toFixed(3);

    return `
      <button class="ladder-col" type="button" data-open="${d.rank}" style="--h:${ratio}"
        aria-label="Open ${esc(d.name)}: GDDL tier ${fmtTier(d.tier)}, global rank ${fmtInt(d.gddlRank)}">
        <span class="ladder-bar ladder-bar--${d.diffKey}"></span>
        <span class="ladder-rank">#${d.rank}</span>
      </button>`;
  }).join("");

  $$(".ladder-col", ladderEl).forEach((col) => {
    const rank = Number(col.dataset.open);
    col.addEventListener("mouseenter", () => setLadderReadout(rank));
    col.addEventListener("focus", () => setLadderReadout(rank));
    col.addEventListener("mouseleave", resetLadderReadout);
    col.addEventListener("blur", resetLadderReadout);
  });
}

/* ---------- Detail dialog ---------- */

function dialogTemplate(d) {
  const attempts = fmtAttempts(d);
  const badges = [
    `<span class="pill pill--${d.diffKey}"><span class="pill-dot"></span>${esc(d.difficulty)}</span>`,
    d.official ? '<span class="pill pill--official">Official</span>' : "",
    d.rarity ? `<span class="pill pill--rarity">${esc(d.rarity)}</span>` : "",
    attempts !== null ? `<span class="pill pill--attempts">Jayson's attempts: ${esc(attempts)}</span>` : "",
    `<span class="pill">${d.stars} <svg class="icon icon--xs" aria-hidden="true"><use href="#i-star"></use></svg></span>`
  ].filter(Boolean).join("");

  const stats = [
    ["Level ID", fmtInt(d.id)],
    ["GDDL rank", `#${fmtInt(d.gddlRank)}`],
    ["GDDL tier", fmtTier(d.tier)],
    ["Enjoyment", `${d.enjoyment.toFixed(2)} / 10`],
    ["Stars", String(d.stars)],
    ["Length", `${d.length} &middot; ${fmtDuration(d.seconds, "floor")}`],
    ["Objects", d.objects ? fmtInt(d.objects) : "&mdash;"],
    ["Ratings", fmtInt(d.ratings)]
  ];

  return `
    <div class="dialog-hero">
      <div class="dialog-thumb">
        <img src="https://i.ytimg.com/vi/${d.showcase}/hqdefault.jpg" alt="${esc(d.name)} showcase thumbnail" referrerpolicy="no-referrer">
        <div class="dialog-thumb-overlay"></div>
        <a class="dialog-play" href="https://www.youtube.com/watch?v=${d.showcase}" target="_blank" rel="noopener" aria-label="Watch ${esc(d.name)} showcase">
          <svg class="icon" aria-hidden="true"><use href="#i-play"></use></svg>
        </a>
        <span class="dialog-rank">#${d.rank} on Jayson's list</span>
      </div>
      <div class="dialog-head">
        <div class="dialog-badges">${badges}</div>
        <p class="dialog-kicker">GDDL #${fmtInt(d.gddlRank)} &middot; Tier ${fmtTier(d.tier)}</p>
        <h2 id="dialog-title">${esc(d.name)}</h2>
        <p class="dialog-credit">Created by <strong>${esc(d.creator)}</strong><br>Verified by <strong>${esc(d.verifier)}</strong></p>
        <div class="dialog-actions">
          <a class="btn btn--primary btn--sm" href="https://www.youtube.com/watch?v=${d.showcase}" target="_blank" rel="noopener">
            <svg class="icon icon--sm" aria-hidden="true"><use href="#i-play"></use></svg> Watch showcase
          </a>
          <button class="btn btn--ghost btn--sm" type="button" data-copy="${d.id}">
            <svg class="icon icon--sm" aria-hidden="true"><use href="#i-copy"></use></svg> Copy ID
          </button>
          <a class="btn btn--ghost btn--sm" href="https://gdbrowser.com/${d.id}" target="_blank" rel="noopener">
            <svg class="icon icon--sm" aria-hidden="true"><use href="#i-external"></use></svg> GDBrowser
          </a>
        </div>
      </div>
    </div>

    <div class="dialog-stats">
      ${stats.map(([label, value]) => `
        <div class="dialog-stat">
          <span>${label}</span>
          <strong>${value}</strong>
        </div>`).join("")}
    </div>

    <div class="dialog-body">
      <p class="dialog-desc">${esc(d.blurb)}</p>
      <p class="dialog-song">
        <svg class="icon icon--sm" aria-hidden="true"><use href="#i-music"></use></svg>
        <span><b>${esc(d.song)}</b> &middot; ${esc(d.songAuthor)}</span>
      </p>
      <div class="dialog-footer">
        <a class="text-link" href="https://gdladder.com/level/${d.gddlId}" target="_blank" rel="noopener">
          View on GDDL
          <svg class="icon icon--xs" aria-hidden="true"><use href="#i-external"></use></svg>
        </a>
        <span>${fmtInt(d.ratings)} community ratings</span>
      </div>
    </div>`;
}

function openDemon(rank) {
  const demon = DEMONS.find((d) => d.rank === rank);
  if (!demon) return;

  dialogContent.innerHTML = dialogTemplate(demon);
  document.body.classList.add("dialog-open");

  if (!dialog.open) {
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  window.requestAnimationFrame(() => {
    dialog.focus({ preventScroll: true });
  });

  const shell = $(".dialog-shell", dialog);
  if (shell) shell.scrollTop = 0;
}

function closeDialog() {
  if (dialog.open && typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
  document.body.classList.remove("dialog-open");
}

/* ---------- Clipboard + toast ---------- */

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (error) {
    /* fall through to the legacy path */
  }

  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    area.style.pointerEvents = "none";
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    return copied;
  } catch (error) {
    return false;
  }
}

function showToast(message, tone = "success") {
  const host = dialog.open ? dialog : document.body;
  if (toastEl.parentElement !== host) host.appendChild(toastEl);

  toastEl.classList.toggle("toast--error", tone === "error");
  toastEl.innerHTML = `<svg class="icon icon--sm" aria-hidden="true"><use href="#${tone === "error" ? "i-info" : "i-check"}"></use></svg><span>${esc(message)}</span>`;
  toastEl.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
}

/* ---------- Count-up + reveal ---------- */

function countText(el, value) {
  const decimals = Number(el.dataset.decimals || 0);
  const prefix = el.dataset.prefix || "";
  let text = decimals ? value.toFixed(decimals) : String(Math.round(value));
  if (el.dataset.format === "comma") text = Number(text).toLocaleString("en-US");
  return prefix + text;
}

function animateCount(el) {
  const target = Number(el.dataset.countTo);
  if (!Number.isFinite(target)) return;

  if (PREFERS_REDUCED) {
    el.textContent = countText(el, target);
    return;
  }

  const duration = 1100;
  const start = performance.now();
  let done = false;

  const finish = () => {
    if (done) return;
    done = true;
    el.textContent = countText(el, target);
  };

  function frame(now) {
    if (done) return;
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = countText(el, target * eased);
    if (progress < 1) requestAnimationFrame(frame);
    else finish();
  }

  requestAnimationFrame(frame);
  window.setTimeout(finish, duration + 200);
}

function initCounters() {
  const counters = $$("[data-count-to]");

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCount);
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCount(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.35 });

  counters.forEach((el) => observer.observe(el));
}

function initReveal() {
  if (PREFERS_REDUCED || !("IntersectionObserver" in window)) return;

  const targets = $$(".section-heading, .stat-card, .panel, .about-card, .key-card");
  targets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  targets.forEach((el) => observer.observe(el));

  window.setTimeout(() => {
    targets.forEach((el) => el.classList.add("is-visible"));
  }, 2000);
}

/* ---------- Events ---------- */

function resetFilters() {
  searchInput.value = "";
  searchClear.hidden = true;
  activeDifficulty = "All";
  currentSort = "rank";
  sortSelect.value = "rank";

  $$(".chip", chipsEl).forEach((chip) => {
    chip.classList.toggle("is-active", chip.dataset.difficulty === "All");
  });

  renderList();
}

function handleImageError(event) {
  const image = event.target;
  if (!(image instanceof HTMLImageElement)) return;

  if (image.closest(".dialog-thumb")) {
    if (!image.dataset.fallback) {
      image.dataset.fallback = "1";
      image.src = image.src.replace("/hqdefault.jpg", "/mqdefault.jpg");
    } else {
      image.style.display = "none";
    }
    return;
  }

  image.classList.add("is-broken");
}

function closeNav() {
  siteNav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
}

function initEvents() {
  searchInput.addEventListener("input", () => {
    searchClear.hidden = searchInput.value.length === 0;
    renderList();
  });

  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    searchClear.hidden = true;
    renderList();
    searchInput.focus();
  });

  chipsEl.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;

    activeDifficulty = chip.dataset.difficulty;
    $$(".chip", chipsEl).forEach((item) => {
      item.classList.toggle("is-active", item === chip);
    });
    renderList();
  });

  sortSelect.addEventListener("change", () => {
    currentSort = sortSelect.value;
    renderList();
  });

  randomBtn.addEventListener("click", () => {
    const demon = DEMONS[Math.floor(Math.random() * DEMONS.length)];
    openDemon(demon.rank);
  });

  clearFiltersBtn.addEventListener("click", resetFilters);

  listEl.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open]");
    if (trigger) openDemon(Number(trigger.dataset.open));
  });

  ladderEl.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open]");
    if (trigger) openDemon(Number(trigger.dataset.open));
  });

  listEl.addEventListener("error", handleImageError, true);
  dialogContent.addEventListener("error", handleImageError, true);

  dialogClose.addEventListener("click", closeDialog);

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog();
  });

  dialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    if (toastEl.parentElement === dialog) {
      document.body.appendChild(toastEl);
      toastEl.classList.remove("is-visible");
    }
  });

  dialogContent.addEventListener("click", (event) => {
    const button = event.target.closest("[data-copy]");
    if (!button) return;

    const id = button.dataset.copy;
    copyText(id).then((copied) => {
      showToast(
        copied ? `Level ID ${id} copied to clipboard` : "Could not copy the level ID",
        copied ? "success" : "error"
      );
    });
  });

  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeNav();
  });

  document.addEventListener("click", (event) => {
    if (!siteNav.classList.contains("is-open")) return;
    if (event.target.closest("#site-nav") || event.target.closest("#nav-toggle")) return;
    closeNav();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });

  window.addEventListener("scroll", handleScroll, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: PREFERS_REDUCED ? "auto" : "smooth" });
  });
}

/* ---------- Header / scroll ---------- */

function handleScroll() {
  const y = window.scrollY || window.pageYOffset || 0;
  siteHeader.classList.toggle("is-scrolled", y > 8);
  backToTop.classList.toggle("is-visible", y > 600);
}

/* ---------- Background canvas ---------- */

function initCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const palette = ["139, 92, 246", "34, 211, 238", "244, 114, 182"];
  let width = 0;
  let height = 0;
  let particles = [];
  let resizeTimer = null;

  function buildParticles() {
    const count = Math.max(26, Math.min(70, Math.round((width * height) / 28000)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.7 + 0.6,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: Math.random() * 0.3 + 0.1,
      phase: Math.random() * Math.PI * 2,
      diamond: Math.random() < 0.18
    }));
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildParticles();
  }

  function draw(timestamp = 0) {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const a = particles[i];
      for (let j = i + 1; j < particles.length; j += 1) {
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distance = Math.hypot(dx, dy);
        if (distance >= 120) continue;

        ctx.strokeStyle = `rgba(139, 92, 246, ${0.055 * (1 - distance / 120)})`;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    for (const particle of particles) {
      if (!PREFERS_REDUCED) {
        particle.x += particle.vx;
        particle.y += particle.vy;
      }

      if (particle.x < -24) particle.x = width + 24;
      if (particle.x > width + 24) particle.x = -24;
      if (particle.y < -24) particle.y = height + 24;
      if (particle.y > height + 24) particle.y = -24;

      if (particle.diamond) {
        ctx.save();
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.phase + timestamp * 0.00006);
        ctx.strokeStyle = `rgba(${particle.color}, ${particle.alpha * 0.55})`;
        ctx.lineWidth = 0.8;
        const size = particle.radius * 3.4;
        ctx.strokeRect(-size / 2, -size / 2, size, size);
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particle.color}, ${particle.alpha})`;
        ctx.fill();
      }
    }

    if (!PREFERS_REDUCED) requestAnimationFrame(draw);
  }

  resize();
  if (PREFERS_REDUCED) draw(0);
  else requestAnimationFrame(draw);

  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resize();
      if (PREFERS_REDUCED) draw(0);
    }, 160);
  });
}

/* ---------- Init ---------- */

function init() {
  initChipCounts();
  renderList();
  renderStats();
  renderDifficultyBars();
  renderLadder();
  initEvents();
  initCounters();
  initReveal();
  initCanvas();
  handleScroll();
}

init();



