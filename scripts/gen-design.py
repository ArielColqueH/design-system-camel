#!/usr/bin/env python3
# Builds DESIGN.md from dist/tokens.flat.json and design/components.json. Runs in `npm run build`.
import json, re, sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COMP = os.path.join(ROOT, 'design/components.json')
F = json.load(open(os.path.join(ROOT, 'dist/tokens.flat.json')))
C = json.load(open(COMP))
L, D = F['themes']['light'], F['themes']['dark']
U = F['usage']

def clean(t):
    return re.sub(r'\s+', ' ', t or '').strip()

def lum(h):
    m = re.match(r'#([0-9a-f]{6})', h or '', re.I)
    if not m: return None
    n = int(m.group(1), 16); rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
    f = lambda c: c / 12.92 if c <= .03928 else ((c + .055) / 1.055) ** 2.4
    return sum(w * f(c / 255) for w, c in zip([.2126, .7152, .0722], rgb))
def cr(a, b):
    x, y = lum(a), lum(b)
    if x is None or y is None: return None
    return (max(x, y) + .05) / (min(x, y) + .05)
def rate(v, ui=False):
    if v is None: return '—'
    tag = 'AAA' if v >= 7 and not ui else 'AA' if v >= 4.5 else ('UI 3:1' if v >= 3 else 'fails')
    return f'{v:.2f}:1 {tag}'

out = []
w = out.append
def table(head, rows):
    w('| ' + ' | '.join(head) + ' |'); w('|' + '---|' * len(head))
    for r in rows: w('| ' + ' | '.join(str(c).replace('|', '\\|').replace('\n', ' ') for c in r) + ' |')
    w('')
code = lambda s: f'`{s}`'

# ---------------------------------------------------------------- header
w('# Camel Design System')
w('')
w('Everything needed to design and build an interface with the Camel Design System: the rules, every token with its real value, the layout and responsive behavior, and every component with its anatomy, specs, states and HTML. It is written so that a person or an AI can follow it without seeing the documentation site.')
w('')
w(f"- **Version:** {json.load(open(os.path.join(ROOT, 'package.json')))['version']}. If the installed package has another version, read the DESIGN.md inside it.")
w('- **Source of truth:** `tokens.json`. `npm run build` turns it into the files in `dist/`.')
w('- **Docs:** https://ds.arielcolqueh.com/docs/ (every value here is shown live there, with a playground for each component).')
w('- **How to read this file:** rules written as "Always" or "Never" are hard constraints. When a value is needed, use the token named here, never the raw value.')
w('')

# ---------------------------------------------------------------- quick start
w('## Quick start')
w('')
w('### Install')
w('')
w('```bash')
w('npm install camel-design-system')
w('```')
w('')
w('With a bundler (Astro, Vite, Next.js):')
w('')
w('```js')
w('import "camel-design-system/styles.css";               // tokens, text styles, components and fonts')
w('import { initAll } from "camel-design-system/behavior"; // nav bar, tabs, dialog, chips, menus, section nav, entrances on scroll')
w('initAll();')
w('```')
w('')
w('Plain HTML, with the files copied from `dist/`:')
w('')
w('```html')
w('<html lang="en" data-theme="light">  <!-- or "dark" -->')
w('<head>')
w('  <meta name="viewport" content="width=device-width, initial-scale=1">')
w('  <link rel="preconnect" href="https://fonts.googleapis.com">')
w('  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>')
w('  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600&family=Zilla+Slab:wght@600&display=swap">  <!-- optional: loads the fonts sooner than the @import inside styles.css -->')
w('  <link rel="stylesheet" href="dist/styles.css">')
w('</head>')
w('<body>')
w('  <!-- your markup -->')
w('  <script type="module">import { initAll } from "./dist/behavior.js"; initAll();</script>')
w('</body>')
w('```')
w('')
w('### Surfaces')
w('')
w('`components.css` paints `<html>` and `<body>` with `surface-page` and `text-base-default`, and sets `color-scheme`, so the whole window, scrollbars and native controls follow the theme. For regions, use the surface classes; each works in light and dark:')
w('')
table(['Class', 'Ground', 'Use'], [
 ['`.cm-surface`', '`surface-page`', 'Resets a region to the page ground and its text color'],
 ['`.cm-surface--component`', '`surface-component`', 'Cards, panels and menus above the page'],
 ['`.cm-surface--tint`', '`surface-tint`', 'A warm section without a shadow'],
 ['`.cm-surface--wash`', '`surface-wash`', 'A stronger tint: selected areas, image frames'],
 ['`.cm-surface--secondary`', '`surface-secondary-tint`', 'Banners in the secondary hue'],
])
w('Combine them: `<section class="cm-surface cm-surface--tint">`. Put `data-theme="dark"` on a wrapper to show one region in the other theme.')
w('')
w('### Page container')
w('')
w('```html')
w('<main class="cm-page">…</main>  <!-- 16px gutters on phones, 32px on tablets, 48px on desktop; capped at 1280px -->')
w('```')
w('')
w('### Behavior')
w('')
table(['Component', 'What `initAll()` does', 'Markup it needs'], [
 ['Nav bar', 'Hamburger opens and closes the links, Escape closes', '`.cm-nav` with a `.cm-nav__toggle` button'],
 ['Tabs', 'Click, arrow keys, Home and End', '`.cm-tabs[role="tablist"]`, tabs with `aria-controls`'],
 ['Dialog', 'Opens as a modal and closes', '`data-cm-open="dialog-id"` on the opener, `data-cm-close` on buttons inside'],
 ['Chip', 'Toggles `aria-pressed`', '`data-cm-toggle` on the chip'],
 ['Section nav', 'Marks the section in view with `aria-current="true"` and keeps its link visible', '`.cm-sectionnav` with links to `#ids` of the page'],
 ['Any block', 'Brings it in the first time it is seen on scroll', '`data-cm-reveal`, or `data-cm-reveal="group"` on the parent'],
 ['Menu', 'Opens and closes the list; arrows, Home, End and Escape; closes on a click outside', '`.cm-menu` with a `.cm-menu__trigger` button and a `.cm-menu__list`. `data-cm-static` draws one open and unwired (for documentation)'],
])
w('Calling `initAll(root)` again is safe, so call it after adding markup (in Astro with view transitions, on `astro:page-load`). In React, manage open and selected state yourself instead of calling it on React-rendered markup.')
w('')
w('- Components use the `cm-` prefix (`.cm-btn`, `.cm-field`, …). Parts use `__` (`.cm-btn__label`), variants use `--` (`.cm-btn--primary`).')
w('- Fonts: **Zilla Slab** 600 (display) and **Hanken Grotesk** 400 and 600 (text), loaded from Google Fonts by `styles.css` (and `components.css`).')
w('- Theme: set `data-theme="light"` or `"dark"` on `<html>` (or on any wrapper to preview one theme inside another). To follow the system setting:')
w('')
w('```js')
w('document.documentElement.dataset.theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";')
w('```')
w('')

