# Session: Full Portfolio Build — Phases 1–3b
**Date:** 2026-06-06 → 2026-06-07 (multi-day session)
**Model:** Claude Opus 4.6 (1M context)
**Working Directory:** /Users/surya/Desktop/PRACTICE_CODE/portfolio

## What Was Done

### Phase 1 — Project Scaffold + Design System
- Scaffolded Next.js 16.2.7 (App Router, TypeScript strict, src/ dir)
- Removed Tailwind — using CSS Modules + design tokens
- Created full design-token layer (`tokens.css`) with 3 palettes (terminal Tokyo Night, magazine warm editorial, loader), 40+ fluid clamp-based type tokens, 7-step spacing scale
- Self-hosted 5 font families via `next/font/google` (JetBrains Mono, Instrument Sans, Instrument Serif, Playfair Display, Space Grotesk)
- Set `adjustFontFallback: false` on JetBrains Mono; ASCII art uses system monospace (`ui-monospace`) for box-drawing characters
- Global CSS: reset, scrollbar, `prefers-reduced-motion` support
- Root layout with SEO metadata (OG, Twitter)
- `_design_export/` added to `.gitignore`

### Phase 2 — Terminal Landing Experience
- Built complete terminal window: chrome, 4 tabs (zsh, README, resume, maker.mag), panel switching with localStorage persistence
- Boot sequence via `useBootSequence` hook (ASCII art, kv-table, hero title, keybinding hints)
- README panel with full markdown-styled preview (badges, file tree, keybindings table, callout, lists)
- Resume panel with JSON/PDF segmented toggle, syntax-highlighted JSON renderer, lazy PDF embed with fallback
- 4 editorial sections: About (with ticker marquee), Work (4 case files with SVG visuals), Experience (3 timeline entries), Contact (2x2 card grid)
- Magazine CTA section with tilted cover mockup
- Floating breadcrumb with section tracking
- npm-run-magic easter egg (ink portal transition)
- Scroll reveal animations (global `.reveal` class + IntersectionObserver)
- One-time auto-scroll reveal for maker.mag tab on mobile (<820px)
- All named exports, no default exports
- Phone number removed (privacy — repo is public)
- Hydration-safe `useLocalStorage` hook (init from default, sync in useEffect)

### Phase 3a — Magazine Pager Engine
- Researched page-flip techniques (turn.js, StPageFlip, CSS 3D, WebGL curl) with adversarial review
- Built 3 prototypes: CSS 3D hinge flip (rejected — tech demo), StPageFlip library (rejected — book model, clips overflow), CSS 3D center-hinge (rejected — still a tech demo)
- **Final decision:** Refined horizontal slide with subtle depth (scale-down + shadow + parallax). Persisted in CLAUDE.md.
- Pager engine: `useHorizontalPager` hook — full-screen stacked pages, spring-physics snap (0.12 rate), live wheel drag (factor 4.5), direction-lock for vertical scroll within overflow spreads, keyboard nav, touch swipe, `prefers-reduced-motion` instant snap
- All closures stabilized in single `useEffect([])` to prevent stale-callback bugs

### Phase 3b — Full Magazine (12 Spreads)
- Built all 12 magazine spreads faithfully from source design
- Opening mask (split-leaf animation)
- Chrome bars (brand, nav buttons, folio counter, progress bar, keyboard hints, mix-blend-mode: difference)
- Data files: projects (5), articles (2), skills (5 categories), spread metadata (12)
- Type specimen sheet with 11 typographic tiers (display, italic, outline, reversed, stamp, mono, etc.)
- Split Q&A + Contact spread (dark/cream)
- Fixed skills layout (added `height: 100%` to all grid-based spread pages)
- localStorage persistence for current spread

## Files Changed

### Core Infrastructure
- `package.json` — name, deps (no react-pageflip/page-flip — cleaned up)
- `next.config.ts` — added `images.remotePatterns` for Unsplash
- `tsconfig.json` — strict mode (was already set by scaffold)
- `.gitignore` — added `/_design_export/`
- `CLAUDE.md` — project instructions (navigation decision, privacy, fonts, exports)

### Design System
- `src/styles/tokens.css` — all CSS custom properties
- `src/styles/globals.css` — reset, scrollbar, reveal animation, reduced-motion
- `src/styles/fonts.ts` — 5 font families via next/font/google

