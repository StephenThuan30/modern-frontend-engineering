---
name: styling-scss-modules
description: >
  Use ONLY when the repository already uses Sass (`.scss`) or CSS Modules (`.module.scss`) for styling. Covers modern Sass `@use`/`@forward`, component-scoped module conventions, and Sass-vs-CSS-variable boundaries. Do not load for Tailwind, vanilla CSS, or CSS-in-JS projects.
---
# SCSS & CSS Modules (Opt-In)

Load this skill only if the repository already uses Sass or `.module.scss`. Never migrate a non-Sass repo to Sass unless explicitly requested.

## Don't → Do Rules
- **Don't** use legacy `@import` (deprecated in Dart Sass) → **Do** use `@use 'path' as ns;` and expose shared Sass APIs deliberately with `@forward`.
- **Don't** use Sass `$variables` for runtime themes (dark mode, tenant themes) → **Do** emit CSS Custom Properties (`var(--token)`) for anything dynamic at runtime; keep Sass variables/mixins strictly for compile-time logic.
- **Don't** write global BEM prefixes (`.c-card__header--active`) inside `.module.scss` → **Do** use concise semantic local names (`.root`, `.header`, `.isActive` / `[data-state="active"]`) matching repo conventions.
- **Don't** nest selectors deeper than 3 levels or style by incidental DOM depth → **Do** keep selectors flat and driven by explicit variant classes or `data-*` attributes.
- **Don't** leak rules with `:global(...)` or fight specificity with `!important` → **Do** use `@layer` for global/base rules and scope `:global` narrowly only for third-party library hooks (with a comment explaining why).
- **Don't** force a 7-1 folder structure onto a small or colocated component codebase → **Do** keep one global entry point (resets, `@layer` order, tokens) and colocate `Component.module.scss` next to its component.
- **Don't** import heavy partials with side-effect CSS into every `.module.scss` (causes duplicate emitted CSS per module) → **Do** `@use` only zero-output abstracts (functions/mixins/variables) inside component modules.
