const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 900 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
 const [id, idx] = process.argv.slice(2);
 await p.goto('file://' + __dirname + '/dist/index.html#t' + id.replace('.', '-')); await p.waitForTimeout(800);
 const opts = await p.$$eval('select option', os => os.map(o => o.value + ' | ' + o.textContent));
 console.log(opts);
 await p.selectOption('select', { index: +idx }); await p.waitForTimeout(4000);
 const cap = await p.evaluate(() => document.querySelector('.cap, .caption, figcaption')?.textContent);
 console.log(cap, errs); await b.close(); })();
