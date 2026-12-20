const fs=require('fs'),vm=require('vm');const d='worlds/worlds/';
for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.js'))){const s=fs.readFileSync(d+f,'utf8');console.log('## '+f+' '+s.length);for(const m of s.matchAll(/^\s*id: '([^']+)'[^\n]*|^\s*(tour|view|shrink|flyOnly|start|range)\b[^\n]*/gm))console.log(m[0].trim().slice(0,1100));}
