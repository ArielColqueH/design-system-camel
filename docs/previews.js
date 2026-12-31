// Small live previews for the galleries, built with the same builders as every component page.
// [what it is for, the preview, zoom]. "mid" centers things that should keep their own width.
import * as K from './kit.js?v=myc81nbf';
const C=K.ch,mid=h=>`<div class="mid">${h}</div>`;
const btn=(v,l)=>`<button class="cm-btn cm-btn--${v}" type="button"><span class="cm-btn__label">${l}</span></button>`;
// A function, so each gallery gets its own ids and radio names.
const previews=()=>({
 'button':['Start an action.',mid(btn('primary','Book a walk'))],
 'icon-button':['A universal action, as an icon.',mid(`<div style="display:flex;gap:var(--space-3)">${K.iconbtn({k:'search',label:'Search'})}${K.iconbtn({k:'sun',label:'Theme'})}${K.iconbtn()}</div>`)],
 'link':['Go to another page or place.',mid(K.link({}))],
 'menu':['A short list of links or actions.',`<div class="menu-static">${K.menu({label:'Sections',open:true,items:['Summary','Experience','Projects'],cur:0}).replace('class="cm-menu ','data-cm-static class="cm-menu ')}</div>`,.7],
 'text-field':['Type a short answer.',K.field({}),.9],
 'textarea':['Write more than a line.',K.textarea({hint:''}),.8],
 'select':['Pick one from a longer list.',K.select({})],
 'checkbox':['Turn choices on, any number of them.',mid(`<div style="display:grid">${K.check({checked:true})}${K.check({label:'Share my route'})}</div>`)],
 'radio':['Pick one from a short list.',mid(`<div style="display:grid">${(n=>K.radio({checked:true,name:n})+K.radio({label:'45 minutes',name:n}))(K.uid())}</div>`)],
 'switch':['Turn a setting on or off, at once.',mid(K.sw({on:true}))],
 'chip':['Filter, or choose from a few options.',mid(`<div style="display:flex;gap:var(--space-2)">${K.chip({on:true,label:'Forest'})}${K.chip({label:'Lakes'})}</div>`)],
 'nav-bar':['The main sections of the site.',K.navbar({links:['Work','About'],tools:false}),.75],
 'section-nav':['The sections of one long page.',K.sectionnav({items:['Overview','Routes'],label:'On this page'}),.7],
 'tabs':['Switch views without leaving the page.',mid(`<div class="cm-tabs" role="tablist" aria-label="Views"><button class="cm-tab" role="tab" aria-selected="true">Overview</button><button class="cm-tab" role="tab" aria-selected="false">Photos</button></div>`)],
 'breadcrumb':['Where this page sits in the site.',mid(K.crumbs({items:['Home','Walks','North trail']}))],
 'nav-card':['A whole card that is one link.',K.card({})],
 'stepper':['Which step of a form you are on.',K.stepper({names:['Date','Details','Payment']}),.75],
 'card':['Group related content.',K.cardBox({title:'Walking in the park',text:'A short guide to our routes.',actions:false})],
 'media-card':['An image with its caption.',mid(`<div style="width:360px">${K.media({})}</div>`),.5],
 'stat':['One number, read at a glance.',mid(K.stat({value:'1,284',label:'Valid responses'}))],
 'description-list':['The key facts of one thing.',K.dl([['Price','$40 per hour'],['Length','60 minutes']],'rows'),.9],
 'steps':['A process, explained in order.',K.steps({n:2,vertical:true}),.7],
 'accordion':['Headings that open to show more.',K.accordion({items:[['How long is a walk?','30 to 60 minutes.'],['What if it rains?','We still go out.']],open:-1})],
 'tag':['Name a category.',mid(`<div style="display:flex;gap:var(--space-2)">${K.tag({label:'Forest'})}${K.tag({label:'Easy'})}</div>`)],
 'alert':['Say what happened, in the page.',K.alertBox({v:'success',title:'Booking confirmed',text:'We sent you an email.'}),.9],
 'dialog':['Ask for a decision.',mid(K.dialogStatic({text:'You can rebook any time.'})),.55],
 'status-panel':['Whether something is open, and until when.',K.statusPanel({}),.6],
 'badge':['The state of something.',mid(`<div style="display:flex;gap:var(--space-2)">${K.badge({})}${K.badge({v:'soon',label:'Soon'})}</div>`)],
 'progress':['How far along something is.',K.progress({})],
 'page-header':['The opening of a page.',K.pagehead({img:false,quiet:'',text:'Small groups and clear routes.',h:'p'}),.45],
 'feature':['One item, told with images.',K.feature({n:1}),.36],
 'banner':['One message and one action.',K.banner({text:''}),.55],
 'promo-card':['A short offer on the brand color.',K.promo({}),.55],
 'footer':['The end of every page.',K.footer({}),.6],
 'bar-list':['Categories, from most to least.',C.barlist(C.T.slice(0,3)),.85],
 'column-chart':['Ranges in order, such as age.',C.columns(),.6],
 'stacked-bar':['The parts of a whole, in order.',C.stacked(C.S),.8],
 'unit-chart':['A share, drawn as people.',C.units(7,10,'people walk every day')],
 'unit-matrix':['Two questions crossed, case by case.',C.matrix(),.48],
 'chart':['Title, sample, legend and data table.',C.X.bar(),.42],
 'chart-molecules':['Legend, bar row, column and stack row.',`<div style="display:grid;gap:var(--space-4)">${C.legend([['Adults','1'],['Students','2']])}${C.barlist(C.T.slice(0,1))}</div>`],
 'chart-atoms':['Swatch, bar, segment, unit, value and label.',`<div style="display:grid;gap:var(--space-4)">${C.bar(63)}${C.grid(7,10)}</div>`],
});
const slug=h=>h.replace('.html','');
// items: [[name, file]]; extra(file) adds a mark after the name
export const gallery=(items,extra=()=>'')=>{const P=previews();return `<ul class="gal" role="list" data-gallery>${items.map(([n,h])=>{const [d,p,z]=P[slug(h)];
  return `<li><article class="cm-card"><div class="gal-p" inert aria-hidden="true"${z?` style="--z:${z}"`:''}>${p.startsWith('<div class="mid"')?p:`<div>${p}</div>`}</div><div class="gal-t"><h4><a href="${h}">${n}</a>${extra(h)}</h4><p>${d}</p></div></article></li>`}).join('')}</ul>`};
