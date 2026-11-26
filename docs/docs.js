// Shared docs shell: skip link, top bar (mobile), sidebar, "On this page", anchors, prev/next, copy buttons.
// Add a page = add a line here.
const NAV=[
 ["Start",[["Overview","index.html"]]],
 ["Visual",[["Typography","typography.html"],["Color","color.html"],["Iconography","iconography.html"]]],
 ["Space and shape",[["Spacing","spacing.html"],["Sizing","sizing.html"],["Radius","radius.html"],["Breakpoints","breakpoints.html"]]],
 ["Depth and motion",[["Shadow","shadow.html"],["Motion","motion.html"]]],
 ["Atoms",[["Button","button.html"],["Icon button","icon-button.html"],["Link","link.html"],["Checkbox","checkbox.html"],["Radio","radio.html"],["Switch","switch.html"],["Chip","chip.html"],["Tag","tag.html"],["Badge","badge.html"],["Progress","progress.html"]]],
 ["Molecules",[["Text field","text-field.html"],["Textarea","textarea.html"],["Select","select.html"],["Tabs","tabs.html"],["Nav card","nav-card.html"],["Card","card.html"],["Alert","alert.html"],["Accordion","accordion.html"],["Breadcrumb","breadcrumb.html"]]],
 ["Organisms",[["Nav bar","nav-bar.html"],["Dialog","dialog.html"]]],
 ["Patterns",[["Forms","form-fields.html"],["Navigation","navigation.html"]]],
];
const PAGES=NAV.flatMap(([,l])=>l).filter(([,h])=>h);
const el=(tag,attrs={},html='')=>{const e=document.createElement(tag);for(const[k,v]of Object.entries(attrs))e.setAttribute(k,v);e.innerHTML=html;return e};

