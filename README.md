# Mission Request System — Step-by-Step User Guide

A 42-slide interactive HTML presentation for the **Ministry of Mines and Energy (MME)** that walks users
through the **in-country mission request system** one screenshot at a time — from creating a request to
collecting and returning the stamped document set.

- **38 step slides** — one full, un-cropped screenshot per step, with a short instruction, the responsible
  office (actor) and the resulting status.
- **Bilingual** — English and Khmer (ខ្មែរ), all copy stored in JSON (`locales/en.json`, `locales/km.json`).
- **Dark / light theme** switch, MME seal branding, slide overview, deep links, keyboard + touch navigation.
- **No build step, no framework** — plain HTML/CSS/JS, works by double-clicking `index.html`.

**▶ Live presentation (GitHub Pages):** https://oonedevid.github.io/mme-mission-slide/
**Repository:** https://github.com/oonedevid/mme-mission-slide

### Deploying to Vercel

The repo is a plain static site (no build step) and ships a `vercel.json` with cache headers, so Vercel
serves the repository root as-is.

- **CLI:** `npx vercel deploy --prod --yes` (after `npx vercel login`, or with `VERCEL_TOKEN` set).
  `vercel.json` keeps `/locales/*` revalidated and caches `/assets/*` + `/public/images/*` for 7 days.
- **Git integration:** import `oonedevid/mme-mission-slide` at https://vercel.com/new, then every push to
  `main` auto-deploys. No framework preset and no build command.

> **Why `"outputDirectory": "."` is required in `vercel.json`:** for the “Other” framework preset, Vercel
> serves the `public/` folder as the site when it exists. This repo keeps the screenshots in
> `public/images/…` while `index.html` lives at the repository root, so without the override Vercel
> publishes only `public/` and every URL returns `404 NOT_FOUND`. If you configure the project manually in
> the dashboard instead, enable **Output Directory → Override** and set it to `.` (repository root).
> Also make sure **Root Directory** is empty (repo root), not `public`.

> New here? Open **`index.html`** (or the live link above). The earlier 12-slide strategic plan sample
> deck is kept as [`strategy-sample.html`](strategy-sample.html).

---

## Deck structure (42 slides)

| Slides | Content |
| --- | --- |
| 01 | **Cover** — title, 38-step summary, seal composition, demo request `MME-MS-000306` |
| 02 | **Flow overview** — six phases at a glance; click any phase to jump to its first step |
| 03 | **How to read the screen** — office sidebar, notification bell, request list, document viewer, red markers, action bar |
| 04–41 | **Steps 1–38** — full screenshot, step number, phase, title, instruction, actor chip, status chip |
| 42 | **Guide complete** — quick recap, restart link, contact |

### The flow in six phases

| Phase | Steps | Name | What happens |
| --- | --- | --- | --- |
| 01 | 1–10 | Create the request | Pick office → in-country mission service → form, participants, route, programme → submit |
| 02 | 11–15 | Department review & Secretariat | Department head agrees & forwards; Secretariat verifies documents |
| 03 | 16–19 | General Secretariat & Minister | General Secretariat reviews & forwards; Minister approves |
| 04 | 20–27 | Secretary of State & sign-off | Secretary of State office approves mission letter; Secretariat checks; General Secretariat signs off |
| 05 | 28–32 | Print, stamp & notify | Admin office prints & stamps the set, prepares it and notifies the requester |
| 06 | 33–38 | Collect, return & close | Requester confirms receipt, hands documents back; admin office confirms the returned set |

A detailed step-by-step table (what each step does, who acts, resulting status) is in
[`docs/flow-notes.md`](docs/flow-notes.md).

---

## Quick start

- **Present:** double-click `index.html` (works directly from disk).
- **Edit content with live reload:**
  ```powershell
  python -m http.server 8080
  # open http://localhost:8080/index.html
  ```
  Over `http(s)` the deck reads `locales/en.json` / `locales/km.json` directly, so refreshing shows JSON
  edits immediately. From disk (`file://`) it uses `locales/bundle.js`, generated from the JSON.

