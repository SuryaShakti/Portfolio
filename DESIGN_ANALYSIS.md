# Portfolio Design Analysis

**Owner:** Surya Shakti — Frontend Engineer (React, Next.js, TypeScript), 3+ years experience, based in Gurgaon, India.

**Concept:** A two-experience portfolio connected by a build-log transition. The deliberate contrast between a dark terminal aesthetic and a warm editorial magazine aesthetic IS the portfolio — it demonstrates creative range beyond engineering.

**The two experiences:**

1. **Terminal experience** (`index.html`) — A dark, IDE-themed landing page that boots like a zsh terminal. ASCII art types itself in, key-value stats fill a table, a hero title appears, then the user scrolls into long-form editorial sections (about, work, experience, contact). Three tabs in the terminal chrome: `zsh` (boot sequence), `README.md` (rendered markdown preview), `resume` (with .json / .pdf format toggle). Dark theme using Tokyo Night colors.

2. **Magazine experience** (`magazine.html`) — "Portfolio Issue No 02", a horizontal-scrolling 12-spread editorial magazine. Broadsheet editorial aesthetic with a type specimen skills page. Warm cream paper, deep ink, vermillion accent. Uses Playfair Display for display serif headlines, Space Grotesk for body, JetBrains Mono for meta labels.

3. **Loader transition** (`loader.html`) — A fake `npm run build` log that plays between the two experiences. Reads `?to=magazine` or `?to=terminal` from the URL. Streams timestamped build steps, fills a progress bar, then triggers a full-screen curtain wipe. Cream wipe for magazine direction, dark wipe for terminal direction. Contains large serif word ("Ready." / "Welcome back.") in the wipe. ESC cancels.

---

## File Map

### Canonical Files (USED — carry these forward)

| File | Role | Loads CSS | Loads JS | Lines |
|------|------|-----------|----------|-------|
| `portfolio-a/index.html` | Terminal landing (entry point) | `styles-a.css` | Inline only — no external JS | ~1023 |
| `portfolio-a/magazine.html` | Magazine (12 horizontal spreads) | `magazine.css?v=24` | `magazine.js?v=6` | ~651 |
| `portfolio-a/loader.html` | Transition build-log + curtain wipe | Inline `<style>` only | Inline `<script>` only | ~362 |
| `portfolio-a/styles-a.css` | Terminal + editorial section styles | — | — | ~1204 |
| `portfolio-a/magazine.css` | Magazine broadsheet editorial styles | — | — | ~1487 |
| `portfolio-a/magazine.js` | Horizontal pager (drag + snap + nav) | — | — | ~179 |
| `portfolio-a/resume.pdf` | One-page resume PDF | — | — | binary |

### Rejected/Orphaned Files (DO NOT carry forward)

| File | Why it exists | Status |
|------|---------------|--------|
| `magazine-v1.html` / `magazine-v1.css` | First magazine version — fictional "Quiet Velocity" editorial | REJECTED — content rewritten |
| `magazine-v2.html` / `magazine-v2.css` | Intermediate backup before broadsheet rebuild | SUPERSEDED |
| `magazine-v3.html` / `magazine-v3.css` | Intermediate backup before final fixes | SUPERSEDED |
| `Portfolio.html` | Design canvas container (A/B/C comparison) | DESIGN TOOL ONLY |
| `design-canvas.jsx` | React canvas component | DESIGN TOOL ONLY |
| `.design-canvas.state.json` | Canvas state persistence | DESIGN TOOL ONLY |
| `styles.css` | Old shared styles from early iteration | SUPERSEDED |
| `Surya Shakti - Terminal Portfolio.html` | Standalone bundled export | ONE-OFF EXPORT |
| `components/*.jsx` | Design canvas components (App, Hero, Work, etc.) | DESIGN TOOL ONLY |
| `uploads/*` | Reference images and PDF resume copies | SOURCE ASSETS |
| `scraps/*` | Scratch/napkin files | SCRATCH |
| `CLAUDE_CODE_MASTER_PROMPT.md` | Instructions for deploying as static HTML (NOT as Next.js) | WRONG TARGET — we are building Next.js |

---

## Navigation / Render Flow

```
index.html ──click "the maker.mag" tab──> loader.html?to=magazine ──> magazine.html
    ^                                                                        |
    |            (also: "Open the Magazine" CTA button)                      |
    |            (also: typing "npm run magic" on the terminal page)         |
    |                                                                        |
    └──────── loader.html?to=terminal <── "exit to terminal" ───────────────┘
                                      <── brand link (SURYA SHAKTI)
                                      <── "return to terminal" link
                                      <── ESC key from magazine
```