# ---------------------------------------------------------------- principles
w('## Principles (always apply)')
w('')
for p in [
 '**Tokens only.** Every color, space, size, radius, shadow and timing comes from a token. Never type a hex, a px gap, a radius or a duration in a component.',
 '**Roles, not values.** Components use semantic tokens (`surface-primary-default`), never primitives (`brown-500`) and never hex. That is what makes dark mode and rebrands free.',
 '**One primary action per view.** One brown primary button. Supporting actions use the secondary (olive), quiet or ghost style.',
 '**Flat at rest, tonal depth.** Separate areas with warm tints (`surface-tint`, `surface-wash`) and hairline borders. Shadows only appear on hover, press and overlays.',
 '**Sentence case everywhere.** A capital on the first letter only. Never all capitals (no `text-transform: uppercase`), never a capital on every word. Acronyms such as CSS keep their capitals.',
 '**Accessible by default.** Controls are at least 44px tall, focus is always visible (2px ring, 2px offset), text meets 4.5:1, status never relies on color alone (icon + word + color).',
 '**Phone first.** Base styles are the phone layout; larger screens add rules with `min-width` at the three breakpoints. Nothing scrolls sideways at 320px.',
 '**Readable when disabled.** Disabled controls are dimmed by their fill, but their text stays readable (6.7:1 light, 5.6:1 dark).',
 '**Quiet motion.** Short transitions from tokens, used as feedback. Every animation has a reduced-motion version.',
]: w('- ' + p)
w('')

# ---------------------------------------------------------------- color
w('## Colors')
w('')
w('Coffee brown is the brand and the one main action. Olive green supports it (secondary actions, calm links). Warm neutrals carry the page. Red, yellow, green and blue exist only to report status.')
w('')
w('### How color is structured: three layers')
w('')
table(['Layer', 'What it is', 'Example', 'Changes with the theme?', 'Use it in code?'], [
 ['1 · Primitives', 'The palette: fixed values named by hue and step. No meaning.', '`moss-500` = `#4d6534`', 'No', 'Never'],
 ['2 · Roles (semantic tokens)', 'What a color does (surface, text, border, icon, state). Each role aliases one primitive for light and one for dark.', '`surface-secondary-default`', 'Yes', 'Always'],
 ['3 · Components', 'The UI. Binds only to roles.', '`.cm-btn--secondary`', 'No', 'Use the components'],
])
w('In Figma: a "Primitives" variable collection (one mode) and a "Semantic" collection with **Light** and **Dark** modes whose variables alias primitives. In CSS:')
w('')
w('```css')
w('/* 3 · Component: knows only the role */')
w('.cm-btn--secondary { background: var(--surface-secondary-default); }')
w('/* 2 · Role: one alias per theme (tokens.css) */')
w('[data-theme="light"] { --surface-secondary-default: var(--moss-500); }')
w('[data-theme="dark"]  { --surface-secondary-default: var(--moss-400); }')
w('/* 1 · Primitive: a plain value (tokens.css) */')
w(f'--moss-500: {F["primitives"]["moss-500"]};  --moss-400: {F["primitives"]["moss-400"]};')
w('```')
w('')
w('To fix a color in dark mode, re-alias the role in the Dark mode. To rebrand, change the primitive steps. To make one component look different, give it another role. If a new need appears ("a slightly lighter brown"), add a role that says what it is for, with a value in both themes.')
w('')
w('### Which color for which job')
w('')
jobs = [('surface-page', 'The page ground.'), ('surface-component', 'Cards, menus, dialogs and fields, one step above the page.'), ('surface-tint', 'A warm layer to group a section or panel without a shadow.'), ('surface-wash', 'A stronger warm tint: selected items, the current nav link, image frames.'), ('surface-primary-default', 'The one main action. Its label is `static-white`.'), ('surface-secondary-default', 'Supporting actions next to a primary one.'), ('text-base-default', 'Body text and headings.'), ('text-base-neutral', 'Secondary text: hints, captions, quiet nav links.'), ('text-primary-default', 'Brand accents and brand-colored text (the logo).'), ('text-secondary-default', 'Calm text links inside paragraphs.'), ('border-light', 'Dividers and the border of cards.'), ('border-strong', 'Borders that must be seen: inputs, outlined controls (3:1).'), ('focus-primary', 'The keyboard focus ring. Never removed.'), ('surface-error-default', 'Error fill. Pair with `text-state-error` for messages.'), ('surface-disabled', 'Fill of a disabled control. Its text is `text-base-on-disabled`.')]
table(['Token', 'Light', 'Dark', 'Use it for'], [[code(n), L[n], D[n], u] for n, u in jobs])
w('### All semantic tokens')
w('')
w('Every role with its light and dark value. Use `var(--name)` in CSS.')
w('')
groups = {}
for n in L:
    p = n.split('-')[0]
    groups.setdefault(p if p in ('surface', 'text', 'icon', 'border') else 'other', []).append(n)