---

## Controls

| Action | Input |
| --- | --- |
| Next / previous slide | `→` `←` `Space` `PgDn` `PgUp`, HUD arrows, or swipe on touch |
| First / last slide | `Home` / `End` |
| Slide overview (42 thumbnails) | `O` or the grid button — arrow keys move (2-D), `Enter` opens, `Esc` closes |
| Jump to a phase / restart | Click a phase row on slide 02, or "Restart at step 1" on slide 42 |
| Dark / light theme | `D` or the sun/moon button |
| Language (English / ខ្មែរ) | `EN` / `ខ្មែរ` switch in the HUD |
| Fullscreen | `F` or the expand button (`Esc` exits) |
| Deep links | `index.html#step-12` (step 12), `index.html#15` (slide 15 = step 12), `#step-38` (step 38) |

**URL parameters** (take priority over saved preferences): `?lang=en|km`, `?theme=dark|light`, e.g.
`index.html?lang=km&theme=light#step-20`.

UI choices are remembered in `localStorage` (`mme-deck-lang`, `mme-deck-mode`).

---

## Project structure

```
mission-slide-mme/
├─ index.html                  ← 42-slide step-by-step guide (open this)
├─ strategy-sample.html        ← earlier 12-slide strategic-plan sample deck (kept for reference)
├─ assets/
│  ├─ mme-logo.png             ← seal 640×640 (cover)
│  ├─ mme-logo-128.png         ← seal 128×128 (brand bar, avatar, favicon)
│  └─ mme-logo-original.png    ← master seal as supplied (6458×6458)
├─ locales/
│  ├─ en.json                  ← English strings + all 38 steps (source of truth)
│  ├─ km.json                  ← Khmer strings + all 38 steps (source of truth)
│  ├─ bundle.js                ← AUTO-GENERATED from the JSON (file:// fallback)
│  └─ legacy/                  ← locale copies used by strategy-sample.html
├─ public/images/
│  ├─ 1. … 39. … .png          ← the 38 original screenshots (untouched, original Khmer names)
│  └─ steps/
│     ├─ step-01.png … step-38.png   ← cleaned copies used by the deck
│     └─ index.json            ← mapping: step ↔ original file / number
├─ tools/
│  └─ build-locales.mjs        ← regenerates locales/bundle.js
├─ docs/
│  └─ flow-notes.md            ← full description of every step & phase
└─ README.md
```

### Screenshot numbering
The original screenshots are numbered 1–39 **without number 4** (the file numbered `5.` is actually the
4th step). The deck therefore numbers steps sequentially **1–38**:
`original #1 → step 1`, `#2 → step 2`, `#3 → step 3`, `#5 → step 4`, … `#39 → step 38`.
The mapping is recorded in `public/images/steps/index.json`.

The red circled numbers inside the screenshots are the author's own callouts marking where to click
(e.g. ① create request, ② choose service, ⑦ forward button). They are not slide numbers; the deck's own
step number is the gold tile at the top-left of each step slide.

---

## How the deck works

- `index.html` contains the chrome (brand bar, progress bar, HUD, overview) and the three static content
  slides (cover, flow overview, how to read) plus the closing slide.
- At boot the script loads the locale (`locales/<lang>.json` over http, or `locales/bundle.js` from disk),
  **inserts the 38 step slides** from `guide.steps`, then localises everything.
- Each step slide is generated from one JSON object:
  ```jsonc
  {
    "step": 12,
    "phase": 2,
    "image": "public/images/steps/step-12.png",
    "title": "Open the request and <em class='serif'>read the letter</em>",
    "text": "Click the request to open “ព័ត៌មានលម្អិត” and review the generated “លិខិតស្នើសុំបេសកកម្ម”.",
    "actor": "Head of Department",
    "status": "Review & forward"          // optional — omit for steps without a status change
  }
  ```