### Entry points from terminal to magazine (3)

1. Tab in terminal chrome: `<a class="term-tab term-tab--magic" href="loader.html?to=magazine">the maker.mag</a>`
2. CTA section above footer: `<a class="mag-cta__btn" href="loader.html?to=magazine">Open the Magazine</a>`
3. Easter egg: typing `npm run magic` anywhere triggers an ink-portal transition, then navigates to `loader.html?to=magazine`

### Entry points from magazine to terminal (3)

1. Brand link (top-left): `<a class="chrome__brand" href="loader.html?to=terminal">`
2. Exit link (top-right): `<a class="chrome__exit" href="loader.html?to=terminal">exit to terminal</a>`
3. Close section link: `<a class="close__back" href="loader.html?to=terminal">return to terminal</a>`

### What the loader does

```js
const to = (qs.get('to') || 'magazine').toLowerCase();
const dest = to === 'terminal' ? 'index.html' : 'magazine.html';
```

- `?to=magazine` — plays `npm run build:magazine` log, cream curtain wipe, `location.replace('magazine.html')`
- `?to=terminal` — plays `exit && cd ~/portfolio` log, dark curtain wipe, `location.replace('index.html')`
- ESC during loader — `history.back()` or navigates to destination

---

## Color System

### Terminal Palette (Tokyo Night-inspired)

```
--a-bg:        #0a0b0d     // near-black canvas
--a-bg-1:      #0f1013     // terminal window background
--a-bg-2:      #14161a     // elevated surfaces
--a-ink:       #E6E7E9     // primary text (off-white)
--a-ink-dim:   #8E9199     // secondary text
--a-ink-sub:   #5C5F66     // tertiary text / labels
--a-line:      rgba(255,255,255,0.08)   // borders
--a-line-2:    rgba(255,255,255,0.14)   // stronger borders

Syntax Colors (Tokyo Night):
--a-green:     #9ECE6A     // accent color, success states
--a-cyan:      #7DCFFF     // prompt color, JSON keys
--a-blue:      #7AA2F7     // loader "info" tags
--a-purple:    #BB9AF7     // prompt sigil, JSON numbers
--a-orange:    #FF9E64     // path highlight, link strings
--a-red:       #F7768E     // flags, JSON booleans
--a-yellow:    #E0AF68     // strings, loader "warn" tags
```

### Magazine Palette (Warm editorial)

```
--paper:       #EDE6D6     // warm cream paper background
--paper-2:     #E4DBC8     // slightly darker paper
--paper-3:     #D7CCB4     // ghost numeral color
--ink:         #141210     // deep brown-black text
--ink-2:       #221F1B     // slightly lighter ink
--ink-soft:    #3B362E     // body text
--ink-dim:     #56504A     // secondary text
--ink-sub:     #857E72     // meta labels, kickers
--rule:        rgba(20,18,16,0.22)   // divider lines
--rule-2:      rgba(20,18,16,0.10)   // subtle dividers

Accent:
--red:         #D9411E     // vermillion accent
--red-deep:    #8A1F0F     // deep accent (dark hover)
--red-wash:    rgba(217,65,30,0.08)  // hover highlight
```

### Loader Palette

```
--bg:          #08090B     // slightly cooler than terminal
--fg:          #E6E7E9     // same off-white as terminal
--accent:      #E04A2F     // vermillion (THE thread connecting all three)
```

**The vermillion accent (`#E04A2F` / `#D9411E`) is the single color thread that connects all three experiences.** Terminal uses it for the magazine CTA and tab. Loader uses it for syntax highlighting and the progress glow. Magazine uses it for headlines, kickers, drop caps, and the entire accent system.

---

## Typography

### Terminal Experience — Exact Font Stack

1. **JetBrains Mono** (400, 500, 600) — Google Fonts
   - Primary monospace for all terminal text, code, CLI output, JSON syntax, labels, kickers, breadcrumb, status bar, keybinding hints, toolbar
   - Used at sizes: 9px (superscript tags), 10-11px (labels, badges, meta), 12-13px (body code, status), 14px (terminal body)

2. **Instrument Sans** (400, 500, 600) — Google Fonts
   - Display sans-serif for editorial section headers
   - Hero title at `clamp(40px, 5vw, 76px)`, weight 500, letter-spacing -0.035em
   - Section titles at `clamp(40px, 5.2vw, 76px)`
   - Body text at 15-22px in editorial sections
   - Contact closer at `clamp(44px, 6vw, 92px)`

