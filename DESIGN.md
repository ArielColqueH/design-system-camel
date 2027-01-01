# Camel Design System

Everything needed to design and build an interface with the Camel Design System: the rules, every token with its real value, the layout and responsive behavior, and every component with its anatomy, specs, states and HTML. It is written so that a person or an AI can follow it without seeing the documentation site.

- **Version:** 2.10.0. If the installed package has another version, read the DESIGN.md inside it.
- **Source of truth:** `tokens.json`. `npm run build` turns it into the files in `dist/`.
- **Docs:** https://ds.arielcolqueh.com/docs/ (every value here is shown live there, with a playground for each component).
- **How to read this file:** rules written as "Always" or "Never" are hard constraints. When a value is needed, use the token named here, never the raw value.

## Quick start

### Install

```bash
npm install camel-design-system
```

With a bundler (Astro, Vite, Next.js):

```js
import "camel-design-system/styles.css";               // tokens, text styles, components and fonts
import { initAll } from "camel-design-system/behavior"; // nav bar, tabs, dialog, chips, menus, section nav, entrances on scroll
initAll();
```

Plain HTML, with the files copied from `dist/`:

```html
<html lang="en" data-theme="light">  <!-- or "dark" -->
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600&family=Zilla+Slab:wght@600&display=swap">  <!-- optional: loads the fonts sooner than the @import inside styles.css -->
  <link rel="stylesheet" href="dist/styles.css">
</head>
<body>
  <!-- your markup -->
  <script type="module">import { initAll } from "./dist/behavior.js"; initAll();</script>
</body>
```

### Surfaces

`components.css` paints `<html>` and `<body>` with `surface-page` and `text-base-default`, and sets `color-scheme`, so the whole window, scrollbars and native controls follow the theme. For regions, use the surface classes; each works in light and dark:

| Class | Ground | Use |
|---|---|---|
| `.cm-surface` | `surface-page` | Resets a region to the page ground and its text color |
| `.cm-surface--component` | `surface-component` | Cards, panels and menus above the page |
| `.cm-surface--tint` | `surface-tint` | A warm section without a shadow |
| `.cm-surface--wash` | `surface-wash` | A stronger tint: selected areas, image frames |
| `.cm-surface--secondary` | `surface-secondary-tint` | Banners in the secondary hue |

Combine them: `<section class="cm-surface cm-surface--tint">`. Put `data-theme="dark"` on a wrapper to show one region in the other theme.

### Page container

```html
<main class="cm-page">…</main>  <!-- 16px gutters on phones, 32px on tablets, 48px on desktop; capped at 1280px -->
```

### Behavior

| Component | What `initAll()` does | Markup it needs |
|---|---|---|
| Nav bar | Hamburger opens and closes the links, Escape closes | `.cm-nav` with a `.cm-nav__toggle` button |
| Tabs | Click, arrow keys, Home and End | `.cm-tabs[role="tablist"]`, tabs with `aria-controls` |
| Dialog | Opens as a modal and closes | `data-cm-open="dialog-id"` on the opener, `data-cm-close` on buttons inside |
| Chip | Toggles `aria-pressed` | `data-cm-toggle` on the chip |
| Section nav | Marks the section in view with `aria-current="true"` and keeps its link visible | `.cm-sectionnav` with links to `#ids` of the page |
| Any block | Brings it in the first time it is seen on scroll | `data-cm-reveal`, or `data-cm-reveal="group"` on the parent |
| Menu | Opens and closes the list; arrows, Home, End and Escape; closes on a click outside | `.cm-menu` with a `.cm-menu__trigger` button and a `.cm-menu__list`. `data-cm-static` draws one open and unwired (for documentation) |

Calling `initAll(root)` again is safe, so call it after adding markup (in Astro with view transitions, on `astro:page-load`). In React, manage open and selected state yourself instead of calling it on React-rendered markup.

- Components use the `cm-` prefix (`.cm-btn`, `.cm-field`, …). Parts use `__` (`.cm-btn__label`), variants use `--` (`.cm-btn--primary`).
- Fonts: **Zilla Slab** 600 (display) and **Hanken Grotesk** 400 and 600 (text), loaded from Google Fonts by `styles.css` (and `components.css`).
- Theme: set `data-theme="light"` or `"dark"` on `<html>` (or on any wrapper to preview one theme inside another). To follow the system setting:

```js
document.documentElement.dataset.theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
```

## Principles (always apply)

- **Tokens only.** Every color, space, size, radius, shadow and timing comes from a token. Never type a hex, a px gap, a radius or a duration in a component.
- **Roles, not values.** Components use semantic tokens (`surface-primary-default`), never primitives (`brown-500`) and never hex. That is what makes dark mode and rebrands free.
- **One primary action per view.** One brown primary button. Supporting actions use the secondary (olive), quiet or ghost style.
- **Flat at rest, tonal depth.** Separate areas with warm tints (`surface-tint`, `surface-wash`) and hairline borders. Shadows only appear on hover, press and overlays.
- **Sentence case everywhere.** A capital on the first letter only. Never all capitals (no `text-transform: uppercase`), never a capital on every word. Acronyms such as CSS keep their capitals.
- **Accessible by default.** Controls are at least 44px tall, focus is always visible (2px ring, 2px offset), text meets 4.5:1, status never relies on color alone (icon + word + color).
- **Phone first.** Base styles are the phone layout; larger screens add rules with `min-width` at the three breakpoints. Nothing scrolls sideways at 320px.
- **Readable when disabled.** Disabled controls are dimmed by their fill, but their text stays readable (6.7:1 light, 5.6:1 dark).
- **Quiet motion.** Short transitions from tokens, used as feedback. Every animation has a reduced-motion version.

## Colors

Coffee brown is the brand and the one main action. Olive green supports it (secondary actions, calm links). Warm neutrals carry the page. Red, yellow, green and blue exist only to report status.

### How color is structured: three layers

| Layer | What it is | Example | Changes with the theme? | Use it in code? |
|---|---|---|---|---|
| 1 · Primitives | The palette: fixed values named by hue and step. No meaning. | `moss-500` = `#4d6534` | No | Never |
| 2 · Roles (semantic tokens) | What a color does (surface, text, border, icon, state). Each role aliases one primitive for light and one for dark. | `surface-secondary-default` | Yes | Always |
| 3 · Components | The UI. Binds only to roles. | `.cm-btn--secondary` | No | Use the components |

In Figma: a "Primitives" variable collection (one mode) and a "Semantic" collection with **Light** and **Dark** modes whose variables alias primitives. In CSS:

```css
/* 3 · Component: knows only the role */
.cm-btn--secondary { background: var(--surface-secondary-default); }
/* 2 · Role: one alias per theme (tokens.css) */
[data-theme="light"] { --surface-secondary-default: var(--moss-500); }
[data-theme="dark"]  { --surface-secondary-default: var(--moss-400); }
/* 1 · Primitive: a plain value (tokens.css) */
--moss-500: #4d6534;  --moss-400: #5c793e;
```

To fix a color in dark mode, re-alias the role in the Dark mode. To rebrand, change the primitive steps. To make one component look different, give it another role. If a new need appears ("a slightly lighter brown"), add a role that says what it is for, with a value in both themes.

### Which color for which job

| Token | Light | Dark | Use it for |
|---|---|---|---|
| `surface-page` | #ffffff | #0b0b0b | The page ground. |
| `surface-component` | #ffffff | #161616 | Cards, menus, dialogs and fields, one step above the page. |
| `surface-tint` | #fbf7f5 | #1e1610 | A warm layer to group a section or panel without a shadow. |
| `surface-wash` | #eddfd4 | #2a1e15 | A stronger warm tint: selected items, the current nav link, image frames. |
| `surface-primary-default` | #a75e2a | #a75e2a | The one main action. Its label is `static-white`. |
| `surface-secondary-default` | #4d6534 | #5c793e | Supporting actions next to a primary one. |
| `text-base-default` | #0b0b0b | #ffffff | Body text and headings. |
| `text-base-neutral` | #636363 | #9e9e9e | Secondary text: hints, captions, quiet nav links. |
| `text-primary-default` | #a75e2a | #b97e55 | Brand accents and brand-colored text (the logo). |
| `text-secondary-default` | #4d6534 | #bdd9a1 | Calm text links inside paragraphs. |
| `border-light` | #d8d8d8 | #454545 | Dividers and the border of cards. |
| `border-strong` | #808080 | #808080 | Borders that must be seen: inputs, outlined controls (3:1). |
| `focus-primary` | #0288d1 | #0288d1 | The keyboard focus ring. Never removed. |
| `surface-error-default` | #d32d3d | #d32d3d | Error fill. Pair with `text-state-error` for messages. |
| `surface-disabled` | #d8d8d8 | #454545 | Fill of a disabled control. Its text is `text-base-on-disabled`. |

### All semantic tokens

Every role with its light and dark value. Use `var(--name)` in CSS.

**Surface**

| Token | Light | Dark | Use |
|---|---|---|---|
| `surface-page` | #ffffff | #0b0b0b | Page ground. |
| `surface-component` | #ffffff | #161616 | Cards, menus, dialogs and fields above the page. |
| `surface-disabled` | #d8d8d8 | #454545 | Fill of a disabled control. Its label is text-base-on-disabled. |
| `surface-tint` | #fbf7f5 | #1e1610 | Warm tonal layer for sections and panels. Tonal depth, not shadows. |
| `surface-wash` | #eddfd4 | #2a1e15 | Stronger warm wash: image frames, progress track. In light, text-primary-default on it is 3.77:1, so only at 24px+; focus-primary is 2.96:1, so keep a page-ground gap around focusable items. |
| `surface-secondary-tint` | #f0f4ec | #1a2213 | Banner ground, in the theme's secondary hue. |
| `surface-header` | rgba(255, 255, 255, 0.8) | rgba(11, 11, 11, 0.8) | Translucent sticky-header ground over the page. |
| `surface-primary-default` | #a75e2a | #a75e2a | Primary button fill: the one call to action. Label is static-white. |
| `surface-primary-hover` | #864b22 | #864b22 | Primary hover. |
| `surface-primary-pressed` | #643819 | #643819 | Primary pressed. |
| `surface-primary-focused` | #b97e55 | #b97e55 | Primary fill while keyboard-focused. static-white on it is only 3.4:1, below 4.5:1 for labels: prefer keeping surface-primary-default on focus and letting focus-primary mark it. |
| `surface-secondary-default` | #4d6534 | #5c793e | Secondary button fill: supporting actions, banner buttons. Label is static-white. |
| `surface-secondary-hover` | #364724 | #4d6534 | Secondary hover. |
| `surface-secondary-pressed` | #364724 | #4d6534 | Secondary pressed. |
| `surface-secondary-focused` | #5c793e | #5c793e | Secondary fill while keyboard-focused. |
| `surface-error-default` | #d32d3d | #d32d3d | Danger button fill. Label is static-white. |
| `surface-error-hover` | #a92530 | #a92530 | Danger hover. |
| `surface-error-pressed` | #7f1b23 | #7f1b23 | Danger pressed. |
| `surface-error-focused` | #dc595b | #dc595b | Danger fill while keyboard-focused. |
| `surface-error-invert` | #fbeae9 | #562323 | Tonal error fill: inline error panels. |
| `surface-success-default` | #007e55 | #007e55 | Success fill. Label is static-white. |
| `surface-success-hover` | #006543 | #006543 | Success hover. |
| `surface-success-focused` | #2b976c | #2b976c | Success fill while focused. static-white is below 4.5:1 on it: keep surface-success-default on focus and let focus-primary mark it. |
| `surface-success-invert` | #c7e8d6 | #003320 | Tonal success fill: inline confirmations. |
| `surface-warning-default` | #c89e00 | #c89e00 | Warning fill. The label is text-on-warning (dark): white would be 2.5:1. |
| `surface-warning-invert` | #f8f2e2 | #523300 | Tonal warning fill. |
| `surface-information-default` | #34a0da | #34a0da | Information fill. The label is text-on-information (dark): white would be 2.9:1. |
| `surface-information-invert` | #e3f2fa | #013654 | Tonal information fill. |
| `surface-neutral-default` | #9e9e9e | #808080 | Neutral fill. The label is text-on-neutral (dark). |
| `surface-neutral-hover` | #808080 | #9e9e9e | Neutral hover. |
| `surface-neutral-invert` | #f5f5f5 | #454545 | Tonal neutral fill: quiet panels. |

**Text**

| Token | Light | Dark | Use |
|---|---|---|---|
| `text-base-default` | #0b0b0b | #ffffff | Body and heading text on surface-page, surface-component, surface-tint, surface-wash and surface-secondary-tint, in every theme. |
| `text-base-neutral` | #636363 | #9e9e9e | Hints, captions, meta and tag text on surface-page, surface-component, surface-tint, surface-wash and surface-secondary-tint. |
| `text-base-on-disabled` | #454545 | #c5c5c5 | Text on surface-disabled. WCAG exempts disabled text, but people still need to read what a disabled field or button holds, so it is 6.7:1 in light and 5.6:1 in dark. |
| `text-primary-default` | #a75e2a | #b97e55 | Brand accents and brand text on surface-page, surface-component and surface-tint. Never body copy. |
| `text-secondary-default` | #4d6534 | #bdd9a1 | Links, quiet buttons, meta lines and counts on surface-page, surface-component, surface-tint and surface-secondary-tint. |
| `text-state-error` | #d32d3d | #e58280 | Errors on surface-page and surface-component. Always paired with a word or icon. |
| `text-state-success` | #007e55 | #61ae89 | Success text on surface-page and surface-component. Always paired with a word or icon; never told from error by hue alone. |
| `text-state-warning` | #976d04 | #c89e00 | Warning text on surface-page and surface-component. Always paired with a word or icon. |
| `text-state-information` | #026da7 | #66b7e3 | Information text on surface-page and surface-component. |
| `text-on-warning` | #0b0b0b | #0b0b0b | Label and icon on surface-warning-default, in every theme. |
| `text-on-information` | #0b0b0b | #0b0b0b | Label and icon on surface-information-default, in every theme. |
| `text-on-neutral` | #0b0b0b | #0b0b0b | Label and icon on surface-neutral-default and -hover, in every theme. |
| `text-primary-hover` | #864b22 | #ca9e7f | Brand text link, hover. |
| `text-primary-pressed` | #643819 | #e5cfbf | Brand text link, pressed. |
| `text-primary-focused` | #a75e2a | #b97e55 | Brand text link, focused. |
| `text-primary-disabled` | #ca9e7f | #643819 | Brand text link, disabled. Exempt from WCAG contrast. |
| `text-secondary-hover` | #364724 | #bdd9a1 | Secondary text link, hover. |
| `text-secondary-pressed` | #364724 | #bdd9a1 | Secondary text link, pressed. |
| `text-secondary-focused` | #4d6534 | #bdd9a1 | Secondary text link, focused. |
| `text-components-placeholder` | #636363 | #9e9e9e | Placeholder text in fields. |
| `text-components-hint` | #636363 | #b1b1b1 | Hint and limit text under fields. |

**Icon**

| Token | Light | Dark | Use |
|---|---|---|---|
| `icon-primary-invert` | #fbf7f5 | #fbf7f5 | Icon on a filled primary surface. |
| `icon-primary-default` | #a75e2a | #b97e55 | Brand icon. |
| `icon-primary-hover` | #864b22 | #ca9e7f | Brand icon, hover. |
| `icon-primary-pressed` | #643819 | #e5cfbf | Brand icon, pressed. |
| `icon-primary-focused` | #b97e55 | #b97e55 | Brand icon, focused. |
| `icon-primary-disabled` | #ca9e7f | #643819 | Brand icon, disabled. |
| `icon-secondary-default` | #4d6534 | #bdd9a1 | Secondary icon. |
| `icon-secondary-hover` | #364724 | #bdd9a1 | Secondary icon, hover. |
| `icon-secondary-pressed` | #364724 | #bdd9a1 | Secondary icon, pressed. |
| `icon-secondary-focused` | #5c793e | #bdd9a1 | Secondary icon, focused. |
| `icon-secondary-disabled` | #bdd9a1 | #364724 | Secondary icon, disabled. |
| `icon-neutral` | #808080 | #b1b1b1 | Neutral icon. |
| `icon-disabled` | #9e9e9e | #636363 | Disabled icon. |
| `icon-error` | #d32d3d | #e58280 | Error icon. |
| `icon-success` | #007e55 | #61ae89 | Success icon. |
| `icon-warning` | #bc8903 | #c89e00 | Warning icon. |
| `icon-information` | #0288d1 | #66b7e3 | Information icon. |

**Border**

| Token | Light | Dark | Use |
|---|---|---|---|
| `border-primary-default` | #a75e2a | #a75e2a | Outlined primary control. |
| `border-primary-hover` | #864b22 | #864b22 | Outlined primary, hover. |
| `border-primary-pressed` | #643819 | #643819 | Outlined primary, pressed. |
| `border-light` | #d8d8d8 | #454545 | Hairline separators and card edges. Decorative only, never the sole edge of a control. |
| `border-strong` | #808080 | #808080 | Control borders (text fields) and strong separators; 3.95:1 or more on surface-page and surface-component in every theme. |
| `border-secondary` | #bdd9a1 | #364724 | Hairline border of the banner, in the theme's secondary hue. |
| `border-primary-focused` | #b97e55 | #b97e55 | Outlined primary control, focused. |
| `border-primary-disabled` | #eddfd4 | #432611 | Outlined primary control, disabled. |
| `border-secondary-default` | #4d6534 | #bdd9a1 | Outlined secondary control. |
| `border-secondary-hover` | #364724 | #bdd9a1 | Outlined secondary, hover. |
| `border-secondary-pressed` | #364724 | #bdd9a1 | Outlined secondary, pressed. |
| `border-secondary-focused` | #5c793e | #bdd9a1 | Outlined secondary, focused. |
| `border-secondary-disabled` | #f0f4ec | #1a2213 | Outlined secondary, disabled. |
| `border-error-default` | #d32d3d | #e58280 | Field and control border in error. |
| `border-error-hover` | #a92530 | #dc595b | Error border, hover. |
| `border-error-pressed` | #7f1b23 | #d32d3d | Error border, pressed. |
| `border-error-focused` | #dc595b | #e58280 | Error border, focused. |
| `border-error-disabled` | #fbeae9 | #562323 | Error border, disabled. |
| `border-success` | #2b976c | #61ae89 | Success border. |
| `border-warning` | #c89e00 | #c89e00 | Warning border. |
| `border-information` | #0288d1 | #66b7e3 | Information border. |

**Other**

| Token | Light | Dark | Use |
|---|---|---|---|
| `scrim-media` | rgba(11, 11, 11, 0.7) | rgba(11, 11, 11, 0.7) | Dark veil between a photo and the text on it, the same in both themes. static-white on it is at least 7.5:1, also over a white photo. |
| `chart-1` | #a75e2a | #a75e2a | First series of a chart: the primary brown. Most charts need no other color. |
| `chart-2` | #2a1e15 | #e5cfbf | Second series of a chart: a very dark brown in light, a very light one in dark. It differs from chart-1 by lightness (over 3:1), so it works with color blindness and in black and white. |
| `chart-rest` | #b1b1b1 | #808080 | "Other", "Don't know" and anything left over. Always the last part. |
| `chart-track` | #eddfd4 | #2a1e15 | The unfilled part of a bar. |
| `chart-rule` | #d8d8d8 | #454545 | Baselines and lines between the rows of a chart. |
| `chart-seq-1` | #e5cfbf | #643819 | Step 1 of 5 of an ordered scale, the lowest. |
| `chart-seq-2` | #ca9e7f | #a75e2a | Step 2 of 5 of an ordered scale. |
| `chart-seq-3` | #a75e2a | #ca9e7f | Step 3 of 5 of an ordered scale. |
| `chart-seq-4` | #643819 | #e5cfbf | Step 4 of 5 of an ordered scale. |
| `chart-seq-5` | #2a1e15 | #fbf7f5 | Step 5 of 5 of an ordered scale, the highest. |
| `chart-on-1` | #ffffff | #ffffff | Text on chart-1. |
| `chart-on-2` | #ffffff | #0b0b0b | Text on chart-2. |
| `chart-on-rest` | #0b0b0b | #0b0b0b | Text on chart-rest. |
| `chart-on-seq-1` | #0b0b0b | #ffffff | Text on chart-seq-1. |
| `chart-on-seq-2` | #0b0b0b | #ffffff | Text on chart-seq-2. |
| `chart-on-seq-3` | #ffffff | #0b0b0b | Text on chart-seq-3. |
| `chart-on-seq-4` | #ffffff | #0b0b0b | Text on chart-seq-4. |
| `chart-on-seq-5` | #ffffff | #0b0b0b | Text on chart-seq-5. |
| `static-white` | #ffffff | #ffffff | Text and icons on every filled surface-primary, -secondary and -error fill, in every theme. |
| `focus-primary` | #0288d1 | #0288d1 | 2px keyboard focus outline, offset 2px, in every theme. |
| `status-live` | #4d6534 | #bdd9a1 | Live-state dot and the dot inside tags, in the theme's secondary hue. |
| `static-black` | #0b0b0b | #0b0b0b | Text and icons that stay dark in every theme. |

### Primitive palette

| Ramp | Steps (light to dark) |
|---|---|
| **brown** | 25 `#fbf7f5`, 100 `#eddfd4`, 150 `#e5cfbf`, 200 `#dcbfaa`, 300 `#ca9e7f`, 400 `#b97e55`, 500 `#a75e2a`, 600 `#864b22`, 700 `#643819`, 800 `#432611`, 900 `#2a1e15`, 950 `#1e1610` |
| **moss** | 50 `#f0f4ec`, 100 `#e0ebd6`, 150 `#cfe3bd`, 200 `#bdd9a1`, 300 `#8caa6f`, 400 `#5c793e`, 500 `#4d6534`, 600 `#364724`, 700 `#2d3a1f`, 800 `#252f1a`, 900 `#1f2716`, 950 `#1a2213` |
| **grey** | 50 `#f5f5f5`, 100 `#ececec`, 150 `#e2e2e2`, 200 `#d8d8d8`, 300 `#c5c5c5`, 400 `#b1b1b1`, 500 `#9e9e9e`, 600 `#808080`, 700 `#636363`, 800 `#454545` |
| **red** | 50 `#fbeae9`, 100 `#f6d5d3`, 150 `#f2c1bf`, 200 `#edaca9`, 300 `#e58280`, 400 `#dc595b`, 500 `#d32d3d`, 600 `#a92530`, 700 `#7f1b23`, 800 `#562323` |
| **yellow** | 50 `#f8f2e2`, 100 `#f2e6c4`, 150 `#ecd9a5`, 200 `#e6cc86`, 300 `#dbb43c`, 400 `#c89e00`, 500 `#bc8903`, 600 `#976d04`, 700 `#7a4e00`, 800 `#523300` |
| **green** | 50 `#c7e8d6`, 100 `#b3dcc7`, 150 `#9fd1b7`, 200 `#8ac6a8`, 300 `#61ae89`, 400 `#2b976c`, 500 `#007e55`, 600 `#006543`, 700 `#024c32`, 800 `#003320` |
| **blue** | 50 `#e3f2fa`, 100 `#cae6f6`, 150 `#b1dbf1`, 200 `#98cfed`, 300 `#66b7e3`, 400 `#34a0da`, 500 `#0288d1`, 600 `#026da7`, 700 `#01527d`, 800 `#013654` |
| **black** | 800 `#161616`, 900 `#0b0b0b` |
| **white** | 100 `#ffffff` |

Brown is the primary hue, moss (olive green) the secondary. Grey, red, yellow, green and blue serve text, borders and status. Pick colors by role, never by matching step numbers across ramps (`moss-500` is about as dark as `brown-600`).

### Contrast

| Foreground | On | Light | Dark |
|---|---|---|---|
| `text-base-default` | `surface-page` | 19.68:1 AAA | 19.68:1 AAA |
| `text-base-neutral` | `surface-page` | 6.01:1 AA | 7.35:1 AAA |
| `text-primary-default` | `surface-page` | 4.91:1 AA | 5.79:1 AA |
| `text-secondary-default` | `surface-page` | 6.51:1 AA | 12.75:1 AAA |
| `static-white` | `surface-primary-default` | 4.91:1 AA | 4.91:1 AA |
| `static-white` | `surface-secondary-default` | 6.51:1 AA | 4.93:1 AA |
| `text-on-warning` | `surface-warning-default` | 7.82:1 AAA | 7.82:1 AAA |
| `text-on-information` | `surface-information-default` | 6.74:1 AA | 6.74:1 AA |
| `text-state-error` | `surface-page` | 4.99:1 AA | 7.34:1 AAA |
| `text-state-success` | `surface-page` | 5.10:1 AA | 7.43:1 AAA |
| `text-state-warning` | `surface-page` | 4.66:1 AA | 7.82:1 AAA |
| `text-state-information` | `surface-page` | 5.60:1 AA | 8.85:1 AAA |
| `text-base-on-disabled` | `surface-disabled` | 6.73:1 AA | 5.56:1 AA |
| `text-base-default` | `surface-wash` | 15.10:1 AAA | 16.22:1 AAA |
| `border-strong` | `surface-page` | 3.95:1 UI 3:1 | 4.98:1 AA |
| `icon-warning` | `surface-page` | 3.13:1 UI 3:1 | 7.82:1 AA |

Targets: text 4.5:1 (AA), borders and icons that carry meaning 3:1. Never put white text on yellow or light blue fills; use `text-on-warning` and `text-on-information`. `text-primary-default` is for accents, not body copy. Status is always an icon plus a word plus a color, so it survives color blindness and greyscale.

## Typography

| Family | Stack | Use |
|---|---|---|
| Display | `"Zilla Slab", Georgia, "Times New Roman", serif` | Headings and the brand. Weight 600. |
| Sans | `"Hanken Grotesk", system-ui, -apple-system, "Segoe UI", sans-serif` | Body text and all UI. Weights 400 and 600. |

| Class | Family | Size | Line height | Weight | Tracking |
|---|---|---|---|---|---|
| `.type-display` | Display | `clamp(2.5rem, 5.4vw, 4rem)` | 1.08 | 600 | -0.01em |
| `.type-headline` | Display | `clamp(2.125rem, 5vw, 3.25rem)` | 1.12 | 600 | 0 |
| `.type-title` | Display | `clamp(1.375rem, 2.4vw, 1.875rem)` | 1.2 | 600 | 0 |
| `.type-brand` | Display | `1.25rem` | 1.2 | 600 | 0 |
| `.type-stat` | Display | `clamp(2rem, 4vw, 3rem)` | 1.1 | 600 | 0 |
| `.type-stat-small` | Display | `1.5rem` | 1.2 | 600 | 0 |
| `.type-body` | Sans | `1.0625rem` | 1.8 | 400 | 0 |
| `.type-body-compact` | Sans | `1rem` | 1.5 | 400 | 0 |
| `.type-body-small` | Sans | `0.875rem` | 1.6 | 400 | 0 |
| `.type-label` | Sans | `0.875rem` | 1.4 | 600 | 0 |
| `.type-chart-small` | Sans | `0.75rem` | 1.35 | 400 | 0 |

- Pick a style by role (`.type-title` for a section title), never set size or weight by hand.
- Only display, headline and title are fluid (they shrink between a phone minimum and a desktop maximum). Body text stays the same size everywhere and never goes below 14px (`body-small`) for text people must read.
- Sizes are in `rem` so the browser font setting still works. Never size text in `px`, never use `vw` alone.
- Keep reading lines to about 45 to 75 characters (`max-width: 65ch`). One `h1` per page; don't skip heading levels.
- Sentence case, no all capitals, no title case.

In your own CSS, every style is also available as `--type-<name>-size` and `--type-<name>-leading` (for example `var(--type-body-size)`), with `--font-display` and `--font-sans` for the families.

## Spacing

One scale on a 4px base, with a few half steps for tight details. CSS variables cannot contain a dot: `space-2.5` is `--space-2-5`.

| Token | Value | Use |
|---|---|---|
| `space-0` | 0 | No gap. |
| `space-0.5` | 2px | Hairline gaps, icon nudges. |
| `space-1` | 4px | Icon-to-label gaps, dot offsets. |
| `space-1.5` | 6px | Tight inline gaps. |
| `space-2` | 8px | Tight stacks, tag gaps. |
| `space-2.5` | 10px | Inner gaps: icon to label, label to input. |
| `space-3` | 12px | Tag horizontal padding, form label gap. |
| `space-4` | 16px | Mobile gutter, card inner gaps. |
| `space-5` | 20px | Medium padding. |
| `space-6` | 24px | Button padding, card padding. |
| `space-7` | 28px | Between related blocks. |
| `space-8` | 32px | Between related blocks. |
| `space-9` | 36px | Rare; prefer space-8 or space-10. |
| `space-10` | 40px | Between groups of blocks. |
| `space-11` | 44px | Equals the 44px hit target. |
| `space-12` | 48px | Between sections inside a page. |
| `space-16` | 64px | Large section padding. |
| `space-24` | 96px | Between major page sections. |

| Group | Steps | For |
|---|---|---|
| Fine | `space-0.5` to `space-2.5` (2 to 10px) | Icon nudges, dot offsets, gaps between an icon and its label. |
| Component | `space-3` to `space-6` (12 to 24px) | Padding inside buttons, tags, cards and fields; gaps between their parts. |
| Layout | `space-7` to `space-12` (28 to 48px) | Between blocks on a page: form groups, cards in a list. |
| Section | `space-16`, `space-24` (64, 96px) | Between major page sections on web. |

- Padding on the parent and `gap` between children. Avoid margins on children.
- Related things close (`space-2` inside a field), separate things far (`space-6` between fields, `space-12` between sections).
- Never a value off the scale (no `13px`, no `22px`).

## Sizing

