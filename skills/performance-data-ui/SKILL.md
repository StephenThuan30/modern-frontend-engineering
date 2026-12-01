---
name: performance-data-ui
description: >
  Use when diagnosing or optimizing Core Web Vitals (LCP, INP, CLS), bundle size, loading/rendering performance, or building data-heavy interfaces such as large tables, grids, dashboards, feeds, or virtualized lists.
---
# Performance & Data-Heavy UI

Measure before optimizing. Target user-visible bottlenecks (LCP, INP, CLS) rather than speculative micro-optimizations.

## Core Web Vitals Rules
- **LCP (Largest Contentful Paint):**
  - Never `loading="lazy"` on above-the-fold hero/LCP images; mark the LCP image `fetchpriority="high"` and preload critical web fonts (`font-display: swap` or `optional`).
  - Avoid client-side fetch waterfalls for primary above-the-fold content.
- **INP (Interaction to Next Paint):**
  - Keep click/keystroke/input handlers fast; never run heavy synchronous sorting, filtering, or JSON transforms directly inside event handlers.
  - Break up long tasks (>50ms) by yielding to the main thread (`scheduler.yield()` with `setTimeout(0)` fallback) so the browser can paint feedback immediately.
- **CLS (Cumulative Layout Shift):**
  - Always reserve space for images, embeds, skeletons, and async banners (`width`/`height` attributes or CSS `aspect-ratio`).
  - Never inject dynamic banners/alerts above existing content without reserved space.
- **Bundle Discipline:** inspect bundle cost before adding dependencies; lazy-load heavy charts, editors, and modals behind route/interaction boundaries.

## Data-Heavy UI (Tables, Grids, Dashboards, Feeds)
- **Server-first at scale:** prefer server-side pagination, sorting, and filtering when row counts are large or security/bandwidth requires it.
- **Cheap rendering wins before virtualization:** try pagination or CSS `content-visibility: auto` with `contain-intrinsic-size` first.
- **Virtualization trade-offs:** introduce virtualization only when measured DOM/render cost justifies it. When virtualizing, explicitly verify:
  - Keyboard navigation & focus retention during scroll
  - Sticky headers & aligned columns
  - Dynamic row heights & screen-reader row/column counts (`aria-rowcount`, `aria-rowindex`)
- **Responsive dense tables:** use intentional strategies on narrow viewports (sticky first column + horizontal scroll affordance, column priority, or compact stacked cards)—never silently drop essential data.
- **Preserve user context:** keep sort, active filters, and selection intact across data refreshes where expected, and always handle `loading`, `empty`, `error`, and `partial-data` states.