3. **Instrument Serif** (italic only, weight 400) — Google Fonts
   - Accent italic for key words: "fast", "quietly", "inevitable", "insanely"
   - Case file numbers at 38px italic
   - Pull quote at `clamp(28px, 3vw, 42px)`
   - `.serif` utility class applied to accent words
   - Always italic, always the accent green color

### Magazine Experience — Exact Font Stack

1. **Playfair Display** (400, 500, 700, 900 + italic 400, 700, 900) — Google Fonts
   - Display serif for all headlines, monograms, drop caps, folio numbers
   - Cover name at `clamp(60px, 7.5vw, 120px)`, weight 900
   - Giant monogram "S" at `clamp(400px, 54vw, 820px)`, weight 900
   - Project numbers at `clamp(500px, 72vw, 1100px)`, weight 900, italic
   - About headline at `clamp(64px, 8.4vw, 140px)`, weight 900
   - Article headline at `clamp(60px, 7.8vw, 130px)`, weight 900
   - Drop caps at `clamp(140px, 14vw, 220px)` (about) and `clamp(120px, 12vw, 180px)` (articles)
   - Skills specimen: display tier at `clamp(22px, 2.6vw, 40px)`, italic display at `clamp(22px, 2.5vw, 38px)`
   - Chrome folio: 17px italic
   - Mask title: `clamp(60px, 11vw, 160px)`, weight 900

2. **Space Grotesk** (300, 400, 500, 600, 700) — Google Fonts
   - Body text at 12-14px, line-height 1.55-1.68
   - Sans-serif labels and descriptions
   - Skills specimen: sans-caps tier at `clamp(11px, 0.95vw, 15px)`, stamp tier at `clamp(10px, 0.85vw, 13px)`

3. **JetBrains Mono** (400, 500) — Google Fonts
   - Kicker labels at 10-11px, letter-spacing 0.16-0.26em, uppercase
   - Meta text, navigation labels, footer text, section markers
   - Skills specimen: mono tier at `clamp(10px, 0.8vw, 13px)`
   - Chrome navigation buttons at 10px

### Loader — Exact Font Stack

1. **JetBrains Mono** (400, 500, 600) — Google Fonts
   - All build log text at 13px
   - Timestamps at 11px
   - Tags at 10px
   - Elapsed timer at 11px

2. **Playfair Display** (900 + italic 400) — Google Fonts
   - "Ready." / "Welcome back." wipe word at `clamp(80px, 14vw, 220px)`

---

## Animations and Effects — Complete Catalog

### 1. Terminal Boot Sequence (index.html)

**What:** Lines of terminal output type in sequentially — command prompt, "compiling..." message, ASCII art, key-value table, hero title, keybinding hints, blinking cursor.

**How:** JavaScript `setTimeout` chain. Each `LINES` entry has a type (`raw`, `title`, `hint`) and a delay (120-500ms). Elements are `createElement`'d and appended to `#term-stream`. No CSS animation on the lines themselves — they just appear.

**Timing:** Starts 350ms after page load. Total sequence ~2-3 seconds.

### 2. Blinking Cursor (index.html)

**What:** A solid block cursor that blinks on/off.

**How:** `@keyframes blink { 50% { opacity: 0; } }` with `animation: blink 1s steps(1) infinite`. Applied to `.caret` (9x1em block, colored `--a-ink`).

### 3. Terminal Scanline Overlay (index.html)

**What:** Subtle horizontal scanlines over the terminal body creating a CRT-like effect.

**How:** `repeating-linear-gradient(0deg, rgba(255,255,255,0.012) 0, ... 1px, transparent 1px, transparent 3px)` on `.term-scanline` positioned absolute over the body, with `mix-blend-mode: overlay`.

### 4. Tab Panel Cross-Fade (index.html)

**What:** Switching tabs (zsh, README, resume) produces a tiny fade-up.

**How:** `@keyframes term-in { from { opacity: 0; translateY(4px) } to { opacity: 1; translateY(0) } }` at 0.22s. Applied to `.term-panel` on display.

**Persistence:** Active tab saved to `localStorage('term.tab')`.

### 5. Resume Format Toggle (index.html)

**What:** Segmented .json/.pdf toggle inside the resume tab. Switches the visible view, breadcrumb filename, and action buttons.

