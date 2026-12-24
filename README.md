# Dhanush S. — Portfolio

A minimal, dark portfolio site in **plain HTML, CSS and JavaScript** — no frameworks, no build step, no dependencies to install. The visual language (palette, type scale, 3-column project mosaic, accent-coloured project dialogs, resume and print layout) follows [schouffy.github.io](https://schouffy.github.io/#/), with original artwork.

> **Content status:** Profile, About, Resume and Contact are populated from `resume 2026.pdf`, and profile facts were extended with the user's WCC (Nextwave Multimedia) and MindGymm (IACG Multimedia College) work. The **Games** page lists 22 real titles — World Cricket Championship 1–3 (Nextwave Multimedia) and 19 MindGymm cognitive-training games (IACG Multimedia College) — with official artwork, real gameplay screenshots and detail dialogs. **Other projects** still uses clearly labelled sample placeholders, and `assets/avatar.svg` is a generic pixel-art avatar. Replace those before publishing.

## Pages

| Route | Page |
| --- | --- |
| `#/` | About me — intro and portrait |
| `#/game-projects` | Games — 22 real titles (World Cricket Championship 1–3 and 19 MindGymm games) with detail dialogs |
| `#/other-projects` | Other projects — 6 sample placeholder cards with detail dialogs |
| `#/resume` | Resume — experience, skills and education, plus a **Print / Save as PDF** button |
| `#/contact` | Contact — email, phone and LinkedIn |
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
│   └── projects/       Cover and screenshot images, plus sample SVG placeholders for Other projects
└── README.md
```

Only `index.html`, `css/`, `js/` and `assets/` are needed to deploy.

## Customising

Everything text-related is in **`js/data.js`**. Edit it with any text editor and reload the page.

- **`owner`** — name, role, email, `careerStart` (year used to fill `{{years}}` placeholders), avatar path, and optional `repoUrl` for the footer credit. Leave `repoUrl` empty to remove the link.
- **`aboutHtml`** — About page copy. HTML is allowed; use `{{years}}` for years of experience.
- **`games` / `other`** — page title, intro, optional `placeholderNote` shown above the grid and at the top of each dialog, optional footnote, and a `projects` array. Each project has:
  - `id` — unique slug (used in `data-project` and for locating screenshots)
  - `name`, `accent` (6-digit hex), `meta` (small line shown at the top of the dialog)
  - `image` — cover path
  - `imagePosition` — optional CSS `background-position` for the cover crop, e.g. `"center 35%"`
  - `shots` — optional array of screenshot paths, used in order as `{{shot1}}`, `{{shot2}}`, `{{shot3}}`…. If omitted, `{{shot1}}` / `{{shot2}}` fall back to `<image basename>-shot1.<ext>` / `-shot2.<ext>` using the cover's extension
  - `wide: true` — spans 2 columns in the desktop mosaic
  - `high: true` — spans 2 rows
  - `html` — dialog body. Use `<div class="paragraph">…</div>` blocks, `.shot-grid` for screenshots (each an `<img>`, or a `<figure>` with a `<figcaption>`), `.notice` (green) or `.notice.yellow` for callouts, and `{{shot1}}` / `{{shot2}}` for screenshots
- **`resume`** — intro HTML, `experience`, `skills`, `education`, `languages` and `interests` lists. `languages` and `interests` are hidden when left as empty arrays. Lists in the dialog/copy support the small HTML subset shown in the file.
- **`contact`** — intro and `links` (`label`, `value`, `href`, `icon`, `external`). Available icons: `mail`, `phone`, `github`, `linkedin`, `itch`, `x`.

### Project images

Each game in `js/data.js` lists its screenshots explicitly with `shots`, so covers and screenshots can use any names or formats (SVG, PNG, JPG, WebP). If `shots` is omitted, a project whose `image` is `assets/projects/my-game.png` resolves `{{shot1}}` and `{{shot2}}` to `assets/projects/my-game-shot1.png` and `assets/projects/my-game-shot2.png`. Covers are cropped to fill the card; landscape images around **1400px wide** and screenshots around **960–1400px wide (16:9)** work well.

Game artwork in `assets/projects/` comes from the official [Nextwave Multimedia](https://www.nextwavemultimedia.com/) game pages (WCC, WCC2 and WCC3) and from [MindGymm](https://mindgymm.com/): each MindGymm game uses its official platform thumbnail as its cover, and the dialog screenshots are captured from the live MindGymm builds. It is used here to describe the games Dhanush worked on; all rights remain with the respective owners.

### Mosaic layout

The desktop grid has 3 equal columns and 20px gaps; mobile is a single column. Mix `wide` and `high` cards so the rows fill without gaps — the 22 game cards (one `wide`, one `high`, 20 standard) fill 8 full rows, and the 6 sample app cards are balanced for this grid. Adding or removing projects may require adjusting the flags.

### Replacing the sample projects

The **Other projects** section still includes a `placeholderNote` in `js/data.js`, which renders a visible notice on the page and inside every project dialog. When you replace the sample entries with your own projects:

1. Update `projects` and the section `intro` / `footnoteHtml`.
2. Remove the section's `placeholderNote` so the notices disappear.
3. Add your own cover and screenshots under `assets/projects/` (and list them in `shots` if the filenames don't follow the `-shot1` / `-shot2` pattern).

The Games section no longer has a `placeholderNote` because it now lists real titles.

The résumé does not list languages or hobbies, so those arrays are empty and their sections are omitted from the Resume page. Add entries to bring them back.

## Styling notes

- Design tokens (backgrounds, text, font stack) are CSS custom properties at the top of `css/style.css`.
- The font is **Karla** loaded from Google Fonts. For offline use, self-host the font and swap the `<link>` in `index.html`.
- Breakpoint: `620px`. Below it the nav wraps, projects become one column, and page text is justified (matching the reference).
- The resume **Print / Save as PDF** button calls `window.print()`. Print styles hide the header, footer, portrait, buttons and project dialogs, render a clean black-on-white document, and fit the current résumé on one A4 page. If you prefer linking to a real PDF, replace the button with an `<a href="…pdf">`.
- `prefers-reduced-motion` is respected; dialogs support `Esc`, overlay click, focus trapping and restore focus to the card that opened them.

## Deploying

Push the folder to any static host. For GitHub Pages, publish from the repository root (or copy `index.html`, `css/`, `js/` and `assets/` into the Pages folder). No configuration is required.
