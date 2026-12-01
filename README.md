# Modern Frontend Engineering Skill Pack

[![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)](VERSION)
[![Profile](https://img.shields.io/badge/profile-framework--agnostic-brightgreen.svg)](#)
[![Tokens](https://img.shields.io/badge/total_pack-~4.4k_tokens-orange.svg)](#token-budget)
[![Aligned](https://img.shields.io/badge/aligned-GoogleChrome%2Fmodern--web--guidance-4285F4.svg)](https://github.com/GoogleChrome/modern-web-guidance)

A lean, high-signal AI coding agent skill pack for modern frontend engineering. Designed to pair with [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) so coding agents default to **native Baseline Web Platform APIs** instead of legacy JS/CSS workarounds—while keeping per-task token usage minimal and leaving visual/brand design rules to each project.

---

## Why This Pack?

- **Baseline Web Platform First:** Replaces common LLM legacy habits (custom modal portals, Popper.js hacks, `max-height: 9999px` accordions, scroll listeners, specificity wars) with native HTML/CSS/Web APIs (`<dialog>`, Popover API, CSS Anchor Positioning, `@starting-style`, View Transitions, Scroll-driven animations, `:has()`, `@layer`, `oklch()`, `light-dark()`).
- **Zero Routing Tax:** No custom registry or multi-hop routing docs. Uses native agent YAML `name` + `description` discovery so agents load only the 1–2 relevant skills per task.
- **Project-First Precedence:** Visual aesthetics, brand guidelines, and framework choices stay with your repository. Existing project conventions always override pack defaults.
- **Framework-Agnostic:** Works with React, Angular, Vue, Svelte, Astro, or vanilla HTML/CSS. Sass/CSS Modules guidance is strictly opt-in.

---

## Repository Structure

```text
.
├── AGENTS.md                                      # Minimal always-loaded agent entry point (~240 tok)
├── README.md
├── VERSION                                        # 2.0.0
└── skills/
    ├── modern-web-platform/
    │   ├── SKILL.md                               # Legacy -> Baseline API table + CLI lookup
    │   └── references/
    │       └── modern-patterns.md                 # On-demand copy-pasteable CSS/HTML/TS recipes
    ├── component-a11y-layout/
    │   └── SKILL.md                               # Component contracts, tokens, container queries, a11y
    ├── performance-data-ui/
    │   └── SKILL.md                               # CWV (LCP/INP/CLS) & large tables/grids/feeds
    └── styling-scss-modules/
        └── SKILL.md                               # Opt-in Sass (@use/@forward) & .module.scss rules
```

---

## Skills & Token Budget

| Skill | Load When | Est. Tokens |
|---|---|---:|
| [`modern-web-platform`](skills/modern-web-platform/SKILL.md) | Choosing native HTML/CSS/Web APIs, replacing JS UI hacks, checking Baseline fallbacks, or auditing legacy patterns | ~1,020 (+710 ref) |
| [`component-a11y-layout`](skills/component-a11y-layout/SKILL.md) | Building reusable components, responsive/container-query layouts, design tokens, forms, overlays, or accessibility | ~740 |
| [`performance-data-ui`](skills/performance-data-ui/SKILL.md) | Optimizing Core Web Vitals (LCP/INP/CLS), bundle cost, or building large tables, grids, dashboards, and virtualized lists | ~640 |
| [`styling-scss-modules`](skills/styling-scss-modules/SKILL.md) | **Opt-in only** when the repository already uses `.scss` or `.module.scss` | ~490 |

> **Typical per-task load:** ~1,000–1,800 tokens (1–2 skills) instead of loading an entire monolithic prompt.

---

## Installation

### 1. Add Skills to Your Agent

Copy the `skills/` folders into your tool's skill directory:

- **Antigravity / Universal Agent Skills:** `.agents/skills/` (project) or `~/.agents/skills/` (global)
- **Claude Code:** `.claude/skills/` (project) or `~/.claude/skills/` (global)
- **Codex / Cursor / Other Agents:** copy into your configured skills path or reference from your agent instructions file.

### 2. Add the Entry Point

Append the contents of [`AGENTS.md`](AGENTS.md) to your repository's root `AGENTS.md` or `CLAUDE.md`.

### 3. Pair with Google Chrome's Modern Web Guidance CLI *(Recommended)*

The `modern-web-platform` skill integrates directly with Chrome's official CLI for live guide lookups and legacy codebase scans:

```bash
# Install the official guidance skill/CLI
npx modern-web-guidance@latest install

# Search guides on demand
npx modern-web-guidance@latest search "animate a dialog modal backdrop"

# Scan a repository for legacy patterns with modern native equivalents
npx modern-web-guidance@latest legacy-scan .
```

---

## Precedence & Customization

This pack enforces strict precedence in [`AGENTS.md`](AGENTS.md):

1. Explicit user requirements & security constraints
2. Repository conventions, design system, and existing patterns
3. Loaded skill guidance

Adapt browser support (`browserslist`), design tokens, and verification scripts (`lint`, `typecheck`, `test`, `build`) in your own repository—never let the agent invent commands or force a styling migration.
