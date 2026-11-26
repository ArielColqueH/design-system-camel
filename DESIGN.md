# Camel Design System

One set of design tokens in two themes (light and dark). The palette is built on coffee brown and olive green. Source of truth: `tokens.json`. Docs: every foundation and component has its own page under `/docs/`.

Use this file as context for a designer or an AI tool: it says what the system is, which values it uses, and the rules for using them.

## Principles

- **Flat at rest, tonal depth.** Separate layers with tinted surfaces (`surface-tint`, `surface-wash`), not shadows. Shadows appear only on interaction and overlays.
- **Accessibility first.** Controls are at least 44px tall. The focus ring is 2px with a 2px offset, always visible on keyboard focus. Check contrast before pairing a text token with a surface token.
- **One call to action.** Only one primary button per view. Supporting actions use the secondary (green) style.
- **Sentence case** for every label, button and heading: a capital on the first letter, lowercase for the rest. Never set text in all capitals (no `text-transform: uppercase`) and never capitalize every word. Acronyms such as CSS or WCAG keep their capitals.
- **Use tokens, never raw values.** Components read CSS variables, so both themes work without changes.

## Themes

Set `data-theme="light"` or `data-theme="dark"` on `<html>`. With no attribute you get light.

## Color

### Primitives

| Family | Steps |
|---|---|
| Brown (primary) | 25 `#fbf7f5`, 100 `#eddfd4`, 150 `#e5cfbf`, 200 `#dcbfaa`, 300 `#ca9e7f`, 400 `#b97e55`, 500 `#a75e2a`, 600 `#864b22`, 700 `#643819`, 800 `#432611`, 900 `#2a1e15`, 950 `#1e1610` |
| Moss (secondary) | 50 `#f0f4ec`, 100 `#e0ebd6`, 150 `#cfe3bd`, 200 `#bdd9a1`, 300 `#8caa6f`, 400 `#5c793e`, 500 `#4d6534`, 600 `#364724`, 700 `#2d3a1f`, 800 `#252f1a`, 900 `#1f2716`, 950 `#1a2213` |
| Green (success) | 50 `#c7e8d6`, 300 `#61ae89`, 400 `#2b976c`, 500 `#007e55`, 600 `#006543`, 800 `#003320` |
| Blue (information, focus) | 50 `#e3f2fa`, 300 `#66b7e3`, 400 `#34a0da`, 500 `#0288d1`, 600 `#026da7`, 800 `#013654` |
| Yellow (warning) | 50 `#f8f2e2`, 400 `#c89e00`, 500 `#bc8903`, 600 `#976d04`, 800 `#523300` |
| Red (error) | 50 `#fbeae9`, 300 `#e58280`, 400 `#dc595b`, 500 `#d32d3d`, 600 `#a92530`, 700 `#7f1b23`, 800 `#562323` |
| Grey | 50 `#f5f5f5`, 200 `#d8d8d8`, 400 `#b1b1b1`, 500 `#9e9e9e`, 600 `#808080`, 700 `#636363`, 800 `#454545` |

### Semantic tokens (light / dark)

| Token | Light | Dark | Use |
|---|---|---|---|
| `surface-page` | `#ffffff` | `#0b0b0b` | Page ground |
| `surface-component` | `#ffffff` | `#161616` | Cards, menus, dialogs, fields |
| `surface-tint` | `#fbf7f5` | `#1e1610` | Warm layer for sections and panels |
| `surface-wash` | `#eddfd4` | `#2a1e15` | Image frames, progress track |
| `surface-secondary-tint` | `#f0f4ec` | `#1a2213` | Banner ground |
| `surface-disabled` | `#d8d8d8` | `#454545` | Disabled control fill |
| `surface-primary-default` | `#a75e2a` | `#a75e2a` | Primary button fill (label is white) |
| `surface-primary-hover` / `pressed` | `#864b22` / `#643819` | same | Primary states |
| `surface-secondary-default` | `#4d6534` | `#5c793e` | Secondary button fill (label is white) |
| `surface-error-default` | `#d32d3d` | `#d32d3d` | Destructive and error fill |
| `text-base-default` | `#0b0b0b` | `#ffffff` | Body text |
| `text-base-neutral` | `#636363` | `#9e9e9e` | Secondary text |
| `text-primary-default` | `#a75e2a` | `#b97e55` | Brand text and links |
| `text-secondary-default` | `#4d6534` | `#bdd9a1` | Secondary brand text |
| `text-state-error` | `#d32d3d` | `#e58280` | Error text |
| `text-state-success` | `#007e55` | `#61ae89` | Success text |
| `border-light` | `#d8d8d8` | `#454545` | Default dividers and field borders |
| `border-strong` | `#808080` | `#808080` | Emphasized borders |
| `border-primary-default` | `#a75e2a` | `#a75e2a` | Primary outlines |
| `focus-primary` | `#0288d1` | `#0288d1` | Focus ring |

