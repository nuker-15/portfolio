# Alex Carter — Portfolio

A minimal, dark portfolio site in **plain HTML, CSS and JavaScript** — no frameworks, no build step, no dependencies to install. The visual language (palette, type scale, 3-column project mosaic, accent-coloured project dialogs, resume and print layout) follows [schouffy.github.io](https://schouffy.github.io/#/), with original content and artwork.

> **Demo content:** “Alex Carter” is a fictional persona used as editable placeholder content. Replace the details in `js/data.js` and the files in `assets/` before publishing.

## Pages

| Route | Page |
| --- | --- |
| `#/` | About me — intro and portrait |
| `#/game-projects` | Games — mosaic grid of 8 projects with detail dialogs |
| `#/other-projects` | Apps & tools — grid of 6 projects with detail dialogs |
| `#/resume` | Resume — experience, skills, education, languages, interests, plus a **Print / Save as PDF** button |
| `#/contact` | Contact — email and social links |
| anything else | 404 page |

Hash routing means every page works from `file://`, GitHub Pages, Netlify or any static host, with no server rewrite rules.

## Preview locally

Open `index.html` in a browser, or serve the folder:

```powershell
# Python 3
python -m http.server 8000
# then visit http://localhost:8000
```

## Project structure

```text
Portfolio/
├── index.html          Page shell: nav, <main>, footer, <noscript>
├── css/
│   └── style.css       All styles (mobile-first, breakpoint at 620px, print, reduced motion)
├── js/
│   ├── data.js         ← all editable content lives here (window.PORTFOLIO_DATA)
│   └── app.js          Hash router, page templates, project dialogs, focus handling
├── assets/
│   ├── avatar.svg      Portrait used on About, Resume and as the favicon
│   └── projects/       Cover, screenshot 1 and screenshot 2 for each project (42 SVGs)
└── README.md
```

Only `index.html`, `css/`, `js/` and `assets/` are needed to deploy.

## Customising

Everything text-related is in **`js/data.js`**. Edit it with any text editor and reload the page.

- **`owner`** — name, role, email, `careerStart` (year used to fill `{{years}}` placeholders), avatar path, and optional `repoUrl` for the footer credit. Leave `repoUrl` empty to remove the link.
- **`aboutHtml`** — About page copy. HTML is allowed; use `{{years}}` for years of experience.
- **`games` / `other`** — page title, intro, optional footnote, and a `projects` array. Each project has:
  - `id` — unique slug (used in `data-project` and for locating screenshots)
  - `name`, `accent` (6-digit hex), `meta` (small line shown at the top of the dialog)
  - `image` — cover path
  - `wide: true` — spans 2 columns in the desktop mosaic
  - `high: true` — spans 2 rows
  - `html` — dialog body. Use `<div class="paragraph">…</div>` blocks, `.shot-grid` for two images, `.notice` (green) or `.notice.yellow` for callouts, and `{{shot1}}` / `{{shot2}}` for screenshots
- **`resume`** — intro HTML, `experience`, `skills`, `education`, `languages` and `interests` lists. Lists in the dialog/copy support the small HTML subset shown in the file.
- **`contact`** — intro and `links` (`label`, `value`, `href`, `icon`, `external`). Available icons: `mail`, `github`, `linkedin`, `itch`, `x`.

### Project images

For a project whose `image` is `assets/projects/my-game.svg`, `{{shot1}}` and `{{shot2}}` resolve to `assets/projects/my-game-shot1.svg` and `assets/projects/my-game-shot2.svg`. Covers look best at **800×800** (they are cropped to fill the card); screenshots at **1200×675**. SVG, PNG, JPG and WebP all work — update the file names in `data.js` if you change extensions.

### Mosaic layout

The desktop grid has 3 equal columns and 20px gaps; mobile is a single column. Mix `wide` and `high` cards so the rows fill without gaps — the supplied 8 games and 6 apps are balanced for this grid. Adding or removing projects may require adjusting the flags.

## Styling notes

- Design tokens (backgrounds, text, font stack) are CSS custom properties at the top of `css/style.css`.
- The font is **Karla** loaded from Google Fonts. For offline use, self-host the font and swap the `<link>` in `index.html`.
- Breakpoint: `620px`. Below it the nav wraps, projects become one column, and page text is justified (matching the reference).
- The resume **Print / Save as PDF** button calls `window.print()`. Print styles hide the header, footer, portrait, buttons and project dialogs and render a clean black-on-white document. If you prefer linking to a real PDF, replace the button with an `<a href="…pdf">`.
- `prefers-reduced-motion` is respected; dialogs support `Esc`, overlay click, focus trapping and restore focus to the card that opened them.

## Deploying

Push the folder to any static host. For GitHub Pages, publish from the repository root (or copy `index.html`, `css/`, `js/` and `assets/` into the Pages folder). No configuration is required.
