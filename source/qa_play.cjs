// node qa_play.cjs <id> : test Pause/Play/Step/Restart by sampling S.n via canvas hash + caption
const { chromium } = require('playwright');
(async()=>{const id=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/dist/index.html#t'+id.replace('.','-'));
const h=async()=>p.evaluate(()=>{const c=document.querySelector('.stage canvas');const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let s=0;for(let i=0;i<d.length;i+=97)s=(s*31+d[i])>>>0;return s+' | '+document.querySelector('.cap').textContent.slice(0,90)});
const btn=a=>p.click('.sp [data-a='+a+']');const lbl=()=>p.textContent('.sp [data-a=play]');
for(const t of [300,1500,4000]){await p.waitForTimeout(t);console.log('t+'+t,await h());}
await btn('play');console.log('clicked, label=',await lbl());const a=await h();await p.waitForTimeout(1500);const b2=await h();console.log('paused changed?',a!==b2);
await btn('play');console.log('clicked, label=',await lbl());await p.waitForTimeout(1500);console.log('resumed changed?',b2!==await h());
await btn('step');const c1=await h();await btn('step');console.log('step changed?',c1!==await h(),'label=',await lbl());
await btn('reset');await p.waitForTimeout(500);console.log('after restart',await h());
await p.waitForTimeout(20000);console.log('t+~28s',await h());
console.log('errors:',errs.join('|')||'none');await b.close();})();
