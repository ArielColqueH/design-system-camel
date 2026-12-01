// Builds the full Tabler outline set for the docs gallery.
// Usage: node build-icons.mjs <path to the unpacked @tabler/icons package>
// (npm pack @tabler/icons, then extract it; nothing is installed or executed.)
import {readFileSync,writeFileSync,readdirSync,mkdirSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const src=process.argv[2];
if(!src||!existsSync(join(src,'icons/outline'))){console.error('Pass the path of the unpacked @tabler/icons package (the folder that contains icons/outline).');process.exit(1)}
const meta=JSON.parse(readFileSync(join(src,'icons.json'),'utf8'));
const version=JSON.parse(readFileSync(join(src,'package.json'),'utf8')).version;
const files=readdirSync(join(src,'icons/outline')).filter(f=>f.endsWith('.svg')).sort();
const out='icons/tabler';mkdirSync(out,{recursive:true});
let sprite='<svg xmlns="http://www.w3.org/2000/svg">\n',index=[];
for(const f of files){
  const name=f.slice(0,-4),raw=readFileSync(join(src,'icons/outline',f),'utf8');
  const inner=raw.replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'').replace(/<path stroke="none"[^>]*\/>/,'').replace(/\s*\n\s*/g,'').trim();
  sprite+=`<symbol id="${name}" viewBox="0 0 24 24">${inner}</symbol>\n`;
  const m=meta[name]||{};index.push([name,m.category||'',(m.tags||[]).join(' ')]);
}
sprite+='</svg>\n';
writeFileSync(join(out,'sprite.svg'),sprite);
writeFileSync(join(out,'index.json'),JSON.stringify({version,count:index.length,icons:index}));
console.log(`tabler ${version}: ${index.length} icons, sprite ${(sprite.length/1e6).toFixed(1)} MB`);
