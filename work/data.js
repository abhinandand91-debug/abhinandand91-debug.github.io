// Data for the work page. Every fact here comes from the CV (assets/cv.pdf) or content.js.
// Edit this file to change games and tools; work.js renders them.
//
// Game fields:
//   group:  "shipped" | "studio" | "indie" | "proto"
//   img:    cover in ../assets/ (null = a styled title card is drawn instead; see TODO list)
//   shots:  real screenshots in img/games/ (shown in the detail view)
//   links:  [label, url] pairs; leave empty for private or unreleased work
(function () {
  const ITCH = "https://xstonecold.itch.io/";
  const GH = "https://github.com/abhinandand91-debug/";

  window.WORK = {
    groups: [
      { id: "shipped", title: "Commercial and shipped games", text: "Live titles I built at studios, on the stores and real-money platforms." },
      { id: "studio", title: "Professional studio projects", text: "Simulation and platform work for studios, not consumer games." },
      { id: "indie", title: "Independent games", text: "Published on my own label. Most are playable in the browser." },
      { id: "proto", title: "Experimental prototypes", text: "Short builds that test one idea. Not released." },
    ],

    // Design and visual work. Only real exported assets; provenance comes from each project's README or CREDITS.
    // Fields: images are in img/design/; game is the id of the game that uses the art.
    design: [
      {
        id: "royal-vault-art", title: "Royal Vault slot art", tool: "Figma AI, finished by hand", category: "Game art",
        game: "royal-vault", cover: "rv-symbols",
        summary: "The full art set for a 1920s art deco slot game: 14 reel symbols, the machine frame, logo, popups, jackpot plaques and seven story backdrops.",
        process: [
          "Generated each asset with Figma AI, then finished it by hand and exported it at game size.",
          "Glow, paylines, light rays and console buttons are drawn in code in Unity, not baked into the art.",
        ],
        images: [
          ["rv-symbols", "The 14 reel symbols"],
          ["rv-ui", "Popups, jackpot plaques, coin, level bar, logo, reel frame"],
          ["rv-machine-bg", "Machine background"],
          ["rv-story-cover", "Story cover"],
          ["rv-story-1", "Story backdrop 1"], ["rv-story-2", "Story backdrop 2"], ["rv-story-3", "Story backdrop 3"],
          ["rv-story-4", "Story backdrop 4"], ["rv-story-5", "Story backdrop 5"], ["rv-story-6", "Story backdrop 6"],
        ],
        note: "Licensed third-party characters used in the game are not shown.",
      },
      {
        id: "bingo-ui-kit", title: "Ultimate Bingo UI kit", tool: "Figma Make", category: "Game UI",
        game: "ultimate-bingo", cover: "bingo-buttons",
        summary: "A production UI kit for a timed bingo game: buttons with pressed states, toggles, tabs, sliders, balls, board cells, HUD, dialogs, power-ups and four screen backgrounds.",
        process: [
          "Generated the kit in Figma Make as 2x PNGs with a 40 px safety gutter.",
          "A Python import tool crops the gutters, rewrites the 9-slice borders for the cropped sprites and makes white versions of 12 glyph icons.",
          "110 sprites in the Unity project, wired into the game's screens.",
        ],
        images: [
          ["bingo-buttons", "Buttons, toggles, tabs, sliders and progress bars"],
          ["bingo-balls-board", "Balls and board cells"],
          ["bingo-hud-icons", "HUD, icons, power-ups and dialogs"],
          ["bingo-bg-menu", "Menu background"], ["bingo-bg-game", "Game background"],
          ["bingo-bg-result", "Result background"], ["bingo-bg-shop", "Shop background"],
        ],
      },
      {
        id: "teen-patti-art", title: "Teen Patti Royale art in code", tool: "Drawn in code (Unity Editor tool)", category: "Procedural art",
        game: "teen-patti", cover: "tp-palette-lobby-figma",
        summary: "None of the art is painted: a Unity Editor tool draws the room, tables, panels, buttons, crown, coins, chips, cards and suits in code, so a look can be compared and changed in seconds.",
        process: [
          "One Editor menu regenerates every sprite; another renders the room and table in every palette side by side.",
          "Felt, rail, lattice and room colours are data, so a new palette is a few lines.",
        ],
        images: [
          ["tp-palette-lobby-figma", "Lobby in the chosen palette"],
          ["tp-palette-table-figma", "Table in the chosen palette"],
          ["tp-lobby-midnight", "Lobby, midnight"], ["tp-table-midnight", "Table, midnight"],
          ["tp-lobby-emerald", "Lobby, emerald"], ["tp-table-emerald", "Table, emerald"],
          ["tp-lobby-cognac", "Lobby, cognac"], ["tp-table-cognac", "Table, cognac"],
          ["tp-lobby-plum", "Lobby, plum"], ["tp-table-plum", "Table, plum"],
          ["tp-lobby-onyx", "Lobby, onyx"], ["tp-table-onyx", "Table, onyx"],
        ],
      },
    ],

    // Public source only. Private repositories are not listed.
    code: [
      { name: "onet-connect-unity-showcase", text: "Onet Connect in Unity 6: pure C# rules, 60 solver-checked levels, code-generated art and effects, tests." },
      { name: "RoyalVault", text: "A 5-reel slot in Unity 6: a plain C# rules engine, plug-in features, a maths analysis window, UI Toolkit console and pay table, two looks." },
      { name: "serverlink-unity", text: "Client connection layer for server-authoritative games: reconnect, session resume, requests applied once, ordered events." },
      { name: "AddrKit", text: "A toolkit on top of Unity Addressables: one-line loading, automatic release, generated keys, analyzer and debug tools." },
      { name: "LiveOpsKit", text: "Editor tools that stop LiveOps and release mistakes: release checker, live-event config validator, time travel clock." },
      { name: "unity-perf-monitor", text: "In-game overlay that names the bottleneck and fails CI when a build gets slower." },
      { name: "Balls99", text: "Neon Drop: a synthwave rhythm brick-breaker for Android and WebGL, with generated sprites." },
      { name: "slot-3x5-unity-showcase", text: "Classic 5-reel 20-payline slot machine in Unity 6: SOLID C#, code-generated art and sound, tests." },
      { name: "slot-3x3-unity-showcase", text: "Classic 3-reel 20-payline slot machine in Unity 6: SOLID C#, code-generated art and sound, tests." },
      { name: "ToneBlaster", text: "Voice-controlled artillery prototype: hum a note to aim, with pitch detection mapped to ground zones." },
      { name: "TheLastLight", text: "The Last Light: Colony Memory, a vertical slice built in Unity." },
      { name: "1947Game", text: "A 2D vertical space shooter built with Unity." },
      { name: "bubble-pip-unity-showcase", text: "Bubble Pip: a bubble shooter with 60 levels, code-drawn sprites and effects, synthesised sound and tests." },
      { name: "maut-ka-kuva-unity-showcase", text: "Maut Ka Kuva: car combat with a plain C# simulation ready for netcode and 669 tests. Licensed car models not included." },
      { name: "ultimate-bingo-unity-showcase", text: "Ultimate Bingo: timed bingo with a pure C# core, layered architecture and 263 tests. Licensed packs not included." },
      { name: "slot-3x5-cocos-showcase", text: "The 5-reel slot ported to Cocos Creator 3.8 in TypeScript, with tests and CI. Licensed art not included." },
    ],

    games: [
      // ── Commercial and shipped ──
      {
        id: "winpatti", group: "shipped", title: "MPL Winpatti", genre: "Real-money multiplayer 3 Card Poker",
        studio: "Mobile Premier League", period: "Feb 2022 – Dec 2024", platform: "Mobile (MPL app)", status: "Live title",
        img: null, tech: ["Unity", "C#", "Multiplayer", "Server-authoritative", "Performance"],
        summary: "Real-time multiplayer 3 Card Poker on MPL, a platform with 90M+ users in India and the US.",
        contribution: [
          "Built a server-authoritative game model so players could not tamper with game state.",
          "Built client-server sync that held up on bad networks, keeping games playable on slow, unstable connections.",
          "Raised frame rate from 28 to 52 FPS on mid-range Android phones.",
        ],
        metric: ["28 → 52 FPS", "on mid-range Android"], caseStudy: "cs-winpatti",
        links: [["MPL", "https://www.mpl.live/win-patti-skill-game"]],
      },
      {
        id: "mpl-bingo", group: "shipped", title: "MPL Bingo", genre: "Real-time multiplayer bingo",
        studio: "Mobile Premier League", period: "Dec 2024 – Oct 2025", platform: "Mobile (MPL app)", status: "Live title",
        img: null, tech: ["Unity", "C#", "Socket multiplayer", "Matchmaking", "Anti-cheat", "Node.js"],
        summary: "Real-time multiplayer bingo on MPL for India and the US.",
        contribution: [
          "Built matchmaking for 100K+ matches a day on socket-based multiplayer, with average latency under 150 ms.",
          "Built bot detection for anti-cheat, and optimised rendering and asset loading on low-end devices.",
          "Built client gameplay, UI and matchmaking flows on backend APIs under heavy concurrent load.",
          "Built Node.js backend APIs alongside the Unity client, owning both sides of the client-server contract.",
        ],
        metric: ["100K+ matches / day", "under 150 ms average"], caseStudy: "cs-bingo",
        links: [["MPL", "https://www.mpl.live/"]],
      },
      {
        id: "star-chef", group: "shipped", title: "Star Chef", genre: "Live-service cooking game",
        studio: "99 Games", period: "2015 – 2020", platform: "Android, iOS", status: "Shipped · 3 years of LiveOps",
        img: "star-chef.jpg", tech: ["Unity", "C#", "Spine", "Unity IAP", "AdMob", "Firebase", "Node.js"],
        summary: "A live-service cooking game I worked on for 3 years of LiveOps.",
        contribution: [
          "Gameplay systems, UI and Spine animation.",
          "3 years of LiveOps with live events, content and economy updates.",
          "Integrated Unity IAP, AdMob rewarded and interstitial ads, and Firebase Analytics.",
          "Full-stack feature work with Node.js backend APIs, and faster asset loading.",
        ],
        links: [["Google Play", "https://play.google.com/store/apps/details?id=com.NNGames.starchef_android"]],
      },
      {
        id: "sheroes", group: "shipped", title: "Sheroes: Be the Biz Mogul", genre: "Business simulation",
        studio: "99 Games", period: "2015 – 2020", platform: "Android, iOS", status: "Shipped",
        img: "sheroes.jpg", imgPos: "center top", tech: ["Unity", "C#", "Simulation"],
        summary: "A business-mogul simulation game.",
        contribution: ["Resource management, construction, character simulation and progression systems."],
        links: [["Google Play", "https://play.google.com/store/apps/details?id=com.NN.games.sheroes.shopping.city.sims"]],
      },
      {
        id: "dhoom3", group: "shipped", title: "Dhoom 3: The Game", genre: "Bike-chase runner",
        studio: "99 Games", period: "2015 – 2020", platform: "Android, iOS", status: "Shipped",
        img: "dhoom3.jpg", imgPos: "center 45%", tech: ["Unity", "C#", "Procedural generation", "Object pooling"],
        summary: "The mobile game of the Dhoom 3 film.",
        contribution: ["Procedural track generation, object pooling and tuned difficulty curves."],
        links: [],
      },
      {
        id: "agapi", group: "shipped", title: "Agapi Slot Game", genre: "Mobile slot game",
        studio: "Agapi, Dubai", period: "Dec 2025 – Jul 2026", platform: "Android, WebGL", status: "Released",
        img: null, tech: ["Cocos Creator", "TypeScript", "Client-server APIs"],
        summary: "A mobile slot game delivered from concept to release on a tight deadline, in an engine I picked up on the job.",
        contribution: [
          "Built the core game flow: reel spin and stop, win evaluation and display, free spins and bonus features.",
          "Set up a modular gameplay framework so new developers could contribute and add features faster.",
          "Integrated gameplay and UI with backend APIs for real-time features, defining request and response contracts with the backend team.",
          "Shipped stable Android and WebGL builds from the same codebase and supported the game through release.",
        ],
        links: [],
      },

      // ── Professional studio projects ──
      {
        id: "flight-sim", group: "studio", title: "Combat Flight Simulator", genre: "3D defence training simulator",
        studio: "New Space Research and Technologies", period: "Aug 2020 – Mar 2022", platform: "Desktop simulation", status: "Used for training",
        img: null, tech: ["Unity", "C#", "ML-Agents", "UDP", "Rewired", "LODs"],
        summary: "Real-time 3D simulation for the defence sector, used to train defence personnel. I owned the architecture.",
        contribution: [
          "Led development of the combat flight simulator, with enemy aircraft AI trained using Unity ML-Agents.",
          "Built 3D drone simulation systems for the same programme.",
          "Built low-latency controls with UDP networking and Rewired input.",
          "Used LODs and rendering optimisation to keep the frame rate steady.",
        ],
        links: [],
      },
      {
        id: "mpl-sdk", group: "studio", title: "MPL Unity SDK", genre: "Shared native SDK for game teams",
        studio: "Mobile Premier League", period: "2022 – 2025", platform: "Android, iOS", status: "Used across MPL's games",
        img: null, tech: ["Unity", "C#", "Java", "Android", "iOS"],
        summary: "A shared SDK bridging native Android and iOS with Unity, used across MPL's Unity games.",
        contribution: [
          "Designed its APIs so game teams could adopt it without reworking their code.",
          "Debugged issues across the native and Unity layers, reviewed code and took part in architecture discussions.",
        ],
        links: [],
      },

      // ── Independent ──
      {
        id: "teen-patti", group: "indie", title: "Teen Patti Poker Royale", genre: "Card game",
        studio: "Independent", platform: "WebGL", status: "Playable on itch.io",
        img: "teen-patti-royale.jpg", shots: ["teen-patti-4", "teen-patti-5", "teen-patti-1", "teen-patti-6", "teen-patti-7", "teen-patti-2", "teen-patti-3"],
        tech: ["Unity", "C#", "Bots", "WebGL"],
        summary: "The classic Indian three-card game at a luxury private table, against four sharp bots.",
        contribution: ["Game rules, bot opponents, side show, levels and a card collection, built end to end."],
        links: [["Play on itch.io", ITCH + "teen-patti-royale"]],
      },
      {
        id: "bubble-pip", group: "indie", title: "Bubble Pip", genre: "Bubble shooter",
        studio: "Independent", platform: "WebGL", status: "Playable on itch.io",
        img: "bubble-pip.jpg", shots: ["bubble-pip-1", "bubble-pip-2", "bubble-pip-3", "bubble-pip-4", "bubble-pip-5", "bubble-pip-6"],
        tech: ["Unity", "C#", "Puzzle", "WebGL"],
        summary: "Aim, bounce and pop: help Pip the red-panda wizard clear 60 levels of bubbles across four worlds.",
        contribution: ["Aiming with bounces, combos, obstacles, a world map and 60 levels."],
        links: [["Play on itch.io", ITCH + "bubble-pip"], ["Source", GH + "bubble-pip-unity-showcase"]],
      },
      {
        id: "neon-drop", group: "indie", title: "Neon Drop", genre: "Rhythm brick-breaker",
        studio: "Independent", platform: "Android, WebGL", status: "Playable on itch.io",
        img: "neon-drop.jpg", shots: ["neon-drop-1", "neon-drop-2", "neon-drop-3"],
        tech: ["Unity", "C#", "Audio sync", "Android", "WebGL"],
        summary: "A synthwave rhythm brick-breaker: release on the beat for double damage and push the groove up to x4.",
        contribution: ["Beat-synced shooting, an endless mode and a daily board that is the same for everyone."],
        links: [["Play on itch.io", ITCH + "neon-drop"], ["Source", GH + "Balls99"]],
      },
      {
        id: "onet", group: "indie", title: "Onet Connect", genre: "Tile puzzle",
        studio: "Independent", platform: "Android, WebGL (YouTube Playables)", status: "Playable on itch.io · source public",
        img: "onet-connect.jpg", shots: ["onet-7", "onet-1", "onet-4", "onet-5", "onet-6", "onet-2", "onet-3"],
        tech: ["Unity", "C#", "Tests", "WebGL", "JavaScript bridge"],
        summary: "Match animal pairs with paths of up to three lines. 60 solver-checked levels, boosters and a gravity twist.",
        contribution: [
          "Pure C# rules with tests, and a solver that checks every level can be cleared.",
          "Android and WebGL (YouTube Playables) from one codebase, with a JavaScript bridge and a shared save interface.",
        ],
        links: [["Play on itch.io", ITCH + "onet-connect"], ["Source", GH + "onet-connect-unity-showcase"]],
      },
      {
        id: "mega-merge", group: "indie", title: "Mega Merge 2048", genre: "Merge puzzle",
        studio: "JS Studio (my label)", platform: "Android, WebGL", status: "Playable on itch.io",
        img: "mega-merge-2048.jpg", shots: ["mega-merge-4", "mega-merge-1", "mega-merge-5", "mega-merge-2", "mega-merge-6", "mega-merge-3"],
        tech: ["Unity", "C#", "Android"],
        summary: "Shoot numbered blocks, chain merges and build huge combos up to 2048 and beyond.",
        contribution: ["Builds, store listing, privacy policy and release, on my own label."],
        links: [["Play on itch.io", ITCH + "mega-merge-2048"]], // TODO: add the Google Play link once the listing is public
      },
      {
        id: "ultimate-bingo", group: "indie", title: "Ultimate Bingo", genre: "Timed bingo",
        studio: "JS Studio (my label)", platform: "Android, WebGL", status: "Playable on itch.io",
        img: "ultimate-bingo.jpg", shots: ["ultimate-bingo-1", "ultimate-bingo-2", "ultimate-bingo-3"],
        tech: ["Unity", "C#", "Google Play Billing", "Android"],
        summary: "Fast, timed 75-ball bingo: mark called numbers, complete patterns and chase the high score.",
        contribution: ["Layered, local-first architecture, with Google Play Billing in-app purchases."],
        links: [["Play on itch.io", ITCH + "ultimate-bingo"], ["Source", GH + "ultimate-bingo-unity-showcase"]], // TODO: add the Google Play link once the listing is public
      },
      {
        id: "royal-vault", group: "indie", title: "Royal Vault", genre: "Premium slot game",
        studio: "Independent", platform: "Unity 6", status: "Own project",
        img: "cover-royalvault.jpg", shots: ["royal-vault-4", "royal-vault-9", "royal-vault-5", "royal-vault-6", "royal-vault-7", "royal-vault-8", "royal-vault-10"],
        tech: ["Unity", "C#", "UI Toolkit", "Slots", "Figma AI"],
        summary: "A 5-reel slot with free spins, a pick bonus, a gamble and three jackpots, in two looks from one code base.",
        contribution: ["Slot rules, sessions and maths analysis in plain C#, separate from Unity and reusable in other slots.", "Reusable UI Toolkit controls, dialogs and skins, used for the console, jackpots and pay table.", "Symbols, frame, logo and story backdrops generated with Figma AI and finished by hand; glow, paylines and light rays drawn in code."],
        links: [["Play on itch.io", ITCH + "royal-vault"], ["Source", GH + "RoyalVault"]],
      },
      {
        id: "slots", group: "indie", title: "Slot Machines (3×5 and 3×3)", genre: "Classic slots",
        studio: "Independent", platform: "Unity 6 and Cocos Creator 3.8", status: "Own project",
        img: "cover-slots.jpg", tech: ["Unity", "C#", "Cocos Creator", "TypeScript", "Tests"],
        summary: "Classic 20-payline slot machines with clean, SOLID C#, code-generated placeholder art and sound, and tests.",
        contribution: ["Built in Unity 6, then ported to Cocos Creator 3.8 in TypeScript."],
        links: [["Source: 3×5", GH + "slot-3x5-unity-showcase"], ["Source: 3×3", GH + "slot-3x3-unity-showcase"], ["Source: Cocos", GH + "slot-3x5-cocos-showcase"]],
      },
      {
        id: "1947", group: "indie", title: "1947", genre: "2D vertical space shooter",
        studio: "Independent", platform: "Unity", status: "Own project",
        img: "cover-1947.jpg", tech: ["Unity", "C#", "2D"],
        summary: "A 2D vertical space shooter built with Unity.",
        contribution: [],
        links: [["Source", GH + "1947Game"]],
      },

      // ── Experimental prototypes ──
      {
        id: "spades", group: "proto", title: "Spades Duel", genre: "1v1 multiplayer card game",
        studio: "Prototype", platform: "Android, WebGL", status: "Prototype · bot-tested",
        img: "cover-spades.jpg", shots: ["spades-1", "spades-2", "spades-4", "spades-3", "spades-5", "spades-6"],
        tech: ["Unity", "C#", "TypeScript", "Socket.IO", "Bots", "AI agents"],
        summary: "A 1v1 card game with one rule-bending power card per round, built AI-first from a one-page design in a day.",
        contribution: [
          "Unity client, an authoritative Node.js/TypeScript server and bots.",
          "One rules engine in C# and TypeScript, proven identical by 45 C# and 35 TypeScript tests and 40 replayed games.",
          "A 1,000-game bot simulation found 0 illegal moves. Not yet playtested with people.",
        ],
        links: [],
      },
      {
        id: "maut", group: "proto", title: "Maut Ka Kuva", genre: "Vehicle combat",
        studio: "Prototype", platform: "Unity", status: "Prototype",
        img: "cover-maut.jpg", tech: ["Unity", "C#", "Vehicle physics"],
        summary: "Vehicle combat in a well of death.",
        contribution: ["Engine-force driving, tyre friction, drifting and weight transfer on a simulation clock ready for netcode. The same physics powers a football mode."],
        links: [["Source", GH + "maut-ka-kuva-unity-showcase"]],
      },
      {
        id: "toneblaster", group: "proto", title: "ToneBlaster", genre: "Voice-controlled artillery",
        studio: "Prototype", platform: "Unity", status: "Prototype",
        img: "cover-toneblaster.jpg", imgPos: "center bottom", tech: ["Unity", "C#", "Audio", "Pitch detection"],
        summary: "Players hum musical notes to aim and fire.",
        contribution: ["Each note maps to a ground zone, and damage depends on landing precision."],
        links: [["Source", GH + "ToneBlaster"]],
      },
      {
        id: "last-light", group: "proto", title: "The Last Light", genre: "Vertical slice",
        studio: "Prototype", platform: "Unity", status: "Prototype",
        img: "cover-lastlight.jpg", imgPos: "center top", tech: ["Unity", "C#"],
        summary: "Colony Memory: a vertical slice built in Unity.", // TODO: one more sentence on the genre and what was built
        contribution: [],
        links: [["Source", GH + "TheLastLight"]],
      },
    ],
  };
})();