for g in ['surface', 'text', 'icon', 'border', 'other']:
    w(f'**{g.capitalize()}**'); w('')
    table(['Token', 'Light', 'Dark', 'Use'], [[code(n), L[n], D[n], clean(U.get(n, ''))] for n in groups.get(g, [])])
w('### Primitive palette')
w('')
ramps = {}
for k, v in F['primitives'].items():
    h, s = k.rsplit('-', 1); ramps.setdefault(h, []).append((int(s), v))
order = ['brown', 'moss', 'grey', 'red', 'yellow', 'green', 'blue', 'black', 'white']
table(['Ramp', 'Steps (light to dark)'], [[f'**{r}**', ', '.join(f'{s} `{v}`' for s, v in sorted(ramps[r]))] for r in order if r in ramps])
w('Brown is the primary hue, moss (olive green) the secondary. Grey, red, yellow, green and blue serve text, borders and status. Pick colors by role, never by matching step numbers across ramps (`moss-500` is about as dark as `brown-600`).')
w('')
w('### Contrast')
w('')
pairs = [('text-base-default', 'surface-page', 0), ('text-base-neutral', 'surface-page', 0), ('text-primary-default', 'surface-page', 0), ('text-secondary-default', 'surface-page', 0), ('static-white', 'surface-primary-default', 0), ('static-white', 'surface-secondary-default', 0), ('text-on-warning', 'surface-warning-default', 0), ('text-on-information', 'surface-information-default', 0), ('text-state-error', 'surface-page', 0), ('text-state-success', 'surface-page', 0), ('text-state-warning', 'surface-page', 0), ('text-state-information', 'surface-page', 0), ('text-base-on-disabled', 'surface-disabled', 0), ('text-base-default', 'surface-wash', 0), ('border-strong', 'surface-page', 1), ('icon-warning', 'surface-page', 1)]
table(['Foreground', 'On', 'Light', 'Dark'], [[code(a), code(b), rate(cr(L[a], L[b]), ui), rate(cr(D[a], D[b]), ui)] for a, b, ui in pairs])
w('Targets: text 4.5:1 (AA), borders and icons that carry meaning 3:1. Never put white text on yellow or light blue fills; use `text-on-warning` and `text-on-information`. `text-primary-default` is for accents, not body copy. Status is always an icon plus a word plus a color, so it survives color blindness and greyscale.')
w('')

# ---------------------------------------------------------------- typography
w('## Typography')
w('')
fam = F['fontFamilies']
table(['Family', 'Stack', 'Use'], [['Display', code(fam['display']), 'Headings and the brand. Weight 600.'], ['Sans', code(fam['sans']), 'Body text and all UI. Weights 400 and 600.']])
rows = []
for n, s in F['typeStyles'].items():
    size = s['fontSize']; fl = s.get('fluid')
    sz = f"`clamp({fl['min']}, {fl['preferred']}, {size})`" if fl else f'`{size}`'
    rows.append([code('.type-' + n), 'Display' if s['family'] == 'display' else 'Sans', sz, s['lineHeight'], s['fontWeight'], s.get('letterSpacing', '0')])
table(['Class', 'Family', 'Size', 'Line height', 'Weight', 'Tracking'], rows)
for r in ['Pick a style by role (`.type-title` for a section title), never set size or weight by hand.',
          'Only display, headline and title are fluid (they shrink between a phone minimum and a desktop maximum). Body text stays the same size everywhere and never goes below 14px (`body-small`) for text people must read.',
          'Sizes are in `rem` so the browser font setting still works. Never size text in `px`, never use `vw` alone.',
          'Keep reading lines to about 45 to 75 characters (`max-width: 65ch`). One `h1` per page; don\'t skip heading levels.',
          'Sentence case, no all capitals, no title case.']: w('- ' + r)
w('')

w('In your own CSS, every style is also available as `--type-<name>-size` and `--type-<name>-leading` (for example `var(--type-body-size)`), with `--font-display` and `--font-sans` for the families.')
w('')

