# Changelog

## 2.1.1

- Docs run on `dist/behavior.js`, the same code the package ships. Chips toggle with `data-cm-toggle`; dialogs open with `data-cm-open` and close with `data-cm-close`.
- `npm run extract` rebuilds `design/components.json` from the component pages.
- Standalone `cm-link` has a 2px block padding, so its hit area is at least 24px.
- Docs: branded 404 page, typo-tolerant search, icon search ranks names first, earlier font loading, tighter specs tables, field demos spaced by `space-6`.

## 2.1.0

- Installable as a package, with `styles.css`, `behavior` and other import paths.
- New behavior script for the nav bar, tabs, dialog and chips.
- `DESIGN.md` is rebuilt on every build and covers every token and component.
- Token usage notes rewritten without internal references.
- Nav bar, dialog, alert dismiss button and disabled text refined.