| Token | Value | Use |
|---|---|---|
| `control-min-height` | 44px | Minimum height of buttons and fields (min-height, never height). |
| `hit-target-floor` | 24px | Absolute minimum hit area; aim for control-min-height. |
| `border-width` | 1px | Every hairline border. |
| `focus-ring-width` | 2px | Focus outline width. |
| `focus-ring-offset` | 2px | Focus outline offset. |
| `gutter-desktop` | 48px | Page side gutter from 1024px (desktop and wide). |
| `gutter-mobile` | 16px | Page side gutter below 768px (phones). |
| `gutter-tablet` | 32px | Page side gutter from 768px to 1023px (tablets). |
| `grid-cell` | 42px | Background measuring grid cell on desktop. |
| `grid-cell-mobile` | 30px | Background measuring grid cell on mobile. |
| `content-wide` | 1280px | page-shell--wide max width, for galleries. |
| `measure-compact` | 56ch | Longest line of short supporting text, such as the text of a banner. |
| `label-column-min` | 8rem | Narrowest label column when labels sit beside their values. |
| `label-column-max` | 12rem | Widest label column when labels sit beside their values. |
| `stat-column-min` | 14rem | Narrowest column of a group of stats before it wraps. Fits a five-digit value at full size inside a box. |
| `item-column-min` | 10rem | Narrowest column when label and value pairs sit side by side. |
| `stroke-0.5` | 0.5px | Hairline stroke on dense icons. |
| `stroke-1` | 1px | Default stroke. |
| `stroke-1.5` | 1.5px | Icon stroke. |
| `stroke-2` | 2px | Emphasis stroke, focus outline. |
| `nav-height` | 72px | Height of the nav bar from 768px. |
| `nav-height-mobile` | 56px | Height of the nav bar below 768px. |
| `measure-text` | 65ch | Longest line of reading text. |
| `ratio-media` | 4 / 3 | Default shape of an image frame, as width / height. |
| `chip-column-min` | 5rem | Narrowest column of a grid of chips. |
| `chart-height` | 14rem | Height of the plot of a column chart. |
| `chart-figures` | 5.5rem | Column for the percent and the count beside a bar. |

- Every button, field, select, link row and icon button is at least 44px tall: `min-height: var(--control-min-height)`, never `height`, so it grows with text zoom.
- Nothing clickable is smaller than 24px. Aim for 44px.
- Every border is `border-width` (1px). Heavier strokes (`stroke-2`) only for errors and emphasis.
- Focus: `outline: var(--focus-ring-width) solid var(--focus-primary); outline-offset: var(--focus-ring-offset);` on `:focus-visible`. Never remove or thin it.

## Radius

| Token | Value | Use |
|---|---|---|
| `radius-xs` | 2px | Fine marks: progress bar ends, small indicators. |
| `radius-sm` | 4px | Small inner elements. |
| `radius-md` | 8px | Controls: buttons, text fields, menus. |
| `radius-lg` | 12px | Cards and image frames. |
| `radius-xl` | 16px | Large surfaces: banners, dialogs, hero cards. |
| `radius-pill` | 9999px | Tags, chips, status badges. |
| `radius-2xl` | 32px | Large surfaces. |
| `radius-3xl` | 48px | Very large decorative surfaces only. |
| `radius-4xl` | 96px | Rare; use radius-pill for pills. |

- Controls (buttons, fields, selects, icon buttons, nav links): `radius-md`.
- Cards and image frames: `radius-lg`. Large surfaces (dialogs, panels, banners): `radius-xl`.
- Labels (tags, chips, badges): `radius-pill`. Fine marks (progress, checkbox box): `radius-xs`, `radius-sm`.
- Nested corners: inner radius = outer radius minus the padding between them (use the nearest smaller token, or none).
- Never `radius-pill` on a large container. Never a one-off value. The focus ring follows the element radius.

## Shadow and depth

| Token | Value | Use |
|---|---|---|
| none | `box-shadow: none` | Every surface at rest. Depth comes from tonal layers and borders. |
| `shadow-interaction` | `0 4px 16px 0 rgba(0, 0, 0, 0.12)` | Hover on controls. |
| `shadow-pressed` | `0 1px 4px 0 rgba(0, 0, 0, 0.08)` | Active / pressed state. |
| `shadow-large` | `0 12px 32px 0 rgba(0, 0, 0, 0.16)` | Overlays: dialogs, the image lightbox. |

- No shadow at rest on cards, panels or fields.
- Shadows are black at low opacity and the same in both themes; in dark mode depth mostly comes from `surface-component` against `surface-page` plus `border-light`.
- Never a custom or tinted `box-shadow`. A shadow is never the only cue.

### Layers

| Token | Value | Use |
|---|---|---|
| `z-sticky` | 10 | Bars that stick under the nav bar, such as a section nav. |
| `z-header` | 20 | The nav bar. |
| `z-dropdown` | 30 | Lists that open over the page, such as a menu. |

## Motion

| Token | Value | Use |
|---|---|---|
| `duration-fast` | 150ms | Hover, press and focus feedback on controls: color, shadow and small movements. |
| `duration-base` | 300ms | Things that open, enter or rise: menus, dialogs, accordions, tab panels, and cards on hover. |
| `duration-slow` | 600ms | Slow, one-time movements: an image growing inside its frame, a block entering on scroll, the shine across a button. |
| `duration-loop` | 1600ms | One cycle of an ambient loop, such as the live status dot pulse. |
| `easing-standard` | ease | Default curve for feedback: color, border and shadow. |
| `easing-out` | cubic-bezier(0.22, 1, 0.36, 1) | Things that open, enter or rise: they start at once and land softly, without a bounce. |
| `easing-loop` | ease-in-out | Looping animations, so they start and end smoothly. |
| `easing-linear` | linear | Reduced-motion fallback: color changes with no movement. |

- Hover, press, focus: `duration-fast` + `easing-standard`, animating color, background, shadow or a small transform.
- The components already move, with six movements: **press** (buttons, icon buttons and chips shrink a little), **rise** (Nav card and `cm-card--link` lift on hover), **grow** (the image of a linked Media card or Feature grows inside its frame; its title does not change), **mark** (checks, dots, tab underline and progress grow into place), **open** (menu, dialog, accordion, tab panel and phone menu fade in) and **enter** (optional). Do not add other hover effects to them.
- Things that open, enter or rise: `duration-base` + `easing-out`. They leave in `duration-fast`. An image that grows or a block that enters on scroll: `duration-slow` + `easing-out`.
- To bring a block in on scroll add `data-cm-reveal`; `data-cm-reveal="group"` brings in its children one after another. `initAll()` runs it, once per block, and everything shows without it. Add `data-cm-enter` to something you insert after an action, such as an alert. Use them on whole blocks, not on every paragraph.
- On hover only links and controls move. A container that is not a link stays still.
- Animate `translate`, `scale`, `opacity`, color and shadow; never `width`, `height` or `top` (the Accordion and the Progress bar are the only exceptions, and they are built in).
- Every animation has a `prefers-reduced-motion: reduce` version that removes movement but keeps feedback (for example a linear color fade).
- Nothing flashes more than three times a second. Loops can be stopped or are tiny and decorative.

## Breakpoints, grid and responsive layout

| Token | Value | Use |
|---|---|---|
| `breakpoint-tablet` | 768px | Starts tablet layouts. Page gutter grows from 16px to 32px. |
| `breakpoint-desktop` | 1024px | Starts desktop layouts, the 12-column grid and the 48px page gutter. |
| `breakpoint-wide` | 1280px | Wide screens. Equals content-wide, the maximum content width. |
| `columns-mobile` | 4 | Grid columns below 768px. |
| `columns-tablet` | 8 | Grid columns from 768px. |
| `columns-desktop` | 12 | Grid columns from 1024px. |

Write the phone layout first, then add rules with `min-width`:

```css
.grid { display: grid; gap: var(--space-4); grid-template-columns: repeat(4, 1fr); padding-inline: var(--gutter-mobile); }
@media (min-width: 768px)  { .grid { grid-template-columns: repeat(8, 1fr);  padding-inline: var(--gutter-tablet); } }
@media (min-width: 1024px) { .grid { grid-template-columns: repeat(12, 1fr); padding-inline: var(--gutter-desktop); } }
/* or use the built-in container: <main class="cm-page"> (16 / 32 / 48px gutters, content capped at 1280px) */
```

| Topic | Phone (below 768px) | Tablet and desktop |
|---|---|---|
| Page gutter | `gutter-mobile` (16px) | `gutter-tablet` (32px) from 768px, `gutter-desktop` (48px) from 1024px; content capped at `content-wide` (1280px). `.cm-page` applies all three |
| Grid | 4 columns | 8 columns from 768px, 12 from 1024px |
| Nav bar | Brand plus a hamburger icon; links stack full width when open; the icon turns into an X | Brand left, links in a row, tools (icon buttons) right |
| Dialog | Screen width minus 16px each side; action buttons stack full width, primary on top | 400px wide, centered; actions in a row, aligned right |
| Forms | One column, full width; submit button full width at the end | One column up to about 480px; two columns only for short related fields; submit hugs its content, left aligned |
| Cards, nav cards | One column, full width | Two or three across (`repeat(auto-fit, minmax(…, 1fr))`) |
| Tabs | Scroll sideways if they do not fit; keep three or four | All in a row |
| Tables | Scroll inside their own container, never the page | Full width |
| Section spacing | `space-12` between sections | `space-16` to `space-24` between major sections |
| Type | Display, headline and title shrink fluidly; body stays the same size | Full size |

- Use only these three breakpoints; no one-off widths like 900px. Change the layout where the content breaks, not for specific devices.
- No horizontal page scroll at 320px. Test at 320, 375, 768, 1024, 1280 and 1440px, and at 200% zoom.
- Hover is extra feedback only. Never hide navigation or actions behind hover; there is no hover on a phone.

## Page layout

- A sticky top bar (the Nav bar) at 72px on web and 56px on phones, on `surface-header` (translucent page color with a blur) and a `border-light` bottom border.
- Content inside `.cm-page`: centered, capped at `content-wide`, with the page gutter on the sides (16px phones, 32px tablets, 48px desktop).
- Sections separated by `space-12` to `space-24`; related blocks by `space-8`. Group a section on a `surface-tint` panel or a `surface-component` card with `border-light` and `radius-lg` or `radius-xl` instead of a shadow.
- A page has one `h1`, a short lead paragraph under it, then sections with `h2`. Reading text is capped at about 65 characters per line; containers, tables and demos use the full width.
- Every page ends with the same `.cm-footer`; a `.cm-banner` just above it can carry the last call to action.
- A "Skip to content" link is the first Tab stop.

## Iconography

- One family: **Tabler Icons**, outline style (v3, MIT). Inline the SVG so it takes `currentColor`. The full set is browsable in the docs; the system ships the ones it uses in `icons/`.
- Sizes: `icon-size-sm` 16px (inline with text, inside buttons, chips, fields), `icon-size-md` 20px (icon buttons, list rows, alerts), `icon-size-lg` 24px (navigation, nav cards, standalone).
- Stroke: `stroke-2` at 16px, `stroke-1.5` at 20 and 24px. One stroke per size, everywhere. Never fill an outline icon or add a second color.
- Color with an icon token through `currentColor`: `icon-primary-default`, `icon-secondary-default`, `icon-neutral`, `icon-disabled`, `icon-error`, `icon-success`, `icon-warning`, `icon-information`, and `icon-primary-invert` on a brown fill.
- An icon next to text is decorative: `aria-hidden="true"`. An icon-only button needs `aria-label` and a 44px target. Use icon-only only for universal actions (close, search, menu); otherwise add a word.
- On a colored surface (an alert, a banner) use the bare icon button (`cm-iconbtn--bare`): no fill or border, it takes the text color and tints itself on hover.
- Never emoji or another icon family for UI, never odd sizes like 18px, never a hard-coded color.

```html
<svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
     stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">…</svg>
```

## Patterns

### Forms

| The user needs to… | Use | Why |
|---|---|---|
| Type free text, a number, an email | Text field | The only control for open answers. |
| Pick one of five or more options | Select | Saves space. A native control; its open list looks like the Menu list where supported. |
| Pick one of two to four options | Radio group | All options visible at a glance. |
| Turn one thing on or off, or pick several | Checkbox | Independent choices. |
| Turn a setting on or off immediately | Switch | Takes effect without submitting. |
| Filter or narrow a list | Chip | Instant and reversible. Not a form answer. |
| Submit the form | Button | One primary action at the end. |

- Fields stacked with `space-6` between them; `space-2` between label, input and hint inside a field.
- A visible label above every field, connected with `for` and `id`. A placeholder is only an example, never the label.
- Validate when the person leaves a field or submits, not on every keystroke. Clear the error as soon as the value is fixed.
- A hint says what is expected; an error replaces it in the same place, with an icon, the problem and how to fix it. Never red alone, never just "Invalid". Use `aria-invalid="true"` and `aria-describedby`.
- Mark the few optional fields "(optional)" instead of marking required ones with an asterisk. On submit, move focus to the first invalid field.
- Radios and related checkboxes sit in a `<fieldset>` with a `<legend>`. Keep the user's input after an error.

### Navigation

| The user needs to… | Use |
|---|---|
| Move between the main sections of the site | Nav bar |
| Switch between views of the same content | Tabs |
| Open a larger destination with a title and a description | Nav card |
| Do a small action or open a tool (close, search, theme) | Icon button |
| Go somewhere from inside a sentence | Text link (olive, underlined) |
| Show where a page sits in a hierarchy | Breadcrumb |
| Reach more links or actions than fit in view | Menu (dropdown) |

- Always show where the person is: the current nav link sits on a tinted pill and has `aria-current="page"`; tabs show the selected tab.
- Five or fewer links in the main bar, short noun labels, sentence case.
- Links go somewhere, buttons do something, tabs change the view. Never swap them.
- Each `<nav>` has its own `aria-label`. Every link, tab and button is reachable by keyboard and 44px tall.

## Components

Every component reads only semantic tokens, so it works in both themes. Pick one by what it is for:

| Purpose | Components |
|---|---|
| Actions | Button, Icon button, Link, Menu |
| Form controls | Text field, Textarea, Select, Checkbox, Radio, Switch, Chip |
| Navigation | Nav bar, Section nav, Tabs, Breadcrumb, Nav card, Stepper |
| Content | Card, Media card, Stat, Description list, Steps, Accordion, Tag |
| Feedback | Alert, Dialog, Status panel, Badge, Progress |
| Page sections | Page header, Feature, Banner, Promo card, Footer |
| Charts | Bar list, Column chart, Stacked bar, Unit chart, Unit matrix, Chart frame, Chart rows, Chart marks |

Below they are ordered by atomic level: **atoms** work alone, **molecules** combine atoms into one unit, **organisms** form a section of a page.

| Component | Level | Classes |
|---|---|---|
| Button | Atom | `.cm-btn` `.cm-btn--primary` `.cm-btn--secondary` `.cm-btn--quiet` `.cm-btn--ghost` |
| Icon button | Atom | `.cm-iconbtn` |
| Link | Atom | `.cm-link` |
| Checkbox | Atom | `.cm-check` |
| Radio | Atom | `.cm-radio` |
| Switch | Atom | `.cm-switch` |
| Chip | Atom | `.cm-chip` `.cm-chip--choice` `.cm-chip--two-line` `.cm-chip__input` `.cm-chip__main` `.cm-chip__sub` `.cm-chip__icon` `.cm-chips` `.cm-chips--grid` `.cm-chips__legend` `.cm-chips__list` |
| Tag | Atom | `.cm-tag` `.cm-dot` |
| Badge | Atom | `.cm-badge` `.cm-badge--success` `.cm-badge--warning` `.cm-badge--error` `.cm-badge--info` |
| Progress | Atom | `.cm-progress` `.cm-progress__bar` |
| Text field | Molecule | `.cm-field` `.cm-field__label` `.cm-field__input` `.cm-field__hint` |
| Textarea | Molecule | `.cm-field` `textarea.cm-field__input` `.cm-field__meta` `.cm-field__count` |
| Select | Molecule | `.cm-select` `.cm-select__control` `.cm-select__chevron` |
| Menu | Molecule | `.cm-menu` `.cm-menu__trigger` `.cm-menu__chevron` `.cm-menu__list` `.cm-menu__item` `.cm-menu__icon` `.cm-menu__sep` `.cm-menu--end` `.cm-menu--block` `.cm-menu__item--danger` |
| Tabs | Molecule | `.cm-tabs` `.cm-tab` |
| Nav card | Molecule | `.cm-navcard` |
| Card | Molecule | `.cm-card` `.cm-card--tint` `.cm-card--link` `.cm-card__media` |
| Media card | Molecule | `.cm-media` `.cm-media--below` `.cm-media--zoom` `.cm-media__img` `.cm-media__caption` `.cm-media__meta` `.cm-media__title` `.cm-media__tag` |
| Alert | Molecule | `.cm-alert` `.cm-alert--error` `.cm-alert--success` `.cm-alert--warning` `.cm-alert--info` |
| Banner | Molecule | `.cm-banner` `.cm-banner--primary` `.cm-banner__copy` `.cm-banner__title` `.cm-banner__text` `.cm-banner__actions` |
| Stat | Molecule | `.cm-stats` `.cm-stat` `.cm-stat__value` `.cm-stat__label` `.cm-stat__note` `.cm-stat--boxed` `.cm-stat--highlight` `.cm-stat--sm` |
| Description list | Molecule | `.cm-dl` `.cm-dl__item` `.cm-dl--rows` `.cm-dl--columns` |
| Steps | Molecule | `.cm-steps` `.cm-steps--vertical` `.cm-steps__item` `.cm-steps__num` `.cm-steps__title` `.cm-steps__text` |
| Stepper | Molecule | `.cm-stepper` `.cm-stepper__summary` `.cm-stepper__list` `.cm-stepper__step` `.cm-stepper__step--done` `.cm-stepper__num` `.cm-stepper__name` |
| Status panel | Molecule | `.cm-status` `.cm-status__title` `.cm-status__value` `.cm-status__progress` `.cm-status__count` `.cm-status__actions` |
| Promo card | Molecule | `.cm-promo` `.cm-promo__top` `.cm-promo__mark` `.cm-promo__slot` `.cm-promo__text` `.cm-promo__value` |
| Accordion | Molecule | `.cm-accordion` `.cm-accordion__item` `.cm-accordion__summary` `.cm-accordion__panel` |
| Breadcrumb | Molecule | `.cm-breadcrumb` |
| Page header | Organism | `.cm-pagehead` `.cm-pagehead--start` `.cm-pagehead--compact` `.cm-pagehead__copy` `.cm-pagehead__eyebrow` `.cm-pagehead__title` `.cm-pagehead__accent` `.cm-pagehead__text` `.cm-pagehead__actions` `.cm-pagehead__media` |
| Nav bar | Organism | `.cm-nav` `.cm-nav__links` `.cm-nav__tools` `.cm-nav__toggle` |
| Section nav | Organism | `.cm-sectionnav` `.cm-sectionnav__inner` `.cm-sectionnav__label` `.cm-sectionnav__links` `.cm-sectionnav__menu` |
| Footer | Organism | `.cm-footer` `.cm-footer--columns` `.cm-footer__inner` `.cm-footer__brand` `.cm-footer__name` `.cm-footer__text` `.cm-footer__note` `.cm-footer__group` `.cm-footer__title` `.cm-footer__links` |
| Feature | Organism | `.cm-feature` `.cm-feature--end` `.cm-feature__gallery` `.cm-feature__img` `.cm-feature__copy` `.cm-feature__meta` `.cm-feature__title` `.cm-feature__text` `.cm-feature__tags` `.cm-feature__actions` |
| Dialog | Organism | `.cm-dialog` `.cm-dialog--modal` `.cm-dialog__title` `.cm-dialog__text` `.cm-dialog__actions` |
| Chart frame | Chart | `.cm-chart` `.cm-chart__note` `.cm-chart__table` |
| Bar list | Chart | `.cm-barlist` `.cm-barlist--compare` `.cm-barrow` `.cm-barrow__figures` `.cm-barrow__count` `.cm-barrow__pair` `.cm-barrow__line` `.cm-barrow__group` |
| Column chart | Chart | `.cm-columnchart` `.cm-columnchart__columns` `.cm-column` `.cm-column__plot` `.cm-column__fill` |
| Stacked bar | Chart | `.cm-stacked` `.cm-stackrow` `.cm-stackrow__head` `.cm-stackrow__total` `.cm-stackrow__bar` `.cm-seg` `.cm-seg__value` |
| Unit chart | Chart | `.cm-unitchart` `.cm-unitchart__group` `.cm-units` `.cm-units__grid` `.cm-units__caption` `.cm-unit` `.cm-unit--on` `.cm-unit--square` |
| Unit matrix | Chart | `.cm-unitmatrix` `.cm-unitmatrix__table` `.cm-unitmatrix__cell` `.cm-unitmatrix__cell--highlight` `.cm-units__grid` `.cm-unit` |
| Chart marks | Chart | `.cm-swatch` `.cm-swatch--square` `.cm-bar` `.cm-seg` `.cm-seg__value` `.cm-unit` `.cm-unit--on` `.cm-unit--square` `.cm-chart-value` `.cm-chart-label` |
| Chart rows | Chart | `.cm-legend` `.cm-barrow` `.cm-column` `.cm-stackrow` `.cm-units` `.cm-chart-header` `.cm-chart-header__title` `.cm-chart-header__note` |

### Atoms

#### Button

Starts an action or moves to the next step. Four variants, one size, and a clear order of importance.

- **Level:** Atom
- **Built from:** A label, an optional icon
- **Used in:** Forms, dialogs, banners, nav bar
- **CSS:** `.cm-btn` `.cm-btn--primary` `.cm-btn--secondary` `.cm-btn--quiet` `.cm-btn--ghost`

**Use a button to:**

- Submit a form or confirm a choice.
- Start something ("Book a walk").
- Move to a next step or open a dialog.

**Don't use it to:**

- Link inside a paragraph. Use a text link.
- Pick one of many options. Use tabs, chips or radios.
- Show status. Use a badge or tag.

**Anatomy**

1. Container · Fill from the variant, radius-md, min-height 44px.
2. Label · Sentence case, type-label (14px, semibold), truncates with an ellipsis.
3. Gap · space-2 (8px) between label and icon.
4. Icon (optional) · icon-size-sm (16px) at the end, slides 3px on hover.
5. Padding · space-6 (24px) left and right. Quiet and ghost have none, so they read as text.

**Variants**

- **Primary:** The main action of a view.
- **Secondary:** A supporting action beside a primary.
- **Quiet:** Low-key, still easy to find. Looks like a link with an arrow.
- **Ghost:** The least important action, like Cancel.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Height | 44px | `control-min-height` | min-height, never a fixed height |
| Padding | 24px | `space-6` | Left and right (primary, secondary) |
| Gap | 8px | `space-2` | Between label and icon |
| Radius | 8px | `radius-md` | Controls |
| Icon | 16px | `icon-size-sm` | Optional trailing icon |
| Focus ring | 2px + 2px offset | `focus-ring-width` | Color focus-primary |
| Hover shadow | — | `shadow-interaction` | Primary and secondary only |
| Motion | 150ms | `duration-fast` | Hover and press feedback. Shine sweep uses duration-slow |

**Tokens**

| Variant | State | Fill | Label |
|---|---|---|---|
| Primary | Default | `surface-primary-default` | `static-white` |
| Primary | Hover | `surface-primary-hover` | `static-white` |
| Primary | Pressed | `surface-primary-pressed` | `static-white` |
| Secondary | Default | `surface-secondary-default` | `static-white` |
| Secondary | Hover | `surface-secondary-hover` | `static-white` |
| Secondary | Pressed | `surface-secondary-pressed` | `static-white` |
| Quiet | Default | `(none)` | `text-secondary-default` |
| Quiet | Hover | `(none)` | `text-secondary-hover` |
| Quiet | Pressed | `(none)` | `text-secondary-pressed` |
| Ghost | Default | `(none)` | `text-base-neutral` |
| Ghost | Hover | `(none)` | `text-base-default` |
| All | Disabled | `surface-disabled` | `text-base-on-disabled` |
| All | Focus ring | `—` | `focus-primary` |

**Accessibility**

- Right element: <button> for actions, <a href> for navigation. Both take the same classes.
- Keyboard: reachable with Tab, activated with Enter and Space. The focus ring (2px, offset 2px) shows on every variant.
- Target size: at least 44px tall, even for quiet and ghost buttons that have no visible box.
- Contrast: white labels pass 4.5:1 on the primary and secondary fills in both themes (table above).
- Disabled: prefer to keep the button enabled and explain why on submit. If you disable, use disabled on a button or aria-disabled="true" on a link. Disabled text is exempt from contrast, so never put essential information only in a disabled button.
- Reduced motion: the lift, scale and shine are removed; only a color change remains.

**Rules**

- One primary button per view. *(One clear next step.)*
- Don't change size, radius or colors by hand. Use a variant. *(All buttons stay recognizable and keep their contrast.)*
- Don't put two primary buttons side by side. *(Equal weight makes people hesitate.)*
- Don't use color alone for meaning: a destructive action says "Delete" in its label. *(Color-blind users and screen readers.)*
- Keep min-height, not a fixed height. *(The button grows with text zoom.)*

**HTML**

```html
<button class="cm-btn cm-btn--primary" type="button">
  <span class="cm-btn__label">Book a walk</span>
  <svg class="cm-btn__arrow" aria-hidden="true">…</svg>
</button>
```

#### Icon button

A square button that shows only an icon. For universal actions: close, search, switch theme.

- **Level:** Atom
- **Built from:** An icon (Tabler, 20px) in a 44px square
- **Used in:** Nav bar tools, dialogs, toolbars
- **CSS:** `.cm-iconbtn`

**Use icon button to:**

- Close a dialog, panel or banner.
- Open search or switch the theme.
- Repeat a well-known action in a tight space (copy, menu).

**Don't use it to:**

- Anything where the icon alone could be misread. Use a Button with a label.
- Go to another page. Use a link or a nav card.
- Show status. Use a badge or a tag.

Variant `cm-iconbtn--bare` for colored surfaces: transparent, takes the text color, tints itself with that color on hover and press.

**Anatomy**

1. Container · 44 × 44px, radius-md, hairline border, page fill. Hover shows the tint fill.
2. Icon · 20px (icon-size-md), 2px stroke, takes the text color through currentColor.
3. Accessible name · Set with aria-label. It is never shown, but it is what a screen reader says.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Size | 44px square | `control-min-height` | Width and height. The target is always 44px. |
| Icon | 20px | `icon-size-md` | Centered. 2px stroke. |
| Radius | 8px | `radius-md` | Same as Button and fields. |
| Border | 1px | `border-width` | border-light at rest, border-strong on hover. |
| Gap between buttons | 8px | `space-2` | Minimum space between two icon buttons. |
| Focus ring | 2px + 2px offset | `focus-ring-width` | Color focus-primary. |
| Motion | 150ms | `duration-fast` | Fill and border. It shrinks a little while pressed. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Container | Default fill | `surface-page` |
| Container | Default border | `border-light` |
| Icon | Default | `text-base-default` |
| Container | Hover fill | `surface-tint` |
| Container | Hover border | `border-strong` |
| Container | Pressed fill | `surface-wash` |
| Container | Disabled fill | `surface-disabled` |
| Icon | Disabled | `text-base-on-disabled` |
| Focus ring | Focus | `focus-primary` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Hover | A subtle tint fill and a stronger border. A tooltip (title) can add the name, but never replaces aria-label. | No hover. The pressed fill is the feedback. |
| Target | 44px square. Leave at least space-2 (8px) between neighbours. | 44px square. Leave space-2 or more so thumbs do not hit the wrong one. |
| Placement | Grouped at the end of a bar or at a corner of a panel (close at top right). | Same, within reach of the thumb. Never in the middle of a block of text. |

**Accessibility**

- It needs a name. Set aria-label ("Close", "Search"). An icon alone is invisible to screen readers.
- It is a button. Use <button type="button">, which gives Enter and Space for free.
- Toggles (like a theme switch) add aria-pressed so the state is announced.
- Target size: 44px, even though the icon is 20px.
- Focus: the same 2px ring as every control.
- The icon is decorative: mark the svg aria-hidden="true".

**Rules**

- On a colored surface (an alert, a banner), use the bare style: cm-iconbtn--bare. *(A bordered button on a tinted fill looks heavy. The bare one takes the text color and tints itself on hover.)*
- Always set an aria-label. *(Without it the control has no name.)*
- Use only universal icons: close, search, menu, theme, copy. Otherwise use a Button with a label. *(Most icons are ambiguous.)*
- Stay at 44px. Don't shrink to fit a toolbar. *(Small targets are hard to hit.)*
- One icon per button. Don't add a label inside. *(That is a Button with an icon.)*
- Don't mix icon sets or stroke weights. *(They look uneven. See Iconography.)*

**HTML**

```html
<button class="cm-iconbtn " type="button" aria-label="Close">
  <span style="width:var(--icon-size-md);height:var(--icon-size-md);display:block">
    <svg aria-hidden="true">…</svg>
  </span>
</button>
```

#### Link

Takes the reader to another page or place, from inside a sentence or a list.

- **Level:** Atom
- **Built from:** Anchor text, with an optional external-link icon
- **Used in:** Paragraphs, lists, footers, cards
- **CSS:** `.cm-link`

**Use link to:**

- Go to another page, or to a place on this page.
- Point to a source, a document or related reading.
- Any navigation inside running text.

**Don't use it to:**

- Run an action such as save or send. Use a Button.
- Main site navigation. Use the Nav bar.
- A large, described destination. Use a Nav card.

**Anatomy**

1. Text · Describes the destination in a few words. Never "click here".
2. Underline · 1px, offset 3px below the text. Always present.
3. Icon (optional) · 16px arrow after the text for links that leave the site.

**Variants**

- **Default:** Olive text, underlined. The underline means it is never color alone.
- **External:** Adds an arrow icon for links that leave the site.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Text | Body size | `inherits` | A link takes the size of the text around it. |
| Underline | 1px, offset 3px | `border-width` | Always underlined. |
| Icon | 16px | `icon-size-sm` | Optional, after the text, with a space-1 gap. |
| Focus ring | 2px + 2px offset | `focus-ring-width` | Color focus-primary. |
| Motion | 150ms | `duration-fast` | Color change. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Link | Default | `text-secondary-default` |
| Link | Hover | `text-secondary-hover` |
| Link | Pressed | `text-secondary-pressed` |
| Link | Disabled | `text-base-on-disabled` |
| Focus ring | Focus | `focus-primary` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Hover | Darkens. The underline stays. | No hover. The pressed color is the feedback. |
| Target size | Inside a sentence the text itself is the target, which is allowed. | Links in a list or on their own line get 44px of height (padding), so they are easy to tap. |
| External links | Same tab by default. If it opens a new tab, say so and add rel="noopener". | Same. |
| Visited | Not styled. Keeps the page calm. | Same. |

**Accessibility**