**How:** JS `setFormat(fmt)` function toggles `hidden` attribute on `.fmt-view` elements, updates `data-fmt` attribute on the panel (CSS uses `[data-fmt="json"] .fmt-only-pdf { display: none }` pattern), updates breadcrumb text. PDF `<object>` is lazily injected on first `.pdf` activation.

**Persistence:** Format saved to `localStorage('resume.fmt')`.

### 6. Scroll Reveal (index.html)

**What:** Editorial sections fade up as they scroll into view.

**How:** `.reveal { opacity: 0; transform: translateY(18px); transition: opacity .7s var(--a-ease), transform .7s var(--a-ease); }` then `.reveal.is-visible { opacity: 1; transform: translateY(0); }`. `IntersectionObserver` with `threshold: 0.1, rootMargin: '0px 0px -60px 0px'` adds `is-visible` class and unobserves.

### 7. Ticker / Marquee (index.html)

**What:** Continuous horizontal scrolling strip of achievement metrics below the about section.

**How:** `@keyframes scroll { 0% { transform: translateX(0) } 100% { transform: translateX(-50%) } }` at 36s linear infinite. Content is duplicated in HTML for seamless loop.

### 8. Floating Breadcrumb (index.html)

**What:** A pill-shaped floating nav that appears when scrolling past the terminal hero.

**How:** `.crumb` is `position: fixed; top: 18px; left: 50%; transform: translateX(-50%)`. Default: `opacity: 0; pointer-events: none`. On scroll past 700px: `is-on` class with `opacity: 1; pointer-events: auto`. Has `backdrop-filter: blur(20px) saturate(160%)`.

**Live updates:** `IntersectionObserver`-like scroll check updates the breadcrumb segment text to the current section's `data-crumb` value.

### 9. npm run magic Easter Egg (index.html)

**What:** Typing "npm run magic" anywhere on the page triggers an ink-portal transition to the magazine.

**How:** Global keydown listener accumulates a character buffer. When buffer matches "npm run magic":
1. A cream-colored `div` is appended with `transform: scale(0); border-radius: 50%`
2. On next rAF: `transform: scale(3)` with 900ms cubic-bezier transition
3. "magic." label fades in over 400ms (400ms delay)
4. After 1000ms: `window.location.href = 'loader.html?to=magazine'`

**Hint:** When user types the first few characters, a small fixed hint appears at bottom-right showing `$ type npm run magic` for 2.2 seconds.

### 10. Magazine Opening Mask (magazine.html + magazine.css)

**What:** On load, a dark curtain splits open like a book, revealing the magazine.

**How:** `.mask` is `position: fixed; inset: 0; z-index: 200`. Contains two half-leaves (`.mask__leaf--l` and `--r`), each `width: 50%` with `background: var(--ink)`. Title text centered between them.
- 400ms after window.load: `mask.classList.add('is-opening')` — `.mask__leaf` gets `transform: scaleX(0)` with `transition: transform 1.5s var(--ease-paper)`. Title gets `opacity: 0` with 0.6s transition.
- At 2100ms: `mask.classList.add('is-gone')` — `display: none`.

### 11. Chrome Bars Fade-In (magazine.html + magazine.js)

**What:** The fixed top and bottom navigation bars fade in after the mask opens.

**How:** `.chrome { opacity: 0; transition: opacity .6s var(--ease) .4s; mix-blend-mode: difference; }` then `.chrome.is-on { opacity: 1; }`. The `is-on` class is added at the same time as the mask opening (400ms after load).

### 12. Horizontal Page Turn with Live Drag (magazine.js)

**What:** The magazine is a horizontal pager. Users can wheel/drag/swipe to turn pages with a spring-snap feel.

**How:**
- **Track movement:** `track.style.transform = translate3d(-progress * vw, 0, 0)` where `progress` is a continuous float.
- **Wheel drag:** Cancels any running spring animation. Maps wheel delta to progress change (1.4 factor for pixel mode). After 120ms of no wheel input, snaps to nearest page via `animateTo(Math.round(progress))`.
- **Spring snap:** `tick()` function runs on rAF. Each frame: `progress += (target - progress) * 0.16`. Stops when `|dist| < 0.0008`. This is a critically-damped lerp — feels like paper settling.
- **Per-page paper lift:** The page currently being turned away gets `rotateY(up to -18deg)` on a `perspective(1800px)` with `transformOrigin: left center`, plus a growing `boxShadow`. Creates the illusion of a page lifting off the spine.
- **Touch/drag:** Same mechanics via touchstart/touchmove/touchend.
- **Gutter clicks:** Clicking in the rightmost 8% of the viewport leads to the next page. Leftmost 8% leads to the previous page.
- **Keyboard:** ArrowRight/PageDown/Space for next. ArrowLeft/PageUp for prev. Home for first. End for last. Escape navigates to `loader.html?to=terminal`.
- **TOC clicks:** Each `.ix__list li` clicks `animateTo(i)`.

