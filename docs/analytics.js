// Analytics for the documentation site only. It is not part of the npm package.
// Same tools, keys and naming rules as arielcolqueh.com, so one visitor can be followed from the portfolio to these docs.
// Every event carries site = "design_system" to tell the two apart. The list of events is in design/analytics.md.
// It never sends what people type (searches, filters, playground text), and there is no autocapture or session recording.
const HOSTS=['ds.arielcolqueh.com','workbench-ds.web.app','workbench-ds.firebaseapp.com'];
const ENABLED=HOSTS.includes(location.hostname)||/[?&]analytics=on/.test(location.search);
const GA='G-B41D62QSVN',MIXPANEL='39e103cc4b6e1226a58d7b4417d7de4d',POSTHOG='phc_qy68cRShJA34W3adhApZQChyx28mGvqwbY4kngPPUjEz';
let base={};
const props=x=>({site:'design_system',...base,theme:document.documentElement.dataset.theme==='dark'?'dark':'light',...x});

// beacon: the page is about to close, so the request must survive it
export function track(name,extra={},beacon=false){
  if(!ENABLED)return;
  const all=props(extra);
  try{window.mixpanel?.track(name,all,beacon?{transport:'sendBeacon',send_immediately:true}:undefined)}catch{}
  try{window.gtag?.('event',name,beacon?{transport_type:'beacon',...all}:all)}catch{}
  try{window.posthog?.capture(name,all,beacon?{transport:'sendBeacon'}:undefined)}catch{}
}

const slug=path=>path.split('/').pop().replace(/\.html$/,'')||'index';
const TYPE={start:'guide',foundations:'foundation',components:'component',charts:'chart',patterns:'pattern'};
let started=false;
export function startAnalytics({page,section,view,known}){
  if(started||!ENABLED)return;started=true;
  base={page_type:known?TYPE[section]||'guide':'not_found',page_name:slug(page),page_view:view,page_path:location.pathname};
  load();
  track('page_viewed');
  clicks();
  leave();
}

function load(){
  // Vendor files load once the page is ready; calls made before that wait in each queue.
  const later=fn=>{const run=()=>(window.requestIdleCallback||(f=>setTimeout(f,1)))(fn,{timeout:2000});document.readyState==='complete'?run():addEventListener('load',run,{once:true})};
  const script=src=>{const s=document.createElement('script');s.async=true;s.src=src;document.head.append(s)};
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){window.dataLayer.push(arguments)};
  gtag('js',new Date());
  gtag('set',{site:'design_system'});
  gtag('config',GA);
  later(()=>script('https://www.googletagmanager.com/gtag/js?id='+GA));

  const mp=window.mixpanel=window.mixpanel||[];
  if(!mp.__SV){
    mp._i=[];
    mp.init=(token,config,name)=>{const t=name?(mp[name]=mp[name]||[]):mp;t.people=t.people||[];t.toString=()=>'mixpanel (stub)';t.people.toString=()=>'mixpanel.people (stub)';
      'disable time_event track track_pageview register register_once identify reset opt_in_tracking opt_out_tracking set_config'.split(' ').forEach(m=>{t[m]=(...a)=>{t.push([m,...a])}});
      // The library finds the default instance by the name "mixpanel"; without it nothing is sent.
      mp._i.push([token,config,name||'mixpanel'])};
    mp.__SV=1.2;
    later(()=>script('https://cdn.mxpnl.com/libs/mixpanel-2-latest.min.js'));
  }
  mixpanel.init(MIXPANEL,{autocapture:false,track_pageview:false,record_sessions_percent:0,record_heatmap_data:false});

  // PostHog official snippet
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  posthog.init(POSTHOG,{api_host:'https://us.i.posthog.com',defaults:'2025-05-24',person_profiles:'identified_only',autocapture:false,capture_pageview:true,capture_pageleave:true,disable_session_recording:true});
  posthog.register_for_session?.({site:'design_system'});
}

// Where on the page a click happened
const PLACE=[['.top','header'],['.side','sidebar'],['.sdlg','search'],['.pager','pager'],['.ptabs','page_tabs'],['.bc','breadcrumb'],['.related','related'],['[data-gallery]','gallery'],['main','content']];
const placeOf=e=>(PLACE.find(([s])=>e.closest(s))||[,'page'])[1];
function clicks(){
  document.addEventListener('click',ev=>{
    const t=ev.target instanceof Element?ev.target:null;if(!t)return;
    const location_=placeOf(t);
    const copy=t.closest('.copy,.cpy,.tkc-copy,[data-copy]');
    if(copy){track('code_copied',{location:location_,copied:copy.matches('.copy')?'code':copy.matches('.cpy')?'class_name':copy.matches('.tkc-copy')?'token':'other'});return}
    const a=t.closest('a[href]');if(!a)return;
    const href=a.getAttribute('href');
    if(href.startsWith('#')||a.closest('[class^="cm-"] [href^="#"]'))return; // demo links go nowhere
    if(a.hasAttribute('download')){track('design_md_downloaded',{location:location_});return}
    const u=new URL(a.href,window.location.href),out=u.origin!==window.location.origin;
    track(location_==='search'?'search_result_opened':'nav_link_clicked',{location:location_,label:out?u.hostname.replace(/^www\./,''):slug(u.pathname),destination:out?u.origin+u.pathname:u.pathname+u.search,is_external:out},!out);
  });
  // one event per page when someone tries the playground
  const pg=ev=>{if(ev.target instanceof Element&&ev.target.closest('.pg-ctl,.pg-box,.ctl')){document.removeEventListener('input',pg);track('playground_used',{location:'content'})}};
  document.addEventListener('input',pg);
}

// Visible time and depth, once, when the page closes
function leave(){
  let since=document.visibilityState==='visible'?Date.now():null,ms=0,deep=0,sent=false;
  const pct=()=>{const room=document.documentElement.scrollHeight-innerHeight;return room>0?Math.min(100,Math.round(scrollY/room*100)):100};
  addEventListener('scroll',()=>{deep=Math.max(deep,pct())},{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){since=Date.now();return}if(since)ms+=Date.now()-since;since=null});
  addEventListener('pagehide',()=>{if(sent)return;sent=true;if(since)ms+=Date.now()-since;track('page_left',{time_on_page_seconds:Math.round(ms/1000),max_scroll_percent:Math.max(deep,pct())},true)});
}
