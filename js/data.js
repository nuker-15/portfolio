/* ==========================================================================
   Portfolio content — edit this file to make the site yours.
   --------------------------------------------------------------------------
   • Profile, About, Resume and Contact are populated from "resume 2026.pdf".
   • Games features 22 real titles: World Cricket Championship 1–3 (Nextwave
     Multimedia) and 19 MindGymm games (IACG Multimedia College), using official
     artwork; MindGymm dialog screenshots are captured from the live builds.
   • Other projects are still sample placeholders (see placeholderNote) until
     real apps or tools are added.
   • {{years}} in any text is replaced by years since owner.careerStart.
   • {{shot1}}, {{shot2}}, … inside a project's html use the project's `shots`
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
      "A look at the games I've contributed to: mobile cricket titles from the World Cricket Championship series (Nextwave Multimedia) and 19 cognitive-training games built in Unity for MindGymm (IACG Multimedia College).",
    footnoteHtml:
      'Covers and key art are official artwork from <a href="https://www.nextwavemultimedia.com/" target="_blank" rel="noopener noreferrer">Nextwave Multimedia</a> (World Cricket Championship) and <a href="https://mindgymm.com/" target="_blank" rel="noopener noreferrer">MindGymm</a>; MindGymm gameplay screenshots are captured from the live builds on the platform. All rights remain with their respective owners. Familiar engines: Unity, Raylib, Godot and GDevelop. <a href="#/contact">Get in touch</a> if you\'d like to know more about my work.',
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
        id: "build-a-city",
        name: "Build A City",
        accent: "#1f8fc4",
        image: "assets/projects/build-a-city.svg",
        shots: [
          "assets/projects/build-a-city-shot1.jpg",
          "assets/projects/build-a-city-shot2.jpg",
          "assets/projects/build-a-city-shot3.jpg",
        ],
        meta: "Unity WebGL · Math · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Build A City</strong> is a MindGymm math game: compare and manipulate fractions, decimals and percentages to construct buildings and grow your city.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Build A City — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>Pick a plot on the street to start building</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>Mark 1/4 of the rod to match the fraction</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> comparative arithmetic with fractions, decimals and percentages; mathematical reasoning.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/build-a-city" target="_blank" rel="noopener noreferrer">Build A City</a>.
            </div>
          </div>
        `,
      },
      {
        id: "spectrum-shift",
        name: "Spectrum Shift",
        accent: "#8e3fc4",
        image: "assets/projects/spectrum-shift.svg",
        shots: [
          "assets/projects/spectrum-shift-shot1.jpg",
          "assets/projects/spectrum-shift-shot2.jpg",
          "assets/projects/spectrum-shift-shot3.jpg",
          "assets/projects/spectrum-shift-shot4.jpg",
        ],
        meta: "Unity WebGL · Language · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Spectrum Shift</strong> is a MindGymm language game: arrange words in order of meaning or severity.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Spectrum Shift — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>Four related words arrive out of order</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>Drag a word to its place on the scale</figcaption></figure>
              <figure><img src="{{shot4}}" alt=""><figcaption>Ordered from quietest to loudest, ready to submit</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> vocabulary, language comprehension, and recognising subtle differences between related words.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/spectrum-shift" target="_blank" rel="noopener noreferrer">Spectrum Shift</a>.
            </div>
          </div>
        `,
      },
      {
        id: "memory-tiles",
        name: "Memory Tiles",
        accent: "#1c4f8a",
        image: "assets/projects/memory-tiles.svg",
        shots: [
          "assets/projects/memory-tiles-shot1.jpg",
          "assets/projects/memory-tiles-shot2.jpg",
          "assets/projects/memory-tiles-shot3.jpg",
        ],
        meta: "Unity WebGL · Memory · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Memory Tiles</strong> (shown in-game as Memory Matrix) is a MindGymm memory game: memorise the highlighted tiles on a grid, then recreate their positions accurately.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Memory Tiles (Memory Matrix) — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>Memorise the highlighted tiles before they vanish</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>Rebuild the pattern from memory, tile by tile</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> spatial recall, visual memory, focus and short-term memory.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/memory-tiles" target="_blank" rel="noopener noreferrer">Memory Tiles</a>.
            </div>
          </div>
        `,
      },
      {
        id: "sprout-recall",
        name: "Sprout Recall",
        accent: "#5f8a18",
        image: "assets/projects/sprout-recall.svg",
        shots: [
          "assets/projects/sprout-recall-shot1.jpg",
          "assets/projects/sprout-recall-shot2.jpg",
          "assets/projects/sprout-recall-shot3.jpg",
          "assets/projects/sprout-recall-shot4.jpg",
        ],
        meta: "Unity WebGL · Memory · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Sprout Recall</strong> is a MindGymm memory game: study the bumper positions on the board, then predict the ball's path as it bounces across.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Sprout Recall — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>Memorise where the bumpers sit</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>Bumpers hidden: predict where the ball will exit</figcaption></figure>
              <figure><img src="{{shot4}}" alt=""><figcaption>The ball bounces off each hidden bumper it hits</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> spatial reasoning, visual memory and anticipating movement.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/sprout-recall" target="_blank" rel="noopener noreferrer">Sprout Recall</a>.
            </div>
          </div>
        `,
      },
      {
        id: "flight-rush",
        name: "Flight Rush",
        accent: "#1b77a8",
        image: "assets/projects/flight-rush.svg",
        shots: [
          "assets/projects/flight-rush-shot1.jpg",
          "assets/projects/flight-rush-shot2.jpg",
          "assets/projects/flight-rush-shot3.jpg",
          "assets/projects/flight-rush-shot4.jpg",
        ],
        meta: "Unity WebGL · Perception · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Flight Rush</strong> is a MindGymm perception game: remember and quickly identify the aircraft from the previous round.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Flight Rush — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>Tap the first aircraft to take off</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>A new aircraft joins: tap the one you saw last round</figcaption></figure>
              <figure><img src="{{shot4}}" alt=""><figcaption>Aircraft, colours and positions keep changing</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> memory, visual perception, attention and processing speed.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/flight-rush" target="_blank" rel="noopener noreferrer">Flight Rush</a>.
            </div>
          </div>
        `,
      },
      {
        id: "cop-chase",
        name: "Cop Chase",
        accent: "#2f97ad",
        image: "assets/projects/cop-chase.svg",
        shots: [
          "assets/projects/cop-chase-shot1.jpg",
          "assets/projects/cop-chase-shot2.jpg",
          "assets/projects/cop-chase-shot3.jpg",
          "assets/projects/cop-chase-shot4.jpg",
        ],
        meta: "Unity WebGL · Problem solving · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Cop Chase</strong> is a MindGymm problem-solving game: plan a safe route to the treasure while avoiding moving obstacles and getting caught.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Cop Chase — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>Draw a route to the loot around the patrol's loop</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>Press Go: your car and the patrol move together</figcaption></figure>
              <figure><img src="{{shot4}}" alt=""><figcaption>Reach the loot uncaught for a perfect-path bonus</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> spatial reasoning, planning and anticipating changing paths.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/cop-chase" target="_blank" rel="noopener noreferrer">Cop Chase</a>.
            </div>
          </div>
        `,
      },
      {
        id: "shape-chance",
        name: "Shape Chance",
        accent: "#3f8a52",
        image: "assets/projects/shape-chance.svg",
        shots: [
          "assets/projects/shape-chance-shot1.jpg",
          "assets/projects/shape-chance-shot2.jpg",
          "assets/projects/shape-chance-shot3.jpg",
        ],
        meta: "Unity WebGL · Math · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Shape Chance</strong> is a MindGymm math game: train your probabilistic reasoning by setting up card tricks — read the deck, trust the odds and match the card pattern that gives you the best shot.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Shape Chance — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>Read the odds the board has to satisfy</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>Add cards until the probabilities match</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> probability, comparative reasoning and decision-making.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/shape-chance" target="_blank" rel="noopener noreferrer">Shape Chance</a>.
            </div>
          </div>
        `,
      },
      {
        id: "phase-shift",
        name: "Phase Shift",
        accent: "#6a2aa8",
        image: "assets/projects/phase-shift.svg",
        shots: [
          "assets/projects/phase-shift-shot1.jpg",
          "assets/projects/phase-shift-shot2.jpg",
          "assets/projects/phase-shift-shot3.jpg",
          "assets/projects/phase-shift-shot4.jpg",
        ],
        meta: "Unity WebGL · Flexibility · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Phase Shift</strong> is a MindGymm flexibility game: match tiles by shape or colour as the rules suddenly flip — switch fast and keep your streak alive without locking onto the wrong cue.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Phase Shift — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>A tall tile has to match by colour</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>Slot it next to a tile of the same colour</figcaption></figure>
              <figure><img src="{{shot4}}" alt=""><figcaption>The next tile is wide, so the rule flips to shape</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> cognitive flexibility, rule switching, attention and processing speed.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/phase-shift" target="_blank" rel="noopener noreferrer">Phase Shift</a>.
            </div>
          </div>
        `,
      },
      {
        id: "dino-heist",
        name: "Dino Heist",
        accent: "#c43c22",
        image: "assets/projects/dino-heist.svg",
        shots: [
          "assets/projects/dino-heist-shot1.jpg",
          "assets/projects/dino-heist-shot2.jpg",
          "assets/projects/dino-heist-shot3.jpg",
          "assets/projects/dino-heist-shot4.jpg",
        ],
        meta: "Unity WebGL · Flexibility · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Dino Heist</strong> is a MindGymm flexibility game: a dinosaur pulls off a heist by switching its thinking as the challenge changes.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Dino Heist — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>The sign shows what to steal: skip or grab each exhibit</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>Ticks and crosses mark right and wrong calls</figcaption></figure>
              <figure><img src="{{shot4}}" alt=""><figcaption>The target changes mid-run, so the rule does too</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> cognitive flexibility and switching between rules.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/dino-heist" target="_blank" rel="noopener noreferrer">Dino Heist</a>.
            </div>
          </div>
        `,
      },
      {
        id: "maze-chase",
        name: "Maze Chase",
        accent: "#4f8a6f",
        image: "assets/projects/maze-chase.svg",
        shots: [
          "assets/projects/maze-chase-shot1.jpg",
          "assets/projects/maze-chase-shot2.jpg",
          "assets/projects/maze-chase-shot3.jpg",
        ],
        meta: "Unity WebGL · Speed · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Maze Chase</strong> is a MindGymm speed game: guide your car through a rotating maze to the goal before your rival — and watch out, when the maze rotates your controls reverse too.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Maze Chase — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>Find a route from the car to the chequered flag</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>The maze rotates as you drive, and the controls turn with it</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> spatial orientation, speed and adapting to reversed controls.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/maze-chase" target="_blank" rel="noopener noreferrer">Maze Chase</a>.
            </div>
          </div>
        `,
      },
      {
        id: "follow-along",
        name: "Follow Along",
        accent: "#d9962a",
        image: "assets/projects/follow-along.svg",
        shots: [
          "assets/projects/follow-along-shot1.jpg",
          "assets/projects/follow-along-shot2.jpg",
          "assets/projects/follow-along-shot3.jpg",
          "assets/projects/follow-along-shot4.jpg",
        ],
        meta: "Unity WebGL · Attention · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Follow Along</strong> is a MindGymm attention game: memorise the symbols on the board, watch it spin, then find every symbol again in its new position.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Follow Along — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>Memorise where each symbol sits</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>The tiles flip over and shuffle</figcaption></figure>
              <figure><img src="{{shot4}}" alt=""><figcaption>Find each symbol in its new position</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> working memory, divided attention and visual tracking.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/follow-along" target="_blank" rel="noopener noreferrer">Follow Along</a>.
            </div>
          </div>
        `,
      },
      {
        id: "probably-treasure",
        name: "Probably Treasure",
        accent: "#b97f24",
        image: "assets/projects/probably-treasure.svg",
        shots: [
          "assets/projects/probably-treasure-shot1.jpg",
          "assets/projects/probably-treasure-shot2.jpg",
          "assets/projects/probably-treasure-shot3.jpg",
          "assets/projects/probably-treasure-shot4.jpg",
        ],
        meta: "Unity WebGL · Problem solving · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Probably Treasure</strong> is a MindGymm problem-solving game: explore a hidden island, use the clues to locate treasures, avoid bombs and uncover rewards.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Probably Treasure — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>Every island is a network of dig sites</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>Signs count the treasure and bombs nearby</figcaption></figure>
              <figure><img src="{{shot4}}" alt=""><figcaption>A treasure found, with empty holes narrowing the rest</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> problem solving, deduction and planning.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/probably-treasure" target="_blank" rel="noopener noreferrer">Probably Treasure</a>.
            </div>
          </div>
        `,
      },
      {
        id: "number-relay",
        name: "Number Relay",
        accent: "#d9773f",
        image: "assets/projects/number-relay.svg",
        shots: [
          "assets/projects/number-relay-shot1.jpg",
          "assets/projects/number-relay-shot2.jpg",
          "assets/projects/number-relay-shot3.jpg",
          "assets/projects/number-relay-shot4.jpg",
        ],
        meta: "Unity WebGL · Math · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Number Relay</strong> is a MindGymm math game: perform quick arithmetic operations to solve the relay.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Number Relay — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>Solve the first sum: 11 + 1</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>Your answer turns face down and becomes the next number</figcaption></figure>
              <figure><img src="{{shot4}}" alt=""><figcaption>Add 7 to a number you now have to remember</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> mental arithmetic and calculation fluency.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/number-relay" target="_blank" rel="noopener noreferrer">Number Relay</a>.
            </div>
          </div>
        `,
      },
      {
        id: "neuron-activation",
        name: "Neuron Activation",
        accent: "#7a3cc0",
        image: "assets/projects/neuron-activation.svg",
        shots: [
          "assets/projects/neuron-activation-shot1.jpg",
          "assets/projects/neuron-activation-shot2.jpg",
          "assets/projects/neuron-activation-shot3.jpg",
          "assets/projects/neuron-activation-shot4.jpg",
        ],
        meta: "Unity WebGL · Problem solving · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Neuron Activation</strong> is a MindGymm problem-solving game: click a neuron to flip it and its neighbours, then restore the whole board before time runs out. Back-to-back solves move you up to harder levels, while slow solves send you back down.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Neuron Activation — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>A network of red and blue neurons to restore</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>Clicking a neuron sends a pulse to its neighbours</figcaption></figure>
              <figure><img src="{{shot4}}" alt=""><figcaption>Every connected neuron flips colour</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> logical reasoning, planning, working memory and speed.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/neuron-activation" target="_blank" rel="noopener noreferrer">Neuron Activation</a>.
            </div>
          </div>
        `,
      },
      {
        id: "ocean-trace",
        name: "Ocean Trace",
        accent: "#0c8fa8",
        image: "assets/projects/ocean-trace.svg",
        shots: [
          "assets/projects/ocean-trace-shot1.jpg",
          "assets/projects/ocean-trace-shot2.jpg",
          "assets/projects/ocean-trace-shot3.jpg",
          "assets/projects/ocean-trace-shot4.jpg",
        ],
        meta: "Unity WebGL · Spatial · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Ocean Trace</strong> is a MindGymm spatial game: connect five dots to create as many unique patterns as possible.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Ocean Trace — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>Five dots, 45 seconds</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>Join the dots one at a time</figcaption></figure>
              <figure><img src="{{shot4}}" alt=""><figcaption>All five connected makes a pattern</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> spatial reasoning, visual perception and cognitive flexibility.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/ocean-trace" target="_blank" rel="noopener noreferrer">Ocean Trace</a>.
            </div>
          </div>
        `,
      },
      {
        id: "cover-n-coat",
        name: "Cover N' Coat",
        accent: "#c08c10",
        image: "assets/projects/cover-n-coat.svg",
        shots: [
          "assets/projects/cover-n-coat-shot1.jpg",
          "assets/projects/cover-n-coat-shot2.jpg",
          "assets/projects/cover-n-coat-shot3.jpg",
          "assets/projects/cover-n-coat-shot4.jpg",
        ],
        meta: "Unity WebGL · Spatial · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Cover N' Coat</strong> is a MindGymm spatial game: study the target design and recreate its pattern by masking and painting the balls in the right order.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Cover N' Coat — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>Dip the ball in paint to lay down a base coat</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>Wrap tape around it to mask an area</figcaption></figure>
              <figure><img src="{{shot4}}" alt=""><figcaption>Add the next colour around the mask to match the target</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> spatial reasoning, sequencing and visual planning.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/cover-n-coat" target="_blank" rel="noopener noreferrer">Cover N' Coat</a>.
            </div>
          </div>
        `,
      },
      {
        id: "connect-the-dots",
        name: "Connect the dots",
        accent: "#3a8f7d",
        image: "assets/projects/connect-the-dots.svg",
        shots: [
          "assets/projects/connect-the-dots-shot1.jpg",
          "assets/projects/connect-the-dots-shot2.jpg",
          "assets/projects/connect-the-dots-shot3.jpg",
          "assets/projects/connect-the-dots-shot4.jpg",
        ],
        meta: "Unity WebGL · Planning · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Connect the dots</strong> is a MindGymm planning game: plan one unbroken route through every open square on the grid, moving only up, down, left or right while working around blocked squares and dead ends.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Connect the dots — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>Clear a level to unlock the next</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>Draw one unbroken route around the blocked squares</figcaption></figure>
              <figure><img src="{{shot4}}" alt=""><figcaption>Plan ahead: every open dot has to be covered</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> spatial reasoning, route planning and forward planning.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/connect-the-dots" target="_blank" rel="noopener noreferrer">Connect the dots</a>.
            </div>
          </div>
        `,
      },
      {
        id: "code-break",
        name: "Code Break",
        accent: "#6b4635",
        image: "assets/projects/code-break.svg",
        shots: [
          "assets/projects/code-break-shot1.jpg",
          "assets/projects/code-break-shot2.jpg",
          "assets/projects/code-break-shot3.jpg",
          "assets/projects/code-break-shot4.jpg",
        ],
        meta: "Unity WebGL · Problem solving · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Code Break</strong> is a MindGymm problem-solving game: find the right combination by asking the right questions. Each question costs clue points, so pick the ones that narrow the answer most, then guess the combination — wrong guesses cost score and cracking the code moves you up a level.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Code Break — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>Three hidden numbers and a limited clue budget</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>Choose a question to ask the Code Keeper</figcaption></figure>
              <figure><img src="{{shot4}}" alt=""><figcaption>The answer costs points and lands in your notes</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> deduction, logical reasoning and problem solving.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/code-break" target="_blank" rel="noopener noreferrer">Code Break</a>.
            </div>
          </div>
        `,
      },
      {
        id: "read-right",
        name: "Read Right",
        accent: "#9c4a5c",
        image: "assets/projects/read-right.svg",
        shots: [
          "assets/projects/read-right-shot1.jpg",
          "assets/projects/read-right-shot2.jpg",
          "assets/projects/read-right-shot3.jpg",
        ],
        meta: "Unity WebGL · Speed · MindGymm",
        html: `
          <div class="paragraph">
            <strong>Read Right</strong> is a MindGymm read-aloud game: it shows a passage, listens through your microphone and lights up each word as you read. At the end it shows how many words were read just right and which ones are worth another look.
          </div>
          <div class="paragraph">
            <div class="shot-grid">
              <figure><img src="{{shot1}}" alt="Read Right — title screen"><figcaption>Title screen</figcaption></figure>
              <figure><img src="{{shot2}}" alt=""><figcaption>Read the passage aloud and the current word lights up</figcaption></figure>
              <figure><img src="{{shot3}}" alt=""><figcaption>Words you have read fade as you move through the text</figcaption></figure>
            </div>
          </div>
          <div class="paragraph">
            <strong>Skills:</strong> reading fluency, pronunciation and reading speed.
          </div>
          <div class="paragraph">
            <div class="notice">
              Play on MindGymm: <a href="https://mindgymm.com/dashboard/games/read-right" target="_blank" rel="noopener noreferrer">Read Right</a>.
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