**Persistence:** Current spread index saved to `localStorage('mag.idx')` and restored on load.

### 13. Chrome Updates (magazine.js)

**What:** The folio counter ("01 / 12 - Cover") and progress bar update as pages turn.

**How:** `updateChrome()` reads `pages[idx].dataset.folio`, formats the folio HTML with colored current/total numbers, sets `progBar.style.width` to percentage, and toggles `is-on` class on nav buttons.

### 14. Paper Grain Texture (magazine.css)

**What:** Subtle noise texture on every magazine page, simulating paper tooth.

**How:** SVG `feTurbulence` filter inlined as a data URI in `background-image`. Two variants:
- Light pages (paper/cream/split): `baseFrequency: 0.95`, 2 octaves, `feColorMatrix` producing warm brown noise at 6% opacity, `mix-blend-mode: multiply`, overall `opacity: 0.7`.
- Dark pages (ink/red): Same turbulence but producing warm white noise at 4% opacity, `opacity: 0.45`.

Applied via `::before` pseudo-element covering the full page.

### 15. Registration / Crop Marks (magazine.css)

**What:** Corner marks on every page — the kind a printer uses for alignment.

**How:** `::after` pseudo-element on `.page` with `inset: 22px`. Uses 8 `linear-gradient` backgrounds (2 per corner — one horizontal line, one vertical line) at 14px length, `opacity: 0.32`.

### 16. Giant Monogram Numerals (magazine.css)

**What:** Enormous decorative letters/numbers that anchor key pages.

**How:**
- Cover: `.cover__monogram` — "S" at `clamp(400px, 54vw, 820px)`, position absolute, full opacity. `.cover__monogram--it` — italic "s" in vermillion, slightly smaller.
- Contents: `.ix__folio-num` — "02" at `clamp(380px, 48vw, 700px)`, positioned behind the list, `opacity: 0.7`, colored `--paper-3`.
- Projects: `.proj__num` — "01" through "05" at `clamp(500px, 72vw, 1100px)`, centered, `opacity: 0.06`. On ink-themed pages, paper-colored at 0.04 opacity.
- Project hero overlay: `.proj__overlay-num` — smaller numeral at `clamp(120px, 16vw, 260px)` with `mix-blend-mode: difference`.
- Q&A ghost: `.close__dark::before` — "Q&A" at `clamp(300px, 38vw, 520px)` at 4% opacity.

### 17. Loader Build Log Stream (loader.html)

**What:** Build log lines emit one by one with staggered timing, simulating a real build process.

**How:** `step(i)` function calls `emit()` to create a `.line` div, then schedules `step(i+1)` with a timeout. Delays vary by tag type: 110-230ms for general, 150-250ms for "step", 220ms for "ok", 260ms for "deploy". Each line gets `@keyframes rise { to { opacity: 1; transform: none; } }` at 0.22s.

**Elapsed clock:** `setInterval` at 60ms updates the elapsed time display.

**Completion:** After all steps, a "ready" card appears (green checkmark + "build complete" + elapsed time). After 900ms, the wipe starts. After another 650ms, `location.replace(dest)`.

### 18. Loader Curtain Wipe (loader.html)

**What:** Full-screen color slide-up that transitions to the destination.

**How:** `.wipe { transform: translateY(100%); transition: transform 650ms cubic-bezier(0.65, 0.01, 0.3, 1); }` then `.wipe.is-in { transform: translateY(0); }`. Contains `.wipe__huge` text ("Ready." for magazine, "Welcome back." for terminal) that fades in with 0.4s delay.

**Theme:** `body.to-magazine .wipe { background: #EFE8DC; }` (cream). Default is dark.

### 19. Content List Hover (magazine.css)

**What:** TOC items indent and highlight on hover.

**How:** `.ix__list li:hover { padding-left: 8px; background: var(--red-wash); }` with 0.25s transitions. Number and title color shift to `--red`.

### 20. Contact Link Hover (styles-a.css)

**What:** Contact cards lift slightly and glow green on hover.

**How:** `transform: translateY(-1px); background: rgba(158,206,106,0.06); border-color: rgba(158,206,106,0.35)`. Arrow icon translates `(3px, -3px)` and turns green.

### 21. Magazine CTA Cover Tilt (index.html inline style)

