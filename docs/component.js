// One template for every component page: same sections, same order, so the docs teach a pattern.
import {shell,flat} from './docs.js';
import * as K from './kit.js';
export {K};

const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const LEVEL={Atom:'Atoms',Molecule:'Molecules',Organism:'Organisms'};
export async function renderComponent(build){
  const f=await flat();const L=f.themes.light,D=f.themes.dark;
  const c=build(f,K);
  const sw=n=>L[n]?`<span class="sw" style="background:${L[n]}"></span><span class="sw" style="background:${D[n]}"></span><code>${n}</code>`:`<code>${n}</code>`;
  const list=a=>`<ul class="list">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  let h=`<p class="crumb">Components · ${LEVEL[c.level]}</p><h1>${c.name}</h1><p class="lead">${c.lead}</p>
  <div class="atomic"><div><b>Level</b>${c.level}</div><div><b>Built from</b>${c.builtFrom}</div><div><b>Used in</b>${c.usedIn}</div><div><b>CSS</b>${c.css.map(x=>`<code>${x}</code>`).join(' ')}</div></div>
  <div class="stage" data-hero>${c.hero}</div>`;
  h+=`<h2 id="when">When to use it</h2><div class="cards"><div class="card"><h3 class="mt0">Use ${c.name.toLowerCase()} to</h3>${list(c.when.use)}</div><div class="card"><h3 class="mt0">Don't use it to</h3>${list(c.when.dont)}</div></div><div class="why"><b>Why</b><p>${c.why}</p></div>`;
  if(c.anatomy)h+=`<h2 id="anatomy">Anatomy</h2><div class="anat"><div class="wrap">${c.anatomy.html}${c.anatomy.pins||''}</div></div><div class="callouts">${c.anatomy.callouts.map(([a,b],i)=>`<div><b>${i+1}</b><span><strong>${a}</strong> · ${b}</span></div>`).join('')}</div>`;
  if(c.variants)h+=`<h2 id="variants">Variants</h2><div class="vgrid">${c.variants.map(v=>`<div class="card"><h3>${v.name}</h3><p class="sm mb0">${v.desc}</p><div>${v.html}</div><code>${v.code}</code></div>`).join('')}</div>${c.variantsNote?`<div class="why"><b>Rule</b><p>${c.variantsNote}</p></div>`:''}`;
  h+=`<h2 id="states">States</h2><p>${c.statesNote||'Hover and focus are forced here so you can see them. Try the real control above to feel the transitions.'}</p>`;
  for(const m of c.states)h+=`${m.title?`<h3>${m.title}</h3>`:''}<table class="smat"><tr><th></th>${m.cols.map(x=>`<th>${x}</th>`).join('')}</tr>${m.rows.map(([s,cells])=>`<tr><td>${s}</td>${cells.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
  h+=`<h2 id="specs">Specs</h2><div class="sl"><div class="sl-cols"><span>Property</span><span>Value</span><span>Token</span><span>Note</span></div>${c.specs.map(([p,t,v,n])=>`<div class="sl-r"><div class="sl-n"><b>${p}</b></div><div class="sl-v">${v}</div><div class="sl-p"><code>${t}</code></div><div class="sl-u">${n}</div></div>`).join('')}</div>`;
  h+=`<h2 id="tokens">Tokens</h2><p>Swatches show light then dark.</p><table><tr><th>Part</th><th>State</th><th>Token</th></tr>${c.tokens.map(([a,b,t])=>`<tr><td>${a}</td><td>${b}</td><td>${sw(t)}</td></tr>`).join('')}</table>`;
  h+=`<h2 id="contrast">Contrast</h2><p>${c.contrastNote||'Text must reach 4.5:1. Parts that show where a control is must reach 3:1.'}</p><table><tr><th>Pair</th><th>Used for</th><th>Light</th><th>Dark</th></tr>${c.contrast.map(([a,b,ui,u])=>`<tr><td><code>${a}</code> on <code>${b}</code></td><td>${u}</td><td>${K.rate(K.cr(L[a],L[b]),!!ui)}</td><td>${K.rate(K.cr(D[a],D[b]),!!ui)}</td></tr>`).join('')}</table>`;
  h+=`<h2 id="behavior">Behavior on web and mobile</h2><table><tr><th>Topic</th><th>Web</th><th>Mobile</th></tr>${c.behavior.map(([t,w,m])=>`<tr><td>${t}</td><td>${w}</td><td>${m===undefined?w:m}</td></tr>`).join('')}</table>${c.behaviorExtra||''}`;
  h+=`<h2 id="themes">Light and dark</h2><div class="pair">${['light','dark'].map(t=>`<div class="pane" data-theme="${t}"><b class="t">${t}</b>${c.pane(t)}</div>`).join('')}</div>`;
  if(c.playground){const p=c.playground;h+=`<h2 id="playground">Playground</h2><div class="ctl">${p.controls.map(x=>x.type==='select'?`<label>${x.label}<select class="sel" data-p="${x.id}">${x.options.map(o=>`<option>${o}</option>`).join('')}</select></label>`:x.type==='check'?`<label class="chk"><input type="checkbox" data-p="${x.id}"${x.value?' checked':''}> ${x.label}</label>`:`<label>${x.label}<input type="text" data-p="${x.id}" value="${esc(x.value)}"></label>`).join('')}</div><div class="stage" data-pstage></div><pre class="card mono" data-pcode></pre>`}
  h+=`<h2 id="a11y">Accessibility</h2><ul class="checks">${c.a11y.map(x=>`<li><span>${x}</span></li>`).join('')}</ul>`;
  h+=`<h2 id="rules">Rules</h2><table><tr><th>Rule</th><th>Reason</th></tr>${c.rules.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table><div class="dd"><div class="do"><b>Do</b><div class="mt3">${c.dd.do[0]}</div><p>${c.dd.do[1]}</p></div><div class="dont"><b>Don't</b><div class="mt3">${c.dd.dont[0]}</div><p>${c.dd.dont[1]}</p></div></div>`;
  h+=`<h2 id="code">Code</h2><pre class="card mono">${esc(c.code)}</pre>`;
  if(c.related)h+=`<h2 id="related">Related components</h2><div class="related">${c.related.map(([n,u,d])=>`<a href="${u}"><span>${n}</span><small>${d}</small></a>`).join('')}</div>`;
  const main=document.querySelector('main');main.innerHTML=h;
  shell(c.current);
  const root=document.querySelector('main');
  K.wireAll(root);
  if(c.playground){const p=c.playground,stage=root.querySelector('[data-pstage]'),code=root.querySelector('[data-pcode]');
    const draw=()=>{const v={};root.querySelectorAll('[data-p]').forEach(e=>v[e.dataset.p]=e.type==='checkbox'?e.checked:e.value);const r=p.render(v);stage.innerHTML=r.html;code.textContent=r.code;K.wireAll(stage)};
    root.querySelectorAll('[data-p]').forEach(e=>e.oninput=draw);draw()}
  c.after?.(root,f,K);
}