# ---------------------------------------------------------------- spacing
w('## Spacing')
w('')
w('One scale on a 4px base, with a few half steps for tight details. CSS variables cannot contain a dot: `space-2.5` is `--space-2-5`.')
w('')
table(['Token', 'Value', 'Use'], [[code(k), v, clean(U.get(k, ''))] for k, v in F['spacing'].items()])
table(['Group', 'Steps', 'For'], [['Fine', '`space-0.5` to `space-2.5` (2 to 10px)', 'Icon nudges, dot offsets, gaps between an icon and its label.'], ['Component', '`space-3` to `space-6` (12 to 24px)', 'Padding inside buttons, tags, cards and fields; gaps between their parts.'], ['Layout', '`space-7` to `space-12` (28 to 48px)', 'Between blocks on a page: form groups, cards in a list.'], ['Section', '`space-16`, `space-24` (64, 96px)', 'Between major page sections on web.']])
for r in ['Padding on the parent and `gap` between children. Avoid margins on children.', 'Related things close (`space-2` inside a field), separate things far (`space-6` between fields, `space-12` between sections).', 'Never a value off the scale (no `13px`, no `22px`).']: w('- ' + r)
w('')

# ---------------------------------------------------------------- sizing
w('## Sizing')
w('')
table(['Token', 'Value', 'Use'], [[code(k), v, clean(U.get(k, ''))] for k, v in F['size'].items()])
for r in ['Every button, field, select, link row and icon button is at least 44px tall: `min-height: var(--control-min-height)`, never `height`, so it grows with text zoom.', 'Nothing clickable is smaller than 24px. Aim for 44px.', 'Every border is `border-width` (1px). Heavier strokes (`stroke-2`) only for errors and emphasis.', 'Focus: `outline: var(--focus-ring-width) solid var(--focus-primary); outline-offset: var(--focus-ring-offset);` on `:focus-visible`. Never remove or thin it.']: w('- ' + r)
w('')

# ---------------------------------------------------------------- radius
w('## Radius')
w('')
table(['Token', 'Value', 'Use'], [[code(k), v, clean(U.get(k, ''))] for k, v in F['radius'].items()])
for r in ['Controls (buttons, fields, selects, icon buttons, nav links): `radius-md`.', 'Cards and image frames: `radius-lg`. Large surfaces (dialogs, panels, banners): `radius-xl`.', 'Labels (tags, chips, badges): `radius-pill`. Fine marks (progress, checkbox box): `radius-xs`, `radius-sm`.', 'Nested corners: inner radius = outer radius minus the padding between them (use the nearest smaller token, or none).', 'Never `radius-pill` on a large container. Never a one-off value. The focus ring follows the element radius.']: w('- ' + r)
w('')

# ---------------------------------------------------------------- shadow
w('## Shadow and depth')
w('')
table(['Token', 'Value', 'Use'], [['none', '`box-shadow: none`', 'Every surface at rest. Depth comes from tonal layers and borders.']] + [[code(k), code(v), clean(U.get(k, ''))] for k, v in F['shadow'].items()])
for r in ['No shadow at rest on cards, panels or fields.', 'Shadows are black at low opacity and the same in both themes; in dark mode depth mostly comes from `surface-component` against `surface-page` plus `border-light`.', 'Never a custom or tinted `box-shadow`. A shadow is never the only cue.']: w('- ' + r)
w('')

w('### Layers')
w('')
table(['Token', 'Value', 'Use'], [[code(k), v, clean(U.get(k, ''))] for k, v in F['layer'].items()])

# ---------------------------------------------------------------- motion
w('## Motion')
w('')
table(['Token', 'Value', 'Use'], [[code(k), v, clean(U.get(k, ''))] for k, v in F['motion'].items()])
for r in ['Hover, press, focus: `duration-fast` + `easing-standard`, animating color, background, shadow or a small transform.', 'The components already move, with six movements: **press** (buttons, icon buttons and chips shrink a little), **rise** (Nav card and `cm-card--link` lift on hover), **grow** (the image of a linked Media card or Feature grows inside its frame; its title does not change), **mark** (checks, dots, tab underline and progress grow into place), **open** (menu, dialog, accordion, tab panel and phone menu fade in) and **enter** (optional). Do not add other hover effects to them.', 'Things that open, enter or rise: `duration-base` + `easing-out`. They leave in `duration-fast`. An image that grows or a block that enters on scroll: `duration-slow` + `easing-out`.', 'To bring a block in on scroll add `data-cm-reveal`; `data-cm-reveal="group"` brings in its children one after another. `initAll()` runs it, once per block, and everything shows without it. Add `data-cm-enter` to something you insert after an action, such as an alert. Use them on whole blocks, not on every paragraph.', 'On hover only links and controls move. A container that is not a link stays still.', 'Animate `translate`, `scale`, `opacity`, color and shadow; never `width`, `height` or `top` (the Accordion and the Progress bar are the only exceptions, and they are built in).', 'Every animation has a `prefers-reduced-motion: reduce` version that removes movement but keeps feedback (for example a linear color fade).', 'Nothing flashes more than three times a second. Loops can be stopped or are tiny and decorative.']: w('- ' + r)
w('')