- Describe the destination: "Read the walking guide", never "click here" or "more". Screen reader users often list all links out of context.
- Not color alone: the underline marks a link, so it works for color-blind readers and in greyscale.
- It is an anchor (<a href>), which gives Enter, middle click and "open in new tab" for free.
- Disabled links: use aria-disabled="true", and consider whether the link should be removed instead.
- New tab: warn people in the link text ("opens in a new tab").
- Focus: the standard 2px ring.

**Rules**

- Underline every link in text. *(Color alone is not enough.)*
- Describe where it goes, in two to six words. *(Scannable and meaningful out of context.)*
- Don't use a link to run an action, or a button to navigate. *(Different keyboard and browser behavior.)*
- Don't style plain text to look like a link. *(People will click it.)*
- Keep link text short, not a whole sentence. *(Long links are hard to scan and tap.)*

**HTML**

```html
<p style="margin:0">
  Want the details?
  <a class="cm-link " href="#">Read the case study</a>
  before booking.
</p>
```

#### Checkbox

Turns one choice on or off, or lets people pick any number from a list.

- **Level:** Atom
- **Built from:** A native checkbox, a drawn box and a label
- **Used in:** Forms, filters, settings, terms
- **CSS:** `.cm-check`

**Use checkbox to:**

- Pick any number of options from a list.
- Turn one option on, then confirm with a Submit button.
- Agree to terms.

**Don't use it to:**

- Pick exactly one option. Use radios.
- Apply a setting instantly. A switch is better (not in the system yet).
- Run an action. Use a Button.

**Anatomy**

1. Row · The whole row is clickable and at least 44px tall.
2. Box · 24px (hit-target-floor), radius-sm, 2px border. Selected: brand fill with a white check.
3. Label · 16px, always visible, to the right. Clicking it toggles the box.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Row height | 44px | `control-min-height` | The clickable row. |
| Box | 24px square | `hit-target-floor` | Radius sm. 2px border (stroke-2). |
| Gap | 12px | `space-3` | Between box and label. |
| Mark | 16px | `icon-size-sm` | The check, 3px stroke. Indeterminate shows a dash. |
| Label | 16px | `1rem` | Regular weight, sentence case. |
| Focus ring | 2px + 2px offset | `focus-ring-width` | Drawn around the box. |
| Motion | 300ms | `duration-base` | The check grows into place. Fill and border change in duration-fast. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Box | Border | `border-strong` |
| Box | Hover border | `border-primary-hover` |
| Box | Fill | `surface-component` |
| Box | Selected fill and border | `surface-primary-default` |
| Mark | Check | `static-white` |
| Box | Error border | `border-error-default` |
| Box | Disabled fill | `surface-disabled` |
| Label | Text | `text-base-default` |
| Label | Disabled | `text-base-on-disabled` |
| Focus ring | Focus | `focus-primary` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Group layout | Stack vertically, one per row. Two short options may sit side by side. | Always stacked, full width rows. |
| Labels | Short, but may wrap to two lines. | May wrap. Keep them clear when wrapped. |
| Select all | Use an indeterminate parent box when some children are selected. | Same. |
| Hit area | Row is 44px, label included. | Same. A tap anywhere on the row toggles. |

**Accessibility**

- It is a real checkbox with custom drawing, so keyboard, autofill and screen readers work. Space toggles it.
- Every box has a visible label, connected by wrapping the input in the label.
- Groups have a name: wrap related boxes in a <fieldset> with a <legend>.
- Indeterminate is set with JavaScript (input.indeterminate = true), not an attribute.
- Errors: link the message with aria-describedby and show it with an icon and text, not red alone.
- Target size: the row is 44px even though the box is 24px.

**Rules**

- Use it for independent choices. For one-of-many use radios. *(The shape sets the expectation.)*
- Phrase the label as the thing being turned on ("Send me a reminder"). *(Checked means yes. Avoid negatives.)*
- Don't pre-check consent boxes. *(Consent must be an active choice.)*
- Don't restyle the box or shrink the row. *(The 3:1 outline and 44px row are accessibility guarantees.)*
- Keep labels sentence case with no trailing punctuation. *(Consistent with buttons and fields.)*

**HTML**

```html
<label class="cm-check ">
  <input class="cm-check__input" type="checkbox" checked>
  <span class="cm-check__box">
    <svg class="cm-check__mark" aria-hidden="true">…</svg>
    <span class="cm-check__dash"></span>
  </span>
  <span class="cm-check__label">Send me a reminder</span>
</label>
```

#### Radio

Picks exactly one option from a short list. Every option stays visible.

- **Level:** Atom
- **Built from:** A native radio input, a drawn circle and a label
- **Used in:** Forms, settings, option groups
- **CSS:** `.cm-radio`

**Use radio to:**

- Choose one option from two to four.
- Compare options at a glance.
- Make a required choice (one is always selected).

**Don't use it to:**

- Pick several options. Use checkboxes.
- Choose from five or more options. Use a select.
- Run an action. Use a Button.

**Anatomy**

1. Row · The whole row is clickable and at least 44px tall.
2. Circle · 24px, 2px border. Selected: brand fill with a white dot.
3. Label · 16px, to the right. Clicking it selects the option.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Row height | 44px | `control-min-height` | The clickable row. |
| Circle | 24px diameter | `hit-target-floor` | 2px border (stroke-2), radius-pill. |
| Dot | 10px | `0.625rem` | White, centered. |
| Gap | 12px | `space-3` | Between circle and label. |
| Label | 16px | `1rem` | Regular weight, sentence case. |
| Focus ring | 2px + 2px offset | `focus-ring-width` | Around the circle. |
| Motion | 300ms | `duration-base` | The dot grows into place. Fill and border change in duration-fast. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Circle | Border | `border-strong` |
| Circle | Hover border | `border-primary-hover` |
| Circle | Fill | `surface-component` |
| Circle | Selected fill and border | `surface-primary-default` |
| Dot | Selected | `static-white` |
| Circle | Disabled fill | `surface-disabled` |
| Label | Text | `text-base-default` |
| Label | Disabled | `text-base-on-disabled` |
| Focus ring | Focus | `focus-primary` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Group layout | Stack vertically. Two or three short options may sit in a row. | Always stacked, full width rows. |
| Default choice | Pre-select the safest or most common option so the group is never empty. | Same. |
| Keyboard | Arrow keys move and select within the group; Tab leaves it. | External keyboard works the same. Touch: tap the row. |

**Accessibility**

- It is a real radio input. Arrow keys move between options, as users expect.
- Always a group: use a <fieldset> and <legend> so the question is announced with each option.
- Same name on every radio in a group. Only one can be selected.
- Visible labels, connected by wrapping the input in the label.
- Target size: the row is 44px even though the circle is 24px.
- Disabled: text is exempt from contrast, so don't put essential information only in a disabled option.

**Rules**

- Use two to four options. Five or more: use a select. *(Long lists of radios are hard to scan.)*
- Pre-select one option unless "no answer" is valid. *(A required group should never start empty.)*
- Keep labels short and parallel ("30 minutes", "45 minutes"). *(Easy to compare.)*
- Don't use a radio for a single yes/no. Use a checkbox. *(One radio can't be turned off again.)*
- Don't restyle the circle or shrink the row. *(The 3:1 outline and 44px row are accessibility guarantees.)*

**HTML**

```html
<fieldset class="cm-fieldset" style="border:0;margin:0;padding:0">
  <legend class="cm-field__label">Walk length</legend>
  <div style="display:grid;gap:var(--space-1)">
    <label class="cm-radio ">
      <input class="cm-radio__input" type="radio" name="pgr">
      <span class="cm-radio__box">
        <span class="cm-radio__dot"></span>
      </span>
      <span class="cm-radio__label">30 minutes</span>
    </label>
    <label class="cm-radio ">
      <input class="cm-radio__input" type="radio" name="pgr" checked>
      <span class="cm-radio__box">
        <span class="cm-radio__dot"></span>
      </span>
      <span class="cm-radio__label">45 minutes</span>
    </label>
    <label class="cm-radio ">
      <input class="cm-radio__input" type="radio" name="pgr">
      <span class="cm-radio__box">
        <span class="cm-radio__dot"></span>
      </span>
      <span class="cm-radio__label">60 minutes</span>
    </label>
  </div>
</fieldset>
```

#### Switch

Turns one setting on or off, and the change takes effect straight away.

- **Level:** Atom
- **Built from:** A native checkbox with role="switch", a track, a thumb and a label
- **Used in:** Settings, preferences
- **CSS:** `.cm-switch`

**Use switch to:**

- Turn a setting on or off with immediate effect (notifications, dark mode).
- A preference with two clear states.
- Settings screens.

**Don't use it to:**

- A choice that is submitted later with a button. Use a Checkbox.
- Pick one of several options. Use Radio.
- Agree to terms. Use a Checkbox.

**Anatomy**

1. Row · The whole row is clickable and at least 44px tall.
2. Track · 44 × 24px pill. On: brand fill. Off: outlined.
3. Thumb · 16px circle that slides. White on, grey off.
4. Label · Names the setting, not the action.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Row height | 44px | `control-min-height` | The clickable row. |
| Track | 24px tall · 44px wide | `hit-target-floor` | 2px border (stroke-2), radius-pill. |
| Thumb | 16px circle | `space-4` | Slides by space-5 (20px). |
| Gap | 12px | `space-3` | Between track and label. |
| Focus ring | 2px + 2px offset | `focus-ring-width` | Around the track. |
| Motion | 150ms | `duration-fast` | Fill and slide. Removed for reduced motion. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Track | Off border | `border-strong` |
| Track | Hover border | `border-primary-hover` |
| Track | On fill and border | `surface-primary-default` |
| Thumb | Off | `border-strong` |
| Thumb | On | `static-white` |
| Track | Disabled | `surface-disabled` |
| Label | Text | `text-base-default` |
| Focus ring | Focus | `focus-primary` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Effect | Immediate. No Save button for this setting. | Immediate. Confirm with a short message if it is important. |
| Label | Short, names the setting ("Email notifications"). | Same. |
| Layout | Switch on the left, label on the right, stacked in a list. | Same. In a settings list the switch may sit at the right edge. |
| Hit area | The whole 44px row. | The whole row. |

**Accessibility**

- It is a native checkbox with role="switch". Screen readers say "on" and "off", and Space toggles it.
- The state is not color alone: the thumb moves from left to right and the track fills.
- A visible label, connected by wrapping the input in the label.
- Group related switches with a <fieldset> and <legend>.
- Target size: the row is 44px, though the track is 24px.
- Motion: the slide is removed when reduced motion is on.

**Rules**

- Use only when the change applies immediately. *(Otherwise a checkbox plus a Save button is clearer.)*
- Label the setting, not the action ("Email notifications", not "Turn on"). *(The state shows whether it is on.)*
- Never use for consent or agreements. *(Consent must be an active choice with a checkbox.)*
- Don't restyle the track or shrink the row. *(The 44px row and the 3:1 outline are guarantees.)*
- Don't use a switch for a single action. Use a Button. *(A switch holds a state.)*

**HTML**

```html
<label class="cm-switch ">
  <input class="cm-switch__input" type="checkbox" role="switch" checked>
  <span class="cm-switch__track">
    <span class="cm-switch__thumb"></span>
  </span>
  <span class="cm-switch__label">Email notifications</span>
</label>
```

#### Chip

A pill to filter a list, or to choose from a short set of options such as a date, a time or a plan.

- **Level:** Atom
- **Built from:** Filter: a button. Choice: a native radio or checkbox inside a label
- **Used in:** Filters, date and time pickers, plan pickers
- **CSS:** `.cm-chip` `.cm-chip--choice` `.cm-chip--two-line` `.cm-chip__input` `.cm-chip__main` `.cm-chip__sub` `.cm-chip__icon` `.cm-chips` `.cm-chips--grid` `.cm-chips__legend` `.cm-chips__list`

**Use chip to:**

- Narrow a list or gallery (by type, by year).
- Switch a filter on and off instantly.
- Choose one option, or several, from a short set of short answers.

**Don't use it to:**

- Submit or confirm. Use a Button.
- Go to another page. Use a link or a nav card.
- Choose between long answers. Use radios or checkboxes.
- Choose from more than about twelve options. Use a Select.

**Anatomy**

1. Container · 44px tall, pill radius, 1px outline. Selected adds the warm tint and brand outline.
2. Label · 14px, semibold, sentence case.
3. Icon (optional) · 16px, after the label.

**Variants**

- **Filter:** A plain toggle. Pressed is filled with the warm tint and a brand outline.
- **With icon:** An icon after the label, for example a close mark on an active filter.
- **Choose one:** Native radios. The arrow keys move the choice.
- **Choose several:** Native checkboxes.
- **Two lines, in a grid:** A main and a secondary text, in equal columns.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Height | 44px | `control-min-height` | min-height, like every control. |
| Padding | 16px | `space-4` | Left and right. |
| Radius | 9999px | `radius-pill` | Fully round. |
| Border | 1px | `border-width` | border-strong at rest, brand when selected. |
| Gap | 8px | `space-2` | Between label and icon. Between chips: space-2. |
| Text | 14px semibold | `0.875rem · 600` | Same as Button labels. |
| Focus ring | 2px + 2px offset | `focus-ring-width` | Color focus-primary. |
| Motion | 150ms | `duration-fast` | Fill and border. It shrinks a little while pressed. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Container | Border | `border-strong` |
| Container | Fill | `surface-component` |
| Container | Hover border | `border-primary-hover` |
| Container | Selected fill | `surface-tint` |
| Container | Selected border | `border-primary-default` |
| Label | Default | `text-base-default` |
| Label | Selected | `text-primary-default` |
| Container | Disabled fill | `surface-disabled` |
| Label | Disabled | `text-base-on-disabled` |
| Second line | Text | `text-base-neutral` |
| Focus ring | Focus | `focus-primary` |

**Behavior**

| Topic | How it works |
|---|---|
| Filter chip | The project toggles aria-pressed, or add data-cm-toggle and call initChips() or initAll(). |
| Choice chip | No JavaScript. The browser handles it. |
| Events | The native ones: click on a filter, change on a choice. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Layout | Chips wrap onto the next line. Gap space-2. | Wrap too, or scroll in one row when there are many. Never shrink below 44px height. |
| Filter | One tap toggles. Several can be on. | Same. |
| Choice | Radios keep one selected; checkboxes allow several. | Same. |
| Grid | As many equal columns as fit, each at least 5rem wide. | Same: three on a small phone. |
| Feedback | The list updates immediately, and the chip shows pressed. | Same, with the pressed tint as the tap feedback. |

**Accessibility**

- Choice chips are a form group: a <fieldset> with a <legend>, and an <input> inside each <label>. With radios, Tab enters the group and the arrows move the choice; with checkboxes, Tab goes through them and Space marks them.
- A filter chip is a toggle button: use <button type="button" aria-pressed="true|false">. Screen readers announce "pressed".
- Selection is not color alone: pressed adds a tint and a brand outline, a chosen option also doubles its outline, and the state is announced.
- Announce the result: when the list changes, say how many items remain, for example in a polite live region.
- Target size: 44px tall.
- Focus: the standard 2px ring.

**Rules**

- Use a button to filter and a radio or a checkbox to answer. *(Each one is announced, and sent, as what it is.)*
- Preselect an option only when most people would choose it. *(A default is easy to miss.)*
- Short labels, one or two words. *(They sit in a row and must stay scannable.)*
- Show the active filters clearly, and offer a way to clear them all. *(People must be able to undo.)*
- Don't use as a button that runs an action. *(It reads as a filter.)*
- Don't restyle the pill. *(The 44px target and the contrast are guarantees.)*

**HTML**

```html
<!-- filter: a toggle button. initChips() or initAll() switches aria-pressed -->
<button class="cm-chip" type="button" aria-pressed="false" data-cm-toggle>Web</button>
<button class="cm-chip" type="button" aria-pressed="true" data-cm-toggle>Branding</button>

<!-- choose one: no JavaScript -->
<fieldset class="cm-chips">
  <legend class="cm-chips__legend">Time of day</legend>
  <div class="cm-chips__list">
    <label class="cm-chip cm-chip--choice"><input class="cm-chip__input" type="radio" name="time" value="morning" checked><span class="cm-chip__main">Morning</span></label>
    <label class="cm-chip cm-chip--choice"><input class="cm-chip__input" type="radio" name="time" value="afternoon"><span class="cm-chip__main">Afternoon</span></label>
  </div>
</fieldset>

<!-- two lines, in a grid. Use type="checkbox" to choose several -->
<fieldset class="cm-chips cm-chips--grid">
  <legend class="cm-chips__legend">Day</legend>
  <div class="cm-chips__list">
    <label class="cm-chip cm-chip--choice cm-chip--two-line"><input class="cm-chip__input" type="radio" name="day" value="12"><span class="cm-chip__main">12</span><span class="cm-chip__sub">Mon</span></label>
    <label class="cm-chip cm-chip--choice cm-chip--two-line"><input class="cm-chip__input" type="radio" name="day" value="13"><span class="cm-chip__main">13</span><span class="cm-chip__sub">Tue</span></label>
  </div>
</fieldset>
```

#### Tag

A small label that names a category or an attribute. It is information, not a control.

- **Level:** Atom
- **Built from:** A pill with a short label and an optional dot
- **Used in:** Projects, articles, skills, metadata
- **CSS:** `.cm-tag` `.cm-dot`

**Use tag to:**

- Name the category or type of something (Branding, Web).
- List skills or technologies on a project.
- Show a short attribute next to a title.

**Don't use it to:**

- Show a status (live, closed, error). Use a Badge.
- Filter a list. Use a Chip.
- Go somewhere. Use a Link.

**Anatomy**

1. Container · Pill (radius-pill), hairline border, page fill.
2. Dot (optional) · 8px dot in the secondary color.
3. Label · 14px semibold, sentence case, neutral color.

**Variants**

- **Default:** Outlined pill, neutral text.
- **With dot:** A small dot before the label, for a quiet emphasis.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Padding | 8px · 12px | `space-2 · space-3` | Top and bottom · left and right. |
| Radius | 9999px | `radius-pill` | Fully round. |
| Border | 1px | `border-width` | border-light. |
| Text | 14px semibold | `0.875rem · 600` | Same as labels. |
| Gap | 8px | `space-2` | Between dot and label. Between tags: space-2. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Container | Fill | `surface-page` |
| Container | Border | `border-light` |
| Label | Text | `text-base-neutral` |
| Dot | Fill | `surface-secondary-default` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Groups | Sit in a row and wrap. Gap space-2. | Same. Wrap onto several lines. |
| Length | One to three words. Longer labels belong in text. | Same. |
| Interaction | None. | None. It is not a tap target. |

**Accessibility**

- It is plain text in a span. Screen readers just read it.
- Groups are lists: wrap several tags in a <ul> so the count is announced.
- Color never carries meaning: the dot is decoration, the label says it all.
- Contrast: neutral text on the page reaches 4.5:1 in both themes.
- Not a control: if it can be clicked, use a Chip or a Link, which have focus and keyboard support.

**Rules**

- Use for categories and attributes only. *(Status and filters have their own components.)*
- Short labels, sentence case. *(They sit in a row and must stay scannable.)*
- Don't make a tag clickable. *(It would look like a label but act like a button.)*
- Don't use color to mean different kinds of tag. *(Color alone is not accessible, and the palette stays calm.)*
- Five or fewer tags in a group. *(More becomes noise.)*

**HTML**

```html
<span class="cm-tag">
  <span class="cm-dot" style="background:var(--surface-secondary-default)"></span>
  Open source
</span>
```

#### Badge

A small label that shows the status of something: live, new, closed, failed.

- **Level:** Atom
- **Built from:** A pill with a dot and a status word
- **Used in:** Lists, cards, headers, tables
- **CSS:** `.cm-badge` `.cm-badge--success` `.cm-badge--warning` `.cm-badge--error` `.cm-badge--info`

**Use badge to:**

- Show the state of an item (Published, Failed, Draft).
- Mark something as new or live.
- Add status next to a title in a list or card.

**Don't use it to:**

- Name a category. Use a Tag.
- Show a message that needs a sentence. Use an Alert.
- Make it clickable. Use a Chip or a Button.

**Anatomy**

1. Container · Pill, tinted with the status color, with a matching border.
2. Dot · 8px, in the status icon color. Decorative.
3. Label · 14px semibold, always the main carrier of meaning.

**Variants**

- **Status:** Success, warning, error and info use the same status colors as Alert.
- **Dot status:** Live, soon and closed: a quieter pill whose text color carries the status.
- **Neutral:** No status color, for a plain count or note.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Padding | 4px · 12px | `space-1 · space-3` | Top and bottom · left and right. |
| Radius | 9999px | `radius-pill` | Fully round. |
| Border | 1px | `border-width` | Status border color. |
| Dot | 8px | `8px` | Gap to label: space-2. |
| Text | 14px semibold | `0.875rem · 600` | Text color is the normal text color on status badges. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Success | Fill · border | `surface-success-invert` |
| Success | Border | `border-success` |
| Warning | Fill | `surface-warning-invert` |
| Warning | Border | `border-warning` |
| Error | Fill | `surface-error-invert` |
| Error | Border | `border-error-default` |
| Info | Fill | `surface-information-invert` |
| Info | Border | `border-information` |
| All status | Text | `text-base-default` |
| Dot status | Live text | `text-secondary-default` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Placement | Right after the title or at the end of a row. Never alone without context. | Same. Wraps under the title if needed. |
| Length | One or two words. | Same. |
| Updates | When status changes in place, the new badge is announced politely. | Same. |

**Accessibility**

- The word carries the meaning, never the color or the dot. The dot is marked aria-hidden.
- Contrast: every label reaches 4.5:1 on its tinted fill in both themes, because it uses the normal text color rather than the status color.
- Live updates: if a badge changes without a reload, put it in a role="status" region so the change is announced.
- Not interactive: no focus stop. Use a Chip or Button if it must be clicked.

**Rules**

- One word where possible: Published, Failed, Live. *(Scannable at a glance.)*
- Use the status colors only for status. *(They keep their meaning across the system.)*
- Always include the word. *(Color alone fails for color-blind users.)*
- Don't use a badge as a button. *(It looks like a label.)*
- Don't put several badges on one item. *(Too many statuses hide the real one.)*

**HTML**

```html
<span class="cm-badge cm-badge--live">
  <span class="cm-dot" aria-hidden="true"></span>
  Live
</span>
```

#### Progress

A bar that shows how far along something is: a goal, a quota, an upload.

- **Level:** Atom
- **Built from:** A track and a filled bar, with a text value beside it
- **Used in:** Participation counts, uploads, multi-step flows
- **CSS:** `.cm-progress` `.cm-progress__bar`

**Use progress to:**

- Show how much of a known total is done or used.
- A goal or quota ("12 of 20 spots").
- A task with a known length.

**Don't use it to:**

- Show an unknown wait. A spinner is the right tool (not in the system yet).
- Show status. Use a Badge.
- Step through a form. Use a step indicator (not in the system yet).

**Anatomy**

1. Text value · States the amount in words: "12 of 20 spots filled". This is the exact answer.
2. Track · 8px tall pill in the warm wash color.
3. Bar · Fills from the left in the secondary color.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Height | 8px | `8px` | Slim, since the text carries the detail. |
| Radius | 9999px | `radius-pill` | Track and bar. |
| Width | 100% | `fills its container` | Set the width of the container, not the bar. |
| Text | 14px | `0.875rem` | Semibold value above or beside the bar. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Track | Fill | `surface-wash` |
| Bar | Fill | `icon-secondary-default` |
| Value text | Text | `text-base-default` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Width | Fills the width of its container. | Full width. |
| Value text | Above or beside the bar. | Above the bar. |
| Updates | Change the width and the bar moves to it, over duration-slow. No movement with reduced motion. | Same. |

**Accessibility**

- Use role="progressbar" with aria-valuenow, aria-valuemin, aria-valuemax and an aria-label naming what is measured.
- Always state the value in text ("12 of 20"). The bar alone is not enough for low vision users.
- Not color alone: the bar length carries the information.
- Announce meaningful changes politely, not every percent.
- Contrast: the bar is 3:1 or more against its track in both themes.

**Rules**

- Always show the value as text. *(Exact, and works without sight of the bar.)*
- Only for a known total. *(A bar that does not reflect real progress misleads.)*
- Don't use color changes to mean "good" or "bad". *(Status has its own component.)*
- Don't shrink it below 8px. *(Too thin to see.)*
- Keep the label and value close to the bar. *(They belong together.)*

**HTML**

```html
<div style="display:grid;gap:var(--space-2)">
  <p class="mb0 sm">
    <b>12 of 20 spots filled</b>
  </p>
  <div class="cm-progress" role="progressbar" aria-label="Spots filled" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100">
    <div class="cm-progress__bar" style="width:60%"></div>
  </div>
</div>
```

### Molecules

#### Text field

Lets people type an answer: a name, an email, a message. A label, an input and a hint or error, as one unit.

- **Level:** Molecule
- **Built from:** Label + Input + Hint (or error with an icon)
- **Used in:** Forms, search, contact and booking flows
- **CSS:** `.cm-field` `.cm-field__label` `.cm-field__input` `.cm-field__hint`

**Use text field to:**

- Collect free text, a number, an email or a password.
- Search within a page.
- Any answer that cannot be a short list.

**Don't use it to:**

- Pick from a short list. Use radios or a select.
- Choose several options. Use checkboxes.
- Write long text. A multi-line textarea is not in the system yet.

Disabled fields keep their value readable: `surface-disabled` fill with `text-base-on-disabled` text.

**Anatomy**

1. Label · Always visible, above the field. Sentence case, label type (14px, semibold).
2. Input · 44px minimum height, border-strong outline (3:1), radius-md, 16px text. The placeholder is only an example.
3. Hint or error · Below the field, 14px. The error replaces the hint, with an icon and a fix. Gap between parts: space-2.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Height | 44px | `control-min-height` | The input. min-height, never a fixed height. |
| Padding | 16px | `space-4` | Left and right inside the input. |
| Border | 1px | `border-width + border-strong` | Outline. Error raises it to stroke-2 (2px). |
| Radius | 8px | `radius-md` | Same as Button and Select. |
| Gap | 8px | `space-2` | Between label, input and hint. |
| Text | 16px · 14px | `1rem · 0.875rem` | Input text · label and hint. |
| Focus ring | 2px + 2px offset | `focus-ring-width` | Color focus-primary. |
| Spacing between fields | 24px | `space-6` | In a form. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Input | Outline | `border-strong` |
| Input | Hover outline | `border-primary-hover` |
| Input | Fill | `surface-component` |
| Input | Text | `text-base-default` |
| Placeholder | Text | `text-components-placeholder` |
| Hint | Text | `text-components-hint` |
| Input | Error outline | `border-error-default` |
| Error message | Text | `text-state-error` |
| Input | Disabled fill | `surface-disabled` |
| Input | Disabled text | `text-base-on-disabled` |
| Focus ring | Focus | `focus-primary` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Field width | Match the answer: a postcode is short, an email wider. Max about 480px in a single column. | Full width, one column. |
| Text size | 16px in the input. | Keep 16px or larger: below it, iOS Safari zooms the page when the field is focused. |
| Keyboard | Use the right type (email, tel, number, search). | Add inputmode and autocomplete so the phone shows the right keyboard and can autofill. |
| When to validate | On blur or submit, not on every keystroke. Clear the error once it is fixed. | Same. |
| Error on submit | Move focus to the first invalid field and name the problem next to it. | Same. Scroll the field into view above the keyboard. |
| Required | Say "(optional)" on the few optional fields instead of marking required ones. | Same. |

**Accessibility**

- A visible label on every field, connected with for and id. A placeholder is a hint, never the label: it disappears while typing and has lower contrast.
- Errors are announced: link the message to the input with aria-describedby and set aria-invalid="true".
- Not color alone: an error has the red outline, an icon and text.
- Autocomplete: set autocomplete (email, name, tel) so password managers and browsers can help.
- Target size: 44px minimum height.
- Disabled: text is exempt from contrast, so explain nearby why it is disabled.

**Rules**

- One visible label per field, above it. *(People scan labels to know what to type.)*
- Don't use a placeholder as the label. *(It vanishes on input and is hard to read.)*
- Show errors with an icon, a word and a fix, next to the field. *(Not color alone, not far away.)*
- Don't restyle height, border or radius. *(The 44px height and 3:1 outline are guarantees.)*
- Use min-height, not a fixed height. *(The field grows with text zoom.)*
- Sentence-case labels, short, no trailing colon. *(Consistent with buttons.)*

**HTML**

```html
<div class="cm-field">
  <label class="cm-field__label" for="email">Email address</label>
  <input class="cm-field__input" id="email" type="email" aria-describedby="email-hint">
  <p class="cm-field__hint" id="email-hint">We only use it to confirm your booking</p>
</div>

<!-- error: the hint becomes the message, with an icon -->
<div class="cm-field cm-field--error">
  <label class="cm-field__label" for="email2">Email address</label>
  <input class="cm-field__input" id="email2" type="email" aria-invalid="true" aria-describedby="email2-hint" value="mia@">
  <p class="cm-field__hint hint-i" id="email2-hint"><svg aria-hidden="true">…</svg><span>Enter an email like name@example.com</span></p>
</div>
```

#### Textarea

Lets people write more than a line: a message, a description, feedback.

- **Level:** Molecule
- **Built from:** Label + multi-line input + Hint (+ optional character counter)
- **Used in:** Contact forms, feedback, notes
- **CSS:** `.cm-field` `textarea.cm-field__input` `.cm-field__meta` `.cm-field__count`

**Use textarea to:**

- Collect a message or a description of more than one line.
- Free text where length varies.
- Feedback or notes.

**Don't use it to:**

- A short answer such as a name or email. Use a Text field.
- Choose from known options. Use Radio, Checkbox or Select.
- Rich formatting. A textarea is plain text only.

**Anatomy**

