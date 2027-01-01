# Changelog

## 2.10.0

- Components move. Six shared movements, documented in Motion: press, rise, grow, mark, open and enter.
  - Nav card rises on hover. Icon buttons and chips shrink a little while pressed.
  - Checkbox, Radio, Tabs, Stepper and Progress bar move to their new state.
  - Menu and Dialog fade in and out; Accordion opens by its height; the tab panel and the phone menu fade in.
- New: `cm-card--link`. The link in the title covers the whole card, which lifts on hover. Works with a Feature too.
- New: `data-cm-reveal` brings a block in the first time it is seen on scroll (`initReveal()`, included in `initAll()`), and `data-cm-enter` does it for something you insert.
- New token `easing-out`.
- Feature and Media card: the title no longer changes color or gets underlined on hover. The image grows inside its frame.
- Section nav: the current link has no line under it, only the pill.
- All of it is off with reduced motion, and nothing is hidden without JavaScript.

## 2.9.0

- Charts use only brown. The second group (`chart-2`) was blue and is now `brown-900` in light and `brown-150` in dark. It differs from `chart-1` by lightness, over 3:1, so the two stay apart with every type of color blindness and in black and white. No class or token was renamed.
- New rule in the docs and in `DESIGN.md`: no green or blue in a chart.

## 2.8.1

- Documentation: components are grouped by purpose, charts have their own section, and there are new pages: Install, What's new, All components and Choose a chart. The CSS and scripts do not change.
- The chart pages have clearer names: Chart is now Chart frame, Chart molecules is Chart rows, and Chart atoms is Chart marks. Classes and addresses stay the same.
- `DESIGN.md`: installs from npm, says its version, groups components by purpose, and lists the helper classes, the type variables and the deprecated classes.

## 2.8.0

- The secondary color is olive green again (`moss-500` in light, `moss-400` fills and `moss-200` text in dark), with the same values as before 2.2.0. It was blue from 2.2.0 to 2.7.0, as a test. Buttons, links, icons, borders, banners and the live dot change; no class or token was renamed.
- `chart-2` stays blue: beside brown, olive is too close for people with color blindness.

## 2.7.0

- Charts, in their own entry points: `camel-design-system/charts.css` and `camel-design-system/charts`. `styles.css` and `initAll()` do not include them.
- Five charts in HTML and CSS: Bar list (with a comparison of two groups), Column chart, Stacked bar, Unit chart and Unit matrix, inside a common frame, `.cm-chart`.
- `initCharts()` grows the bars and brings in the units when a chart comes into view. Optional, and off with reduced motion.
- New color tokens: `chart-1`, `chart-2`, `chart-rest`, `chart-track`, `chart-rule`, an ordered scale `chart-seq-1` to `chart-seq-5`, and the text color for each. Checked for color blindness in both themes.
- New text style `chart-small` (12px), only for column labels on phones. New sizes `chart-height` and `chart-figures`.

## 2.6.0

- New components: Page header (`.cm-pagehead`), Media card (`.cm-media`), Section nav (`.cm-sectionnav`), Steps (`.cm-steps`) and Stepper (`.cm-stepper`).
- New `initSectionNav()` in `behavior` (also run by `initAll()`): marks the section in view.
- Chip: choice chips on native radios and checkboxes. `.cm-chips` group with `--grid`, `.cm-chip--choice` and `.cm-chip--two-line`. The filter chip does not change.
- Feature (`.cm-feature`), Status panel (`.cm-status`) and Promo card (`.cm-promo`) replace `.cm-project`, `.cm-panel` and `.cm-hero-card`. The old classes keep working and will be removed in 3.0.
- Nav bar has a layer of its own, so page content no longer covers a menu opened from it.
- Progress: the bar is a lighter blue in dark, so it reaches 3:1 on its track (it was 2.9:1).
- New `.cm-visually-hidden` for text meant only for screen readers.
- New tokens: `z-sticky`, `z-header`, `z-dropdown`, `scrim-media`, `nav-height`, `nav-height-mobile`, `measure-text`, `ratio-media`, `chip-column-min`.

## 2.5.0

