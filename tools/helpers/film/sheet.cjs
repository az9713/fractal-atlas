// node sheet.cjs dir outprefix cols rowsPerSheet cellW [ids]
const {chromium}=require(process.env.PW),fs=require('fs');const [,,dir,out,cols,rows,cw,only]=process.argv;
(async()=>{const m={};for(const f of fs.readdirSync(dir)){const x=/^(.*)-(\d+)\.jpg$/.exec(f);if(x)(m[x[1]]=m[x[1]]||[]).push([+x[2],f]);}
let ids=Object.keys(m).sort();if(only)ids=only.split(',');const b=await chromium.launch({channel:'chrome'});const p=await b.newPage({viewport:{width:cols*cw,height:200}});
for(let i=0,n=0;i<ids.length;i+=+rows,n++){let h='<style>body{margin:0;background:#000;color:#fff;font:bold 13px Arial}.r{display:flex;flex-wrap:wrap;border-top:3px solid #f0f}.c{position:relative;width:'+cw+'px}img{width:100%;display:block}b{position:absolute;left:0;top:0;background:#000;padding:1px 4px}</style>';
for(const id of ids.slice(i,i+ +rows)){h+='<div class=r>';for(const [k,f] of m[id].sort((a,b)=>a[0]-b[0]))h+=`<div class=c><img src="file://${dir}/${f}"><b>${id} ${k}</b></div>`;h+='</div>';}
fs.writeFileSync(out+'.html',h);await p.goto('file://'+out+'.html');await p.screenshot({path:`${out}-${n}.jpg`,type:'jpeg',quality:75,fullPage:true});}
await b.close()})();