1. Label · Always visible, above. Label type.
2. Input · At least 110px tall (two and a half controls), vertical resize, 16px text, same border as a text field.
3. Hint and counter · The hint on the left, an optional character count on the right.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Min height | 44px × 2.5 | `control-min-height × 2.5` | About five lines of text. Users can resize vertically. |
| Padding | 12px · 16px | `space-3 · space-4` | Top and bottom · left and right. |
| Border | 1px | `border-width + border-strong` | Error raises it to stroke-2. |
| Radius | 8px | `radius-md` | Same as the text field. |
| Text | 16px | `1rem · line-height 1.5` | Prevents iOS zoom. |
| Counter | 14px | `0.875rem` | Right-aligned, tabular numbers. |
| Focus ring | 2px + 2px offset | `focus-ring-width` | Color focus-primary. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Input | Outline | `border-strong` |
| Input | Hover outline | `border-primary-hover` |
| Input | Fill | `surface-component` |
| Input | Text | `text-base-default` |
| Input | Error outline | `border-error-default` |
| Hint, counter | Text | `text-base-neutral` |
| Error message | Text | `text-state-error` |
| Input | Disabled fill | `surface-disabled` |
| Focus ring | Focus | `focus-primary` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Size | Starts at about five lines. The user can drag the corner to resize vertically. | Same. Resizing by touch is limited, so give enough height up front. |
| Counter | Show only when there is a limit. Turn the message red near the limit. | Same. |
| Keyboard | Enter adds a new line; it never submits the form. | Same. The Return key adds a line. |
| Width | Same as the other fields, up to about 480px. | Full width. |

**Accessibility**

- A visible label, connected with for and id.
- Link the hint and counter with aria-describedby.
- Do not announce every keystroke: announce the counter politely only when nearing the limit.
- Errors: aria-invalid="true" and a message with an icon, not color alone.
- A limit is a courtesy: prefer maxlength with a clear counter over silently cutting text.
- Target size: well over 44px tall.

**Rules**

- Use for text longer than a line. *(A single line is a Text field.)*
- Show a counter only when a limit exists. *(Otherwise it adds noise.)*
- Allow vertical resize only. *(Horizontal resize can break the layout.)*
- Never disable pasting. *(It frustrates people and does not improve security.)*
- Don't restyle border or height. *(The 3:1 outline and sizes are guarantees.)*

**HTML**

```html
<div class="cm-field">
  <label class="cm-field__label" for="id">Message</label>
  <textarea class="cm-field__input " id="id" aria-describedby="id-hint"></textarea>
  <div class="cm-field__meta">
    <p class="cm-field__hint" id="id-hint">Tell us a little about your project</p>
    <p class="cm-field__count">0 / 500</p>
  </div>
</div>
```

#### Select

Lets people pick one option from a longer list, opened from a single field.

- **Level:** Molecule
- **Built from:** Label + native select + chevron icon + Hint. The open list uses the Menu list style
- **Used in:** Forms, filters with many values
- **CSS:** `.cm-select` `.cm-select__control` `.cm-select__chevron`

**Use select to:**

- Choose one option from five or more.
- Save space in a dense form.
- Values people already know how to scan (countries, years).

**Don't use it to:**

- Choose from two to four options. Radios show them all at once.
- Pick several options. Use checkboxes.
- Navigate to another page. Use links or tabs.

**Anatomy**

1. Label · Above the control, label type. Always visible.
2. Control · A native select with the same 44px height, border and radius as a text field.
3. Chevron · A 16px icon on the right says "opens a list". It turns up while the list is open and does not capture clicks.
4. Hint or error · Below, 14px. The error uses an icon and a fix.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Height | 44px | `control-min-height` | min-height. |
| Padding | 16px · 44px | `space-4 · space-11` | Left · right, leaving room for the chevron. |
| Border | 1px | `border-width + border-strong` | Error raises it to stroke-2. |
| Radius | 8px | `radius-md` | Same as text field. |
| Chevron | 16px | `icon-size-sm` | Color icon-neutral, 16px from the right edge. |
| Text | 16px | `1rem` | Keeps iOS from zooming. |
| Focus ring | 2px + 2px offset | `focus-ring-width` | Color focus-primary. |
| List | 12px · 8px | `radius-lg · space-2` | Same as the Menu list: hairline border, large shadow, space-1 from the field, at least the field width, up to 360px tall, then it scrolls. |
| Option | 44px · 12px | `control-min-height · space-3` | Row height · side padding, radius-md. No checkmark: the chosen option sits on a surface-wash pill. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Control | Outline | `border-strong` |
| Control | Hover outline | `border-primary-hover` |
| Control | Fill | `surface-component` |
| Control | Text | `text-base-default` |
| Chevron | Icon | `icon-neutral` |
| Control | Error outline | `border-error-default` |
| Control | Disabled fill | `surface-disabled` |
| Control | Disabled text | `text-base-on-disabled` |
| Focus ring | Focus | `focus-primary` |
| List | Fill | `surface-component` |
| List | Border | `border-light` |
| Option | Hover and focus fill | `surface-tint` |
| Option | Chosen fill | `surface-wash` |
| Option | Disabled text | `text-base-on-disabled` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Opening | Click, or Space and the arrow keys. The list opens below the field (above it when there is no room). Arrow keys and typing jump to an option, Enter picks it, Escape closes without changing the value. | Tap. Chrome on Android shows the same styled list; Safari on iPhone shows its native picker. |
| Browsers | Chrome and Edge 135+ use the Menu-style list. Safari and Firefox show their own list until they support customizable select. Nothing else changes. | Same. |
| Width | Match the longest option, up to about 480px. | Full width. |
| First option | If no answer is chosen yet, start with a clear prompt ("Choose a length"). | Same. |
| Number of options | Up to about 15. Beyond that, add search or a different pattern. | Same. |

**Accessibility**

- It is a native select, so keyboard, screen readers, autofill and forms work with no extra code, also with the Menu-style list.
- The chosen option is shown by a fill and a heavier weight, not by color alone.
- A visible label, connected with for and id.
- Errors: aria-invalid="true" and aria-describedby pointing to the message, with an icon and text.
- Not color alone: an error adds the thicker outline, an icon and words.
- Group long lists with <optgroup>.
- Target size: 44px minimum height.

**Rules**

- Use for five or more options. For two to four use radios. *(Short lists should be visible.)*
- Order options logically (alphabetical, numeric, or by popularity). *(People scan for what they expect.)*
- Start with a clear prompt, not an option that looks like an answer. *(A default that looks chosen gets submitted by mistake.)*
- Don't build a custom dropdown. *(Native selects are accessible and work on phones.)*
- Don't restyle the control height or border. *(The 44px height and 3:1 outline are guarantees.)*

**HTML**

```html
<div class="cm-field">
  <label class="cm-field__label" for="id">Walk length</label>
  <div class="cm-select ">
    <select class="cm-select__control" id="id" aria-describedby="id-hint">
      <option>30 minutes</option>
      <option>45 minutes</option>
      <option>60 minutes</option>
    </select>
    <svg class="cm-select__chevron" aria-hidden="true">…</svg>
  </div>
  <p class="cm-field__hint" id="id-hint">You can change it later</p>
</div>
```

#### Menu

A button that opens a short list of links or actions over the page. Also called a dropdown.

- **Level:** Molecule
- **Built from:** A trigger (button or icon button) + a list of items, with optional icons and a separator
- **Used in:** Section pickers, "more actions" buttons, account menus, the nav bar on small screens
- **CSS:** `.cm-menu` `.cm-menu__trigger` `.cm-menu__chevron` `.cm-menu__list` `.cm-menu__item` `.cm-menu__icon` `.cm-menu__sep` `.cm-menu--end` `.cm-menu--block` `.cm-menu__item--danger`

**Use menu to:**

- Jump to a section or page when there are more choices than fit in view.
- Group secondary actions behind one "more" button.
- Offer a short list (two to seven items) that people open only sometimes.

**Don't use it to:**

- Pick a value in a form. Use a Select.
- Show the main navigation of a site with five links or fewer. Use the Nav bar.
- Hide the one or two actions people need most. Show them as buttons.

**Anatomy**

1. Trigger · A button with a visible label, 44px tall, border-strong outline. It says what the list holds.
2. Chevron · Points down when closed and turns up when open.
3. List · surface-component with a hairline border, radius-lg and the large overlay shadow. space-2 padding, space-1 below the trigger.
4. Item · 44px tall, radius-md. The current one sits on a surface-wash pill and is semibold.
5. Icon (optional) · 20px, stroke 1.5, icon-neutral. Use icons on every item or on none.

**Variants**

- **Links:** Go to a section or page. The current one is marked.
- **Actions:** Run a command. A separator sets a destructive action apart.
- **Icon trigger:** A "more" button for actions on a card or row. It needs aria-label.
- **Full width:** Trigger and list take the width of their container. Good for section pickers on phones.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Trigger height | 44px | `control-min-height` | min-height, never a fixed height. |
| Trigger padding | 16px | `space-4` | Left and right. Gap to the chevron: space-3. |
| List offset | 4px | `space-1` | Between the trigger and the list. |
| List padding | 8px | `space-2` | Around the items. Gap between items: space-0.5. |
| List width | 200 to 320px | — | At least the trigger width. Never wider than the screen minus the phone gutters. |
| List radius | 12px | `radius-lg` | Items use radius-md. |
| List shadow | overlay | `shadow-large` | The list floats over the page. |
| Item height | 44px | `control-min-height` | The whole row is the target. |
| Item padding | 12px | `space-3` | Left and right. Gap to the icon: space-3. |
| Icon | 20px, stroke 1.5 | `icon-size-md` | Optional. |
| Focus ring | 2px | `focus-ring-width` | Inset on items, so it stays inside the list. |
| Motion | 300ms | `duration-base` | The list fades in and drops 8px; it leaves in duration-fast. Removed with reduced motion. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Trigger | Fill | `surface-component` |
| Trigger | Outline | `border-strong` |
| Trigger | Hover outline | `border-primary-hover` |
| Trigger | Label | `text-base-default` |
| Chevron | Icon | `icon-neutral` |
| List | Fill | `surface-component` |
| List | Border | `border-light` |
| Item | Text | `text-base-default` |
| Item | Hover and focus fill | `surface-tint` |
| Item | Current fill | `surface-wash` |
| Item | Disabled text | `text-base-on-disabled` |
| Danger item | Text | `text-state-error` |
| Icon | Icon | `icon-neutral` |
| Separator | Line | `border-light` |
| Focus ring | Focus | `focus-primary` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Opening | Click the trigger, or press Enter, Space or the down arrow. The down arrow also moves focus to the first item, the up arrow to the last. | Tap the trigger. |
| Moving | Up and down arrows move between items and wrap around. Home and End jump to the first and last. Tab leaves the menu and closes it. | Tap an item. The list scrolls with the page. |
| Closing | Escape closes and returns focus to the trigger. So does choosing an action. A click outside closes it. | Tap an item, the trigger, or anywhere outside. |
| Placement | Opens below the trigger, aligned to its start. Use cm-menu--end near the right edge. | Same. Use cm-menu--block to span the full width. |
| In a nav bar | Add cm-nav__menu to the trigger so it looks like a nav link. | The list opens in place, under its trigger, and pushes the links below. |
| Links | Following a link closes the menu and loads the page or section. | Same. |

**Accessibility**

- It is a disclosure, not an ARIA menu: the trigger is a <button> with aria-expanded and aria-controls, and the list is a plain <ul> of links or buttons. Links keep working as links for screen readers.
- Name the trigger: a visible label that says what the list holds ("Sections", "Booking options"). An icon-only trigger needs aria-label.
- Mark the current item with aria-current="page" for pages or aria-current="true" for sections. It is shown by a fill and a heavier weight, not by color alone.
- Keyboard: Enter, Space and the arrows open it; arrows, Home and End move; Escape closes it and focus goes back to the trigger. Focus is always visible.
- Target size: the trigger and every item are at least 44px tall.
- Motion: the list fades in over 300ms; with reduced motion it appears at once.

**Rules**

- Two to seven items. *(Longer lists are hard to scan in a small panel. Use a page or search instead.)*
- Keep a menu all links or all actions. *(People should know whether a choice moves them or does something.)*
- Put a destructive action last, after a separator, with the danger style. *(It is hard to hit by accident and its color and word both warn.)*
- Don't nest menus inside menus. *(Submenus are hard to reach on touch and with a keyboard.)*
- Don't hide the main action in a menu. *(The most important action should be visible as a button.)*

**HTML**

```html
<div class="cm-menu ">
  <button class="cm-menu__trigger " type="button" aria-expanded="true" aria-controls="id">
    Sections
    <svg class="cm-menu__chevron" aria-hidden="true">…</svg>
  </button>
  <ul class="cm-menu__list" id="id">
    <li>
      <a class="cm-menu__item" href="#">Summary</a>
    </li>
    <li>
      <a class="cm-menu__item" href="#">Experience</a>
    </li>
    <li>
      <a class="cm-menu__item" href="#">Projects</a>
    </li>
    <li>
      <a class="cm-menu__item" href="#">Contact</a>
    </li>
  </ul>
</div>
```

#### Tabs

Switches between related views of the same content on one page, without leaving it.

- **Level:** Molecule
- **Built from:** A tab list of Tab buttons + a tab panel for each
- **Used in:** Case studies, settings, content with several views
- **CSS:** `.cm-tabs` `.cm-tab`

**Use tabs to:**

- Show different views of the same thing (Overview, Process, Results).
- Reduce a long page into parts that belong together.
- Keep the context while switching.

**Don't use it to:**

- Move between pages. Use the nav bar or links.
- Show steps in order. Use a stepper (not in the system yet).
- Filter a list. Use chips.

**Anatomy**

1. Tab list · A row of tabs with a hairline under it. Scrolls sideways if it is too wide.
2. Selected tab · Brand-colored text with a 2px underline.
3. Panel · The content for the selected tab, directly below.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Tab height | 44px | `control-min-height` | 44px. |
| Tab padding | 16px | `space-4` | Left and right. Gap between tabs: space-2. |
| Selected marker | 2px | `stroke-2` | Underline in the brand color. |
| Text | 14px semibold | `0.875rem · 600` | Label type, sentence case. |
| Focus ring | 2px + 2px offset | `focus-ring-width` | Drawn inside the tab so it is not clipped. |
| Overflow | auto | `overflow-x` | The list scrolls sideways when tabs do not fit. |
| Motion | 300ms | `duration-base` | The underline grows from the center and the new panel fades in. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Tab | Default text | `text-base-neutral` |
| Tab | Hover text | `text-primary-hover` |
| Tab | Selected text | `text-primary-default` |
| Tab | Selected underline | `surface-primary-default` |
| Tab list | Bottom border | `border-light` |
| Tab | Disabled text | `text-base-on-disabled` |
| Focus ring | Focus | `focus-primary` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Keyboard | Tab enters the tab list on the selected tab. ← → move and select. Home End jump to the first and last. | Same with an external keyboard. |
| Overflow | The list scrolls sideways when tabs do not fit. | Same. Keep to three or four tabs so none are hidden. |
| Content | Keep panel content similar in length so the page does not jump. | Same. |
| Labels | One or two words, nouns. | Same. |

**Accessibility**

- Use the ARIA tabs pattern: role="tablist", role="tab" with aria-selected and aria-controls, and role="tabpanel" with aria-labelledby.
- Only the selected tab is in the tab order (tabindex="0"); the others are -1 and reached with arrow keys.
- Not color alone: the selected tab is underlined as well as colored.
- The panel is focusable (tabindex="0") so keyboard users can scroll it.
- Target size: 44px tall.
- Don't use for navigation. If tabs change the address, they are links.

**Rules**

- Three to five tabs. More than that, rethink the content. *(Many tabs hide content.)*
- Labels are one or two words. *(They sit in a row and must be scannable.)*
- The first tab is selected by default. *(Never show a tab list with no panel.)*
- Tabs are for views, links are for pages. *(Different keyboard and browser behavior.)*
- Don't nest tabs inside tabs. *(Hard to understand and to use.)*

**HTML**

```html
<div class="cm-tabs" role="tablist" aria-label="Project views" id="tabs">
  <button class="cm-tab" role="tab" id="tabs-t0" aria-controls="tabs-p0" aria-selected="true">Overview</button>
  <button class="cm-tab" role="tab" id="tabs-t1" aria-controls="tabs-p1" aria-selected="false" tabindex="-1">Process</button>
  <button class="cm-tab" role="tab" id="tabs-t2" aria-controls="tabs-p2" aria-selected="false" tabindex="-1">Results</button>
</div>
<div class="panel" role="tabpanel" id="tabs-p0" aria-labelledby="tabs-t0" tabindex="0">
  <b>Overview</b>
  <p style="margin:4px 0 0">
    Content for the overview view. Use the arrow keys to change tabs.
  </p>
</div>
<div class="panel" role="tabpanel" id="tabs-p1" aria-labelledby="tabs-t1" hidden tabindex="0">
  <b>Process</b>
  <p style="margin:4px 0 0">
    Content for the process view. Use the arrow keys to change tabs.
  </p>
</div>
<div class="panel" role="tabpanel" id="tabs-p2" aria-labelledby="tabs-t2" hidden tabindex="0">
  <b>Results</b>
  <p style="margin:4px 0 0">
    Content for the results view. Use the arrow keys to change tabs.
  </p>
</div>
```

#### Nav card

A whole card that is one link: an icon, a title, a short description and a chevron.

- **Level:** Molecule
- **Built from:** Icon block + Title + Meta text + Chevron icon
- **Used in:** Section hubs, project lists, related content
- **CSS:** `.cm-navcard`

**Use nav card to:**

- Link to a larger destination with a title and a short description.
- Offer a few clear next steps on a hub page.
- Related content at the end of an article.

**Don't use it to:**

- A link inside a sentence. Use a text link.
- Switch views on a page. Use tabs.
- Run an action. Use a Button.

**Anatomy**

1. Icon block · 44px square, radius-md, warm tint fill, a 24px brand icon.
2. Title · Semibold, one line, truncates with an ellipsis.
3. Meta · 14px, neutral color. One short line.
4. Chevron · 16px, says "opens another page".

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Padding | 16px | `space-4` | All sides. Gap between parts: space-4. |
| Radius | 12px | `radius-lg` | Cards. |
| Border | 1px | `border-width` | border-light. Brand outline on hover. |
| Icon block | 44px square | `control-min-height` | Radius md. Icon: icon-size-lg. |
| Chevron | 16px | `icon-size-sm` | Right edge. |
| Hover shadow | — | `shadow-interaction` | Pressed uses shadow-pressed. |
| Focus ring | 2px + 2px offset | `focus-ring-width` | Color focus-primary. |
| Motion | 300ms | `duration-base` | On hover it rises 2px and the chevron moves 4px. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Card | Fill | `surface-component` |
| Card | Border | `border-light` |
| Card | Hover border | `border-primary-default` |
| Icon block | Fill | `surface-tint` |
| Icon | Icon | `icon-primary-default` |
| Title | Text | `text-base-default` |
| Meta | Text | `text-base-neutral` |
| Chevron | Icon | `icon-neutral` |
| Focus ring | Focus | `focus-primary` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Layout | Place in a grid, two or three across (space-4 gap). | One column, full width, stacked with space-3 between. |
| Hover | Brand outline and a soft shadow. | No hover. The pressed shadow is the feedback. |
| Long titles | Truncate with an ellipsis on one line. | Same. Keep the title short so it is not cut. |

**Accessibility**

- One link for the whole card: a single <a href>, so keyboard and screen readers get one stop, not three.
- The title is the link name, and the meta line is extra information read after it.
- Icons are decorative: aria-hidden="true".
- Not color alone: the hover adds a shadow as well as the outline.
- Target size: the whole card, at least 44px tall.
- Focus: the standard ring around the card.

**Rules**

- One card, one destination. *(Cards with several links inside are confusing.)*
- Title first, then one short meta line. *(Scannable in a grid.)*
- Same icon style and size in a group. *(Consistent rhythm.)*
- Don't put buttons or other links inside a card. *(Nested interactive elements fail for keyboard and screen readers.)*
- Don't use it for decoration only. *(It signals "this is a link".)*

**HTML**

```html
<a class="cm-navcard " href="#">
  <span class="cm-navcard__icon">
    <svg aria-hidden="true">…</svg>
  </span>
  <span class="cm-navcard__body">
    <span class="cm-navcard__title">Case study</span>
    <span class="cm-navcard__meta">6 min read</span>
  </span>
  <span class="cm-navcard__chevron" style="display:block">
    <svg aria-hidden="true">…</svg>
  </span>
</a>
```

#### Card

A plain container that groups related content: a title, some text and an action.

- **Level:** Molecule
- **Built from:** Optional media + Title + Text + Actions (Buttons or Links)
- **Used in:** Feature lists, case studies, pricing, summaries
- **CSS:** `.cm-card` `.cm-card--tint` `.cm-card--link` `.cm-card__media`

**Use card to:**

- Group a title, text and an action that belong together.
- Show several similar items in a grid.
- Set a block of content apart from its surroundings.

**Don't use it to:**

- Show a plain list of destinations. Use a Nav card.
- Wrap everything on the page. Too many cards flatten the hierarchy.
- Nest a card inside a card.

**Link card**, `cm-card cm-card--link`: put one real link in `.cm-card__title` and its area covers the whole card, which lifts on hover. It also works with a Feature: `cm-card cm-card--link cm-feature`, with the link in `.cm-feature__title`. Buttons and links in the actions stay on top. Never wrap a card in an `<a>`.

**Anatomy**

1. Media (optional) · 16:9, radius-md, warm wash while loading.
2. Title · Zilla Slab, 20px. One or two lines.
3. Text · 16px, neutral color, up to three lines.
4. Actions · One Button or Link, at the end.

**Variants**

- **Default:** White fill with a hairline border.
- **Tint:** The warm tint fill, to set a card apart on a white page.
- **With media:** A 16:9 image area at the top.
- **Link:** The link in the title covers the whole card. On hover the card lifts.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Padding | 24px | `space-6` | All sides. Gap between parts: space-4. |
| Radius | 12px | `radius-lg` | Cards. |
| Border | 1px | `border-width` | border-light. No shadow at rest. |
| Media | aspect ratio | `16 / 9` | radius-md inside the card. |
| Title | 20px | `1.25rem · 600` | Display font. |
| Text | 16px | `1rem` | Neutral color, line height 1.6. |
| Motion | 300ms | `duration-base` | Link variant only: the card rises 4px and gains shadow-interaction. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Card | Fill | `surface-component` |
| Card (tint) | Fill | `surface-tint` |
| Card | Border | `border-light` |
| Title | Text | `text-base-default` |
| Text | Body | `text-base-neutral` |
| Media | Placeholder fill | `surface-wash` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Layout | Place in a grid, two or three across, gap space-6. | One column, full width, gap space-4. |
| Equal height | Cards in a row may stretch to equal height. Align actions to the bottom. | Natural height. |
| Padding | space-6 (24px). | space-4 (16px) is fine on very narrow screens. |

**Accessibility**

- A card is a group, not a control: it has no role and no focus stop. The controls inside it do.
- Use a real heading for the title (h2 or h3 to fit the page outline), not just styled text.
- If the whole card must be clickable, use cm-card--link: there is one real link, in the title, and its area covers the card. Never wrap a card in a link.
- Contrast: the text passes AA on white and on the tint, in both themes.
- Lists of cards should be a <ul> so the count is announced.

**Rules**

- One idea per card. *(If you need a second heading, it is two cards.)*
- Never nest cards. *(The hierarchy becomes muddy.)*
- One action at the end, or none. *(Several actions compete.)*
- Don't add shadow. *(Flat at rest, shadow only on interaction.)*
- Only a card that is a link moves. *(Movement on hover promises a click.)*
- Keep to two or three across on web. *(Wider and each card loses its weight.)*

**HTML**

```html
<div class="cm-card">
  <div class="cm-card__media"></div>
  <p class="cm-card__title">Walking in the park</p>
  <p class="cm-card__text">A short guide to the routes we use and what to bring.</p>
  <div class="cm-card__actions">
    <button class="cm-btn cm-btn--secondary" type="button">
      <span class="cm-btn__label">Read more</span>
    </button>
  </div>
</div>
```

#### Media card

An image with its caption, on its own or as the media of a Page header.

- **Level:** Molecule
- **Built from:** Image + optional caption + optional Tag
- **Used in:** Page headers, galleries, articles
- **CSS:** `.cm-media` `.cm-media--below` `.cm-media--zoom` `.cm-media__img` `.cm-media__caption` `.cm-media__meta` `.cm-media__title` `.cm-media__tag`

**Use media card to:**

- Show a photo that needs a few words.
- Give a Page header its image.
- Build a gallery where each image opens a page.

**Don't use it to:**

- Hold a paragraph or several actions. Use a Card.
- Tell a project with several images. Use a Feature.
- Decorate without meaning. Use a plain image.

**Anatomy**

1. Image · Fills a fixed shape, 4:3 by default. Cropped, never stretched.
2. Tag (optional) · A Tag in the top corner.
3. Small text (optional) · A date, a place or a category.
4. Title · The name of what is shown. It can be a link that covers the whole card.

**Variants**

- **Caption on the image (default):** White text on a dark veil.
- **Caption below:** For long captions, or images that must be seen whole.
- **Zoom:** The image grows a little on hover. A card with a link in its title does it by itself.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Shape | 4 / 3 | `ratio-media` | Change it with --cm-media-ratio. |
| Radius | 12px | `radius-lg` | Image frames. |
| Veil | black at 70% | `scrim-media` | Solid behind the text; it fades out above it, over space-12. |
| Caption padding | 20px | `space-5` | Sides and bottom. |
| Small text | 14px | `type-body-small` |  |
| Title | 20px | `type-brand` | Zilla Slab semibold. |
| Tag margin | 16px | `space-4` | From the top corner. |
| Zoom | 600ms | `duration-slow` | Up to 1.04. Off with reduced motion. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Caption | Text on the image | `static-white` |
| Caption | Veil | `scrim-media` |
| Caption below | Fill | `surface-component` |
| Caption below | Border | `border-light` |
| Caption below | Small text | `text-base-neutral` |
| Image | Fill while it loads | `surface-wash` |
| Focus ring | Focus | `focus-primary` |

**Behavior**

| Topic | How it works |
|---|---|
| JavaScript | None. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Size | Fills its column. | Full width. |
| Long captions | The card grows so the text always fits. | Same. |
| Zoom | On hover, only with a mouse. | None. |

**Accessibility**

- Elements: <figure> with <figcaption>, so the caption belongs to the image.
- alt is required. Say what the photo shows, without repeating the caption. Use alt="" only if the caption already says it all.
- Link: put it in the title. Its text names the link, and the whole card becomes the target.
- Keyboard: one Tab stop per card, with the focus ring around the whole card.
- Size attributes: give the image width and height, so the page does not jump while it loads.
- Motion: the zoom is off with reduced motion.

**Rules**

- Two short lines of caption at most on the image. *(More text covers the photo.)*
- Choose photos whose subject is not at the bottom. *(The veil covers that part.)*
- One shape per gallery. *(Equal frames are easier to scan.)*
- Zoom only on cards that are links. *(Movement on hover promises a click.)*
- Don't change the veil. *(Its strength is what guarantees the contrast.)*

**HTML**

```html
<figure class="cm-media">
  <img class="cm-media__img" src="photo.jpg" alt="Walkers on a ridge at sunrise" width="800" height="600">
  <span class="cm-tag cm-media__tag">New</span>
  <figcaption class="cm-media__caption">
    <p class="cm-media__meta">Morning light</p>
    <p class="cm-media__title">The north trail</p>
  </figcaption>
</figure>

<!-- caption below, the whole card is a link, zoom on hover -->
<figure class="cm-media cm-media--below cm-media--zoom">
  <img class="cm-media__img" src="photo.jpg" alt="A lake between two hills" width="800" height="600">
  <figcaption class="cm-media__caption">
    <p class="cm-media__meta">Easy route</p>
    <p class="cm-media__title"><a href="/lake">The lake walk</a></p>
  </figcaption>
</figure>
```

#### Alert

A message about the state of something, shown in the page: success, a warning, an error or information.

- **Level:** Molecule
- **Built from:** Status icon + Title + Text (+ Icon button to dismiss)
- **Used in:** Forms, settings, dashboards, page tops
- **CSS:** `.cm-alert` `.cm-alert--error` `.cm-alert--success` `.cm-alert--warning` `.cm-alert--info`

**Use alert to:**

- Tell people the result of something they did.
- Warn about a problem that needs attention.
- Share information that matters on this page.

**Don't use it to:**

- Interrupt for a decision. Use a Dialog.
- Label an item. Use a Badge.
- Show a validation error on one field. Use the field error.

The dismiss control is the bare icon button (`cm-iconbtn cm-iconbtn--bare`): no fill or border, the text color, a tint of that color on hover; 32px inside the alert with a 44px hit area.

**Anatomy**

1. Icon · 20px, in the status color. A different shape for each status.
2. Title · One short phrase, 16px semibold. Says what happened.
3. Text · One or two lines, 14px. Says what to do.
4. Dismiss (optional) · A bare icon button: no fill or border, so it works on any status color. It takes the text color and tints itself on hover.

**Variants**

- **Success:** Something worked.
- **Info:** Neutral news or context.
- **Warning:** Something needs attention soon.
- **Error:** Something failed or is blocked.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Padding | 16px | `space-4` | All sides. Gap between icon and text: space-3. |
| Radius | 8px | `radius-md` | Containers like fields. |
| Border | 1px | `border-width` | Status border color. |
| Icon | 20px | `icon-size-md` | Status color, aligned with the first line. |
| Dismiss | 32px · 44px hit area | `cm-iconbtn--bare` | Compact in the alert, with the full 44px target. |
| Title | 16px semibold | `1rem · 600` | Sentence case. |
| Text | 14px | `0.875rem` | Normal text color. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Success | Fill | `surface-success-invert` |
| Success | Border | `border-success` |
| Success | Icon | `icon-success` |
| Warning | Fill | `surface-warning-invert` |
| Warning | Border | `border-warning` |
| Warning | Icon | `icon-warning` |
| Error | Fill | `surface-error-invert` |
| Error | Border | `border-error-default` |
| Error | Icon | `icon-error` |
| Info | Fill | `surface-information-invert` |
| Info | Border | `border-information` |
| Info | Icon | `icon-information` |
| All | Text | `text-base-default` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Placement | At the top of the content it relates to, or directly above the form. | Same, full width of the content column. |
| Dismiss | Optional. Never auto-dismiss: people may not have read it yet. | Same. |
| Stacking | One at a time. If there are several, show the most important and link to the rest. | Same. |
| Length | A title and one or two lines of text. | Same. Wraps naturally. |

**Accessibility**

