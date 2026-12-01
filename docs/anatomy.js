// Anatomy: numbered parts and redline measurements, both computed from the real rendered component.
// Nothing is positioned by hand: pins and measures follow the element, so they can't drift.
//
// data = { html, callouts:[[name, description],...], map:[part,...], mx:[measure,...], w:'wide' }
// part    = { s: selector, a: anchor, side: 't'|'b'|'l'|'r', text: true, underline: true, dx, dy, m: 'h'|'w'|'hw' }
//           `callouts[i]` and `map[i]` describe the same part.
// measure = { between: [selA, selB] }   a selector starting with "~" means "the text inside it"

const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const r1=n=>Math.round(n*2)/2;
const fmt=n=>{const v=r1(n);return Number.isInteger(v)?String(v):v.toFixed(1)};

export function anatomyMarkup(a){
  const cfg={map:a.map,mx:a.mx||[],names:a.callouts.map(c=>c[0])},z=a.zoom||1;
  return `<div class="anat-x" data-zoom="${z}" data-cfg="${esc(JSON.stringify(cfg))}">
<div class="anat-bar"><div class="seg2" role="group" aria-label="What to show"><button type="button" data-m="parts" aria-pressed="true">Parts</button><button type="button" data-m="measure" aria-pressed="false">Measurements</button></div><p class="anat-hint" aria-live="polite"></p></div>
<div class="anat"><div class="wrap"><div class="anat-c${a.w==='wide'?' wide':''}${a.center?' center':''}"${z!==1?` style="zoom:${z}"`:''}>${a.html}</div><div class="anat-ov"></div></div></div>
<div class="callouts">${a.callouts.map(([n,d],i)=>`<div class="co" data-i="${i}" tabindex="0"><b>${i+1}</b><span><strong>${n}</strong> · ${d}</span></div>`).join('')}</div>
<div class="anat-t" hidden></div>
</div>`;
}

export function wireAnatomy(root,f){root.querySelectorAll('.anat-x').forEach(x=>init(x,f))}

