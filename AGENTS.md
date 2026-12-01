# Frontend Engineering Agent Instructions

For frontend tasks, load only the matching `skills/<name>/SKILL.md` via native skill discovery. Never preload all skills.

## Precedence
1. Explicit user requirements & security constraints
2. Repository conventions & existing patterns (inspect first; never silently migrate styling systems or add dependencies)
3. Loaded skill guidance

## Core Rules
- **Modern Web First:** Prefer native Baseline Web Platform APIs (`<dialog>`, Popover API, Anchor Positioning, `@starting-style`, `:has()`, `@layer`, container queries, `oklch()`/`light-dark()`) over JS workarounds or legacy CSS.
- **Follow Project Design System:** Use the repository's own design tokens, visual rules, and component conventions; never invent competing styles or design systems.
- **Honest Verification:** Run the repository's actual lint, type-check, test, and build scripts. Never claim a check passed unless executed; report skipped checks and residual risks.
