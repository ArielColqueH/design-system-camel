// Behavior for the cm- components. No dependencies.
// Call initAll() after the markup is on the page; calling it again is safe.

const once = (el, key) => {
  const mark = `cmReady${key}`;
  if (el.dataset[mark]) return false;
  el.dataset[mark] = "1";
  return true;
};
const all = (root, selector) => [
  ...(root.matches?.(selector) ? [root] : []),
  ...root.querySelectorAll(selector),
];

/** Nav bar: the hamburger opens and closes the links; Escape closes them. */
export function initNav(root = document) {
  for (const nav of all(root, ".cm-nav")) {
    const toggle = nav.querySelector(".cm-nav__toggle");
    if (!toggle || !once(nav, "Nav")) continue;
    const set = (open) => {
      nav.toggleAttribute("data-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", () => set(!nav.hasAttribute("data-open")));
    nav.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || !nav.hasAttribute("data-open")) return;
      set(false);
      toggle.focus();
    });
  }
}

/** Tabs: click or arrow keys, Home and End. Panels are found through aria-controls. */
export function initTabs(root = document) {
  for (const list of all(root, '.cm-tabs[role="tablist"]')) {
    if (!once(list, "Tabs")) continue;
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const select = (next) => {
      for (const tab of tabs) {
        const on = tab === next;
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(tab.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      }
    };
    for (const tab of tabs) {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (e) => {
        const enabled = tabs.filter((t) => !t.disabled);
        const i = enabled.indexOf(tab);
        const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: enabled.length - 1 }[e.key];
        if (to === undefined) return;
        e.preventDefault();
        const next = enabled[(to + enabled.length) % enabled.length];
        select(next);
        next.focus();
      });
    }
  }
}

/** Dialog: data-cm-open="dialog-id" opens it, data-cm-close inside the dialog closes it. */
export function initDialogs(root = document) {
  for (const button of all(root, "[data-cm-open]")) {
    if (!once(button, "Open")) continue;
    button.addEventListener("click", () => document.getElementById(button.dataset.cmOpen)?.showModal());
  }
  for (const button of all(root, "dialog [data-cm-close]")) {
    if (!once(button, "Close")) continue;
    button.addEventListener("click", () => button.closest("dialog").close());
  }
}

/** Chips with data-cm-toggle switch aria-pressed on click. */
export function initChips(root = document) {
  for (const chip of all(root, ".cm-chip[data-cm-toggle]")) {
    if (!once(chip, "Chip")) continue;
    chip.addEventListener("click", () =>
      chip.setAttribute("aria-pressed", String(chip.getAttribute("aria-pressed") !== "true")));
  }
}

export function initAll(root = document) {
  initNav(root);
  initTabs(root);
  initDialogs(root);
  initChips(root);
}
