# Portfolio — Project Instructions

## Magazine Navigation (FINAL DECISION — persists across sessions)

Magazine uses a refined full-screen horizontal slide with subtle depth. No page-flip — proven
not achievable elegantly in CSS for full-screen single pages across three prototypes (CSS 3D
hinge, StPageFlip library, center-hinge peel). A real curl needs WebGL (kills accessibility)
or the book-spread model (contradicts our full-screen single-page design). Do NOT re-attempt
the flip in any future session.

Engine: full-screen pager (100vw × 100vh stacked pages), scroll/wheel/arrow/swipe driven,
spring-physics snap, direction-lock for vertical scroll within overflow spreads. Slide uses
subtle scale-down + shadow + parallax on the outgoing page for depth. Respects
prefers-reduced-motion (instant snap, no transforms).

## Magazine Images

All magazine imagery must go through next/image with responsive sizes and lazy loading for
off-screen spreads.

## Magazine Accessibility

Arrow-key paging, focus management on page turn, appropriate ARIA roles for the pager, and
a deliberate strategy for how off-screen spreads (translated, not hidden) are exposed to
screen readers and the tab order.

## Magazine Mobile

The 7 spreads that overflow on mobile need a visible "more below" scroll affordance cue.

## Export Conventions

All components use NAMED exports. No default exports anywhere in the component layer.

## Privacy

No phone numbers in the codebase. This repo is public.

## Fonts

All fonts self-hosted via next/font. Zero external font requests (no Google Fonts CDN links).
The ASCII art uses system monospace (ui-monospace stack) because box-drawing characters are
not in Google Fonts' JetBrains Mono subsets.