- Announce it: errors use role="alert" (read immediately). Success, warning and info use role="status" (read politely).
- Not color alone: every alert has an icon with a distinct shape, a title and text.
- Contrast: text is the normal text color on the tint, so it passes AA in both themes.
- Dismiss button: an icon button with aria-label="Dismiss", 44px target.
- Do not move focus to a status alert. For a form error summary, move focus to the first invalid field.
- Do not auto-dismiss: timed messages disappear before some people can read them.

**Rules**

- A title that says what happened, text that says what to do. *(An alert without a next step is just noise.)*
- Use the status that matches the meaning. *(Colors keep their meaning across the system.)*
- One alert at a time per area. *(Several alerts compete.)*
- Never auto-dismiss errors. *(People need time to read and act.)*
- Don't put buttons inside, other than a dismiss. *(Actions belong in a Dialog or the page.)*

**HTML**

```html
<div class="cm-alert cm-alert--info" role="status">
  <span class="cm-alert__icon">
    <svg aria-hidden="true">…</svg>
  </span>
  <div class="cm-alert__body">
    <p class="cm-alert__title">New schedule</p>
    <p class="cm-alert__text">Walk times change on Monday.</p>
  </div>
</div>
```

#### Banner

A wide block with one message and one main action. Use it to close a page or make a single offer.

- **Level:** Molecule
- **Built from:** Title + optional text + Button (+ optional Link)
- **Used in:** The end of a page, between two sections
- **CSS:** `.cm-banner` `.cm-banner--primary` `.cm-banner__copy` `.cm-banner__title` `.cm-banner__text` `.cm-banner__actions`

**Use banner to:**

- Close a page with a clear next step.
- Make one offer between two sections.
- Invite people to contact, sign up or continue.

**Don't use it to:**

- Report a status, an error or a success. Use an Alert.
- Hold several cards or options. Use Cards.
- Appear more than once in the same view.

**Anatomy**

1. Container · A tinted block with a hairline border and radius-xl. No shadow.
2. Title · The title style. A question or a short statement.
3. Text (optional) · One supporting sentence in text-base-neutral, at most 56 characters wide.
4. Actions · One main button, and at most one link beside it.

**Variants**

- **Secondary (default):** The secondary tint and border. Its button is cm-btn--secondary.
- **Primary:** The warm tint and a light border. Its button is cm-btn--primary.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Padding | 24px · 32px | `space-6 · space-8` | Phone · from 768px. |
| Gap | 24px | `space-6` | Between the copy and the actions. |
| Radius | 16px | `radius-xl` | Large surfaces. |
| Border | 1px | `border-width` | border-secondary, or border-light on the primary variant. |
| Title | 22 to 30px | `type-title` | Zilla Slab 600, fluid. |
| Text | 16px | `type-body-compact` | space-2 below the title. |
| Text width | 56ch | `measure-compact` | Longest line of the supporting text. |
| Actions gap | 16px | `space-4` | Between the button and the link. |
| Breakpoint | 768px | `breakpoint-tablet` | From here the actions sit on the right. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Default | Fill | `surface-secondary-tint` |
| Default | Border | `border-secondary` |
| Primary | Fill | `surface-tint` |
| Primary | Border | `border-light` |
| Title | Text | `text-base-default` |
| Text | Text | `text-base-neutral` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Layout | Copy on the left, actions on the right, centered on each other. | Stacked. Actions go below the text, aligned to the left. |
| Long content | The copy takes at least half the width. If the actions do not fit beside it, they move below and stay on the right. | Text and actions wrap. Nothing scrolls sideways. |
| Scripts | None. It works without JavaScript. | Same. |

**Accessibility**

- Name the section: a <section> with aria-labelledby pointing to the title becomes a landmark people can jump to.
- Heading level: use the level that follows the page outline. It is an <h2> in most cases.
- Not a live region: do not add role="alert" or role="status". If the message reports something that just happened, use an Alert.
- Link or button: use <a class="cm-btn"> to go to a page and <button> to run an action.
- Clear action: the button says what happens ("Contact us"), so it makes sense on its own.
- Target size: the button is at least 44px tall.

**Rules**

- One main action per banner. *(Two equal buttons leave people deciding instead of acting.)*
- Match the button to the surface. *(Secondary on the default banner, primary on the primary one.)*
- One sentence of text at most. *(A banner is read in a glance.)*
- One banner per view, usually the last block of the page. *(Repeated banners get ignored.)*
- Don't use it for system status. *(That is the job of an Alert, with its icon and role.)*
- Don't add a shadow. *(Tint and border already set it apart.)*

**HTML**

```html
<section class="cm-banner" aria-labelledby="id">
  <div class="cm-banner__copy">
    <h2 class="cm-banner__title" id="id">Need help choosing?</h2>
    <p class="cm-banner__text">
      Tell us what you are looking for and we will point you to the right option.
    </p>
  </div>
  <div class="cm-banner__actions">
    <a class="cm-btn cm-btn--secondary" href="#">
      <span class="cm-btn__label">Contact us</span>
    </a>
  </div>
</section>
```

#### Stat

One number to read at a glance, with the words that explain it.

- **Level:** Molecule
- **Built from:** Value + label + optional note
- **Used in:** Summaries, reports, landing pages, the top of a dashboard
- **CSS:** `.cm-stats` `.cm-stat` `.cm-stat__value` `.cm-stat__label` `.cm-stat__note` `.cm-stat--boxed` `.cm-stat--highlight` `.cm-stat--sm`

**Use stat to:**

- Show a figure people should see first.
- Sum up a result in two to four numbers.
- Open a report before the detail.

**Don't use it to:**

- Show text or a phrase as the value. Use a heading.
- Compare many rows and columns. Use a table.
- List labels with their values, such as a price or a date. Use a Description list.

**Anatomy**

1. Value · Zilla Slab semibold with lining, tabular figures. Include the unit: "92%", "36 km".
2. Label · What the number counts, in body-small and text-base-neutral.
3. Note (optional) · The context: a comparison, a total or a date.
4. Box (optional) · surface-component, a hairline border and radius-xl. No shadow.

**Variants**

- **Plain (default):** No box. For a short row inside a section.
- **Boxed:** A bordered box. For a group that stands on its own.
- **Highlight:** A thicker brand border. For one stat in the group.
- **Small:** A 24px value. For long numbers or tight spaces.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Value | 32 to 48px | `type-stat` | Fluid, semibold, lining and tabular figures. |
| Small value | 24px | `type-stat-small` | With cm-stat--sm. |
| Label and note | 14px | `type-body-small` | Both in text-base-neutral. |
| Gap | 4px · 12px | `space-1 · space-3` | Value to label · label to note. |
| Box padding | 24px | `space-6` | All sides. |
| Box radius | 16px | `radius-xl` | Large surfaces. |
| Box border | 1px | `border-width` | border-light. The highlight uses stroke-2, and the size of the box does not change. |
| Group gap | 24px | `space-6` | Between stats. |
| Column | 14rem | `stat-column-min` | The narrowest column. The grid fits as many as it can from 768px. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Value | Text | `text-base-default` |
| Label | Text | `text-base-neutral` |
| Note | Text | `text-base-neutral` |
| Box | Fill | `surface-component` |
| Box | Border | `border-light` |
| Highlight | Border | `border-primary-default` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Group | The grid fits as many equal columns as it can, each at least 14rem wide. | One column. |
| Value | Grows with the screen, up to 48px. | 32px. |
| Long values | Shorten them ("1.2M") or use cm-stat--sm. A value that still does not fit wraps inside the stat. | Same. |
| Scripts | None. It works without JavaScript. | Same. |

**Accessibility**

- Group as a list: use <ul class="cm-stats" role="list"> with one <li> per stat. Screen readers say how many there are. role="list" keeps that in Safari, which drops it when bullets are hidden.
- Reading order: value, then label, then note: "1,284, Valid responses". Keep the unit in the value.
- Not color alone: the highlight has a thicker border, and its label or note says why it matters.
- Not a heading: the value is a <strong>. Put a real heading above the group.
- Changes in words: write "Up from 88%", not only an arrow or a color.

**Rules**

- Two to four stats in a group. *(More than that and none of them stands out.)*
- One highlight per group. *(If everything is highlighted, nothing is.)*
- Labels say what is counted, in a few words. *(A number without its meaning is noise.)*
- Keep values short: up to five digits, or shorten them. *(Long numbers are hard to read and may wrap.)*
- Use the same precision across a group. *("92%" beside "88.37%" looks like an error.)*
- Don't use it for text. *(A phrase at this size is a heading.)*

**HTML**

```html
<ul class="cm-stats" role="list">
  <li class="cm-stat cm-stat--boxed">
    <strong class="cm-stat__value">1,284</strong>
    <span class="cm-stat__label">Valid responses</span>
  </li>
  <li class="cm-stat cm-stat--boxed">
    <strong class="cm-stat__value">92%</strong>
    <span class="cm-stat__label">Would recommend it</span>
  </li>
  <li class="cm-stat cm-stat--boxed">
    <strong class="cm-stat__value">4.8</strong>
    <span class="cm-stat__label">Average rating</span>
  </li>
</ul>
```

#### Description list

Labels with their values: the key facts of one thing, easy to scan.

- **Level:** Molecule
- **Built from:** A list of pairs, each a label (dt) + one or more values (dd)
- **Used in:** Detail pages, summaries, profiles, order reviews
- **CSS:** `.cm-dl` `.cm-dl__item` `.cm-dl--rows` `.cm-dl--columns`

**Use description list to:**

- Show the key facts of one item: price, length, date.
- Sum up what someone entered before they confirm.
- Present a profile, an order or a product sheet.

**Don't use it to:**

- Compare several items by the same facts. Use a table.
- Show one big number. Use a Stat.
- Write questions and answers. Use an Accordion.

**Anatomy**

1. Label · A dt in the label style, text-base-neutral. A noun, without a colon.
2. Value · A dd at 16px in text-base-default. Text, a link, a tag or a badge.
3. Item · A div that keeps a label with its values. The line or the column belongs to it.

**Variants**

- **Stacked (default):** The label above its value. For narrow places such as a side panel or a card.
- **Rows:** The label beside its value, with a line between rows. For long lists and long values.
- **Columns:** Pairs side by side with a line between them. For two to six short facts.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Label | 14px, semibold | `type-label` | In text-base-neutral. |
| Value | 16px | `type-body-compact` | In text-base-default. |
| Label to value | 4px | `space-1` | When stacked. |
| Between pairs | 16px | `space-4` | Stacked and columns. |
| Row padding | 12px | `space-3` | Above and below each row. |
| Label column | 8rem to 12rem | `label-column-min · label-column-max` | 30% of the list between those limits. Rows, from 768px. |
| Column gap | 24px | `space-6` | The line sits in the middle of it. |
| Column | 10rem | `item-column-min` | The narrowest column. Two on a phone; from 768px as many as fit, and never fewer than two. |
| Lines | 1px | `border-width` | border-light. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Label | Text | `text-base-neutral` |
| Value | Text | `text-base-default` |
| Lines | Border | `border-light` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Stacked | The label above its value. | Same. |
| Rows | The label on the left, the value on the right. | Stacked, and the lines stay. |
| Columns | As many columns as fit. The first of each row has no line. | Two columns. |
| Long values | Wrap inside their column, also a long link or code. | Same. |
| Scripts | None. It works without JavaScript. | Same. |

**Accessibility**

- Native elements: <dl>, <dt> and <dd> tie each value to its label with no ARIA.
- Wrap each pair in <div class="cm-dl__item">. A <div> is the only wrapper allowed inside a <dl>.
- Say when a value is missing: write "Not given". A lone dash or an empty value says nothing to a screen reader.
- Give it a heading when the list stands on its own, so people know what the facts describe.
- The lines are decoration. The order and the labels carry the meaning.

**Rules**

- Labels are nouns, in sentence case, without a colon. *(The layout already separates them from the value.)*
- Order by importance, not by the alphabet. *(The first two facts are the ones people read.)*
- Use columns only for short values. *(Long text in a narrow column is hard to read.)*
- Keep the unit with the value: "60 minutes". *(A bare number makes people guess.)*
- Don't use it to compare items. *(Rows and columns of a table do that.)*

**HTML**

```html
<dl class="cm-dl">
  <div class="cm-dl__item">
    <dt>Price</dt>
    <dd>$40 per hour</dd>
  </div>
  <div class="cm-dl__item">
    <dt>Length</dt>
    <dd>60 minutes</dd>
  </div>
  <div class="cm-dl__item">
    <dt>Language</dt>
    <dd>English or Spanish</dd>
  </div>
  <div class="cm-dl__item">
    <dt>Starts</dt>
    <dd>Monday, 9:00</dd>
  </div>
</dl>
```

#### Steps

A process explained in order, one short step at a time. Read only.

- **Level:** Molecule
- **Built from:** An ordered list of number + title + text
- **Used in:** Landing pages, guides, help
- **CSS:** `.cm-steps` `.cm-steps--vertical` `.cm-steps__item` `.cm-steps__num` `.cm-steps__title` `.cm-steps__text`

**Use steps to:**

- Explain how something works.
- Show what happens after signing up.
- Give short instructions in order.

**Don't use it to:**

- Show where someone is in a form. Use a Stepper.
- List things without an order. Use Cards or a list.
- Explain more than five steps. Split the process.

**Anatomy**

1. Step · A list item with a hairline above it.
2. Number · Zilla Slab, in the brand color. Decorative: the list already has the order.
3. Title · A verb and what it acts on.
4. Text · One sentence.

**Variants**

- **Columns (default):** One column on phones, two from 768px, up to five from 1024px.
- **Vertical:** One column at any size, with the number beside the text. For longer texts or narrow places.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Gap | 24px | `space-6` | Between steps. |
| Top padding | 16px | `space-4` | Below the line. |
| Line | 1px | `border-width` | border-light, above each step. |
| Number | 24px | `type-stat-small` | Vertical: in a column of space-10. |
| Title | 17px, semibold | `type-body` |  |
| Text | 16px | `type-body-compact` |  |
| Column | 10rem | `item-column-min` | The narrowest column from 1024px, with five at most. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Line | Border | `border-light` |
| Number | Text | `text-primary-default` |
| Title | Text | `text-base-default` |
| Text | Text | `text-base-neutral` |

**Behavior**

| Topic | How it works |
|---|---|
| JavaScript | None. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Columns | Two from 768px, up to five from 1024px. | One. |
| Vertical | One column. | Same. |

**Accessibility**

- Element: an <ol>, because the order matters. Keep role="list", because Safari drops the list when numbers are hidden.
- The drawn number has aria-hidden="true", so it is not read twice.
- Titles are headings of the level that follows the page, usually <h3>.
- Keyboard: nothing takes focus.

**Rules**

- Three to five steps. *(A longer list makes the process look hard.)*
- Start each title with a verb. *(A step is something to do.)*
- Keep the texts of a similar length. *(Uneven columns look unfinished.)*
- Don't mark a step as done. *(That is the job of a Stepper.)*

**HTML**

```html
<ol class="cm-steps" role="list">
  <li class="cm-steps__item">
    <span class="cm-steps__num" aria-hidden="true">1</span>
    <h3 class="cm-steps__title">Choose a date</h3>
    <p class="cm-steps__text">Pick a day and a group size.</p>
  </li>
  <li class="cm-steps__item">
    <span class="cm-steps__num" aria-hidden="true">2</span>
    <h3 class="cm-steps__title">Confirm</h3>
    <p class="cm-steps__text">You get an email with the meeting point.</p>
  </li>
</ol>

<!-- vertical -->
<ol class="cm-steps cm-steps--vertical" role="list">
  <li class="cm-steps__item">
    <span class="cm-steps__num" aria-hidden="true">1</span>
    <h3 class="cm-steps__title">Choose a date</h3>
    <p class="cm-steps__text">Pick a day and a group size.</p>
  </li>
</ol>
```

#### Stepper

Shows which step of a form you are on, what is done and what is left.

- **Level:** Molecule
- **Built from:** A summary + an ordered list of number or check icon + name
- **Used in:** Forms and checkouts of three to five steps
- **CSS:** `.cm-stepper` `.cm-stepper__summary` `.cm-stepper__list` `.cm-stepper__step` `.cm-stepper__step--done` `.cm-stepper__num` `.cm-stepper__name`

**Use stepper to:**

- Split a long form into steps.
- Show progress in a checkout or a sign-up.
- Tell people how much is left.

**Don't use it to:**

- Explain a process. Use Steps.
- Switch between views. Use Tabs.
- Show the progress of a task in percent. Use Progress.

**Anatomy**

1. Completed step · Dark text and a check icon.
2. Number or check · A 32px circle.
3. Current step · Brand border, tint and a filled number.
4. Pending step · A light border and neutral text.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Height | 44px | `control-min-height` | min-height, to line up with the controls of the form. |
| Radius | 9999px | `radius-pill` |  |
| Border | 1px | `border-width` | border-light, brand on the current step. |
| Number | 32px | `space-8` | The circle. |
| Check icon | 16px | `icon-size-sm` | Stroke 2. |
| Text | 14px, semibold | `type-label` |  |
| Gap | 8px | `space-2` | Between steps. |
| Motion | 300ms | `duration-base` | Fill, border and text change smoothly when you move the state to another step. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Step | Border | `border-light` |
| Step | Pending text | `text-base-neutral` |
| Number | Pending border | `border-strong` |
| Current step | Border | `border-primary-default` |
| Current step | Fill | `surface-tint` |
| Current number | Fill | `surface-primary-default` |
| Current number | Text | `static-white` |
| Completed number | Fill | `surface-secondary-default` |
| Completed number | Icon | `static-white` |

**Behavior**

| Topic | How it works |
|---|---|
| JavaScript | None. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Layout | All the steps in a row that wraps. | Only the current step, beside "Step 2 of 4". |
| Summary | Hidden. | Visible. |
| Changing step | The project moves aria-current and adds cm-stepper__step--done. | Same. |

**Accessibility**

- Element: an <ol> with an aria-label such as "Progress".
- Current step: aria-current="step", on one step only.
- Completed steps carry a check icon and hidden text, "completed", in cm-visually-hidden. Color is never the only sign.
- On phones the other steps are hidden only from view. Screen readers still get the whole list.
- Keyboard: nothing takes focus. Moving between steps is the job of the buttons of the form.
- When the step changes, move focus to the heading of the new step.

**Rules**

- Three to five steps. *(With two, a stepper is noise; with more, split the form.)*
- Names of one or two words. *(They sit in a pill.)*
- Keep the summary up to date: "Step 2 of 4". *(On phones it is the only sign of what is left.)*
- Never remove a step that was already shown. *(A total that changes breaks trust.)*
- Don't use it to explain a process. *(Without a form there is no "current" step.)*

**HTML**

```html
<div class="cm-stepper">
  <p class="cm-stepper__summary">Step 2 of 3</p>
  <ol class="cm-stepper__list" role="list" aria-label="Progress">
    <li class="cm-stepper__step cm-stepper__step--done">
      <span class="cm-stepper__num" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg></span>
      <span class="cm-stepper__name">Date</span><span class="cm-visually-hidden">, completed</span>
    </li>
    <li class="cm-stepper__step" aria-current="step">
      <span class="cm-stepper__num" aria-hidden="true">2</span>
      <span class="cm-stepper__name">Details</span>
    </li>
    <li class="cm-stepper__step">
      <span class="cm-stepper__num" aria-hidden="true">3</span>
      <span class="cm-stepper__name">Review</span>
    </li>
  </ol>
</div>
```

#### Status panel

The state of one thing: whether it is open, when, how full it is and what you can do.

- **Level:** Molecule
- **Built from:** Badge + title + dates or a fact + optional Progress + Button
- **Used in:** Events, enrollments, campaigns, side columns
- **CSS:** `.cm-status` `.cm-status__title` `.cm-status__value` `.cm-status__progress` `.cm-status__count` `.cm-status__actions`

**Use status panel to:**

- Show whether something is open, coming soon or closed.
- Show how many places or how much time is left.
- Put the action next to the state that allows it.

**Don't use it to:**

- Report the result of an action. Use an Alert.
- List many facts. Use a Description list.
- Show a single number. Use a Stat.

**Anatomy**

1. State · A Badge: live, soon or closed.
2. Title · What the panel is about.
3. Dates or fact · The one detail people need.
4. Progress (optional) · A Progress bar.
5. Value in words · "12 of 20 places taken".
6. Action (optional) · One button.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Padding | 24px | `space-6` | All sides. |
| Gap | 12px | `space-3` | Between parts. |
| Radius | 16px | `radius-xl` | Large surfaces. |
| Border | 1px | `border-width` | border-light. |
| Title | 20px | `type-brand` | Zilla Slab semibold. |
| Dates or fact | 16px | `type-body-compact` |  |
| Value in words | 14px | `type-body-small` | space-2 below the bar. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Panel | Fill | `surface-tint` |
| Panel | Border | `border-light` |
| Title | Text | `text-base-default` |
| Dates or fact | Text | `text-base-default` |
| Value in words | Text | `text-base-neutral` |

**Behavior**

| Topic | How it works |
|---|---|
| JavaScript | None. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Size | Fills its column. | Full width. |
| Updates | The project changes the badge, the texts and the bar. | Same. |

**Accessibility**

- Name it: a <section> with an aria-label, or with aria-labelledby pointing to a heading.
- State in words: the badge says "Open" or "Closed". The dot is only decoration.
- Progress: role="progressbar" with a label and aria-valuetext with the same words people see.
- Closed: remove the button, or say what to do instead. A disabled button does not explain why.
- Live changes: if the state changes while people are on the page, announce it in a polite live region.

**Rules**

- The state comes first. *(It decides whether the rest matters.)*
- Always write the value in words next to the bar. *(A bar alone says "about half".)*
- One action, the one this state allows. *("Reserve" on something closed frustrates people.)*
- Don't use it for errors. *(That is an Alert.)*

**HTML**

```html
<section class="cm-status" aria-label="Spring walk">
  <span class="cm-badge cm-badge--live"><span class="cm-dot" aria-hidden="true"></span>Open</span>
  <p class="cm-status__title">Spring walk</p>
  <p class="cm-status__value">March 5 to April 2</p>
  <div class="cm-status__progress">
    <div class="cm-progress" role="progressbar" aria-label="Places taken" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" aria-valuetext="12 of 20 places taken">
      <div class="cm-progress__bar" style="width:60%"></div>
    </div>
    <p class="cm-status__count">12 of 20 places taken</p>
  </div>
  <div class="cm-status__actions">
    <a class="cm-btn cm-btn--secondary" href="/reserve"><span class="cm-btn__label">Reserve a place</span></a>
  </div>
</section>

<!-- soon: another badge, no progress -->
<section class="cm-status" aria-label="Autumn walk">
  <span class="cm-badge cm-badge--soon"><span class="cm-dot" aria-hidden="true"></span>Opens soon</span>
  <p class="cm-status__title">Autumn walk</p>
  <p class="cm-status__value">Opens on September 1</p>
</section>
```

#### Promo card

One short message on the brand color, with a large figure that carries it.

- **Level:** Molecule
- **Built from:** Mark + Badge + free area + text + large value + Link
- **Used in:** Landing pages, next to a Page header, once per page
- **CSS:** `.cm-promo` `.cm-promo__top` `.cm-promo__mark` `.cm-promo__slot` `.cm-promo__text` `.cm-promo__value`

**Use promo card to:**

- Promote one offer, event or release.
- Add one strong brand moment to a page.
- Lead with a figure: a price, a date, a discount.

**Don't use it to:**

- Repeat it in a grid. Use Cards.
- Close the page. Use a Banner.
- Show results. Use a Stat.

**Anatomy**

1. Mark (optional) · Initials or a logo in an outlined square.
2. State (optional) · A Badge.
3. Text · One sentence.
4. Value · The figure to remember, in the stat style.
5. Link (optional) · Where to go next.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Padding | 24px | `space-6` | All sides. |
| Gap | 16px | `space-4` | Between parts. |
| Radius | 16px | `radius-xl` | Large surfaces. |
| Mark | 44px | `control-min-height` | A square with radius-md. |
| Text | 16px | `type-body-compact` |  |
| Value | 32 to 48px | `type-stat` | Lining, tabular figures. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Card | Fill | `surface-primary-default` |
| Card | Text and link | `static-white` |
| Badge | Fill | `surface-primary-pressed` |
| Focus ring | Focus on the card | `static-white` |

**Behavior**

| Topic | How it works |
|---|---|
| JavaScript | None. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Size | Fills its column. | Full width. |
| Long values | Wrap inside the card. | Same. |

**Accessibility**

- Name it: a <section> with an aria-label, or a <div> if it only decorates a page header.
- Reading order: the text comes before the value, so the figure has context: "Walk with a local guide this spring. 20% off".
- Mark: aria-hidden="true" if it repeats the name of the site.
- Keyboard: only the link takes focus, with a white ring that shows on the brand color.
- Free area: give images an alt, or alt="" if they decorate.

**Rules**

- One per page. *(Its strength comes from being the only one.)*
- No primary button inside. *(Brown on brown disappears. Use a link.)*
- Keep the value short. *(It should be read from across the room.)*
- Don't tilt or animate it. *(The color is enough.)*

**HTML**

```html
<section class="cm-promo" aria-label="Spring offer">
  <div class="cm-promo__top">
    <span class="cm-promo__mark" aria-hidden="true">NW</span>
    <span class="cm-badge cm-badge--live"><span class="cm-dot" aria-hidden="true"></span>Open</span>
  </div>
  <p class="cm-promo__text">Walk with a local guide this spring.</p>
  <p class="cm-promo__value">20% off</p>
  <a class="cm-link" href="/dates">See the dates</a>
</section>

<!-- with something of your own in the free area -->
<section class="cm-promo" aria-label="New route">
  <div class="cm-promo__slot"><img src="photo.jpg" alt="" width="800" height="600" style="display:block;width:100%;height:auto"></div>
  <p class="cm-promo__text">A new route by the lake.</p>
  <p class="cm-promo__value">6 km</p>
</section>
```

#### Accordion

A list of headings that each open to reveal more. Good for FAQs and long, optional detail.

- **Level:** Molecule
- **Built from:** A list of items, each a summary + a panel (native details)
- **Used in:** FAQs, help, long reference content
- **CSS:** `.cm-accordion` `.cm-accordion__item` `.cm-accordion__summary` `.cm-accordion__panel`

**Use accordion to:**

- A list of questions and answers (FAQ).
- Optional detail that most people can skip.
- Long content split into scannable headings.

**Don't use it to:**

- Content everyone must read. Show it.
- Switch between views. Use Tabs.
- Hide the main action or key information.

**Anatomy**

1. Summary · The heading you click. 44px tall, semibold, with a chevron on the right.
2. Chevron · Points down when closed, up when open.
3. Panel · The revealed content, neutral color, with space-4 below.
4. Divider · A hairline between items.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Summary height | 44px | `control-min-height` | min-height. The whole row is the target. |
| Panel padding | 16px | `space-4` | Bottom of the panel. |
| Divider | 1px | `border-width` | border-light between items and at the top. |
| Chevron | 8px square, 2px stroke | `space-2` | Rotates 180 degrees on open. |
| Text | 16px | `1rem` | Summary semibold, panel regular. |
| Focus ring | 2px + 2px offset | `focus-ring-width` | Color focus-primary. |
| Motion | 300ms | `duration-base` | The panel opens by its height and fades in; the chevron turns. Where the browser cannot animate the closing, it closes at once. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Summary | Text | `text-base-default` |
| Summary | Hover text | `text-primary-hover` |
| Panel | Text | `text-base-neutral` |
| Divider | Line | `border-light` |
| Focus ring | Focus | `focus-primary` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Opening | Click or press Enter or Space on the summary. Several can be open at once. | Tap the row. Content below moves down. |
| One at a time | Add the same name attribute to every <details> to make opening one close the others. | Same. |
| Default | Keep all closed, except possibly the first. | Same. |
| Search | The browser can find text inside closed panels and open them. | Same. |

**Accessibility**

- It is native <details> and <summary>, so keyboard (Enter, Space) and screen reader support is built in, with no ARIA needed.
- Not color alone: the chevron rotates and the content appears.
- Do not put buttons or links in the summary: the whole row already toggles.
- Use clear questions or headings in summaries, so the list can be scanned.
- Target size: the summary is at least 44px tall.
- Motion: the opening and the chevron turn are removed with reduced motion.

**Rules**

- Summaries are short and parallel (all questions, or all topics). *(Easy to scan.)*
- Don't hide essential information. *(Closed content is easy to miss.)*
- Keep panels short. Link out for long answers. *(Long panels make the page jump.)*
- Don't nest accordions. *(Hard to use and to understand.)*
- Don't use for steps in a process. *(Steps need to be seen in order.)*

**HTML**

```html
<div class="cm-accordion">
  <details class="cm-accordion__item">
    <summary class="cm-accordion__summary ">How long is a walk?</summary>
    <div class="cm-accordion__panel">
      <p>Walks are 30, 45 or 60 minutes, door to door.</p>
    </div>
  </details>
  <details class="cm-accordion__item">
    <summary class="cm-accordion__summary ">Can I change my booking?</summary>
    <div class="cm-accordion__panel">
      <p>Yes, up to 24 hours before the walk, free of charge.</p>
    </div>
  </details>
  <details class="cm-accordion__item">
    <summary class="cm-accordion__summary ">What if it rains?</summary>
    <div class="cm-accordion__panel">
      <p>
        We still go out unless conditions are unsafe, and we tell you first.
      </p>
    </div>
  </details>
</div>
```

#### Breadcrumb

Shows where the current page sits in the site, and lets people step back up.

- **Level:** Molecule
- **Built from:** A list of Links separated by slashes, ending with the current page
- **Used in:** Case studies, articles, documentation
- **CSS:** `.cm-breadcrumb`

**Use breadcrumb to:**

- Pages that are two or more levels deep.
- Content with a clear hierarchy (Work > Case study).
- Help people go back up without the back button.

**Don't use it to:**

- Main navigation. Use the Nav bar.
- Switch views. Use Tabs.
- Show steps in a process.

**Anatomy**

