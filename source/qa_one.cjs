// node qa_one.cjs <id> <ms> [mode-slider-value] : long-run screenshot + caption
const { chromium } = require('playwright');
(async()=>{const [id,ms]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/dist/index.html#t'+id.replace('.','-'));await p.waitForTimeout(+ms||8000);
await p.locator('.stage').screenshot({path:__dirname+'/qa/shots/'+id+'-long.png'});console.log(await p.textContent('.cap'), errs.join('|'));await b.close();})();
