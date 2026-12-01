# Modern Web Platform — Production Recipes

Copy-pasteable patterns aligned with `GoogleChrome/modern-web-guidance`.

## 1. Animated Native `<dialog>` (Top-Layer Entry & Exit)

```css
dialog {
  opacity: 0;
  transform: translateY(8px) scale(0.98);
  transition:
    opacity 180ms ease-out,
    transform 180ms ease-out,
    overlay 180ms ease-out allow-discrete,
    display 180ms ease-out allow-discrete;
}

dialog[open] {
  opacity: 1;
  transform: translateY(0) scale(1);
}

@starting-style {
  dialog[open] {
    opacity: 0;
    transform: translateY(8px) scale(0.98);
  }
}

dialog::backdrop {
  background: oklch(0% 0 0 / 0);
  transition:
    background-color 180ms ease-out,
    overlay 180ms ease-out allow-discrete,
    display 180ms ease-out allow-discrete;
}

dialog[open]::backdrop {
  background: oklch(0% 0 0 / 0.45);
}

@starting-style {
  dialog[open]::backdrop {
    background: oklch(0% 0 0 / 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  dialog, dialog::backdrop { transition-duration: 0.01ms; }
}
```

## 2. Popover + CSS Anchor Positioning (Zero-JS Dropdown/Tooltip)

```html
<button popovertarget="menu-1" class="trigger">Actions</button>
<div id="menu-1" popover class="menu" role="menu">...</div>
```

```css
.trigger {
  anchor-name: --actions-trigger;
}

.menu {
  margin: 0;
  position-anchor: --actions-trigger;
  top: anchor(bottom);
  left: anchor(left);
  margin-block-start: 0.375rem;
  position-try-fallbacks: flip-block, flip-inline;
}
```

## 3. Cascade Layers + Semantic `light-dark()` / `oklch()` Tokens

```css
@layer reset, tokens, base, components, utilities;

@layer tokens {
  :root {
    color-scheme: light dark;
    --surface-page: light-dark(oklch(98.5% 0.004 260), oklch(15% 0.012 260));
    --surface-elevated: light-dark(oklch(100% 0 0), oklch(20% 0.014 260));
    --text-primary: light-dark(oklch(18% 0.015 260), oklch(95% 0.006 260));
    --text-muted: light-dark(oklch(48% 0.012 260), oklch(70% 0.01 260));
    --border-subtle: color-mix(in oklch, var(--text-primary) 12%, transparent);
    --accent: light-dark(oklch(52% 0.19 255), oklch(70% 0.16 255));
  }
}
```

## 4. Scroll-Driven Reveal (Zero-JS, Motion-Safe)

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal {
      animation: fade-up linear both;
      animation-timeline: view();
      animation-range: entry 10% cover 28%;
    }
  }
}

@keyframes fade-up {
  from { opacity: 0; translate: 0 16px; }
  to   { opacity: 1; translate: 0 0; }
}
```

## 5. Graceful View Transition Helper

```ts
export function runViewTransition(updateDom: () => void) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduced) {
    updateDom();
    return;
  }
  document.startViewTransition(updateDom);
}
```