function init(x,f){
  const cfg=JSON.parse(x.dataset.cfg),wrap=x.querySelector('.wrap'),comp=x.querySelector('.anat-c'),ov=x.querySelector('.anat-ov'),tbl=x.querySelector('.anat-t'),hint=x.querySelector('.anat-hint');
  let mode='parts';const Z=+x.dataset.zoom||1,u=v=>v/Z;
  const sp=Object.entries(f.spacing||{}).map(([k,v])=>[k,parseFloat(v)]);
  const tok=(px,kind)=>{px=r1(px);
    if(kind==='h'&&px===44)return'control-min-height';
    if(kind==='icon'&&{16:'sm',20:'md',24:'lg'}[px])return'icon-size-'+{16:'sm',20:'md',24:'lg'}[px];
    const s=sp.find(([,v])=>v===px);return s?s[0]:''};
  const box=r=>({x:r.left-W.left,y:r.top-W.top,w:r.width,h:r.height});
  let W;
  const rel=el=>box(el.getBoundingClientRect());
  const textRect=el=>{const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeValue.trim()?1:2});const n=tw.nextNode();if(!n)return rel(el);const g=document.createRange();g.selectNodeContents(n);return box(g.getBoundingClientRect())};
  const find=s=>{const t=s[0]==='~',el=comp.querySelector(t?s.slice(1):s);return el?(t?textRect(el):rel(el)):null};
  const partRect=p=>{
    if(p.between){let a=find(p.between[0]),b=find(p.between[1]);if(!a||!b)return null;if(b.x+b.w<=a.x+.5||b.y+b.h<=a.y+.5)[a,b]=[b,a];
      if(b.x-(a.x+a.w)>=1)return{x:a.x+a.w,y:Math.max(a.y,b.y),w:b.x-(a.x+a.w),h:Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)};
      return{x:Math.max(a.x,b.x),y:a.y+a.h,w:Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),h:b.y-(a.y+a.h)}}
    const el=comp.querySelector(p.s);if(!el)return null;
    if(p.pad){const r=rel(el),c=getComputedStyle(el),L=parseFloat(c.paddingLeft),Rr=parseFloat(c.paddingRight),T=parseFloat(c.paddingTop),B=parseFloat(c.paddingBottom);
      return{l:{x:r.x,y:r.y,w:L*Z,h:r.h},r:{x:r.x+r.w-Rr*Z,y:r.y,w:Rr*Z,h:r.h},t:{x:r.x,y:r.y,w:r.w,h:T*Z},b:{x:r.x,y:r.y+r.h-B*Z,w:r.w,h:B*Z}}[p.pad]}
    let r=p.text?textRect(el):rel(el);if(p.underline)r={x:r.x,y:r.y+r.h-2,w:r.w,h:2};return r};
  const anchor=(r,a,dx=0,dy=0)=>{const c={c:[.5,.5],t:[.5,0],b:[.5,1],l:[0,.5],r:[1,.5],tl:[0,0],tr:[1,0],bl:[0,1],br:[1,1]}[a||'c'];return{x:r.x+r.w*c[0]+dx,y:r.y+r.h*c[1]+dy}};
  const isIcon=s=>/icon|dot|chevron|arrow|__box|__thumb|svg/.test(s||'');

  function draw(){
    W=wrap.getBoundingClientRect();
    if(!W.width){return}
    const rootEl=comp.children.length===1?comp.firstElementChild:comp,R=rel(rootEl);
    let svg='',html='',rows=[];
    const chip=(cx,cy,t,cls='')=>`<span class="alab ${cls}" style="left:${cx}px;top:${cy}px">${t}</span>`;
    if(mode==='parts'){
      hint.textContent='Each number points to one part. Hover a number or a line below to highlight it.';
      const pins=cfg.map.map((p,i)=>{const r=partRect(p);if(!r)return null;const out=(i>0&&!p.between&&!p.pad)?5:0;const dx=(p.dx||0)+(p.a==='l'?-out:p.a==='r'?out:0);const A=anchor(r,p.a,dx,p.dy);return{i,A,r,side:p.side||'t'}}).filter(Boolean);
      const G=36,MIN=34;
      for(const side of['t','b','l','r']){
        const g=pins.filter(p=>p.side===side),h=side==='t'||side==='b',k=h?'x':'y';
        g.sort((a,b)=>a.A[k]-b.A[k]);const pos=g.map(p=>p.A[k]);
        for(let j=1;j<pos.length;j++)if(pos[j]-pos[j-1]<MIN)pos[j]=pos[j-1]+MIN;
        const over=g.length?(pos[pos.length-1]-g[g.length-1].A[k]):0;if(over>0)for(let j=0;j<pos.length;j++)pos[j]-=over/2;
        g.forEach((p,j)=>{p.P=h?{x:pos[j],y:side==='t'?R.y-G:R.y+R.h+G}:{x:side==='l'?R.x-G:R.x+R.w+G,y:pos[j]}});
      }
      pins.forEach(p=>{
        svg+=`<g class="al" data-i="${p.i}"><line x1="${p.P.x}" y1="${p.P.y}" x2="${p.A.x}" y2="${p.A.y}"/><circle cx="${p.A.x}" cy="${p.A.y}" r="3.5"/></g>`;
        html+=`<button type="button" class="apin" data-i="${p.i}" style="left:${p.P.x}px;top:${p.P.y}px" aria-label="Part ${p.i+1}: ${cfg.names[p.i]}">${p.i+1}</button>`;
        html+=`<span class="abox" data-i="${p.i}" style="left:${p.r.x}px;top:${p.r.y}px;width:${p.r.w}px;height:${p.r.h}px"></span>`;
      });
      tbl.hidden=true;tbl.innerHTML='';
    }else{
      hint.textContent='Measured from the real component. Blue lines are sizes, green is padding, yellow is the gap between parts.';
      const cs=getComputedStyle(rootEl);
      // sizes of the whole component
      const dV=(x,y1,y2,v,t)=>{svg+=`<g class="dm"><line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/><line x1="${x-5}" y1="${y1}" x2="${x+5}" y2="${y1}"/><line x1="${x-5}" y1="${y2}" x2="${x+5}" y2="${y2}"/></g>`;html+=chip(x,(y1+y2)/2,fmt(v),'dim')};
      const dH=(y,x1,x2,v,t)=>{svg+=`<g class="dm"><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/><line x1="${x1}" y1="${y-5}" x2="${x1}" y2="${y+5}"/><line x1="${x2}" y1="${y-5}" x2="${x2}" y2="${y+5}"/></g>`;html+=chip((x1+x2)/2,y,fmt(v),'dim')};
      dV(R.x-26,R.y,R.y+R.h,u(R.h));rows.push(['Height',u(R.h),tok(u(R.h),'h')]);
      dH(R.y+R.h+26,R.x,R.x+R.w,u(R.w));rows.push(['Width',u(R.w),tok(u(R.w),'w')]);
      // padding of the container
      const pad={t:parseFloat(cs.paddingTop),r:parseFloat(cs.paddingRight),b:parseFloat(cs.paddingBottom),l:parseFloat(cs.paddingLeft)};
      const strip=(x,y,w,h,v,key)=>{if(v<=0)return;svg+=`<rect class="pd" x="${x}" y="${y}" width="${w}" height="${h}"/>`;if(Math.min(w,h)>=9||v>=9)html+=chip(x+w/2,y+h/2,fmt(v),'pad');rows.push(['Padding '+{t:'top',r:'right',b:'bottom',l:'left'}[key],v,tok(v)])};
      strip(R.x,R.y,R.w,pad.t*Z,pad.t,'t');strip(R.x,R.y+R.h-pad.b*Z,R.w,pad.b*Z,pad.b,'b');strip(R.x,R.y+pad.t*Z,pad.l*Z,R.h-(pad.t+pad.b)*Z,pad.l,'l');strip(R.x+R.w-pad.r*Z,R.y+pad.t*Z,pad.r*Z,R.h-(pad.t+pad.b)*Z,pad.r,'r');
      // sizes of parts
      let nr=0,nt=0;
      cfg.map.forEach((p,i)=>{if(!p.m)return;const r=partRect(p);if(!r)return;const kind=isIcon(p.s)?'icon':'';
        if(p.m.includes('h')){const gx=R.x+R.w+26+nr*34;nr++;svg+=`<line class="gd" x1="${r.x+r.w}" y1="${r.y}" x2="${gx}" y2="${r.y}"/><line class="gd" x1="${r.x+r.w}" y1="${r.y+r.h}" x2="${gx}" y2="${r.y+r.h}"/>`;dV(gx,r.y,r.y+r.h,u(r.h));rows.push(['Height · '+cfg.names[i],u(r.h),tok(u(r.h),kind||'h')])}
        if(p.m.includes('w')){const gy=R.y-26-nt*34;nt++;svg+=`<line class="gd" x1="${r.x}" y1="${r.y}" x2="${r.x}" y2="${gy}"/><line class="gd" x1="${r.x+r.w}" y1="${r.y}" x2="${r.x+r.w}" y2="${gy}"/>`;dH(gy,r.x,r.x+r.w,u(r.w));rows.push(['Width · '+cfg.names[i],u(r.w),tok(u(r.w),kind)])}
      });
      // gaps between parts (parts that are a gap themselves count too)
      cfg.map.forEach(p=>{if(p.between)cfg.mx.push({between:p.between})});
      const nm=s=>s[0]==='~'?'text':({'':''}[s]||s.replace(/^.*\.cm-/,'').replace(/__/g,' ').replace(/[^a-z ]/gi,' ').trim());
      cfg.mx.forEach(m=>{if(!m.between)return;let a=find(m.between[0]),b=find(m.between[1]);if(!a||!b)return;
        if(b.x+b.w<=a.x+.5||b.y+b.h<=a.y+.5){[a,b]=[b,a]}
        const gx=b.x-(a.x+a.w),oy=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y),gy=b.y-(a.y+a.h),ox=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x);
        let v=0;
        if(gx>=1&&oy>0){v=u(gx);svg+=`<rect class="gp" x="${a.x+a.w}" y="${Math.max(a.y,b.y)}" width="${gx}" height="${oy}"/>`;html+=chip(a.x+a.w+gx/2,Math.max(a.y,b.y)+oy/2,fmt(u(gx)),'gap')}
        else if(gy>=1&&ox>0){v=u(gy);svg+=`<rect class="gp" x="${Math.max(a.x,b.x)}" y="${a.y+a.h}" width="${ox}" height="${gy}"/>`;html+=chip(Math.max(a.x,b.x)+ox/2,a.y+a.h+gy/2,fmt(u(gy)),'gap')}
        if(v)rows.push(['Gap · '+nm(m.between[0])+' to '+nm(m.between[1]),v,tok(v)]);
      });
      tbl.hidden=false;
      tbl.innerHTML=`<table><tr><th>Measure</th><th>Value</th><th>Token</th></tr>${rows.map(([n,v,t])=>`<tr><td>${n}</td><td>${fmt(v)}px</td><td>${t?`<code>${t}</code>`:'<span class="muted">none</span>'}</td></tr>`).join('')}</table>`;
    }
    ov.innerHTML=`<svg class="asvg" width="${W.width}" height="${W.height}" aria-hidden="true">${svg}</svg>${html}`;
  }
  const hl=(i,on)=>{x.querySelectorAll(`[data-i="${i}"]`).forEach(e=>e.classList.toggle('on',on))};
  x.addEventListener('mouseover',e=>{const t=e.target.closest('[data-i]');if(t&&x.contains(t))hl(t.dataset.i,true)});
  x.addEventListener('mouseout',e=>{const t=e.target.closest('[data-i]');if(t)hl(t.dataset.i,false)});
  x.addEventListener('focusin',e=>{const t=e.target.closest('[data-i]');if(t)hl(t.dataset.i,true)});
  x.addEventListener('focusout',e=>{const t=e.target.closest('[data-i]');if(t)hl(t.dataset.i,false)});
  x.querySelector('.seg2').onclick=e=>{const b=e.target.closest('button');if(!b)return;mode=b.dataset.m;x.querySelectorAll('.seg2 button').forEach(k=>k.setAttribute('aria-pressed',k===b));x.classList.toggle('is-measure',mode==='measure');draw()};
  new ResizeObserver(draw).observe(wrap);
  new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  document.fonts?.ready.then(draw);
  draw();
}
