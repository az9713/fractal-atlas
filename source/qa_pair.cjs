// node qa_pair.cjs id:ctrlIndex ... -> qa/pairs/<id>_<i>_{a,b}.png (default vs moved control, fixed seed) + caption text
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
  await p.addInitScript(() => { window.ATLAS_FIXSEED = 7; }); const T = +process.env.T || 2500;
  for (const a of process.argv.slice(2)) {
    const [id, ci] = a.split(':');
    await p.goto('file://' + __dirname + '/dist/index.html#t' + id.replace('.', '-')); await p.waitForSelector('.sp [data-a=play]');
    const lab = (await p.$$('.ctrl label'))[+ci]; const sel = await lab.$('select'), inp = await lab.$('input[type=range]');
    await p.click('.sp [data-a=reset]'); await p.waitForTimeout(T); await p.locator('.stage').screenshot({ path: `qa/pairs/${id}_${ci}_a.png` }); const ca = await p.textContent('.cap');
    let nv;
    if (sel) { const o = await sel.inputValue(); const opts = await sel.$$eval('option', o => o.map(x => x.value)); nv = opts.find(v => v !== o); await sel.selectOption(nv); }
    else { const o = await inp.inputValue(); const [mn, mx] = await inp.evaluate(e => [+e.min, +e.max]); nv = Math.abs(+o - mx) > Math.abs(+o - mn) ? mx : mn; await inp.evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event('input')); e.dispatchEvent(new Event('change')); }, nv); }
    await p.click('.sp [data-a=reset]'); await p.waitForTimeout(T); await p.locator('.stage').screenshot({ path: `qa/pairs/${id}_${ci}_b.png` }); const cb = await p.textContent('.cap');
    console.log(a, (await lab.textContent()).trim().slice(0, 50), '->', nv, '\n  A:', ca.slice(0, 170), '\n  B:', cb.slice(0, 170));
  }
  await b.close();
})();
