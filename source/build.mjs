// Build: dist/index.html (whole atlas, one file) + dist/topics/*.html (each plate standalone) + dist/docs/*.md
import fs from 'fs'; import path from 'path'; import vm from 'vm';
const root = path.dirname(new URL(import.meta.url).pathname);
const rd = f => fs.readFileSync(path.join(root, f), 'utf8');
const css = rd('src/runtime.css'), runtime = rd('../worlds/link.js') + rd('../worlds/trails.js') + rd('src/runtime.js'), roster = rd('src/roster.js') + '\n' + rd('src/uses.js'), worldsJs = () => `<script>window.ATLAS_WORLDS=${safe(JSON.stringify(worlds))};</script>`;
const topicFiles = fs.readdirSync(path.join(root, 'topics')).filter(f => f.endsWith('.js'))
  .sort((a, b) => { const p = s => s.split('-').slice(0, 2).map(Number); const [a1, a2] = p(a), [b1, b2] = p(b); return a1 - b1 || a2 - b2; });
const docs = {};
for (const [k, f] of [['topics', 'TOPICS.md']]) { try { docs[k] = rd('docs/' + f); } catch { try { docs[k] = rd('../docs/' + f).replaceAll('https://az9713.github.io/fractal-atlas/#t', '#t'); } catch { docs[k] = '# ' + f + '\n\nNot written yet.'; } } }   // in the repository the documents are one folder up, with full links
// plate id -> its 3D world, read from the world files themselves
const worlds = {}; { const dir = '../worlds/worlds/', box = vm.createContext({ window: {}, Math, Float32Array, Float64Array, clamp: (x, a, b) => Math.min(b, Math.max(a, x)), mix: (a, b, t) => a + (b - a) * t, smooth: () => 0, lenText: String, T: {}, WORLD: w => { worlds[w.plate[0]] = [w.id, w.title]; } });
  vm.runInContext(rd('../worlds/kit.js'), box); for (const f of fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith('.js'))) vm.runInContext(rd(dir + f), box); }
const safe = s => s.replace(/<\/script/gi, '<\\/script');
const fonts = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400&display=swap" rel="stylesheet">`;
const SITE = 'https://az9713.github.io/fractal-atlas/', att = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const ICON = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -16 32 32">' + Array.from({ length: 10 }, (_, k) => `<circle cx="${(11.6 * Math.sin(k * Math.PI / 5)).toFixed(1)}" cy="${(-11.6 * Math.cos(k * Math.PI / 5)).toFixed(1)}" r="3.6" fill="hsl(${k * 36} 70% 50%)"/>`).join('') + '</svg>');
const head = (title, desc, url = '', up = '') => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${att(title)}</title>
<meta name="claude:search" content="${att(desc)}"><meta name="description" content="${att(desc)}"><link rel="artifact-thumbnail" href="${up}assets/share.jpg"><link rel="icon" href="${ICON}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Fractal atlas"><meta property="og:title" content="${att(title)}"><meta property="og:description" content="${att(desc)}"><meta property="og:url" content="${SITE + url}"><meta property="og:image" content="${SITE}assets/share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Inside a Menger sponge, with the words: Step inside a fractal"><meta name="twitter:card" content="summary_large_image">
${fonts}<style>${css}</style></head><body><div id="app"></div>`;
const DESC = 'Step inside a fractal: 76 worlds in 3D that you can walk or fly through, with six guided tours. Go inside a Menger sponge, a coral garden, an artery or a lightning storm. Then ask of 100 everyday things, from cauliflower to your own heartbeat: is it really a fractal? Each has a plain verdict, the evidence and a live simulation.';
fs.mkdirSync(path.join(root, 'dist/topics'), { recursive: true }); fs.mkdirSync(path.join(root, 'dist/docs'), { recursive: true });
const topicsSrc = topicFiles.map(f => `<script>/* ${f} */\n` + safe(rd('topics/' + f)) + '</script>').join('\n');
const idx = head('Step inside a fractal | Fractal atlas', DESC) + worldsJs() + `<script>${safe(roster)}</script><script>${safe(runtime)}</script><script>window.ATLAS_DOCS=${safe(JSON.stringify(docs))};</script>${topicsSrc}<script>ATLAS.start()</script></body></html>`;
{ const tmp = path.join(root, 'dist/.index.' + process.pid + '.html'); fs.writeFileSync(tmp, idx); fs.renameSync(tmp, path.join(root, 'dist/index.html')); }
// standalone plates; the file name uses the roster slug
const ROSTER = (() => { const w = {}; new Function('window', roster)(w); return w.ATLAS_ROSTER; })(), fileOf = (d, t) => `${d}-${t}-${ROSTER[d - 1].topics[t - 1][0]}.html`, strip = s => s.replace(/<[^>]+>/g, '');
const plate = src => { let r; new Function('ATLAS', 'window', src)({ topic: t => { r = t; } }, {}); return r; };
for (const f of topicFiles) {
  const src = rd('topics/' + f); const id = (src.match(/id:\s*["'](\d+\.\d+)["']/) || [])[1]; if (!id) { console.warn('no id in', f); continue; }
  const [d, t] = id.split('.').map(Number);
  const T = plate(src), name = fileOf(d, t), html = head(T.title + ' | Fractal atlas', strip(T.hook) + ` Plate ${id} of an interactive fractal atlas, with a live simulation and sources.`, 'topics/' + name, '../') +
    worldsJs() + `<script>window.ATLAS_STANDALONE=${JSON.stringify(id)};</script><script>${safe(roster)}</script><script>${safe(runtime)}</script><script>${safe(src)}</script><script>ATLAS.start()</script></body></html>`;
  fs.writeFileSync(path.join(root, 'dist/topics', name), html);
}
for (const f of ['PLAN.md', 'TOPICS.md', 'JOURNEY.md']) { try { fs.copyFileSync(path.join(root, 'docs', f), path.join(root, 'dist/docs', f)); } catch {} }
console.log('built', topicFiles.length, 'plates; index.html', (idx.length / 1024).toFixed(0), 'KB');
