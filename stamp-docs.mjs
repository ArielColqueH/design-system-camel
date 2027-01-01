// Prepares docs/ for fast loading. Runs after every build (npm run build).
// 1. Adds ?v=… to every local script, stylesheet and data file, so browsers can keep them for a year (firebase.json)
//    and still never mix a fresh page with an old file. The version changes only when one of those files changes.
// 2. Lists each page's scripts in its <head> (modulepreload), so they download together instead of one after another.
import {readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
const dir='docs',STATE='design/docs-version.json';
const ls=(d,re)=>readdirSync(d).filter(f=>re.test(f)).sort().map(f=>join(d,f));
const scripts=ls(dir,/\.js$/),files=['404.html',...ls(dir,/\.html$/),...scripts,...ls(join(dir,'demos'),/\.html$/)];
const strip=s=>s.replace(/\?v=[a-z0-9]+/g,'');

const hash=createHash('sha256');
for(const f of [...scripts,...ls(dir,/\.css$/),...ls('dist',/\.(css|js|json)$/),...ls('icons',/^sprite/)])hash.update(f).update(strip(readFileSync(f,'utf8')));
const now=hash.digest('hex').slice(0,16);
let state=existsSync(STATE)?JSON.parse(readFileSync(STATE,'utf8')):{};
// a new time-based version instead of the hash itself: going back to older files must not reuse an old address
if(state.hash!==now){state={hash:now,v:Date.now().toString(36)};writeFileSync(STATE,JSON.stringify(state)+'\n')}
const v=state.v;

// every script a page needs, following imports
const importsOf=s=>[...strip(s).matchAll(/from\s*['"](\.{1,2}\/[^'"]+\.js)['"]/g)].map(m=>m[1]);
function graph(s,seen=new Set()){for(const p of importsOf(s)){if(seen.has(p))continue;seen.add(p);graph(readFileSync(join(dir,p),'utf8'),seen)}return seen}

let n=0;
for(const f of files){
  const s=readFileSync(f,'utf8');
  let out=s
    .replace(/(from\s*['"])(\.{1,2}\/[^'"?]+\.js)(\?v=[a-z0-9]+)?(['"])/g,(m,a,p,_,b)=>`${a}${p}?v=${v}${b}`)
    .replace(/((?:href|src)=")((?:\.\.\/\.\.\/dist\/|\.\.\/dist\/|\.\.\/)?[a-z0-9._/-]+\.(?:css|js))(\?v=[a-z0-9]+)?(")/gi,(m,a,p,_,b)=>/^https?:/.test(p)?m:`${a}${p}?v=${v}${b}`)
    .replace(/(fetch\(['"`])(\.\.\/(?:dist|icons)\/[a-z0-9._-]+\.(?:json|css|svg))(\?v=[a-z0-9]+)?(['"`])/g,(m,a,p,_,b)=>`${a}${p}?v=${v}${b}`);
  if(f.endsWith('.html')&&!f.includes('demos')&&!f.endsWith('refresh.html')){
    out=out.replace(/<!--preload-->[\s\S]*?<!--\/preload-->\n?/,'');
    const mods=[...graph(out)];
    const data=/component\.js/.test(out)||/\bflat\b/.test(out)?`<link rel="preload" as="fetch" crossorigin href="../dist/tokens.flat.json?v=${v}">`:'';
    out=out.replace('</head>',`<!--preload-->${mods.map(p=>`<link rel="modulepreload" href="${p}?v=${v}">`).join('')}${data}<!--/preload-->\n</head>`);
  }
  if(out!==s){writeFileSync(f,out);n++}
}
console.log(`docs version ${v}: ${n} files updated`);
