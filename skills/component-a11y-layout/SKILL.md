---
name: component-a11y-layout
description: >
  Use when building or refactoring reusable UI components, component APIs, responsive or container-query layouts, design tokens, theming, forms, navigation, dialogs, keyboard interactions, or accessibility.
---
# Component Engineering, Layout & Accessibility

High-leverage rules for resilient, accessible, framework-agnostic UI engineering.

## Component API & State Contracts
- **Composition over boolean prop explosion:** prefer slots/children and compound parts (`<Card><Card.Header>`), not 12 boolean flags (`hasIcon`, `isCompact`, `noBorder`, `showFooter`).
- **Explicit state matrix:** design and style all applicable states up front — `default`, `hover`, `active`, `focus-visible`, `disabled`, `loading`, `empty`, `error`, `selected`.
- **Controlled vs. uncontrolled:** define ownership explicitly for stateful inputs/controls; never silently mix both.
- **Keep domain logic out of visual primitives:** reuse existing design-system primitives before inventing a new abstraction.

## Design Tokens & Theming
- **Hierarchy:** primitive tokens (palette/scale) → semantic tokens (`--surface-card`, `--text-primary`, `--border-subtle`) → component tokens (only when genuinely needed).
- **Consume semantic tokens in components**—never hardcode hex values or raw palette tokens inside component styles.
- **Runtime theming via CSS Custom Properties** (`:root` + `[data-theme]` or `light-dark()`), never by recompiling Sass.

## Modern Responsive & Intrinsic Layout
- **Container queries (`@container`) for reusable components** embedded in variable-width panels/sidebars; viewport media queries only for page-shell shifts.
- **Intrinsic sizing over brittle widths:** use `minmax()`, `fit-content`, `clamp()`, `subgrid` (for aligning nested card internals across rows), and `dvh` instead of `100vh` on mobile overlays.
- **Logical properties** (`margin-inline`, `padding-block`, `inset-inline-start`) for RTL/localization readiness.
- **Breakpoints from content failure points**, not device names; verify zero horizontal overflow at `320px` and `200%` browser zoom.

## Accessibility & Keyboard Discipline
- **Native first:** `<button>` for actions, `<a href>` for navigation, `<dialog>` / `popover` for overlays, native `<label for>` + `aria-describedby` for form hints/errors.
- **Focus management:** always use `:focus-visible` with a high-contrast ring (never `outline: none` without an equivalent); trap/contain and restore focus when closing overlays.
- **ARIA is a last resort:** if you add a custom `role`, you own its full keyboard contract (Arrow keys, Home/End, Esc, Enter/Space) and synchronized `aria-*` states.
- **Verify manually:** automated scanners miss keyboard traps, logical focus order, and missing accessible names—test Tab/Shift+Tab/Esc flows directly.
- **Behavior-focused tests:** query by accessible role/label/text, never by generated CSS class names or internal DOM structure.
