// Playgrounds for every component page. Each one: controls + a render function that returns the component's HTML.
// The code panel is generated from that same HTML, so the code shown always matches the preview.
import * as K from './kit.js?v=myc9rul8';

const opt=(id,label,options,value)=>({id,label,type:'select',options,value});
const chk=(id,label,value=false)=>({id,label,type:'check',value});
const txt=(id,label,value)=>({id,label,type:'text',value});
const rng=(id,label,value,min=0,max=100)=>({id,label,type:'range',value,min,max});
const w=(px,h)=>`<div data-pw style="width:${px}px;max-width:100%">${h}</div>`;
let tabN=0;

export const PG={
 'accordion.html':{controls:[opt('items','Items',['2','3','4'],'3'),opt('open','Open on load',['None','First','Second']),txt('q','First question','How long is a walk?')],
  render:v=>{const all=[[v.q||'Question','Walks are 30, 45 or 60 minutes, door to door.'],['Can I change my booking?','Yes, up to 24 hours before the walk, free of charge.'],['What if it rains?','We still go out unless conditions are unsafe, and we tell you first.'],['Do you walk more than one dog?','Only dogs from the same home, so every walk stays calm.']];
   return w(520,K.accordion({items:all.slice(0,+v.items),open:{None:-1,First:0,Second:1}[v.open]}))}},
 'menu.html':{controls:[opt('kind','Items',['Links','Actions']),opt('n','Number of items',['2','3','4','5'],'4'),opt('cur','Current link',['None','First','Second']),opt('trigger','Trigger',['Button with label','Icon button']),txt('label','Trigger label','Sections'),opt('align','Opens from',['Start','End']),chk('block','Full width'),chk('icons','Icons'),chk('danger','Destructive action (actions only)'),chk('open','Open',true)],
  render:v=>{const links=['Summary','Experience','Projects','Contact','Talks'],acts=['Edit','Duplicate','Share','Move','Archive'];const a=v.kind==='Actions';
   return `<div data-pw style="width:${v.block?'320px':'auto'};max-width:100%;min-height:${v.open?(a&&v.danger?340:300):60}px;display:flex;justify-content:${v.align==='End'&&!v.block?'flex-end':'flex-start'};align-items:flex-start">${K.menu({kind:a?'actions':'links',items:(a?acts:links).slice(0,+v.n),cur:a?-1:{None:-1,First:0,Second:1}[v.cur],trigger:v.trigger==='Icon button'?'icon':'button',label:v.label||'Sections',end:v.align==='End',block:v.block,icons:v.icons,danger:a&&v.danger,open:v.open})}</div>`}},
 'alert.html':{controls:[opt('v','Status',['info','success','warning','error']),txt('title','Title','New schedule'),txt('text','Message','Walk times change on Monday.'),chk('close','Can be dismissed')],
  render:v=>w(480,K.alertBox({v:v.v,title:v.title||'Title',text:v.text||'Message',close:v.close}))},
 'banner.html':{viewports:true,controls:[opt('style','Style',['Secondary','Primary']),txt('title','Title','Need help choosing?'),txt('text','Text','Tell us what you are looking for and we will point you to the right option.'),txt('action','Button','Contact us'),chk('link','Show a link')],
  render:v=>K.banner({primary:v.style==='Primary',title:v.title||'Title',text:v.text,action:v.action||'Action',link:v.link?'Read the guide':''})},
 'badge.html':{controls:[opt('v','Status',['live','soon','success','warning','error','info','closed']),txt('label','Label','Live'),chk('dot','Show dot',true)],
  render:v=>K.badge({label:v.label||'Label',v:v.v,dot:v.dot})},
 'breadcrumb.html':{controls:[opt('n','Levels',['2','3','4'],'3'),txt('cur','Current page','Case study')],
  render:v=>{const base=['Home','Work','Projects'];const items=[...base.slice(0,+v.n-1),v.cur||'Current page'];return K.crumbs({items})}},
 'card.html':{controls:[txt('title','Title','Walking in the park'),txt('text','Text','A short guide to the routes we use and what to bring.'),chk('media','Show media',true),chk('tint','Warm tint'),chk('actions','Show action',true),chk('link','The whole card is a link')],
  render:v=>w(340,K.cardBox({title:v.title||'Title',text:v.text||'',media:v.media,tint:v.tint,actions:v.actions}))},
 'chart.html':{controls:[txt('title','Title','How people get to work'),txt('n','Note','47 answers'),chk('note','Show a remark'),chk('tab','Show the data table',true)],render:v=>w(520,K.ch.chart({title:v.title||'Title',n:v.n,body:K.ch.barlist(),note:v.note?'People could give one answer.':'',tab:v.tab?K.ch.table(['Way','Percent','Answers'],K.ch.T.map(([a,b,c])=>[a,b+'%',c])):''}))},
 'bar-list.html':{controls:[opt('kind','Kind',['One group','Comparison']),opt('n','Rows',['2','3','4'],'3'),txt('label','First label','Walk'),rng('v','First value',64)],render:v=>w(620,v.kind==='Comparison'?K.ch.legend([['Adults','1'],['Students','2']])+K.ch.compare(K.ch.CMP.slice(0,+v.n).map((r,i)=>i?r:[v.label||'Label',+v.v,r[2],r[3]])):K.ch.barlist(K.ch.T.slice(0,+v.n).map((r,i)=>i?r:[v.label||'Label',+v.v,Math.round(v.v*.47)])))},
 'column-chart.html':{controls:[opt('n','Columns',['3','4','5'],'5'),rng('v','Second value',36),opt('max','Top of the scale',['40','60','100'],'40')],render:v=>w(560,K.ch.columns(K.ch.AGE.slice(0,+v.n).map((r,i)=>i===1?[r[0],+v.v]:r),+v.max))},
 'stacked-bar.html':{controls:[opt('rows','Rows',['1','2'],'2'),opt('kind','Groups',['Ordered scale','Two series and other'])],render:v=>w(620,v.kind==='Ordered scale'?K.ch.legend(K.ch.F.map((t,i)=>[t,K.ch.FC[i]]),true)+K.ch.stacked(K.ch.S.slice(0,+v.rows)):K.ch.legend([['Yes','1'],['No','2'],["Don't know",'rest']],true)+K.ch.stacked([['Weekdays','47 answers',[62,30,8]],['Weekends','47 answers',[41,47,12]]].slice(0,+v.rows),['1','2','rest']))},
 'unit-chart.html':{controls:[rng('v','First value',8,0,10),chk('sq','Squares'),opt('n','Groups',['1','2','3'],'3')],render:v=>w(620,K.ch.unitchart([['City',+v.v],['Town',6],['Village',3]].slice(0,+v.n),v.sq))},
 'unit-matrix.html':{controls:[opt('hi','Outlined cell',['Regulars, 2 to 5 years','Guides, over 5 years','None'])],render:v=>w(680,K.ch.matrix({None:null,'Regulars, 2 to 5 years':[1,1],'Guides, over 5 years':[2,2]}[v.hi]))},
 'chart-atoms.html':{controls:[opt('piece','Piece',['Bar','Swatch','Unit']),rng('v','Value',63),opt('c','Color',['1','2','rest'])],render:v=>w(360,v.piece==='Bar'?K.ch.bar(+v.v,v.c):v.piece==='Swatch'?K.ch.swatch(v.c):K.ch.grid(Math.round(v.v/10),10,v.c))},
 'chart-molecules.html':{controls:[opt('piece','Piece',['Bar row','Stack row','Units']),rng('v','Value',63),txt('label','Label','Walk')],render:v=>w(560,v.piece==='Bar row'?K.ch.barlist([[v.label||'Label',+v.v,Math.round(v.v*.47)]]):v.piece==='Stack row'?K.ch.stacked([[v.label||'Label','47 answers',[+v.v,100-v.v]]],['1','2']):K.ch.units(Math.round(v.v/10),10,'people walk'))},
 'checkbox.html':{controls:[opt('state','State',['checked','unchecked','indeterminate']),txt('label','Label','Send me a reminder'),chk('err','Error'),chk('dis','Disabled')],
  render:v=>K.check({checked:v.state==='checked',ind:v.state==='indeterminate',err:v.err,dis:v.dis,label:v.label||'Label'})},
 'chip.html':{controls:[opt('kind','Kind',['Filter','Choose one','Choose several']),chk('two','Two lines (choice)'),chk('grid','Grid (choice)'),txt('label','Label','Branding'),chk('on','Selected',true),opt('icon','Icon',['none','x','check']),chk('dis','Disabled')],
  render:v=>v.kind==='Filter'?K.chip({on:v.on,dis:v.dis,label:v.label||'Label',icon:v.icon==='none'?'':v.icon}):w(420,K.chips({legend:'Choose an option',type:v.kind==='Choose one'?'radio':'checkbox',grid:v.grid,cur:v.on?0:-1,dis:v.dis?1:-1,items:[[v.label||'Label','First'],['Option two','Second'],['Option three','Third']].map(([a,b])=>v.two?[a,b]:[a])}))},
 'description-list.html':{viewports:true,controls:[opt('v','Layout',['Stacked','Rows','Columns']),opt('n','Pairs',['2','3','4','5','6'],'4'),txt('label','First label','Price'),txt('value','First value','$40 per hour')],
  render:v=>{const all=[[v.label||'Label',v.value||'Value'],['Length','60 minutes'],['Language','English or Spanish'],['Starts','Monday, 9:00'],['Place','Online'],['Contact','<a class="cm-link" href="#">hello@example.com</a>']];
   return `<div data-pw style="width:100%">${K.dl(all.slice(0,+v.n),v.v==='Stacked'?'':v.v.toLowerCase())}</div>`}},
 'dialog.html':{viewports:true,controls:[txt('title','Title','Cancel this booking?'),txt('text','Message','You can rebook any time. We will send a confirmation to your email.')],
  render:v=>w(400,K.dialogStatic({title:v.title||'Title',text:v.text||''}))},
 'footer.html':{viewports:true,edge:true,controls:[opt('n','Groups',['1','2','3'],'1'),chk('cols','Columns'),txt('name','Name','Site name'),txt('text','Text','One line about what this site is for.'),chk('note','Show the year',true)],
  render:v=>K.footer({name:v.name||'Site name',text:v.text,note:v.note?'© 2026 '+(v.name||'Site name'):'',columns:v.cols,groups:[['Contact',['Email','Phone','LinkedIn*']],['Site',['About','Services','Prices']],['Legal',['Privacy','Terms']]].slice(0,+v.n)})},
 'icon-button.html':{controls:[opt('k','Icon',['x','search','menu','copy','sun','info','check']),txt('label','Accessible name','Close'),opt('style','Style',['default','bare (on colored surfaces)']),chk('dis','Disabled')],
  render:v=>v.style==='default'?K.iconbtn({k:v.k,label:v.label||'Name this action',dis:v.dis}):`<div style="padding:var(--space-4);border-radius:var(--radius-md);background:var(--surface-information-invert);border:1px solid var(--border-information);color:var(--text-base-default)">${K.iconbtn({k:v.k,label:v.label||'Name this action',dis:v.dis,cls:'cm-iconbtn--bare'})}</div>`},
 'link.html':{controls:[txt('label','Label','Read the case study'),chk('ext','Opens another site'),chk('inline','Inside a sentence',true),chk('dis','Disabled')],
  render:v=>{const l=K.link({label:v.label||'Link',ext:v.ext,dis:v.dis});return v.inline?`<p style="margin:0">Want the details? ${l} before booking.</p>`:l}},
 'nav-bar.html':{viewports:true,edge:true,controls:[opt('cur','Current page',['Work','About','Writing','Contact']),chk('tools','Show tools',true)],
  render:v=>{const links=['Work','About','Writing','Contact'];return w(720,K.navbar({links,cur:links.indexOf(v.cur),tools:v.tools}))}},
 'nav-card.html':{controls:[txt('t','Title','Case study'),txt('m','Meta','6 min read'),opt('ic','Icon',['doc','img','code','info'])],
  render:v=>w(380,K.card({t:v.t||'Title',m:v.m||'',ic:v.ic}))},
 'page-header.html':{viewports:true,controls:[txt('eyebrow','Eyebrow','Guided walks'),txt('title','Title','See the mountains with a local guide'),chk('img','Media',true),chk('start','Media on the left'),chk('compact','Compact')],
  render:v=>K.pagehead({eyebrow:v.eyebrow,title:v.title||'Title',img:v.img,start:v.start,compact:v.compact})},
 'media-card.html':{controls:[opt('pos','Caption',['On the image','Below']),txt('meta','Small text','Morning light'),txt('title','Title','The north trail'),txt('tag','Tag',''),chk('href','Title is a link'),chk('zoom','Zoom on hover')],
  render:v=>w(420,K.media({below:v.pos==='Below',meta:v.meta,title:v.title||'Title',tag:v.tag,href:v.href,zoom:v.zoom}))},
 'section-nav.html':{viewports:true,edge:true,controls:[txt('label','Label','On this page'),opt('cur','Current section',['Overview','Routes','What to bring','Prices','Questions'])],
  render:v=>K.sectionnav({label:v.label||'On this page',cur:['Overview','Routes','What to bring','Prices','Questions'].indexOf(v.cur)})},
 'steps.html':{viewports:true,controls:[opt('n','Steps',['2','3','4','5'],'3'),chk('vertical','Vertical')],render:v=>`<div data-pw style="width:100%">${K.steps({n:+v.n,vertical:v.vertical})}</div>`},
 'stepper.html':{viewports:true,controls:[opt('cur','Current step',['1','2','3','4'],'2'),txt('name','Second step','Details')],render:v=>K.stepper({cur:+v.cur-1,names:['Date',v.name||'Step','Payment','Review']})},
 'feature.html':{viewports:true,controls:[opt('n','Images',['1','2','3'],'3'),chk('end','Images on the right'),txt('title','Title','The north trail'),txt('meta','Short fact','6 km · 3 hours')],render:v=>K.feature({n:+v.n,end:v.end,title:v.title||'Title',meta:v.meta})},
 'status-panel.html':{controls:[opt('state','State',['live','soon','closed']),txt('title','Title','Spring walk'),txt('value','Dates or fact','March 5 to April 2'),chk('bar','Show progress',true),chk('act','Show action',true)],render:v=>w(360,K.statusPanel({state:v.state,title:v.title||'Title',value:v.value,progress:v.bar?60:null,action:v.act?'Reserve a place':''}))},
 'promo-card.html':{controls:[txt('mark','Mark','NW'),txt('status','Status','Open'),txt('text','Text','Walk with a local guide this spring.'),txt('value','Big value','20% off'),chk('link','Link',true)],render:v=>w(360,K.promo({mark:v.mark,status:v.status,text:v.text,value:v.value||'0',link:v.link?'See the dates':''}))},
 'progress.html':{controls:[rng('value','Value',60),txt('label','Label','Spots filled'),chk('text','Show the value as text',true)],
  render:v=>w(360,`<div style="display:grid;gap:var(--space-2)">${v.text?`<p class="mb0 sm"><b>${Math.round(v.value/5)} of 20 spots filled</b></p>`:''}${K.progress({value:+v.value,label:v.label||'Progress'})}</div>`)},
 'radio.html':{controls:[opt('sel','Selected',['30 minutes','45 minutes','60 minutes'],'45 minutes'),chk('dis','Disable the last option')],
  render:v=>{const o=['30 minutes','45 minutes','60 minutes'];return `<fieldset class="cm-fieldset" style="border:0;margin:0;padding:0"><legend class="cm-field__label">Walk length</legend><div style="display:grid;gap:var(--space-1)">${o.map((l,i)=>K.radio({label:l,name:'pgr',checked:l===v.sel,dis:v.dis&&i===2})).join('')}</div></fieldset>`}},
 'select.html':{controls:[txt('label','Label','Walk length'),txt('hint','Hint','You can change it later'),opt('state','State',['default','error','disabled'])],
  render:v=>w(320,K.select({label:v.label||'Label',hint:v.state==='error'?'Choose how long the walk should be':v.hint,err:v.state==='error',dis:v.state==='disabled',options:v.state==='error'?['Choose a length','30 minutes','45 minutes']:['30 minutes','45 minutes','60 minutes']}))},
 'stat.html':{viewports:true,controls:[opt('n','Stats',['1','2','3','4'],'3'),opt('style','Style',['Boxed','Plain']),chk('hl','Highlight the first one'),chk('sm','Small'),chk('note','Show a note'),txt('value','First value','1,284'),txt('label','First label','Valid responses')],
  render:v=>{const all=[[v.value||'0',v.label||'Label','Out of 1,310 received'],['92%','Would recommend it','Up from 88% last year'],['4.8','Average rating','On a scale of 1 to 5'],['36','Countries','Across five regions']];const st=v.style.toLowerCase();
   return `<div data-pw style="width:100%">${K.stats(all.slice(0,+v.n).map(([value,label,note],i)=>({value,label,note:v.note?note:'',style:v.hl&&i===0?'highlight':st,sm:v.sm})))}</div>`}},
 'switch.html':{controls:[txt('label','Label','Email notifications'),chk('on','On',true),chk('dis','Disabled')],
  render:v=>K.sw({on:v.on,dis:v.dis,label:v.label||'Label'})},
 'tabs.html':{controls:[opt('n','Tabs',['2','3','4'],'3'),opt('sel','Selected',['1','2','3','4'],'1')],
  render:v=>{const L=['Overview','Process','Results','Credits'].slice(0,+v.n);return w(480,K.tabs('pgt'+(++tabN),L,Math.min(+v.sel,L.length)-1))}},
 'tag.html':{controls:[txt('label','Label','Open source'),chk('dot','Show dot',true)],
  render:v=>K.tag({label:v.label||'Label',dot:v.dot})},
 'textarea.html':{controls:[txt('label','Label','Message'),txt('hint','Hint','Tell us a little about your project'),opt('state','State',['default','error','disabled']),chk('count','Show a character count',true)],
  render:v=>w(380,K.textarea({label:v.label||'Label',hint:v.state==='error'?'Write at least a few words':v.hint,value:v.state==='disabled'?'We are planning a new identity for the studio.':'',err:v.state==='error',dis:v.state==='disabled',count:v.count?'0 / 500':''}))},
};


