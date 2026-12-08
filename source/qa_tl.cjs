const { chromium } = require('playwright');
(async()=>{const id=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
await p.goto('file://'+__dirname+'/dist/index.html#t'+id.replace('.','-'));const t0=Date.now();
const H=()=>p.evaluate(()=>{const c=document.querySelector('.stage canvas');const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let s=0;for(let i=0;i<d.length;i+=53)s=(s*31+d[i])>>>0;return s;});
let prev=0;for(let i=0;i<40;i++){await p.waitForTimeout(500);const h=await H();const l=await p.textContent('.sp');if(h!==prev)console.log(((Date.now()-t0)/1000).toFixed(1),'change',l);prev=h;}
await b.close();})();
