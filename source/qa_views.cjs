const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
for(const h of process.argv.slice(2)){await p.goto('file://'+__dirname+'/dist/index.html#'+h);await p.waitForTimeout(1200);await p.screenshot({path:__dirname+'/qa/shots/view-'+h+'.png'});console.log(h,'ok');}
console.log('errors:',errs.join(' | ')||'none');await b.close();})();
