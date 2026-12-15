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
        links: [["Play on itch.io", ITCH + "bubble-pip"]],
      },
      {
        id: "neon-drop", group: "indie", title: "Neon Drop", genre: "Rhythm brick-breaker",
        studio: "Independent", platform: "Android, WebGL", status: "Playable on itch.io",
        img: "neon-drop.jpg", shots: ["neon-drop-1", "neon-drop-2", "neon-drop-3"],
        tech: ["Unity", "C#", "Audio sync", "Android", "WebGL"],
        summary: "A synthwave rhythm brick-breaker: release on the beat for double damage and push the groove up to x4.",
        contribution: ["Beat-synced shooting, an endless mode and a daily board that is the same for everyone."],
        links: [["Play on itch.io", ITCH + "neon-drop"]],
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
        links: [["Play on itch.io", ITCH + "ultimate-bingo"]], // TODO: add the Google Play link once the listing is public
      },
      {
        id: "royal-vault", group: "indie", title: "Royal Vault", genre: "Premium slot game",
        studio: "Independent", platform: "Unity and Cocos Creator", status: "Own project",
        img: "cover-royalvault.jpg", shots: ["royal-vault-4", "royal-vault-9", "royal-vault-5", "royal-vault-6", "royal-vault-7", "royal-vault-8", "royal-vault-10"],
        tech: ["Unity", "C#", "Slots", "Figma AI"],
        summary: "A premium slot game with free spins, big wins and a treasury board.",
        contribution: ["Symbols, frame, logo and story backdrops generated with Figma AI and finished by hand; glow, paylines and light rays drawn in code."],
        links: [],
      },
      {
        id: "slots", group: "indie", title: "Slot Machines (3×5 and 3×3)", genre: "Classic slots",
        studio: "Independent", platform: "Unity 6 and Cocos Creator 3.8", status: "Own project",
        img: "cover-slots.jpg", tech: ["Unity", "C#", "Cocos Creator", "TypeScript", "Tests"],
        summary: "Classic 20-payline slot machines with clean, SOLID C#, code-generated placeholder art and sound, and tests.",
        contribution: ["Built in Unity 6, then ported to Cocos Creator 3.8 in TypeScript."],
        links: [],
      },
      {
        id: "1947", group: "indie", title: "1947", genre: "2D vertical space shooter",
        studio: "Independent", platform: "Unity", status: "Own project",
        img: "cover-1947.jpg", tech: ["Unity", "C#", "2D"],
        summary: "A 2D vertical space shooter built with Unity.",
        contribution: [],
        links: [],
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
        links: [],
      },
      {
        id: "toneblaster", group: "proto", title: "ToneBlaster", genre: "Voice-controlled artillery",
        studio: "Prototype", platform: "Unity", status: "Prototype",
        img: "cover-toneblaster.jpg", imgPos: "center bottom", tech: ["Unity", "C#", "Audio", "Pitch detection"],
        summary: "Players hum musical notes to aim and fire.",
        contribution: ["Each note maps to a ground zone, and damage depends on landing precision."],
        links: [],
      },
      {
        id: "last-light", group: "proto", title: "The Last Light", genre: "Vertical slice",
        studio: "Prototype", platform: "Unity", status: "Prototype",
        img: "cover-lastlight.jpg", imgPos: "center top", tech: ["Unity", "C#"],
        summary: "Colony Memory: a vertical slice built in Unity.", // TODO: one more sentence on the genre and what was built
        contribution: [],
        links: [],
      },
    ],
  };
})();
