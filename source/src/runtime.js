/* Fractal Atlas runtime: registry, simulation engine, the self-similar navigation, lenses and docs.
   No external dependencies. Works as one file (index.html) or per topic (topics/d-t-slug.html). */
(function(){
'use strict';
const A = window.ATLAS = window.ATLAS || {};
A.topics = A.topics || {};
A.roster = window.ATLAS_ROSTER || [];
A.USES = window.ATLAS_USES || {};
A.WORLDS = window.ATLAS_WORLDS || {};   // plate id -> [world id, title]
A.topic = def => { A.topics[def.id] = def; };
const RHO = Math.sqrt(5) - 2;           // contraction ratio of the atlas IFS: ring of 10 tangent discs
A.RHO = RHO;
A.DIM = Math.log(10) / Math.log(1 / RHO); // = ln10 / (3 ln phi) = 1.5950...
const hue = d => d > 10 ? `oklch(0.72 0.13 ${(d - 11) * 36 + 55})` : `oklch(0.64 0.15 ${(d - 1) * 36 + 20})`;
const WING = d => d > 10;
const NWING = () => A.roster.filter(r => WING(r.d)).length; // number of everyday rooms
const NEVERY = () => A.roster.filter(r => WING(r.d)).reduce((n, r) => n + r.topics.length, 0);
const NALL = () => A.roster.reduce((n, r) => n + r.topics.length, 0);
const roomOf = (k) => { const n = NWING(), rho = Math.sin(Math.PI / n) / (1 + Math.sin(Math.PI / n)), a = -Math.PI / 2 + 2 * Math.PI * k / n; return [(1 - rho) * Math.cos(a), (1 - rho) * Math.sin(a), rho]; };
A.hue = hue;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = (sel, el = document) => el.querySelector(sel);
const slugOf = id => { const [d, t] = id.split('.').map(Number); return A.roster[d - 1].topics[t - 1][0]; };
const titleOf = id => { const [d, t] = id.split('.').map(Number); const r = A.roster[d - 1]; return r ? r.topics[t - 1][1] : id; };
const fileOf = id => id.replace('.', '-') + '-' + slugOf(id) + '.html';
A.fileOf = fileOf;
const STAND = window.ATLAS_STANDALONE || null;
const link = id => STAND ? fileOf(id) : '#t' + id.replace('.', '-');
const atlasLink = h => STAND ? '../index.html' + (h ? '#' + h : '') : '#' + (h || '');

/* ---------------- helpers for simulations ---------------- */
const U = A.U = {
  rng(seed = 1) { let a = seed >>> 0 || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; },
  gauss(r) { let u = 0, v = 0; while (u === 0) u = r(); v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); },
  clamp: (x, a, b) => x < a ? a : x > b ? b : x,
  lerp: (a, b, t) => a + (b - a) * t,
  // perceptual-ish colormaps, t in [0,1] -> [r,g,b] 0..255
  cmap(name, t) {
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const P = U._maps[name] || U._maps.magma; const n = P.length - 1; const i = Math.min(n - 1, Math.floor(t * n)); const f = t * n - i;
    const a = P[i], b = P[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
  },
  _maps: {
    magma: [[0,0,4],[28,16,68],[79,18,123],[129,37,129],[181,54,122],[229,80,100],[251,135,97],[254,194,135],[252,253,191]],
    viridis: [[68,1,84],[72,40,120],[62,74,137],[49,104,142],[38,130,142],[31,158,137],[53,183,121],[109,205,89],[180,222,44],[253,231,37]],
    ice: [[4,6,19],[22,32,74],[38,72,140],[48,121,183],[85,167,206],[150,205,224],[230,245,250]],
    fire: [[0,0,0],[80,10,10],[170,40,0],[230,110,10],[250,190,60],[255,250,200]],
    div: [[33,102,172],[103,169,207],[209,229,240],[247,247,247],[253,219,199],[239,138,98],[178,24,43]]
  },
  css(rgb, a = 1) { return `rgba(${rgb[0] | 0},${rgb[1] | 0},${rgb[2] | 0},${a})`; },
  // low-resolution pixel buffer drawn scaled to the stage: buf.data is Uint8ClampedArray RGBA
  buffer(w, h) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
    const img = x.createImageData(w, h);
    return { canvas: c, ctx: x, img, data: img.data, w, h,
      put() { x.putImageData(img, 0, 0); },
      set(i, r, g, b, a = 255) { const k = i * 4; img.data[k] = r; img.data[k + 1] = g; img.data[k + 2] = b; img.data[k + 3] = a; },
      draw(S, smooth = false) { this.put(); S.ctx.imageSmoothingEnabled = smooth; S.ctx.drawImage(c, 0, 0, S.W, S.H); S.ctx.imageSmoothingEnabled = true; } };
  },
  // least-squares slope of y on x
  slope(xs, ys) { const n = xs.length; let sx = 0, sy = 0, sxx = 0, sxy = 0; for (let i = 0; i < n; i++) { sx += xs[i]; sy += ys[i]; sxx += xs[i] * xs[i]; sxy += xs[i] * ys[i]; } return (n * sxy - sx * sy) / (n * sxx - sx * sx); },
  // in-place radix-2 FFT on re, im arrays (length power of two)
  fft(re, im, inv = false) {
    const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
    for (let len = 2; len <= n; len <<= 1) { const ang = 2 * Math.PI / len * (inv ? 1 : -1), wr = Math.cos(ang), wi = Math.sin(ang);
      for (let i = 0; i < n; i += len) { let cr = 1, ci = 0; for (let j = 0; j < len / 2; j++) { const ar = re[i + j], ai = im[i + j], br = re[i + j + len / 2] * cr - im[i + j + len / 2] * ci, bi = re[i + j + len / 2] * ci + im[i + j + len / 2] * cr; re[i + j] = ar + br; im[i + j] = ai + bi; re[i + j + len / 2] = ar - br; im[i + j + len / 2] = ai - bi; const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t; } } }
    if (inv) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
  },
  // small plotting helper: draws axes box with labels in a sub-rectangle; returns mapper
  plot(ctx, x, y, w, h, xr, yr, opt = {}) {
    ctx.save(); ctx.strokeStyle = opt.axis || 'rgba(255,255,255,.35)'; ctx.lineWidth = 1; ctx.strokeRect(x + .5, y + .5, w, h);
    ctx.fillStyle = opt.text || 'rgba(255,255,255,.75)'; ctx.font = '12px Archivo, Arial, sans-serif';
    if (opt.xl) { ctx.textAlign = 'center'; ctx.fillText(opt.xl, x + w / 2, y + h + 16); }
    if (opt.yl) { ctx.save(); ctx.translate(x - 8, y + h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText(opt.yl, 0, 0); ctx.restore(); }
    if (opt.title) { ctx.textAlign = 'left'; ctx.fillText(opt.title, x + 6, y + 15); }
    ctx.restore();
    return { X: v => x + (v - xr[0]) / (xr[1] - xr[0]) * w, Y: v => y + h - (v - yr[0]) / (yr[1] - yr[0]) * h };
  },
  text(ctx, s, x, y, opt = {}) { ctx.save(); ctx.font = (opt.size || 13) + 'px ' + (opt.font || 'Archivo, Arial, sans-serif'); ctx.fillStyle = opt.color || 'rgba(255,255,255,.85)'; ctx.textAlign = opt.align || 'left'; ctx.textBaseline = opt.base || 'alphabetic'; ctx.fillText(s, x, y); ctx.restore(); },
  // 4D rotation in plane (i,j) applied to vector v (array of 4)
  rot4(v, i, j, a) { const c = Math.cos(a), s = Math.sin(a), vi = v[i], vj = v[j]; v[i] = c * vi - s * vj; v[j] = s * vi + c * vj; return v; }
};

/* ---------------- simulation engine ---------------- */
// A shared link is #t8-3?name=value&run=5: the controls of the plate and the number that starts its random choices. Values that the plate does not offer are ignored.
function sharedValues(def, q) {
  const g = new URLSearchParams(q || ''), v = {};
  (def.controls || []).forEach(c => { if (!g.has(c.k)) return; const x = g.get(c.k);
    if (c.options) { const o = c.options.map(o => Array.isArray(o) ? o[0] : o).find(o => String(o) === x); if (o !== undefined) v[c.k] = o; }
    else if (x.trim() && isFinite(x)) v[c.k] = Math.min(c.max, Math.max(c.min, +x)); });
  const run = g.get('run'); return { v, run: /^\d{1,9}$/.test(run || '') ? +run : 0 };
}
function mountSim(def, host, query) {
  const stage = document.createElement('div'); stage.className = 'stage';
  const fig = document.createElement('div'); fig.className = 'fig';
  if (def.aspect) fig.style.aspectRatio = def.aspect;
  const cv = document.createElement('canvas'); cv.setAttribute('aria-label', 'Simulation: ' + def.title); cv.setAttribute('role', 'img');
  fig.appendChild(cv); stage.appendChild(fig);
  const ctrl = document.createElement('div'); ctrl.className = 'ctrl';
  const cap = document.createElement('p'); cap.className = 'cap'; cap.setAttribute('aria-live', 'polite');
  host.append(stage, ctrl, cap);
  const p = {}, els = {};
  const shared = sharedValues(def, query);
  (def.controls || []).forEach(c => { p[c.k] = c.k in shared.v ? shared.v[c.k] : c.v; });
  (def.controls || []).forEach(c => {
    const lab = document.createElement('label');
    if (c.options) {
      lab.innerHTML = `${esc(c.label)} <select>${c.options.map(o => { const [ov, ol] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(String(ov))}"${ov == p[c.k] ? ' selected' : ''}>${esc(String(ol))}</option>`; }).join('')}</select>`;
      els[c.k] = { sel: lab.querySelector('select') };
      lab.querySelector('select').onchange = e => { p[c.k] = e.target.value; restart(); };
    } else {
      lab.innerHTML = `${esc(c.label)} <input type="range" min="${c.min}" max="${c.max}" step="${c.step || 1}" value="${p[c.k]}"><output>${p[c.k]}</output>`;
      const inp = lab.querySelector('input'), out = lab.querySelector('output'); els[c.k] = { inp, out }; if (c.k in shared.v) { p[c.k] = +inp.value; out.textContent = inp.value; }   // the slider rounds to its step
      inp.oninput = () => { p[c.k] = +inp.value; out.textContent = inp.value; if (c.live && def.sim.live) { try { def.sim.live(S, c.k); } catch (e) { fail(e); } } if (c.live && S.done) { S.done = false; clearHold(); if (!running) { running = true; pb().textContent = 'Pause'; } loop(); } };
      inp.onchange = () => { if (!c.live) restart(); };
    }
    ctrl.appendChild(lab);
  });
  const sp = document.createElement('div'); sp.className = 'sp';
  sp.innerHTML = '<button type="button" data-a="play">Pause</button><button type="button" data-a="step">Step</button><button type="button" data-a="reset">Restart</button><button type="button" data-a="link">Copy link</button><span class="rp" aria-live="polite"></span>';
  ctrl.appendChild(sp);
  let running = true, visible = true, raf = 0, last = 0, dead = false, seed = shared.run || 1, run = seed, hold = 0, holdLeft = 0;
  const HOLD = (def.hold || (def.tour ? 5 : 8)), pb = () => sp.querySelector('[data-a=play]'), rp = () => sp.querySelector('.rp');
  // def.tour = { k, values? }: on each automatic new run, move control k to its next value so a deterministic picture changes
  function tourStep() {
    const T = def.tour; if (!T) return; const c = (def.controls || []).find(x => x.k === T.k); if (!c) return;
    const vals = T.values || (c.options ? c.options.map(o => Array.isArray(o) ? o[0] : o) : (() => { const a = [], n = Math.round((c.max - c.min) / (c.step || 1)), m = Math.min(n, 6); for (let i = 0; i <= m; i++) a.push(+(c.min + Math.round(i * n / m) * (c.step || 1)).toFixed(6)); return a; })());
    const i = vals.findIndex(v => v == p[c.k]), nv = vals[(i + 1) % vals.length]; p[c.k] = c.options ? nv : +nv;
    const e = els[c.k]; if (e.sel) e.sel.value = String(nv); else { e.inp.value = nv; e.out.textContent = String(nv); }
  }
  function clearHold() { clearInterval(hold); hold = 0; rp().textContent = ''; }
  function armHold() { clearHold(); holdLeft = HOLD; rp().textContent = (def.tour ? 'tour: next setting in ' : 'run finished · new run in ') + holdLeft + ' s';
    hold = setInterval(() => { if (!visible || document.hidden) return; holdLeft--; if (holdLeft <= 0) { clearHold(); tourStep(); restart(); } else rp().textContent = (def.tour ? 'tour: next setting in ' : 'run finished · new run in ') + holdLeft + ' s'; }, 1000); }
  const S = { canvas: cv, ctx: null, gl: null, W: 0, H: 0, PW: 0, PH: 0, dpr: 1, p, t: 0, dt: 0, n: 0, U, data: {},
    rand: U.rng(1), say(s) { cap.textContent = s; }, done: false };
  function size() {
    const r = fig.getBoundingClientRect(); const dpr = Math.min(2, window.devicePixelRatio || 1);
    S.W = Math.max(1, Math.round(r.width)); S.H = Math.max(1, Math.round(r.height)); S.dpr = dpr;
    cv.width = S.PW = Math.round(S.W * dpr); cv.height = S.PH = Math.round(S.H * dpr);
    if (def.sim.gl) { S.gl = S.gl || cv.getContext('webgl', { preserveDrawingBuffer: true, antialias: false }); if (S.gl) S.gl.viewport(0, 0, S.PW, S.PH); }
    else { S.ctx = cv.getContext('2d'); S.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  }
  function fail(e) { dead = true; console.error('[atlas sim ' + def.id + ']', e); cap.textContent = 'Simulation error: ' + (e && e.message || e); }
  function restart(same) {
    clearHold(); thSame = 0; thPrev = -1; if (dead && !def.sim) return; dead = false; S.t = 0; S.n = 0; S.done = false; S.data = {}; S.rand = U.rng(window.ATLAS_FIXSEED || (run = same ? run : seed++));
    size();
    if (S.ctx) { S.ctx.save(); S.ctx.setTransform(1, 0, 0, 1, 0, 0); S.ctx.fillStyle = def.bg || '#0f1016'; S.ctx.fillRect(0, 0, S.PW, S.PH); S.ctx.restore(); }
    try { def.sim.init(S); } catch (e) { fail(e); }
    last = performance.now(); loop();
  }
  // idle detector: a sim that keeps redrawing an unchanged picture is treated as finished, so the player can say so and start a new run
  const th = document.createElement('canvas'); th.width = 48; th.height = 30; const thx = th.getContext('2d', { willReadFrequently: true });
  let thPrev = -1, thSame = 0;
  function idleCheck() {
    if (S.n % 15 !== 0 || def.noIdle) return false;
    try { thx.clearRect(0, 0, 48, 30); thx.drawImage(cv, 0, 0, 48, 30); const d = thx.getImageData(0, 0, 48, 30).data; let h = 0; for (let i = 0; i < d.length; i++) h = (h * 31 + d[i]) >>> 0;
      if (h === thPrev) thSame++; else { thSame = 0; thPrev = h; } } catch (e) { return false; }
    return thSame >= 4;
  }
  function tick(now) {
    raf = 0; if (dead) return;
    S.dt = Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now; S.t += S.dt;
    try { const r = def.sim.frame(S); S.n++; if (r === false || idleCheck()) { S.done = true; thSame = 0; thPrev = -1; if (running) armHold(); else { pb().textContent = 'Replay'; rp().textContent = 'run finished'; } } } catch (e) { fail(e); return; }
    loop();
  }
  function loop() { if (!raf && running && visible && !S.done && !dead && !document.hidden) raf = requestAnimationFrame(tick); }
  sp.onclick = e => {
    const a = e.target.dataset.a; if (!a) return;
    if (a === 'play') { if (S.done) { if (hold) { clearHold(); running = false; e.target.textContent = 'Replay'; rp().textContent = 'run finished'; return; } running = true; e.target.textContent = 'Pause'; tourStep(); restart(); return; } running = !running; if (!running && raf) { cancelAnimationFrame(raf); raf = 0; } e.target.textContent = running ? 'Pause' : 'Play'; last = performance.now(); loop(); }
    if (a === 'step') { clearHold(); running = false; sp.querySelector('[data-a=play]').textContent = 'Play'; S.done = false; tick(performance.now()); }
    if (a === 'link') { share(e.target); return; }
    if (a === 'reset') { S.done = false; running = true; sp.querySelector('[data-a=play]').textContent = 'Pause'; restart(); }
  };
  function share(b) {                                              // the address bar gets the link too, for a browser that does not permit copying
    const g = new URLSearchParams(); (def.controls || []).forEach(c => g.set(c.k, p[c.k])); g.set('run', run);
    const h = Link.pack(STAND ? '' : 't' + def.id.replace('.', '-'), g.toString()); try { history.replaceState(null, '', '#' + h); } catch (e) {}
    const url = Link.url(h), say = s => { b.textContent = s; clearTimeout(b.t); b.t = setTimeout(() => { b.textContent = 'Copy link'; }, 2500); };
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => say('Link copied'), () => say('Link is in the address bar'));
  }
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; last = performance.now(); loop(); });
  io.observe(fig);
  let lastW = 0;
  const ro = new ResizeObserver(() => { const w = Math.round(fig.getBoundingClientRect().width); if (w && Math.abs(w - lastW) > 2) { const first = !lastW; lastW = w; if (first) restart(); else { clearTimeout(ro.t); ro.t = setTimeout(() => restart(true), 200); } } });
  ro.observe(fig);
  document.addEventListener('visibilitychange', () => { last = performance.now(); loop(); });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches && !def.motionOK) { running = false; setTimeout(() => { sp.querySelector('[data-a=play]').textContent = 'Play'; }, 0); }
  return { stop() { clearHold(); dead = true; io.disconnect(); ro.disconnect(); if (raf) cancelAnimationFrame(raf); }, S };
}
A.mountSim = mountSim;

/* ---------------- the necklace: the atlas's own attractor ---------------- */
// child k (0..9) of disc (x,y,r): centre at angle -pi/2 + 2pi k/10, distance r(1-RHO), radius r*RHO
const childOf = (x, y, r, k) => { const a = -Math.PI / 2 + 2 * Math.PI * k / 10; return [x + r * (1 - RHO) * Math.cos(a), y + r * (1 - RHO) * Math.sin(a), r * RHO]; };
A.childOf = childOf;
function drawNecklace(ctx, W, H, cam, opt = {}) {
  const R0 = Math.min(W, H) / 2 * 0.95, z = cam.z * R0;
  const sx = x => W / 2 + (x - cam.x) * z, sy = y => H / 2 + (y - cam.y) * z;
  const dark = opt.dark;
  ctx.clearRect(0, 0, W, H);
  const hl = opt.highlight || [];
  function rec(x, y, r, depth, path) {
    const X = sx(x), Y = sy(y), Rr = r * z;
    if (X + Rr < 0 || X - Rr > W || Y + Rr < 0 || Y - Rr > H) return;
    if (Rr < 0.9) { if (depth > 0) { ctx.fillStyle = hue(path[0]); ctx.fillRect(X - .5, Y - .5, 1, 1); } return; }
    const d = path[0];
    const onPath = hl.length && path.every((v, i) => hl[i] === v) && path.length <= hl.length;
    if (depth === 0) { ctx.beginPath(); ctx.arc(X, Y, Rr, 0, 7); ctx.strokeStyle = dark ? 'rgba(255,255,255,.25)' : 'rgba(0,0,0,.25)'; ctx.lineWidth = 1; ctx.stroke(); }
    else {
      ctx.beginPath(); ctx.arc(X, Y, Rr, 0, 7);
      const a = depth === 1 ? .16 : depth === 2 ? .12 : .1;
      ctx.globalAlpha = (opt.focus && path[0] !== opt.focus) ? a * .3 : (onPath ? .55 : a);
      ctx.fillStyle = hue(d); ctx.fill(); ctx.globalAlpha = (opt.focus && path[0] !== opt.focus) ? .25 : 1;
      ctx.strokeStyle = hue(d); ctx.lineWidth = onPath ? 2.2 : (depth === 1 ? 1.4 : .8); ctx.stroke(); ctx.globalAlpha = 1;
    }
    if (depth < (opt.maxDepth || 6)) for (let k = 0; k < 10; k++) { const c = childOf(x, y, r, k); rec(c[0], c[1], c[2], depth + 1, depth === 0 ? [k + 1] : path.concat(k + 1)); }
  }
  rec(0, 0, 1, 0, []);
  return { sx, sy, z };
}
// screen point -> address [d] or [d,t] at given depth
function hitNecklace(px, py, W, H, cam, depth) {
  const R0 = Math.min(W, H) / 2 * 0.95, z = cam.z * R0;
  const wx = (px - W / 2) / z + cam.x, wy = (py - H / 2) / z + cam.y;
  let x = 0, y = 0, r = 1; const path = [];
  for (let l = 0; l < depth; l++) {
    let found = -1;
    for (let k = 0; k < 10; k++) { const c = childOf(x, y, r, k); if ((wx - c[0]) ** 2 + (wy - c[1]) ** 2 <= c[2] ** 2) { found = k; x = c[0]; y = c[1]; r = c[2]; break; } }
    if (found < 0) return path.length ? path : null;
    path.push(found + 1);
  }
  return path;
}
const camFor = path => { let x = 0, y = 0, r = 1; for (const k of path) [x, y, r] = childOf(x, y, r, k - 1); return { x, y, z: 1 / r }; };

/* ---------------- views ---------------- */
let cleanup = [];
const app = () => $('#app');
const isDark = () => { const t = document.documentElement.dataset.theme; return t === 'dark' || (t !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches); };
let hero = null;   // persistent hero canvas state for zoom transitions
function heroCanvas(fig, path) {
  const cv = document.createElement('canvas'); fig.appendChild(cv);
  const tip = document.createElement('div'); tip.className = 'tip'; document.body.appendChild(tip);
  const st = { cam: hero ? { ...hero.cam } : { x: 0, y: 0, z: 1 }, target: camFor(path), path, raf: 0, hover: null };
  hero = st;
  function draw() {
    const r = fig.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = r.width * dpr; cv.height = r.height * dpr;
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const W = r.width, H = r.height;
    const m = drawNecklace(ctx, W, H, st.cam, { dark: isDark(), focus: path[0], highlight: st.hover || [], maxDepth: 7 });
    // labels
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const ink = isDark() ? '#e9e9ee' : '#15161a';
    if (path.length === 0) {
      for (let d = 1; d <= 10; d++) { const c = childOf(0, 0, 1, d - 1); const X = m.sx(c[0]), Y = m.sy(c[1]), R = c[2] * m.z;
        ctx.fillStyle = ink; ctx.font = `800 ${Math.max(14, R * .42)}px Archivo, Arial, sans-serif`; ctx.fillText(d, X, Y); }
      ctx.font = `700 ${Math.max(13, m.z * .09)}px Archivo, Arial, sans-serif`; ctx.fillStyle = ink;
      ctx.fillText('100 research plates', m.sx(0), m.sy(-0.16));
      ctx.fillStyle = hue(12); ctx.globalAlpha = .18; ctx.beginPath(); ctx.arc(m.sx(0), m.sy(0.2), m.z * 0.2, 0, 7); ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = hue(12); ctx.lineWidth = st.hoverC ? 2.4 : 1.4; ctx.stroke();
      { const R = m.z * .2, line = (t, y, bold, max) => { ctx.font = `${bold} ${max}px Archivo, Arial, sans-serif`; const k = Math.min(1, R * 1.65 / ctx.measureText(t).width); ctx.font = `${bold} ${max * k}px Archivo, Arial, sans-serif`; ctx.fillText(t, m.sx(0), m.sy(y)); };   // the words must stay inside the disc
        ctx.fillStyle = ink; if (R < 50) { line('Everyday', .16, 700, 13); line('wing', .24, 700, 13); } else { line('Everyday wing', .17, 700, Math.max(12, m.z * .055)); line('Start here', .24, 400, Math.max(11, m.z * .042)); } }
      ctx.font = `700 ${Math.max(13, m.z * .09)}px Archivo, Arial, sans-serif`; ctx.font = `${Math.max(11, m.z * .05)}px Newsreader, Georgia, serif`; ctx.fillStyle = isDark() ? '#a2a6b3' : '#5b5f6b';
      ctx.fillText('dim = ln 10 / ln(2+√5) ≈ ' + A.DIM.toFixed(4), m.sx(0), m.sy(-0.07));
    } else if (path.length === 1) {
      const d = path[0];
      for (let t = 1; t <= 10; t++) { let [x, y, rr] = childOf(0, 0, 1, d - 1); [x, y, rr] = childOf(x, y, rr, t - 1);
        const X = m.sx(x), Y = m.sy(y), R = rr * m.z; const id = d + '.' + t; const has = !!A.topics[id];
        ctx.fillStyle = isDark() ? 'rgba(13,14,18,.78)' : 'rgba(255,255,255,.82)'; ctx.beginPath(); ctx.arc(X, Y, R * .62, 0, 7); ctx.fill();
        ctx.fillStyle = ink; ctx.font = `800 ${Math.max(12, R * .2)}px Archivo, Arial, sans-serif`; ctx.fillText(id, X, Y - R * .22);
        const words = titleOf(id).split(' '); const lines = []; let cur = '';
        ctx.font = `600 ${Math.max(9, R * .095)}px Archivo, Arial, sans-serif`;
        for (const w of words) { const tst = cur ? cur + ' ' + w : w; if (ctx.measureText(tst).width > R * 1.05 && cur) { lines.push(cur); cur = w; } else cur = tst; }
        lines.push(cur); lines.slice(0, 4).forEach((l, i) => ctx.fillText(l, X, Y + R * .02 + i * R * .12));
        if (!has) { ctx.fillStyle = isDark() ? '#a2a6b3' : '#5b5f6b'; ctx.fillText('in preparation', X, Y + R * .52); }
      }
      const c = childOf(0, 0, 1, d - 1);
      ctx.fillStyle = ink; ctx.font = `800 ${Math.max(14, c[2] * m.z * .075)}px Archivo, Arial, sans-serif`; ctx.fillText('Domain ' + d, m.sx(c[0]), m.sy(c[1]) - c[2] * m.z * .07);
      ctx.font = `600 ${Math.max(12, c[2] * m.z * .05)}px Archivo, Arial, sans-serif`; ctx.fillText(A.roster[d - 1].name, m.sx(c[0]), m.sy(c[1]) + c[2] * m.z * .03);
    }
  }
  function anim() {
    const c = st.cam, t = st.target; const k = 0.14;
    c.x += (t.x - c.x) * k; c.y += (t.y - c.y) * k; c.z *= Math.pow(t.z / c.z, k);
    const done = Math.abs(t.x - c.x) < 1e-4 && Math.abs(t.y - c.y) < 1e-4 && Math.abs(Math.log(t.z / c.z)) < 1e-3;
    if (done) Object.assign(c, t);
    draw(); if (!done) st.raf = requestAnimationFrame(anim); else st.raf = 0;
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) Object.assign(st.cam, st.target);
  anim();
  const depth = path.length + 1;
  cv.style.cursor = 'pointer';
  cv.onmousemove = e => { const r = cv.getBoundingClientRect(); const h = hitNecklace(e.clientX - r.left, e.clientY - r.top, r.width, r.height, st.cam, depth);
    const ok = h && h.length === depth && (path.length === 0 || h[0] === path[0]);
    const key = ok ? h.join('.') : ''; if (key !== (st.hover || []).join('.')) { st.hover = ok ? h : null; if (!st.raf) draw(); }
    if (ok) { tip.style.display = 'block'; tip.style.left = (e.clientX + 14) + 'px'; tip.style.top = (e.clientY + 10) + 'px'; tip.textContent = depth === 1 ? h[0] + '. ' + A.roster[h[0] - 1].name : h.join('.') + '  ' + titleOf(h.join('.')); } else tip.style.display = 'none'; };
  cv.onmouseleave = () => { tip.style.display = 'none'; st.hover = null; if (!st.raf) draw(); };
  const inCentre = e => { if (path.length) return false; const r = cv.getBoundingClientRect(), R0 = Math.min(r.width, r.height) / 2 * 0.95 * st.cam.z, wx = (e.clientX - r.left - r.width / 2) / R0 + st.cam.x, wy = (e.clientY - r.top - r.height / 2) / R0 + st.cam.y; return wx * wx + (wy - 0.2) ** 2 < 0.04; };
  cv.addEventListener('mousemove', e => { const c = inCentre(e); if (c !== !!st.hoverC) { st.hoverC = c; if (!st.raf) draw(); } });
  cv.onclick = e => { if (inCentre(e)) { location.hash = 'everyday'; return; } const r = cv.getBoundingClientRect(); const h = hitNecklace(e.clientX - r.left, e.clientY - r.top, r.width, r.height, st.cam, depth);
    if (h && h.length === depth && (path.length === 0 || h[0] === path[0])) location.hash = depth === 1 ? 'd' + h[0] : 't' + h.join('-');
    else if (path.length && (!h || h[0] !== path[0])) location.hash = ''; };
  const ro = new ResizeObserver(() => { if (!st.raf) draw(); }); ro.observe(fig);
  cleanup.push(() => { ro.disconnect(); tip.remove(); if (st.raf) cancelAnimationFrame(st.raf); });
}
// the everyday wing: a ring of room discs, each holding the same ring of ten plate discs
function drawWing(ctx, W, H, opt = {}) {
  const R0 = Math.min(W, H) / 2 * 0.95, sx = x => W / 2 + x * R0, sy = y => H / 2 + y * R0, hl = opt.highlight || [];
  ctx.clearRect(0, 0, W, H); ctx.beginPath(); ctx.arc(sx(0), sy(0), R0, 0, 7); ctx.strokeStyle = opt.dark ? 'rgba(255,255,255,.25)' : 'rgba(0,0,0,.25)'; ctx.lineWidth = 1; ctx.stroke();
  const out = [];
  for (let k = 0, n = NWING(); k < n; k++) { const d = 11 + k, [x, y, r] = roomOf(k), on = hl[0] === d || opt.hover === d;
    ctx.beginPath(); ctx.arc(sx(x), sy(y), r * R0, 0, 7); ctx.globalAlpha = on ? .4 : .16; ctx.fillStyle = hue(d); ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = hue(d); ctx.lineWidth = on ? 2.2 : 1.4; ctx.stroke();
    for (let t = 0; t < 10; t++) { const c = childOf(x, y, r, t), onT = on && hl[1] === t + 1; ctx.beginPath(); ctx.arc(sx(c[0]), sy(c[1]), c[2] * R0, 0, 7); ctx.globalAlpha = onT ? .75 : .2; ctx.fillStyle = hue(d); ctx.fill(); ctx.globalAlpha = 1; ctx.lineWidth = onT ? 2 : .8; ctx.stroke(); }
    out.push({ d, X: sx(x), Y: sy(y), R: r * R0 }); }
  return out;
}
function miniMap(el, id) {
  if (WING(+id.split('.')[0])) { const cv = document.createElement('canvas'); el.appendChild(cv); cv.style.width = '100%'; cv.style.height = '100%';
    const draw = () => { const r = el.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1); cv.width = r.width * dpr; cv.height = r.height * dpr; const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); drawWing(ctx, r.width, r.height, { dark: isDark(), highlight: id.split('.').map(Number) }); };
    draw(); const ro = new ResizeObserver(draw); ro.observe(el); cleanup.push(() => ro.disconnect()); cv.title = 'Plate ' + id + ' in the everyday wing'; cv.style.cursor = 'pointer'; cv.onclick = () => { location.href = atlasLink('d' + id.split('.')[0]); }; return; }
  const cv = document.createElement('canvas'); el.appendChild(cv); cv.style.width = '100%'; cv.style.height = '100%';
  const draw = () => { const r = el.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1); cv.width = r.width * dpr; cv.height = r.height * dpr;
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); drawNecklace(ctx, r.width, r.height, { x: 0, y: 0, z: 1 }, { dark: isDark(), highlight: id.split('.').map(Number), maxDepth: 3 }); };
  draw(); const ro = new ResizeObserver(draw); ro.observe(el); cleanup.push(() => ro.disconnect());
  cv.title = 'Address ' + id + ' in the atlas attractor: domain disc, then topic disc'; cv.style.cursor = 'pointer';
  cv.onclick = () => { location.href = atlasLink('d' + id.split('.')[0]); };
}
const STATUS = { theorem: 'Proved theorem', conjecture: 'Open conjecture', empirical: 'Empirical scaling', contested: 'Contested claim', speculative: 'Speculative', mixed: 'Mixed: proved and open parts' };
A.STATUS = STATUS;
const badge = s => `<span class="badge st-${esc(s)}">${esc(STATUS[s] || s)}</span>`;
const SECTIONS = [['plain', 'In plain words'], ['claim', 'The claim'], ['math', 'Mathematics'], ['sim', 'What the simulation computes'], ['caveats', 'Status, evidence and caveats'], ['uses', 'Practical uses'], ['frontier', 'Frontier'], ['build', 'Solo build']];
const VERDICT = { yes: 'Yes', partly: 'Partly', no: 'No', model: 'Only as a model' };
A.SECTIONS = SECTIONS;
function topicView(id, query) {
  const def = A.topics[id]; const [d, t] = id.split('.').map(Number); const dom = A.roster[d - 1];
  if (def && A.USES[id] && def.sections && !def.sections.uses) def.sections.uses = A.USES[id];
  const ids = allTopics().map(o => o.id), ix = ids.indexOf(id), prev = ix > 0 ? ids[ix - 1] : null, next = ix < ids.length - 1 ? ids[ix + 1] : null;
  const crumbDom = WING(d) ? `<a href="${atlasLink('everyday')}">Everyday fractals</a><span>/</span>` : '';
  document.title = id + ' ' + titleOf(id) + ' | Fractal atlas';
  if (!def) { app().innerHTML = `<main><div class="plate-head"><div><div class="crumb"><a href="${atlasLink('')}">Atlas</a>/<a href="${atlasLink('d' + d)}">${d}. ${esc(dom.name)}</a></div><h1>${id} ${esc(titleOf(id))}</h1><p class="hook">${esc(dom.topics[t - 1][2])}</p><p class="small">This plate is in preparation.</p></div></div></main>`; return; }
  const dim = def.dim ? `<span>Dimension: ${def.dim.text ? def.dim.text : (def.dim.value != null ? (def.dim.approx ? '≈ ' : '') + def.dim.value : '')}</span>` : '';
  const kin = (def.kin || []).filter(k => A.roster[k.split('.')[0] - 1]);
  app().innerHTML = `<main>
  <div class="plate-head"><div>
    <div class="crumb"><a href="${atlasLink('')}">Atlas</a><span>/</span>${crumbDom}<a href="${atlasLink('d' + d)}"><span class="dot" style="background:${hue(d)}"></span>${d}. ${esc(dom.name)}</a><span>/</span><span>${id}</span></div>
    <h1 style="margin-top:10px">${esc(def.title)}</h1>
    <p class="hook">${def.hook}</p>
    ${def.verdict ? `<div class="verdict v-${esc(def.verdict.answer)}"><b>Is it fractal? ${esc(VERDICT[def.verdict.answer] || def.verdict.answer)}.</b> ${def.verdict.text}</div>` : ''}
    ${A.WORLDS[id] ? `<p class="go3d"><a class="btn on" href="${STAND ? '../' : ''}worlds/index.html#${A.WORLDS[id][0]}">Walk inside it in 3D: ${esc(A.WORLDS[id][1])}</a></p>` : ''}
    <div class="meta">${badge(def.status)}<span>${def.statusNote || ''}</span>${dim}</div>
  </div><div class="mini" id="mini"></div></div>
  <div id="simhost"></div>
  <nav class="toc" aria-label="Sections">${SECTIONS.filter(s => def.sections && def.sections[s[0]]).map(s => `<a href="#" data-s="${s[0]}">${s[1]}</a>`).join('')}<a href="#" data-s="sources">Sources</a></nav>
  <div class="body"><article class="col">
    ${SECTIONS.filter(s => def.sections && def.sections[s[0]]).map(s => `<section id="s-${s[0]}"><h2>${s[1]}</h2>${def.sections[s[0]]}</section>`).join('')}
    <section id="s-sources"><h2>Sources</h2><ol class="src">${(def.sources || []).map(s => `<li>${esc(s.t)}${s.u ? ` <a href="${esc(s.u)}" rel="noopener">${esc(s.u.replace(/^https?:\/\//, '').slice(0, 60))}</a>` : ''}${s.note ? ` <span class="small">(${esc(s.note)})</span>` : ''}</li>`).join('')}</ol></section>
  </article>
  <aside class="aside">
    <h3>Why this plate</h3><p>${esc(dom.topics[t - 1][2])}</p>
    ${kin.length ? `<h3>Kin across the atlas</h3>${kin.map(k => `<a href="${link(k)}"><span class="dot" style="background:${hue(+k.split('.')[0])}"></span>${k} ${esc(titleOf(k))}</a>`).join('')}` : ''}
    <h3>${WING(d) ? 'Same room' : 'Same domain'}</h3>${dom.topics.map((x, i) => `<a href="${link(d + '.' + (i + 1))}"${i + 1 === t ? ' style="color:var(--ink);font-weight:700"' : ''}>${d}.${i + 1} ${esc(x[1])}</a>`).join('')}
  </aside></div>
  <div class="nav2">${prev ? `<a href="${link(prev)}">← ${prev} ${esc(titleOf(prev))}</a>` : '<span></span>'}${next ? `<a href="${link(next)}">${next} ${esc(titleOf(next))} →</a>` : ''}</div>
  ${STAND ? `<p class="foot">Standalone plate ${id} of the Fractal atlas. This file runs on its own; the whole atlas is <a href="../index.html#t${id.replace('.', '-')}">index.html</a>.</p>` : ''}
  </main>`;
  app().querySelector('.toc').onclick = e => { const s = e.target.dataset.s; if (s) { e.preventDefault(); document.getElementById('s-' + s).scrollIntoView({ behavior: 'smooth' }); } };
  miniMap($('#mini'), id);
  const sim = mountSim(def, $('#simhost'), query); cleanup.push(() => sim.stop());
  window.scrollTo(0, 0);
}
const REPO = 'https://github.com/az9713/fractal-atlas';
function tally() { const n = k => Object.values(A.topics).filter(t => t.verdict && t.verdict.answer === k).length; return `Only ${n('yes')} get a plain yes: ${n('partly')} are partly fractal, ${n('no')} are not, and ${n('model')} are fractal only as a model.`; }
function homeView() {
  document.title = 'Step inside a fractal | Fractal atlas'; const nw = Object.keys(A.WORLDS).length;
  app().innerHTML = `<main>
  <section class="open"><div>
    <h1>Step inside a fractal</h1>
    <p>${nw} worlds in 3D to walk, fly and explore. Free, in your browser, with nothing to install.</p>
    <p class="start"><a class="btn on" href="worlds/index.html#trail-grand">Start the grand tour (${TRAILS[0].min} min)</a> <a class="btn" href="worlds/index.html">See all ${nw} worlds</a> <a class="btn" href="worlds/index.html#surprise">Surprise me</a></p>
  </div></section>
  <h2 style="margin:28px 0 12px">Guided tours in 3D</h2>
  <div class="tours">${TRAILS.map(t => `<a href="worlds/index.html#trail-${t.id}"><img src="worlds/posters/${t.pic}.jpg" alt="" loading="lazy"><span><b>${esc(t.title)}</b>${esc(t.line)}</span><em>${t.w.length} worlds, ${t.min} min</em></a>`).join('')}</div>
  <h2 style="margin:40px 0 8px">Is it really a fractal?</h2>
  <p class="lede">${NEVERY()} everyday things, tested: cauliflower, coastlines, crumpled paper, your own heartbeat. ${tally()} <a href="#everyday">See the ${NEVERY()} verdicts</a></p>
  <div class="dgrid ten">${A.roster.filter(r => WING(r.d)).map(r => `<a class="dcell" href="#d${r.d}"><b><span class="dot" style="background:${hue(r.d)}"></span>${esc(r.name)}</b><span>${esc(r.blurb)}</span></a>`).join('')}</div>
  <section class="hero"><div class="fig" id="hero"></div><div>
    <h2 style="margin-top:0">${NALL()} fractals and lookalikes, on a map that is itself a fractal</h2>
    <p class="lede">The outer ring holds one hundred lesser-known fractals from pure mathematics to cosmology, finance and machine learning. Each has its mathematics, a live simulation, the status of the evidence and a project to build. Click a disc to zoom in.</p>
    <p>The map is the attractor of ten similitudes, each shrinking the disc by √5−2 into a ring of tangent discs. Domain <i>d</i> is disc <i>f<sub>d</sub></i>(D); topic <i>t</i> of that domain is <i>f<sub>d</sub></i>(<i>f<sub>t</sub></i>(D)); a topic's address is its IFS address. The open set condition holds, so the atlas has Hausdorff dimension ln 10 / ln(2+√5) = ln 10 / (3 ln φ) ≈ ${A.DIM.toFixed(4)}.</p>
    <div class="lenses"><a class="btn" href="worlds/index.html">${Object.keys(A.WORLDS).length} worlds in 3D</a><a class="btn" href="#index">All ${NALL()} plates</a><a class="btn" href="#ladder">Dimension ladder</a></div>
  </div></section>
  <h2 style="margin:24px 0 8px">The research atlas: ten domains</h2>
  <div class="dgrid ten">${A.roster.filter(r => !WING(r.d)).map(r => `<a class="dcell" href="#d${r.d}"><b><span class="dot" style="background:${hue(r.d)}"></span>${r.d}. ${esc(r.name)}</b><span>${esc(r.blurb)}</span></a>`).join('')}</div>
  ${statusStrip()}
  <p class="foot">Status colours: ${Object.keys(STATUS).map(badge).join(' ')}</p>
  </main>`;
  heroCanvas($('#hero'), []);
}
function aboutView() {
  document.title = 'About | Fractal atlas'; const n = Object.values(A.topics).reduce((v, t) => v + (t.sources || []).length, 0);
  app().innerHTML = `<main><div class="doc"><h1 style="margin:28px 0 12px">About the Fractal atlas</h1>
  <p class="lede">People call many things fractals. This atlas asks what was measured, over which range of sizes, and whether the word fits.</p>
  <h2>Who made it</h2>
  <p>The atlas is a project of <a href="${REPO}">az9713</a>. Claude, an AI model made by Anthropic, wrote most of the text, the simulations and the 3D worlds, following the maker's directions and reviews. It is not a product of Anthropic.</p>
  <h2>What was checked</h2>
  <ul><li>Every plate was run in a browser and its controls were tested.</li>
  <li>Every DOI and arXiv link was compared with the publisher records for title, authors and year in December 2026.</li></ul>
  <h2>What was not checked</h2>
  <ul><li>No expert in each field has reviewed the plates.</li>
  <li>Nobody has confirmed that each of the ${n.toLocaleString('en')} sources supports the sentence that cites it. Some sources have no link, and those were not compared with any record.</li>
  <li>The simulations are models. A number that you measure here describes the model, not the real object, unless the plate says otherwise.</li></ul>
  <h2>Found a mistake?</h2>
  <p>Please <a href="${REPO}/issues">report it on GitHub</a> with the plate number. Corrections are very welcome.</p>
  <h2>Use it</h2>
  <p>Everything here, code, text and pictures, is free to use, change and share under the <a href="${REPO}/blob/main/LICENSE">MIT licence</a>. Keep the copyright line and the licence text with your copy. The 3D worlds use three.js, which also has the MIT licence.</p>
  <p>Curious how the topics were chosen? Read <a href="#topics">the case for each topic</a>.</p></div></main>`; window.scrollTo(0, 0);
}
function statusStrip() {
  const c = {}; let n = 0; Object.values(A.topics).forEach(t => { c[t.status] = (c[t.status] || 0) + 1; n++; });
  return `<p class="small">${n} plates: ${Object.entries(c).map(([k, v]) => `${v} ${esc((STATUS[k] || k).toLowerCase())}`).join(', ')}.</p>`;
}
function wingCanvas(fig, path) {
  const cv = document.createElement('canvas'); fig.appendChild(cv); cv.style.width = '100%'; cv.style.height = '100%'; cv.style.cursor = 'pointer'; let hov = null, rooms = [];
  const draw = () => { const r = fig.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1); cv.width = r.width * dpr; cv.height = r.height * dpr; const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rooms = drawWing(ctx, r.width, r.height, { dark: isDark(), highlight: path, hover: hov }); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = isDark() ? '#e9e9ee' : '#15161a';
    rooms.forEach(o => { ctx.font = `700 ${Math.max(11, o.R * .14)}px Archivo, Arial, sans-serif`; const w = A.roster[o.d - 1].name.split(' '); const l1 = w.slice(0, Math.ceil(w.length / 2)).join(' '), l2 = w.slice(Math.ceil(w.length / 2)).join(' '); ctx.fillText(l1, o.X, o.Y - o.R * .08); ctx.fillText(l2, o.X, o.Y + o.R * .1); });
    ctx.font = `700 ${Math.max(12, Math.min(r.width, r.height) * .04)}px Archivo, Arial, sans-serif`; ctx.fillText('Everyday wing', r.width / 2, r.height / 2); };
  const at = e => { const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; const o = rooms.find(o => (x - o.X) ** 2 + (y - o.Y) ** 2 < o.R * o.R); return o ? o.d : null; };
  cv.onmousemove = e => { const h = at(e); if (h !== hov) { hov = h; draw(); } };
  cv.onclick = e => { const h = at(e); if (h) location.hash = 'd' + h; };
  draw(); const ro = new ResizeObserver(draw); ro.observe(fig); cleanup.push(() => ro.disconnect());
}
function everydayView() {
  document.title = 'Everyday fractals | Fractal atlas';
  const rooms = A.roster.filter(r => WING(r.d));
  app().innerHTML = `<main>
  <section class="hero"><div class="fig" id="hero"></div><div>
    <div class="crumb"><a href="#">Atlas</a><span>/</span><span>Everyday fractals</span></div>
    <h1 style="margin-top:10px">Everyday fractals</h1>
    <p class="lede">${NEVERY()} things you can see, touch or hear. Each plate opens with a plain answer to one question, <i>is it really fractal?</i>, then gives the evidence, a live simulation, the mathematics for those who want it, and an honest note on practical uses.</p>
    <p>A fractal here means something whose irregular detail repeats over many scales, so that a ruler, a box count or a power spectrum gives a non-integer exponent across at least a decade or two of sizes. Real objects only do this between a smallest and a largest scale. Several plates answer <b>no</b>: things that are self-similar or spiral-shaped but not fractal are as instructive as the ones that are.</p>
    <p class="small">The wing sits in the empty centre of the research atlas's ring. It is a ring of ${NWING()} rooms, each holding the same ring of ten plates${NWING() === 10 ? ': the same shape as the research atlas around it, so the atlas repeats itself in its own centre' : ''}.</p>
  </div></section>
  ${rooms.map(r => `<h2 style="margin:26px 0 6px"><span class="dot" style="background:${hue(r.d)}"></span> <a href="#d${r.d}">${esc(r.name)}</a></h2><p class="small">${esc(r.blurb)}</p>
  <div class="dgrid">${r.topics.map((x, i) => { const id = r.d + '.' + (i + 1), T = A.topics[id]; return `<a class="dcell" href="#t${r.d}-${i + 1}"><b>${esc(x[1])}</b><span>${T && T.verdict ? `<span class="vchip v-${esc(T.verdict.answer)}">${esc(VERDICT[T.verdict.answer] || '')}</span> ` : ''}${esc(x[2])}</span></a>`; }).join('')}</div>`).join('')}
  </main>`;
  wingCanvas($('#hero'), []);
  window.scrollTo(0, 0);
}
function roomView(d) {
  const r = A.roster[d - 1]; document.title = r.name + ' | Everyday fractals';
  const wing = A.roster.filter(x => WING(x.d)), i = wing.indexOf(r);
  app().innerHTML = `<main>
  <section class="hero"><div class="fig" id="hero"></div><div>
    <div class="crumb"><a href="#">Atlas</a><span>/</span><a href="#everyday">Everyday fractals</a><span>/</span><span>${esc(r.name)}</span></div>
    <h1 style="margin-top:10px"><span class="dot" style="background:${hue(d)};width:18px;height:18px"></span>${esc(r.name)}</h1>
    <p class="lede">${esc(r.blurb)}</p>
  </div></section>
  <div class="dgrid">${r.topics.map((x, k) => { const id = d + '.' + (k + 1), T = A.topics[id]; return `<a class="dcell" href="#t${d}-${k + 1}"><b>${esc(x[1])}</b><span>${T && T.verdict ? `<span class="vchip v-${esc(T.verdict.answer)}">Is it fractal? ${esc(VERDICT[T.verdict.answer] || '')}</span> ` : ''}${esc(x[2])}</span></a>`; }).join('')}</div>
  <div class="nav2">${i > 0 ? `<a href="#d${wing[i - 1].d}">← ${esc(wing[i - 1].name)}</a>` : '<a href="#everyday">← Everyday wing</a>'}${i < wing.length - 1 ? `<a href="#d${wing[i + 1].d}">${esc(wing[i + 1].name)} →</a>` : ''}</div></main>`;
  wingCanvas($('#hero'), [d]);
  window.scrollTo(0, 0);
}
function domainView(d) {
  if (WING(d)) return roomView(d);
  const r = A.roster[d - 1]; document.title = d + '. ' + r.name + ' | Fractal atlas';
  app().innerHTML = `<main>
  <section class="hero"><div class="fig" id="hero"></div><div>
    <div class="crumb"><a href="#">Atlas</a><span>/</span><span>${d}</span></div>
    <h1 style="margin-top:10px"><span class="dot" style="background:${hue(d)};width:18px;height:18px"></span>${esc(r.name)}</h1>
    <p class="lede">${esc(r.blurb)}</p>
    <p class="small">You are inside disc f<sub>${d}</sub>(D). It contains the same ring of ten discs as the whole atlas: each is a plate. Click outside the domain to zoom back out.</p>
  </div></section>
  <div class="dgrid">${r.topics.map((x, i) => { const id = d + '.' + (i + 1), T = A.topics[id]; return `<a class="dcell" href="#t${d}-${i + 1}"><b>${id} ${esc(x[1])}</b><span>${T ? badge(T.status) + ' ' : ''}${esc(x[2])}</span></a>`; }).join('')}</div>
  <div class="nav2">${d > 1 ? `<a href="#d${d - 1}">← ${d - 1}. ${esc(A.roster[d - 2].name)}</a>` : '<span></span>'}${d < 10 ? `<a href="#d${d + 1}">${d + 1}. ${esc(A.roster[d].name)} →</a>` : ''}</div></main>`;
  heroCanvas($('#hero'), [d]);
  window.scrollTo(0, 0);
}
function allTopics() { const out = []; A.roster.forEach(r => r.topics.forEach((x, i) => { const id = r.d + '.' + (i + 1); out.push({ id, d: r.d, title: x[1], why: x[2], T: A.topics[id] }); })); return out; }
function indexView() {
  document.title = 'All plates | Fractal atlas';
  app().innerHTML = `<main class="doc" style="max-width:1240px"><h1 style="margin:28px 0 8px">All ${allTopics().length} plates</h1>
  <p class="small">Filter by words, domain or the status of the claim. Status separates proved theorems from conjectures, empirical scaling laws, contested claims and speculation.</p>
  <div class="filters"><input id="q" type="search" placeholder="Filter: e.g. SLE, turbulence, 4D" aria-label="Filter plates">${['all', ...Object.keys(STATUS)].map(s => `<button class="btn${s === 'all' ? ' on' : ''}" data-st="${s}">${s === 'all' ? 'All' : esc(STATUS[s])}</button>`).join('')}</div>
  <div class="scroll"><table class="stack"><thead><tr><th>Plate</th><th>Title</th><th>Status</th><th>Dimension</th><th>Why it is here</th></tr></thead><tbody id="rows"></tbody></table></div></main>`;
  let st = 'all';
  const render = () => { const q = $('#q').value.toLowerCase();
    $('#rows').innerHTML = allTopics().filter(o => (st === 'all' || (o.T && o.T.status === st)) && (!q || (o.id + ' ' + o.title + ' ' + o.why + ' ' + A.roster[o.d - 1].name + ' ' + (o.T ? (o.T.tags || []).join(' ') : '')).toLowerCase().includes(q)))
      .map(o => `<tr><td class="n"><span class="dot" style="background:${hue(o.d)}"></span>${o.id}</td><td><a href="#t${o.id.replace('.', '-')}">${esc(o.title)}</a></td><td>${o.T ? badge(o.T.status) : ''}</td><td>${o.T && o.T.dim ? (o.T.dim.text || o.T.dim.value) : ''}</td><td>${esc(o.why)}</td></tr>`).join(''); };
  $('#q').oninput = render;
  app().querySelector('.filters').onclick = e => { const s = e.target.dataset.st; if (!s) return; st = s; app().querySelectorAll('[data-st]').forEach(b => b.classList.toggle('on', b.dataset.st === s)); render(); };
  render();
}
function ladderView() {
  document.title = 'Dimension ladder | Fractal atlas';
  const items = allTopics().filter(o => o.T && o.T.dim && typeof o.T.dim.value === 'number').sort((a, b) => a.T.dim.value - b.T.dim.value);
  const max = Math.max(4, ...items.map(o => o.T.dim.hi || o.T.dim.value));
  const pct = v => (v / max * 100).toFixed(2) + '%';
  app().innerHTML = `<main class="doc" style="max-width:1240px"><h1 style="margin:28px 0 8px">The dimension ladder</h1>
  <p class="lede">Every plate with a single representative dimension, on one axis. Dot colour is the domain; a bar marks a range when the dimension depends on a parameter or is only bracketed. The atlas itself sits at ${A.DIM.toFixed(4)}.</p>
  <p class="small">Different plates use different dimensions (Hausdorff, box, correlation, spectral, Kaplan–Yorke, mass). The plate says which; comparing across kinds is suggestive, not exact.</p>
  <div class="axis"><span></span><div>${Array.from({ length: max + 1 }, (_, i) => `<span>${i}</span>`).join('')}</div><span></span></div>
  <div class="lad">${items.map(o => `<div class="lrow"><a href="#t${o.id.replace('.', '-')}">${o.id} ${esc(o.title)}</a><div class="track">${o.T.dim.lo != null ? `<b style="left:${pct(o.T.dim.lo)};width:calc(${pct(o.T.dim.hi)} - ${pct(o.T.dim.lo)});background:${hue(o.d)}"></b>` : ''}<i style="left:${pct(o.T.dim.value)};background:${hue(o.d)}"></i></div><span style="text-align:right;font-variant-numeric:tabular-nums">${o.T.dim.value.toFixed(3)}</span></div>`).join('')}
  <div class="lrow"><b>The atlas itself</b><div class="track"><i style="left:${pct(A.DIM)};background:var(--acc)"></i></div><span style="text-align:right">${A.DIM.toFixed(3)}</span></div></div></main>`;
}
/* tiny markdown for the documentation pages */
function md(src) {
  const lines = src.replace(/\r/g, '').split('\n'); let out = '', i = 0;
  const inl = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*\s][^*]*)\*/g, '<i>$1</i>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) => `<a href="${u.startsWith('#') || u.startsWith('http') ? u : '#'}">${t}</a>`);
  while (i < lines.length) {
    const l = lines[i];
    if (/^```/.test(l)) { let b = ''; i++; while (i < lines.length && !/^```/.test(lines[i])) b += lines[i++] + '\n'; i++; out += `<pre><code>${esc(b)}</code></pre>`; continue; }
    const h = l.match(/^(#{1,3})\s+(.*)/); if (h) { const n = h[1].length; out += `<h${n}${n === 1 ? ' style="margin:28px 0 12px"' : ''}>${inl(h[2])}</h${n}>`; i++; continue; }
    if (/^\s*[-*]\s+/.test(l)) { out += '<ul>'; while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) out += `<li>${inl(lines[i++].replace(/^\s*[-*]\s+/, ''))}</li>`; out += '</ul>'; continue; }
    if (/^\s*\d+\.\s+/.test(l)) { out += '<ol>'; while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) out += `<li>${inl(lines[i++].replace(/^\s*\d+\.\s+/, ''))}</li>`; out += '</ol>'; continue; }
    if (/^\|/.test(l)) { const rows = []; while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]); const cells = r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      out += '<div class="scroll"><table class="stack"><thead><tr>' + cells(rows[0]).map(c => `<th>${inl(c)}</th>`).join('') + '</tr></thead><tbody>' + rows.slice(2).map(r => '<tr>' + cells(r).map(c => `<td>${inl(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>'; continue; }
    if (!l.trim()) { i++; continue; }
    let p = l; i++; while (i < lines.length && lines[i].trim() && !/^(#|```|\s*[-*]\s|\s*\d+\.\s|\|)/.test(lines[i])) p += ' ' + lines[i++];
    out += `<p>${inl(p)}</p>`;
  }
  return out;
}
function docView(key, title) {
  document.title = title + ' | Fractal atlas';
  const src = (window.ATLAS_DOCS || {})[key] || 'Not bundled in this build.';
  app().innerHTML = `<main><div class="doc">${md(src)}</div></main>`; window.scrollTo(0, 0);
}
function route() {
  cleanup.forEach(f => f()); cleanup = [];
  const raw = location.hash.slice(1), [h, query] = Link.unpack(raw);
  if (STAND) { topicView(STAND, query); return; }
  if (h === 'worlds' || h === 'gallery' || h === 'surprise' || h.startsWith('trail-') || h.startsWith('tour-') || Object.values(A.WORLDS).some(w => w[0] === h)) { location.replace('worlds/index.html#' + (h === 'worlds' ? '' : raw)); return; }   // one address for plates and worlds
  let m;
  if (!h) homeView();
  else if ((m = h.match(/^d(\d+)$/))) domainView(+m[1]);
  else if ((m = h.match(/^t(\d+)-(\d+)$/))) topicView(m[1] + '.' + m[2], query);
  else if (h === 'index') indexView();
  else if (h === 'everyday') everydayView();
  else if (h === 'ladder') ladderView();
  else if (h === 'topics') docView('topics', 'Why these topics');
  else if (h === 'about') aboutView();
  else homeView();
}
A.start = () => {
  const top = document.createElement('header'); top.className = 'top';
  top.innerHTML = STAND ? `<a class="brand" href="../index.html">Fractal atlas</a><a href="../index.html#everyday">Everyday</a><a href="../index.html#index">All plates</a>`
    : `<a class="brand" href="#">Fractal atlas</a><button class="btn menu" aria-expanded="false" aria-controls="links">Menu</button><nav id="links"><a href="worlds/index.html">3D worlds</a><a href="#everyday">Is it a fractal?</a><a href="#index">All plates</a><a href="#ladder">Dimension ladder</a><a href="#about">About</a></nav>`;
  const mb = top.querySelector('.menu'), open = v => { top.classList.toggle('open', v); mb.setAttribute('aria-expanded', v); }; if (mb) { mb.onclick = () => open(!top.classList.contains('open')); top.querySelector('nav').onclick = () => open(false); }
  document.body.prepend(top);
  window.addEventListener('hashchange', route); route();
};
})();
