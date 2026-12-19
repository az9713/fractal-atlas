// Build: dist/index.html (whole atlas, one file) + dist/topics/*.html (each plate standalone) + dist/docs/*.md
import fs from 'fs'; import path from 'path'; import vm from 'vm';
const root = path.dirname(new URL(import.meta.url).pathname);
const rd = f => fs.readFileSync(path.join(root, f), 'utf8');
const css = rd('src/runtime.css'), runtime = rd('src/runtime.js'), roster = rd('src/roster.js') + '\n' + rd('src/uses.js'), worldsJs = () => `<script>window.ATLAS_WORLDS=${safe(JSON.stringify(worlds))};</script>`;
const topicFiles = fs.readdirSync(path.join(root, 'topics')).filter(f => f.endsWith('.js'))
  .sort((a, b) => { const p = s => s.split('-').slice(0, 2).map(Number); const [a1, a2] = p(a), [b1, b2] = p(b); return a1 - b1 || a2 - b2; });
const docs = {};
for (const [k, f] of [['plan', 'PLAN.md'], ['topics', 'TOPICS.md'], ['journey', 'JOURNEY.md']]) { try { docs[k] = rd('docs/' + f); } catch { try { docs[k] = rd('../docs/' + f).replaceAll('https://az9713.github.io/fractal-atlas/#t', '#t'); } catch { docs[k] = '# ' + f + '\n\nNot written yet.'; } } }   // in the repository the documents are one folder up, with full links
// plate id -> its 3D world, read from the world files themselves
const worlds = {}; { const dir = '../worlds/worlds/', box = vm.createContext({ window: {}, Math, Float32Array, Float64Array, clamp: (x, a, b) => Math.min(b, Math.max(a, x)), mix: (a, b, t) => a + (b - a) * t, smooth: () => 0, lenText: String, T: {}, WORLD: w => { worlds[w.plate[0]] = [w.id, w.title]; } });
  vm.runInContext(rd('../worlds/kit.js'), box); for (const f of fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith('.js'))) vm.runInContext(rd(dir + f), box); }
const safe = s => s.replace(/<\/script/gi, '<\\/script');
const fonts = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400&display=swap" rel="stylesheet">`;
const head = (title, desc) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title>
<meta name="claude:search" content="${desc}">${fonts}<style>${css}</style></head><body><div id="app"></div>`;
const DESC = 'An interactive atlas of 100 lesser-known fractal phenomena across mathematics, physics, chemistry, biology, earth science, cosmology, finance, AI and art. Each plate has rigorous mathematics, a live canvas simulation, evidence status and sources. Navigation is itself a fractal: a ring of ten tangent discs repeated at every scale, like a scientific atlas or field guide.';
fs.mkdirSync(path.join(root, 'dist/topics'), { recursive: true }); fs.mkdirSync(path.join(root, 'dist/docs'), { recursive: true });
const topicsSrc = topicFiles.map(f => `<script>/* ${f} */\n` + safe(rd('topics/' + f)) + '</script>').join('\n');
const idx = head('Fractal atlas', DESC) + worldsJs() + `<script>${safe(roster)}</script><script>${safe(runtime)}</script><script>window.ATLAS_DOCS=${safe(JSON.stringify(docs))};</script>${topicsSrc}<script>ATLAS.start()</script></body></html>`;
{ const tmp = path.join(root, 'dist/.index.' + process.pid + '.html'); fs.writeFileSync(tmp, idx); fs.renameSync(tmp, path.join(root, 'dist/index.html')); }
// standalone plates
for (const f of topicFiles) {
  const src = rd('topics/' + f); const id = (src.match(/id:\s*["'](\d+\.\d+)["']/) || [])[1]; if (!id) { console.warn('no id in', f); continue; }
  const [d, t] = id.split('.').map(Number);
  const html = head('Plate ' + id + ' | Fractal atlas', 'Standalone plate ' + id + ' of an interactive fractal atlas: mathematics, live simulation, evidence status and sources.') +
    worldsJs() + `<script>window.ATLAS_STANDALONE=${JSON.stringify(id)};</script><script>${safe(roster)}</script><script>${safe(runtime)}</script><script>${safe(src)}</script><script>ATLAS.start()</script></body></html>`;
  // file name uses the roster slug
  const rosterObj = (() => { const w = {}; new Function('window', roster)(w); return w.ATLAS_ROSTER; })();
  const name = `${d}-${t}-${rosterObj[d - 1].topics[t - 1][0]}.html`;
  fs.writeFileSync(path.join(root, 'dist/topics', name), html);
}
for (const f of ['PLAN.md', 'TOPICS.md', 'JOURNEY.md']) { try { fs.copyFileSync(path.join(root, 'docs', f), path.join(root, 'dist/docs', f)); } catch {} }
console.log('built', topicFiles.length, 'plates; index.html', (idx.length / 1024).toFixed(0), 'KB');
