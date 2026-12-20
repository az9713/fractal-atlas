// Finds the path of every world and writes worlds/walks.js. Run it after a world, or worlds/walk.js, changed: PW=<playwright> node source/make-walks.cjs [world ...]
const { chromium } = require(process.env.PW || 'playwright'), fs = require('fs'), path = require('path'), dir = path.join(__dirname, '../worlds'), out = path.join(dir, 'walks.js');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), page = async () => (await b.newContext({ viewport: { width: 320, height: 200 } })).newPage(), root = 'file://' + dir + '/index.html', W = fs.existsSync(out) ? new Function(fs.readFileSync(out, 'utf8').replace('const WALKS =', 'return ').replace(/window\.WALKS.*/, ''))() : {};
  const p0 = await page(); await p0.goto(root); const all = await p0.evaluate(() => Object.keys(FILMS)), todo = process.argv[2] ? process.argv.slice(2) : [...all], bad = []; await p0.close();
  await Promise.all([1, 2, 3, 4].map(async () => { const p = await page(); for (let id; (id = todo.shift());) {
    await p.goto('about:blank'); await p.goto(root + '#' + id); await p.waitForFunction(id => window.engine && engine.world && engine.world.id === id && document.getElementById('wait').hidden, id, { timeout: 60000 });
    await p.evaluate(() => { WALK_TIME = 1e6; }); const l = await p.evaluate(() => engine.world.path ? 0 : (l => l && layWalk(engine, l) && { k: l.k, p: (l.k === 's' ? thin(l.p, .05 * walkTall(engine.world)) : l.p).map(q => q.map(x => Math.round(x * 100) / 100)) })(planWalk(engine))); if (l) W[id] = l; else if (l !== 0) bad.push(id);
  } })); await b.close();
  fs.writeFileSync(out, '// The way through each world as it opens. k: s on the shape, g on the ground, a through a world without a surface; p: places of the feet, in metres. Made by source/make-walks.cjs; do not change it by hand.\nconst WALKS = {\n' + all.filter(id => W[id]).map(id => `  '${id}': ${JSON.stringify(W[id])}`).join(',\n') + '\n};\nwindow.WALKS = WALKS;\n');
  console.log(`${Object.keys(W).length} paths, ${fs.statSync(out).size} bytes${bad.length ? ', NO PATH: ' + bad : ''}`); process.exitCode = bad.length ? 1 : 0;
})().catch(e => { console.error(e); process.exit(1); });