### Terminal Experience
- `src/app/page.tsx` + `page.module.css` — terminal landing page
- `src/components/terminal/TerminalWindow.tsx` + `.module.css`
- `src/components/terminal/panels/ZshPanel.tsx` + `.module.css`
- `src/components/terminal/panels/ReadmePanel.tsx` + `.module.css`
- `src/components/terminal/panels/ResumePanel.tsx` + `.module.css`
- `src/components/terminal/StatusBar.tsx` + `.module.css`
- `src/components/terminal/sections/AboutSection.tsx` + `.module.css`
- `src/components/terminal/sections/WorkSection.tsx` + `.module.css`
- `src/components/terminal/sections/ExperienceSection.tsx` + `.module.css`
- `src/components/terminal/sections/ContactSection.tsx` + `.module.css`
- `src/components/terminal/sections/FooterBar.tsx` + `.module.css`
- `src/components/shared/MagazineCTA.tsx` + `.module.css`
- `src/components/shared/Breadcrumb.tsx` + `.module.css`

### Magazine Experience
- `src/app/magazine/page.tsx` — all 12 spreads in one client component
- `src/app/magazine/page.module.css` — full editorial CSS (~1800 lines)
- `src/app/magazine/layout.tsx` — metadata
- `src/components/magazine/OpeningMask.tsx` + `.module.css`
- `src/components/magazine/ChromeBar.tsx` + `.module.css`

### Hooks
- `src/hooks/useHorizontalPager.ts` — pager engine (single useEffect, stable closures)
- `src/hooks/useBootSequence.ts` — terminal boot animation
- `src/hooks/useScrollReveal.ts` — IntersectionObserver wrapper
- `src/hooks/useKonamiCode.ts` — keyboard sequence listener
- `src/hooks/useLocalStorage.ts` — hydration-safe localStorage

### Data
- `src/data/resume.ts`, `src/data/projects.ts`, `src/data/articles.ts`, `src/data/skills.ts`, `src/data/spreads.ts`
- `src/types/resume.ts`, `src/types/magazine.ts`

### Other
- `src/app/layout.tsx` — root layout with fonts + metadata
- `src/app/loader/page.tsx` + `page.module.css` — loader placeholder (Phase 4)
- `public/resume.pdf` — resume PDF
- `DESIGN_ANALYSIS.md` + `DESIGN_ANALYSIS.html` — design analysis reports

## Key Decisions

1. **CSS Modules + design tokens** (not Tailwind, not CSS-in-JS) — per-component scoping, no runtime overhead
2. **Magazine navigation: refined horizontal slide** — page-flip rejected after 3 prototypes (CSS 3D hinge, StPageFlip, center-hinge peel). Documented in CLAUDE.md to prevent re-attempts.
3. **Pager hook uses single `useEffect([])`** with all functions defined inside — prevents stale closures that caused navigation bugs with `useCallback` chains
4. **ASCII art uses system monospace** (`ui-monospace` stack) — Google Fonts subsets don't include box-drawing characters (U+2500-259F)
5. **All components use named exports** — no default exports anywhere
6. **No phone numbers** — repo is public
7. **All fonts self-hosted** via `next/font` — zero external font requests
8. **Direction-lock model** for magazine mobile: vertical-dominant touch/scroll goes to content scroll, horizontal-dominant goes to page turn (10px dead zone)
9. **Wheel sensitivity factor: 4.5** (not 1.4 from source) — tuned for real MacBook trackpads

## Implementation Notes

- The `useHorizontalPager` hook targets pages by CSS class name (`.leaf`) via `querySelectorAll` — this means the hook doesn't care about React's render cycle, it just manipulates DOM styles directly via refs
- The spring physics uses `progress += (target - progress) * 0.12` per rAF frame — critically damped lerp
- The outgoing page translates full viewport width (`-d * vw`) with 4% scale-down and growing shadow; the incoming page uses 85% parallax factor (`-d * vw * 0.85`)
- `canScrollContent()` checks `scrollTop` against `scrollHeight - clientHeight` with a 2px tolerance to determine if vertical scroll should be allowed vs page turn
- The opening mask fires at 400ms, chrome fades in simultaneously, mask gone at 2100ms
- Skills specimen sheet requires `height: 100%` on the grid container for `1fr` rows to expand
- Article body HTML is rendered via `dangerouslySetInnerHTML` — the content is from our own data files, not user input
- Magazine images are Unsplash placeholders — to be replaced with real project screenshots

## Next Steps
- [ ] **Phase 4: Loader transition page** — build the build-log stream effect with curtain wipe
- [ ] **Wire terminal ↔ loader ↔ magazine navigation** — all three experiences connected
- [ ] **Replace Unsplash placeholder images** with real project screenshots
- [ ] **Magazine mobile testing** — verify all 12 spreads at 375px, test touch swipe
- [ ] **Accessibility audit** — ARIA roles on pager, focus management on page turn, screen reader testing
- [ ] **Performance audit** — Lighthouse, CWV, image optimization via next/image
- [ ] **Magazine CSS polish pass** — compare each spread pixel-by-pixel against source design, fix any layout drift
- [ ] **TOC click navigation** — Contents spread items should call animateTo (verify working)
- [ ] **Cross-browser testing** — Safari, Firefox, mobile browsers
