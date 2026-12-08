// node qa_motion.cjs <from> <to> : per plate, longest static stretch over 22 s, then Pause holds still and Play resumes motion
const { chromium } = require('playwright');
(async()=>{const args=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
const ids=[];for(let d=1;d<=10;d++)for(let t=1;t<=10;t++)ids.push(d+'.'+t);
const H=()=>p.evaluate(()=>{const c=document.querySelector('.stage canvas');let d;try{d=c.getContext('2d')?.getImageData(0,0,c.width,c.height).data}catch(e){}if(!d){const g=c.getContext('webgl');const px=new Uint8Array(c.width*c.height*4);g.readPixels(0,0,c.width,c.height,g.RGBA,g.UNSIGNED_BYTE,px);d=px;}let s=0;for(let i=0;i<d.length;i+=53)s=(s*31+d[i])>>>0;return s;});
for(const id of (args[0].includes('.')?args:ids.slice(+args[0],+args[1]))){const errs=[];p.removeAllListeners('pageerror');p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+__dirname+'/dist/index.html#t'+id.replace('.','-'));await p.waitForSelector('.sp [data-a=play]');await p.waitForTimeout(500);
 let prev=await H(),still=0,maxStill=0;for(let i=0;i<22;i++){await p.waitForTimeout(1000);const h=await H();if(h===prev){still++;maxStill=Math.max(maxStill,still);}else still=0;prev=h;}
 // pause test (ensure running first)
 let lbl=await p.textContent('.sp [data-a=play]');if(lbl!=='Pause'){await p.click('.sp [data-a=play]');await p.waitForTimeout(300);}
 await p.click('.sp [data-a=play]');const l2=await p.textContent('.sp [data-a=play]');const h1=await H();await p.waitForTimeout(1500);const pausedStill=h1===await H();
 await p.click('.sp [data-a=play]');const l3=await p.textContent('.sp [data-a=play]');let moved=false;const h2=await H();for(let i=0;i<10&&!moved;i++){await p.waitForTimeout(500);moved=h2!==await H();}
 console.log([id,'maxStill='+maxStill,'pause:'+l2+(pausedStill?' still':' MOVING'),'play:'+l3+(moved?' moves':' STATIC'),errs.length?'ERR '+errs[0]:''].join(' '));
}
await b.close();})();