**What:** The miniature magazine cover in the CTA section slightly rotates on hover.

**How:** Default: `transform: rotate(-3deg)`. On hover: `rotate(-1deg) scale(1.02)` with 0.4s cubic-bezier transition.

### 22. Magazine CTA Button Lift (index.html inline style)

**What:** The "Open the Magazine" button lifts and intensifies its shadow.

**How:** `transform: translateY(-1px); background: #EF5B40; box-shadow: 0 12px 30px -8px rgba(224,74,47,0.7)`.

### 23. Skills Specimen Hover (magazine.css)

**What:** Individual skill labels shift to vermillion on hover. Mono-styled tags switch to vermillion background.

**How:** `.spec__line span:hover { color: var(--red); }` and `.s-mono:hover { background: var(--red); }`.

### 24. Close Section Contact Links Hover (magazine.css)

**What:** Contact links indent on hover, label turns vermillion.

**How:** `.close__links a:hover { padding-left: 10px; }` and `.close__links a:hover b { color: var(--red); }`.

---

## Magazine Spread Structure (12 pages)

| # | Spread | Theme | Key Visual Element |
|---|--------|-------|-------------------|
| 01 | Cover | paper (cream) | Giant "S" monogram + bleed photo right half + sells column overlay |
| 02 | Contents | paper | "02" ghost numeral + 2-column 12-item index + masthead signature |
| 03 | About Me | paper | Drop cap "I" at 220px + 2-column body + tall portrait photo right |
| 04 | Project 1 — Sports AI Highlights | paper | Giant "01" ghost + full-bleed hero right + inset shot |
| 05 | Project 2 — AI Studio for Creators | ink (dark) | Giant "02" ghost (light) + full-bleed hero right |
| 06 | Project 3 — Dynamic Sports Chatbot | paper | Giant "03" ghost + full-bleed hero right |
| 07 | Project 4 — Epharma Marketplace | paper | Giant "04" ghost + full-bleed hero right |
| 08 | Project 5 — AI Resume Builder | ink (dark) | Giant "05" ghost (light) + full-bleed hero right |
| 09 | Skills — Type Specimen Sheet | paper | 5 specimen rows, each skill set in unique typographic treatment |
| 10 | Article 1 — Module Federation | paper | Drop cap "M" + 2-column body + pull-quote block + photo right |
| 11 | Article 2 — Core Web Vitals | paper | Drop cap "T" + 2-column body + pull-quote block + photo right |
| 12 | Q&A + Contact | split (ink left, paper right) | Ghost "Q&A" left + 6 Q&A pairs + contact links + resume download |

---

## Terminal Section Structure

| Section | ID | Content |
|---------|-----|---------|
| Terminal Boot | `#boot` | Terminal window with 3 tabs, boot sequence, ASCII art, hero title |
| About / Lede | `#about` | Editorial header + ticker marquee + 4 key-value stats |
| Work | `#work` | 4 case files (AI video, perf rescue, module federation, Playwright) + pull quote |
| Experience | `#experience` | 3 timeline entries (SpectatrAI, Alpha BI, Braynix AI) |
| Contact | `#contact` | Terminal prompt + closer headline + 4 contact links |
| Magazine CTA | `#magazine-cta` | CTA section with mini magazine cover + "Open the Magazine" button |

---

## Proposed Next.js Implementation Architecture

### Styling Strategy

**Recommendation: CSS Modules per component + one global design-tokens file + one global reset.**

**Why this is the right call:**
- The two experiences (terminal vs magazine) have completely separate design languages — different palettes, different fonts, different spacing scales. They share almost nothing visually except the vermillion accent.
- CSS Modules give us per-component scoping without the overhead of CSS-in-JS runtime, which matters for a performance-conscious portfolio.
- A single `tokens.css` file with CSS custom properties preserves the existing design-token architecture that both experiences already use (`:root` variables).
- This matches what the best frontend teams ship: Vercel's site uses CSS Modules. Linear's site uses CSS Modules. Stripe's docs use a similar pattern.

**Structure:**
```
styles/
  globals.css          -- Reset, base HTML, scrollbar styles, ::selection
  tokens.css           -- All CSS custom properties (both palettes)
  fonts.css            -- @font-face declarations or Google Fonts imports
```

Each component gets a co-located `.module.css` file. The `mag-cta` section in index.html currently uses inline `<style>` — extract to its own module.

### Component Structure

