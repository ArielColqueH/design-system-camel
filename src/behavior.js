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

/** Nav bar: the hamburger opens and closes the links; Escape closes them.
    The button's name: data-label-open and data-label-close set the two texts, in any language.
    A name you wrote yourself (aria-labelledby, or an aria-label without data-label-*) is left alone;
    aria-expanded already says whether the menu is open. */
export function initNav(root = document) {
  for (const nav of all(root, ".cm-nav")) {
    const toggle = nav.querySelector(".cm-nav__toggle");
    if (!toggle || !once(nav, "Nav")) continue;
    const { labelOpen, labelClose } = toggle.dataset;
    const own = toggle.getAttribute("aria-label");
    const keepName = toggle.hasAttribute("aria-labelledby") || (own && own !== "Open menu" && !labelOpen && !labelClose);
    const name = (open) => {
      if (!keepName) toggle.setAttribute("aria-label", open ? labelClose || labelOpen || "Close menu" : labelOpen || own || "Open menu");
    };
    const set = (open) => {
      nav.toggleAttribute("data-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      name(open);
    };
    name(nav.hasAttribute("data-open"));
    toggle.addEventListener("click", () => set(!nav.hasAttribute("data-open")));
    nav.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || e.defaultPrevented || !nav.hasAttribute("data-open")) return;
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
        if (!panel) continue;
        if (on && panel.hidden) panel.setAttribute("data-cm-enter", ""); // a panel that was hidden fades in; the first one, on load, does not
        panel.hidden = !on;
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

/** Menu: the trigger opens and closes the list. Arrow keys, Home and End move between items;
    Escape closes and returns focus to the trigger; a click outside or Tab away closes it. */
let menuOutside = false;
const closeMenu = (menu, focus = false) => {
  const trigger = menu.querySelector(".cm-menu__trigger"), list = menu.querySelector(".cm-menu__list");
  if (!trigger || !list || list.hidden || menu.closest("[data-cm-static]")) return;
  list.hidden = true;
  trigger.setAttribute("aria-expanded", "false");
  if (focus) trigger.focus();
};
export function initMenus(root = document) {
  if (!menuOutside && typeof document !== "undefined") {
    menuOutside = true;
    document.addEventListener("pointerdown", (e) => {
      for (const m of document.querySelectorAll(".cm-menu")) if (!m.contains(e.target)) closeMenu(m);
    });
  }
  for (const menu of all(root, ".cm-menu")) {
    const trigger = menu.querySelector(".cm-menu__trigger"), list = menu.querySelector(".cm-menu__list");
    // data-cm-static (on the menu or a wrapper) draws it open for documentation and leaves it unwired
    if (!trigger || !list || menu.closest("[data-cm-static]") || !once(menu, "Menu")) continue;
    if (list.id) trigger.setAttribute("aria-controls", list.id);
    trigger.setAttribute("aria-expanded", String(!list.hidden));
    const items = () => [...list.querySelectorAll(".cm-menu__item")].filter((i) => !i.disabled && i.getAttribute("aria-disabled") !== "true");
    const open = (focusAt) => {
      list.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      const it = items();
      if (focusAt === "first") it[0]?.focus();
      if (focusAt === "last") it[it.length - 1]?.focus();
    };
    trigger.addEventListener("click", () => (list.hidden ? open() : closeMenu(menu)));
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(e.key === "ArrowDown" ? "first" : "last"); }
    });
    list.addEventListener("keydown", (e) => {
      const it = items(), i = it.indexOf(document.activeElement);
      const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: it.length - 1 }[e.key];
      if (to !== undefined) { e.preventDefault(); it[(to + it.length) % it.length]?.focus(); }
      else if (e.key === "Escape") { e.preventDefault(); closeMenu(menu, true); }
    });
    menu.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.activeElement === trigger && !list.hidden) { e.preventDefault(); closeMenu(menu); } });
    menu.addEventListener("focusout", (e) => { if (!menu.contains(e.relatedTarget) && e.relatedTarget) closeMenu(menu); });
    list.addEventListener("click", (e) => {
      const item = e.target.closest(".cm-menu__item");
      if (item && !item.disabled && item.getAttribute("aria-disabled") !== "true") closeMenu(menu, item.tagName === "BUTTON");
    });
  }
}