const ARROW='<svg class="cm-btn__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
PG['button.html']={controls:[opt('v','Variant',['primary','secondary','quiet','ghost']),txt('label','Label','Book a walk'),opt('el','Element',['button','link (a)']),chk('arrow','Arrow',true),chk('dis','Disabled')],
 render:v=>{const a=v.el!=='button',l=(v.label||'Label').replace(/</g,'&lt;'),at=a?` href="#playground"${v.dis?' aria-disabled="true"':''}`:(v.dis?' disabled':'');const t=a?'a':'button';
  return `<${t} class="cm-btn cm-btn--${v.v}"${a?'':' type="button"'}${at}><span class="cm-btn__label">${l}</span>${v.arrow?ARROW:''}</${t}>`}};

// Readable code from rendered HTML: indented, generated ids renamed, icons shortened.
export function codeOf(html){
  const d=document.createElement('div');d.innerHTML=html;
  const unwrap=d.querySelector(':scope > [data-pw]');const root=unwrap||d;
  const ids=new Map();const SUF={h:'-hint',t:'-title',d:'-text'};const idn=s=>s.replace(/\bk(\d+)([a-z]?)\b/g,(m,n,x)=>{if(!ids.has(n))ids.set(n,'id'+(ids.size?'-'+(ids.size+1):''));return ids.get(n)+(SUF[x]||(x?'-'+x:''))})
    .replace(/\bpgt\d+/g,'tabs');
  const VOID=new Set(['input','br','img','hr']);
  const attrs=e=>[...e.attributes].filter(a=>a.name!=='data-pw').map(a=>a.value===''?` ${a.name}`:` ${a.name}="${idn(a.value)}"`).join('');
  const ser=(n,ind)=>{
    if(n.nodeType===3){const t=n.nodeValue.replace(/\s+/g,' ').trim();return t?ind+t+'\n':''}
    if(n.nodeType!==1)return'';const tag=n.tagName.toLowerCase();
    if(tag==='svg'){const c=n.getAttribute('class');return ind+`<svg${c?` class="${c}"`:''} aria-hidden="true">…</svg>\n`}
    const open=`<${tag}${attrs(n)}>`;if(VOID.has(tag))return ind+open+'\n';
    const kids=[...n.childNodes];const flat=kids.every(k=>k.nodeType===3)&&n.textContent.trim().length<64;
    if(flat)return ind+open+n.textContent.replace(/\s+/g,' ').trim()+`</${tag}>\n`;
    return ind+open+'\n'+kids.map(k=>ser(k,ind+'  ')).join('')+ind+`</${tag}>\n`};
  return [...root.childNodes].map(n=>ser(n,'')).join('').trim();
}

