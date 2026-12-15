// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to change everything on the site.
//  Anything marked TODO is a placeholder for you to replace.
// ─────────────────────────────────────────────────────────────
const GH = "https://github.com/abhinandand91-debug/";
const ITCH = "https://xstonecold.itch.io/";

window.CONTENT = {
  name: "Abhinandan Dharmadhikari",
  role: "Senior Full-Stack and Unity Developer",
  tagline: "I build across the whole stack: the Unity client, real-time networking, Node.js and TypeScript backends with payments, native Android apps and the tools that keep it all fast. 10+ years in C#, 9+ mobile games shipped.",
  location: "Sangli, India · Open to relocation worldwide or remote · Available immediately",
  // Used by the LinkedIn-style page (index.html / profile.js); classic.html ignores these
  headline: "Senior Full-Stack and Unity Developer | Live Games, Multiplayer, C# | AI-first prototyping | Author of Frame Guru and Script Monk",
  cover: "assets/cover-aipipeline.jpg",
  statline: "10+ years in Unity & C# · 9+ mobile games shipped · 100K+ multiplayer matches a day",
  about: [
    "Senior full-stack and Unity developer with 10+ years in C# and 9+ mobile games shipped, including titles at Mobile Premier League (MPL, 90M+ users). I build across the whole stack: the Unity client, real-time multiplayer running 100K+ matches a day at under 150 ms, Node.js and TypeScript backends with payments, native Android apps, and the tools that keep it all fast.",
    "Today I work AI-first. AI coding agents run on written project rules and reusable skills; tests, bot simulation and my own review gate every change. That is how Spades Duel went from a one-page design to a playable client, server and bots in a day, and how I build Unity tools like Frame Guru and Script Monk for other developers.",
  ],
  showreel: { src: "assets/showreel.mp4", poster: "assets/showreel-poster.jpg", title: "Showreel: how I build games with AI", text: "4 minutes: my AI setup and rules, the idea-to-playable pipeline, Spades Duel, AI art with Figma, editor automation, the games, and Frame Guru and Script Monk." },
  featured: ["Frame Guru", "Script Monk", "Spades Duel"], // titles of projects below
  aiSkills: ["Claude Code", "Cursor", "Project rules (CLAUDE.md)", "Reusable agent skills", "Bot simulation & replay tests", "Figma AI", "Figma Make", "Roslyn analysis"],
  stats: [
    { n: "10+", l: "YEARS IN UNITY & C#" },
    { n: "9+", l: "MOBILE GAMES SHIPPED" },
    { n: "100K+", l: "MULTIPLAYER MATCHES / DAY" },
    { n: "28→52", l: "FPS ON MID-RANGE ANDROID" },
  ],
  langs: "EN_FLUENT / HI_NATIVE / MR_NATIVE / KN_CONVERSATIONAL",
  cv: "assets/cv.pdf",
  photo: "assets/profile.jpg",
  email: "abhinandand91@gmail.com",
  links: [
    { label: "GitHub", value: "abhinandand91-debug", href: GH },
    { label: "itch.io", value: "xstonecold.itch.io", href: ITCH },
    { label: "LinkedIn", value: "in/abhinandand91", href: "https://www.linkedin.com/in/abhinandand91" }
  ],

  // Projects. Fields:
  //   layer:   "client" | "network" | "server" | "platform" | "tools" (which part of the stack)
  //   source:  "itch" | "github" | "private"  (drives the SOURCE filter and badge)
  //   links:   buttons on the card. Leave out for private repos (visitors would get a 404).
  //   img:     optional cover image in assets/
  projects: [
    // ── Studio work (from the CV; no public links) ──
    {
      title: "Combat Flight Simulator at NRT", layer: "client", icon: "plane", dir: "work", source: "work",
      text: "New Space Research and Technologies: a 3D combat flight simulator used to train defence personnel. I owned the architecture; enemy aircraft AI was trained with Unity ML-Agents. Also built the programme's drone simulation, with low-latency UDP controls and LOD work for a steady frame rate.",
      tags: ["Unity", "C#", "ML-Agents", "UDP", "Simulation"],
    },
    {
      title: "MPL Bingo", layer: "network", img: "assets/cover-mpl.jpg", icon: "grid", dir: "work", source: "work",
      text: "Mobile Premier League: real-time multiplayer bingo for India and the US. Matchmaking for 100K+ matches a day at under 150 ms average latency, bot detection for anti-cheat, and tuning for low-end phones.",
      tags: ["Unity", "C#", "Multiplayer", "WebSockets", "Anti-cheat"],
      links: [{ label: "MPL", href: "https://www.mpl.live/win-patti-skill-game" }],
    },
    {
      title: "MPL Winpatti", layer: "network", img: "assets/cover-mpl.jpg", icon: "cards", dir: "work", source: "work",
      text: "Mobile Premier League: a server-authoritative game model players can't tamper with, sync that stays playable on slow networks, and a frame-rate lift from 28 to 52 FPS on mid-range Android.",
      tags: ["Unity", "C#", "Multiplayer", "Performance"],
      links: [{ label: "PLAY ON MPL", href: "https://www.mpl.live/win-patti-skill-game" }],
    },
    {
      title: "MPL Unity SDK", layer: "platform", img: "assets/cover-mpl.jpg", icon: "plug", dir: "work", source: "work",
      text: "A shared SDK bridging native Android and iOS with Unity, used across MPL's Unity games. Designed its APIs so game teams could adopt it without reworking their code.",
      tags: ["Unity", "C#", "Java", "Android", "iOS", "SDK"],
      links: [{ label: "MPL", href: "https://www.mpl.live/win-patti-skill-game" }],
    },
    {
      title: "Agapi Slot Game", layer: "client", icon: "cherry", dir: "work", source: "work",
      text: "Agapi, Dubai: a mobile slot game delivered from concept to release on a tight deadline in Cocos Creator, an engine learned on the job. Reels, win evaluation, free spins, bonus features and a modular framework for the team.",
      tags: ["Cocos Creator", "TypeScript", "Android"],
    },
    {
      title: "Star Chef", layer: "client", icon: "chef", dir: "work", source: "work", img: "assets/star-chef.jpg",
      text: "99 Games: gameplay systems, UI and Spine animation for a live-service cooking game, with 3 years of LiveOps and faster asset loading.",
      tags: ["Unity", "C#", "Spine", "Firebase", "LiveOps"],
      links: [{ label: "GOOGLE PLAY", href: "https://play.google.com/store/apps/details?id=com.NNGames.starchef_android" }],
    },
    {
      title: "Sheroes: Be the Biz Mogul", layer: "client", icon: "building", dir: "work", source: "work", img: "assets/sheroes.jpg", imgPos: "center top",
      text: "99 Games: a business-mogul simulation. Resource management, construction, character simulation and progression systems.",
      tags: ["Unity", "C#", "Simulation", "Mobile"],
      links: [{ label: "GOOGLE PLAY", href: "https://play.google.com/store/apps/details?id=com.NN.games.sheroes.shopping.city.sims" }],
    },
    {
      title: "Dhoom 3: The Game", layer: "client", icon: "bike", dir: "work", source: "work", img: "assets/dhoom3.jpg", imgPos: "center 45%",
      text: "99 Games: the mobile game of the Dhoom 3 film, a bike-chase runner. Procedural track generation, object pooling and tuned difficulty curves.",
      tags: ["Unity", "C#", "Procedural", "Mobile"],
    },

    // ── itch.io games ──
    {
      title: "Teen Patti Poker Royale", layer: "client", dir: "games", source: "itch", img: "assets/teen-patti-royale.jpg",
      text: "The classic Indian three-card game at a luxury private table, against four sharp bots.",
      tags: ["Unity", "C#", "Card Game", "WebGL"],
      links: [{ label: "PLAY ON ITCH", href: ITCH + "teen-patti-royale" }],
    },
    {
      title: "Bubble Pip", layer: "client", dir: "games", source: "itch", img: "assets/bubble-pip.jpg",
      text: "Aim, bounce and pop: help Pip the red-panda wizard clear 60 levels of bubbles across four worlds.",
      tags: ["Unity", "C#", "Puzzle", "WebGL"],
      links: [{ label: "PLAY ON ITCH", href: ITCH + "bubble-pip" }],
    },
    {
      title: "Neon Drop", layer: "client", dir: "games", source: "itch", img: "assets/neon-drop.jpg",
      text: "A synthwave rhythm brick-breaker: release on the beat for double damage and push the groove up to x4. Endless mode plus a new daily board for everyone. Browser and Android.",
      tags: ["Unity", "C#", "Android", "WebGL", "Audio sync"],
      links: [{ label: "PLAY ON ITCH", href: ITCH + "neon-drop" }],
    },
    {
      title: "Onet Connect", layer: "client", dir: "games", source: "itch", img: "assets/onet-connect.jpg",
      text: "Match animal pairs with paths of up to three lines. 60 solver-checked levels, boosters and a gravity twist. Pure C# rules with tests.",
      tags: ["Unity", "C#", "Puzzle", "Tests"],
      links: [
        { label: "PLAY ON ITCH", href: ITCH + "onet-connect" },
        { label: "SOURCE", href: GH + "onet-connect-unity-showcase" },
      ],
    },
    {
      title: "Mega Merge 2048", layer: "client", dir: "games", source: "itch", img: "assets/mega-merge-2048.jpg",
      text: "Shoot numbered blocks, chain merges and build huge combos up to 2048 and beyond.",
      tags: ["Unity", "C#", "Puzzle", "Android"],
      links: [{ label: "PLAY ON ITCH", href: ITCH + "mega-merge-2048" }],
    },
    {
      title: "Ultimate Bingo", layer: "client", dir: "games", source: "itch", img: "assets/ultimate-bingo.jpg",
      text: "Fast, timed 75-ball bingo: mark called numbers, complete patterns and chase the high score. Layered, local-first architecture.",
      tags: ["Unity", "C#", "Android"],
      links: [{ label: "PLAY ON ITCH", href: ITCH + "ultimate-bingo" }],
    },

    // ── Tools ──
    {
      title: "Frame Guru", layer: "tools", dir: "tools", source: "itch", img: "assets/frameguru.jpg",
      text: "Finds out why a Unity game drops frames on a real Android phone. It explains each FPS drop, tunes settings live with no rebuild, and measures which fix is worth the most frames on that device. Available now on itch.io and Gumroad; Unity Asset Store release in review.",
      tags: ["Unity", "C#", "Android", "Profiling", "Editor tools"],
      links: [
        { label: "GET IT ON ITCH", href: "https://xstonecold.itch.io/frame-guru" },
        { label: "GUMROAD", href: "https://abhinand51.gumroad.com/l/frameguru" },
        { label: "VIDEO", href: "https://youtu.be/M_AuV-AxGtE" },
      ], // TODO: add the Asset Store link once live
    },
    {
      title: "Unity Perf Monitor", layer: "tools", img: "assets/cover-perfmonitor.jpg", icon: "chart", dir: "tools", source: "github",
      text: "An in-game performance overlay that names the bottleneck (GPU, main thread, render thread, memory) and fails CI when a build gets slower.",
      tags: ["Unity", "C#", "Profiling", "CI"],
      links: [{ label: "GITHUB", href: GH + "unity-perf-monitor" }],
    },
    {
      title: "LiveOpsKit", layer: "tools", img: "assets/cover-liveopskit.jpg", imgPos: "left top", icon: "clock", dir: "tools", source: "github",
      text: "Unity Editor tools that stop LiveOps and release mistakes: a pre-build release checker, a LiveOps config validator and a time-travel clock.",
      tags: ["Unity", "C#", "Editor tools", "UPM"],
      links: [{ label: "GITHUB", href: GH + "LiveOpsKit" }],
    },
    {
      title: "AddrKit", layer: "tools", img: "assets/cover-addrkit.jpg", icon: "box", dir: "tools", source: "github",
      text: "A friendly toolkit on top of Unity Addressables: one-line loading, owner-based auto release, generated keys, folder rules, an analyzer and debug tools.",
      tags: ["Unity", "C#", "Addressables", "UPM"],
      links: [{ label: "GITHUB", href: GH + "AddrKit" }],
    },
    {
      title: "Script Monk", layer: "tools", img: "assets/cover-scriptmonk-banner.jpg", icon: "plug", dir: "tools", source: "private",
      text: "A Unity editor tool that maps a project's C# architecture with Roslyn: dependency and call graphs, a Game Flow view that explains startup, per-frame work, events and design patterns, and insights that say what to fix and why. Runs in the editor or in CI.",
      tags: ["Unity", "C#", "Roslyn", "Editor tools", "CI"],
      links: [],
    },
    {
      title: "Serialized Field Guard", layer: "tools", img: "assets/cover-sfg.jpg", icon: "shield", dir: "tools", source: "private",
      text: "Detects renamed serialized fields, counts the assets they would break, adds FormerlySerializedAs automatically and ships a git pre-commit hook.",
      tags: ["Unity", "C#", "Editor tools", "Git"],
    },
    {
      title: "BazaarKit", layer: "tools", img: "assets/cover-bazaarkit.jpg", icon: "box", dir: "tools", source: "private",
      text: "An AI 3D asset pipeline: 23 low-poly Indian bazaar assets and 2 street scenes built entirely in code with three.js, with no model or image files. A Claude Code skill writes each asset, checks it by machine (triangle budget, ground contact, floating parts, 12 seed variations), renders a review sheet, looks at it, fixes it and exports glTF.",
      tags: ["three.js", "JavaScript", "glTF", "Procedural art", "AI agents"],
      links: [
        { label: "LIVE DEMO", href: "https://abhinandand91-debug.github.io/bazaarkit/" },
      ],
    },

    // ── More games and prototypes ──
    {
      title: "Spades Duel", layer: "network", dir: "prototypes", source: "private", img: "assets/cover-spades.jpg",
      text: "A 1v1 card game with power cards, built AI-first from a one-page design to a playable build in a day: Unity client, authoritative TypeScript server and bots. One rules engine in C# and TypeScript, proven identical by 45 C# and 35 TypeScript tests and 40 replays. A 1,000-game bot simulation found zero illegal moves and flagged a weak power card before playtest.",
      tags: ["Unity", "C#", "TypeScript", "Multiplayer", "Tests", "AI agents"],
    },
    {
      title: "Maut Ka Kuva", layer: "client", dir: "prototypes", source: "private", img: "assets/cover-maut.jpg",
      text: "Vehicle combat in a well of death: engine-force driving, tyre friction, drifting and weight transfer on a simulation clock ready for netcode. The same physics powers a football mode.",
      tags: ["Unity", "C#", "Physics", "Vehicles"],
    },
    {
      title: "Royal Vault", layer: "client", dir: "games", source: "private", img: "assets/cover-royalvault.jpg",
      text: "A premium slot game whose symbols, frame, logo and story backdrops were generated with Figma AI and finished by hand; glow, paylines and light rays are drawn in code.",
      tags: ["Unity", "C#", "Slots", "Figma AI"],
    },
    {
      title: "Slot Machines (3×5 and 3×3)", layer: "client", img: "assets/cover-slots.jpg", icon: "cherry", dir: "games", source: "github",
      text: "Classic 20-payline slot machines in Unity 6 with clean, SOLID C#, code-generated placeholder art and sound, and tests. Also ported to Cocos Creator 3.8 in TypeScript.",
      tags: ["Unity", "C#", "Cocos Creator", "TypeScript", "Tests"],
      links: [
        { label: "3×5 SOURCE", href: GH + "slot-3x5-unity-showcase" },
        { label: "3×3 SOURCE", href: GH + "slot-3x3-unity-showcase" },
      ],
    },
    {
      title: "1947", layer: "client", img: "assets/cover-1947.jpg", icon: "rocket", dir: "games", source: "github",
      text: "A 2D vertical space shooter built with Unity.",
      tags: ["Unity", "C#", "2D"],
      links: [{ label: "GITHUB", href: GH + "1947Game" }],
    },
    {
      title: "ToneBlaster", layer: "client", img: "assets/cover-toneblaster.jpg", imgPos: "center bottom", icon: "music", dir: "prototypes", source: "private",
      text: "A voice-controlled artillery prototype: players hum musical notes to aim and fire. Each note maps to a ground zone, and damage depends on landing precision.",
      tags: ["Unity", "C#", "Audio", "Pitch detection"],
    },
    {
      title: "The Last Light", layer: "client", img: "assets/cover-lastlight.jpg", imgPos: "center top", icon: "flame", dir: "prototypes", source: "private",
      text: "Colony Memory: a vertical slice built in Unity.", // TODO: one more sentence on the genre and what you built
      tags: ["Unity", "C#"],
    },

    // ── PlugsPoint (EV charging startup, co-founder) ──
    {
      title: "PlugsPoint backend", layer: "server", dir: "work", source: "github",
      text: "Peer-to-peer EV charging marketplace, co-founded. 39 REST APIs in TypeScript (Node.js, Express, Prisma, PostgreSQL) on Railway: role-based JWT auth, bookings, queues, wallet and admin. Razorpay top-ups verified by HMAC and webhooks so a payment is never credited twice; live charging sessions over WebSockets.",
      tags: ["Node.js", "TypeScript", "PostgreSQL", "Prisma", "WebSockets"],
      links: [{ label: "SOURCE", href: GH + "plugspoint-backend" }],
    },
    {
      title: "Game APIs at MPL and 99 Games", layer: "server", dir: "work", source: "work",
      text: "Node.js backend APIs built alongside the Unity client for live game features at Mobile Premier League and on Star Chef, owning both sides of the client-server contract.",
      tags: ["Node.js", "REST APIs", "Unity", "LiveOps"],
    },
    {
      title: "ChargeMate Android app", layer: "platform", dir: "prototypes", source: "github",
      text: "The PlugsPoint app for drivers and hosts: Kotlin and Jetpack Compose with Retrofit, Room and Google Maps.",
      tags: ["Kotlin", "Android", "Jetpack Compose"],
      links: [{ label: "SOURCE", href: GH + "ChargeMate_MVP" }],
    },
  ],

  // Oldest first; the last entry is shown as current
  experience: [
    { from: "11.2015", to: "08.2020", company: "99 Games", link: "https://99games.in/", icon: "gamepad", role: "Game Developer → Senior Game Developer", place: "Udupi, India",
      points: ["Star Chef LiveOps for 3 years", "Node.js backend APIs for game features", "Editor tools used across projects", "Mentored junior developers"] },
    { from: "08.2020", to: "03.2022", company: "New Space Research", icon: "plane", role: "Autonomy Researcher", place: "Bangalore, India",
      points: ["Owned combat flight simulator architecture", "Enemy AI with Unity ML-Agents", "Drone simulation over UDP"] },
    { from: "02.2022", to: "10.2025", company: "Mobile Premier League", link: "https://www.mpl.live/", icon: "users", role: "Senior Development Engineer III", place: "Bangalore, India",
      points: ["100K+ matches/day under 150 ms", "Node.js APIs alongside the Unity client", "Server-authoritative poker", "Unity SDK for native Android/iOS"] },
    { from: "12.2025", to: "07.2026", company: "Agapi", icon: "cherry", role: "Senior Game Developer", place: "Dubai, UAE",
      points: ["Slot game from concept to release", "Cocos Creator + TypeScript", "Client-server API contracts with backend"] },
    { from: "04.2026", to: "PRESENT", company: "PlugsPoint", role: "Co-founder & Full-Stack Developer", place: "India",
      points: ["TypeScript backend with 39 REST APIs", "Razorpay wallet with HMAC-verified webhooks", "Kotlin Android app for drivers and hosts"] },
    { from: "08.2026", to: "PRESENT", company: "Independent", icon: "rocket", role: "Agentic-first games & Unity tools", place: "Remote",
      points: ["2 games on Google Play, 6 on itch.io", "Open-source UPM packages: LiveOpsKit, AddrKit", "Frame Guru: Unity performance tool, on sale on itch.io and Gumroad", "Script Monk: Roslyn architecture analyser for Unity", "Spades Duel: client, server and bots from a one-page design in a day"] },
  ],

  // The five layers of the page, top of the stack first
  layers: [
    { id: "client", name: "Client", title: "What the player touches", text: "Gameplay, UI, animation and 3D simulation in Unity and Cocos Creator.",
      stack: ["Unity 2D & 3D", "C#", "Cocos Creator", "TypeScript", "Spine", "Unity ML-Agents", "ScriptableObjects", "LiveOps"] },
    { id: "network", name: "Network", title: "What keeps players in sync", text: "Real-time multiplayer that stays playable on bad connections.",
      stack: ["Server-authoritative state", "Matchmaking", "Anti-cheat", "WebSockets", "Socket.IO", "TCP / UDP", "Photon", "Mirror"] },
    { id: "server", name: "Server & data", title: "What decides the truth", text: "APIs, auth, payments and databases. Node.js game APIs at MPL and 99 Games, and a full backend at PlugsPoint.",
      stack: ["Node.js", "Express", "REST APIs", "PostgreSQL", "Prisma", "JWT auth", "Payment webhooks", "Railway"] },
    { id: "platform", name: "Platform & SDK", title: "What reaches the device", text: "Native Android and iOS, SDKs other teams build on, and low-end phone tuning.",
      stack: ["Unity SDK design", "Native Android / iOS bridging", "Kotlin", "Java", "Jetpack Compose", "Firebase", "Crashlytics"] },
    { id: "tools", name: "Tools & performance", title: "What keeps the team fast", text: "Editor tooling, profilers and packages, with AI coding agents in the daily workflow.",
      stack: ["Unity Profiler", "Memory & allocation control", "Addressables", "Object pooling", "Editor tools", "Git", "Jenkins", "AI coding agents"] },
  ],

  // "With the blessings of": circular portraits shown above the footer. Add files to assets/ and fill in.
  blessings: [
    { name: "", img: "assets/blessing-1.jpg" },
    { name: "", img: "assets/blessing-2.jpg" },
  ],

  // Talks and teaching given to other game developers and students
  talks: [
    { year: "2018", kind: "CONFERENCE TALK", icon: "mic", title: "Game Programming Design Patterns", place: "IGDC 2018, Hyderabad",
      text: "Speaker at the India Game Developer Conference: how design patterns make game code easier to change, for working game developers." },
    { year: "2018–19", kind: "GUEST LECTURER", icon: "school", title: "Game development for engineering students", place: "NITTE College and MIT Manipal",
      text: "Guest lectures introducing engineering students to game development and how games are built." },
  ],

  education: [
    { year: "2020", title: "AI / ML and Game Development", place: "Bangalore", details: "Course in machine learning and game development, applied right after in ML-Agents work on the combat flight simulator." },
    { year: "2015", title: "Diploma in Embedded C / C++", place: "Bangalore", details: "Embedded C and C++ programming, 2014–2015." },
    { year: "2014", title: "B.E., Electronics and Telecommunication", place: "Shivaji University (Bharati Vidyapeeth College of Engineering, Kolhapur)", details: "Bachelor of Engineering, graduated 2014." },
  ],

  // ARCADE: itch.io browser builds. `upload` is the itch upload id used for embedding.
  arcade: [
    { title: "Neon Drop", genre: "Rhythm brick-breaker", upload: "20053216", img: "assets/neon-drop.jpg", page: ITCH + "neon-drop" },
    { title: "Bubble Pip", genre: "Bubble shooter", upload: "20103182", img: "assets/bubble-pip.jpg", page: ITCH + "bubble-pip" },
    { title: "Onet Connect", genre: "Tile puzzle", upload: "20053334", img: "assets/onet-connect.jpg", page: ITCH + "onet-connect" },
    { title: "Mega Merge 2048", genre: "Merge puzzle", upload: "20052362", img: "assets/mega-merge-2048.jpg", page: ITCH + "mega-merge-2048" },
    { title: "Ultimate Bingo", genre: "Timed bingo", upload: "20053120", img: "assets/ultimate-bingo.jpg", page: ITCH + "ultimate-bingo" },
    { title: "Teen Patti Poker Royale", genre: "Card game", upload: "20127799", img: "assets/teen-patti-royale.jpg", page: ITCH + "teen-patti-royale" },
  ],
};
