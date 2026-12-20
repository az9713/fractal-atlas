import re
def sub(p, pairs):
    s=open(p).read()
    for a,b in pairs:
        assert s.count(a)==1,(p,s.count(a),a[:70]); s=s.replace(a,b)
    open(p,'w').write(s)
sub('source/build.mjs',[
("import fs from 'fs'; import path from 'path';","import fs from 'fs'; import path from 'path'; import vm from 'vm';"),
("try { docs[k] = rd('docs/' + f); } catch { docs[k] = '# ' + f + '\\n\\nNot written yet.'; } }",
"try { docs[k] = rd('docs/' + f); } catch { try { docs[k] = rd('../docs/' + f).replaceAll('https://az9713.github.io/fractal-atlas/#t', '#t'); } catch { docs[k] = '# ' + f + '\\n\\nNot written yet.'; } } }   // in the repository the documents are one folder up, with full links\n"
"// plate id -> its 3D world, read from the world files themselves\n"
"const worlds = {}; { const dir = '../worlds/worlds/', box = vm.createContext({ window: {}, Math, Float32Array, Float64Array, clamp: (x, a, b) => Math.min(b, Math.max(a, x)), mix: (a, b, t) => a + (b - a) * t, smooth: () => 0, lenText: String, T: {}, WORLD: w => { worlds[w.plate[0]] = [w.id, w.title]; } });\n"
"  vm.runInContext(rd('../worlds/kit.js'), box); for (const f of fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith('.js'))) vm.runInContext(rd(dir + f), box); }"),
("rd('src/roster.js') + '\\n' + rd('src/uses.js');","rd('src/roster.js') + '\\n' + rd('src/uses.js'), worldsJs = () => `<script>window.ATLAS_WORLDS=${safe(JSON.stringify(worlds))};</script>`;"),
("head('Fractal atlas', DESC) + `<script>","head('Fractal atlas', DESC) + worldsJs() + `<script>"),
("    `<script>window.ATLAS_STANDALONE","    worldsJs() + `<script>window.ATLAS_STANDALONE"),
])
sub('source/src/runtime.js',[
("A.USES = window.ATLAS_USES || {};","A.USES = window.ATLAS_USES || {};\nA.WORLDS = window.ATLAS_WORLDS || {};   // plate id -> [world id, title]"),
("function mountSim(def, host) {","""// A shared link is #t8-3?name=value&run=5: the controls of the plate and the number that starts its random choices. Values that the plate does not offer are ignored.
function sharedValues(def, q) {
  const g = new URLSearchParams(q || ''), v = {};
  (def.controls || []).forEach(c => { if (!g.has(c.k)) return; const x = g.get(c.k);
    if (c.options) { const o = c.options.map(o => Array.isArray(o) ? o[0] : o).find(o => String(o) === x); if (o !== undefined) v[c.k] = o; }
    else if (x.trim() && isFinite(x)) v[c.k] = Math.min(c.max, Math.max(c.min, +x)); });
  const run = g.get('run'); return { v, run: /^\\d{1,9}$/.test(run || '') ? +run : 0 };
}
function mountSim(def, host, query) {"""),
("(def.controls || []).forEach(c => { p[c.k] = c.v; });","const shared = sharedValues(def, query);\n  (def.controls || []).forEach(c => { p[c.k] = c.k in shared.v ? shared.v[c.k] : c.v; });"),
("${ov == c.v ? ' selected' : ''}","${ov == p[c.k] ? ' selected' : ''}"),
('value="${c.v}"><output>${c.v}</output>`;','value="${p[c.k]}"><output>${p[c.k]}</output>`;'),
("out = lab.querySelector('output'); els[c.k] = { inp, out };","out = lab.querySelector('output'); els[c.k] = { inp, out }; if (c.k in shared.v) { p[c.k] = +inp.value; out.textContent = inp.value; }   // the slider rounds to its step"),
('data-a="reset">Restart</button>','data-a="reset">Restart</button><button type="button" data-a="link">Copy link</button>'),
("dead = false, seed = 1,","dead = false, seed = shared.run || 1, run = seed,"),
("  function restart() {","  function restart(same) {"),
("U.rng(window.ATLAS_FIXSEED || seed++);","U.rng(window.ATLAS_FIXSEED || (run = same ? run : seed++));"),
("if (first) restart(); else { clearTimeout(ro.t); ro.t = setTimeout(restart, 200); }","if (first) restart(); else { clearTimeout(ro.t); ro.t = setTimeout(() => restart(true), 200); }"),
("    if (a === 'reset')","    if (a === 'link') { share(e.target); return; }\n    if (a === 'reset')"),
("  const io = new IntersectionObserver","""  function share(b) {                                              // the address bar gets the link too, for a browser that does not permit copying
    const g = new URLSearchParams(); (def.controls || []).forEach(c => g.set(c.k, p[c.k])); g.set('run', run);
    const h = (STAND ? '' : 't' + def.id.replace('.', '-')) + '?' + g; try { history.replaceState(null, '', '#' + h); } catch (e) {}
    const url = location.href.split('#')[0] + '#' + h, say = s => { b.textContent = s; clearTimeout(b.t); b.t = setTimeout(() => { b.textContent = 'Copy link'; }, 2500); };
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => say('Link copied'), () => say('Link is in the address bar'));
  }
  const io = new IntersectionObserver"""),
("function topicView(id) {","function topicView(id, query) {"),
("mountSim(def, $('#simhost'))","mountSim(def, $('#simhost'), query)"),
("""    <div class="meta">${badge(def.status)}""","""    ${A.WORLDS[id] ? `<p class="go3d"><a class="btn on" href="${STAND ? '../' : ''}worlds/#${A.WORLDS[id][0]}">Walk inside it in 3D: ${esc(A.WORLDS[id][1])}</a></p>` : ''}
    <div class="meta">${badge(def.status)}"""),
("  if (STAND) { topicView(STAND); return; }\n  const h = location.hash.slice(1);","  const [h, query] = location.hash.slice(1).split('?');\n  if (STAND) { topicView(STAND, query); return; }"),
("topicView(m[1] + '.' + m[2]);","topicView(m[1] + '.' + m[2], query);"),
('<a href="#ladder">Dimension ladder</a><a href="#plan">','<a href="#ladder">Dimension ladder</a><a href="worlds/">3D worlds</a><a href="#plan">'),
])
s=open('source/src/runtime.css').read().rstrip('\n')+'\n.go3d{margin:14px 0 0}.go3d .btn{height:auto;padding:10px 18px;line-height:1.25}\n'
open('source/src/runtime.css','w').write(s)