/** Section nav: marks the link of the section in view with aria-current="true" and keeps that link visible in the bar.
    Works on the plain links and on a Menu inside .cm-sectionnav__menu; an element with data-cm-section-label
    in the menu trigger shows the name of the current section. Without this script the links still jump. */
export function initSectionNav(root = document) {
  for (const nav of all(root, ".cm-sectionnav")) {
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const target = (a) => document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!links.some(target) || !once(nav, "SectionNav")) continue;
    const bar = nav.querySelector(".cm-sectionnav__links");
    const label = nav.querySelector("[data-cm-section-label]");
    let current, picked = null, frame = 0;
    const mark = (section) => {
      if (section === current) return;
      current = section;
      for (const a of links) {
        const on = !!section && target(a) === section;
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        if (!on) continue;
        if (label) label.textContent = a.textContent.trim();
        if (bar?.contains(a) && bar.scrollWidth > bar.clientWidth) {
          const b = bar.getBoundingClientRect(), r = a.getBoundingClientRect();
          const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
          bar.scrollTo({ left: bar.scrollLeft + r.left - b.left - (b.width - r.width) / 2, behavior: still ? "auto" : "smooth" });
        }
      }
    };
    const update = () => {
      frame = 0;
      const sections = links.map(target).filter(Boolean);
      const page = document.documentElement;
      const line = Math.max(nav.getBoundingClientRect().bottom, parseFloat(getComputedStyle(page).scrollPaddingTop) || 0) + 2;
      let found = null;
      for (const s of sections) if (s.getBoundingClientRect().top <= line) found = s;
      // At the end of the page the last sections cannot reach the line: use the one just chosen, or the last one
      if (page.scrollHeight > innerHeight && Math.ceil(scrollY + innerHeight) >= page.scrollHeight - 1) {
        const top = picked ? picked.getBoundingClientRect().top : -1;
        found = top > line && top < innerHeight ? picked : sections[sections.length - 1];
      }
      mark(found);
    };
    const queue = () => {
      if (!nav.isConnected) { removeEventListener("scroll", queue); removeEventListener("resize", queue); return; }
      frame ||= requestAnimationFrame(update);
    };
    nav.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (a) { picked = target(a); queue(); }
    });
    for (const type of ["wheel", "touchmove", "keydown"]) document.addEventListener(type, () => { picked = null; }, { passive: true });
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    update();
  }
}

/** Entrance on scroll, for the blocks you choose. data-cm-reveal on an element brings it in once, the first time it is
    seen; data-cm-reveal="group" brings in its children one after another. What is on screen when the page loads stays
    still, and with reduced motion or without this script everything simply shows. */
export function initReveal(root = document) {
  if (typeof IntersectionObserver === "undefined" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const waiting = [];
  // Only what is below the screen, and no taller than it, so every block that waits is sure to be seen
  const canWait = (target) => {
    const { top, height } = target.getBoundingClientRect();
    return top >= innerHeight && height <= innerHeight;
  };
  for (const el of all(root, "[data-cm-reveal]")) {
    if (!once(el, "Reveal")) continue;
    for (const target of el.dataset.cmReveal === "group" ? el.children : [el])
      if (canWait(target)) waiting.push(target);
  }
  if (!waiting.length) return;
  const seen = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
      seen.unobserve(target);
      target.style.setProperty("--cm-i", String(Math.min(i, 6)));
      target.setAttribute("data-cm-seen", "in");
      target.addEventListener("animationend", (e) => {
        if (e.target !== target) return;
        target.removeAttribute("data-cm-seen");
        target.style.removeProperty("--cm-i");
      });
    });
  }, { threshold: 0.15 });
  for (const target of waiting) {
    target.setAttribute("data-cm-seen", "wait");
    seen.observe(target);
  }
}

export function initAll(root = document) {
  initNav(root);
  initTabs(root);
  initDialogs(root);
  initChips(root);
  initMenus(root);
  initSectionNav(root);
  initReveal(root);
}
