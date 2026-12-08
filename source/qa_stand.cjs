const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); let bad = 0;
 for (const f of fs.readdirSync(__dirname + '/dist/topics')) { const errs = []; p.removeAllListeners('pageerror'); p.on('pageerror', e => errs.push(e.message)); await p.goto('file://' + __dirname + '/dist/topics/' + f); await p.waitForTimeout(300); const ok = await p.evaluate(() => !!document.querySelector('canvas')); if (errs.length || !ok) { bad++; console.log(f, errs[0], ok); } }
 console.log('bad', bad); await b.close(); })();