# ---------------------------------------------------------------- responsive
w('## Breakpoints, grid and responsive layout')
w('')
table(['Token', 'Value', 'Use'], [[code(k), v, clean(U.get(k, ''))] for k, v in F['breakpoint'].items()])
w('Write the phone layout first, then add rules with `min-width`:')
w('')
w('```css')
w('.grid { display: grid; gap: var(--space-4); grid-template-columns: repeat(4, 1fr); padding-inline: var(--gutter-mobile); }')
w('@media (min-width: 768px)  { .grid { grid-template-columns: repeat(8, 1fr);  padding-inline: var(--gutter-tablet); } }')
w('@media (min-width: 1024px) { .grid { grid-template-columns: repeat(12, 1fr); padding-inline: var(--gutter-desktop); } }')
w('/* or use the built-in container: <main class="cm-page"> (16 / 32 / 48px gutters, content capped at 1280px) */')
w('```')
w('')
table(['Topic', 'Phone (below 768px)', 'Tablet and desktop'], [
 ['Page gutter', '`gutter-mobile` (16px)', '`gutter-tablet` (32px) from 768px, `gutter-desktop` (48px) from 1024px; content capped at `content-wide` (1280px). `.cm-page` applies all three'],
 ['Grid', '4 columns', '8 columns from 768px, 12 from 1024px'],
 ['Nav bar', 'Brand plus a hamburger icon; links stack full width when open; the icon turns into an X', 'Brand left, links in a row, tools (icon buttons) right'],
 ['Dialog', 'Screen width minus 16px each side; action buttons stack full width, primary on top', '400px wide, centered; actions in a row, aligned right'],
 ['Forms', 'One column, full width; submit button full width at the end', 'One column up to about 480px; two columns only for short related fields; submit hugs its content, left aligned'],
 ['Cards, nav cards', 'One column, full width', 'Two or three across (`repeat(auto-fit, minmax(…, 1fr))`)'],
 ['Tabs', 'Scroll sideways if they do not fit; keep three or four', 'All in a row'],
 ['Tables', 'Scroll inside their own container, never the page', 'Full width'],
 ['Section spacing', '`space-12` between sections', '`space-16` to `space-24` between major sections'],
 ['Type', 'Display, headline and title shrink fluidly; body stays the same size', 'Full size'],
])
for r in ['Use only these three breakpoints; no one-off widths like 900px. Change the layout where the content breaks, not for specific devices.', 'No horizontal page scroll at 320px. Test at 320, 375, 768, 1024, 1280 and 1440px, and at 200% zoom.', 'Hover is extra feedback only. Never hide navigation or actions behind hover; there is no hover on a phone.']: w('- ' + r)
w('')

# ---------------------------------------------------------------- page layout
w('## Page layout')
w('')
for r in ['A sticky top bar (the Nav bar) at 72px on web and 56px on phones, on `surface-header` (translucent page color with a blur) and a `border-light` bottom border.', 'Content inside `.cm-page`: centered, capped at `content-wide`, with the page gutter on the sides (16px phones, 32px tablets, 48px desktop).', 'Sections separated by `space-12` to `space-24`; related blocks by `space-8`. Group a section on a `surface-tint` panel or a `surface-component` card with `border-light` and `radius-lg` or `radius-xl` instead of a shadow.', 'A page has one `h1`, a short lead paragraph under it, then sections with `h2`. Reading text is capped at about 65 characters per line; containers, tables and demos use the full width.', 'Every page ends with the same `.cm-footer`; a `.cm-banner` just above it can carry the last call to action.', 'A "Skip to content" link is the first Tab stop.']: w('- ' + r)
w('')

# ---------------------------------------------------------------- iconography
w('## Iconography')
w('')
for r in ['One family: **Tabler Icons**, outline style (v3, MIT). Inline the SVG so it takes `currentColor`. The full set is browsable in the docs; the system ships the ones it uses in `icons/`.',
          'Sizes: `icon-size-sm` 16px (inline with text, inside buttons, chips, fields), `icon-size-md` 20px (icon buttons, list rows, alerts), `icon-size-lg` 24px (navigation, nav cards, standalone).',
          'Stroke: `stroke-2` at 16px, `stroke-1.5` at 20 and 24px. One stroke per size, everywhere. Never fill an outline icon or add a second color.',
          'Color with an icon token through `currentColor`: `icon-primary-default`, `icon-secondary-default`, `icon-neutral`, `icon-disabled`, `icon-error`, `icon-success`, `icon-warning`, `icon-information`, and `icon-primary-invert` on a brown fill.',
          'An icon next to text is decorative: `aria-hidden="true"`. An icon-only button needs `aria-label` and a 44px target. Use icon-only only for universal actions (close, search, menu); otherwise add a word.',
          'On a colored surface (an alert, a banner) use the bare icon button (`cm-iconbtn--bare`): no fill or border, it takes the text color and tints itself on hover.',
          'Never emoji or another icon family for UI, never odd sizes like 18px, never a hard-coded color.']: w('- ' + r)
w('')
w('```html')
w('<svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"')
w('     stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">…</svg>')
w('```')
w('')