```
components/
  terminal/
    TerminalWindow.tsx        -- The chrome + tabs + body container
    TerminalBoot.tsx           -- Boot sequence animation (#term-stream)
    TerminalTabs.tsx           -- Tab bar with switching logic
    panels/
      ZshPanel.tsx             -- Boot sequence panel
      ReadmePanel.tsx          -- Rendered README markdown
      ResumePanel.tsx          -- JSON/PDF toggle + content
    StatusBar.tsx               -- Bottom status strip
  
  magazine/
    MagazineShell.tsx          -- <main class="book"> + track + chrome
    OpeningMask.tsx             -- Split-leaf opening animation
    ChromeBar.tsx               -- Fixed top + bottom bars (nav, folio, progress)
    spreads/
      CoverSpread.tsx
      ContentsSpread.tsx
      AboutSpread.tsx
      ProjectSpread.tsx         -- Reusable for all 5 projects (data-driven)
      SkillsSpread.tsx
      ArticleSpread.tsx         -- Reusable for both articles (data-driven)
      CloseSpread.tsx           -- Q&A + Contact
    HorizontalPager.tsx        -- The scroll/drag/snap engine (custom hook)
  
  loader/
    BuildLogLoader.tsx         -- Full-screen loader with build log stream
  
  shared/
    Breadcrumb.tsx             -- Floating breadcrumb (terminal page)
    MagazineCTA.tsx            -- CTA section on terminal page

  layout/
    TerminalLayout.tsx         -- Layout wrapper for terminal pages
    MagazineLayout.tsx         -- Layout wrapper for magazine pages
```

### Animation Approach

**Recommendation: Pure CSS transitions + vanilla JS hooks via `useEffect`. No animation libraries.**

**Why:**
- The existing design achieves everything with CSS transitions, CSS keyframes, and light JS (`requestAnimationFrame` for the pager, `IntersectionObserver` for reveals, `setTimeout` chains for the boot sequence).
- Adding Framer Motion or GSAP would be overkill and increase bundle size for a portfolio that needs to feel fast.
- The one complex animation (horizontal pager) is 179 lines of vanilla JS — perfectly suited to a custom React hook (`useHorizontalPager`).

**Implementation plan:**
- Boot sequence: `useEffect` with `setTimeout` chain and refs
- Scroll reveals: Custom `useScrollReveal` hook wrapping `IntersectionObserver`
- Ticker: Pure CSS animation
- Horizontal pager: Custom `useHorizontalPager` hook (port `magazine.js` logic)
- Opening mask: CSS transitions triggered by state
- Loader stream: `useEffect` with `setTimeout` chain and state updates
- `npm run magic`: Custom `useKonamiCode` hook (keyboard sequence listener)

### Folder / File Structure

```
portfolio/
  public/
    resume.pdf

  src/
    app/
      layout.tsx              -- Root layout (fonts, metadata)
      page.tsx                -- Terminal landing page
      magazine/
        page.tsx              -- Magazine page
      loader/
        page.tsx              -- Loader/transition page

    components/
      terminal/               -- (as above)
      magazine/               -- (as above)
      loader/                 -- (as above)
      shared/                 -- (as above)

    data/
      resume.ts               -- Resume JSON object (typed)
      projects.ts             -- Project data for magazine spreads
      articles.ts             -- Article data for magazine spreads
      skills.ts               -- Skills data for specimen sheet

    hooks/
      useHorizontalPager.ts   -- Magazine pager logic
      useScrollReveal.ts      -- IntersectionObserver reveal
      useBootSequence.ts      -- Terminal boot animation
      useKonamiCode.ts        -- "npm run magic" listener
      useLocalStorage.ts      -- Typed localStorage persistence

    styles/
      globals.css
      tokens.css
      fonts.css

    types/
      resume.ts               -- Resume type definitions
      project.ts              -- Project type definitions
      spread.ts               -- Spread/page type definitions

  next.config.ts
  tsconfig.json
  package.json
  DESIGN_ANALYSIS.md
```

### TypeScript Practices

- Strict mode enabled (`"strict": true` in tsconfig)
- All data objects (resume, projects, articles, skills) defined with explicit interfaces/types in `src/types/`
- Component props typed with interfaces, not inline `{ }` types
- Event handlers properly typed (`React.MouseEvent<HTMLAnchorElement>`, etc.)
- No `any` types anywhere
- `as const` assertions for constant data arrays
- Discriminated unions for spread/page types where relevant

### SEO, Semantics, Accessibility, Performance