const escA=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const COPYI='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
// The same playground on every component page: options, a preview with Light / Dark and Reset, the code, and the classes it uses.
export function playgroundMarkup(pg){
  const ctl=x=>x.type==='select'?`<label>${x.label}<select class="sel" data-p="${x.id}">${x.options.map(o=>`<option${o===x.value?' selected':''}>${o}</option>`).join('')}</select></label>`
   :x.type==='check'?`<label class="chk"><input type="checkbox" data-p="${x.id}"${x.value?' checked':''}> ${x.label}</label>`
   :x.type==='range'?`<label class="rng">${x.label} <output data-po="${x.id}">${x.value}</output><input type="range" data-p="${x.id}" min="${x.min}" max="${x.max}" value="${x.value}"></label>`
   :`<label>${x.label}<input type="text" data-p="${x.id}" value="${escA(x.value)}"></label>`;
  return `<div class="pgw"><p>Change the options and the preview and its code update together. Switch the preview to dark to check both themes, then copy the code.</p>
<div class="ctl">${pg.controls.map(ctl).join('')}</div>
<div class="pg-box"><div class="pg-bar"><span>Preview</span><div class="pg-tools"><button type="button" class="pg-reset" data-preset>Reset</button>${pg.viewports?`<div class="seg2" role="group" aria-label="Preview size"><button type="button" data-pv="web" aria-pressed="true">Web</button><button type="button" data-pv="mobile" aria-pressed="false">Mobile</button></div>`:''}<div class="seg2" role="group" aria-label="Preview theme"><button type="button" data-pt="light" aria-pressed="true">Light</button><button type="button" data-pt="dark" aria-pressed="false">Dark</button></div></div></div><div class="stage pg-stage" data-pstage data-theme="light"></div></div>
<pre class="card mono" data-pcode></pre>
<div class="pg-cls"><span>Classes used</span><div data-pcls></div></div></div>`;
}
export function wirePlayground(root,pg){
  const box=root.querySelector('.pgw');if(!box)return;
  const stage=box.querySelector('[data-pstage]'),code=box.querySelector('[data-pcode]'),cls=box.querySelector('[data-pcls]');
  const inputs=[...box.querySelectorAll('[data-p]')],defaults=inputs.map(e=>e.type==='checkbox'?e.checked:e.value);
  let vp='web';
  const KIT=new URL('./kit.js'+new URL(import.meta.url).search,import.meta.url).href;
  const css=()=>[...document.querySelectorAll('link[rel=stylesheet]')].map(l=>l.href).filter(h=>/\/dist\//.test(h));
  const phone=html=>{const doc=`<!doctype html><html data-theme="${stage.dataset.theme}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${css().map(h=>`<link rel="stylesheet" href="${h}">`).join('')}<style>body{margin:0;padding:${pg.edge?'0':'var(--space-4)'};min-height:100vh;box-sizing:border-box;background:var(--surface-page);color:var(--text-base-default);font-family:var(--font-sans)}</style></head><body>${html}<script type="module">import * as K from '${KIT}';K.wireAll(document.body)<\/script></body></html>`;
    return `<div class="pg-phone"><iframe class="pg-frame" title="Mobile preview, 375px wide" srcdoc="${doc.replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"></iframe><span class="pg-cap">375px · phone</span></div>`};
  const draw=()=>{const v={};inputs.forEach(e=>{v[e.dataset.p]=e.type==='checkbox'?e.checked:e.value;const o=box.querySelector(`[data-po="${e.dataset.p}"]`);if(o)o.textContent=e.value});
    const r=pg.render(v),html=typeof r==='string'?r:r.html;stage.innerHTML=vp==='mobile'?phone(html):html;stage.classList.toggle('is-mobile',vp==='mobile');const c=(typeof r==='object'&&r.code)||codeOf(html);code.textContent=c;K.wireAll(stage);
    const used=[...new Set([...c.matchAll(/class="([^"]+)"/g)].flatMap(m=>m[1].split(/\s+/)).filter(x=>x.startsWith('cm-')))];
    cls.innerHTML=used.map(x=>`<button type="button" class="cpy" data-c=".${x}" aria-label="Copy .${x}"><code>.${x}</code>${COPYI}</button>`).join('')};
  inputs.forEach(e=>e.addEventListener('input',draw));
  box.querySelector('[data-preset]').onclick=()=>{inputs.forEach((e,i)=>{if(e.type==='checkbox')e.checked=defaults[i];else e.value=defaults[i]});draw()};
  box.querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>{stage.dataset.theme=b.dataset.pt;box.querySelectorAll('[data-pt]').forEach(x=>x.setAttribute('aria-pressed',x===b));if(vp==='mobile')draw()});
  box.querySelectorAll('[data-pv]').forEach(b=>b.onclick=()=>{vp=b.dataset.pv;box.querySelectorAll('[data-pv]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
  cls.addEventListener('click',async e=>{const b=e.target.closest('.cpy');if(!b)return;const c=b.querySelector('code'),t=c.textContent;try{await navigator.clipboard.writeText(b.dataset.c)}catch{}c.textContent='Copied';setTimeout(()=>c.textContent=t,1100)});
  draw();
}
