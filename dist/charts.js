// Entrance animation for the Camel charts. Optional: without it every chart shows complete.
const CHARTS = ".cm-barlist, .cm-columnchart, .cm-stacked, .cm-unitchart, .cm-unitmatrix";

/** Bars grow and units appear the first time each chart comes into view. Calling it again is safe.
    Does nothing with reduced motion. To keep one chart still, add data-cm-chart="off" to it. */
export function initCharts(root = document) {
  if (typeof IntersectionObserver === "undefined" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const charts = [...(root.matches?.(CHARTS) ? [root] : []), ...root.querySelectorAll(CHARTS)].filter((c) => !c.hasAttribute("data-cm-chart"));
  if (!charts.length) return;
  const seen = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      seen.unobserve(target);
      target.setAttribute("data-cm-chart", "in");
    }
  }, { rootMargin: "0px 0px -10% 0px" });
  for (const chart of charts) {
    // Units start one after another; the count is capped so a long chart does not take longer
    chart.querySelectorAll(".cm-unit").forEach((unit, i) => unit.style.setProperty("--cm-i", String(Math.min(i, 60))));
    chart.setAttribute("data-cm-chart", "wait");
    seen.observe(chart);
  }
}
