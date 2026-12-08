// README screenshots: page views and live plate canvases at a fixed seed.
const { chromium } = require('playwright');
const out = process.argv[2] || 'shots';
const plates = (process.argv[3] || '').split(',').filter(Boolean);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: 2, colorScheme: 'dark' });
  await p.addInitScript(() => { window.ATLAS_FIXSEED = 7; });
  const base = 'file://' + __dirname + '/dist/index.html';
  const view = async (hash, name, wait = 1500) => { await p.goto(base + hash); await p.waitForTimeout(wait); await p.screenshot({ path: `${out}/${name}.jpg`, type: 'jpeg', quality: 82 }); };
  await view('', 'home'); await view('#everyday', 'everyday'); await view('#d18', 'room-health'); await view('#ladder', 'ladder');
  for (const spec of plates) {
    const [id, ms] = spec.split(':');
    await p.goto(base + '#t' + id.replace('.', '-')); await p.waitForTimeout(+ms || 6000);
    const el = await p.$('.stage');
    await el.screenshot({ path: `${out}/plate-${id.replace('.', '-')}.jpg`, type: 'jpeg', quality: 85 });
    console.log('shot', id);
  }
  await view('#t11-1', 'plate-page-cauliflower', 4000);
  await b.close();
})();
