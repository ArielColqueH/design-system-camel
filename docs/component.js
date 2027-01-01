// One template for every component page: same sections, same order, so the docs teach a pattern.
import {shell,flat} from './docs.js?v=myc98hf0';
import * as K from './kit.js?v=myc98hf0';
import {anatomyMarkup,wireAnatomy} from './anatomy.js?v=myc98hf0';
import {PG,codeOf,playgroundMarkup,wirePlayground} from './playgrounds.js?v=myc98hf0';
export {K};

const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const LEVEL={Atom:'Atoms',Molecule:'Molecules',Organism:'Organisms'};
const LV={Atom:[1,'The smallest part. Works on its own.'],Molecule:[2,'Atoms combined into one unit.'],Organism:[3,'Molecules and atoms that form a section of a page.']};
const ICO=d=>`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const COPY=ICO('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),CHEV=ICO('<path d="M9 6l6 6-6 6"/>'),ARROW=ICO('<path d="M5 12h14M13 6l6 6-6 6"/>');
// The first thing a reader sees on a component page: a live preview next to the facts that matter.
export function summaryMarkup(c,hero){const [n,d]=LV[c.level]||[1,''];
  return `<section class="csum" aria-label="${c.name} at a glance"><div class="csum-p" data-hero>${hero}</div>
