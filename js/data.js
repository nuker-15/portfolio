/* ==========================================================================
   Portfolio content — edit this file to make the site yours.
   --------------------------------------------------------------------------
   • {{years}} in any text is replaced by years since owner.careerStart.
   • {{shot1}} / {{shot2}} inside a project's html are replaced by
     "<image name>-shot1.svg" and "<image name>-shot2.svg".
   • Project html is rendered as-is; everything else is escaped for safety.
   • accent colours must be 6-digit hex (used for the title bar + dialog).
   ========================================================================== */

window.PORTFOLIO_DATA = {
  owner: {
    name: "Alex Carter",
    role: "Full-stack & game developer",
    email: "hello@alexcarter.dev",
    careerStart: 2017,
    avatar: "assets/avatar.svg",
    // Footer credit: "Portfolio by Alex Carter". Set repoUrl to link the word
    // "Portfolio" to your repository, or leave it empty for plain text.
    repoUrl: "https://github.com/",
  },

  /* ------------------------------ About me ------------------------------ */

  aboutHtml: `
    <p>
      I'm <strong>Alex Carter</strong>, a full-stack and game developer with {{years}} years of experience.
      I love discussing, designing and developing apps and games in general.
    </p>
    <p>
      I've worked on <a href="#/game-projects">games</a> (both commercial and non-commercial), on
      <a href="#/other-projects">websites and apps</a>, and enjoyed some tech stacks at a few places.
    </p>
    <p>
      I'm currently working as a freelance game developer at <strong>Northlight Games</strong>.
      You can reach me at <a href="mailto:hello@alexcarter.dev">hello@alexcarter.dev</a> or
      <a href="#/contact">through here</a>.
    </p>
  `,

  /* -------------------------------- Games ------------------------------- */

  games: {
    title: "Games",
    intro:
      "Here are some games I've created — released, in development, made during game jams, or built to sharpen my skills with Unity.",
    footnoteHtml:
      'More prototypes and jam entries (including the ones I\'m less proud of) live on <a href="https://itch.io/" target="_blank" rel="noopener noreferrer">itch.io</a>.',
    projects: [
      {
        id: "hollow-creek",
        name: "Hollow Creek",
        accent: "#9e2a1f",
        image: "assets/projects/hollow-creek.svg",
        high: true,
        meta: "In development · Unity · C# · PC",
        html: `
          <div class="paragraph">
            <strong>Hollow Creek</strong> is a first-person survival horror game set in a flooded research station that was abandoned in a hurry. Scavenge for tools and weapons, keep the generators alive and find a way out before the water — or what lives in it — finds you first.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="Hollow Creek — flooded corridor artwork">
              <img src="{{shot2}}" alt="Hollow Creek — darkness artwork">
            </div>
          </div>
          <div class="paragraph">
            <strong>Main features</strong>
            <ul>
              <li>Reusable first-person controller with physics interaction, inventory and weighty weapon handling</li>
              <li>PS1-inspired pixelated rendering wrapped around a modern lighting and fog pipeline</li>
              <li>Reactive creature behaviour that tracks noise, light and the doors you leave open</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice">
              Wishlist on <a href="https://store.steampowered.com/" target="_blank" rel="noopener noreferrer">Steam</a> — launching 2027.
            </div>
          </div>
        `,
      },
      {
        id: "copper-squad",
        name: "Copper Squad",
        accent: "#d96a17",
        image: "assets/projects/copper-squad.svg",
        wide: true,
        meta: "Released 2025 · Unity · C# · Steam (PC)",
        html: `
          <div class="paragraph">
            <strong>Copper Squad</strong> is Rainbow Six meets Hotline Miami: a cooperative tactical shooter where you and your squad sketch plans on a shared real-time drawing board before trying to execute them without a single shot going to waste.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="Copper Squad — planning overlay artwork">
              <img src="{{shot2}}" alt="Copper Squad — tactical overlay artwork">
            </div>
          </div>
          <div class="paragraph">
            <strong>Main features</strong>
            <ul>
              <li>Online co-op built on Netcode for GameObjects and Steam game servers</li>
              <li>Top-down view with real-time freeform planning tools, pings and voice chat</li>
              <li>Fast, punchy gunplay with short, readable encounters that reward coordination</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice">
              Out now on <a href="https://store.steampowered.com/" target="_blank" rel="noopener noreferrer">Steam</a>.
            </div>
          </div>
        `,
      },
      {
        id: "ferris-days",
        name: "Ferris Days",
        accent: "#2b7de0",
        image: "assets/projects/ferris-days.svg",
        high: true,
        meta: "Released 2025 · Unity · C# · Steam (PC)",
        html: `
          <div class="paragraph">
            <strong>Ferris Days</strong> is a cozy fairground restoration sim. Recycle 75,928 pieces of junk, hunt down missing parts and repair every attraction until the lights come back on — then sit back and watch the rides turn again.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="Ferris Days — ferris wheel artwork">
              <img src="{{shot2}}" alt="Ferris Days — fairground artwork">
            </div>
          </div>
          <div class="paragraph">
            <strong>Main highlights</strong>
            <ul>
              <li>A tactile cleanup loop with hundreds of interactive objects on screen at once</li>
              <li>Repair and upgrade progression that brings the whole park back to life, ride by ride</li>
              <li>Built in two months so it could ship alongside the tidy-up genre wave</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice">
              Out now on <a href="https://store.steampowered.com/" target="_blank" rel="noopener noreferrer">Steam</a>.
            </div>
          </div>
        `,
      },
      {
        id: "pocket-arcade",
        name: "Pocket Arcade",
        accent: "#e03a18",
        image: "assets/projects/pocket-arcade.svg",
        meta: "2019–2021 · Unity · C# · Android",
        html: `
          <div class="paragraph">
            <strong>Pocket Arcade</strong> is a handful of tiny hyper-casual games built in two-week sprints with publishers like Voodoo and Homa. Silly, instant, and a crash course in reading CPI spreadsheets.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="Pocket Arcade — mini game artwork">
              <img src="{{shot2}}" alt="Pocket Arcade — arcade artwork">
            </div>
          </div>
          <div class="paragraph">
            <strong>What's inside</strong>
            <ul>
              <li>Five prototypes: <strong>Tile Rush</strong>, <strong>Hook &amp; Ladder</strong>, <strong>Bubble Bistro</strong>, <strong>Shop Drop</strong> and <strong>Lift Off</strong></li>
              <li>One-thumb controls, twenty-second sessions and rewarded-ad loops tuned for low cost per install</li>
              <li>Rapid art and tuning passes in Blender and Photoshop, usually finished the night before a publisher review</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice yellow">
              These builds are no longer on Google Play — the store's yearly target-API treadmill eventually won.
            </div>
          </div>
        `,
      },
      {
        id: "neon-drift",
        name: "Neon Drift",
        accent: "#6d33d6",
        image: "assets/projects/neon-drift.svg",
        meta: "2022 · Unity · C# · Android",
        html: `
          <div class="paragraph">
            <strong>Neon Drift</strong> is an endless neon runner through procedurally generated rooftops, with an original synthwave soundtrack that pulses in time with the world.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="Neon Drift — synthwave sunset artwork">
              <img src="{{shot2}}" alt="Neon Drift — grid horizon artwork">
            </div>
          </div>
          <div class="paragraph">
            <strong>Main features</strong>
            <ul>
              <li>Infinite, procedurally generated runs built from hand-tuned obstacle patterns</li>
              <li>Combo scoring, unlockable trails and daily challenges for the "one last try" crowd</li>
              <li>Collectibles, weapons and leaderboards wired into Google Play Games</li>
              <li>Monetised through rewarded ads with Unity Ads</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice yellow">
              No longer available on the Play Store; a browser build may return one day.
            </div>
          </div>
        `,
      },
      {
        id: "hop-and-climb",
        name: "Hop & Climb",
        accent: "#1ea85c",
        image: "assets/projects/hop-and-climb.svg",
        meta: "2018 · Unity · C# · Android & iOS",
        html: `
          <div class="paragraph">
            <strong>Hop &amp; Climb</strong> is a one-tap mountain climber: tap left or right to hop up a procedurally generated peak while dodging whatever the mountain throws at you.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="Hop & Climb — mountain artwork">
              <img src="{{shot2}}" alt="Hop & Climb — summit artwork">
            </div>
          </div>
          <div class="paragraph">
            <strong>Main features</strong>
            <ul>
              <li>Procedural peaks that never repeat, with a difficulty curve that keeps climbing</li>
              <li>High-score tables with optional Facebook login to compare runs and invite friends</li>
              <li>Low-poly art style modelled and textured in Blender</li>
              <li>Banner and rewarded ads through Unity Ads</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice yellow">
              Retired from the app stores in 2021 when store requirements moved on.
            </div>
          </div>
        `,
      },
      {
        id: "grapple-point",
        name: "Grapple Point",
        accent: "#4f6fa5",
        image: "assets/projects/grapple-point.svg",
        meta: "2020 · Unity · C# · PC prototype",
        html: `
          <div class="paragraph">
            <strong>Grapple Point</strong> is an FPS prototype built around a single idea: a grappling hook that preserves momentum and makes you feel clever. It was the second of three polished prototypes I challenged myself to ship in three months, to showcase my technical work to studios.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="Grapple Point — grappling hook artwork">
              <img src="{{shot2}}" alt="Grapple Point — anchor artwork">
            </div>
          </div>
          <div class="paragraph">
            <strong>Main features</strong>
            <ul>
              <li>Satisfying push-and-pull grappling that rewards swinging and slingshot momentum</li>
              <li>LODs, triplanar shaders, object pooling and a small decoupled messaging layer</li>
              <li>Enemy encounters, blaster and level art produced in Blender and Substance Painter</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice">
              Windows build available on <a href="https://itch.io/" target="_blank" rel="noopener noreferrer">itch.io</a>. Source code on <a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub</a>.
            </div>
          </div>
        `,
      },
      {
        id: "skyline-striker",
        name: "Skyline Striker",
        accent: "#b0720c",
        image: "assets/projects/skyline-striker.svg",
        wide: true,
        meta: "2020 · Unity · C# · WebGL prototype",
        html: `
          <div class="paragraph">
            <strong>Skyline Striker</strong> is a 2D cinematic platformer with parkour moves, stealth AI and scripted set pieces — the opening shot of the three-prototype challenge.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="Skyline Striker — pixel skyline artwork">
              <img src="{{shot2}}" alt="Skyline Striker — rooftop run artwork">
            </div>
          </div>
          <div class="paragraph">
            <strong>Main features</strong>
            <ul>
              <li>Run, jump, slide, climb and wall-jump with hand-tuned animation curves</li>
              <li>Stealth patrols and scripted intro/outro sequences that set the mood</li>
              <li>3D models built in Blender and flattened into crisp pixel art with Aseprite</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice">
              Playable in your browser on <a href="https://itch.io/" target="_blank" rel="noopener noreferrer">itch.io</a>. Source code on <a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub</a>.
            </div>
          </div>
        `,
      },
    ],
  },

  /* ----------------------------- Other projects ----------------------------- */

  other: {
    title: "Apps & tools",
    intro:
      "The following are apps and tools I've made, shipped, or heavily contributed to outside of games.",
    footnoteHtml: "",
    projects: [
      {
        id: "comicly",
        name: "Comicly",
        accent: "#b87a06",
        image: "assets/projects/comicly.svg",
        wide: true,
        meta: "Windows · C# · XAML · UWP",
        html: `
          <div class="paragraph">
            <strong>Comicly</strong> is a comic-book reader for Windows: import your library, sync your progress across devices and read late into the night. It passed <strong>1.8 million downloads</strong> and was featured several times by Microsoft.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="Comicly — open comic artwork">
              <img src="{{shot2}}" alt="Comicly — comic pages artwork">
            </div>
          </div>
          <div class="paragraph">
            <strong>Main features</strong>
            <ul>
              <li>CBZ, CBR and PDF import with automatic series and metadata lookup</li>
              <li>Library shelves, reading lists, bookmarks and progress sync</li>
              <li>Single-page, double-page and guided reading modes</li>
              <li>Touch, mouse and keyboard navigation, plus a proper dark theme</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice yellow">
              Comicly changed hands in 2024 — thanks to everyone who read with it.
            </div>
          </div>
        `,
      },
      {
        id: "relay",
        name: "Relay",
        accent: "#0f9d8f",
        image: "assets/projects/relay.svg",
        meta: "Windows · C# · WPF · WinRT",
        html: `
          <div class="paragraph">
            <strong>Relay</strong> is a multi-protocol desktop client for Windows: one small, native window for chat, file transfer and quick remote sessions.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="Relay — network artwork">
              <img src="{{shot2}}" alt="Relay — nodes artwork">
            </div>
          </div>
          <div class="paragraph">
            <strong>Main features</strong>
            <ul>
              <li>Three protocols behind a single, calm message list</li>
              <li>Adaptive layouts for touch and keyboard, including full keyboard shortcuts</li>
              <li>Small footprint: under 40 MB at rest and ready in less than a second</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice">
              Source code is available on <a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub</a>.
            </div>
          </div>
        `,
      },
      {
        id: "pulseboard",
        name: "Pulseboard",
        accent: "#5457d6",
        image: "assets/projects/pulseboard.svg",
        wide: true,
        meta: "Web app · React · TypeScript · Node.js",
        html: `
          <div class="paragraph">
            <strong>Pulseboard</strong> is a self-hosted analytics dashboard that turns dull event streams into something you actually want to open on a Monday. Drag widgets onto boards, save views and share them with your team.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="Pulseboard — dashboard artwork">
              <img src="{{shot2}}" alt="Pulseboard — charts artwork">
            </div>
          </div>
          <div class="paragraph">
            <strong>Main features</strong>
            <ul>
              <li>Composable widgets: funnels, retention tables, live counters and SQL-backed charts</li>
              <li>Saved views, scheduled snapshots and alerts to Slack or email</li>
              <li>Multi-tenant workspaces with role-based access</li>
              <li>Pluggable event sources — webhooks, SDKs and CSV uploads</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice">
              Live demo and documentation on <a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub</a>.
            </div>
          </div>
        `,
      },
      {
        id: "tidy",
        name: "Tidy",
        accent: "#0f9d70",
        image: "assets/projects/tidy.svg",
        meta: "PWA · JavaScript · IndexedDB",
        html: `
          <div class="paragraph">
            <strong>Tidy</strong> is an offline-first task manager for people who live in their browser. Nothing to install, nothing to sign up for — your to-dos stay on your device and sync when you want them to.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="Tidy — task list artwork">
              <img src="{{shot2}}" alt="Tidy — tasks artwork">
            </div>
          </div>
          <div class="paragraph">
            <strong>Main features</strong>
            <ul>
              <li>Fully offline with IndexedDB, service-worker caching and optional background sync</li>
              <li>Natural-language input such as "pay rent every 1st friday"</li>
              <li>Keyboard-first navigation and a command palette for everything else</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice">
              Code is on <a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub</a>.
            </div>
          </div>
        `,
      },
      {
        id: "inkwell",
        name: "Inkwell",
        accent: "#7a4ddb",
        image: "assets/projects/inkwell.svg",
        meta: "Desktop app · Tauri · JavaScript",
        html: `
          <div class="paragraph">
            <strong>Inkwell</strong> is a calm Markdown notes app: one folder of plain <code>.md</code> files, a fast fuzzy search and a preview that gets out of your way.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="Inkwell — notes artwork">
              <img src="{{shot2}}" alt="Inkwell — writing artwork">
            </div>
          </div>
          <div class="paragraph">
            <strong>Main features</strong>
            <ul>
              <li>Local-first library — no lock-in, just plain Markdown files in a folder you choose</li>
              <li>Wiki-style links, backlinks and a small graph preview</li>
              <li>Focus mode, typewriter scrolling and clean PDF export</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice">
              Source code is on <a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub</a>.
            </div>
          </div>
        `,
      },
      {
        id: "mailpost",
        name: "Mailpost",
        accent: "#d93a3a",
        image: "assets/projects/mailpost.svg",
        wide: true,
        meta: "CLI + web UI · Node.js · TypeScript",
        html: `
          <div class="paragraph">
            <strong>Mailpost</strong> is a small tool that turns a folder of templates and a CSV into personalised, scheduled emails — with a dry-run preview for every recipient before anything is sent.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="Mailpost — terminal artwork">
              <img src="{{shot2}}" alt="Mailpost — sending artwork">
            </div>
          </div>
          <div class="paragraph">
            <strong>Main features</strong>
            <ul>
              <li>MJML and Handlebars templates fed by a CSV or a Google Sheet</li>
              <li>Dry-run previews, throttling and automatic retries with sensible defaults</li>
              <li>One config file; run it locally or deploy it to any Node host</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice">
              Source and docs on <a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub</a>.
            </div>
          </div>
        `,
      },
    ],
  },

  /* ------------------------------- Resume ------------------------------- */

  resume: {
    introHtml: `
      <p>
        I'm an experienced developer based in Bristol, UK. After graduating with a computer science degree in 2016,
        I've spent {{years}} years building games, full-stack products and the tools in between.
      </p>
      <p>
        I love teamwork, and I love working in small companies where everyone knows each other and everyone's work matters.
      </p>
      <p>
        Right now I'm running a one-person game studio, <strong>Northlight Games</strong>.
      </p>
      <p>
        Besides development, I'm passionate about video games (obviously), and I love cinema, hiking and cycling.
      </p>
    `,
    experience: [
      {
        role: "Game Developer",
        company: "Northlight Games",
        period: "2023 – Present",
        bullets: [
          "Designing and developing commercial games, from first prototype to store page.",
          "- Working on <strong>Hollow Creek</strong>, launching in 2027 on Steam.",
          "- Released <strong>Ferris Days</strong>, available now on Steam.",
          "- Released <strong>Neon Drift</strong> and a batch of hyper-casual titles on Android.",
        ],
        stack: "Unity · C# · Blender · Aseprite · Photoshop · FMOD",
      },
      {
        role: "Frontend Developer",
        company: "Meridian Labs",
        period: "2021 – 2023",
        bullets: [
          "Built a dashboard and shared component system used across three internal products.",
          "Introduced end-to-end tests and visual regression checks to the release pipeline.",
        ],
        stack: "React · TypeScript · Vite · Playwright · Azure DevOps",
      },
      {
        role: "Backend Developer",
        company: "Corvid Systems",
        period: "2019 – 2021",
        bullets: [
          "Added features, fixed bugs and improved performance across a fleet of backend services.",
          "Worked in a microservice architecture running on Kubernetes with Helm charts.",
        ],
        stack: ".NET · PostgreSQL · Elasticsearch · Keycloak · Kubernetes · Helm",
      },
      {
        role: "Full-stack Developer",
        company: "Bluebird Studio",
        period: "2017 – 2019",
        bullets: [
          "Designed and shipped frontend and backend features, plus new search and mobile APIs.",
          "Redesigned the booking and subscription workflows, and improved CI and test coverage.",
          "Mentored two junior developers and ran the team's rotating scrum rituals.",
        ],
        stack: "C# · ASP.NET MVC · Web API · SQL Server · Azure · JavaScript · Jenkins",
      },
    ],
    skills: [
      {
        title: "Languages",
        items: ["C#", "JavaScript", "TypeScript", "SQL", "HTML & CSS"],
      },
      {
        title: "Game development",
        items: ["Unity", "Blender", "Aseprite", "Photoshop", "FMOD", "Level design"],
      },
      {
        title: "Tools & platforms",
        items: [".NET", "Node.js", "PostgreSQL", "Redis", "Docker", "Kubernetes", "Azure", "Git"],
      },
      {
        title: "Web & full-stack",
        items: ["React", "Vue", "Vite", "ASP.NET", "Playwright", "Figma"],
      },
    ],
    education: [
      {
        school: "Riverside University — 2017",
        degree: "M.Sc. Computer Science",
        note: "Specialised in distributed systems and computer graphics.",
      },
      {
        school: "Kingsbridge University — 2015",
        degree: "B.Sc. Computer Science",
        note: "Specialised in software engineering.",
      },
    ],
    languages: [
      { name: "English", note: "Native speaker (with a slightly suspicious accent on Mondays)" },
      { name: "French", note: "Conversational — good enough to order dinner and argue about films" },
      { name: "German", note: "Basic conversation, improving slowly" },
    ],
    interests: [
      {
        title: "I ♥ Video games",
        text: "Some of my all-time favourites: Dark Souls, S.T.A.L.K.E.R., Hunt: Showdown and Into the Breach. I love playing them, talking about them, studying them and designing them.",
      },
      {
        title: "I ♥ Cinema",
        text: "Denis Villeneuve and Bong Joon-ho on repeat. Also a long-running TV habit: Breaking Bad, Fargo, Severance and anything with a good score.",
      },
      {
        title: "I ♥ Making things",
        text: "Sketching UI ideas, printing small 3D parts, and slowly getting better at pixel art.",
      },
      {
        title: "I ♥ The outdoors",
        text: "Cycling, long-distance hiking and running — anything that gets me outside after a week at the keyboard.",
      },
      {
        title: "I ♥ Travel",
        text: "Ireland, Iceland, Japan, Portugal, Scotland, California… hopefully the list keeps growing.",
      },
    ],
  },

  /* ------------------------------- Contact ------------------------------ */

  contact: {
    intro:
      "Want to talk about a project, a role or a game idea? My inbox is always open — I usually reply within a day or two.",
    links: [
      { label: "Email", value: "hello@alexcarter.dev", href: "mailto:hello@alexcarter.dev", icon: "mail" },
      { label: "GitHub", value: "github.com/alexcarter", href: "https://github.com/", icon: "github", external: true },
      { label: "LinkedIn", value: "linkedin.com/in/alexcarter", href: "https://www.linkedin.com/", icon: "linkedin", external: true },
      { label: "itch.io", value: "alexcarter.itch.io", href: "https://itch.io/", icon: "itch", external: true },
      { label: "X", value: "@alexcarter", href: "https://x.com/", icon: "x", external: true },
    ],
  },
};