# ---------------------------------------------------------------- patterns
w('## Patterns')
w('')
w('### Forms')
w('')
table(['The user needs to…', 'Use', 'Why'], [['Type free text, a number, an email', 'Text field', 'The only control for open answers.'], ['Pick one of five or more options', 'Select', 'Saves space. A native control; its open list looks like the Menu list where supported.'], ['Pick one of two to four options', 'Radio group', 'All options visible at a glance.'], ['Turn one thing on or off, or pick several', 'Checkbox', 'Independent choices.'], ['Turn a setting on or off immediately', 'Switch', 'Takes effect without submitting.'], ['Filter or narrow a list', 'Chip', 'Instant and reversible. Not a form answer.'], ['Submit the form', 'Button', 'One primary action at the end.']])
for r in ['Fields stacked with `space-6` between them; `space-2` between label, input and hint inside a field.', 'A visible label above every field, connected with `for` and `id`. A placeholder is only an example, never the label.', 'Validate when the person leaves a field or submits, not on every keystroke. Clear the error as soon as the value is fixed.', 'A hint says what is expected; an error replaces it in the same place, with an icon, the problem and how to fix it. Never red alone, never just "Invalid". Use `aria-invalid="true"` and `aria-describedby`.', 'Mark the few optional fields "(optional)" instead of marking required ones with an asterisk. On submit, move focus to the first invalid field.', 'Radios and related checkboxes sit in a `<fieldset>` with a `<legend>`. Keep the user\'s input after an error.']: w('- ' + r)
w('')
w('### Navigation')
w('')
table(['The user needs to…', 'Use'], [['Move between the main sections of the site', 'Nav bar'], ['Switch between views of the same content', 'Tabs'], ['Open a larger destination with a title and a description', 'Nav card'], ['Do a small action or open a tool (close, search, theme)', 'Icon button'], ['Go somewhere from inside a sentence', 'Text link (olive, underlined)'], ['Show where a page sits in a hierarchy', 'Breadcrumb'], ['Reach more links or actions than fit in view', 'Menu (dropdown)']])
for r in ['Always show where the person is: the current nav link sits on a tinted pill and has `aria-current="page"`; tabs show the selected tab.', 'Five or fewer links in the main bar, short noun labels, sentence case.', 'Links go somewhere, buttons do something, tabs change the view. Never swap them.', 'Each `<nav>` has its own `aria-label`. Every link, tab and button is reachable by keyboard and 44px tall.']: w('- ' + r)
w('')

# ---------------------------------------------------------------- components
w('## Components')
w('')
w('Every component reads only semantic tokens, so it works in both themes. Pick one by what it is for:')
w('')
PURPOSE = [('Actions', ['button', 'icon-button', 'link', 'menu']), ('Form controls', ['text-field', 'textarea', 'select', 'checkbox', 'radio', 'switch', 'chip']),
 ('Navigation', ['nav-bar', 'section-nav', 'tabs', 'breadcrumb', 'nav-card', 'stepper']), ('Content', ['card', 'media-card', 'stat', 'description-list', 'steps', 'accordion', 'tag']),
 ('Feedback', ['alert', 'dialog', 'status-panel', 'badge', 'progress']), ('Page sections', ['page-header', 'feature', 'banner', 'promo-card', 'footer']),
 ('Charts', ['bar-list', 'column-chart', 'stacked-bar', 'unit-chart', 'unit-matrix', 'chart', 'chart-molecules', 'chart-atoms'])]