<dl class="csum-f"><div class="csum-r csum-lvl"><dt>Level</dt><dd><span class="lvl" aria-hidden="true">${[1,2,3].map(i=>`<i${i<=n?' class="on"':''}></i>`).join('')}</span><b>${c.level}</b><span class="csum-d">${d}</span></dd></div>
<div class="csum-r"><dt>Built from</dt><dd>${c.builtFrom}</dd></div>
<div class="csum-r"><dt>Used in</dt><dd>${c.usedIn}</dd></div>
<div class="csum-r"><dt>CSS</dt><dd class="csum-css">${c.css.map(x=>`<button type="button" class="cpy" data-c="${x}" aria-label="Copy ${x}"><code>${x}</code>${COPY}</button>`).join('')}</dd></div>
<div class="csum-r csum-go"><a href="${c.current}?view=playground">Try it in the playground ${ARROW}</a></div></dl></section>`}
export function wireSummary(root){root.querySelectorAll('.csum .cpy').forEach(b=>b.onclick=async()=>{const c=b.querySelector('code'),t=c.textContent;try{await navigator.clipboard.writeText(b.dataset.c)}catch{}c.textContent='Copied';setTimeout(()=>c.textContent=t,1100)})}
export async function renderComponent(build){
  const f=await flat();const L=f.themes.light,D=f.themes.dark;
  const c=build(f,K);
  const sw=n=>L[n]?`<span class="sw" style="background:${L[n]}"></span><span class="sw" style="background:${D[n]}"></span><code>${n}</code>`:`<code>${n}</code>`;
  const list=a=>`<ul class="list">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  let h=`<p class="crumb">Components · ${LEVEL[c.level]}</p><h1>${c.name}</h1><p class="lead">${c.lead}</p>
  ${summaryMarkup(c,c.hero)}`;
  h+=`<h2 id="when">When to use it</h2><div class="cards"><div class="cm-card cm-card--tint card"><h3 class="mt0">Use ${c.name.toLowerCase()} to</h3>${list(c.when.use)}</div><div class="cm-card cm-card--tint card"><h3 class="mt0">Don't use it to</h3>${list(c.when.dont)}</div></div><div class="why"><b>Why</b><p>${c.why}</p></div>`;
  if(c.anatomy)h+=`<h2 id="anatomy">Anatomy</h2>${anatomyMarkup(c.anatomy)}`;
  if(c.pieces)h+=`<h2 id="pieces">Pieces</h2>${c.pieces.map(p=>`<section class="piece"><h3>${p.name}</h3><p>${p.what}</p><div class="piece-d">${p.html}</div><dl class="piece-f">${[['Use it to',p.use],['Don\'t use it to',p.dont],['Parts',p.parts],['Variants',p.variants],['On phones',p.phone],['Accessibility',p.a11y]].filter(x=>x[1]).map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><pre class="card mono">${esc(codeOf(p.html))}</pre></section>`).join('')}`;
  if(c.variants)h+=`<h2 id="variants">Variants</h2><div class="vgrid">${c.variants.map(v=>`<div class="cm-card cm-card--tint card"><h3>${v.name}</h3><p class="sm mb0">${v.desc}</p><div>${v.html}</div><code>${v.code}</code></div>`).join('')}</div>${c.variantsNote?`<div class="why"><b>Rule</b><p>${c.variantsNote}</p></div>`:''}`;
  h+=`<h2 id="states">States</h2><p>${c.statesNote||'Hover and focus are forced here so you can see them. Try the real control above to feel the transitions.'}</p>`;
  for(const m of c.states)h+=`${m.title?`<h3>${m.title}</h3>`:''}<table class="smat"><tr><th></th>${m.cols.map(x=>`<th>${x}</th>`).join('')}</tr>${m.rows.map(([s,cells])=>`<tr><td>${s}</td>${cells.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
  h+=`<h2 id="specs">Specs</h2><div class="sl"><div class="sl-cols"><span>Property</span><span>Value</span><span>Token</span><span>Note</span></div>${c.specs.map(([p,t,v,n])=>`<div class="sl-r"><div class="sl-n"><b>${p}</b></div><div class="sl-v">${v}</div><div class="sl-p"><code>${t}</code></div><div class="sl-u">${n}</div></div>`).join('')}</div>`;
  h+=`<h2 id="tokens">Tokens</h2><p>Swatches show light then dark.</p><table><tr><th>Part</th><th>State</th><th>Token</th></tr>${c.tokens.map(([a,b,t])=>`<tr><td>${a}</td><td>${b}</td><td>${sw(t)}</td></tr>`).join('')}</table>`;
  h+=`<h2 id="contrast">Contrast</h2><p>${c.contrastNote||'Text must reach 4.5:1. Parts that show where a control is must reach 3:1.'}</p><table><tr><th>Pair</th><th>Used for</th><th>Light</th><th>Dark</th></tr>${c.contrast.map(([a,b,ui,u])=>`<tr><td><code>${a}</code> on <code>${b}</code></td><td>${u}</td><td>${K.rate(K.cr(L[a],L[b]),!!ui)}</td><td>${K.rate(K.cr(D[a],D[b]),!!ui)}</td></tr>`).join('')}</table>`;
  if(c.js)h+=`<h2 id="js">Behavior</h2>${c.js.length?`<table><tr><th>Topic</th><th>How it works</th></tr>${c.js.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`:'<p>No JavaScript.</p>'}`;
  h+=`<h2 id="behavior">${c.js?'Web and mobile':'Behavior on web and mobile'}</h2><table><tr><th>Topic</th><th>Web</th><th>Mobile</th></tr>${c.behavior.map(([t,w,m])=>`<tr><td>${t}</td><td>${w}</td><td>${m===undefined?w:m}</td></tr>`).join('')}</table>${c.behaviorExtra||''}`;
  h+=`<h2 id="themes">Light and dark</h2><div class="pair">${['light','dark'].map(t=>`<div class="pane" data-theme="${t}"><b class="t">${t}</b>${c.pane(t)}</div>`).join('')}</div>`;
  const pg=c.playground||PG[c.current];
  if(pg)h+=`<h2 id="playground">Playground</h2>${playgroundMarkup(pg)}`;
  h+=`<h2 id="a11y">Accessibility</h2><ul class="checks">${c.a11y.map(x=>`<li><span>${x}</span></li>`).join('')}</ul>`;
  h+=`<h2 id="rules">Rules</h2><table><tr><th>Rule</th><th>Reason</th></tr>${c.rules.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table><div class="dd"><div class="do"><b>Do</b><div class="mt3">${c.dd.do[0]}</div><p>${c.dd.do[1]}</p></div><div class="dont"><b>Don't</b><div class="mt3">${c.dd.dont[0]}</div><p>${c.dd.dont[1]}</p></div></div>`;
  h+=`<h2 id="code">Code</h2><pre class="card mono">${esc(c.code)}</pre>`;
  if(c.related)h+=`<h2 id="related">Related components</h2><div class="related">${c.related.map(([n,u,d])=>`<a class="cm-navcard" href="${u}"><span class="cm-navcard__body"><span class="cm-navcard__title">${n}</span><span class="cm-navcard__meta">${d}</span></span><span class="cm-navcard__chevron">${CHEV}</span></a>`).join('')}</div>`;
  const main=document.querySelector('main');main.innerHTML=h;
  shell(c.current);
  const root=document.querySelector('main');
  K.wireAll(root);
  wireAnatomy(root,f);
  wireSummary(root);
  if(pg)wirePlayground(root,pg);
  c.after?.(root,f,K);
}