1. Links · Every level above the current page, in the link style. 44px rows.
2. Separator · A slash, in neutral color, added by CSS so screen readers do not read it.
3. Current page · Plain semibold text, not a link, marked aria-current="page".

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Row height | 44px | `control-min-height` | Each item. Links are easy to tap. |
| Gap | 8px | `space-2` | Between items and separators. |
| Text | 14px | `0.875rem` | Links regular, current page semibold. |
| Separator | neutral color | `/` | Generated with CSS. |
| Focus ring | 2px + 2px offset | `focus-ring-width` | Around each link. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Link | Default | `text-secondary-default` |
| Link | Hover | `text-secondary-hover` |
| Current page | Text | `text-base-default` |
| Separator | Text | `text-base-neutral` |
| Focus ring | Focus | `focus-primary` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Placement | Above the page title, below the nav bar. | Same. Wraps onto a second line if it is long. |
| Long trails | Keep to four levels or fewer. | Same. Consider showing only the parent level. |
| Current page | Last item, not a link. | Same. |

**Accessibility**

- A landmark: wrap in <nav aria-label="Breadcrumb">, so it is listed separately from the main navigation.
- An ordered list: <ol>, so the order and the count are announced.
- Current page: aria-current="page" on a plain element, not a link to itself.
- Separators are decoration: added with CSS, so screen readers do not read "slash".
- Underlined links: not color alone.
- Target size: 44px rows.

**Rules**

- Mirror the real structure of the site. *(Breadcrumbs that do not match the hierarchy mislead.)*
- End with the current page, not a link. *(A link to the same page is confusing.)*
- Short labels that match the page titles. *(Recognition.)*
- Don't use on top-level pages. *(There is nothing above to go to.)*
- Don't replace the nav bar. *(It shows the path, not the whole site.)*

**HTML**

```html
<nav class="cm-breadcrumb" aria-label="Breadcrumb">
  <ol>
    <li>
      <a href="#">Home</a>
    </li>
    <li>
      <a href="#">Work</a>
    </li>
    <li>
      <span aria-current="page">Case study</span>
    </li>
  </ol>
</nav>
```

### Organisms

#### Page header

The opening of a page: its title, one supporting line and the first action.

- **Level:** Organism
- **Built from:** Optional eyebrow + h1 + text + Buttons + optional media
- **Used in:** The top of every page, once
- **CSS:** `.cm-pagehead` `.cm-pagehead--start` `.cm-pagehead--compact` `.cm-pagehead__copy` `.cm-pagehead__eyebrow` `.cm-pagehead__title` `.cm-pagehead__accent` `.cm-pagehead__text` `.cm-pagehead__actions` `.cm-pagehead__media`

**Use page header to:**

- Open a page and say what it is about.
- Offer the first action of a landing page.
- Give inner pages a consistent title, with the compact variant.

**Don't use it to:**

- Title a section inside a page. Use a heading.
- Close a page with a call to action. Use a Banner.
- Appear twice. A page has one h1.

**Anatomy**

1. Eyebrow (optional) · A short brand line and a few words of context.
2. Title · The h1, in the display style. One word may use the brand color.
3. Text · One or two sentences in text-base-neutral.
4. Actions · One primary button and at most one quiet button.
5. Media (optional) · A Media card or an image.

**Variants**

- **With media (default):** Two columns from 1024px, text first.
- **Without media:** Leave out the media. The text runs up to 65 characters.
- **Media on the left:** The same HTML. On phones the text still comes first.
- **Compact:** The headline style and less space, for inner pages.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Title | 40 to 64px | `type-display` | Compact uses type-headline, 34 to 52px. |
| Eyebrow | 14px, semibold | `type-label` | space-4 above the title. |
| Eyebrow line | 32px · 2px | `space-8 · stroke-2` | Decorative, in surface-primary-default. |
| Text | 17px | `type-body` | space-5 below the title. |
| Text width | 65ch | `measure-text` | Longest line. |
| Actions | 32px | `space-8` | Above them. space-6 between them. |
| Columns | from 1024px | `1.1fr · 0.9fr` | Text and media, centered on each other, with space-12 between them. |
| Padding | 48px · 64px | `space-12 · space-16` | Above and below: phone · from 768px. Compact: space-8. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Eyebrow | Text | `text-base-neutral` |
| Eyebrow | Line | `surface-primary-default` |
| Title | Text | `text-base-default` |
| Accent word | Text | `text-primary-default` |
| Text | Text | `text-base-neutral` |

**Behavior**

| Topic | How it works |
|---|---|
| JavaScript | None. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Layout | Two columns from 1024px, one below. | One column: text first, media after it. |
| Title | Up to 64px, with balanced lines. | 40px. Very long words break. |
| Actions | In a row. | In a row that wraps. |

**Accessibility**

- One <h1> per page, and it is this one. Use <header> inside <main>.
- The eyebrow is a <p>, not a heading.
- The accent is only color. The sentence must mean the same without it.
- Reading order: text, then media, also when the media is drawn on the left.
- Keyboard: only the buttons take focus, in the order they are read.
- Image: describe it in alt, or leave alt="" if it only decorates.

**Rules**

- One page header per page. *(Two openings compete, and a page needs a single h1.)*
- One primary action. *(It is the first thing people should do.)*
- A title of up to eight words. *(At this size a long title fills the screen.)*
- Color one word at most. *(A brand accent works because it is rare.)*
- Use compact on inner pages. *(People already know where they are; the content matters more.)*

**HTML**

```html
<header class="cm-pagehead">
  <div class="cm-pagehead__copy">
    <p class="cm-pagehead__eyebrow">Guided walks</p>
    <h1 class="cm-pagehead__title">See the <span class="cm-pagehead__accent">mountains</span> with a local guide</h1>
    <p class="cm-pagehead__text">Small groups, clear routes and a guide who knows every path.</p>
    <div class="cm-pagehead__actions">
      <a class="cm-btn cm-btn--primary" href="/dates"><span class="cm-btn__label">See the dates</span></a>
      <a class="cm-btn cm-btn--quiet" href="/how"><span class="cm-btn__label">How it works</span></a>
    </div>
  </div>
  <div class="cm-pagehead__media">
    <figure class="cm-media">
      <img class="cm-media__img" src="photo.jpg" alt="Walkers on a ridge at sunrise" width="800" height="600">
    </figure>
  </div>
</header>

<!-- inner page: compact, without media -->
<header class="cm-pagehead cm-pagehead--compact">
  <div class="cm-pagehead__copy">
    <h1 class="cm-pagehead__title">Routes</h1>
    <p class="cm-pagehead__text">Every walk, from the easiest to the hardest.</p>
  </div>
</header>
```

#### Nav bar

The bar at the top of every page: the brand, the main sections and a few tools. On a phone, it collapses behind a hamburger icon.

- **Level:** Organism
- **Built from:** Brand link + Nav links + Icon buttons (+ Hamburger icon on mobile)
- **Used in:** Every page of the site
- **CSS:** `.cm-nav` `.cm-nav__links` `.cm-nav__tools` `.cm-nav__toggle`

**Use nav bar to:**

- Move between the main sections of the site.
- Always show where you are.
- Give quick access to a few tools (search, theme).

**Don't use it to:**

- Switch views on one page. Use tabs.
- Hold more than five links. Move the rest into a page.
- Open a menu of menus. Keep it one level.

On phones the links hide behind a **hamburger icon** (`.cm-nav__toggle`, icon only, 44px, `aria-label="Open menu"`). It toggles `data-open` on `.cm-nav` and `aria-expanded`; while open, the icon turns into an X and the label becomes "Close menu". `data-label-open` and `data-label-close` on the button set those texts in any language; a name given with `aria-labelledby` or your own `aria-label` is left alone. Escape closes the menu and returns focus to the icon.

`.cm-nav__tools` sits on the right on web, and in a row under the links when the phone menu is open.

A dropdown inside the bar: put a `.cm-menu` in an `<li>` of `.cm-nav__links` and add `cm-nav__menu` to its `.cm-menu__trigger`. It looks like a nav link; on a phone the list opens in place.

Links are quiet (`text-base-neutral`, regular weight). Hover: `text-base-default` on `surface-tint`. The current page: `text-base-default`, semibold, on a `surface-wash` pill with `radius-md`. No underline, no secondary color.

**Anatomy**

1. Brand · Zilla Slab, 20px, brand color. Links home.
2. Links · 14px, 44px tall, in the neutral text color. The current page sits on a warm tinted pill (surface-wash) in darker, semibold text, and is marked aria-current="page".
3. Tools · Icon buttons on the right (search, theme). On a phone they sit in a row under the links when the menu is open.
4. Surface · surface-header (80% opaque) with a blur and a hairline bottom border. 72px tall on web, 56px on mobile.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Height | 72px web · 56px mobile | `72px · 56px` | Sticky at the top. |
| Link height | 44px | `control-min-height` | Links, the hamburger and icon buttons. |
| Link padding | 12px | `space-3` | Left and right. Gap between links: space-1. |
| Page padding | 48px · 32px · 16px | `gutter-desktop · gutter-tablet · gutter-mobile` | Desktop · tablet · phone. |
| Current marker | warm tinted pill | `surface-wash` | Darker, semibold text on a tinted fill with radius-md. No underline, no secondary color. |
| Mobile breakpoint | 768px | `breakpoint-tablet` | Below this, links collapse behind the hamburger icon. |
| Focus ring | 2px + 2px offset | `focus-ring-width` | Color focus-primary. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Bar | Surface | `surface-header` |
| Bar | Bottom border | `border-light` |
| Brand | Text | `text-primary-default` |
| Link | Default text | `text-base-neutral` |
| Link | Hover text | `text-base-default` |
| Link | Hover fill | `surface-tint` |
| Link | Current text | `text-base-default` |
| Link | Current fill | `surface-wash` |
| Hamburger | Icon | `text-base-default` |
| Hamburger | Hover fill | `surface-tint` |
| Hamburger | Open fill | `surface-wash` |
| Focus ring | Focus | `focus-primary` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Layout | Brand on the left, links in a row, tools on the right. | Brand and a hamburger icon. Links stack full width when it is open. |
| Menu | Not needed. | The hamburger has aria-expanded and a label that says Open menu or Close menu. Set data-label-open and data-label-close to write it in another language. Escape closes the menu and returns focus to it. |
| Tools | Search and theme on the right. | In a row under the links when the menu is open. A menu taller than the screen scrolls inside itself. |
| Dropdown | Add cm-nav__menu to the trigger of a Menu inside cm-nav__links. It looks like a nav link, and its list floats. | The list opens in place and pushes the links below. Escape closes the list first, then the nav. |
| Scrolling | Sticky. Content scrolls behind a blurred bar. | Same, at 56px. |

**Accessibility**

- Landmark: wrap the bar in <nav aria-label="Main">. If a page has two navs, give each a different label.
- Current page: mark it with aria-current="page". The tinted pill and the heavier weight follow that attribute, so the visual and the announcement always agree.
- Hamburger: an icon-only button with aria-label, aria-expanded and aria-controls. Escape closes the menu and focus returns to the button. If you name the button with aria-labelledby, or with your own aria-label, the script leaves that name alone.
- Skip link: put "Skip to content" before the bar so keyboard users can jump past it.
- Not color alone: the current page has a tinted pill and a heavier weight, not only a darker color.
- Target size: every link and button is at least 44px tall.

**Rules**

- Five or fewer links in the bar. *(More than five and people stop reading them.)*
- Labels are one or two words, sentence case, nouns ("Work", "About"). *(Scannable and predictable.)*
- Always mark the current page. *(Orientation.)*
- Don't hide the links behind hover. *(There is no hover on a phone.)*
- Don't use a button for navigation or a link for an action. *(Right element, right keyboard behavior.)*
- Don't nest menus inside menus. *(Hard to use on touch and with a keyboard.)*

**HTML**

```html
<nav class="cm-nav" aria-label="Main" style="position:static">
  <a class="cm-nav__brand" href="#">Camel</a>
  <button class="cm-nav__toggle" type="button" aria-expanded="false" aria-label="Open menu">
    <svg class="cm-nav__icon cm-nav__icon--open" aria-hidden="true">…</svg>
    <svg class="cm-nav__icon cm-nav__icon--close" aria-hidden="true">…</svg>
  </button>
  <ul class="cm-nav__links">
    <li>
      <a class="cm-nav__link" href="#" aria-current="page">Work</a>
    </li>
    <li>
      <a class="cm-nav__link" href="#">About</a>
    </li>
    <li>
      <a class="cm-nav__link" href="#">Writing</a>
    </li>
    <li>
      <a class="cm-nav__link" href="#">Contact</a>
    </li>
  </ul>
  <div class="cm-nav__tools">
    <button class="cm-iconbtn " type="button" aria-label="Search">
      <span style="width:var(--icon-size-md);height:var(--icon-size-md);display:block">
        <svg aria-hidden="true">…</svg>
      </span>
    </button>
    <button class="cm-iconbtn " type="button" aria-label="Switch theme">
      <span style="width:var(--icon-size-md);height:var(--icon-size-md);display:block">
        <svg aria-hidden="true">…</svg>
      </span>
    </button>
  </div>
</nav>
```

#### Section nav

Links to the sections of one long page. It sticks under the nav bar and marks where you are.

- **Level:** Organism
- **Built from:** Label + links to anchors (+ optional Menu on phones)
- **Used in:** Long pages: guides, reports, product details
- **CSS:** `.cm-sectionnav` `.cm-sectionnav__inner` `.cm-sectionnav__label` `.cm-sectionnav__links` `.cm-sectionnav__menu`

**Use section nav to:**

- Help people move inside a long page.
- Show how far they are in it.
- Let them share a link to one section.

**Don't use it to:**

- Move between pages. Use the Nav bar.
- Swap the content shown. Use Tabs.
- Serve a page with fewer than three sections. Headings are enough.

**Anatomy**

1. Bar · Full width, translucent, with a hairline below. Its content lines up with the page.
2. Label · "On this page". Hidden on phones.
3. Link · An anchor to a section, 44px tall.
4. Current link · A tinted pill with darker text.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Position | 72px · 56px | `nav-height · nav-height-mobile` | Below the nav bar, or at the top if the page has none. Change it with --cm-sectionnav-top on :root. |
| Layer | 10 | `z-sticky` | Above the content and below the nav bar. |
| Link height | 44px | `control-min-height` | min-height. |
| Link padding | 12px | `space-3` | Left and right. |
| Text | 14px, semibold | `type-label` | The same weight in every state, so links do not move. |
| Motion | 150ms | `duration-fast` | The pill and the text color fade as the section changes. |
| Room above sections | 32px | `space-8` | Added to both bars when a link jumps. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Bar | Fill | `surface-header` |
| Bar | Bottom border | `border-light` |
| Label | Text | `text-base-neutral` |
| Link | Text | `text-base-neutral` |
| Link | Hover fill | `surface-tint` |
| Link | Current text | `text-base-default` |
| Link | Current fill | `surface-wash` |
| Focus ring | Focus | `focus-primary` |

**Behavior**

| Topic | How it works |
|---|---|
| Start it | initSectionNav(), or initAll(). Calling it again is safe. |
| What it does | Marks the link of the section in view with aria-current="true", and scrolls the bar so that link is visible. |
| Attributes | data-cm-section-label on an element inside the menu trigger shows the name of the current section. |
| Offset | --cm-sectionnav-top on :root, for a header of your own height. With cm-nav on the page, or with no header, it is already right. |
| Events | None. |
| Without JavaScript | The links jump to their sections. No section is marked. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Label | Visible. | Hidden, to leave room for the links. |
| Links | In a row. If they do not fit, the bar scrolls sideways. | The bar scrolls sideways; the page does not. |
| More than seven sections | The row scrolls. | Add a Menu with cm-menu--block inside cm-sectionnav__menu. It replaces the links on phones. |
| Jumping | The section stops below both bars. | Same. |

**Accessibility**

- Landmark: a <nav> with its own aria-label, different from the one in the nav bar.
- Links to real anchors: each href is the id of a section, and each section has a heading with the same words.
- Current section: aria-current="true". It shows as a filled pill with darker text, like the nav bar. In high contrast mode the pill gets a border.
- Keyboard: Tab goes through the links, Enter jumps. A link that takes focus scrolls into view.
- Not announced while scrolling: the mark changes in silence, so it does not interrupt reading.
- Reduced motion: the bar moves without animation.

**Rules**

- Three to seven sections. *(Fewer do not need it; more are hard to scan.)*
- Use the words of the headings. *(People check that they arrived in the right place.)*
- One per page, right after the page header. *(Two sticky bars are already a lot of screen.)*
- Don't mix links to other pages. *(Everything here stays on the page.)*
- Don't use it instead of Tabs. *(All the content is on the page; nothing is hidden.)*

**HTML**

```html
<nav class="cm-sectionnav" aria-label="On this page">
  <div class="cm-page cm-sectionnav__inner">
    <p class="cm-sectionnav__label">On this page</p>
    <ul class="cm-sectionnav__links" role="list">
      <li><a href="#overview">Overview</a></li>
      <li><a href="#routes">Routes</a></li>
      <li><a href="#prices">Prices</a></li>
    </ul>
  </div>
</nav>
<main class="cm-page">
  <section id="overview"><h2 class="type-title">Overview</h2></section>
  <section id="routes"><h2 class="type-title">Routes</h2></section>
  <section id="prices"><h2 class="type-title">Prices</h2></section>
</main>
<script type="module">
  import { initSectionNav } from "camel-design-system/behavior";
  initSectionNav(); // or initAll()
</script>

<!-- more than seven sections: add this before the <ul>, and call initAll(). It replaces the links on phones -->
<div class="cm-sectionnav__menu">
  <div class="cm-menu cm-menu--block">
    <button class="cm-menu__trigger" type="button" aria-expanded="false" aria-controls="sections-list">
      <span data-cm-section-label>On this page</span>
      <svg class="cm-menu__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
    </button>
    <ul class="cm-menu__list" id="sections-list" hidden>
      <li><a class="cm-menu__item" href="#overview">Overview</a></li>
      <li><a class="cm-menu__item" href="#routes">Routes</a></li>
      <li><a class="cm-menu__item" href="#prices">Prices</a></li>
    </ul>
  </div>
</div>
```

#### Footer

The end of every page: whose site it is, how to get in touch and the links people look for last.

- **Level:** Organism
- **Built from:** Brand + optional text and year + one or more groups of Links
- **Used in:** Every page of the site
- **CSS:** `.cm-footer` `.cm-footer--columns` `.cm-footer__inner` `.cm-footer__brand` `.cm-footer__name` `.cm-footer__text` `.cm-footer__note` `.cm-footer__group` `.cm-footer__title` `.cm-footer__links`

**Use footer to:**

- Close every page of a site in the same way.
- Give contact details and legal links a fixed place.
- Offer a second way to the main pages.

**Don't use it to:**

- Hold the main call to action. Put a Banner above it.
- Hide information people need earlier.
- Close a card or a dialog. Those have their own actions.

**Anatomy**

1. Name · The site name or logo, in the brand style. Links home.
2. Text (optional) · One line about the site.
3. Note (optional) · The year and the owner.
4. Group title · Names the links below it, in the label style.
5. Links · Links in body-small. External ones carry their icon.

**Variants**

- **Default:** Links in a row that wraps. For one or two short groups.
- **Columns:** Links in a vertical list. For several groups.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Padding | 48px | `space-12` | Above and below. The sides come from cm-page. |
| Top border | 1px | `border-width` | border-light. |
| Name | 20px | `type-brand` | Zilla Slab semibold, as in the Nav bar. |
| Text, note and links | 14px | `type-body-small` | The text is at most measure-compact wide. |
| Group title | 14px, semibold | `type-label` | space-2 above its links. |
| Links gap | 16px · 8px | `space-4 · space-2` | Between links in a row · between rows. |
| Block gap | 32px · 48px | `space-8 · space-12` | Between the brand and the groups · from 1024px. |
| Link height | 26px, at least 24px | `hit-target-floor` | With the padding of cm-link. |
| Breakpoint | 768px | `breakpoint-tablet` | From here the groups sit on the right. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Footer | Top border | `border-light` |
| Name | Text | `text-primary-default` |
| Text and note | Text | `text-base-neutral` |
| Group title | Text | `text-base-default` |
| Link | Text | `text-secondary-default` |
| Focus ring | Focus | `focus-primary` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Layout | Brand on the left, groups on the right, aligned at the bottom. Columns align at the top. | Stacked: brand first, then each group. |
| Links | In a row that wraps, or in a vertical list with cm-footer--columns. | Same. |
| Many groups | The ones that do not fit move to a new row. | One below the other. |
| Scripts | None. It works without JavaScript. | Same. |

**Accessibility**

- Landmark: use <footer> as a direct child of the page, outside <main>, so screen readers announce it as the footer of the site.
- Navigation: when a group links to pages of the site, make it <nav class="cm-footer__group" aria-label="Footer">. Contact and social links do not need a <nav>.
- Lists: keep role="list" on the links, because Safari drops the list when bullets are hidden.
- External links: the icon is decorative. If a link opens a new tab, say so in its text or its aria-label.
- Logo: if the name is an image, give it an alt with the site name.
- Target size: every link is at least 24px tall, with space around it.

**Rules**

- The same footer on every page. *(People learn where it is once.)*
- Group links by topic, and give each group a title. *(A long list without titles cannot be scanned.)*
- No buttons. *(The main action goes in a Banner above.)*
- Keep the year current. *(An old year makes a site look abandoned.)*
- Links say where they go: "Email", "Privacy". *(They are read out of context.)*

**HTML**

```html
<footer class="cm-footer">
  <div class="cm-page cm-footer__inner">
    <div class="cm-footer__brand">
      <a class="cm-footer__name" href="#">Site name</a>
      <p class="cm-footer__text">One line about what this site is for.</p>
      <p class="cm-footer__note">© 2026 Site name</p>
    </div>
    <div class="cm-footer__group">
      <p class="cm-footer__title">Contact</p>
      <ul class="cm-footer__links" role="list">
        <li>
          <a class="cm-link" href="#">Email</a>
        </li>
        <li>
          <a class="cm-link" href="#">Phone</a>
        </li>
        <li>
          <a class="cm-link" href="#">
            LinkedIn
            <span class="cm-link__icon">
              <svg aria-hidden="true">…</svg>
            </span>
          </a>
        </li>
      </ul>
    </div>
  </div>
</footer>
```

#### Feature

One item told with images and words: a project, a product or a place.

- **Level:** Organism
- **Built from:** One to three images + short fact + title + text + Tags + Button
- **Used in:** Portfolios, product pages, lists of a few highlights
- **CSS:** `.cm-feature` `.cm-feature--end` `.cm-feature__gallery` `.cm-feature__img` `.cm-feature__copy` `.cm-feature__meta` `.cm-feature__title` `.cm-feature__text` `.cm-feature__tags` `.cm-feature__actions`

**Use feature to:**

- Present a few items that deserve space.
- Show a project with its images and tags.
- Alternate items down a page, image left and right.

**Don't use it to:**

- List many items. Use Cards or Nav cards.
- Show one image with a caption. Use a Media card.
- Open the page. Use a Page header.

**Anatomy**

1. Images · One large and up to two small ones.
2. Short fact (optional) · A date, a size, a category.
3. Title · A heading with the link.
4. Text · One or two sentences.
5. Tags (optional) · Up to four.
6. Action · One button.

**Variants**

- **Images first (default):** Images on the left.
- **Images on the right:** The same HTML. Alternate it down a page.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Columns | from 1024px | `1.1fr · 0.9fr` | Images and text, centered on each other. |
| Gap | 24px · 48px | `space-6 · space-12` | Stacked · side by side. |
| Gallery shape | 4 / 3 | `ratio-media` | Change it with --cm-media-ratio. |
| Gallery gap | 12px | `space-3` | Between images. |
| Image radius | 12px | `radius-lg` |  |
| Title | 22 to 30px | `type-title` | Zilla Slab semibold. |
| Text | 16px | `type-body-compact` | At most measure-text wide. |
| Action | 24px | `space-6` | Above the button. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Short fact | Text | `text-base-neutral` |
| Title | Text | `text-base-default` |
| Text | Text | `text-base-neutral` |
| Image | Border | `border-light` |
| Image | Fill while it loads | `surface-wash` |
| Focus ring | Focus | `focus-primary` |

**Behavior**

| Topic | How it works |
|---|---|
| JavaScript | None. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Layout | Two columns from 1024px. | One column, images first. |
| Images | Cropped to fill their frame. They grow 4% on hover, over duration-slow. | Cropped to fill their frame. No hover. |
| The whole item as a link | Put it in a card: cm-card cm-card--link cm-feature. The title link covers the card, and the card lifts on hover. | Same, without the hover. |

**Accessibility**

- Element: an <article>, because each item stands on its own.
- Title: a heading of the level that follows the page, with the link inside.
- Images: an alt for each one, or alt="" for those that add nothing new.
- Button text says what opens ("See the route"), so it makes sense out of context.
- Reading order: images, then text, in both variants.
- Keyboard: two stops, the title and the button.

**Rules**

- Three or four features per page. *(They work because they are few.)*
- One action. *(A second button splits the attention.)*
- The large image is the one that explains the item. *(It is the only one people surely see.)*
- Up to four tags. *(More tags are noise.)*
- Alternate sides only when there are several. *(A single one reads best with the image first.)*

**HTML**

```html
<article class="cm-feature">
  <div class="cm-feature__gallery">
    <img class="cm-feature__img" src="photo.jpg" alt="The trail at sunrise" width="800" height="600">
    <img class="cm-feature__img" src="photo.jpg" alt="The lake below the summit" width="800" height="600">
    <img class="cm-feature__img" src="photo.jpg" alt="The forest path" width="800" height="600">
  </div>
  <div class="cm-feature__copy">
    <p class="cm-feature__meta">6 km · 3 hours</p>
    <h3 class="cm-feature__title"><a href="/north-trail">The north trail</a></h3>
    <p class="cm-feature__text">A steady climb through the forest, with a wide view at the top.</p>
    <ul class="cm-feature__tags" role="list">
      <li class="cm-tag">Forest</li>
      <li class="cm-tag">Views</li>
    </ul>
    <div class="cm-feature__actions">
      <a class="cm-btn cm-btn--secondary" href="/north-trail"><span class="cm-btn__label">See the route</span></a>
    </div>
  </div>
</article>

<!-- images on the right: the same HTML with cm-feature--end -->
<article class="cm-feature cm-feature--end">
  <div class="cm-feature__gallery">
    <img class="cm-feature__img" src="photo.jpg" alt="A lake between two hills" width="800" height="600">
  </div>
  <div class="cm-feature__copy">
    <h3 class="cm-feature__title"><a href="/lake">The lake walk</a></h3>
    <p class="cm-feature__text">Flat, short and good for a first walk.</p>
  </div>
</article>
```

#### Dialog

A window that interrupts the page to ask for a decision or a short answer. Use it sparingly.

- **Level:** Organism
- **Built from:** Close icon button + Title + Text + Actions (Buttons), on a backdrop
- **Used in:** Confirmations, short forms, warnings before a destructive action
- **CSS:** `.cm-dialog` `.cm-dialog--modal` `.cm-dialog__title` `.cm-dialog__text` `.cm-dialog__actions`

**Use dialog to:**

- Confirm an action that is hard to undo.
- Ask for one short piece of input that blocks what comes next.
- Warn about something before the user continues.

**Don't use it to:**

- Show information. Use an Alert in the page.
- Show long content or a whole form. Use a page.
- Ask for something the user did not expect or trigger.

Use a native `<dialog class="cm-dialog cm-dialog--modal">` opened with `showModal()`, so focus is trapped and Escape closes it. Width: 400px on tablet and desktop; on phones the screen width minus 16px each side, with the action buttons stacked full width (primary on top). Padding `space-6`, title 24px, `radius-xl`, `shadow-large`, a 60% black backdrop.

**Anatomy**

1. Close button · An icon button in the top right corner. Always present.
2. Title · Zilla Slab, 24px. A question or a short statement of what is being decided.
3. Text · One or two sentences, neutral color. The consequence.
4. Actions · Right aligned on web, stacked on a phone. The main action is last.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Width | 400px | `400px` | Tablets and desktops. On a phone it takes the screen width with a 16px gutter on each side. |
| Padding | 24px | `space-6` | All sides. Gap between parts: space-4. |
| Radius | 16px | `radius-xl` | Large surfaces. |
| Shadow | — | `shadow-large` | Overlays are the only place for the large shadow. |
| Border | 1px | `border-width` | border-light. |
| Backdrop | 60% black | `black-900 · 60%` | Darkens the page behind. |
| Close button | 44px | `control-min-height` | Icon button, space-3 from the corner. |
| Motion | 300ms | `duration-base` | The panel fades in and rises 16px while the backdrop darkens. It leaves in duration-fast. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Dialog | Fill | `surface-component` |
| Dialog | Border | `border-light` |
| Title | Text | `text-base-default` |
| Text | Body | `text-base-neutral` |
| Backdrop | Overlay | `black-900` |
| Focus ring | Focus | `focus-primary` |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Opening | Opens centered over a darkened backdrop. Focus moves into the dialog. | Same, with a margin of space-4 on each side. |
| Actions | Right aligned. Main action last. | Stacked, full width. The main action on top. |
| Closing | Esc, the close button, or either action. Focus returns to the button that opened it. | Same. Swipe-to-close is not provided. |
| Page behind | Inert and not scrollable while open (handled by the native dialog). | Same. |
| Height | Scrolls inside if the content is taller than the screen. | Same. |

**Accessibility**

- Use the native <dialog> and showModal(): it traps focus, makes the page behind inert and closes on Esc.
- Name it: aria-labelledby points to the title, aria-describedby to the text.
- Focus goes in, then back: move focus to the first control (or the safest action) on open, and return it to the opener on close.
- Always a close button, plus a clear cancel action.
- The main action is clear: a primary Button with a specific label ("Cancel booking"), not "OK".
- No dialog from nowhere: only open one in response to something the user did.

**Rules**

- Use only for decisions or short input that blocks the next step. *(Every dialog interrupts.)*
- A question or statement as the title, with a specific action label. *("Cancel booking" beats "OK".)*
- The safest action is the easiest to reach. *(Prevents mistakes.)*
- Never stack dialogs. *(Confusing and hard to escape.)*
- Don't put long content or forms in a dialog. *(Use a page.)*
- Never open one automatically on load. *(It blocks people before they have done anything.)*

**HTML**

```html
<div class="cm-dialog" role="dialog" aria-labelledby="id-title" aria-describedby="id-text">
  <button class="cm-iconbtn cm-dialog__close" type="button" aria-label="Close">
    <span style="width:var(--icon-size-md);height:var(--icon-size-md);display:block">
      <svg aria-hidden="true">…</svg>
    </span>
  </button>
  <h3 class="cm-dialog__title" id="id-title">Cancel this booking?</h3>
  <p class="cm-dialog__text" id="id-text">
    You can rebook any time. We will send a confirmation to your email.
  </p>
  <div class="cm-dialog__actions">
    <button class="cm-btn cm-btn--ghost" type="button">
      <span class="cm-btn__label">Keep booking</span>
    </button>
    <button class="cm-btn cm-btn--primary" type="button">
      <span class="cm-btn__label">Cancel booking</span>
    </button>
  </div>
</div>
```

