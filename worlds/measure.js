/* Box counting in a world. Put a cube around the shape, cut it into smaller and smaller boxes, and count the boxes that the surface goes through.
   If the count grows as size^(-D) over many sizes, D is the box dimension. A smooth surface gives 2. No page elements here, so node can test it. */
const Measure = {
  /* job: { lo: corner, L: cube side, base: cuts per step, depth: steps }, all in metres, and one source:
     at(x,y,z)    distance to the shape: never longer than the true distance; 0 or less inside
     pts, stride  a list of points
     height(x,z)  a landscape
     The smallest step is not reported: there the test of one box is only approximate. Larger boxes are exact unions of the smallest ones. */
  start(job) {
    const { lo, L, base: b, depth: K } = job, n = [], occ = [], N = []; for (let k = 0; k <= K; k++) { n.push(b ** k); occ.push(new Uint8Array(n[k] ** 3)); N.push(0); }
    const mark = (x, y, z) => { for (let k = K; k >= 0; k--) { const i = x + n[k] * (y + n[k] * z); if (occ[k][i]) return; occ[k][i] = 1; N[k]++; x = x / b | 0; y = y / b | 0; z = z / b | 0; } };
    const m = n[K], h = L / m, total = m ** 3; let done = 0, step;
    if (job.pts) {
      const S = job.stride || 3, all = job.pts.length / S; let i = 0; step = () => { if (i >= all) return false; const q = [0, 1, 2].map(k => Math.floor((job.pts[i * S + k] - lo[k]) / h)); if (q.every(v => v >= 0 && v < m)) mark(...q); i++; done = i / all; return true; };
    } else if (job.height) {
      let i = 0; step = () => { if (i >= m * m) return false; const x = i % m, z = i / m | 0, c = [0, 1].flatMap(a => [0, 1].map(e => job.height(lo[0] + (x + a) * h, lo[2] + (z + e) * h))), a = Math.max(0, Math.floor((Math.min(...c) - lo[1]) / h)), e = Math.min(m - 1, Math.floor((Math.max(...c) - lo[1]) / h)); for (let y = a; y <= e; y++) mark(x, y, z); i++; done = i / m / m; return true; };
    } else {
      const { at } = job, stack = [0, 0, 0, 0], R = Math.sqrt(3) / 2, o = h * .51, i = h * .499, e = h * .05;
      // the middle is free and the surface is farther than a side: go to the nearest point of the surface, and see if it is still in this box
      const corner = (X, Y, Z, d) => { let x = X, y = Y, z = Z; for (let j = 0; j < 2; j++) { const a = at(x + e, y, z) - at(x - e, y, z), b = at(x, y + e, z) - at(x, y - e, z), c = at(x, y, z + e) - at(x, y, z - e), l = Math.hypot(a, b, c); if (!(l > e * .2)) return false; x -= a / l * d; y -= b / l * d; z -= c / l * d; if (Math.max(Math.abs(x - X), Math.abs(y - Y), Math.abs(z - Z)) > i) return false; d = at(x, y, z); if (d < h * .03) return true; } return false; };
      const tip = (X, Y, Z) => { for (let c = 0; c < 8; c++) if (at(X + (c & 1 ? i : -i), Y + (c & 2 ? i : -i), Z + (c & 4 ? i : -i)) <= 0) return true; return false; };   // or a corner of the box is solid
      // the middle is solid: is a side or a corner free?
      const edge = (X, Y, Z) => { if (at(X + o, Y, Z) > 0 || at(X - o, Y, Z) > 0 || at(X, Y + o, Z) > 0 || at(X, Y - o, Z) > 0 || at(X, Y, Z + o) > 0 || at(X, Y, Z - o) > 0) return true; for (let c = 0; c < 8; c++) if (at(X + (c & 1 ? i : -i), Y + (c & 2 ? i : -i), Z + (c & 4 ? i : -i)) > 0) return true; return false; };
      step = () => {
        if (!stack.length) return false; const z = stack.pop(), y = stack.pop(), x = stack.pop(), k = stack.pop(), s = L / n[k], X = lo[0] + (x + .5) * s, Y = lo[1] + (y + .5) * s, Z = lo[2] + (z + .5) * s, d = at(X, Y, Z);
        if (k === K) { done += 1 / total; if (d > 0 ? d < h * .4995 || d < h * R && (corner(X, Y, Z, d) || tip(X, Y, Z)) : d > -h * R && edge(X, Y, Z)) mark(x, y, z);
        } else if (Math.abs(d) > s * R) done += (n[K - k] / m) ** 3;   // no surface can be in this box
        else for (let c = 0; c < b; c++) for (let e = 0; e < b; e++) for (let a = 0; a < b; a++) stack.push(k + 1, x * b + a, y * b + e, z * b + c);
        return true;
      };
    }
    return {
      /* Work for about ms milliseconds. Gives true at the end. */
      run(ms) { const t = performance.now(); for (;;) { for (let i = 0; i < 200; i++) if (!step()) { done = 1; return true; } if (performance.now() - t > ms) return false; } },
      get done() { return done; },
      levels: () => { const r = []; for (let k = 1; k < K; k++) r.push({ k, size: L / n[k], count: N[k] }); return r; },
      /* The low corners of the boxes of step k. */
      boxes(k) { const r = [], s = L / n[k], M = n[k]; for (let i = 0; i < occ[k].length; i++) if (occ[k][i]) r.push([lo[0] + i % M * s, lo[1] + (i / M | 0) % M * s, lo[2] + (i / M / M | 0) * s]); return r; }
    };
  },
  /* Fit a line to log(count) against log(1/size). floor: sizes below this see only one smooth part. cap: more boxes than this only count single points. */
  fit(levels, { L, floor = 0, cap = Infinity }) {
    const ok = levels.map(v => v.size <= L / 4 * 1.001 && v.size >= floor * .999 && v.count > 0 && v.count <= cap), few = ok.filter(Boolean).length < 3;
    const use = levels.map((v, i) => few ? v.count > 0 && v.size <= L / 4 * 1.001 : ok[i]), q = levels.filter((v, i) => use[i]); if (q.length < 2) return null;
    const x = q.map(v => -Math.log(v.size)), y = q.map(v => Math.log(v.count)), mx = x.reduce((a, v) => a + v, 0) / x.length, my = y.reduce((a, v) => a + v, 0) / y.length; let p = 0, r = 0; for (let i = 0; i < x.length; i++) { p += (x[i] - mx) * (y[i] - my); r += (x[i] - mx) ** 2; }
    const D = p / r, local = x.slice(1).map((v, i) => (y[i + 1] - y[i]) / (v - x[i])); return { D, c: my - D * mx, local, lo: Math.min(...local), hi: Math.max(...local), use, few, big: q[0].size, small: q[q.length - 1].size, decades: Math.log10(q[0].size / q[q.length - 1].size) };
  },
  /* What the numbers permit us to say. One short range of sizes is never a proof. */
  verdict(f) {
    const r = f.decades.toFixed(1) + (f.decades.toFixed(1) === '1.0' ? ' decade' : ' decades'), wide = f.hi - f.lo;
    if (f.few) return ['unclear', 'The parts here are too large for this cube: most boxes see one smooth part. Try the whole shape.'];
    if (wide > .45) return ['no single number', `The slope changes with the box size, so one dimension does not describe this range (${r}).`];
    if (Math.abs(f.D - 2) < .15) return ['like a surface', `The slope is near 2 over ${r}. So few sizes can be wrong by about 0.1, so this count cannot tell the shape from an ordinary surface.`];   // four plain balls give 2.11
    if (f.D > 2.9) return ['like a solid', `The slope is near 3: the parts fill space at these sizes, over ${r}.`];
    if (Math.abs(f.D - 1) < .1) return ['like a line', `The slope is near 1, as for an ordinary line, over ${r}.`];
    return ['fractal-like', `The slope is steady and not a whole number over ${r}. ${f.decades < 2 ? 'That is a short range: it fits a fractal, but does not prove one.' : 'It fits a fractal over this range.'}`];
  },
  /* Expected dimension of the endless ideal shape, only where it is proved or well measured. Other worlds say that no value is known. */
  THEORY: {
    'menger-sponge': () => [Math.log(20) / Math.log(3), 'ln 20 / ln 3, exact'],
    'hypersponge': P => P.w === .5 ? [Math.log(20) / Math.log(3), 'this slice is a Menger sponge'] : P.w === 0 ? [Math.log(8) / Math.log(3), 'ln 8 / ln 3, for this slice'] : null,
    'fracton': () => [2, '4 copies at half the size, exact'],
    'dla': P => P.stick === 1 ? [2.5, 'computer value in space'] : null,
    'soot': () => [1.8, 'fresh soot: 1.7 to 1.9'],
    'colloids': P => P.p === '1' ? [1.8, 'inside one cluster'] : [2.1, 'inside one cluster'],
    'space-dust': P => P.m === 'cluster + cluster' ? [1.9, 'computer value'] : [3, 'computer value'],
    'polymer': P => P.m === 'may cross itself' ? [2, 'endless chain'] : [1.702, 'endless chain, computer value'],
    'gel': P => Math.abs(P.p - 25) <= 1 ? [2.52, 'largest piece only, at the critical share'] : null,
    'percolation': P => Math.abs(P.p - .312) < .003 ? [2.52, 'largest piece only, at the critical chance'] : null,
    'levy': P => P.mu < 3 ? [P.mu - 1, 'μ − 1, for the landing places alone; the lines between them are counted here too'] : [2, 'endless flight'],
    'cosmic-web': P => [P.D, 'inside one cluster of the model'],
    'night-sky': P => [P.D, 'the value set in the model'],
    'fractal-island': P => [3 - P.H, '3 − H, ideal surface; hills this flat measure nearer 2']
  },
  /* The sponges are cut by 3, so boxes cut by 3 give the exact count. */
  BASE3: { 'menger-sponge': true, 'hypersponge': true },
  /* Smallest size that still shows more than one part. K: the kit of the world. */
  floor(w, P, K) {
    if (w.id === 'menger-sponge') return 2 * w.unit / 3 ** (P.level + Math.round(P.n || 0)); if (w.id === 'hypersponge') return 2 * w.unit / 3 ** 5;
    if (!K) return 0; const mid = (a, st, f) => { const v = []; for (let i = 0; i < a.length; i += st) v.push(f(i)); return v.sort((x, y) => x - y)[v.length >> 1]; }, R = K.rods.d, B = K.boxes.d, c = [];
    if (R.length) c.push(2 * mid(R, 12, i => Math.min(R[i + 3], R[i + 7]))); if (B.length) c.push(2 * mid(B, 10, i => Math.min(B[i + 3], B[i + 4], B[i + 5]))); return c.length ? Math.min(...c) : 0;
  }
};
if (typeof module !== 'undefined') module.exports = Measure;