export function shell(current){
  const saved=localStorage.getItem('wb-theme');if(saved)document.documentElement.dataset.theme=saved;
  const main=document.querySelector('main');main.id='main';main.tabIndex=-1;

  // skip link + mobile top bar
  const skip=el('a',{class:'skip',href:'#main'},'Skip to content');
  const top=el('header',{class:'top'},`<a class="brand" href="index.html">Workbench</a><button class="menu-btn" type="button" aria-expanded="false" aria-controls="side">Menu</button>`);
  document.body.prepend(skip,top);

  // sidebar
  const side=el('nav',{class:'side',id:'side','aria-label':'Documentation'});
  // Groups are collapsible. Open by default: the group of the current page.
  const saved2=(()=>{try{return JSON.parse(localStorage.getItem('wb-nav')||'{}')}catch{return{}}})();
  const COMP=['Atoms','Molecules','Organisms','Patterns'];
  const isOpen=(g,items)=>g in saved2?saved2[g]:(items.some(([,h])=>h===current)||g==='Start');
  side.innerHTML=`<a class="brand" href="index.html">Workbench</a>`+NAV.map(([g,items])=>`<details class="grp" data-g="${g}"${isOpen(g,items)?' open':''}><summary class="gl">${g}</summary><ul>`+items.map(([n,h])=>h?`<li><a class="l" href="${h}" ${h===current?'aria-current="page"':''}>${n}</a></li>`:`<li><span class="soon">${n}<small>soon</small></span></li>`).join('')+`</ul></details>`).join('')+
   `<label class="theme">Theme<select id="theme">${['light','dark'].map(t=>`<option ${t===saved?'selected':''}>${t}</option>`).join('')}</select></label>`;
  // remember only groups the reader opens or closes themselves (not the initial state)
  side.querySelectorAll('details.grp > summary').forEach(s=>s.addEventListener('click',()=>setTimeout(()=>{const d=s.parentElement;let m={};try{m=JSON.parse(localStorage.getItem('wb-nav')||'{}')}catch{}m[d.dataset.g]=d.open;localStorage.setItem('wb-nav',JSON.stringify(m))})));
  const wrap=el('div',{class:'shell'});main.replaceWith(wrap);wrap.append(side,main);
  side.querySelector('#theme').onchange=e=>{document.documentElement.dataset.theme=e.target.value;localStorage.setItem('wb-theme',e.target.value)};

  // menu open/close (mobile)
  const btn=top.querySelector('.menu-btn');
  const setMenu=(open,focus=true)=>{side.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);btn.textContent=open?'Close':'Menu';document.body.classList.toggle('menu-open',open);
    wrap.querySelectorAll('main,.toc').forEach(e=>{e.inert=open});
    if(open)side.querySelector('a.l')?.focus();else if(focus)btn.focus()};
  btn.onclick=()=>setMenu(!side.classList.contains('open'));
  addEventListener('keydown',e=>{if(e.key==='Escape'&&side.classList.contains('open'))setMenu(false)});
  matchMedia('(min-width: 801px)').addEventListener('change',e=>{if(e.matches)setMenu(false,false)});

  // tables and code scroll inside themselves instead of widening the page
  main.querySelectorAll('table').forEach(t=>{if(!t.closest('.scroll')){const w=el('div',{class:'scroll'});t.replaceWith(w);w.append(t)}});
  main.querySelectorAll('.scroll').forEach(w=>{w.tabIndex=0;w.setAttribute('role','region');w.setAttribute('aria-label','Scrollable table')});
  main.querySelectorAll('pre').forEach(pre=>{pre.tabIndex=0;pre.setAttribute('role','region');pre.setAttribute('aria-label','Code');
    const box=el('div',{class:'code'});pre.replaceWith(box);const b=el('button',{class:'copy',type:'button','aria-label':'Copy code'},'Copy');box.append(pre,b);
    b.onclick=async()=>{try{await navigator.clipboard.writeText(pre.innerText);b.textContent='Copied'}catch{b.textContent='Press Ctrl+C'}setTimeout(()=>b.textContent='Copy',1400)}});

  // heading anchors + "On this page"
  const heads=[...main.querySelectorAll(':scope > h2[id]')];
  const items=heads.map(h=>({id:h.id,text:h.textContent.trim()}));
  heads.forEach(h=>h.append(el('a',{class:'anchor',href:'#'+h.id,'aria-label':'Link to section '+h.textContent.trim()},'#')));
  if(items.length>2){
    const list=items.map(i=>`<li><a href="#${i.id}">${i.text}</a></li>`).join('');
    main.insertBefore(el('details',{class:'toc-m'},`<summary>On this page</summary><ul>${list}</ul>`),heads[0]);
    const aside=el('aside',{class:'toc','aria-label':'On this page'},`<p class="toc-t">On this page</p><ul>${list}</ul>`);wrap.append(aside);
    const links=new Map([...aside.querySelectorAll('a')].map(a=>[a.getAttribute('href').slice(1),a]));
    let tick=false;
    const spy=()=>{tick=false;let cur=heads[0];for(const h of heads){if(h.getBoundingClientRect().top<=140)cur=h;else break}
      if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur=heads[heads.length-1];
      links.forEach((a,id)=>{if(id===cur.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})};
    addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(spy)}},{passive:true});spy();
  }

  // footer: download DESIGN.md (shown on every page, after prev/next)
  const addFooter=()=>main.append(el('footer',{class:'foot'},`<p>Use this system in your own project or give it to an AI tool as context.</p><a class="dl" href="../DESIGN.md" download="DESIGN.md">Download DESIGN.md</a>`));
  // previous / next
  const at=PAGES.findIndex(([,h])=>h===current);
  if(at>-1){const pv=PAGES[at-1],nx=PAGES[at+1];
    main.append(el('nav',{class:'nextprev','aria-label':'Pages'},(pv?`<a rel="prev" href="${pv[1]}"><small>Previous</small><span>${pv[0]}</span></a>`:'<span></span>')+(nx?`<a rel="next" href="${nx[1]}"><small>Next</small><span>${nx[0]}</span></a>`:'<span></span>')))}
  addFooter();
}
export const flat=()=>fetch('../dist/tokens.flat.json').then(r=>r.json());

// Reads components.css and returns which spacing / radius tokens each component rule uses.
export async function componentUse(){
  const css=(await fetch('../dist/components.css').then(r=>r.text())).replace(/\/\*[\s\S]*?\*\//g,'').replace(/@import[^;]*;/g,'');
  const rules=[...css.matchAll(/([^{}@]+)\{([^{}]*)\}/g)].map(m=>({sel:m[1].trim().replace(/\s+/g,' '),body:m[2]}));
  const out={space:{},radius:{},any:{}};
  for(const r of rules){
    if(!/^\.ws-[a-z0-9_-]+(?:__[a-z0-9-]+)?(?:--[a-z0-9-]+)?$/i.test(r.sel.split(',')[0].trim()))continue;
    const comp=r.sel.split(',')[0].trim().replace(/^\./,'');
    for(const m of r.body.matchAll(/var\(--([a-z0-9-]+)\)/g))(out.any[m[1]]??=new Set()).add(comp.split('__')[0].split('--')[0]);
    for(const [kind,re] of [['space',/var\(--(space-[0-9-]+)\)/g],['radius',/var\(--(radius-[a-z0-9]+)\)/g]])
      for(const m of r.body.matchAll(re)){const tok=m[1].replace(/^space-(\d+)-(\d)$/,'space-$1.$2');((out[kind][tok]??=new Set())).add(comp.split('__')[0].split('--')[0])}
  }
  return out;
}