### Charts

Charts live in their own files, so a page without charts loads nothing. They are HTML and CSS: every value is a custom property, `style="--value:63"`, from 0 to 100. Everything shows without JavaScript; `initCharts()` only adds the entrance animation.

```js
import "camel-design-system/styles.css";
import "camel-design-system/charts.css";
import { initCharts } from "camel-design-system/charts"; // optional
initCharts();
```

| The data | Use |
|---|---|
| Categories without an order, from most to least | Bar list |
| The same categories in two groups | Bar list, comparison |
| Ranges in order, such as age | Column chart |
| Parts of a whole in order, such as never to always | Stacked bar |
| A share people should feel, such as 7 of 10 | Unit chart |
| Few cases by group and range | Unit matrix |
| One number | Stat, not a chart |

- The title says what the chart shows, not the conclusion. The note always gives the size of the sample.
- Color never works alone: a legend and visible labels go with it, and every chart has its data in a table.
- A stacked bar has up to five ordered groups, plus "Other" in `chart-rest`, always last. For more than two groups without an order, use a Bar list.
- Charts are brown. One group uses `chart-1`, the primary brown; a second group uses `chart-2`, a very dark brown in light and a very light one in dark; ordered answers use `chart-seq-1` to `chart-seq-5`. Never green or blue in a chart: olive is for supporting actions, and green and blue report a status.
- Use `chart-1` and `chart-2` for the same group in every chart of a page. Text uses text tokens, never the color of a series.
- If rounded percentages do not add up to 100, say so in a note.

#### Chart frame

The frame every chart shares: what it shows, how many answers it has, the chart, and its data as text.

- **Level:** Organism
- **Built from:** Card + title and note + Legend + chart + remark + Accordion with a table
- **Used in:** Reports, survey results, dashboards
- **CSS:** `.cm-chart` `.cm-chart__note` `.cm-chart__table`

**Use chart frame to:**

- Hold any of the five charts.
- Give a chart its title, sample and data.
- Keep charts equal across a report.

**Don't use it to:**

- Show one number. Use a Stat.
- List facts about one thing. Use a Description list.
- Hold a table on its own. A chart frame promises a chart.

**Anatomy**

1. Title · What the chart shows. Not the conclusion.
2. Note · The size of the sample, always.
3. Legend · Only with two groups or more.
4. Chart · One of the five.
5. Data · The same values in a table, inside an Accordion.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Frame | Card | `cm-card` | Its padding, border and radius. |
| Gap | 20px | `space-5` | Between parts. |
| Title | 17px, semibold | `type-body` | In the sans family, so the chart leads. |
| Note and remark | 14px | `type-body-small` |  |
| Table text | 14px | `type-body-small` | Tabular figures. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Title | Text | `text-base-default` |
| Note | Text | `text-base-neutral` |
| Table | Lines | `chart-rule` |
| Frame | Fill | `surface-component` |
| Frame | Border | `border-light` |

**Behavior**

| Topic | How it works |
|---|---|
| Start it | Optional: initCharts() from camel-design-system/charts. Calling it again is safe. |
| What it does | Plays the entrance once, when the chart comes into view. It animates only transform and opacity. |
| Attributes | data-cm-chart="off" on the chart keeps it still. |
| Events | None. |
| Without JavaScript, with reduced motion, or in print | The chart shows complete. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Width | Fills its column. Each chart changes its layout by its own width, not by the window. | Full width. |
| Print | Colors are exact, and a chart is never cut between two pages. | Same. |

**Accessibility**

- Element: a <figure> with its title in <figcaption>.
- The data in text: a table in an Accordion. It helps everyone, not only people who use a screen reader.
- Drawn parts are hidden with aria-hidden="true". Labels and values stay readable.
- Heading level: use the one that follows the page.
- Never only in title: a tooltip does not exist on a phone or with a keyboard.

**Rules**

- The title says what is shown: "Age of the people who answered". *(A conclusion belongs in the text around it, where it can be argued.)*
- Always give the sample. *(60% of 5 people is 3 people.)*
- Say when percentages do not add up to 100. *(People do add them.)*
- One question per chart. *(Two questions need two charts.)*
- The same color for the same group on the whole page. *(People remember colors, not legends.)*

**HTML**

```html
<figure class="cm-card cm-chart">
  <figcaption class="cm-chart-header">
    <h3 class="cm-chart-header__title">How people get to work</h3>
    <p class="cm-chart-header__note">47 answers</p>
  </figcaption>
  <ul class="cm-barlist" role="list">
    <li class="cm-barrow">
      <span class="cm-chart-label">Walk</span>
      <span class="cm-bar cm-bar--1" style="--value:64" aria-hidden="true"></span>
      <span class="cm-barrow__figures">
        <span class="cm-chart-value">64%</span>
        <span class="cm-barrow__count">30</span>
      </span>
    </li>
    <li class="cm-barrow">
      <span class="cm-chart-label">Bus</span>
      <span class="cm-bar cm-bar--1" style="--value:19" aria-hidden="true"></span>
      <span class="cm-barrow__figures">
        <span class="cm-chart-value">19%</span>
        <span class="cm-barrow__count">9</span>
      </span>
    </li>
    <li class="cm-barrow">
      <span class="cm-chart-label">Bicycle</span>
      <span class="cm-bar cm-bar--1" style="--value:11" aria-hidden="true"></span>
      <span class="cm-barrow__figures">
        <span class="cm-chart-value">11%</span>
        <span class="cm-barrow__count">5</span>
      </span>
    </li>
    <li class="cm-barrow">
      <span class="cm-chart-label">Car</span>
      <span class="cm-bar cm-bar--1" style="--value:6" aria-hidden="true"></span>
      <span class="cm-barrow__figures">
        <span class="cm-chart-value">6%</span>
        <span class="cm-barrow__count">3</span>
      </span>
    </li>
  </ul>
  <div class="cm-accordion">
    <details class="cm-accordion__item">
      <summary class="cm-accordion__summary">See the data</summary>
      <div class="cm-accordion__panel">
        <table class="cm-chart__table">
          <thead>
            <tr>
              <th scope="col">Way</th>
              <th scope="col">Percent</th>
              <th scope="col">Answers</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Walk</th>
              <td>64%</td>
              <td>30</td>
            </tr>
            <tr>
              <th scope="row">Bus</th>
              <td>19%</td>
              <td>9</td>
            </tr>
            <tr>
              <th scope="row">Bicycle</th>
              <td>11%</td>
              <td>5</td>
            </tr>
            <tr>
              <th scope="row">Car</th>
              <td>6%</td>
              <td>3</td>
            </tr>
          </tbody>
        </table>
      </div>
    </details>
  </div>
</figure>
```

#### Bar list

Categories compared by length, one bar per row, with an optional second group.

- **Level:** Organism
- **Built from:** Bar rows: label + bar + percent + count
- **Used in:** Survey answers, rankings, results by category
- **CSS:** `.cm-barlist` `.cm-barlist--compare` `.cm-barrow` `.cm-barrow__figures` `.cm-barrow__count` `.cm-barrow__pair` `.cm-barrow__line` `.cm-barrow__group`

**Use bar list to:**

- Compare categories without an order.
- Show many categories, or long names.
- Compare the same categories in two groups.

**Don't use it to:**

- Show ranges in order, such as age. Use a Column chart.
- Show ordered parts of a whole. Use a Stacked bar.
- Compare three groups or more. Use one chart per group.

**Anatomy**

1. Label · The category.
2. Bar · From 0 to 100, on a track.
3. Percent · Always visible.
4. Count (optional) · How many answers.

**Variants**

- **One group (default):** One color. Sort from most to least.
- **Comparison:** Two bars per row, each with the name of its group. A Badge can carry the difference.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Bar | 12px | `space-3` | Height, with radius-sm. |
| Between rows | 16px · 20px | `space-4 · space-5` | One group · comparison. |
| Label column | 8rem to 12rem | `label-column-min · label-column-max` | 30% of the chart between those limits, from 480px of chart width. |
| Figures column | 5.5rem | `chart-figures` | At least this wide, so bars line up. |
| Values | 14px, semibold | `type-label` | Lining, tabular figures. |
| Value | 0 to 100 | `--value` | On each cm-bar. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Bar | First group | `chart-1` |
| Bar | Second group | `chart-2` |
| Track | Fill | `chart-track` |
| Percent and label | Text | `text-base-default` |
| Count and group name | Text | `text-base-neutral` |

**Behavior**

| Topic | How it works |
|---|---|
| Start it | Optional: initCharts() from camel-design-system/charts. Calling it again is safe. |
| What it does | Plays the entrance once, when the chart comes into view. It animates only transform and opacity. |
| Attributes | data-cm-chart="off" on the chart keeps it still. |
| Events | None. |
| Without JavaScript, with reduced motion, or in print | The chart shows complete. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Row | Label, bar and figures in one line, from 480px of chart width. | The label and the figures go above the bar. |
| Comparison | The badge sits on the right. If one row has it, every row keeps the room, so all the bars share one scale. | The badge sits beside the label. |

**Accessibility**

- Element: a list, one item per category. Each one reads "Walk, 64%, 30".
- Bars are hidden with aria-hidden; the text has everything.
- Comparison: each bar has the name of its group in words, not only its color.
- Color blindness: the two browns differ by lightness, over 3:1, so they stay apart in every type and in black and white.
- Keep role="list", because Safari drops the list when bullets are hidden.

**Rules**

- Sort from most to least, unless the categories have an order. *(The ranking is what people look for.)*
- "Other" goes last, in chart-rest. *(It is not a category.)*
- Always from zero. *(A cut bar exaggerates the difference.)*
- One color for one group. *(Color without meaning makes people look for one.)*
- Up to about ten rows. *(Join the rest in "Other".)*

**HTML**

```html
<figure class="cm-card cm-chart">
  <figcaption class="cm-chart-header">
    <h3 class="cm-chart-header__title">How people get to work</h3>
    <p class="cm-chart-header__note">47 answers</p>
  </figcaption>
  <ul class="cm-barlist" role="list">
    <li class="cm-barrow">
      <span class="cm-chart-label">Walk</span>
      <span class="cm-bar cm-bar--1" style="--value:64" aria-hidden="true"></span>
      <span class="cm-barrow__figures">
        <span class="cm-chart-value">64%</span>
        <span class="cm-barrow__count">30</span>
      </span>
    </li>
    <li class="cm-barrow">
      <span class="cm-chart-label">Bus</span>
      <span class="cm-bar cm-bar--1" style="--value:19" aria-hidden="true"></span>
      <span class="cm-barrow__figures">
        <span class="cm-chart-value">19%</span>
        <span class="cm-barrow__count">9</span>
      </span>
    </li>
    <li class="cm-barrow">
      <span class="cm-chart-label">Bicycle</span>
      <span class="cm-bar cm-bar--1" style="--value:11" aria-hidden="true"></span>
      <span class="cm-barrow__figures">
        <span class="cm-chart-value">11%</span>
        <span class="cm-barrow__count">5</span>
      </span>
    </li>
    <li class="cm-barrow">
      <span class="cm-chart-label">Car</span>
      <span class="cm-bar cm-bar--1" style="--value:6" aria-hidden="true"></span>
      <span class="cm-barrow__figures">
        <span class="cm-chart-value">6%</span>
        <span class="cm-barrow__count">3</span>
      </span>
    </li>
  </ul>
  <div class="cm-accordion">
    <details class="cm-accordion__item">
      <summary class="cm-accordion__summary">See the data</summary>
      <div class="cm-accordion__panel">
        <table class="cm-chart__table">
          <thead>
            <tr>
              <th scope="col">Way</th>
              <th scope="col">Percent</th>
              <th scope="col">Answers</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Walk</th>
              <td>64%</td>
              <td>30</td>
            </tr>
            <tr>
              <th scope="row">Bus</th>
              <td>19%</td>
              <td>9</td>
            </tr>
            <tr>
              <th scope="row">Bicycle</th>
              <td>11%</td>
              <td>5</td>
            </tr>
            <tr>
              <th scope="row">Car</th>
              <td>6%</td>
              <td>3</td>
            </tr>
          </tbody>
        </table>
      </div>
    </details>
  </div>
</figure>

<!-- comparison -->
<ul class="cm-legend" role="list">
  <li>
    <span class="cm-swatch cm-swatch--1" aria-hidden="true"></span>
    Adults
  </li>
  <li>
    <span class="cm-swatch cm-swatch--2" aria-hidden="true"></span>
    Students
  </li>
</ul>
<ul class="cm-barlist cm-barlist--compare" role="list">
  <li class="cm-barrow">
    <span class="cm-chart-label">Walk</span>
    <div class="cm-barrow__pair">
      <div class="cm-barrow__line">
        <span class="cm-barrow__group">Adults</span>
        <span class="cm-bar cm-bar--1" style="--value:58" aria-hidden="true"></span>
        <span class="cm-chart-value">58%</span>
      </div>
      <div class="cm-barrow__line">
        <span class="cm-barrow__group">Students</span>
        <span class="cm-bar cm-bar--2" style="--value:70" aria-hidden="true"></span>
        <span class="cm-chart-value">70%</span>
      </div>
    </div>
    <span class="cm-badge">+12 points</span>
  </li>
  <li class="cm-barrow">
    <span class="cm-chart-label">Bus</span>
    <div class="cm-barrow__pair">
      <div class="cm-barrow__line">
        <span class="cm-barrow__group">Adults</span>
        <span class="cm-bar cm-bar--1" style="--value:25" aria-hidden="true"></span>
        <span class="cm-chart-value">25%</span>
      </div>
      <div class="cm-barrow__line">
        <span class="cm-barrow__group">Students</span>
        <span class="cm-bar cm-bar--2" style="--value:13" aria-hidden="true"></span>
        <span class="cm-chart-value">13%</span>
      </div>
    </div>
  </li>
</ul>
```

#### Column chart

Ranges in order, such as ages or prices, as columns side by side.

- **Level:** Organism
- **Built from:** Columns: value + column + label
- **Used in:** Age groups, price ranges, results by period
- **CSS:** `.cm-columnchart` `.cm-columnchart__columns` `.cm-column` `.cm-column__plot` `.cm-column__fill`

**Use column chart to:**

- Show how something spreads over ranges in order.
- Show a few periods, such as years.
- Let people see the shape: where it rises and falls.

**Don't use it to:**

- Compare categories without an order. Use a Bar list.
- Show more than six columns. Use a Bar list.
- Show parts of a whole in one line. Use a Stacked bar.

**Anatomy**

1. Value · On top of its column.
2. Column · Grows from the baseline.
3. Label · The range, below.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Height | 14rem | `chart-height` | Of the plot, with the value included. |
| Column | 48px | `space-12` | At most. Rounded only at the top. |
| Gap | 4px · 12px | `space-1 · space-3` | Under 480px of chart width · above. The baseline does not break. |
| Label | 14px · 12px | `type-body-small · type-chart-small` | 12px only under 480px of chart width. |
| Value | 0 to 100 | `--value` | On each cm-column. |
| Top of the scale | 100 | `--max` | On the list. Use a round number above the highest value. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Column | Fill | `chart-1` |
| Baseline | Line | `chart-rule` |
| Value and label | Text | `text-base-default` |

**Behavior**

| Topic | How it works |
|---|---|
| Start it | Optional: initCharts() from camel-design-system/charts. Calling it again is safe. |
| What it does | Plays the entrance once, when the chart comes into view. It animates only transform and opacity. |
| Attributes | data-cm-chart="off" on the chart keeps it still. |
| Events | None. |
| Without JavaScript, with reduced motion, or in print | The chart shows complete. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Columns | Share the width, up to 48px each. | Thinner, with 12px labels. Words are never cut. |

**Accessibility**

- Element: a list in the order of the ranges. Each item reads "13%, 18–24".
- The column is hidden with aria-hidden.
- Values are always visible, so nobody reads them off an axis.
- Labels do not turn or shrink below 12px.

**Rules**

- Keep the natural order. *(Sorting by size destroys the shape.)*
- Start at zero, always. *(A cut axis makes small differences look large.)*
- Three to six columns. *(On a phone, more than six do not leave room for the labels.)*
- Short labels: "18–24", "55+". *(They sit in a narrow column.)*
- Ranges of the same width. *(If one is wider, say so in a note.)*

**HTML**

```html
<figure class="cm-card cm-chart">
  <figcaption class="cm-chart-header">
    <h3 class="cm-chart-header__title">Age of the people who answered</h3>
    <p class="cm-chart-header__note">47 answers</p>
  </figcaption>
  <div class="cm-columnchart">
    <ul class="cm-columnchart__columns" role="list" style="--max:40">
      <li class="cm-column cm-column--1" style="--value:13">
        <span class="cm-column__plot">
          <span class="cm-chart-value">13%</span>
          <span class="cm-column__fill" aria-hidden="true"></span>
        </span>
        <span class="cm-chart-label">18–24</span>
      </li>
      <li class="cm-column cm-column--1" style="--value:36">
        <span class="cm-column__plot">
          <span class="cm-chart-value">36%</span>
          <span class="cm-column__fill" aria-hidden="true"></span>
        </span>
        <span class="cm-chart-label">25–34</span>
      </li>
      <li class="cm-column cm-column--1" style="--value:26">
        <span class="cm-column__plot">
          <span class="cm-chart-value">26%</span>
          <span class="cm-column__fill" aria-hidden="true"></span>
        </span>
        <span class="cm-chart-label">35–44</span>
      </li>
      <li class="cm-column cm-column--1" style="--value:17">
        <span class="cm-column__plot">
          <span class="cm-chart-value">17%</span>
          <span class="cm-column__fill" aria-hidden="true"></span>
        </span>
        <span class="cm-chart-label">45–54</span>
      </li>
      <li class="cm-column cm-column--1" style="--value:9">
        <span class="cm-column__plot">
          <span class="cm-chart-value">9%</span>
          <span class="cm-column__fill" aria-hidden="true"></span>
        </span>
        <span class="cm-chart-label">55+</span>
      </li>
    </ul>
  </div>
  <p class="cm-chart__note">Percentages are rounded and add up to 101.</p>
  <div class="cm-accordion">
    <details class="cm-accordion__item">
      <summary class="cm-accordion__summary">See the data</summary>
      <div class="cm-accordion__panel">
        <table class="cm-chart__table">
          <thead>
            <tr>
              <th scope="col">Age</th>
              <th scope="col">Percent</th>
              <th scope="col">Answers</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">18–24</th>
              <td>13%</td>
              <td>6</td>
            </tr>
            <tr>
              <th scope="row">25–34</th>
              <td>36%</td>
              <td>17</td>
            </tr>
            <tr>
              <th scope="row">35–44</th>
              <td>26%</td>
              <td>12</td>
            </tr>
            <tr>
              <th scope="row">45–54</th>
              <td>17%</td>
              <td>8</td>
            </tr>
            <tr>
              <th scope="row">55+</th>
              <td>9%</td>
              <td>4</td>
            </tr>
          </tbody>
        </table>
      </div>
    </details>
  </div>
</figure>
```

#### Stacked bar

The parts of a whole in one bar, or in several bars that share a legend.

- **Level:** Organism
- **Built from:** Stack rows: name + total + segments
- **Used in:** Agreement scales, frequency, yes or no answers
- **CSS:** `.cm-stacked` `.cm-stackrow` `.cm-stackrow__head` `.cm-stackrow__total` `.cm-stackrow__bar` `.cm-seg` `.cm-seg__value`

**Use stacked bar to:**

- Show ordered answers, from never to always.
- Split a whole in two, plus "Don't know".
- Compare the same split in several rows.

**Don't use it to:**

- Show three groups or more without an order. Use a Bar list.
- Compare the middle parts exactly. Use a Bar list.
- Show parts that do not make a whole. Use a Bar list.

**Anatomy**

1. Legend · In the order of the bar.
2. Name · What the row is.
3. Total · The size of its sample.
4. Segment · One part, with its percent where it fits.

**Variants**

- **Ordered scale:** Up to five steps, light to dark. In dark mode, dark to light.
- **Two groups and the rest:** chart-1, chart-2 and chart-rest.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Height | 40px | `space-10` | Room for the percent. |
| Gap | 2px | `space-0.5` | Between segments, so two steps never touch. |
| Radius | 4px | `radius-sm` | Only at both ends of the bar. |
| Between rows | 16px | `space-4` |  |
| Percent | 14px, semibold | `type-label` | Hidden when it does not fit, at about 14% on a phone. |
| Value | 0 to 100 | `--value` | On each cm-seg. Leave out the parts with zero. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Scale | Step 1, the lowest | `chart-seq-1` |
| Scale | Step 2 | `chart-seq-2` |
| Scale | Step 3 | `chart-seq-3` |
| Scale | Step 4 | `chart-seq-4` |
| Scale | Step 5, the highest | `chart-seq-5` |
| First group | Fill | `chart-1` |
| Second group | Fill | `chart-2` |
| Rest | Fill | `chart-rest` |
| Light steps | Outline | `border-strong` |

**Behavior**

| Topic | How it works |
|---|---|
| Start it | Optional: initCharts() from camel-design-system/charts. Calling it again is safe. |
| What it does | Plays the entrance once, when the chart comes into view. It animates only transform and opacity. |
| Attributes | data-cm-chart="off" on the chart keeps it still. |
| Events | None. |
| Without JavaScript, with reduced motion, or in print | The chart shows complete. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Row | Name and total above the bar. | Same. Fewer percents fit inside. |
| Legend | In one line. | Wraps. |

**Accessibility**

- Always with the data table: small segments do not show their percent, so the table is the only place with every value.
- The bar is hidden with aria-hidden. The name and the total are read.
- Not color alone: the legend follows the order of the bar, segments are separated, and light steps have an outline.
- Color blindness: neighboring steps stay apart in every common type, in both themes.
- Contrast: every percent is at least 4.5:1 on its segment.

**Rules**

- Up to five ordered groups, plus the rest. *(Six segments are the most a phone can hold.)*
- The rest goes last. *(In light mode its gray is close to step 2, so they must not touch.)*
- The same order in every row, and in the legend. *(People compare by position.)*
- Percentages of the same total. *(A bar is always one whole.)*
- Write the size of each row. *(Two bars look equal even when one has 5 answers.)*

**HTML**

```html
<figure class="cm-card cm-chart">
  <figcaption class="cm-chart-header">
    <h3 class="cm-chart-header__title">How often people walk</h3>
    <p class="cm-chart-header__note">47 answers</p>
  </figcaption>
  <ul class="cm-legend" role="list">
    <li>
      <span class="cm-swatch cm-swatch--seq-1 cm-swatch--square" aria-hidden="true"></span>
      Never
    </li>
    <li>
      <span class="cm-swatch cm-swatch--seq-2 cm-swatch--square" aria-hidden="true"></span>
      Rarely
    </li>
    <li>
      <span class="cm-swatch cm-swatch--seq-3 cm-swatch--square" aria-hidden="true"></span>
      Sometimes
    </li>
    <li>
      <span class="cm-swatch cm-swatch--seq-4 cm-swatch--square" aria-hidden="true"></span>
      Often
    </li>
    <li>
      <span class="cm-swatch cm-swatch--seq-5 cm-swatch--square" aria-hidden="true"></span>
      Always
    </li>
  </ul>
  <ul class="cm-stacked" role="list">
    <li class="cm-stackrow">
      <div class="cm-stackrow__head">
        <span class="cm-chart-label">Weekdays</span>
        <span class="cm-stackrow__total">47 answers</span>
      </div>
      <div class="cm-stackrow__bar" aria-hidden="true">
        <span class="cm-seg cm-seg--seq-1" style="--value:4">
          <span class="cm-seg__value">4%</span>
        </span>
        <span class="cm-seg cm-seg--seq-2" style="--value:11">
          <span class="cm-seg__value">11%</span>
        </span>
        <span class="cm-seg cm-seg--seq-3" style="--value:21">
          <span class="cm-seg__value">21%</span>
        </span>
        <span class="cm-seg cm-seg--seq-4" style="--value:38">
          <span class="cm-seg__value">38%</span>
        </span>
        <span class="cm-seg cm-seg--seq-5" style="--value:26">
          <span class="cm-seg__value">26%</span>
        </span>
      </div>
    </li>
    <li class="cm-stackrow">
      <div class="cm-stackrow__head">
        <span class="cm-chart-label">Weekends</span>
        <span class="cm-stackrow__total">47 answers</span>
      </div>
      <div class="cm-stackrow__bar" aria-hidden="true">
        <span class="cm-seg cm-seg--seq-1" style="--value:17">
          <span class="cm-seg__value">17%</span>
        </span>
        <span class="cm-seg cm-seg--seq-2" style="--value:28">
          <span class="cm-seg__value">28%</span>
        </span>
        <span class="cm-seg cm-seg--seq-3" style="--value:30">
          <span class="cm-seg__value">30%</span>
        </span>
        <span class="cm-seg cm-seg--seq-4" style="--value:17">
          <span class="cm-seg__value">17%</span>
        </span>
        <span class="cm-seg cm-seg--seq-5" style="--value:8">
          <span class="cm-seg__value">8%</span>
        </span>
      </div>
    </li>
  </ul>
  <div class="cm-accordion">
    <details class="cm-accordion__item">
      <summary class="cm-accordion__summary">See the data</summary>
      <div class="cm-accordion__panel">
        <table class="cm-chart__table">
          <thead>
            <tr>
              <th scope="col">Days</th>
              <th scope="col">Never</th>
              <th scope="col">Rarely</th>
              <th scope="col">Sometimes</th>
              <th scope="col">Often</th>
              <th scope="col">Always</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Weekdays</th>
              <td>4%</td>
              <td>11%</td>
              <td>21%</td>
              <td>38%</td>
              <td>26%</td>
            </tr>
            <tr>
              <th scope="row">Weekends</th>
              <td>17%</td>
              <td>28%</td>
              <td>30%</td>
              <td>17%</td>
              <td>8%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </details>
  </div>
</figure>

<!-- two groups and the rest -->
<ul class="cm-legend" role="list">
  <li>
    <span class="cm-swatch cm-swatch--1 cm-swatch--square" aria-hidden="true"></span>
    Yes
  </li>
  <li>
    <span class="cm-swatch cm-swatch--2 cm-swatch--square" aria-hidden="true"></span>
    No
  </li>
  <li>
    <span class="cm-swatch cm-swatch--rest cm-swatch--square" aria-hidden="true"></span>
    Don't know
  </li>
</ul>
<ul class="cm-stacked" role="list">
  <li class="cm-stackrow">
    <div class="cm-stackrow__head">
      <span class="cm-chart-label">Weekdays</span>
      <span class="cm-stackrow__total">47 answers</span>
    </div>
    <div class="cm-stackrow__bar" aria-hidden="true">
      <span class="cm-seg cm-seg--1" style="--value:62">
        <span class="cm-seg__value">62%</span>
      </span>
      <span class="cm-seg cm-seg--2" style="--value:30">
        <span class="cm-seg__value">30%</span>
      </span>
      <span class="cm-seg cm-seg--rest" style="--value:8">
        <span class="cm-seg__value">8%</span>
      </span>
    </div>
  </li>
</ul>
```

#### Unit chart

A share drawn as people or things: seven dots of ten, instead of 70%.

- **Level:** Organism
- **Built from:** Groups: label + units + caption
- **Used in:** Reports for a general audience, key findings
- **CSS:** `.cm-unitchart` `.cm-unitchart__group` `.cm-units` `.cm-units__grid` `.cm-units__caption` `.cm-unit` `.cm-unit--on` `.cm-unit--square`

**Use unit chart to:**

- Make a share easy to feel: "7 of every 10".
- Show a small count, one mark per case.
- Compare two to six groups by eye.

**Don't use it to:**

- Compare close values, such as 62% and 65%. Use a Bar list.
- Show more than about 100 units. Use a Bar list.
- Split into several parts. Use a Stacked bar.

**Anatomy**

1. Label · The group.
2. Units · Filled or empty, ten per row.
3. Caption · The share in words.

**Variants**

- **Dots (default):** For people.
- **Squares:** For things: days, homes, trips.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Unit | 12px | `space-3` | Width and height. |
| Gap | 4px | `space-1` | Between units. |
| Per row | 10 | `--per-row` | On cm-units__grid. Keep it at 5 or 10. |
| Group column | 10rem | `item-column-min` | At least. As many as fit. |
| Caption | 14px | `type-body-small` | The value in semibold. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Unit | Filled | `chart-1` |
| Unit | Outline when empty | `border-strong` |
| Label and value | Text | `text-base-default` |
| Caption | Text | `text-base-neutral` |

**Behavior**

| Topic | How it works |
|---|---|
| Start it | Optional: initCharts() from camel-design-system/charts. Calling it again is safe. |
| What it does | Plays the entrance once, when the chart comes into view. It animates only transform and opacity. |
| Attributes | data-cm-chart="off" on the chart keeps it still. |
| Events | None. |
| Without JavaScript, with reduced motion, or in print | The chart shows complete. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Groups | Side by side, as many as fit. | One per row, or two if they fit. |
| Units | Always ten per row. | Same. |

**Accessibility**

- The dots are hidden with aria-hidden. Nobody wants to hear forty dots.
- The caption says it all: "8 of 10 walk every day".
- Filled and empty differ by fill and outline, not only by color.
- Element: a list with one item per group.

**Rules**

- Ten per row, or five. *(People count by fives and tens.)*
- The caption uses the same numbers as the dots. *("8 of 10" beside eight dots, not "80%".)*
- The same total in every group. *(8 of 10 and 6 of 20 do not compare by eye.)*
- Say what one unit is. *(A person, a day, or a hundred homes.)*
- No halves. *(Round, and give the exact value in the table.)*

**HTML**

