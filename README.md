# Camel Design System

Design tokens, CSS components and small behavior scripts, in light and dark. The palette is coffee brown and olive green.

Docs: https://ds.arielcolqueh.com

## Install

```sh
npm install camel-design-system
```

To install a version from GitHub instead: `npm install github:ArielColqueH/design-system-camel#v2.10.0 --allow-git=root` (npm 12 and later needs the flag).

```js
import "camel-design-system/styles.css";
import { initAll } from "camel-design-system/behavior";
initAll(); // nav bar, tabs, dialog, chips, menus, section nav, entrances on scroll
```

```html
<html data-theme="light">
...
<button class="cm-btn cm-btn--primary" type="button"><span class="cm-btn__label">Book a walk</span></button>
```

| Import | What you get |
|---|---|
| `camel-design-system/styles.css` | Everything in one file |
| `camel-design-system/tokens.css` | Only the CSS custom properties |
| `camel-design-system/behavior` | `initAll`, `initNav`, `initTabs`, `initDialogs`, `initChips`, `initMenus`, `initSectionNav`, `initReveal` |
| `camel-design-system/charts.css` | The charts. Load it after `styles.css`, only where there are charts |
| `camel-design-system/charts` | `initCharts()`, their entrance animation. Optional |
| `camel-design-system/tokens.json` | Resolved values, for anything that is not CSS |
| `camel-design-system/tailwind` | Tailwind preset |
| `camel-design-system/icons/<name>.svg` | The icons the system uses |
| `camel-design-system/DESIGN.md` | All the rules, for people and AI tools |

## Using it with an AI tool

Add this to your project's instruction file (for example `CLAUDE.md`):

> Use the camel-design-system package. Read `node_modules/camel-design-system/DESIGN.md` before building UI. Don't invent colors or copy component CSS. If something is missing, say so instead of making it up.

## Develop

`tokens.json` is the source of truth. `npm run build` (Node 18+ and Python 3) writes `dist/` and `DESIGN.md`. Commit them with your change.

After changing a component page in `docs/`, run `npm run extract` (needs Google Chrome; set `CHROME` to its path if it is not in the default macOS location). It reads the rendered pages into `design/components.json` and rebuilds, so `DESIGN.md` matches the docs.

## Documentation site

`docs/docs.js` holds the sidebar. Components are grouped by purpose, charts have their own section, and the atomic level is a second view on "All components". A new component needs a line in `SECTIONS` and `LEVEL` there, a preview in `docs/previews.js`, and an entry in `PURPOSE` in `scripts/gen-design.py`. `npm run build` gives local files a version (`?v=`), and `firebase.json` lets browsers keep them for a year, so always run it before a deploy. Analytics for the site are described in `design/analytics.md`; the package has none.

## Files

| File | What it is |
|---|---|
| `tokens.json` | Source. Edit this, then rebuild. Same file the Camel Design System page shows. |
| `build.mjs` | Build script, Node 18+, no dependencies. |
| `dist/tokens.css` | CSS custom properties for every token, with a block per theme. |
| `dist/typography.css` | One `.type-*` class per type style. |
| `dist/styles.css` | Everything in one file. |
| `dist/behavior.js` | Component behavior (source in `src/`). |
| `scripts/gen-design.py` | Writes `DESIGN.md` from the tokens and `design/components.json`. |
| `dist/components.css` | The `cm-` components (Button, Tag, TextField, Checkbox…). Optional. |
| `dist/tokens.flat.json` | Every theme resolved to plain values, for anything that is not CSS. |
| `dist/tailwind.preset.cjs` | Tailwind preset whose values point at the CSS variables. |
| `components.css` | Source of the `cm-` components (copied to `dist/`). |
| `docs/` | The documentation site (typography, color, spacing, radius, shadow, sizing, motion, breakpoints, iconography, Button). |
| `icons/` | Curated [Tabler Icons](https://tabler.io/icons) (outline, MIT; license included). |
| `icons/tabler/` | The full Tabler outline set as one SVG sprite plus a search index, for the docs gallery. Rebuild with `node build-icons.mjs <path to unpacked @tabler/icons>`. |

## Themes

Set `data-theme` on `<html>` (or any wrapper). With no attribute you get light.

| `data-theme` | Use |
|---|---|
| `light` (default) | Light |
| `dark` | Dark |

To follow the system setting:

```js
const dark = matchMedia("(prefers-color-scheme: dark)").matches;
document.documentElement.dataset.theme = dark ? "dark" : "light";
```

## Use with Tailwind or other stacks

Tailwind:

```js
// tailwind.config.js
module.exports = { presets: [require("camel-design-system/tailwind")], content: ["./src/**/*.{html,js,ts,jsx,tsx}"] };
```

```html
<button class="bg-surface-primary-default text-static-white rounded-md px-6 min-h-[44px]">Book a walk</button>
```

Any other stack: read `dist/tokens.flat.json` and map `themes[<id>]` to your own theme object.

## Naming

- Primitives are `<ramp>-<step>` (`brown-500`). Reach them through a semantic token; don't use them in components.
- Semantic tokens are `<role>-<part>-<state>` (`surface-primary-hover`). 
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

## Versions

See [CHANGELOG.md](CHANGELOG.md). Renaming or removing a token, class or export is a major version.

## License

MIT, see [LICENSE](LICENSE). Icons are [Tabler Icons](https://tabler.io/icons), MIT. Fonts (Zilla Slab, Hanken Grotesk) are served by Google Fonts under the SIL Open Font License.
