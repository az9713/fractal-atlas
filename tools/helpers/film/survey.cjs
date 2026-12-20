const __ROOT=require('path').resolve(__dirname,'../../..'), __SCR=process.env.S||require('path').join(require('os').tmpdir(),'atlas');
const { chromium } = require(process.env.PW);
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
  const root = 'file://'+__ROOT+'/worlds/index.html', page = async () => (await b.newContext({ viewport: { width: 480, height: 320 } })).newPage();
  const p0 = await page(); await p0.goto(root); await p0.waitForFunction(() => typeof FILMS !== 'undefined'); const ids = await p0.evaluate(() => Object.keys(FILMS)); await p0.close(); const out = {}, todo = [...ids];
  await Promise.all([1, 2, 3, 4].map(async () => { const p = await page(); for (let id; (id = todo.shift());) { try {
    await p.goto('about:blank'); await p.goto(root + '#' + id); await p.waitForFunction(id => window.engine && engine.world && engine.world.id === id && document.getElementById('wait').hidden, id, { timeout: 60000 });
    out[id] = await p.evaluate(() => { const w = engine.world, K = engine.K, r = x => Math.round(x * 10) / 10, a = v => v && v.map(r); return { kind: w.glsl ? 'march' : w.make ? 'kit' : w.build ? 'build' : '?', de: !!w.de, h: !!w.height, g: w.ground ? { y: w.ground.y, foot: w.ground.foot, cloud: w.ground.cloud } : 0, fo: !!w.flyOnly, fly: engine.flying, u: r(w.unit), lo: a(w.lo), hi: a(w.hi), core: K && K.core ? K.core.map(a) : 0, range: r(w.range), me: a(engine.me.toArray()), d: r(engine.dist()), path: !!w.path, view: w.view, shrink: w.shrink }; });
  } catch (e) { out[id] = 'ERR ' + e.message.slice(0, 100); } } }));
  console.log(ids.length); for (const id of ids) console.log(id, typeof out[id] === 'string' ? out[id] : JSON.stringify(out[id]).replace(/"/g, '')); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