Full list (94 semantic tokens, including hover, pressed, focused and disabled variants and the status colors) lives in `dist/tokens.css` and `dist/tokens.flat.json`.

## Typography

| Family | Stack | Use |
|---|---|---|
| Display | "Zilla Slab", Georgia, serif | Headings |
| Sans | "Hanken Grotesk", system-ui, sans-serif | Body and UI |

| Style | Family | Size | Line height | Weight |
|---|---|---|---|---|
| `display` | Display | 4rem (fluid, min 2.5rem) | 1.08 | 600 |
| `headline` | Display | 3.25rem (fluid, min 2.125rem) | 1.12 | 600 |
| `title` | Display | 1.875rem (fluid, min 1.375rem) | 1.2 | 600 |
| `body` | Sans | 1.0625rem | 1.8 | 400 |
| `body-compact` | Sans | 1rem | 1.5 | 400 |
| `body-small` | Sans | 0.875rem | 1.6 | 400 |
| `label` | Sans | 0.875rem | 1.4 | 600 |

Apply with the `.type-*` classes from `dist/typography.css`.

## Spacing

4px base. Tokens: `space-0.5` 2px, `space-1` 4px, `space-2` 8px, `space-3` 12px, `space-4` 16px, `space-5` 20px, `space-6` 24px, `space-8` 32px, `space-10` 40px, `space-12` 48px, `space-16` 64px, `space-24` 96px.

## Radius

`radius-xs` 2px, `radius-sm` 4px, `radius-md` 8px, `radius-lg` 12px, `radius-xl` 16px, `radius-2xl` 32px, `radius-3xl` 48px, `radius-4xl` 96px, `radius-pill` 9999px.

## Shadow

Only on interaction and overlays: `shadow-interaction` `0 4px 16px rgba(0,0,0,.12)`, `shadow-pressed` `0 1px 4px rgba(0,0,0,.08)`, `shadow-large` `0 12px 32px rgba(0,0,0,.16)`.

## Sizing

Control min height 44px. Hit target floor 24px. Border 1px. Focus ring 2px, offset 2px. Gutter 24px desktop, 16px mobile. Content max width 1280px. Icon sizes 16, 20 and 24px. Icon strokes 0.5, 1, 1.5 and 2px.

## Motion

Durations: fast 150ms, base 300ms, slow 600ms, loop 1600ms. Easing: `ease` for transitions, `ease-in-out` for loops. Respect `prefers-reduced-motion`.

## Breakpoints and grid

Tablet 768px, desktop 1024px, wide 1280px. Columns: 4 on mobile, 8 on tablet, 12 on desktop.

## Components

Components follow atomic design, are prefixed `cm-`, and ship in `dist/components.css`.

- **Atoms:** Button, Icon button, Link, Checkbox, Radio, Switch, Chip, Tag, Badge, Progress
- **Molecules:** Text field, Textarea, Select, Tabs, Nav card, Card, Alert, Accordion, Breadcrumb
- **Organisms:** Nav bar, Dialog
- **Patterns:** Forms, Navigation

Every component page documents: when to use it, anatomy, states, specs, tokens, contrast, behavior on web and mobile, accessibility, rules, and code.

## Do

- Reference tokens (`var(--surface-primary-default)`), not hex values.
- Pair `static-white` text only with the default, hover or pressed primary and secondary fills.
- Keep a page-ground gap around focusable items on `surface-wash`, so the focus ring stays visible.
- Use `text-primary-default` on `surface-wash` only at 24px or larger (3.77:1 contrast in light).

## Don't

- Don't add shadows to resting cards. Use `surface-tint` or a `border-light` outline.
- Don't use `surface-primary-focused` as a label background: white text on it is 3.4:1, below the 4.5:1 minimum.
- Don't put more than one primary button in a view.
- Don't type raw opacity, spacing or radius values in components.

## Files

| File | What it is |
|---|---|
| `tokens.json` | Source. Edit, then run `npm run build`. |
| `dist/tokens.css` | CSS custom properties for both themes |
| `dist/typography.css` | `.type-*` classes |
| `dist/components.css` | The `cm-` components |
| `dist/tokens.flat.json` | Resolved values for non-CSS tools |
| `dist/tailwind.preset.cjs` | Tailwind preset pointing at the CSS variables |
