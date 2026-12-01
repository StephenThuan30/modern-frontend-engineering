---
name: modern-web-platform
description: >
  Use when building interactive UI primitives, overlays, animations, or modern CSS/HTML, replacing legacy JS UI libraries/hacks with native Baseline Web Platform APIs, or auditing legacy frontend patterns aligned with GoogleChrome/modern-web-guidance.
---
# Modern Web Platform (Baseline First)

LLMs default to outdated JS workarounds and legacy CSS. Always prefer native browser platform features when the project's browser matrix supports them.

## Legacy Workaround → Modern Native Replacement

| Legacy / Bloated Pattern | Modern Native API | Progressive Fallback / Guard |
|---|---|---|
| Custom modal `div` + portal + scroll-lock + focus-trap JS | `<dialog>` (`showModal()`) + `::backdrop` + `closedby` | Native focus & Esc; polyfill only for legacy targets |
| Popper.js / Floating UI for simple tooltips, menus, popovers | **Popover API** (`popover`, `popovertarget`) + **CSS Anchor Positioning** (`anchor-name`, `position-anchor`, `position-try-fallbacks`) | `@supports (anchor-name: --a)` or centered fallback |
| JS `requestAnimationFrame` / double-rAF to animate modal/popover open & close | `@starting-style` + `transition-behavior: allow-discrete` + `overlay` | Instant open/close in older browsers (graceful) |
| JS `max-height: 9999px` hack for accordion/collapse | `<details name="...">` (exclusive accordions) + `interpolate-size: allow-keywords` / `calc-size(auto, size)` | Instant expand/collapse without transition |
| JS `scroll` listeners for reveal/parallax/progress bars | **Scroll-driven animations** (`animation-timeline: scroll()` / `view()`) | `@supports (animation-timeline: view())` + `prefers-reduced-motion` |
| Heavy SPA page-transition libraries | **View Transitions API** (`document.startViewTransition()`, `@view-transition { navigation: auto }`) | Feature-detect `document.startViewTransition`; call callback directly if absent |
| JS class toggling on parent based on child state (e.g., checked/invalid) | CSS `:has()` (e.g., `.field:has(:user-invalid)`) | Widely available Baseline |
| JS textarea auto-resize observers | `field-sizing: content` | Fixed `rows` + resize handle fallback |
| Specificity wars / `!important` overrides | CSS Cascade Layers (`@layer reset, tokens, base, components, utilities`) + native CSS Nesting | Widely available Baseline |
| Duplicate light/dark theme blocks & Sass color math | `color-scheme: light dark` + `light-dark()` + `oklch()` + `color-mix()` | Keep `:root` / `[data-theme]` fallback if supporting older Safari |
| JS `innerText` widow/orphan hacks for headings | `text-wrap: balance` (headings) & `text-wrap: pretty` (body) | Progressive enhancement (safe to apply directly) |
| Manual `IntersectionObserver` just to skip offscreen paint | `content-visibility: auto` + `contain-intrinsic-size` | Safe progressive enhancement |

## Live Guidance Lookup (`GoogleChrome/modern-web-guidance`)

When unsure about exact syntax, edge cases, or browser fallbacks for a modern web feature, query the official Chrome/Edge/MDN guidance CLI instead of guessing:

```bash
# Search relevant guides
npx modern-web-guidance@latest search "<feature or UI behavior>"

# Retrieve a specific guide by ID
npx modern-web-guidance@latest retrieve "<guide-id>"

# Scan a codebase for legacy patterns with modern native equivalents
npx modern-web-guidance@latest legacy-scan .
```

## Deep Recipes
For copy-pasteable production snippets (animated `<dialog>`, anchored popover, `@layer` architecture, `oklch` + `light-dark` tokens, scroll-driven animation with motion guard), read [references/modern-patterns.md](references/modern-patterns.md).

## Rules
- Check the repository's `browserslist` / browser support policy before using Newly Available features; wrap non-Baseline-Widely-Available enhancements in `@supports` or JS feature detection.
- Never add a third-party UI positioning/modal/animation library when a native Baseline API solves the requirement cleanly.
- Always pair CSS animations and View Transitions with `@media (prefers-reduced-motion: reduce)`.
