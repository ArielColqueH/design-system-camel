// Shared docs shell: skip link, top bar (sections, theme, DESIGN.md), section sidebar, prev/next, copy buttons.
// Add a page = add a line to its section here.
const SECTIONS=[
 {id:'start',label:'Get started',groups:[
   ['',[['Overview','index.html']]]]},
 {id:'foundations',label:'Foundations',groups:[
   ['',[['About foundations','foundations.html']]],
   ['Visual',[['Typography','typography.html'],['Color','color.html'],['Iconography','iconography.html']]],
   ['Space and shape',[['Spacing','spacing.html'],['Sizing','sizing.html'],['Radius','radius.html'],['Breakpoints','breakpoints.html']]],
   ['Depth and motion',[['Shadow','shadow.html'],['Motion','motion.html']]]]},
 {id:'components',label:'Components',groups:[
   ['Atoms',[['Button','button.html'],['Icon button','icon-button.html'],['Link','link.html'],['Checkbox','checkbox.html'],['Radio','radio.html'],['Switch','switch.html'],['Chip','chip.html'],['Tag','tag.html'],['Badge','badge.html'],['Progress','progress.html']]],
   ['Molecules',[['Text field','text-field.html'],['Textarea','textarea.html'],['Select','select.html'],['Menu','menu.html'],['Tabs','tabs.html'],['Nav card','nav-card.html'],['Card','card.html'],['Media card','media-card.html'],['Alert','alert.html'],['Banner','banner.html'],['Stat','stat.html'],['Description list','description-list.html'],['Steps','steps.html'],['Stepper','stepper.html'],['Status panel','status-panel.html'],['Promo card','promo-card.html'],['Accordion','accordion.html'],['Breadcrumb','breadcrumb.html']]],
   ['Organisms',[['Page header','page-header.html'],['Nav bar','nav-bar.html'],['Section nav','section-nav.html'],['Footer','footer.html'],['Feature','feature.html'],['Dialog','dialog.html']]],
   ['Charts',[['Chart','chart.html'],['Bar list','bar-list.html'],['Column chart','column-chart.html'],['Stacked bar','stacked-bar.html'],['Unit chart','unit-chart.html'],['Unit matrix','unit-matrix.html'],['Chart atoms','chart-atoms.html'],['Chart molecules','chart-molecules.html']]]]},
 {id:'patterns',label:'Patterns',groups:[
   ['',[['Forms','form-fields.html'],['Navigation','navigation.html']]]]},
];
// Reading order for previous / next.
const PAGES=SECTIONS.flatMap(s=>s.groups.flatMap(([,l])=>l));
const sectionOf=h=>SECTIONS.find(s=>s.groups.some(([g,l])=>l.some(([,x])=>x===h)))||SECTIONS[0];
const el=(tag,attrs={},html='')=>{const e=document.createElement(tag);for(const[k,v]of Object.entries(attrs))e.setAttribute(k,v);e.innerHTML=html;return e};
const svg=p=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I={
  sun:svg('<path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7"/>'),
  moon:svg('<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008"/>'),
  menu:svg('<path d="M4 6l16 0"/><path d="M4 12l16 0"/><path d="M4 18l16 0"/>'),
  x:svg('<path d="M18 6l-12 12"/><path d="M6 6l12 12"/>'),
  search:svg('<path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/>'),
  prev:svg('<path d="M5 12l14 0"/><path d="M5 12l6 6"/><path d="M5 12l6 -6"/>'),
  next:svg('<path d="M5 12l14 0"/><path d="M13 18l6 -6"/><path d="M13 6l6 6"/>'),
  chev:svg('<path d="M6 9l6 6l6 -6"/>'),
  enter:svg('<path d="M18 6v6a3 3 0 0 1 -3 3h-10l4 -4m0 8l-4 -4"/>'),
  dl:svg('<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4l0 12"/>'),
};
// Brand mark: two dunes on a camel-brown tile (authored, not an emoji).
const MARK=`<svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="var(--surface-primary-default)"/><path d="M5 22c2.5 0 3.5-7 7-7s3.5 4 5 4 2.5-7 6-7 3 10 4 10" fill="none" stroke="var(--static-white)" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const DL_HREF='../DESIGN.md';
// Sub-pages: one level below a page, for detail the main page doesn't need.
// [id, name, one-line description, the h2 ids that move there]. The main page keeps everything else.
const SUBS={
 'typography.html':[['responsive','Responsive and mobile','How the three large styles shrink on small screens, with rules for mobile, web and native apps.',['responsive']]],
 'color.html':[['palette','Palette','Every primitive ramp, and which roles use each step.',['palette']],
   ['states','States and status','Hover, pressed and focus colors, plus success, warning, error and info.',['interactive-states','status']],
   ['a11y','Contrast and accessibility','How we measure contrast, what the tokens guarantee, keyboard focus and a color-blindness check.',['contrast','a11y','focus','cvd','ship']],
   ['reference','Token reference','All 113 semantic tokens with their light and dark values.',['reference']]],
 'iconography.html':[['set','Icon set','The library, its license, and all 5,525 Tabler outline icons, with search, a detail view and copy for the name or the SVG.',['library','gallery']]],
 'spacing.html':[['practice','In practice','Where components use each step, and a padding and gap playground.',['components','try']]],
 'sizing.html':[['layout','Layout and strokes','Page widths, gutters and line thickness.',['layout','stroke']]],
 'radius.html':[['practice','In practice','Radius by component, nested corners and live examples.',['components','nested','live-examples']]],
 'breakpoints.html':[['code','Using them in code','Media queries and copy-ready examples.',['code']]],
 'shadow.html':[['practice','Components and dark mode','Where components use each shadow, and how depth works in dark mode.',['components','dark']]],
 'motion.html':[['practice','Reduced motion and platforms','Reduced-motion versions, mobile and web differences, and where components animate.',['components','reduced','platforms']]],
 'form-fields.html':[['validation','Validation and accessibility','How errors appear, and how forms stay usable with a keyboard and a screen reader.',['validation','a11y']]],
 'navigation.html':[['behavior','Behavior and accessibility','How navigation responds on web and mobile, and the accessibility checklist.',['behavior','a11y']]],
 'button.html':[['specs','Specs and tokens','Exact sizes, tokens by variant, and contrast.',['specs-h','tokens','contrast']],
   ['usage','Layout and labels','Buttons with icons, grouping buttons, and writing the label.',['icons','groups','content']],
   ['behavior','Accessibility and themes','Light and dark, and the accessibility checklist.',['themes','a11y']],
   ['playground','Playground','Try every variant and option.',['playground']]],
};
// Every other component page splits the same way.
const COMP_SUBS=[['specs','Specs and tokens','Exact sizes, the tokens each part uses, and contrast.',['specs','tokens','contrast']],
 ['behavior','Behavior and accessibility','Web and mobile behavior, light and dark, and the accessibility checklist.',['js','behavior','themes','a11y']],
 ['playground','Playground','Every option, live, with the code to copy.',['playground']]];
const subsFor=(h,secId)=>SUBS[h]||(secId==='components'?COMP_SUBS:[]);
const LANDING={start:'index.html',foundations:'foundations.html'};
// Sidebar rule: group rows show a page-count badge only when this is true. Off by default; the counts add noise when every group is short.
const SHOW_COUNT=false;
// Words people type that are not the page name.
const ALIAS={'foundations.html':'basics tokens layers primitives semantic base start','typography.html':'font type text heading','color.html':'colour palette theme brand dark light','iconography.html':'icons svg tabler','spacing.html':'gap margin padding space','sizing.html':'size width height touch target','radius.html':'corner rounded border-radius','breakpoints.html':'responsive grid columns mobile tablet desktop','shadow.html':'elevation depth','motion.html':'animation duration easing transition',
 'button.html':'cta action submit','icon-button.html':'icon action','link.html':'anchor href','checkbox.html':'check tick','radio.html':'option choice','switch.html':'toggle on off','chip.html':'filter pill choice option radio date time','tag.html':'label category','badge.html':'status count pill','progress.html':'loading bar meter',
 'text-field.html':'input form field','textarea.html':'multiline input','select.html':'dropdown picker option form','menu.html':'dropdown menu popover more overflow actions list','tabs.html':'tab segmented','nav-card.html':'link card','card.html':'container tile','alert.html':'message notice error warning success status','banner.html':'call to action cta callout promo closing','stat.html':'number metric kpi figure statistic count','description-list.html':'dl definition key value details data facts pairs','accordion.html':'collapse expand disclosure','breadcrumb.html':'path trail',
 'nav-bar.html':'header navbar menu','chart.html':'graph data visualization dataviz frame','bar-list.html':'graph horizontal bars compare ranking','column-chart.html':'graph histogram vertical bars','stacked-bar.html':'graph parts whole likert percent','unit-chart.html':'graph dots waffle pictogram','unit-matrix.html':'graph dots table heatmap','chart-atoms.html':'swatch bar segment unit','chart-molecules.html':'legend bar row column stack units','page-header.html':'hero h1 title intro','media-card.html':'image photo picture caption figure','section-nav.html':'anchor on this page table of contents toc','steps.html':'process how it works numbered','stepper.html':'wizard progress form steps','feature.html':'project showcase case gallery','status-panel.html':'panel open closed dates places','promo-card.html':'hero card offer promotion','footer.html':'bottom contentinfo copyright links site map','dialog.html':'modal popup overlay','form-fields.html':'forms validation','navigation.html':'nav menu wayfinding','index.html':'overview start home'};

// Sidebar marks: pages added or changed since 2.3.0. Clear old entries when a later version ships.
const MARKS={'chart.html':['New','2.7.0'],'bar-list.html':['New','2.7.0'],'column-chart.html':['New','2.7.0'],'stacked-bar.html':['New','2.7.0'],'unit-chart.html':['New','2.7.0'],'unit-matrix.html':['New','2.7.0'],'chart-atoms.html':['New','2.7.0'],'chart-molecules.html':['New','2.7.0'],'page-header.html':['New','2.6.0'],'media-card.html':['New','2.6.0'],'section-nav.html':['New','2.6.0'],'steps.html':['New','2.6.0'],'stepper.html':['New','2.6.0'],'feature.html':['New','2.6.0'],'status-panel.html':['New','2.6.0'],'promo-card.html':['New','2.6.0'],'chip.html':['Updated','2.6.0'],'progress.html':['Updated','2.6.0'],'menu.html':['New','2.3.0'],'banner.html':['New','2.5.0'],'stat.html':['New','2.5.0'],'description-list.html':['New','2.5.0'],'footer.html':['New','2.5.0'],
 'select.html':['Updated','2.4.0'],'nav-bar.html':['Updated','2.6.0'],'dialog.html':['Updated','2.4.1'],'typography.html':['Updated','2.5.0'],'sizing.html':['Updated','2.6.0'],'color.html':['Updated','2.7.0']};
const markOf=h=>{const m=MARKS[h];return m?`<span class="sm-mark${m[0]==='New'?' is-new':''}" title="${m[0]} in ${m[1]}">${m[0]}</span>`:''};
export function shell(current){
  const root=document.documentElement;
  const saved=localStorage.getItem('wb-theme');if(saved)root.dataset.theme=saved;
  const isDark=()=>root.dataset.theme==='dark';
  const sec=sectionOf(current);
  const main=document.querySelector('main');main.id='main';main.tabIndex=-1;
  const pageName=(PAGES.find(([,h])=>h===current)||[''])[0];
  const subs=subsFor(current,sec.id).map(([id,name,desc,ids])=>({id,name,desc,ids:ids.filter(x=>main.querySelector(':scope > h2#'+CSS.escape(x)))})).filter(x=>x.ids.length);
  const params=new URLSearchParams(location.search);
  const view=subs.find(x=>x.id===params.get('view'))||null;
  // A link to a section that lives on another level (old links, search results) lands on the right one.
  if(location.hash){const id=decodeURIComponent(location.hash.slice(1));
    if(main.querySelector(':scope > h2#'+CSS.escape(id))){const want=subs.find(x=>x.ids.includes(id))||null;
      if(want!==view){const u=new URL(location.href);want?u.searchParams.set('view',want.id):u.searchParams.delete('view');location.replace(u.href);return}}}
  const subHref=x=>`${current}?view=${x.id}`;
  
  // skip link + top bar
  const skip=el('a',{class:'skip',href:'#main'},'Skip to content');
  const top=el('header',{class:'top'},
    `<a class="brand" href="index.html" aria-label="Camel Design System, overview">${MARK}<span class="bn">Camel</span><span class="bs">Design System</span></a>`+
    `<div class="tools">`+
      `<button class="sbtn" type="button" aria-haspopup="dialog" aria-label="Search the docs">${I.search}<span class="sbtn-t">Search</span><kbd class="kbd">${/Mac|iPhone|iPad/.test(navigator.platform)?'⌘':'Ctrl'} K</kbd></button>`+
      `<button class="ibtn theme-btn" type="button" aria-label="Dark theme" aria-pressed="${isDark()}"><span class="i-sun">${I.sun}</span><span class="i-moon">${I.moon}</span></button>`+
      `<a class="cta" href="${DL_HREF}" download="DESIGN.md">${I.dl}<span>Download <span class="cta-l">DESIGN.md</span></span></a>`+
      `<button class="ibtn menu-btn" type="button" aria-expanded="false" aria-controls="side" aria-label="Open navigation">${I.menu}</button>`+
    `</div>`);
  document.body.prepend(skip,top);

  // sidebar: the whole tree. Sections and groups fold in place; the one holding this page is open.
  const side=el('nav',{class:'side',id:'side','aria-label':'Documentation'});
  const navState=(()=>{try{return JSON.parse(localStorage.getItem('wb-nav3')||'{}')}catch{return{}}})();
  const link=([n,h])=>`<li><a class="l" href="${h}"${h===current?' aria-current="page"':''}>${n}${markOf(h)}</a></li>`;
  const list=items=>`<ul>${items.map(link).join('')}</ul>`;
  const fold=(cls,key,label,count,has,body)=>{const open=has||navState[key]===true;
    return `<details class="${cls}" data-k="${key}"${open?' open':''}><summary class="${cls==='sec'?'sh':'gl'}"><span>${label}</span>${SHOW_COUNT?`<span class="cnt">${count}</span>`:''}${I.chev}</summary>${body}</details>`};
  side.innerHTML=SECTIONS.map(s=>{
    const items=s.groups.flatMap(([,l])=>l);
    if(s.id==='start')return `<div class="top-l">${list(items)}</div>`;
    const body=s.groups.length>1
      ? `<div class="subs">`+s.groups.map(([g,l])=>g?`<div class="gset"><p class="glab">${g}</p>${list(l)}</div>`:`<ul class="own">${l.map(link).join('')}</ul>`).join('')+`</div>`
      : `<div class="subs">${list(items)}</div>`;
    return fold('sec',s.id,s.label,items.length,s===sec,body)}).join('')+
    `<a class="cta cta-side" href="${DL_HREF}" download="DESIGN.md">${I.dl}<span>Download DESIGN.md</span></a>`;
  side.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{let m={};try{m=JSON.parse(localStorage.getItem('wb-nav3')||'{}')}catch{}m[d.dataset.k]=d.open;localStorage.setItem('wb-nav3',JSON.stringify(m))}));
  const wrap=el('div',{class:'shell'});main.replaceWith(wrap);wrap.append(side,main);

  // theme toggle
  const tb=top.querySelector('.theme-btn');
  tb.onclick=()=>{const t=isDark()?'light':'dark';root.dataset.theme=t;localStorage.setItem('wb-theme',t);tb.setAttribute('aria-pressed',t==='dark')};

  search(top.querySelector('.sbtn'),current);

  // menu open/close (mobile)
  const btn=top.querySelector('.menu-btn');
  const setMenu=(open,focus=true)=>{side.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);btn.setAttribute('aria-label',open?'Close navigation':'Open navigation');btn.innerHTML=open?I.x:I.menu;document.body.classList.toggle('menu-open',open);
    wrap.querySelectorAll('main').forEach(e=>{e.inert=open});
    if(open)(side.querySelector('a[aria-current=page]')||side.querySelector('a.l'))?.focus();else if(focus)btn.focus()};
  btn.onclick=()=>setMenu(!side.classList.contains('open'));
  addEventListener('keydown',e=>{if(e.key==='Escape'&&side.classList.contains('open'))setMenu(false)});
  matchMedia('(min-width: 801px)').addEventListener('change',e=>{if(e.matches)setMenu(false,false)});
  // keep the current page in view inside a long sidebar
  side.querySelector('a[aria-current=page]')?.scrollIntoView({block:'nearest'});
  // hairline under the top bar once the page scrolls
  // thin reading-progress line along the bottom edge of the top bar
  const bar=el('div',{class:'prog','aria-hidden':'true'});top.append(bar);
  let pt=false;const syncTop=()=>{pt=false;top.classList.toggle('is-scrolled',scrollY>4);const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')'};
  addEventListener('scroll',()=>{if(!pt){pt=true;requestAnimationFrame(syncTop)}},{passive:true});addEventListener('resize',syncTop);syncTop();

  // tables and code scroll inside themselves instead of widening the page
  main.querySelectorAll('table').forEach(t=>{if(!t.closest('.scroll')){const w=el('div',{class:'scroll'});t.replaceWith(w);w.append(t)}});
  main.querySelectorAll('.scroll').forEach(w=>{w.tabIndex=0;w.setAttribute('role','region');w.setAttribute('aria-label','Scrollable table')});
  main.querySelectorAll('pre').forEach(pre=>{pre.tabIndex=0;pre.setAttribute('role','region');pre.setAttribute('aria-label','Code');
    const box=el('div',{class:'code'});pre.replaceWith(box);const b=el('button',{class:'copy',type:'button','aria-label':'Copy code'},'Copy');box.append(pre,b);
    b.onclick=async()=>{try{await navigator.clipboard.writeText(pre.innerText);b.textContent='Copied'}catch{b.textContent='Press Ctrl+C'}setTimeout(()=>b.textContent='Copy',1400)}});

  // Do / Don't pairs that carry code: a Preview / Code switch in each box's top-right corner.
  // Both boxes of a pair flip together so the right and wrong versions stay side by side.
  main.querySelectorAll('.dd').forEach(dd=>{
    if(!dd.querySelector('pre.ddc'))return;
    dd.querySelectorAll(':scope>.do,:scope>.dont').forEach(b=>{
      b.querySelector('pre.ddc')?.closest('.code')?.classList.add('ddc-w');
      b.append(el('div',{class:'dd-sw',role:'group','aria-label':'Show this example as'},'<button type="button" data-v="preview">Preview</button><button type="button" data-v="code">Code</button>'));
    });
    const set=v=>{dd.dataset.view=v;dd.querySelectorAll('.dd-sw button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===v))};
    dd.querySelectorAll('.dd-sw button').forEach(x=>x.addEventListener('click',()=>set(x.dataset.v)));
    set('preview');
  });

  // sections
  const heads=[...main.querySelectorAll(':scope > h2[id]')];

  // every plain <select> in the docs becomes the system's cm-select, so demos use the real component
  main.querySelectorAll('select:not(.cm-select__control)').forEach(sel=>{
    sel.classList.remove('sel');sel.classList.add('cm-select__control');
    const w=el('div',{class:'cm-select'});sel.replaceWith(w);w.append(sel);
    w.insertAdjacentHTML('beforeend','<svg class="cm-select__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>')});

  // demo controls: plain checkboxes and text inputs also become system components (cm-check, cm-field__input)
  main.querySelectorAll('label.chk > input[type=checkbox]').forEach(inp=>{
    const lab=inp.parentElement,txt=lab.textContent.trim();
    lab.className='cm-check';inp.classList.add('cm-check__input');
    lab.replaceChildren(inp);
    lab.insertAdjacentHTML('beforeend','<span class="cm-check__box"><svg class="cm-check__mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg><span class="cm-check__dash"></span></span><span class="cm-check__label"></span>');
    lab.querySelector('.cm-check__label').textContent=txt});
  main.querySelectorAll('.ctl input:not([type=checkbox]):not([type=radio]):not([type=range]):not(.cm-field__input):not(.cm-check__input)').forEach(i=>i.classList.add('cm-field__input'));

  // group each h2 and what follows it into a panel, so sections read as separate blocks
  {let cur=null;[...main.children].forEach(k=>{if(k.tagName==='H2'&&k.id){cur=el('section',{class:'pn'});main.insertBefore(cur,k);cur.append(k)}else if(cur)cur.append(k)})}

  // levels: the main page keeps the core sections, each sub-page shows only its own
  const inSub=new Set(subs.flatMap(x=>x.ids));
  main.querySelectorAll(':scope > .pn').forEach(p=>{const id=p.querySelector(':scope > h2')?.id;p.hidden=view?!view.ids.includes(id):inSub.has(id)});
  const crumbEl=main.querySelector('.crumb');
  const grp=(sec.groups.find(([,l])=>l.some(([,h])=>h===current))||[''])[0];
  const parts=[LANDING[sec.id]&&LANDING[sec.id]!==current?`<a href="${LANDING[sec.id]}">${sec.label}</a>`:sec.label];
  if(grp)parts.push(grp);
  // a page outside the tree (the 404) points home instead of claiming a section
  if(!pageName)parts.splice(0,parts.length,'<a href="index.html">Overview</a>');
  const bc=el('nav',{class:'bc','aria-label':'Breadcrumb'},`<ol>${parts.map(x=>`<li>${x}</li>`).join('')}</ol>`);
  if(crumbEl)crumbEl.replaceWith(bc);else main.prepend(bc);
  if(subs.length){
    // one level below the page lives in tabs under the title, not in the sidebar
    const tabs=el('nav',{class:'ptabs','aria-label':pageName+' pages'},`<a href="${current}"${view?'':' aria-current="page"'}>Overview</a>`+subs.map(x=>`<a href="${subHref(x)}"${x===view?' aria-current="page"':''}>${x.name}</a>`).join(''));
    const anchor=main.querySelector(':scope > .lead')||main.querySelector(':scope > h1');
    anchor.after(tabs);
    const on=tabs.querySelector('[aria-current]');if(on){const t=tabs.getBoundingClientRect(),o=on.getBoundingClientRect();if(o.right>t.right)tabs.scrollLeft+=o.left-t.left-16}
    if(view){
      // sub-page: same title, its own lead; the overview's summary and demos stay on the overview
      let past=false;[...main.children].forEach(k=>{if(k===bc||k===tabs)return;if(k.matches('.pn,.pager'))past=true;if(past)return;
        if(k.tagName==='H1')return;
        if(k.matches('.lead')){k.textContent=view.desc;return}
        k.hidden=true});
      document.title=`${view.name} · ${pageName} · Camel Design System`;
    }
  }

  // previous / next
  const at=PAGES.findIndex(([,h])=>h===current);
  if(at>-1){let pv=PAGES[at-1],nx=PAGES[at+1];
    if(view){const i=subs.indexOf(view);
      pv=i>0?[pageName+' › '+subs[i-1].name,subHref(subs[i-1])]:[pageName,current];
      if(i<subs.length-1)nx=[pageName+' › '+subs[i+1].name,subHref(subs[i+1])];}
    main.append(el('nav',{class:'pager','aria-label':'Pages'},
      (pv?`<a rel="prev" href="${pv[1]}"><span class="pg-i">${I.prev}</span><span class="pg-t"><small>Previous</small><b>${pv[0]}</b></span></a>`:'<span></span>')+
      (nx?`<a rel="next" href="${nx[1]}"><span class="pg-t"><small>Next</small><b>${nx[0]}</b></span><span class="pg-i">${I.next}</span></a>`:'<span></span>')))}
}
// ---- Search: Cmd/Ctrl+K or "/" opens it. Pages are listed at once; descriptions and section headings load on first open. ----
const COMP_H=[['when','When to use it'],['anatomy','Anatomy'],['variants','Variants'],['states','States'],['specs','Specs'],['tokens','Tokens'],['contrast','Contrast'],['a11y','Accessibility'],['code','Code']];
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const mark=(t,terms)=>{let h=esc(t);for(const q of terms){if(!q)continue;const i=norm(h).indexOf(q);if(i>-1)h=h.slice(0,i)+'<mark>'+h.slice(i,i+q.length)+'</mark>'+h.slice(i+q.length)}return h};
// typo tolerance: one wrong letter in short words, two in long ones ("spcing" finds Spacing)
const lev=(a,b)=>{if(Math.abs(a.length-b.length)>2)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]};
const near=(q,text)=>q.length>=4&&text.split(/[^a-z0-9]+/).some(w=>w.length>=3&&lev(q,w.slice(0,q.length+1))<=(q.length>=7?2:1)||lev(q,w)<=(q.length>=7?2:1));
function search(trigger,current){
  const entries=SECTIONS.flatMap(s=>s.groups.flatMap(([g,l])=>l.map(([name,href])=>({name,href,sec:s.label,grp:g,alias:ALIAS[href]||'',lead:'',heads:[]}))));
  // sub-pages are searchable too (playground only where a page declares it, since not every component has one)
  SECTIONS.forEach(sc=>sc.groups.forEach(([g,l])=>l.forEach(([name,href])=>(SUBS[href]||(sc.id==='components'?COMP_SUBS:[])).forEach(([id,sn,desc])=>
    entries.push({name:name+' › '+sn,href:href+'?view='+id,sec:sc.label,grp:g,alias:'',lead:desc,heads:[],sub:true})))));
  let loaded=null;
  const load=()=>loaded||(loaded=Promise.all(entries.filter(e=>!e.sub).map(e=>fetch(e.href).then(r=>r.text()).then(html=>{
    e.lead=(html.match(/<p class="lead">([\s\S]*?)<\/p>/)||html.match(/\blead:\s*'((?:[^'\\]|\\.)*)'/)||[,''])[1].replace(/<[^>]+>/g,'').replace(/\\'/g,"'");
    e.heads=/renderComponent/.test(html)?COMP_H:[...html.matchAll(/<h2 id="([^"]+)"[^>]*>([^<]+)/g)].map(m=>[m[1],m[2].trim()]);
  }).catch(()=>{}))).then(()=>render()));

  const dlg=el('dialog',{class:'sdlg','aria-label':'Search the docs'},
    `<div class="sbox"><label class="sfield">${I.search}<span class="sr">Search</span><input type="text" placeholder="Search components, foundations and sections" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="sres" aria-autocomplete="list"><kbd class="kbd">Esc</kbd></label>`+
    `<div class="sres" id="sres" role="listbox" aria-label="Results"></div>`+
    `<p class="sfoot"><span><kbd class="kbd">↑</kbd><kbd class="kbd">↓</kbd> move</span><span><kbd class="kbd">Enter</kbd> open</span><span><kbd class="kbd">Esc</kbd> close</span></p></div>`);
  document.body.append(dlg);
  const input=dlg.querySelector('input'),res=dlg.querySelector('.sres');
  let opts=[],act=0;

  const score=(e,terms)=>{let total=0;const n=norm(e.name),a=norm(e.alias),c=norm(e.sec+' '+e.grp),l=norm(e.lead);
    for(const q of terms){const s=n.startsWith(q)?100:n.includes(q)?80:a.split(' ').some(w=>w.startsWith(q))?60:c.includes(q)?40:l.includes(q)?25:near(q,n+' '+a)?30:0;if(!s)return 0;total+=s}return total};
  const row=(href,title,meta,snip,i)=>`<a class="sopt" role="option" id="so-${i}" href="${href}" aria-selected="false"><span class="so-t">${title}</span><span class="so-m">${meta}</span>${snip?`<span class="so-s">${snip}</span>`:''}${I.enter}</a>`;

  function render(){
    const raw=input.value.trim(),terms=norm(raw).split(/\s+/).filter(Boolean);
    let html='',i=0;
    if(!terms.length){
      for(const s of SECTIONS){const list=entries.filter(e=>e.sec===s.label&&!e.sub);if(!list.length)continue;
        html+=`<p class="sgrp">${s.label}</p>`+list.map(e=>row(e.href,esc(e.name),esc(e.grp||e.sec),'',i++)).join('')}
    }else{
      const pages=entries.map(e=>[e,score(e,terms)]).filter(([,s])=>s).sort((a,b)=>b[1]-a[1]).map(([e])=>e);
      const heads=raw.length<2?[]:entries.flatMap(e=>e.heads.filter(([,t])=>terms.every(q=>norm(t).includes(q))).map(([id,t])=>({e,id,t}))).slice(0,8);
      if(pages.length)html+=`<p class="sgrp">Pages</p>`+pages.slice(0,10).map(e=>row(e.href,mark(e.name,terms),esc(e.grp?e.sec+' · '+e.grp:e.sec),e.lead&&terms.some(q=>norm(e.lead).includes(q))?mark(e.lead,terms):'',i++)).join('');
      if(heads.length)html+=`<p class="sgrp">Sections</p>`+heads.map(h=>row(h.e.href+'#'+h.id,`<span class="so-p">${esc(h.e.name)}</span><span class="so-sep" aria-hidden="true">›</span>${mark(h.t,terms)}`,esc(h.e.sec),'',i++)).join('');
      if(!i)html=`<div class="sempty"><p><b>No results for “${esc(raw)}”.</b></p><p>Try a component name such as Button, or a word like modal, dropdown or spacing.</p></div>`;
    }
    res.innerHTML=html;opts=[...res.querySelectorAll('.sopt')];setAct(0,false);
    res.querySelectorAll('.sopt').forEach((o,k)=>o.addEventListener('mousemove',()=>{if(k!==act)setAct(k,false)}));
  }
  function setAct(k,scroll=true){
    if(!opts.length){input.removeAttribute('aria-activedescendant');return}
    act=(k+opts.length)%opts.length;
    opts.forEach((o,j)=>o.setAttribute('aria-selected',j===act));
    input.setAttribute('aria-activedescendant',opts[act].id);
    if(scroll)opts[act].scrollIntoView({block:'nearest'});
  }
  const open=()=>{if(dlg.open)return;input.value='';render();dlg.showModal();input.focus();document.body.classList.add('search-open');load()};
  const close=()=>dlg.close();
  dlg.addEventListener('close',()=>{document.body.classList.remove('search-open');trigger.focus()});
  dlg.addEventListener('click',e=>{if(e.target===dlg)close()});
  input.addEventListener('input',render);
  input.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){e.preventDefault();setAct(act+1)}
    else if(e.key==='ArrowUp'){e.preventDefault();setAct(act-1)}
    else if(e.key==='Enter'&&opts[act]){e.preventDefault();location.href=opts[act].getAttribute('href');close()}
  });
  trigger.addEventListener('click',open);
  addEventListener('keydown',e=>{
    const typing=/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)||document.activeElement?.isContentEditable;
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();dlg.open?close():open()}
    else if(e.key==='/'&&!typing&&!dlg.open){e.preventDefault();open()}
  });
}

export const flat=()=>fetch('../dist/tokens.flat.json?v=myasg7yr').then(r=>r.json());

// Reads components.css and returns which spacing / radius tokens each component rule uses.
export async function componentUse(){
  const css=(await fetch('../dist/components.css').then(r=>r.text())).replace(/\/\*[\s\S]*?\*\//g,'').replace(/@import[^;]*;/g,'');
  const rules=[...css.matchAll(/([^{}@]+)\{([^{}]*)\}/g)].map(m=>({sel:m[1].trim().replace(/\s+/g,' '),body:m[2]}));
  const out={space:{},radius:{},any:{}};
  for(const r of rules){
    if(!/^\.cm-[a-z0-9_-]+(?:__[a-z0-9-]+)?(?:--[a-z0-9-]+)?$/i.test(r.sel.split(',')[0].trim()))continue;
    const comp=r.sel.split(',')[0].trim().replace(/^\./,'');
    for(const m of r.body.matchAll(/var\(--([a-z0-9-]+)\)/g))(out.any[m[1]]??=new Set()).add(comp.split('__')[0].split('--')[0]);
    for(const [kind,re] of [['space',/var\(--(space-[0-9-]+)\)/g],['radius',/var\(--(radius-[a-z0-9]+)\)/g]])
      for(const m of r.body.matchAll(re)){const tok=m[1].replace(/^space-(\d+)-(\d)$/,'space-$1.$2');((out[kind][tok]??=new Set())).add(comp.split('__')[0].split('--')[0])}
  }
  return out;
}
