const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 860 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
 for (const h of ['', '#d3', '#index', '#ladder', '#plan', '#topics', '#journey']) { await p.goto('file://' + __dirname + '/dist/index.html' + h); await p.waitForTimeout(1500); await p.screenshot({ path: `qa/page${h.replace('#', '-') || '-home'}.png` }); }
 console.log('errors', errs); await b.close(); })();