- Banner: documented, with new `.cm-banner__copy`, `.cm-banner__actions` and `.cm-banner--primary`. On phones it stacks with `space-6` padding (it was `space-8`), and its text runs up to 56ch (it was 52ch). Existing markup keeps working.
- Stat: new component. `.cm-stats` groups them; `.cm-stat` with `__value`, `__label`, `__note`, and `--boxed`, `--highlight`, `--sm`.
- Description list: new component. `.cm-dl` on a `<dl>` with `.cm-dl__item` pairs, and `--rows` and `--columns`.
- Footer: new component. `.cm-footer` with `__inner`, `__brand`, `__name`, `__text`, `__note`, `__group`, `__title` and `__links`, and `--columns` for several groups.
- New text style `brand` (`.type-brand`), for the site name in the nav bar and the footer. The nav bar looks the same.
- New text styles `stat` and `stat-small` (`.type-stat`, `.type-stat-small`), with lining, tabular figures.
- New size tokens: `measure-compact`, `label-column-min`, `label-column-max`, `stat-column-min` and `item-column-min`.
- Every text style is also available to CSS as `--type-<name>-size` and `--type-<name>-leading`.

## 2.4.1

- Fix: `hidden` now hides every `cm-` element. Closed menus looked open in 2.4.0 wherever only the package CSS was loaded. A closed `<dialog class="cm-dialog">` is hidden too.
- Fix: `initNav` accepts `data-label-open` and `data-label-close` on the toggle, and no longer overwrites a name given with `aria-labelledby` or your own `aria-label`.
- Fix: a Menu inside the Nav bar combines cleanly. With `cm-nav__menu` the trigger looks like a nav link, and items keep the Menu look. On a phone the list opens in place, and Escape closes the list before the nav.
- Fix: `.cm-nav__tools` appears on phones when the menu is open, under the links. An open menu taller than the screen scrolls inside itself.

## 2.4.0

- Select: the open list looks like the Menu list (panel, 44px options, the chosen option on a `surface-wash` pill, chevron turns while open). Uses customizable select (`appearance: base-select`), so it stays a native select. Chrome and Edge 135+; Safari and Firefox keep their native list.

## 2.3.0

- New component: Menu (dropdown). `.cm-menu` with a `.cm-menu__trigger` button (or an icon button) and a `.cm-menu__list` of links or actions. Modifiers `--end` and `--block`, `__item--danger`, `__icon` and `__sep`.
- New `initMenus()` in `behavior` (also run by `initAll()`): opens and closes, arrow keys, Home, End, Escape, and closes on a click outside or when focus leaves.

## 2.2.0

- Secondary color is blue (`blue-600` fills and links in light, `blue-300` text in dark) instead of olive, for testing. The moss ramp stays in the palette.
- Wider web gutters: new `gutter-tablet` (32px, from 768px); `gutter-desktop` is now 48px (from 1024px). Phones keep 16px.
- New `.cm-page` container that applies the gutters and caps content at `content-wide`. The nav bar uses the same gutters.
- Surface layer: `html` gets `surface-page`, the text color and `color-scheme`, so the whole window, scrollbars and native controls follow the theme. New `.cm-surface` classes (`--component`, `--tint`, `--wash`, `--secondary`).

## 2.1.1

- Docs run on `dist/behavior.js`, the same code the package ships. Chips toggle with `data-cm-toggle`; dialogs open with `data-cm-open` and close with `data-cm-close`.
- `npm run extract` rebuilds `design/components.json` from the component pages.
- Standalone `cm-link` has a 2px block padding, so its hit area is at least 24px.
- `icons/sprite.svg`: the curated icons as one file of `<symbol>`s, built by `npm run build`. Use them with `<svg><use href="…/sprite.svg#search"/></svg>`.
- Docs: branded 404 page, typo-tolerant search, icon search ranks names first, earlier font loading, tighter specs tables, field demos spaced by `space-6`. Iconography loads the full Tabler set only on its Icon set tab.

## 2.1.0

- Installable as a package, with `styles.css`, `behavior` and other import paths.
- New behavior script for the nav bar, tabs, dialog and chips.
- `DESIGN.md` is rebuilt on every build and covers every token and component.
- Token usage notes rewritten without internal references.
- Nav bar, dialog, alert dismiss button and disabled text refined.
