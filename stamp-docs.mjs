// Adds a version to every local script, module import and stylesheet in docs/, so browsers
// never mix a fresh page with an old cached file. Runs after every build (npm run build).
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
const v=Date.now().toString(36);
const dir='docs';
const files=['404.html',...readdirSync(dir).filter(f=>/\.(html|js)$/.test(f)).map(f=>join(dir,f)),...readdirSync(join(dir,'demos')).filter(f=>f.endsWith('.html')).map(f=>join(dir,'demos',f))];
let n=0;
for(const f of files){
  const s=readFileSync(f,'utf8');
  const out=s
    // ES module imports: from './x.js' or from "./x.js"
    .replace(/(from\s*['"])(\.{1,2}\/[^'"?]+\.js)(\?v=[a-z0-9]+)?(['"])/g,(m,a,p,_,b)=>`${a}${p}?v=${v}${b}`)
    // stylesheets and scripts in HTML
    .replace(/((?:href|src)=")((?:\.\.\/dist\/|\.\.\/)?[a-z0-9._/-]+\.(?:css|js))(\?v=[a-z0-9]+)?(")/gi,(m,a,p,_,b)=>/^https?:/.test(p)?m:`${a}${p}?v=${v}${b}`)
    // token data fetched at runtime
    .replace(/(fetch\(['"`]\.\.\/dist\/tokens\.flat\.json)(\?v=[a-z0-9]+)?(['"`])/g,(m,a,_,b)=>`${a}?v=${v}${b}`);
  if(out!==s){writeFileSync(f,out);n++}
}
console.log(`stamped ${n} files with v=${v}`);
