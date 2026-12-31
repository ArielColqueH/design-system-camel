// Rebuilds design/components.json from the component pages in docs/, so DESIGN.md always
// describes what the docs show. Needs Google Chrome. Usage: npm run extract
// Set CHROME=/path/to/chrome if Chrome is not in the default macOS location.
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const pages = ["button", "icon-button", "link", "checkbox", "radio", "switch", "chip", "tag", "badge", "progress",
  "text-field", "textarea", "select", "menu", "tabs", "nav-card", "card", "alert", "banner", "stat", "description-list", "accordion", "breadcrumb", "nav-bar", "footer", "dialog",
  "page-header", "media-card", "section-nav", "steps", "stepper", "feature", "status-panel", "promo-card",
  "chart", "bar-list", "column-chart", "stacked-bar", "unit-chart", "unit-matrix", "chart-atoms", "chart-molecules"];

// The scraper runs inside the docs origin so it can read each page's rendered DOM through an iframe.
const scraper = `<!doctype html><meta charset="utf-8"><iframe id="f" style="width:1440px;height:900px;border:0"></iframe><pre id="o"></pre>
<script type="module">
import {PG,codeOf} from './playgrounds.js';
const P=${JSON.stringify(pages)};
const w=ms=>new Promise(r=>setTimeout(r,ms));const out={};
const txt=e=>e?e.textContent.replace(/\\s+/g,' ').trim():'';
const sec=(d,ids)=>{for(const id of ids){const h=d.getElementById(id);if(h)return h.closest('.pn')||h.parentElement}return null};
const rows=t=>t?[...t.querySelectorAll('tr')].slice(1).map(tr=>[...tr.children].map(td=>txt(td))):[];
for(const p of P){f.src='/docs/'+p+'.html';await new Promise(r=>f.onload=r);let d;
 for(let i=0;i<50;i++){await w(200);d=f.contentDocument;if(d.querySelector('.csum')&&d.querySelector('#rules,#specs,#specs-h'))break}
 const r={name:txt(d.querySelector('main h1')),lead:txt(d.querySelector('main .lead'))};
 d.querySelectorAll('.csum-r').forEach(x=>{const k=txt(x.querySelector('dt'));if(k==='CSS')r.css=[...x.querySelectorAll('.cpy')].map(b=>b.dataset.c);else if(k==='Level')r.level=txt(x.querySelector('dd b'));else if(k)r[k]=txt(x.querySelector('dd'))});
 const sp=sec(d,['specs','specs-h']);r.specs=sp?[...sp.querySelectorAll('.sl-r')].map(x=>[txt(x.querySelector('.sl-n')),txt(x.querySelector('.sl-v')),txt(x.querySelector('.sl-p')),txt(x.querySelector('.sl-u'))]):[];
 r.tokens=rows(sec(d,['tokens'])?.querySelector('table'));
 r.rules=rows(sec(d,['rules'])?.querySelector('table'));
 const a=sec(d,['a11y']);r.a11y=a?[...a.querySelectorAll('.checks li,ul li')].map(li=>txt(li)):[];
 r.behavior=rows(sec(d,['behavior','themes'])?.querySelector('table'));
 const js=sec(d,['js']);if(js){const t=js.querySelector('table');r.js=t?rows(t):[['JavaScript','None.']];r.html=d.getElementById('code')?.closest('.pn')?.querySelector('pre')?.textContent||''}
 r.pieces=[...d.querySelectorAll('.piece')].map(p=>({name:txt(p.querySelector('h3')),what:txt(p.querySelector('p')),facts:[...p.querySelectorAll('.piece-f > div')].map(x=>[txt(x.querySelector('dt')),txt(x.querySelector('dd'))]),html:p.querySelector('pre').textContent}));if(!r.pieces.length)delete r.pieces;
 const wh=sec(d,['when']);r.use=wh?[...wh.querySelectorAll('.card')].map(c=>[txt(c.querySelector('h3')),[...c.querySelectorAll('li')].map(li=>txt(li))]):[];
 const va=sec(d,['variants','variants-h']);r.variants=va?[...va.querySelectorAll('.vgrid .card, .card')].map(c=>[txt(c.querySelector('h3')),txt(c.querySelector('p'))]).filter(x=>x[0]):[];
 const an=d.querySelector('.anat-x');r.anatomy=an?[...an.querySelectorAll('.callouts .co')].map(c=>txt(c).replace(/^\\d+/,'')):[];
 const pg=PG[p+'.html'];if(pg){const v={};pg.controls.forEach(c=>v[c.id]=c.type==='check'?!!c.value:(c.value??(c.options?c.options[0]:'')));const h=pg.render(v);r.code=codeOf(typeof h==='string'?h:h.html)}
 out[p]=r}
o.textContent='S-START'+JSON.stringify(out)+'S-END';
</script>`;

const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (url === "/docs/__extract.html") return res.end(scraper);
  const file = path.join(root, url);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", types[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "camel-extract-"));
const proc = spawn(chrome, ["--headless=new", "--disable-gpu", "--no-first-run", "--disk-cache-size=1", `--user-data-dir=${profile}`,
  "--window-size=1440,900", "--virtual-time-budget=300000", "--dump-dom", `http://127.0.0.1:${server.address().port}/docs/__extract.html`]);
let dom = "";
proc.stdout.on("data", (d) => (dom += d));
proc.on("error", (e) => { console.error(`Could not start Chrome (${chrome}): ${e.message}. Set CHROME to its path.`); process.exit(1); });
await new Promise((r) => proc.on("close", r));
server.close();
fs.rmSync(profile, { recursive: true, force: true });
const m = /S-START([\s\S]*?)S-END/.exec(dom);
if (!m) { console.error("The component pages did not finish rendering; nothing was written."); process.exit(1); }
const unescape = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const data = JSON.parse(unescape(m[1]));
const missing = pages.filter((p) => !data[p]?.specs?.length || !data[p]?.rules?.length);
if (missing.length) { console.error("Missing specs or rules for:", missing.join(", "), "- nothing was written."); process.exit(1); }
fs.writeFileSync(path.join(root, "design/components.json"), JSON.stringify(data, null, 1) + "\n");
console.log(`design/components.json: ${Object.keys(data).length} components`);