_p = [k for _, ks in PURPOSE for k in ks]
assert sorted(_p) == sorted(C), 'PURPOSE must list every component once: ' + str(set(_p) ^ set(C))
table(['Purpose', 'Components'], [[p, ', '.join(C[k]['name'] for k in ks)] for p, ks in PURPOSE])
w('Below they are ordered by atomic level: **atoms** work alone, **molecules** combine atoms into one unit, **organisms** form a section of a page.')
w('')
LV = {'Atom': 'Atoms', 'Molecule': 'Molecules', 'Organism': 'Organisms', 'Chart': 'Charts'}
order = [('Atom', ['button', 'icon-button', 'link', 'checkbox', 'radio', 'switch', 'chip', 'tag', 'badge', 'progress']), ('Molecule', ['text-field', 'textarea', 'select', 'menu', 'tabs', 'nav-card', 'card', 'media-card', 'alert', 'banner', 'stat', 'description-list', 'steps', 'stepper', 'status-panel', 'promo-card', 'accordion', 'breadcrumb']), ('Organism', ['page-header', 'nav-bar', 'section-nav', 'footer', 'feature', 'dialog']), ('Chart', ['chart', 'bar-list', 'column-chart', 'stacked-bar', 'unit-chart', 'unit-matrix', 'chart-atoms', 'chart-molecules'])]
table(['Component', 'Level', 'Classes'], [[C[k]['name'], lv, ' '.join(code(x) for x in C[k].get('css', []))] for lv, ks in order for k in ks])
TF_CODE = '''<div class="cm-field">
  <label class="cm-field__label" for="email">Email address</label>
  <input class="cm-field__input" id="email" type="email" aria-describedby="email-hint">
  <p class="cm-field__hint" id="email-hint">We only use it to confirm your booking</p>
</div>

<!-- error: the hint becomes the message, with an icon -->
<div class="cm-field cm-field--error">
  <label class="cm-field__label" for="email2">Email address</label>
  <input class="cm-field__input" id="email2" type="email" aria-invalid="true" aria-describedby="email2-hint" value="mia@">
  <p class="cm-field__hint hint-i" id="email2-hint"><svg aria-hidden="true">…</svg><span>Enter an email like name@example.com</span></p>
</div>'''
EXTRA = {
 'nav-bar': ['On phones the links hide behind a **hamburger icon** (`.cm-nav__toggle`, icon only, 44px, `aria-label="Open menu"`). It toggles `data-open` on `.cm-nav` and `aria-expanded`; while open, the icon turns into an X and the label becomes "Close menu". `data-label-open` and `data-label-close` on the button set those texts in any language; a name given with `aria-labelledby` or your own `aria-label` is left alone. Escape closes the menu and returns focus to the icon.', '`.cm-nav__tools` sits on the right on web, and in a row under the links when the phone menu is open.', 'A dropdown inside the bar: put a `.cm-menu` in an `<li>` of `.cm-nav__links` and add `cm-nav__menu` to its `.cm-menu__trigger`. It looks like a nav link; on a phone the list opens in place.', 'Links are quiet (`text-base-neutral`, regular weight). Hover: `text-base-default` on `surface-tint`. The current page: `text-base-default`, semibold, on a `surface-wash` pill with `radius-md`. No underline, no secondary color.'],
 'dialog': ['Use a native `<dialog class="cm-dialog cm-dialog--modal">` opened with `showModal()`, so focus is trapped and Escape closes it. Width: 400px on tablet and desktop; on phones the screen width minus 16px each side, with the action buttons stacked full width (primary on top). Padding `space-6`, title 24px, `radius-xl`, `shadow-large`, a 60% black backdrop.'],
 'alert': ['The dismiss control is the bare icon button (`cm-iconbtn cm-iconbtn--bare`): no fill or border, the text color, a tint of that color on hover; 32px inside the alert with a 44px hit area.'],
 'icon-button': ['Variant `cm-iconbtn--bare` for colored surfaces: transparent, takes the text color, tints itself with that color on hover and press.'],
 'card': ['**Link card**, `cm-card cm-card--link`: put one real link in `.cm-card__title` and its area covers the whole card, which lifts on hover. It also works with a Feature: `cm-card cm-card--link cm-feature`, with the link in `.cm-feature__title`. Buttons and links in the actions stay on top. Never wrap a card in an `<a>`.'],
 'text-field': ['Disabled fields keep their value readable: `surface-disabled` fill with `text-base-on-disabled` text.'],
}
for lv, ks in order:
    w(f'### {LV[lv]}')
    if lv == 'Chart':
        w('')
        w('Charts live in their own files, so a page without charts loads nothing. They are HTML and CSS: every value is a custom property, `style="--value:63"`, from 0 to 100. Everything shows without JavaScript; `initCharts()` only adds the entrance animation.')
        w('')
        w('```js')
        w('import "camel-design-system/styles.css";')
        w('import "camel-design-system/charts.css";')
        w('import { initCharts } from "camel-design-system/charts"; // optional')
        w('initCharts();')
        w('```')
        w('')
        table(['The data', 'Use'], [['Categories without an order, from most to least', 'Bar list'], ['The same categories in two groups', 'Bar list, comparison'], ['Ranges in order, such as age', 'Column chart'], ['Parts of a whole in order, such as never to always', 'Stacked bar'], ['A share people should feel, such as 7 of 10', 'Unit chart'], ['Few cases by group and range', 'Unit matrix'], ['One number', 'Stat, not a chart']])
        for r in ['The title says what the chart shows, not the conclusion. The note always gives the size of the sample.', 'Color never works alone: a legend and visible labels go with it, and every chart has its data in a table.', 'A stacked bar has up to five ordered groups, plus "Other" in `chart-rest`, always last. For more than two groups without an order, use a Bar list.', 'Charts are brown. One group uses `chart-1`, the primary brown; a second group uses `chart-2`, a very dark brown in light and a very light one in dark; ordered answers use `chart-seq-1` to `chart-seq-5`. Never green or blue in a chart: olive is for supporting actions, and green and blue report a status.', 'Use `chart-1` and `chart-2` for the same group in every chart of a page. Text uses text tokens, never the color of a series.', 'If rounded percentages do not add up to 100, say so in a note.']: w('- ' + r)
    w('')
    for k in ks:
        c = C[k]
        w(f'#### {c["name"]}')
        w('')
        w(c.get('lead', ''))
        w('')
        meta = [f'**Level:** {c.get("level", lv)}']
        if c.get('Built from'): meta.append(f'**Built from:** {c["Built from"]}')
        if c.get('Used in'): meta.append(f'**Used in:** {c["Used in"]}')
        if c.get('css'): meta.append('**CSS:** ' + ' '.join(code(x) for x in c['css']))
        for m in meta: w('- ' + m)
        w('')
        for t, items in c.get('use', []):
            if items:
                w(f'**{t}:**'); w('')
                for it in items: w('- ' + it.rstrip('.') + '.')
                w('')
        for e in EXTRA.get(k, []): w(e); w('')
        if c.get('anatomy'):
            w('**Anatomy**'); w('')
            for i, a in enumerate(c['anatomy'], 1): w(f'{i}. {a}')
            w('')
        for p in c.get('pieces', []):
            w(f"**{p['name']}.** {p['what']}"); w('')
            for f_ in p['facts']: w(f'- {f_[0]}: {f_[1]}')
            w('')
            w('```html'); w(p['html']); w('```'); w('')
        if c.get('variants'):
            w('**Variants**'); w('')
            for n, d in c['variants']: w(f'- **{n}:** {d}')
            w('')
        if c.get('specs'):
            w('**Specs**'); w('')
            table(['Property', 'Value', 'Token', 'Note'], [[a, b, code(t) if t and t != '—' else '—', n] for a, b, t, n in c['specs']])
        if c.get('tokens'):
            w('**Tokens**'); w('')
            if len(c['tokens'][0]) == 4:
                table(['Variant', 'State', 'Fill', 'Label'], [[r[0], r[1], code(r[2]), code(r[3])] for r in c['tokens']])
            else:
                table(['Part', 'Property', 'Token'], [[r[0], r[1], ' '.join(code(x) for x in r[2].replace(',', ' ').split() if x not in ('·', '/', '+'))] for r in c['tokens']])
        if c.get('js'):
            w('**Behavior**'); w('')
            table(['Topic', 'How it works'], c['js'])
        if c.get('behavior'):
            w('**Web and mobile**'); w('')
            table(['Topic', 'Web', 'Mobile'], [r + [''] * (3 - len(r)) for r in c['behavior'] if len(r) >= 2])
        if c.get('a11y'):
            w('**Accessibility**'); w('')
            for a in c['a11y']: w('- ' + a)
            w('')
        if c.get('rules'):
            w('**Rules**'); w('')
            for r in c['rules']: w(f'- {r[0]}' + (f' *({r[1]})*' if len(r) > 1 and r[1] else ''))
            w('')
        snippet = TF_CODE if k == 'text-field' else c.get('html') or c.get('code')
        if snippet:
            w('**HTML**'); w('')
            w('```html'); w(snippet); w('```'); w('')

