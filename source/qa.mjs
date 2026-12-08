// QA: node qa.mjs [id ...]  -> loads each plate in headless Chromium, runs ~2.5 s, checks errors,
// canvas non-blank, frame timing, required fields. Writes qa/report.json and screenshots qa/shots/<id>.png
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright'); import fs from 'fs'; import path from 'path';
const root = path.dirname(new URL(import.meta.url).pathname);
const only = process.argv.slice(2);
fs.mkdirSync(path.join(root, 'qa/shots'), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
const errors = []; page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); }); page.on('pageerror', e => errors.push('pageerror: ' + e.message));
await page.goto('file://' + path.join(root, 'dist/index.html'));
await page.waitForTimeout(500);
const startErr = errors.splice(0);
const ids = await page.evaluate(() => Object.keys(ATLAS.topics));
const sel = only.length ? ids.filter(i => only.includes(i)) : ids;
const report = { startErr, plates: {} };
for (const id of sel) {
  errors.length = 0;
  await page.evaluate(h => { location.hash = h; }, 't' + id.replace('.', '-'));
  await page.waitForTimeout(2600);
  const r = await page.evaluate(id => {
    const T = ATLAS.topics[id]; const cv = document.querySelector('.stage canvas'); const out = { missing: [] };
    for (const k of ['title', 'hook', 'status', 'sections', 'sources', 'sim']) if (!T[k]) out.missing.push(k);
    for (const k of ['claim', 'math', 'sim', 'caveats', 'frontier', 'build']) if (!T.sections || !T.sections[k]) out.missing.push('sections.' + k);
    if (!['theorem', 'conjecture', 'empirical', 'contested', 'speculative', 'mixed'].includes(T.status)) out.missing.push('bad status ' + T.status);
    out.nsources = (T.sources || []).length; out.words = (Object.values(T.sections || {}).join(' ').replace(/<[^>]+>/g, ' ').match(/\S+/g) || []).length;
    out.cap = (document.querySelector('.cap') || {}).textContent || '';
    if (cv) { try { const c2 = document.createElement('canvas'); c2.width = 64; c2.height = 40; const x = c2.getContext('2d'); x.drawImage(cv, 0, 0, 64, 40); const d = x.getImageData(0, 0, 64, 40).data; let mn = 1e9, mx = -1, v = new Set(); for (let i = 0; i < d.length; i += 4) { const s = d[i] + d[i + 1] + d[i + 2]; mn = Math.min(mn, s); mx = Math.max(mx, s); v.add(s >> 3); } out.contrast = mx - mn; out.levels = v.size; } catch (e) { out.canvasErr = String(e); } }
    else out.missing.push('no canvas');
    return out;
  }, id);
  // frame timing: count frames in 1s via rAF
  r.fps = await page.evaluate(() => new Promise(res => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 1000) requestAnimationFrame(f); else res(n); }; requestAnimationFrame(f); }));
  r.errors = errors.slice(0, 5);
  r.ok = !r.errors.length && !r.missing.length && r.contrast > 30 && r.levels > 3;
  report.plates[id] = r;
  await page.locator('.stage').screenshot({ path: path.join(root, 'qa/shots', id + '.png') }).catch(() => {});
  console.log(id.padEnd(6), r.ok ? 'OK  ' : 'FAIL', `fps=${r.fps} words=${r.words} src=${r.nsources} contrast=${r.contrast} lv=${r.levels}`, r.missing.join(','), r.errors.join(' | ').slice(0, 300));
}
// smoke-test the other views
for (const h of ['', 'd3', 'index', 'ladder', 'plan', 'topics', 'journey']) { errors.length = 0; await page.evaluate(h => { location.hash = h; }, h); await page.waitForTimeout(400); if (errors.length) console.log('view', h || 'home', 'ERR', errors.join(' | ')); }
await page.evaluate(() => { location.hash = ''; }); await page.waitForTimeout(900); await page.screenshot({ path: path.join(root, 'qa/home.png') });
await page.evaluate(() => { location.hash = 'd4'; }); await page.waitForTimeout(1500); await page.screenshot({ path: path.join(root, 'qa/domain.png') });
fs.writeFileSync(path.join(root, 'qa/report.json'), JSON.stringify(report, null, 1));
await browser.close();
