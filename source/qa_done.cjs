// node qa_done.cjs [ids...] : time at which each plate's sim finishes (Play label -> Replay), and whether canvas still changes after
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
let ids=process.argv.slice(2);if(!ids.length){ids=[];for(let d=1;d<=10;d++)for(let t=1;t<=10;t++)ids.push(d+'.'+t);}
const out=[];
for(const id of ids){await p.goto('file://'+__dirname+'/dist/index.html#t'+id.replace('.','-'));await p.waitForSelector('.sp [data-a=play]');
 const t0=Date.now();let fin=null;
 while(Date.now()-t0<15000){await p.waitForTimeout(250);const l=await p.textContent('.sp [data-a=play]');if(l==='Replay'){fin=(Date.now()-t0)/1000;break;}}
 out.push(id+' '+(fin===null?'running':'done@'+fin.toFixed(1)+'s'));console.log(out[out.length-1]);
 await p.goto('about:blank');}
await b.close();})();