```html
<figure class="cm-card cm-chart">
  <figcaption class="cm-chart-header">
    <h3 class="cm-chart-header__title">People who walk every day</h3>
    <p class="cm-chart-header__note">Out of every 10 people in each place</p>
  </figcaption>
  <ul class="cm-unitchart" role="list">
    <li class="cm-unitchart__group">
      <span class="cm-chart-label">City</span>
      <div class="cm-units">
        <span class="cm-units__grid" aria-hidden="true">
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit"></span>
          <span class="cm-unit"></span>
        </span>
        <p class="cm-units__caption">
          <span class="cm-chart-value">8 of 10</span>
          walk every day
        </p>
      </div>
    </li>
    <li class="cm-unitchart__group">
      <span class="cm-chart-label">Town</span>
      <div class="cm-units">
        <span class="cm-units__grid" aria-hidden="true">
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit"></span>
          <span class="cm-unit"></span>
          <span class="cm-unit"></span>
          <span class="cm-unit"></span>
        </span>
        <p class="cm-units__caption">
          <span class="cm-chart-value">6 of 10</span>
          walk every day
        </p>
      </div>
    </li>
    <li class="cm-unitchart__group">
      <span class="cm-chart-label">Village</span>
      <div class="cm-units">
        <span class="cm-units__grid" aria-hidden="true">
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit cm-unit--on cm-unit--1"></span>
          <span class="cm-unit"></span>
          <span class="cm-unit"></span>
          <span class="cm-unit"></span>
          <span class="cm-unit"></span>
          <span class="cm-unit"></span>
          <span class="cm-unit"></span>
          <span class="cm-unit"></span>
        </span>
        <p class="cm-units__caption">
          <span class="cm-chart-value">3 of 10</span>
          walk every day
        </p>
      </div>
    </li>
  </ul>
  <div class="cm-accordion">
    <details class="cm-accordion__item">
      <summary class="cm-accordion__summary">See the data</summary>
      <div class="cm-accordion__panel">
        <table class="cm-chart__table">
          <thead>
            <tr>
              <th scope="col">Place</th>
              <th scope="col">People out of 10</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">City</th>
              <td>8</td>
            </tr>
            <tr>
              <th scope="row">Town</th>
              <td>6</td>
            </tr>
            <tr>
              <th scope="row">Village</th>
              <td>3</td>
            </tr>
          </tbody>
        </table>
      </div>
    </details>
  </div>
</figure>

<!-- squares, for things -->
<div class="cm-units">
  <span class="cm-units__grid" aria-hidden="true">
    <span class="cm-unit cm-unit--square cm-unit--on cm-unit--2"></span>
    <span class="cm-unit cm-unit--square cm-unit--on cm-unit--2"></span>
    <span class="cm-unit cm-unit--square cm-unit--on cm-unit--2"></span>
    <span class="cm-unit cm-unit--square"></span>
    <span class="cm-unit cm-unit--square"></span>
    <span class="cm-unit cm-unit--square"></span>
    <span class="cm-unit cm-unit--square"></span>
    <span class="cm-unit cm-unit--square"></span>
    <span class="cm-unit cm-unit--square"></span>
    <span class="cm-unit cm-unit--square"></span>
  </span>
  <p class="cm-units__caption">
    <span class="cm-chart-value">3 of 10</span>
    days with rain
  </p>
</div>
```

#### Unit matrix

A table of dots: groups in rows, ranges in columns, one dot per case.

- **Level:** Organism
- **Built from:** A table with units and a count in each cell
- **Used in:** Small surveys, teams, any data with few cases
- **CSS:** `.cm-unitmatrix` `.cm-unitmatrix__table` `.cm-unitmatrix__cell` `.cm-unitmatrix__cell--highlight` `.cm-units__grid` `.cm-unit`

**Use unit matrix to:**

- Cross two questions with few cases, up to about 100.
- Show where cases gather and where there are none.
- Point at one cell.

**Don't use it to:**

- Show hundreds of cases. Use a Stacked bar per group.
- Cross more than six ranges. Join some.
- Show one question. Use a Column chart.

**Anatomy**

1. Range · A column, in order.
2. Group · A row.
3. Cell · One dot per case, and the count.
4. Outlined cell (optional) · A brand border. The note says why.

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Cell padding | 12px · 8px | `space-3 · space-2` | Vertical · horizontal. |
| Unit | 12px | `space-3` | With space-1 between them. They wrap inside the cell. |
| Outline | 2px | `stroke-2` | border-primary-default, with radius-md. |
| Lines | 1px | `border-width` | chart-rule, between rows. |
| Text | 14px, semibold | `type-label` |  |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Unit | Filled | `chart-1` |
| Lines | Between rows | `chart-rule` |
| Outlined cell | Border | `border-primary-default` |
| Group and count | Text | `text-base-default` |
| Range | Text | `text-base-neutral` |

**Behavior**

| Topic | How it works |
|---|---|
| Start it | Optional: initCharts() from camel-design-system/charts. Calling it again is safe. |
| What it does | Plays the entrance once, when the chart comes into view. It animates only transform and opacity. |
| Attributes | data-cm-chart="off" on the chart keeps it still. |
| Events | None. |
| Without JavaScript, with reduced motion, or in print | The chart shows complete. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Layout | A table, from 480px of chart width. | One block per group, with a line per range: its name, its dots and its count. |

**Accessibility**

- It is a real <table> with column and row headers, so it is its own text alternative. It needs no second table.
- Keep the role attributes. On phones the rows become blocks, and without them some browsers stop reading a table.
- data-label repeats the range in each cell; phones show it.
- The dots are hidden with aria-hidden; the count is read, also when it is 0.
- The outlined cell is explained in words in the note.

**Rules**

- Say that a dot is one person. *(It is not obvious.)*
- Always write the count, zero too. *(An empty cell could be missing data.)*
- Ranges from low to high. *(The shape reads from left to right.)*
- Outline one cell at most. *(Two of them compete.)*
- Up to six groups and four ranges. *(More cells become a texture.)*

**HTML**

```html
<figure class="cm-card cm-chart">
  <figcaption class="cm-chart-header">
    <h3 class="cm-chart-header__title">Experience by group</h3>
    <p class="cm-chart-header__note">47 people. Each dot is one person.</p>
  </figcaption>
  <div class="cm-unitmatrix">
    <table class="cm-unitmatrix__table" role="table">
      <thead role="rowgroup">
        <tr role="row">
          <th scope="col" role="columnheader">Group</th>
          <th scope="col" role="columnheader">Under 2 years</th>
          <th scope="col" role="columnheader">2 to 5 years</th>
          <th scope="col" role="columnheader">Over 5 years</th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        <tr role="row">
          <th scope="row" role="rowheader">Beginners</th>
          <td class="cm-unitmatrix__cell" role="cell" data-label="Under 2 years">
            <span class="cm-units__grid" aria-hidden="true">
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
            </span>
            <span class="cm-chart-value">9</span>
          </td>
          <td class="cm-unitmatrix__cell" role="cell" data-label="2 to 5 years">
            <span class="cm-units__grid" aria-hidden="true">
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
            </span>
            <span class="cm-chart-value">3</span>
          </td>
          <td class="cm-unitmatrix__cell" role="cell" data-label="Over 5 years">
            <span class="cm-units__grid" aria-hidden="true"></span>
            <span class="cm-chart-value">0</span>
          </td>
        </tr>
        <tr role="row">
          <th scope="row" role="rowheader">Regulars</th>
          <td class="cm-unitmatrix__cell" role="cell" data-label="Under 2 years">
            <span class="cm-units__grid" aria-hidden="true">
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
            </span>
            <span class="cm-chart-value">4</span>
          </td>
          <td class="cm-unitmatrix__cell cm-unitmatrix__cell--highlight" role="cell" data-label="2 to 5 years">
            <span class="cm-units__grid" aria-hidden="true">
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
            </span>
            <span class="cm-chart-value">12</span>
          </td>
          <td class="cm-unitmatrix__cell" role="cell" data-label="Over 5 years">
            <span class="cm-units__grid" aria-hidden="true">
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
            </span>
            <span class="cm-chart-value">5</span>
          </td>
        </tr>
        <tr role="row">
          <th scope="row" role="rowheader">Guides</th>
          <td class="cm-unitmatrix__cell" role="cell" data-label="Under 2 years">
            <span class="cm-units__grid" aria-hidden="true"></span>
            <span class="cm-chart-value">0</span>
          </td>
          <td class="cm-unitmatrix__cell" role="cell" data-label="2 to 5 years">
            <span class="cm-units__grid" aria-hidden="true">
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
            </span>
            <span class="cm-chart-value">3</span>
          </td>
          <td class="cm-unitmatrix__cell" role="cell" data-label="Over 5 years">
            <span class="cm-units__grid" aria-hidden="true">
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
              <span class="cm-unit cm-unit--on cm-unit--1"></span>
            </span>
            <span class="cm-chart-value">11</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <p class="cm-chart__note">
    The outlined cell is the largest: 12 regulars with 2 to 5 years.
  </p>
</figure>
```

#### Chart marks

The smallest parts of a chart: a swatch, a bar, a segment, a unit, a value and a label.

- **Level:** Atom
- **Built from:** One element each, colored by a modifier
- **Used in:** Every chart
- **CSS:** `.cm-swatch` `.cm-swatch--square` `.cm-bar` `.cm-seg` `.cm-seg__value` `.cm-unit` `.cm-unit--on` `.cm-unit--square` `.cm-chart-value` `.cm-chart-label`

**Use chart marks to:**

- Compose the molecules and charts.
- Build a chart of your own with the same look.

**Don't use it to:**

- Show the progress of a task. Use Progress.
- Mark a state. Use a Badge.
- Decorate. Every mark is a value.

**Swatch.** The mark that links a color to its name in a legend.

- Use it to: Name a color beside its text.
- Don't use it to: Stand alone. A color without a name says nothing.
- Parts: One element, 12px.
- Variants: --square for segments, a circle for bars and dots. Colors: --1, --2, --rest, --seq-1 to --seq-5.
- On phones: The same.
- Accessibility: aria-hidden="true": the text beside it has the name.

```html
<div style="display:flex;gap:var(--space-3)">
  <span class="cm-swatch cm-swatch--1 cm-swatch--square" aria-hidden="true"></span>
  <span class="cm-swatch cm-swatch--2 cm-swatch--square" aria-hidden="true"></span>
  <span class="cm-swatch cm-swatch--rest cm-swatch--square" aria-hidden="true"></span>
  <span class="cm-swatch cm-swatch--seq-1 cm-swatch--square" aria-hidden="true"></span>
  <span class="cm-swatch cm-swatch--seq-2 cm-swatch--square" aria-hidden="true"></span>
  <span class="cm-swatch cm-swatch--seq-3 cm-swatch--square" aria-hidden="true"></span>
  <span class="cm-swatch cm-swatch--seq-4 cm-swatch--square" aria-hidden="true"></span>
  <span class="cm-swatch cm-swatch--seq-5 cm-swatch--square" aria-hidden="true"></span>
</div>
```

**Bar.** A length from 0 to 100 on a track.

- Use it to: Show one value that can be compared by length.
- Don't use it to: Show a task that is running. Use Progress.
- Parts: The element is the track, and --value draws the fill.
- Variants: --1, --2, --rest.
- On phones: Fills its space.
- Accessibility: aria-hidden="true", with the value written beside it.

```html
<div style="display:grid;gap:var(--space-3)">
  <span class="cm-bar cm-bar--1" style="--value:63" aria-hidden="true"></span>
  <span class="cm-bar cm-bar--2" style="--value:38" aria-hidden="true"></span>
</div>
```

**Segment.** One part of a stacked bar. Its width is its share.

- Use it to: Split a whole, inside cm-stackrow__bar.
- Don't use it to: Stand alone. A part needs its whole.
- Parts: The fill and cm-seg__value, which hides when it does not fit.
- Variants: --1, --2, --rest, --seq-1 to --seq-5.
- On phones: Percents hide under about 14%.
- Accessibility: Hidden as a group. The values go in the data table.

```html
<div class="cm-stackrow__bar">
  <span class="cm-seg cm-seg--1" style="--value:62">
    <span class="cm-seg__value">62%</span>
  </span>
  <span class="cm-seg cm-seg--2" style="--value:30">
    <span class="cm-seg__value">30%</span>
  </span>
  <span class="cm-seg cm-seg--rest" style="--value:8">
    <span class="cm-seg__value">8%</span>
  </span>
</div>
```

**Unit.** One dot or square that stands for one case.

- Use it to: Count people or things.
- Don't use it to: Show more than about 100.
- Parts: One element. --on fills it; without it, only the outline shows.
- Variants: --square, and the same colors.
- On phones: The same size.
- Accessibility: Hidden as a group. The caption has the count.

```html
<span class="cm-units__grid" aria-hidden="true">
  <span class="cm-unit cm-unit--on cm-unit--1"></span>
  <span class="cm-unit cm-unit--on cm-unit--1"></span>
  <span class="cm-unit cm-unit--on cm-unit--1"></span>
  <span class="cm-unit cm-unit--on cm-unit--1"></span>
  <span class="cm-unit cm-unit--on cm-unit--1"></span>
  <span class="cm-unit cm-unit--on cm-unit--1"></span>
  <span class="cm-unit cm-unit--on cm-unit--1"></span>
  <span class="cm-unit"></span>
  <span class="cm-unit"></span>
  <span class="cm-unit"></span>
</span>
```

**Value and label.** The figure and the text of a chart.

- Use it to: Write a number or a name next to its mark.
- Don't use it to: Write a large figure. Use a Stat.
- Parts: cm-chart-value has lining, tabular figures. cm-chart-label wraps.
- On phones: 14px. Column labels go down to 12px.
- Accessibility: Real text, always visible. Never in the color of the series.

```html
<p style="margin:0">
  <span class="cm-chart-value">63%</span>
  <span class="cm-chart-label">Walk</span>
</p>
```

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Swatch | 12px | `space-3` | Circle, or a square with radius-xs. |
| Bar | 12px | `space-3` | Height, with radius-sm. |
| Segment | 40px | `space-10` | Height. |
| Unit | 12px | `space-3` | Width and height. |
| Value | 14px, semibold | `type-label` | Lining, tabular figures. |
| Label | 14px | `type-body-small` |  |

**Tokens**

| Part | Property | Token |
|---|---|---|
| First series | Fill | `chart-1` |
| Second series | Fill | `chart-2` |
| Rest | Fill | `chart-rest` |
| Track | Fill | `chart-track` |
| Scale | From | `chart-seq-1` |
| Scale | To | `chart-seq-5` |
| Light steps and empty units | Outline | `border-strong` |
| Value and label | Text | `text-base-default` |

**Behavior**

| Topic | How it works |
|---|---|
| Start it | Optional: initCharts() from camel-design-system/charts. Calling it again is safe. |
| What it does | Plays the entrance once, when the chart comes into view. It animates only transform and opacity. |
| Attributes | data-cm-chart="off" on the chart keeps it still. |
| Events | None. |
| Without JavaScript, with reduced motion, or in print | The chart shows complete. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Size | Atoms fill the space their parent gives them. Units and swatches keep their size. | Same. |

**Accessibility**

- Marks are hidden with aria-hidden="true". Their values are written in text beside them.
- Every color was checked for the common types of color blindness, in light and dark.
- High contrast mode keeps the fills, because the fill is the data.
- Print keeps the exact colors.

**Rules**

- Set the value with --value, never with a width. *(The animation, the print and the limits depend on it.)*
- Color comes from a modifier. *(It brings the right text color and outline with it.)*
- Brown first, then the second brown. *(One group needs only chart-1. chart-2 differs by lightness, so the two stay apart for everyone.)*
- No green or blue in a chart. *(Olive is for supporting actions. Green and blue report a status.)*
- Don't color text like its series. *(Text needs more contrast than a mark.)*

**HTML**

```html
<span class="cm-swatch cm-swatch--1" aria-hidden="true"></span>
<span class="cm-bar cm-bar--1" style="--value:63" aria-hidden="true"></span>
<div class="cm-stackrow__bar" aria-hidden="true">
  <span class="cm-seg cm-seg--1" style="--value:62">
    <span class="cm-seg__value">62%</span>
  </span>
  <span class="cm-seg cm-seg--2" style="--value:30">
    <span class="cm-seg__value">30%</span>
  </span>
  <span class="cm-seg cm-seg--rest" style="--value:8">
    <span class="cm-seg__value">8%</span>
  </span>
</div>
<span class="cm-units__grid" aria-hidden="true">
  <span class="cm-unit cm-unit--on cm-unit--1"></span>
  <span class="cm-unit cm-unit--on cm-unit--1"></span>
  <span class="cm-unit cm-unit--on cm-unit--1"></span>
  <span class="cm-unit"></span>
  <span class="cm-unit"></span>
</span>
```

#### Chart rows

Atoms joined into the rows and groups that charts repeat: a legend, a bar row, a column, a stack row, a group of units and a header.

- **Level:** Molecule
- **Built from:** Chart marks
- **Used in:** Every chart
- **CSS:** `.cm-legend` `.cm-barrow` `.cm-column` `.cm-stackrow` `.cm-units` `.cm-chart-header` `.cm-chart-header__title` `.cm-chart-header__note`

**Use chart rows to:**

- Build one of the five charts.
- Put one row or one group inside a card.

**Don't use it to:**

- Use a row without its label. The label is part of it.
- Mix rows of different scales in one chart.
- Replace a table. Use a table when people look up exact values.

**Legend.** A list of swatches with their names.

- Use it to: Name the colors when there are two groups or more.
- Don't use it to: Repeat a single group. The title already names it.
- Parts: A list of swatch and text.
- Variants: Circles or squares, like the marks of the chart.
- On phones: Wraps.
- Accessibility: A <ul>, in the order of the chart.

```html
<ul class="cm-legend" role="list">
  <li>
    <span class="cm-swatch cm-swatch--seq-1 cm-swatch--square" aria-hidden="true"></span>
    Never
  </li>
  <li>
    <span class="cm-swatch cm-swatch--seq-2 cm-swatch--square" aria-hidden="true"></span>
    Rarely
  </li>
  <li>
    <span class="cm-swatch cm-swatch--seq-3 cm-swatch--square" aria-hidden="true"></span>
    Sometimes
  </li>
  <li>
    <span class="cm-swatch cm-swatch--seq-4 cm-swatch--square" aria-hidden="true"></span>
    Often
  </li>
  <li>
    <span class="cm-swatch cm-swatch--seq-5 cm-swatch--square" aria-hidden="true"></span>
    Always
  </li>
</ul>
```

**Bar row.** A label, its bar, its percent and its count.

- Use it to: Show one category. Inside cm-barlist.
- Don't use it to: Split a whole. Use a stack row.
- Parts: cm-chart-label, cm-bar, cm-barrow__figures.
- Variants: cm-barrow__pair holds two bars, one cm-barrow__line each, and an optional Badge.
- On phones: The label and the figures go above the bar.
- Accessibility: Reads "Walk, 64%, 30".

```html
<ul class="cm-barlist" role="list">
  <li class="cm-barrow">
    <span class="cm-chart-label">Walk</span>
    <span class="cm-bar cm-bar--1" style="--value:64" aria-hidden="true"></span>
    <span class="cm-barrow__figures">
      <span class="cm-chart-value">64%</span>
      <span class="cm-barrow__count">30</span>
    </span>
  </li>
</ul>
```

**Column.** A value, its column and its label.

- Use it to: Show one range. Inside cm-columnchart__columns.
- Don't use it to: Show a category without an order. Use a bar row.
- Parts: cm-column__plot with the value and cm-column__fill, then the label.
- Variants: --2 and --rest colors.
- On phones: Thinner, with a 12px label.
- Accessibility: Reads "13%, 18–24".

```html
<div class="cm-columnchart" style="max-width:200px">
  <ul class="cm-columnchart__columns" role="list" style="--max:40">
    <li class="cm-column cm-column--1" style="--value:13">
      <span class="cm-column__plot">
        <span class="cm-chart-value">13%</span>
        <span class="cm-column__fill" aria-hidden="true"></span>
      </span>
      <span class="cm-chart-label">18–24</span>
    </li>
    <li class="cm-column cm-column--1" style="--value:36">
      <span class="cm-column__plot">
        <span class="cm-chart-value">36%</span>
        <span class="cm-column__fill" aria-hidden="true"></span>
      </span>
      <span class="cm-chart-label">25–34</span>
    </li>
  </ul>
</div>
```

**Stack row.** A name, a total and the segments of one whole.

- Use it to: Show one whole. Inside cm-stacked, with a legend.
- Don't use it to: Show parts that do not add up to a whole.
- Parts: cm-stackrow__head and cm-stackrow__bar.
- On phones: The same, with fewer percents inside.
- Accessibility: The bar is hidden, so the chart needs its data table.

```html
<ul class="cm-stacked" role="list">
  <li class="cm-stackrow">
    <div class="cm-stackrow__head">
      <span class="cm-chart-label">Weekdays</span>
      <span class="cm-stackrow__total">47 answers</span>
    </div>
    <div class="cm-stackrow__bar" aria-hidden="true">
      <span class="cm-seg cm-seg--seq-1" style="--value:4">
        <span class="cm-seg__value">4%</span>
      </span>
      <span class="cm-seg cm-seg--seq-2" style="--value:11">
        <span class="cm-seg__value">11%</span>
      </span>
      <span class="cm-seg cm-seg--seq-3" style="--value:21">
        <span class="cm-seg__value">21%</span>
      </span>
      <span class="cm-seg cm-seg--seq-4" style="--value:38">
        <span class="cm-seg__value">38%</span>
      </span>
      <span class="cm-seg cm-seg--seq-5" style="--value:26">
        <span class="cm-seg__value">26%</span>
      </span>
    </div>
  </li>
</ul>
```

**Units.** A grid of units with its caption.

- Use it to: Show one share as people or things.
- Don't use it to: Compare close values.
- Parts: cm-units__grid and cm-units__caption.
- Variants: --per-row changes the units per row.
- On phones: The same.
- Accessibility: The caption says what the dots draw.

```html
<div class="cm-units">
  <span class="cm-units__grid" aria-hidden="true">
    <span class="cm-unit cm-unit--on cm-unit--1"></span>
    <span class="cm-unit cm-unit--on cm-unit--1"></span>
    <span class="cm-unit cm-unit--on cm-unit--1"></span>
    <span class="cm-unit cm-unit--on cm-unit--1"></span>
    <span class="cm-unit cm-unit--on cm-unit--1"></span>
    <span class="cm-unit cm-unit--on cm-unit--1"></span>
    <span class="cm-unit cm-unit--on cm-unit--1"></span>
    <span class="cm-unit"></span>
    <span class="cm-unit"></span>
    <span class="cm-unit"></span>
  </span>
  <p class="cm-units__caption">
    <span class="cm-chart-value">7 of 10</span>
    people walk every day
  </p>
</div>
```

**Chart header.** What the chart shows and the size of its sample.

- Use it to: Open every chart.
- Don't use it to: State a conclusion.
- Parts: cm-chart-header__title and cm-chart-header__note.
- On phones: The same.
- Accessibility: A <figcaption> with a heading.

```html
<figure style="margin:0">
  <figcaption class="cm-chart-header">
    <h3 class="cm-chart-header__title">How people get to work</h3>
    <p class="cm-chart-header__note">47 answers</p>
  </figcaption>
</figure>
```

**Specs**

| Property | Value | Token | Note |
|---|---|---|---|
| Legend gap | 16px · 8px | `space-4 · space-2` | Between names · from swatch to name. |
| Bar row gap | 16px · 4px | `space-4 · space-1` | Between columns · above the bar when narrow. |
| Column plot | 14rem | `chart-height` |  |
| Stack row gap | 8px | `space-2` | From the name to the bar. |
| Units per row | 10 | `--per-row` |  |
| Layout change | of chart width | `480px` | A container query, so it works in a narrow column too. |

**Tokens**

| Part | Property | Token |
|---|---|---|
| Names and values | Text | `text-base-default` |
| Counts, totals and captions | Text | `text-base-neutral` |
| Baseline | Line | `chart-rule` |
| Marks | First series | `chart-1` |
| Marks | Second series | `chart-2` |

**Behavior**

| Topic | How it works |
|---|---|
| Start it | Optional: initCharts() from camel-design-system/charts. Calling it again is safe. |
| What it does | Plays the entrance once, when the chart comes into view. It animates only transform and opacity. |
| Attributes | data-cm-chart="off" on the chart keeps it still. |
| Events | None. |
| Without JavaScript, with reduced motion, or in print | The chart shows complete. |

**Web and mobile**

| Topic | Web | Mobile |
|---|---|---|
| Layout | Rows in one line. | Labels above their marks. |

**Accessibility**

- Rows are list items, so screen readers say how many there are.
- The text of each row is complete without its mark.
- Order in the HTML is the order on screen, on phones too.

**Rules**

- Put a row inside its chart. *(The chart gives it the width it answers to.)*
- Always write the label and the value. *(They are the data; the mark only helps.)*
- The legend follows the order of the chart. *(People match them by position.)*

**HTML**

```html
<ul class="cm-legend" role="list">
  <li>
    <span class="cm-swatch cm-swatch--1" aria-hidden="true"></span>
    Adults
  </li>
  <li>
    <span class="cm-swatch cm-swatch--2" aria-hidden="true"></span>
    Students
  </li>
</ul>
<ul class="cm-barlist" role="list">
  <li class="cm-barrow">
    <span class="cm-chart-label">Walk</span>
    <span class="cm-bar cm-bar--1" style="--value:64" aria-hidden="true"></span>
    <span class="cm-barrow__figures">
      <span class="cm-chart-value">64%</span>
      <span class="cm-barrow__count">30</span>
    </span>
  </li>
</ul>
<ul class="cm-stacked" role="list">
  <li class="cm-stackrow">
    <div class="cm-stackrow__head">
      <span class="cm-chart-label">Weekdays</span>
      <span class="cm-stackrow__total">47 answers</span>
    </div>
    <div class="cm-stackrow__bar" aria-hidden="true">
      <span class="cm-seg cm-seg--1" style="--value:62">
        <span class="cm-seg__value">62%</span>
      </span>
      <span class="cm-seg cm-seg--2" style="--value:30">
        <span class="cm-seg__value">30%</span>
      </span>
      <span class="cm-seg cm-seg--rest" style="--value:8">
        <span class="cm-seg__value">8%</span>
      </span>
    </div>
  </li>
</ul>
<div class="cm-units">
  <span class="cm-units__grid" aria-hidden="true">
    <span class="cm-unit cm-unit--on cm-unit--1"></span>
    <span class="cm-unit cm-unit--on cm-unit--1"></span>
    <span class="cm-unit cm-unit--on cm-unit--1"></span>
    <span class="cm-unit"></span>
    <span class="cm-unit"></span>
  </span>
  <p class="cm-units__caption">
    <span class="cm-chart-value">3 of 5</span>
    people walk every day
  </p>
</div>
```

### Shared modifiers and helpers

| Class | What it does |
|---|---|
| `.cm-check--error`, `.cm-select--error` | Error look for a Checkbox and a Select. Add `aria-invalid="true"` to the control and a message in words |
| `.cm-badge--closed`, `.cm-badge--soon`, `.cm-badge--live` | Status colors of a Badge. `.cm-dot` is its dot; add `.cm-dot--live` to make it pulse, for something happening now |
| `.cm-bar--rest`, `.cm-column--2`, `.cm-column--rest`, `.cm-unit--rest`, `.cm-unit--seq-1` to `--seq-5` | Chart colors: second series, the rest, and the ordered scale |
| `.cm-visually-hidden` | Text only for screen readers |
| `.cm-stage`, `.cm-stage--col` | A padded row, or a column, to lay out examples |
| `.cm-focusable` | The system focus ring on an element of your own |

**Deprecated, removed in 3.0:** `.cm-project`, `.cm-panel` and `.cm-hero-card`, with their parts. Use `.cm-feature`, `.cm-status` and `.cm-promo`.

## Writing

- Sentence case for every label, button, heading and menu item. Never all capitals, never title case.
- Buttons start with a verb and say what happens ("Book a walk", "Save changes"), one to three words, no trailing period.
- Errors name the problem and the fix ("Enter an email like name@example.com"), never just "Invalid".
- Short noun labels in navigation ("Work", "About").
- Name a setting, not an action, on switches ("Email notifications").

## Accessibility checklist

- [ ] Text uses a `text-*` token on a surface it is listed for (4.5:1); controls and meaningful icons reach 3:1.
- [ ] Every status shows an icon and a word, not just a color.
- [ ] Keyboard focus is visible on every control (2px `focus-primary` ring, 2px offset).
- [ ] Every control is at least 44px tall (24px absolute floor); icon-only buttons have `aria-label`.
- [ ] Every field has a visible label; errors use `aria-invalid` and `aria-describedby`; groups use `fieldset` and `legend`.
- [ ] Landmarks: `<nav aria-label>`, one `h1`, a skip link; the current page uses `aria-current="page"`.
- [ ] Checked in light and dark, at 320px, at 200% zoom, and with reduced motion.

## Do and don't

| Do | Don't |
|---|---|
| `background: var(--surface-primary-default)` | `background: #a75e2a` or `var(--brown-500)` in a component |
| One primary button per view | Two primary buttons side by side |
| `min-height: var(--control-min-height)` | A fixed small `height` or a control under 24px |
| Tonal surfaces and hairline borders at rest | Shadows on resting cards, custom or tinted shadows |
| `.type-title` for a section title | `font: 600 30px Georgia` or text sized in px |
| Gaps and padding from the space scale | Values like `13px` or `22px` |
| Sentence case labels | All capitals or Title Case |
| Icon + word + color for status | Red text alone |
| Phone first with `min-width` at 768, 1024 and 1280px | Desktop first with `max-width` overrides, one-off breakpoints |
| The focus ring on every control | `outline: none` |

## Files

| File | What it is |
|---|---|
| `tokens.json` | Source of every token. Edit it, then run `npm run build`. |
| `dist/styles.css` | Everything in one file: tokens, text styles, components and fonts. |
| `dist/behavior.js` | The component behavior. |
| `dist/charts.css` | The charts. Not part of `styles.css`. |
| `dist/charts.js` | `initCharts()`, the entrance of the charts. |
| `dist/tokens.css` | Every token as a CSS custom property, with a block per theme. |
| `dist/typography.css` | The `.type-*` text styles. |
| `dist/components.css` | The `cm-` components. |
| `dist/tokens.flat.json` | Every token resolved to plain values, for tools that are not CSS. |
| `dist/tailwind.preset.cjs` | A Tailwind preset pointing at the CSS variables. |
| `icons/` | The Tabler icons the system uses (MIT license included). `icons/tabler/` holds the full outline set for the docs. |
| `DESIGN.md` | This file. |