# ---------------------------------------------------------------- writing + a11y + checklist
w('### Shared modifiers and helpers')
w('')
table(['Class', 'What it does'], [
 ['`.cm-check--error`, `.cm-select--error`', 'Error look for a Checkbox and a Select. Add `aria-invalid="true"` to the control and a message in words'],
 ['`.cm-badge--closed`, `.cm-badge--soon`, `.cm-badge--live`', 'Status colors of a Badge. `.cm-dot` is its dot; add `.cm-dot--live` to make it pulse, for something happening now'],
 ['`.cm-bar--rest`, `.cm-column--2`, `.cm-column--rest`, `.cm-unit--rest`, `.cm-unit--seq-1` to `--seq-5`', 'Chart colors: second series, the rest, and the ordered scale'],
 ['`.cm-visually-hidden`', 'Text only for screen readers'],
 ['`.cm-stage`, `.cm-stage--col`', 'A padded row, or a column, to lay out examples'],
 ['`.cm-focusable`', 'The system focus ring on an element of your own'],
])
w('**Deprecated, removed in 3.0:** `.cm-project`, `.cm-panel` and `.cm-hero-card`, with their parts. Use `.cm-feature`, `.cm-status` and `.cm-promo`.')
w('')
w('## Writing')
w('')
for r in ['Sentence case for every label, button, heading and menu item. Never all capitals, never title case.', 'Buttons start with a verb and say what happens ("Book a walk", "Save changes"), one to three words, no trailing period.', 'Errors name the problem and the fix ("Enter an email like name@example.com"), never just "Invalid".', 'Short noun labels in navigation ("Work", "About").', 'Name a setting, not an action, on switches ("Email notifications").']: w('- ' + r)
w('')
w('## Accessibility checklist')
w('')
for r in ['Text uses a `text-*` token on a surface it is listed for (4.5:1); controls and meaningful icons reach 3:1.', 'Every status shows an icon and a word, not just a color.', 'Keyboard focus is visible on every control (2px `focus-primary` ring, 2px offset).', 'Every control is at least 44px tall (24px absolute floor); icon-only buttons have `aria-label`.', 'Every field has a visible label; errors use `aria-invalid` and `aria-describedby`; groups use `fieldset` and `legend`.', 'Landmarks: `<nav aria-label>`, one `h1`, a skip link; the current page uses `aria-current="page"`.', 'Checked in light and dark, at 320px, at 200% zoom, and with reduced motion.']: w('- [ ] ' + r)
w('')
w('## Do and don\'t')
w('')
table(['Do', 'Don\'t'], [
 ['`background: var(--surface-primary-default)`', '`background: #a75e2a` or `var(--brown-500)` in a component'],
 ['One primary button per view', 'Two primary buttons side by side'],
 ['`min-height: var(--control-min-height)`', 'A fixed small `height` or a control under 24px'],
 ['Tonal surfaces and hairline borders at rest', 'Shadows on resting cards, custom or tinted shadows'],
 ['`.type-title` for a section title', '`font: 600 30px Georgia` or text sized in px'],
 ['Gaps and padding from the space scale', 'Values like `13px` or `22px`'],
 ['Sentence case labels', 'All capitals or Title Case'],
 ['Icon + word + color for status', 'Red text alone'],
 ['Phone first with `min-width` at 768, 1024 and 1280px', 'Desktop first with `max-width` overrides, one-off breakpoints'],
 ['The focus ring on every control', '`outline: none`'],
])
w('## Files')
w('')
table(['File', 'What it is'], [['`tokens.json`', 'Source of every token. Edit it, then run `npm run build`.'], ['`dist/styles.css`', 'Everything in one file: tokens, text styles, components and fonts.'], ['`dist/behavior.js`', 'The component behavior.'], ['`dist/charts.css`', 'The charts. Not part of `styles.css`.'], ['`dist/charts.js`', '`initCharts()`, the entrance of the charts.'], ['`dist/tokens.css`', 'Every token as a CSS custom property, with a block per theme.'], ['`dist/typography.css`', 'The `.type-*` text styles.'], ['`dist/components.css`', 'The `cm-` components.'], ['`dist/tokens.flat.json`', 'Every token resolved to plain values, for tools that are not CSS.'], ['`dist/tailwind.preset.cjs`', 'A Tailwind preset pointing at the CSS variables.'], ['`icons/`', 'The Tabler icons the system uses (MIT license included). `icons/tabler/` holds the full outline set for the docs.'], ['`DESIGN.md`', 'This file.']])

open(os.path.join(ROOT, 'DESIGN.md'), 'w').write('\n'.join(out).rstrip() + '\n')
print('DESIGN.md:', len(out), 'lines')