**SEO:**
- Next.js Metadata API for title, description, Open Graph, Twitter cards per page
- Semantic HTML: `<article>`, `<section>`, `<header>`, `<footer>`, `<nav>`, `<figure>`, `<figcaption>`, `<dl>`/`<dt>`/`<dd>`, `<blockquote>`
- Structured data (JSON-LD) for Person schema
- `robots.txt` and `sitemap.xml` via Next.js conventions

**Accessibility:**
- `aria-hidden="true"` on decorative elements (monograms, crop marks, scanlines)
- `aria-label` on interactive elements without visible text
- `role="tablist"` / `role="tab"` / `role="tabpanel"` for terminal tabs and resume format toggle
- Keyboard navigation already built into the magazine pager (arrows, space, home, end, escape)
- `prefers-reduced-motion` media query to disable animations for users who prefer it
- Focus management when switching tabs
- Sufficient color contrast (both palettes already pass — cream/ink and dark/light)

**Performance:**
- `next/font` for font loading (avoids FOUT, self-hosts)
- Images: `next/image` with proper `sizes`, `priority` for above-fold, lazy loading for below-fold
- Magazine images are from Unsplash (placeholders) — will be replaced with optimized local assets
- Code-split by route: terminal, magazine, and loader are separate pages
- The magazine pager uses `will-change: transform` on the track and `backface-visibility: hidden` on pages
- `overscroll-behavior: none` on the magazine body prevents scroll chaining
- No external JS libraries needed

---

## Further Suggestions

1. **Replace Unsplash placeholder images** with real project screenshots before launch. Every `<img>` in the magazine is clearly labeled by spread.

2. **Consider `next/font`** for self-hosting fonts instead of Google Fonts CDN — eliminates a render-blocking external request and improves LCP.

3. **Add `prefers-reduced-motion`** media queries. The existing design does not have them. Users with motion sensitivity should get a static version of the boot sequence, no ticker animation, and instant page snaps instead of spring physics.

4. **Consider a `prefers-color-scheme` awareness** — not to change the terminal's dark theme (that is intentional), but to ensure the magazine's light theme does not flash white on a dark-mode OS. The loader transition handles this naturally.

5. **The magazine's responsive breakpoint** (`@media max-width: 900px`) converts all grids to single-column. This works but the magazine metaphor breaks on mobile — consider whether mobile users should get the terminal experience only, with a "view on desktop" note for the magazine.

6. **PDF resume embed** may not work on iOS Safari. The fallback card is already built, but verify it renders correctly in the Next.js version.

7. **The loader's step content** references "9 spreads" (from the v1 magazine), but the current magazine has 12 spreads. Update the loader's `CFG.magazine.steps` array to match.

---

## Phased Implementation Plan

### Phase 1 — Design System Foundation

- Set up Next.js project with TypeScript strict mode
- Configure `next/font` with all four font families
- Create `tokens.css` with both palettes (terminal + magazine)
- Create `globals.css` with reset and base styles
- Set up the folder structure
- Define TypeScript interfaces for all data types

### Phase 2 — Terminal Experience

- Build `TerminalWindow` component with chrome, tabs, body
- Implement boot sequence with `useBootSequence` hook
- Build README panel with markdown-styled content
- Build Resume panel with JSON renderer and PDF embed + format toggle
- Build editorial sections (About, Work, Experience, Contact)
- Implement scroll reveal, floating breadcrumb, ticker
- Wire up keyboard navigation and `npm run magic` easter egg

### Phase 3 — Magazine Experience

- Build `MagazineShell` with track layout
- Implement `useHorizontalPager` hook (port magazine.js)
- Build `OpeningMask` component
- Build `ChromeBar` (top + bottom)
- Build each spread component: Cover, Contents, About, Project (x5), Skills, Article (x2), Close
- Wire up nav dots, folio counter, progress bar, keyboard nav, TOC clicks

### Phase 4 — Loader Transition

- Build `BuildLogLoader` component
- Implement streaming log effect with `useEffect`
- Implement curtain wipe animation
- Wire up `?to=` query parameter routing
- ESC key cancellation

### Phase 5 — Integration and Polish

- Connect all three experiences via Next.js routing
- Test navigation flow: terminal to loader to magazine to loader to terminal
- Implement localStorage persistence (tab, resume format, magazine spread)
- SEO: metadata, Open Graph, structured data
- Accessibility audit
- Performance audit (Lighthouse, CWV)
- Replace placeholder images with real ones
- Cross-browser testing
- Mobile responsive testing

### Phase 6 — Deployment

- Configure for Vercel deployment
- Set up custom domain if applicable
- Final QA pass
