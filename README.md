# Camel Design System tokens

One set of design tokens for the portfolio landing page. `tokens.json` is the source of truth. `node build.mjs` turns it into everything in `dist/`. Nothing here depends on Figma.

## Files

| File | What it is |
|---|---|
| `tokens.json` | Source. Edit this, then rebuild. Same file the Camel Design System page shows. |
| `build.mjs` | Build script, Node 18+, no dependencies. |
| `dist/tokens.css` | CSS custom properties for every token, with a block per theme. |
| `dist/typography.css` | One `.type-*` class per type style. |
| `dist/components.css` | The `cm-` components (Button, Tag, TextField, Checkbox…). Optional. |
| `dist/tokens.flat.json` | Every theme resolved to plain values, for anything that is not CSS. |
| `dist/tailwind.preset.cjs` | Tailwind preset whose values point at the CSS variables. |
| `components.css` | Source of the `cm-` components (copied to `dist/`). |
| `docs/` | The documentation site (typography, color, spacing, radius, shadow, sizing, motion, breakpoints, iconography, Button). |
| `icons/` | Curated [Tabler Icons](https://tabler.io/icons) (outline, MIT; license included). |
| `icons/tabler/` | The full Tabler outline set as one SVG sprite plus a search index, for the docs gallery. Rebuild with `node build-icons.mjs <path to unpacked @tabler/icons>`. |

## Themes

Set `data-theme` on `<html>` (or any wrapper). With no attribute you get Portfolio light.

| `data-theme` | Use |
|---|---|
| `light` (default) | Light |
| `dark` | Dark |

To follow the system setting:

```js
const dark = matchMedia("(prefers-color-scheme: dark)").matches;
document.documentElement.dataset.theme = dark ? "dark" : "light";
```

## Use it

Plain CSS (landing page):

```html
<link rel="stylesheet" href="dist/tokens.css">
<link rel="stylesheet" href="dist/typography.css">
<link rel="stylesheet" href="dist/components.css"> <!-- optional -->
```

```css
.card { background: var(--surface-component); color: var(--text-base-default); border-radius: var(--radius-lg); padding: var(--space-6); }
```

Tailwind:

```js
// tailwind.config.js
module.exports = { presets: [require("./camel-design-system/dist/tailwind.preset.cjs")], content: ["./src/**/*.{html,js,ts,jsx,tsx}"] };
```

```html
<button class="bg-surface-primary-default text-static-white rounded-md px-6 min-h-[44px]">Book a walk</button>
```

Any other stack: read `dist/tokens.flat.json` and map `themes[<id>]` to your own theme object.

## Naming

- Primitives are `<ramp>-<step>` (`brown-500`). Reach them through a semantic token; don't use them in components.
- Semantic tokens are `<role>-<part>-<state>` (`surface-primary-hover`). They match the Camel names with `/` turned into `-` (`Colors/surface/primary/hover` → `surface-primary-hover`).
- CSS variables cannot contain a dot, so `space-2.5` is `--space-2-5` and `stroke-0.5` is `--stroke-0-5`. In Tailwind the dot stays: `p-2.5`.

## Rules that keep it working

- Pick a token by role, not by colour. If you want "a lighter brown", the role you want does not exist yet; add it to `tokens.json`.
- Text colours are only guaranteed on the grounds listed in their `usage` line. `text-on-warning`, `text-on-information` and `text-on-neutral` are the labels for those three fills; white fails there.
- Don't use the `*-focused` fills for keyboard focus. Keep the default fill and let the `focus-primary` ring show focus.
- Rebuild after every change to `tokens.json` and commit `dist/` with it.

## Documentation site

```sh
npm run build              # regenerate dist/ from tokens.json
python3 -m http.server 8080  # any static server works
# open http://localhost:8080/docs/index.html
```

The docs read `dist/tokens.flat.json` and `dist/components.css`, so rebuild after editing `tokens.json`.
