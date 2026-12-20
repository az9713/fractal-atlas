def sub(p, pairs):
    s=open(p).read()
    for a,b in pairs:
        assert s.count(a)==1,(p,s.count(a),a[:70]); s=s.replace(a,b)
    open(p,'w').write(s)
sub('worlds/kit.js',[("    P, api, rods, boxes, r:","    P, api, rods, boxes, stars, r:")])
sub('worlds/engine.js',[
("    R, get K() { return K; }, get trip() { return trip; }, stop,\n","""    R, get K() { return K; }, get trip() { return trip; }, stop, at,
    /* Where the visitor is and looks, for a shared link; null while the size changes. On the shape, the link keeps the view but not the hold. */
    view() { if (anim) return null; let l = [look.yaw, look.pitch]; if (on || hopT) { const d = new T.Vector3(0, 0, -1).applyQuaternion(cam.quaternion); l = [Math.atan2(-d.x, -d.z), Math.asin(clamp(d.y, -.997, .997))]; } return { m: me.toArray(), l, f: flying || !!trip }; },
    /* Show one extra object in the world, or null to remove it. */
    overlay(o) { if (extra) { extra.removeFromParent(); extra.geometry.dispose(); extra.material.dispose(); } extra = o && scene ? o : null; if (extra) { extra.renderOrder = 99; extra.frustumCulled = false; scene.add(extra); } },
"""),
("let w = null, P = null, K = null, trip = null,","let w = null, P = null, K = null, extra = null, trip = null,"),
("    close() { on = false;","    close() { api.overlay(null); on = false;"),
])
sub('worlds/index.html',[
("#dot{position:fixed;","""#meas{position:fixed;right:12px;top:68px;width:min(340px,calc(100vw - 24px));max-height:calc(100dvh - 80px);overflow-y:auto;background:#0f172af2;border:1px solid var(--line);border-radius:12px;padding:14px 16px;font-size:14px;color:var(--ink2);z-index:1}
#meas h2{font-size:18px;line-height:1.2;margin:0 0 8px;color:var(--ink)}#meas p{margin:0 0 8px}#meas svg{display:block;width:100%;height:auto;margin:0 0 8px}#meas text{font:11px system-ui,"Segoe UI",sans-serif;fill:var(--mut)}#meas .ctl button{min-height:40px}
#mD{font-size:26px;font-weight:650;line-height:1.15;color:var(--ink)}#mD small{font-size:14px;font-weight:400;color:var(--ink2)}#mbar{height:4px;border-radius:2px;background:var(--line);margin:0 0 10px}#mbar b{display:block;height:100%;width:0;border-radius:2px;background:var(--b)}
#stage.tour #meas{display:none}
#dot{position:fixed;"""),
('<button id="home">Go to start</button>','<button id="home">Go to start</button><button id="share">Copy link</button><button id="measure" aria-pressed="false">Measure</button>'),
('  <div id="stick" hidden>','''  <section id="meas" hidden aria-label="Box count"><h2>Is it a fractal here?</h2>
    <div class="ctl"><button id="mall">Whole shape</button><button id="mhere">Around me</button></div>
    <div id="mbar" role="progressbar" aria-label="Counting" aria-valuemin="0" aria-valuemax="100" hidden><b></b></div><p id="msay" role="status"></p>
    <div id="mout" hidden><p id="mD"></p><p id="mth"></p><p id="mver"></p><div id="mplot"></div>
      <div class="ctl"><label for="mk">Show boxes</label><input id="mk" type="range" min="0" step="1" value="0"><output id="mkv" for="mk"></output></div></div></section>
  <div id="stick" hidden>'''),
('<script src="kit.js"></script>','<script src="kit.js"></script>\n<script src="measure.js"></script>'),
("function lock() {","""/* ---------- box count ---------- */
let job = null, res = null, turnM = 0; const solidM = w => !!(w.de || w.height || (E.K && E.K.stars.n)) && w.id !== 'murmuration';
function clearM() { turnM++; job = res = null; if (E) E.overlay(null); $('mout').hidden = $('mbar').hidden = true; $('mall').disabled = $('mhere').disabled = false; $('msay').textContent = 'Cut a cube into smaller and smaller boxes, and count those that touch the shape. The count shows how the shape fills space.'; }
function showM(v) { if (!v) clearM(); $('meas').hidden = !v; $('measure').setAttribute('aria-pressed', v); if (v && innerWidth < 800) card(false); }
function cubeFor(here) {
  const w = E.world, u = w.unit || 1; let lo, hi; if (w.height) { const r = w.range * .9; lo = [-r, -r, -r]; hi = [r, r, r]; } else { lo = w.lo.map(v => v * u); hi = w.hi.map(v => v * u); if (!w.de && E.K) [lo, hi] = E.K.core || [lo, hi]; }
  const full = Math.max(...hi.map((v, k) => v - lo[k])) * (Measure.BASE3[w.id] ? 2 / 2.0006 : 1.01); if (!here) return { L: full, lo: lo.map((v, k) => (v + hi[k]) / 2 - full / 2), base: Measure.BASE3[w.id] ? 3 : 2 };
  const me = E.me.toArray(), L = Math.min(full, Math.max(full / 4 / 3 ** (E.P.n || 0), E.dist() < 1e8 ? E.dist() * 3 : 0)); return { L, lo: me.map(v => v - L / 2), base: 2 };
}
function measure(here) {
  if (E.trip) E.tour(null); clearM(); const my = turnM, w = E.world, c = cubeFor(here), base = c.base, src = w.de ? { at: E.at } : w.height ? { height: (x, z) => w.height(x, z) } : { pts: E.K.stars.d.slice(), stride: 8 };
  job = Measure.start({ ...c, depth: base === 3 ? 5 : 8, ...src }); job.here = here; $('mbar').hidden = false; $('mall').disabled = $('mhere').disabled = true; $('msay').textContent = 'Counting…';
  const go = () => {
    if (my !== turnM) return; const end = job.run(9), q = Math.round(job.done * 100); $('mbar').firstChild.style.width = q + '%'; $('mbar').setAttribute('aria-valuenow', q); if (!end) { requestAnimationFrame(go); return; }
    $('mbar').hidden = true; $('mall').disabled = $('mhere').disabled = false; const lv = job.levels(), f = Measure.fit(lv, { L: c.L, floor: Measure.floor(w, E.P, E.K), cap: src.pts ? src.pts.length / 8 / 4 : Infinity });
    if (!f) { $('msay').textContent = 'No surface in this cube. Go nearer to the shape, or choose the whole shape.'; return; }
    const th = Measure.THEORY[w.id] && Measure.THEORY[w.id](E.P), [name, why] = Measure.verdict(f); res = { lv, f, here, name, L: c.L };
    $('msay').textContent = `${here ? `A cube ${lenText(c.L)} wide around you` : `A cube ${lenText(c.L)} wide around the whole shape`}. ${src.pts ? 'Counted: boxes with a light in them.' : 'Counted: boxes that the surface goes through.'}`;
    $('mD').textContent = f.D.toFixed(2) + ' '; const s = document.createElement('small'); s.textContent = 'box dimension: ' + name; $('mD').append(s);
    $('mth').textContent = (th ? `Expected: ${th[0].toFixed(2)} (${th[1]}).` : 'No expected value is known for this shape.') + ` From one size to the next, the slope is ${f.lo.toFixed(2)} to ${f.hi.toFixed(2)}.` + (['mandelbox', 'quaternion-julia', 'tetrabrot', 'cubic'].includes(w.id) ? ' The distance formula here is an estimate, so the count is one too.' : '');
    $('mver').textContent = why; plotM(lv, f); $('mk').max = lv.filter(v => v.count <= 6000).length; $('mk').value = 0; boxesM(0); $('mout').hidden = false;
  }; requestAnimationFrame(go);
}
function plotM(lv, f) {                                                // one series: filled dots are in the fit, hollow dots are not
  const W = 308, H = 178, l = 44, r = 10, t = 10, b = 36, q = lv.filter(v => v.count), X0 = Math.log10(q[q.length - 1].size), X1 = Math.log10(q[0].size), Y1 = Math.ceil(Math.log10(Math.max(...q.map(v => v.count)))), x = v => W - r - (Math.log10(v) - X0) / (X1 - X0) * (W - l - r), y = v => H - b - Math.log10(v) / Y1 * (H - b - t), line = s => Math.exp(f.c) * s ** -f.D; let g = '';
  for (let i = 0; i <= Y1; i++) if (Y1 < 6 || i % 2 === 0) g += `<line x1="${l}" x2="${W - r}" y1="${y(10 ** i)}" y2="${y(10 ** i)}" stroke="#334155"/><text x="${l - 6}" y="${y(10 ** i) + 4}" text-anchor="end">${(10 ** i).toLocaleString('en')}</text>`;
  g += `<line x1="${x(f.big)}" y1="${y(line(f.big))}" x2="${x(f.small)}" y2="${y(line(f.small))}" stroke="#2dd4bf" stroke-width="2"/>`;
  lv.forEach((v, i) => { if (v.count) g += `<g><title>Boxes ${lenText(v.size)} wide: ${v.count.toLocaleString('en')} touch the shape${f.use[i] ? '' : ' (not in the fit)'}</title><circle cx="${x(v.size)}" cy="${y(v.count)}" r="12" fill="transparent"/><circle cx="${x(v.size)}" cy="${y(v.count)}" r="4.5" fill="${f.use[i] ? '#2dd4bf' : '#0f172a'}" stroke="${f.use[i] ? '#0f172a' : '#2dd4bf'}" stroke-width="2"/></g>`; });
  g += `<text x="${l}" y="${H - 20}">${lenText(q[0].size)}</text><text x="${W - r}" y="${H - 20}" text-anchor="end">${lenText(q[q.length - 1].size)}</text><text x="${(l + W - r) / 2}" y="${H - 4}" text-anchor="middle">box width, smaller to the right${f.use.every(Boolean) ? '' : ' · hollow: not in the fit'}</text>`;
  $('mplot').innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Boxes that touch the shape, for each box width: ${q.map(v => lenText(v.size) + ': ' + v.count).join('; ')}">${g}</svg>`;
}
function boxesM(k) {                                                   // draw the counted boxes of one size
  const v = res && res.lv[k - 1]; $('mkv').textContent = v ? `${v.count.toLocaleString('en')} × ${lenText(v.size)}` : 'off'; if (!v) { E.overlay(null); return; }
  const s = v.size, e = []; for (let a = 0; a < 3; a++) for (const i of [0, 1]) for (const j of [0, 1]) { const p = [0, 0, 0]; p[(a + 1) % 3] = i; p[(a + 2) % 3] = j; const o = p.slice(); o[a] = 1; e.push(p, o); }
  const bx = job.boxes(k), A = new Float32Array(bx.length * 72); let o = 0; for (const c of bx) for (const p of e) for (let d = 0; d < 3; d++) A[o++] = c[d] + p[d] * s;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(A, 3)); E.overlay(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: clamp(40 / Math.sqrt(bx.length), .25, .9) })));
}
$('measure').onclick = () => { showM($('meas').hidden); cv.focus(); }; $('mall').onclick = () => measure(false); $('mhere').onclick = () => measure(true); $('mk').oninput = e => { $('mk').value = e.target.value; boxesM(+e.target.value); };

/* ---------- shared links ---------- #world?at=x,y,z,yaw,pitch,fly&control=value&measure=whole|here. Values that the world does not offer are ignored. */
function shareText() {
  const v = E.view(); if (!v) return null; const r = (x, n) => +x.toFixed(n), g = [`at=${[...v.m.map(x => r(x, 4)), r(v.l[0], 4), r(v.l[1], 4), v.f ? 1 : 0].join(',')}`], w = E.world;
  for (const c of w.controls || []) g.push(c.k + '=' + encodeURIComponent(E.P[c.k])); if (w.shrink && Math.round(E.P.n)) g.push('n=' + Math.round(E.P.n)); if (res) g.push('measure=' + (res.here ? 'here' : 'whole')); return cur + '?' + g.join('&');
}
function readShare(w, q) {
  if (!q) return undefined; const g = new URLSearchParams(q), P = {}, d = { P };
  for (const c of w.controls || []) { if (!g.has(c.k)) continue; const x = g.get(c.k); if (c.opts) { if (c.opts.includes(x)) P[c.k] = x; } else if (x.trim() && isFinite(x)) P[c.k] = c.b ? clamp(Math.trunc(+x), 0, 2 ** 31 - 1) : clamp(+x, c.min, c.max); }
  if (w.shrink && /^\\d$/.test(g.get('n') || '')) P.n = Math.min(+g.get('n'), w.shrink);
  const a = (g.get('at') || '').split(',').map(x => x.trim() ? +x : NaN); if (a.length === 6 && a.every(Number.isFinite) && a.slice(0, 3).every(x => Math.abs(x) < 1e6)) { d.m = a.slice(0, 3); d.l = [a[3], clamp(a[4], -1.5, 1.5)]; d.f = !!a[5] || !!w.flyOnly; }
  const m = g.get('measure'); if (m === 'whole' || m === 'here') d.measure = m; return d;
}
function share() {
  const h = shareText(); if (!h) return tip('Wait until your size stops changing, then copy the link.'); try { history.replaceState(null, '', '#' + h); } catch (e) {}
  (navigator.clipboard ? navigator.clipboard.writeText(location.href.split('#')[0] + '#' + h) : Promise.reject()).then(() => tip('Link copied. It opens this world at this place, with these settings.'), () => tip('The link to this place is now in the address bar. Copy it from there.'));
}
$('share').onclick = () => { share(); cv.focus(); };
function lock() {"""),
("    E.open(w, saved && saved.P); if (saved && saved.m) { E.me.set(...saved.m); E.look.yaw = saved.l[0]; E.look.pitch = saved.l[1]; }",
 "    showM(false); E.open(w, saved && saved.P); if (saved && saved.m) { E.me.set(...saved.m); E.look.yaw = saved.l[0]; E.look.pitch = saved.l[1]; if (!(E.dist() > 0)) { E.home(); saved.f = E.flying; } }"),
("fly(saved ? saved.f : E.flying);","fly(saved && saved.f !== undefined ? saved.f : E.flying); $('measure').hidden = !solidM(w);"),
("$('wait').hidden = true; cv.focus();\n","$('wait').hidden = true; cv.focus(); if (saved && saved.measure && solidM(w)) { showM(true); measure(saved.measure === 'here'); }\n"),
("['Guided tour', 'tap Tour']]","['Guided tour', 'tap Tour'], ...(solidM(w) ? [['Count boxes', 'tap Measure']] : [])]"),
("const id = location.hash.slice(1); if (WORLDS[id]) { if (id !== cur || saved)","const [id, q] = location.hash.slice(1).split('?'); if (WORLDS[id]) { saved = saved || readShare(WORLDS[id], q); if (id !== cur || saved)"),
("if (e.code === 'KeyM' && !e.repeat) menu();","if (e.code === 'KeyM' && !e.repeat) menu(); if (e.code === 'KeyL' && !e.repeat) share(); if (e.code === 'KeyB' && !e.repeat && solidM(E.world)) { const v = $('meas').hidden; showM(v); if (v) { document.exitPointerLock(); measure(false); } }"),
("route(d && d.id && d.id === location.hash.slice(1) ? d : undefined);","route(d && d.id && d.id === location.hash.slice(1).split('?')[0] ? d : undefined);"),
("  const n = E.shrink(d); if (n === null) return;","  const n = E.shrink(d); if (n === null) return; clearM();"),
])