- `guide.phases` holds the six phase names + summaries; step ranges are computed from `guide.steps`.
- `slides.flow`, `slides.howto` and `slides.closing` hold the copy for the static slides.
- Switching language or theme re-renders these lists in place and rebuilds the overview thumbnails.
- The 16:9 stage is authored at 1280×720 and auto-scaled to any viewport (`fitStage()`).

### Editing or adding a step
1. Edit `locales/en.json` and `locales/km.json` (`guide.steps` — keep both files in the same order).
2. Replace the screenshot in `public/images/steps/` using the same file name (or update `"image"`).
   Recommended size: 1920×951 (the frame is 1080×535, ~2.02:1).
3. Optional: add the original file under `public/images/` and update `public/images/steps/index.json`.
4. Run `node tools/build-locales.mjs` (needed for `file://`; over `http(s)` the JSON is fetched directly).
5. Update `guide.phases` if phases or step ranges change; the cover chip and totals in the JSON are plain
   text, so adjust `"38"`/`"6"` mentions if the number of steps changes.

### Localization
- All visible text, ARIA labels, tooltips and the document title live in the JSON files.
- Simple elements use `data-i18n` / `data-i18n-html` / `data-i18n-aria` / `data-i18n-title`; titles support
  inline HTML such as `<em class='serif'>…</em>` for the accent word.
- **Khmer typography:** `<html lang="km">` switches to Kantumruy Pro + Noto Serif Khmer, disables italics
  on serif accents, removes letter-spacing and applies the tuned Khmer sizes/line-heights so nothing
  overflows the fixed stage.
- **Add a language:** add its code to `SUPPORTED_LANGS` in `index.html`, add a `.lang-btn` button inside
  `#langSwitch`, create `locales/<code>.json` (copy `en.json`), then run `node tools/build-locales.mjs`.
- Khmer copy is a first-pass translation — have a native speaker review official terminology before
  external distribution.

---

## Dark / light themes

- Toggle with `D` or the sun/moon button; saved and overridable with `?theme=light` / `?theme=dark`.
- Every slide has a **skin** (`data-skin`) resolved to a **palette** (`data-palette`):

  | Skin | Slides | Dark mode | Light mode |
  | --- | --- | --- | --- |
  | `base` | cover, flow, how-to-read, 38 steps | midnight navy + gold | parchment cream + royal blue + gold |
  | `brand` | closing | royal blue + gold | royal blue + gold |

- Colours are CSS custom properties on `.slide` (dark default), `.slide[data-palette="light"]` and
  `.slide[data-palette="royal"]`: `--bg`, `--ink`, `--accent`, `--feat-solid`, `--shot-shadow`, …
  The HUD, progress bar and overview follow the active slide via `body[data-ui="dark|light|royal"]`.
- Screenshots stay white in both modes, framed by a rounded card with a theme-aware shadow.

---

## Notes

- **Sample content:** the demo request `MME-MS-000306`, names/initials in the screenshots, dates and
  phone/QR content are from the test workspace (“B-TEST សម្រាប់ Test”). Replace the screenshots with
  production captures before publishing.
- **`mme.gov.kh`** on the closing slide is decorative text.
- **Fonts:** Google Fonts (Manrope, Instrument Serif, Kantumruy Pro, Noto Serif Khmer) are loaded from the
  network on first load; fallbacks are defined. Self-host the fonts for fully offline use.
- **File size:** `public/images/` holds both the originals and the `steps/` copies (~20 MB total). If you
  prefer a lighter repository, keep only `public/images/steps/` — the deck only references those.
- **Tested** in Chrome/Edge (Chromium) at 1280×720 and mobile portrait, EN/KM × dark/light, with automated
  overflow checks on all 42 slides and interaction checks (theme, language, overview, phase/restart jumps,
  `#step-N` deep links, stored preferences).
- **`strategy-sample.html`** is the previous 12-slide sample-layout deck (“Strategic Plan 2027–2030”);
  it uses its own locale copies under `locales/legacy/` and remains fully functional as a layout reference.
