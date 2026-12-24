/* ==========================================================================
   Portfolio content — edit this file to make the site yours.
   --------------------------------------------------------------------------
   • Profile, About, Resume and Contact are populated from "resume 2026.pdf".
   • Games features real titles and official artwork from Nextwave Multimedia
     (WCC series 1–3) and MindGymm (IACG Multimedia College).
   • Other projects are still sample placeholders (see placeholderNote) until
     real apps or tools are added.
   • {{years}} in any text is replaced by years since owner.careerStart.
   • {{shot1}} / {{shot2}} inside a project's html use the project's `shots`
     array when set, otherwise "<image name>-shot1.<ext>" / "-shot2.<ext>".
   • Project html is rendered as-is; everything else is escaped for safety.
   • accent colours must be 6-digit hex (used for the title bar + dialog).
   ========================================================================== */

window.PORTFOLIO_DATA = {
  owner: {
    name: "Dhanush S.",
    role: "Game Developer",
    email: "dhanushsairam@gmail.com",
    careerStart: 2022,
    // Generic pixel-art avatar (placeholder — replace with your own image).
    avatar: "assets/avatar.svg",
    // Footer credit: "Portfolio by Dhanush S.". Set repoUrl to link the word
    // "Portfolio" to your repository, or leave it empty for plain text.
    repoUrl: "",
  },

  /* ------------------------------ About me ------------------------------ */

  aboutHtml: `
    <p>
      I'm <strong>Dhanush S.</strong>, a game developer based in Chennai, Tamil Nadu, with over 3 years of
      experience working with the <strong>Unity</strong> game engine. I'm also familiar with other engines such as
      Raylib, Godot and GDevelop.
    </p>
    <p>
      I'm skilled at creating and implementing new features, optimizing game performance, and debugging and fixing
      bugs. At <strong>Nextwave Multimedia</strong> I worked on the <strong>World Cricket Championship</strong> series
      (1–3), and I've also built VR, AR and multiplayer titles and prototypes of new mechanics.
    </p>
    <p>
      I'm currently a Game Developer at <strong>IACG Multimedia College</strong> in Hyderabad, building
      cognitive-training games for the <a href="#/game-projects">MindGymm</a> platform. Want to talk about a role or a
      game idea? Email me at <a href="mailto:dhanushsairam@gmail.com">dhanushsairam@gmail.com</a> or
      <a href="#/contact">get in touch here</a>.
    </p>
  `,

  /* -------------------------------- Games ------------------------------- */

  games: {
    title: "Games",
    intro:
      "A look at the games and platforms I've contributed to: mobile cricket titles from the World Cricket Championship series and cognitive-training games built for MindGymm.",
    footnoteHtml:
      'Screenshots and key art are official assets from <a href="https://www.nextwavemultimedia.com/" target="_blank" rel="noopener noreferrer">Nextwave Multimedia</a> and <a href="https://mindgymm.com/" target="_blank" rel="noopener noreferrer">MindGymm</a>. Familiar engines: Unity, Raylib, Godot and GDevelop. <a href="#/contact">Get in touch</a> if you\'d like to know more about my work.',
    projects: [
      {
        id: "wcc2",
        name: "World Cricket Championship 2",
        accent: "#2438c8",
        image: "assets/projects/wcc2-cover.jpg",
        shots: ["assets/projects/wcc2-shot1.jpg", "assets/projects/wcc2-shot2.jpg"],
        wide: true,
        meta: "2015 · Mobile cricket · Nextwave Multimedia",
        html: `
          <div class="paragraph">
            <strong>World Cricket Championship 2 (WCC2)</strong> is the breakout sequel in Nextwave Multimedia's mobile cricket franchise, with 28 international and domestic teams, 42 stadiums and more than 150 batting strokes. I worked on the <strong>WCC series (1–3)</strong> as a Trainee Game Developer at Nextwave Multimedia.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="World Cricket Championship 2 — in-match batting gameplay">
              <img src="{{shot2}}" alt="World Cricket Championship 2 — iconic cricket stadiums artwork">
            </div>
          </div>
          <div class="paragraph">
            <strong>Highlights</strong>
            <ul>
              <li>28 teams and 42 stadiums with cinematic cameras and real-time lighting</li>
              <li>150+ strokes, from the helicopter shot to the upper-cut and Dil-scoop</li>
              <li>Career mode, 11+ tournaments, and 1v1 online and local Rivals multiplayer</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice">
              Official game page: <a href="https://www.nextwavemultimedia.com/games/wcc2" target="_blank" rel="noopener noreferrer">Nextwave Multimedia</a> · <a href="https://play.google.com/store/apps/details?id=com.nextwave.wcc2" target="_blank" rel="noopener noreferrer">Google Play</a>.
            </div>
          </div>
        `,
      },
      {
        id: "wcc3",
        name: "World Cricket Championship 3",
        accent: "#6a28c9",
        image: "assets/projects/wcc3-cover.jpg",
        shots: ["assets/projects/wcc3-shot1.jpg", "assets/projects/wcc3-shot2.jpg"],
        high: true,
        meta: "2020 · Mobile cricket · Nextwave Multimedia",
        html: `
          <div class="paragraph">
            <strong>World Cricket Championship 3 (WCC3)</strong> is the next-generation mobile cricket sim from Nextwave Multimedia, with motion-captured batting, bowling and fielding, multilingual commentary, a redesigned Career Mode and real-time 1v1 multiplayer. I worked on the <strong>WCC series (1–3)</strong> at Nextwave Multimedia.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="World Cricket Championship 3 — player auction artwork">
              <img src="{{shot2}}" alt="World Cricket Championship 3 — new stadiums artwork">
            </div>
          </div>
          <div class="paragraph">
            <strong>Highlights</strong>
            <ul>
              <li>Hundreds of motion-captured batting, bowling and fielding actions</li>
              <li>Career Mode, 42 stadiums and commentary in English, Hindi, Tamil, Telugu and more</li>
              <li>Google Play Users' Choice 2020, IGDC Studio Game of the Year 2020 and Gamexx Gold (Simulation, 2021)</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice">
              Official game page: <a href="https://www.nextwavemultimedia.com/games/wcc3" target="_blank" rel="noopener noreferrer">Nextwave Multimedia</a> · <a href="https://play.google.com/store/apps/details?id=com.nextwave.wcc3" target="_blank" rel="noopener noreferrer">Google Play</a>.
            </div>
          </div>
        `,
      },
      {
        id: "wcc",
        name: "World Cricket Championship",
        accent: "#0f7a4a",
        image: "assets/projects/wcc1-cover.jpg",
        shots: ["assets/projects/wcc1-shot1.jpg", "assets/projects/wcc1-shot2.jpg"],
        meta: "2011 · Mobile cricket · Nextwave Multimedia",
        html: `
          <div class="paragraph">
            <strong>World Cricket Championship (WCC)</strong> is the original 2011 title that started Nextwave Multimedia's mobile cricket franchise. It packs three game modes, 32 cricket shots and T20 and ODI World Cups into a pick-up-and-play cricket game. I worked on the <strong>WCC series (1–3)</strong> at Nextwave Multimedia.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="World Cricket Championship — batting gameplay">
              <img src="{{shot2}}" alt="World Cricket Championship — bowling gameplay">
            </div>
          </div>
          <div class="paragraph">
            <strong>Highlights</strong>
            <ul>
              <li>Three game modes: World Cricket Championship, World Premier League and Super Fantasy Cricket League</li>
              <li>32 batting shots, slow-motion sixes, T20 and ODI World Cups, Test matches, Super Over and Super Chase</li>
              <li>Asynchronous multiplayer challenges, 3D graphics, professional commentary and action replays</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice">
              Official game page: <a href="https://www.nextwavemultimedia.com/games/wcc1" target="_blank" rel="noopener noreferrer">Nextwave Multimedia</a> · <a href="https://play.google.com/store/apps/details?id=com.nextwave.wcc_lt" target="_blank" rel="noopener noreferrer">Google Play</a>.
            </div>
          </div>
        `,
      },
      {
        id: "mindgymm",
        name: "MindGymm",
        accent: "#e3892b",
        image: "assets/projects/mindgymm-cover.jpg",
        shots: ["assets/projects/mindgymm-shot1.jpg", "assets/projects/mindgymm-shot2.jpg"],
        meta: "Unity WebGL · Cognitive training · IACG Multimedia College",
        html: `
          <div class="paragraph">
            <strong>MindGymm</strong> is a cognitive-training platform built as a CSR initiative by IACG Multimedia College. As a Game Developer at IACG, I contributed to the Unity/WebGL games behind its daily practice sessions.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <img src="{{shot1}}" alt="MindGymm — official artwork for eight platform games, including Memory Match, ArrowMath and Follow That Fish">
              <img src="{{shot2}}" alt="MindGymm — official key art: Train the skills behind better learning">
            </div>
          </div>
          <div class="paragraph">
            The platform turns cognitive exercises into short, colourful challenges across memory, attention, speed, language, math, problem solving, flexibility and spatial reasoning. Games, difficulty and challenge selection adapt to each learner, with progress tracked across structured daily practice.
          </div>
          <div class="paragraph">
            <strong>Highlights</strong>
            <ul>
              <li>A roster of Unity WebGL mini-games spanning memory, attention, speed, language, math, problem solving, flexibility and spatial skills</li>
              <li>Built for structured daily practice, with adaptive game selection and difficulty for each learner</li>
              <li>Desktop-first browser experience with progress tracking and an analytics dashboard for classrooms and institutes</li>
            </ul>
          </div>
          <div class="paragraph">
            <div class="notice">
              Official platform: <a href="https://mindgymm.com/" target="_blank" rel="noopener noreferrer">mindgymm.com</a>.
            </div>
          </div>
        `,
      },
    ],
  },
  /* ----------------------------- Other projects ----------------------------- */

  other: {
    title: "Other projects",
    intro:
      "Apps, tools and experiments I build outside of game development will live here.",
    placeholderNote:
      "No other projects are listed yet. These six cards are sample placeholders used to demonstrate the layout — they are not actual apps or tools I've made.",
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
        I'm <strong>Dhanush S.</strong>, a game developer based in Chennai, Tamil Nadu, with over 3 years of
        experience working with the Unity game engine. I'm also familiar with Raylib, Godot and GDevelop.
      </p>
      <p>
        I'm skilled at creating and implementing new features, optimizing game performance, and debugging and fixing
        bugs. I've developed cognitive-skill games from scratch, VR, AR and multiplayer titles, and prototypes of new
        mechanics.
      </p>
      <p>
        I'm looking to bring my skills and passion for game development to a challenging new role.
      </p>
    `,
    experience: [
      {
        role: "Game Developer",
        company: "IACG Multimedia College, Hyderabad",
        period: "December 2025 – Present",
        bullets: [
          "Developed games for MindGymm, a cognitive-training platform, from scratch.",
          "Implemented new features and mechanics to enhance gameplay.",
          "Pitched game ideas and developed them into full-fledged games.",
        ],
        stack: "Unity",
      },
      {
        role: "Game Developer",
        company: "Chillout Studio Pvt. Ltd., Manali",
        period: "May 2024 – July 2025",
        bullets: [
          "Developed and implemented new features in Unity-based games.",
          "Made VR, AR and multiplayer games.",
          "Debugged and resolved various bugs to ensure smooth gameplay.",
        ],
        stack: "Unity · VR · AR · Multiplayer",
      },
      {
        role: "Trainee Game Developer",
        company: "Nextwave Multimedia Pvt. Ltd., Chennai",
        period: "June 2022 – October 2023",
        bullets: [
          "Contributed to the World Cricket Championship (WCC) series (1–3).",
          "Developed a couple of games from scratch.",
          "Found and fixed critical bugs.",
          "Prototyped and implemented new mechanics.",
        ],
        stack: "Unity",
      },
    ],
    skills: [
      {
        title: "Game engines",
        items: ["Unity Game Engine", "Raylib", "Godot", "GDevelop"],
      },
      {
        title: "Core skills",
        items: ["Game Feature Implementation", "Performance Optimization", "Debugging & Bug Fixing", "Prototyping"],
      },
      {
        title: "Game types",
        items: ["Cognitive Skill Games", "VR", "AR", "Multiplayer Games"],
      },
    ],
    education: [
      {
        school: "SRM Institute of Science and Technology, Vadapalani",
        degree: "B.Tech in Computer Science and Engineering",
        note: "2017 – 2021",
      },
    ],
    // Not included in the résumé — add entries to show these sections again.
    languages: [],
    interests: [],
  },

  /* ------------------------------- Contact ------------------------------ */

  contact: {
    intro:
      "Want to talk about a role, a project or a game idea? Reach out by email or phone, or connect on LinkedIn.",
    links: [
      {
        label: "Email",
        value: "dhanushsairam@gmail.com",
        href: "mailto:dhanushsairam@gmail.com",
        icon: "mail",
      },
      {
        label: "Phone",
        value: "+91 63801 22254",
        href: "tel:+916380122254",
        icon: "phone",
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/dhanush-sairam-2714a51b3",
        href: "https://www.linkedin.com/in/dhanush-sairam-2714a51b3/",
        icon: "linkedin",
        external: true,
      },
    ],
  },
};
