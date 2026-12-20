/* Kit for worlds that are made of parts. A world gives make(K, P) and calls K.ball, K.rod, K.box, K.mesh, K.field, K.volume or K.star.
   The kit draws the parts (with sun shadow, soft ambient shade, ground and sky) and gives w.de, the distance that the player's collision uses. 1 unit is 1 metre. */
const RNG = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const V = {
  add: (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len: a => Math.hypot(a[0], a[1], a[2]), norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  side: a => V.norm(V.cross(Math.abs(a[1]) < .9 ? [0, 1, 0] : [1, 0, 0], a)),                                       // one direction at a right angle to a
  tilt: (d, ang, az) => { const x = V.side(d), y = V.cross(d, x), s = Math.sin(ang), c = Math.cos(ang); return V.norm([0, 1, 2].map(i => d[i] * c + (x[i] * Math.cos(az) + y[i] * Math.sin(az)) * s)); },   // d turned by ang, around d by az
  ball: r => { for (;;) { const p = [2 * r() - 1, 2 * r() - 1, 2 * r() - 1], l = V.len(p); if (l <= 1 && l > 1e-6) return p; } }, dir: r => V.norm(V.ball(r)),
  rot: r => { const a = V.dir(r), b = V.norm(V.cross(a, V.dir(r))), c = V.cross(a, b); return p => [a[0] * p[0] + b[0] * p[1] + c[0] * p[2], a[1] * p[0] + b[1] * p[1] + c[1] * p[2], a[2] * p[0] + b[2] * p[1] + c[2] * p[2]]; }
};
const gauss = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.283185 * r());
const pal = (...c) => t => { t = clamp(t, 0, 1) * (c.length - 1); const i = Math.min(t | 0, c.length - 2), f = t - i; return [0, 1, 2].map(k => mix(c[i][k], c[i + 1][k], f)); };
const hue = (h, s = .65, v = .85) => [0, 2 / 3, 1 / 3].map(o => v * mix(1, clamp(Math.abs(((h + o) % 1 + 1) % 1 * 6 - 3) - 1, 0, 1), s));
const slopeFit = (x, y) => { const n = x.length, a = x.reduce((s, v) => s + v, 0) / n, b = y.reduce((s, v) => s + v, 0) / n; let p = 0, q = 0; for (let i = 0; i < n; i++) { p += (x[i] - a) * (y[i] - b); q += (x[i] - a) ** 2; } return p / q; };

/* Skies that worlds share: sun direction, horizon, middle, top, sunlight, ambient light. */
const SKY = {
  day: { sun: [.55, .62, .5], a: [.80, .86, .88], b: [.42, .64, .82], c: [.10, .28, .56], light: [1.6, 1.42, 1.16], amb: [.44, .54, .66], fog: .0009 },
  warm: { sun: [.66, .38, .55], a: [.95, .68, .48], b: [.40, .56, .67], c: [.10, .24, .44], light: [1.85, 1.32, .86], amb: [.36, .44, .56], fog: .0008 },
  haze: { sun: [-.5, .5, .6], a: [.86, .80, .70], b: [.62, .68, .70], c: [.30, .44, .56], light: [1.5, 1.28, 1.0], amb: [.46, .48, .50], fog: .0016, clouds: .4 },
  cold: { sun: [-.5, .36, .68], a: [.78, .84, .92], b: [.44, .60, .80], c: [.12, .24, .48], light: [1.5, 1.38, 1.25], amb: [.46, .56, .72], fog: .0012, clouds: .4 },
  dusk: { sun: [.5, .3, -.75], a: [.62, .34, .34], b: [.24, .20, .36], c: [.04, .05, .14], light: [1.5, .86, .56], amb: [.30, .28, .42], fog: .0011, clouds: .5, stars: .6 },
  night: { sun: [.45, .62, .5], a: [.055, .075, .13], b: [.022, .034, .075], c: [.006, .010, .028], light: [.34, .42, .62], amb: [.13, .16, .25], fog: .0009, clouds: 0, stars: 1, disc: 0 },
  lab: { sun: [.5, .7, .5], a: [.10, .13, .17], b: [.055, .075, .105], c: [.025, .035, .055], light: [1.5, 1.42, 1.3], amb: [.34, .40, .50], fog: .0012, clouds: 0, disc: 0 },
  pale: { sun: [.5, .7, .5], a: [.80, .80, .78], b: [.66, .70, .74], c: [.44, .52, .60], light: [1.25, 1.16, 1.02], amb: [.50, .52, .55], fog: .0012, clouds: 0, disc: 0 },
  sea: { sun: [.25, .9, .3], a: [.03, .22, .29], b: [.05, .34, .42], c: [.16, .60, .66], light: [.85, 1.15, 1.05], amb: [.16, .36, .42], fog: .0062, clouds: 0, disc: 0 },
  body: { sun: [.4, .75, .5], a: [.30, .09, .08], b: [.22, .06, .06], c: [.12, .03, .04], light: [1.45, 1.10, .95], amb: [.48, .28, .26], fog: .0035, clouds: 0, disc: 0 },
  soil: { sun: [.4, .8, .45], a: [.13, .085, .055], b: [.10, .065, .042], c: [.16, .11, .07], light: [1.3, 1.08, .82], amb: [.36, .29, .22], fog: .0035, clouds: 0, disc: 0 }
};

/* Complex FFT of n values (n a power of 2), and a periodic random 3D field with a chosen amplitude for each wave number: the recipe of the atlas plates, in 3D. */
function fft1(re, im, n, sg, cs, sn) {
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (let L = 2; L <= n; L <<= 1) { const h = L >> 1, st = n / L; for (let k = 0; k < h; k++) { const wr = cs[k * st], wi = sg * sn[k * st]; for (let a = k; a < n; a += L) { const b = a + h, xr = re[b] * wr - im[b] * wi, xi = re[b] * wi + im[b] * wr; re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi; } } }
}
function spectral3(n, amp, seed) {
  const r = RNG(seed), N = n * n * n, R = new Float32Array(N), I = new Float32Array(N), a = new Float64Array(n), b = new Float64Array(n), cs = new Float64Array(n), sn = new Float64Array(n);
  for (let i = 0; i < n; i++) { cs[i] = Math.cos(2 * Math.PI * i / n); sn[i] = Math.sin(2 * Math.PI * i / n); }
  for (let z = 0, q = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++, q++) { const k = Math.hypot(x < n / 2 ? x : x - n, y < n / 2 ? y : y - n, z < n / 2 ? z : z - n); if (!k || k >= n / 2) continue; const m = amp(k); if (m) { R[q] = m * gauss(r); I[q] = m * gauss(r); } }
  for (const st of [1, n, n * n]) { const s1 = st === 1 ? n : 1, s2 = st === n * n ? n : n * n; for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) { const o = u * s1 + v * s2; for (let i = 0; i < n; i++) { a[i] = R[o + i * st]; b[i] = I[o + i * st]; } fft1(a, b, n, 1, cs, sn); for (let i = 0; i < n; i++) { R[o + i * st] = a[i]; I[o + i * st] = b[i]; } } }
  let s = 0; for (let i = 0; i < N; i++) s += R[i] * R[i]; s = 1 / Math.sqrt(s / N); for (let i = 0; i < N; i++) R[i] *= s; return R;                                          // mean 0, standard deviation 1
}

/* A list of values on a 3D grid of n points with step h from the corner o, and a smooth reader for a periodic n x n x n field. */
const grid3 = (n, h, o, fn) => { const f = new Float32Array(n[0] * n[1] * n[2]); for (let z = 0, i = 0; z < n[2]; z++) for (let y = 0; y < n[1]; y++) for (let x = 0; x < n[0]; x++, i++) f[i] = fn(o[0] + x * h, o[1] + y * h, o[2] + z * h, i); return f; };
const soft3 = (f, n, k = 1) => { const sy = n[0], sz = n[0] * n[1]; for (; k > 0; k--) for (const [st, m, d] of [[1, n[0], 1], [sy, n[1], sy], [sz, n[2], sz]]) { const g = f.slice(); for (let i = 0; i < f.length; i++) { const q = (i / d | 0) % m; if (q && q < m - 1) f[i] = (g[i - st] + 2 * g[i] + g[i + st]) / 4; } } return f; };   // a field without parts that are thinner than its grid: those would be torn
const whole3 = (f, n) => { const N = f.length, id = new Int32Array(N), Q = new Int32Array(N), st = [1, n[0], n[0] * n[1]], size = [0]; let m = 0; for (let s = 0; s < N; s++) { if (f[s] >= 0 || id[s]) continue; const c = size.length; let a = 0, b = 0; Q[b++] = s; id[s] = c; while (a < b) { const o = Q[a++]; for (let k = 0; k < 3; k++) { const q = (o / st[k] | 0) % n[k]; for (const d of [q ? -st[k] : 0, q < n[k] - 1 ? st[k] : 0]) if (d && f[o + d] < 0 && !id[o + d]) { id[o + d] = c; Q[b++] = o + d; } } } size.push(b); if (b > size[m]) m = c; } for (let i = 0; i < N; i++) if (id[i] && id[i] !== m) f[i] = Math.abs(f[i]) + .2; return f; };   // only the largest solid part: no loose crumbs
const wrap3 = (F, n) => (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), u = x - i, v = y - j, w = z - k, m = n - 1, a = i & m, b = i + 1 & m, c = n * (j & m), d = n * (j + 1 & m), e = n * n * (k & m), g = n * n * (k + 1 & m); return mix(mix(mix(F[a + c + e], F[b + c + e], u), mix(F[a + d + e], F[b + d + e], u), v), mix(mix(F[a + c + g], F[b + c + g], u), mix(F[a + d + g], F[b + d + g], u), v), w); };

/* Growth recipes that several worlds share. They return plain arrays. */
const Grow = {
  /* Off-lattice 3D diffusion-limited aggregation with grains of diameter 1. floor: the walkers stick to the plane y = 0 too. stick: chance for each contact. drift: pull toward the floor. */
  dla(n, { seed = 1, stick = 1, floor = 0, drift = 0, seeds = [[0, 0, 0]] } = {}) {
    const r = RNG(seed), P = [], par = [], G = 256, H = G / 2, map = new Map(), B = new Set(), key = (x, y, z) => (Math.floor(x) + H) + G * ((Math.floor(y) + H) + G * (Math.floor(z) + H)), big = (x, y, z) => key(x / 4, y / 4, z / 4); let R = 2, top = 1;
    const put = (p, q) => { const i = P.length; P.push(p); par.push(q); const k = key(...p); map.has(k) ? map.get(k).push(i) : map.set(k, [i]); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) B.add(big(p[0] + a * 4, p[1] + b * 4, p[2] + c * 4)); R = Math.max(R, floor ? Math.abs(p[1]) : V.len(p)); top = Math.max(top, p[1]); };
    for (const s of seeds) put(s, -1);
    const near = (p, d) => { let best = -1, bd = d * d; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) { const l = map.get(key(p[0] + a, p[1] + b, p[2] + c)); if (l) for (const i of l) { const q = P[i], e = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2; if (e < bd) { bd = e; best = i; } } } return best; };
    let guard = n * 4000;
    while (P.length < n && guard > 0) {
      let p = floor ? [(2 * r() - 1) * floor, top + 4, (2 * r() - 1) * floor] : V.mul(V.dir(r), R + 3);
      for (let s = 0; s < 20000 && guard-- > 0; s++) {
        const free = !B.has(big(...p)), st = free ? 4 : .6, d = V.dir(r); p = [p[0] + d[0] * st, p[1] + (d[1] - drift) * st, p[2] + d[2] * st];
        if (floor) { if (p[1] > top + 14) p[1] = 2 * (top + 14) - p[1]; for (const k of [0, 2]) { if (p[k] > floor) p[k] -= 2 * floor; if (p[k] < -floor) p[k] += 2 * floor; } if (p[1] < .5) { if (r() < (seeds.length > 1 ? 0 : .02)) { p[1] = 0; put(p, -1); break; } if (seeds.length > 1) break; p[1] = 1; } }
        else { const l = V.len(p); if (l > R * 2 + 20) break; if (free && l > R + 8) p = V.add(p, d, (l - R - 6) * .7); }
        if (free) continue; const i = near(p, 1); if (i < 0) continue;
        const u = V.norm(V.sub(p, P[i])), q = V.add(P[i], u); if (r() > stick) { p = V.add(P[i], u, 1.05); continue; } if (floor && q[1] < 0) break; put(q, i); break;
      }
    }
    return { P, par };
  },
  /* Ballistic cluster-cluster aggregation: two equal clusters meet with random directions and a random offset. Each bead is a ball of diameter 1; bead(p) can make longer grains. */
  bcca(levels, seed, unit = [[0, 0, 0]], flat = 0) {
    const r = RNG(seed); let pool = []; for (let i = 0; i < 1 << levels; i++) pool.push(unit.map(p => p.slice()));
    const centre = c => { const m = [0, 0, 0]; for (const p of c) for (let k = 0; k < 3; k++) m[k] += p[k] / c.length; let R = 0; for (const p of c) { p[0] -= m[0]; p[1] -= m[1]; p[2] -= m[2]; R = Math.max(R, V.len(p)); } return R; };
    while (pool.length > 1) {
      const next = [];
      for (let i = 0; i < pool.length; i += 2) {
        let A = pool[i], B = pool[i + 1]; const Ra = centre(A); for (let tr = 0; ; tr++) {
          const M = V.rot(r), C = B.map(M), Rb = centre(C), o = V.ball(r), b = (Ra + Rb + 1) * (tr > 200 ? .05 : .9), oy = o[1] * b * (flat ? .35 : 1), ox = o[0] * b; let t = 1e9;     // C comes along -z; contact where two beads are 1 apart
          for (const q of C) for (const p of A) { const dx = q[0] + ox - p[0], dy = q[1] + oy - p[1], h = 1 - dx * dx - dy * dy; if (h > 0) { const s = p[2] + Math.sqrt(h) - q[2]; if (s > -1e8 && (t === 1e9 || s > t)) t = s; } }
          if (t === 1e9) continue; next.push(A.concat(C.map(q => [q[0] + ox, q[1] + oy, q[2] + t]))); break;
        }
      }
      pool = next;
    }
    centre(pool[0]); return pool[0];
  },
  /* Dielectric breakdown growth with the fast field sum of Kim and others (2007): each new site has a chance proportional to potential ^ eta. bias(p) can add an outside field. */
  dbm(n, eta, { seed = 1, start = [[0, 0, 0]], bias = null, stop = null, ok = null } = {}) {
    const r = RNG(seed), key = (x, y, z) => (x + 512) + 1024 * ((y + 512) + 1024 * (z + 512)), P = [], par = [], have = new Map(), C = []; let cand = new Float64Array(65536 * 5), m = 0;
    const put = (p, q) => {
      const id = P.length; P.push(p); par.push(q); for (let i = 0; i < m; i++) { const o = i * 5; cand[o + 3] += 1 - .5 / Math.hypot(cand[o] - p[0], cand[o + 1] - p[1], cand[o + 2] - p[2]); } have.set(key(...p), -1);
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) { const x = p[0] + a, y = p[1] + b, z = p[2] + c, k = key(x, y, z); if (have.has(k) || (ok && !ok(x, y, z))) continue; have.set(k, 1); if (m * 5 + 5 > cand.length) { const t = new Float64Array(cand.length * 2); t.set(cand); cand = t; } let f = 0; for (const q of P) f += 1 - .5 / Math.hypot(x - q[0], y - q[1], z - q[2]); cand.set([x, y, z, f, id], m * 5); m++; }
    };
    start.forEach((p, i) => put(p, i - 1));
    while (P.length < n && m) {
      let lo = 1e99, hi = -1e99; for (let i = 0; i < m; i++) { const f = cand[i * 5 + 3]; if (f < lo) lo = f; if (f > hi) hi = f; }
      let S = 0; const W = C; for (let i = 0; i < m; i++) { const o = i * 5; let f = (cand[o + 3] - lo) / (hi - lo || 1); if (bias) f = Math.max(f + bias(cand[o], cand[o + 1], cand[o + 2]), 0); S += W[i] = Math.pow(f, eta); }
      let u = r() * S, i = 0; while (i < m - 1 && (u -= W[i]) > 0) i++; const o = i * 5, p = [cand[o], cand[o + 1], cand[o + 2]], q = cand[o + 4]; cand.copyWithin(o, (m - 1) * 5, m * 5); m--; put(p, q); if (stop && stop(p)) break;
    }
    return { P, par };
  },
  /* For a tree given by parents: the number of tips above each node, so a branch can have a radius from a power rule. */
  load(par) { const n = par.length, L = new Float64Array(n), kids = new Uint16Array(n); for (let i = 0; i < n; i++) if (par[i] >= 0) kids[par[i]]++; for (let i = n - 1; i >= 0; i--) { if (!kids[i]) L[i] = 1; if (par[i] >= 0) L[par[i]] += L[i]; } return { L, kids }; },
  /* Cut a convex solid, given as faces (lists of points), by the plane n.x = c and keep the side n.x < c. */
  cut(faces, n, c) {
    const out = [], rim = []; for (const f of faces) { const g = []; for (let i = 0; i < f.length; i++) { const a = f[i], b = f[(i + 1) % f.length], da = V.dot(n, a) - c, db = V.dot(n, b) - c; if (da <= 0) g.push(a); if ((da < 0 && db > 0) || (da > 0 && db < 0)) { const p = V.add(a, V.sub(b, a), da / (da - db)); g.push(p); rim.push(p); } } if (g.length > 2) out.push(g); }
    if (rim.length > 2) { const m = V.mul(rim.reduce((s, p) => V.add(s, p), [0, 0, 0]), 1 / rim.length), x = V.side(n), y = V.cross(n, x), q = rim.map(p => [Math.atan2(V.dot(V.sub(p, m), y), V.dot(V.sub(p, m), x)), p]).sort((a, b) => a[0] - b[0]).map(e => e[1]), g = q.filter((p, i) => V.len(V.sub(p, q[(i + 1) % q.length])) > 1e-7); if (g.length > 2) out.push(g); }
    return out;
  },
  cubeFaces(h) { const [x, y, z] = h, p = (a, b, c) => [a * x, b * y, c * z]; return [[p(1, -1, -1), p(1, 1, -1), p(1, 1, 1), p(1, -1, 1)], [p(-1, -1, -1), p(-1, -1, 1), p(-1, 1, 1), p(-1, 1, -1)], [p(-1, 1, -1), p(-1, 1, 1), p(1, 1, 1), p(1, 1, -1)], [p(-1, -1, -1), p(1, -1, -1), p(1, -1, 1), p(-1, -1, 1)], [p(-1, -1, 1), p(1, -1, 1), p(1, 1, 1), p(-1, 1, 1)], [p(-1, -1, -1), p(-1, 1, -1), p(1, 1, -1), p(1, -1, -1)]]; }
};

/* ---------- light for parts ---------- */
const LIT = `
precision highp sampler3D;
uniform sampler2D shMap; uniform mat4 shM; uniform float shOn, shPx, lamp, unitD; uniform sampler3D aoMap; uniform vec3 aoLo, aoSz, gCol; uniform vec4 look;   // look: shine, mirror, texture strength, texture size
float n3(vec3 p){ return mix(noise(p.xy+floor(p.z)*17.3),noise(p.xy+floor(p.z)*17.3+17.3),smoothstep(0.,1.,fract(p.z))); }
float shade(vec3 p,vec3 n){
  if(shOn<.5) return 1.; vec3 s=(shM*vec4(p+n*shPx*2.2,1.)).xyz; if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.;
  float e=1./4096., a=0., r=6.2832*hash(gl_FragCoord.xy); vec2 u=vec2(cos(r),sin(r)), v=vec2(-u.y,u.x);
  for(int i=0;i<8;i++){ float k=float(i), l=sqrt((k+.5)/8.)*2.4, g=k*2.39996; vec2 o=(u*cos(g)+v*sin(g))*l*e; a+=textureLod(shMap,s.xy+o,0.).r>s.z-.0004?1.:0.; }
  return a/8.;
}
vec2 occ(vec3 p,vec3 n){ vec3 c=(p+n*aoSz/48.*1.3-aoLo)/aoSz; vec2 q=textureLod(aoMap,c,0.).rg; return vec2(exp(-2.6*q.x),q.y); }
vec3 lit(vec3 p,vec3 n,vec3 a,float e,float t,vec3 d){
  a=pow(max(a,0.),vec3(1.6)); vec2 q=occ(p,n); float ao=q.x*mix(1.,.45,q.y), nl=dot(n,sun), s=nl>0.?shade(p,n):0.; vec3 r=reflect(d,n);
  if(look.z>0.){ float k=n3(p*look.w)*.6+n3(p*look.w*3.7)*.4; a*=1.+look.z*(k-.5)*2.; }
  vec3 c=a*(light*max(nl,0.)*s+(amb*(.62+.38*n.y)+gCol*.35*max(-n.y,0.))*ao+(light*.5+.15)*lamp*max(dot(n,-d),0.)*(.3+.7*ao)/(1.+t*t*.003));
  float f=pow(1.-max(dot(n,-d),0.),5.); c+=light*s*look.x*pow(max(dot(r,sun),0.),mix(18.,220.,look.y)); c+=sky(normalize(vec3(r.x,abs(r.y),r.z)))*look.y*(.12+.88*f)*ao*(r.y<0.?.45:1.);
  return c+a*e;
}`;
const CAP = (s, m) => {                              // a ball that a rod stretches: "end" says which half
  const p = [], e = [], ix = []; for (let k = 0; k <= 2 * m + 1; k++) { const up = k <= m, th = Math.PI / 2 * (up ? k / m : 1 + (k - m - 1) / m); for (let j = 0; j <= s; j++) { const f = 2 * Math.PI * j / s; p.push(-Math.cos(f) * Math.sin(th), Math.cos(th), Math.sin(f) * Math.sin(th)); e.push(up ? 1 : 0); } }
  for (let k = 0; k <= 2 * m; k++) for (let j = 0; j < s; j++) { const a = k * (s + 1) + j + 1, b = a - 1, c = b + s + 1, d = a + s + 1; if (k > 0) ix.push(a, b, d); if (k < 2 * m) ix.push(b, c, d); }
  const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('end', new T.Float32BufferAttribute(e, 1)); g.setIndex(ix); return g;
};
class Bag { constructor(w, n = 1024) { this.w = w; this.n = 0; this.a = new Float32Array(w * n); } push(...v) { const o = this.n * this.w; if (o + this.w > this.a.length) { const t = new Float32Array(this.a.length * 2); t.set(this.a); this.a = t; } this.a.set(v, o); return this.n++; } get d() { return this.a.subarray(0, this.n * this.w); } }

function Kit(scene, api, w, P) {
  const rods = new Bag(12), boxes = new Bag(10), stars = new Bag(8), meshes = [], drop = []; let fld = null, vol = null, tri = null, limit = Infinity, rodObj = null, sh = null, sunCam = null;
  const K = {
    P, api, rods, boxes, stars, r: RNG(P.seed || 7), objs: {},
    ball: (p, r, c, e = 0) => rods.push(p[0], p[1], p[2], r, p[0], p[1], p[2], r, c[0], c[1], c[2], e),
    rod: (a, b, ra, rb, c, e = 0) => rods.push(a[0], a[1], a[2], ra, b[0], b[1], b[2], rb, c[0], c[1], c[2], e),
    box: (c, h, k, e = 0) => boxes.push(c[0], c[1], c[2], h[0], h[1], h[2], k[0], k[1], k[2], e),
    star: (p, s, c, b = 1) => stars.push(p[0], p[1], p[2], s, c[0], c[1], c[2], b),
    /* pos, idx, col: plain or typed arrays. Both sides are drawn. solid: false = no walls. */
    mesh: (pos, idx, col, o = {}) => { meshes.push({ pos: Float32Array.from(pos), idx: Uint32Array.from(idx), col: Float32Array.from(col), solid: o.solid !== false, nrm: o.nrm, flat: o.flat, u: o.u, fs: o.fs, glow: o.glow || 0 }); },
    /* A grid of points (u, v) -> {p, c}. */
    sheet(nu, nv, f, o = {}) { const p = [], c = [], ix = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const q = f(i / nu, j / nv); p.push(...q.p); c.push(...q.c); } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; ix.push(a, a + 1, a + nu + 1, a + 1, a + nu + 2, a + nu + 1); } K.mesh(p, ix, c, o); },
    /* f < 0 is solid. n points on each axis, step h, corner org. col(x, y, z, normal) gives the colour. */
    field(n, h, org, f, col) { fld = { n, h, org, f, col }; },
    volume(o) { vol = o; const n = o.n; K.dens = (x, y, z) => { const i = [x, y, z].map((v, k) => Math.floor((v - o.lo[k]) / (o.hi[k] - o.lo[k]) * n)); return i.some(v => v < 0 || v >= n) ? 0 : o.f[i[0] + n * (i[1] + n * i[2])]; }; },
    live(f) { K.onTick = f; },
    /* Move and scale all parts: the largest width becomes size; on the ground or around the origin. */
    fit(size, mode = 'ground', sink = 0) {
      const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], see = (x, y, z, r = 0) => { lo[0] = Math.min(lo[0], x - r); lo[1] = Math.min(lo[1], y - r); lo[2] = Math.min(lo[2], z - r); hi[0] = Math.max(hi[0], x + r); hi[1] = Math.max(hi[1], y + r); hi[2] = Math.max(hi[2], z + r); };
      const A = rods.d; for (let o = 0; o < A.length; o += 12) { see(A[o], A[o + 1], A[o + 2], A[o + 3]); see(A[o + 4], A[o + 5], A[o + 6], A[o + 7]); }
      const B = boxes.d; for (let o = 0; o < B.length; o += 10) { see(B[o] - B[o + 3], B[o + 1] - B[o + 4], B[o + 2] - B[o + 5]); see(B[o] + B[o + 3], B[o + 1] + B[o + 4], B[o + 2] + B[o + 5]); }
      for (const m of meshes) for (let i = 0; i < m.pos.length; i += 3) see(m.pos[i], m.pos[i + 1], m.pos[i + 2]);
      const S = stars.d; for (let o = 0; o < S.length; o += 8) see(S[o], S[o + 1], S[o + 2]);
      const s = size / Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]), gy = w.ground && !w.ground.cloud ? w.ground.y : 0, c = [-(lo[0] + hi[0]) / 2 * s, mode === 'ground' ? gy - sink - lo[1] * s : -(lo[1] + hi[1]) / 2 * s, -(lo[2] + hi[2]) / 2 * s];
      for (let o = 0; o < A.length; o += 12) { for (let k = 0; k < 3; k++) { A[o + k] = A[o + k] * s + c[k]; A[o + 4 + k] = A[o + 4 + k] * s + c[k]; } A[o + 3] *= s; A[o + 7] *= s; }
      for (let o = 0; o < B.length; o += 10) for (let k = 0; k < 3; k++) { B[o + k] = B[o + k] * s + c[k]; B[o + 3 + k] *= s; }
      for (const m of meshes) for (let i = 0; i < m.pos.length; i++) m.pos[i] = m.pos[i] * s + c[i % 3];
      for (let o = 0; o < S.length; o += 8) { for (let k = 0; k < 3; k++) S[o + k] = S[o + k] * s + c[k]; S[o + 3] *= s; }
      K.core = [lo.map((v, k) => v * s + c[k]), hi.map((v, k) => v * s + c[k])]; K.s = s; K.c = c; K.at = p => [p[0] * s + c[0], p[1] * s + c[1], p[2] * s + c[2]]; return s;
    }
  };
  const own = o => { drop.push(o); return o; }, add = (g, m, ord, shadow = true) => { const a = new T.Mesh(g, m); a.frustumCulled = false; a.renderOrder = ord; a.userData.cast = shadow; scene.add(a); drop.push(g, m); return a; };

  /* ---------- distance to a part ---------- */
  const A = () => rods.a, dRod = (i, x, y, z) => { const a = rods.a, o = i * 12, ux = a[o + 4] - a[o], uy = a[o + 5] - a[o + 1], uz = a[o + 6] - a[o + 2], px = x - a[o], py = y - a[o + 1], pz = z - a[o + 2], l = ux * ux + uy * uy + uz * uz, t = l > 1e-12 ? clamp((px * ux + py * uy + pz * uz) / l, 0, 1) : 0; return Math.sqrt((px - ux * t) ** 2 + (py - uy * t) ** 2 + (pz - uz * t) ** 2) - a[o + 3] - (a[o + 7] - a[o + 3]) * t; };
  const dBox = (i, x, y, z) => { const a = boxes.a, o = i * 10, qx = Math.abs(x - a[o]) - a[o + 3], qy = Math.abs(y - a[o + 1]) - a[o + 4], qz = Math.abs(z - a[o + 2]) - a[o + 5], m = Math.max(qx, qy, qz); return m < 0 ? m : Math.sqrt(Math.max(qx, 0) ** 2 + Math.max(qy, 0) ** 2 + Math.max(qz, 0) ** 2); };
  const dTri = (i, x, y, z) => {                                                                          // closest point on a triangle (Ericson)
    const t = tri, o = i * 9, ax = t[o], ay = t[o + 1], az = t[o + 2], ex = t[o + 3] - ax, ey = t[o + 4] - ay, ez = t[o + 5] - az, fx = t[o + 6] - ax, fy = t[o + 7] - ay, fz = t[o + 8] - az, px = x - ax, py = y - ay, pz = z - az, L = (u, v) => Math.sqrt((px - ex * u - fx * v) ** 2 + (py - ey * u - fy * v) ** 2 + (pz - ez * u - fz * v) ** 2);
    const d1 = ex * px + ey * py + ez * pz, d2 = fx * px + fy * py + fz * pz; if (d1 <= 0 && d2 <= 0) return L(0, 0); const ee = ex * ex + ey * ey + ez * ez, ef = ex * fx + ey * fy + ez * fz, ff = fx * fx + fy * fy + fz * fz, d3 = d1 - ee, d4 = d2 - ef; if (d3 >= 0 && d4 <= d3) return L(1, 0);
    const vc = d1 * d4 - d3 * d2; if (vc <= 0 && d1 >= 0 && d3 <= 0) return L(d1 / (d1 - d3), 0); const d5 = d1 - ef, d6 = d2 - ff; if (d6 >= 0 && d5 <= d6) return L(0, 1); const vb = d5 * d2 - d1 * d6; if (vb <= 0 && d2 >= 0 && d6 <= 0) return L(0, d2 / (d2 - d6));
    const va = d3 * d6 - d5 * d4; if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { const q = (d4 - d3) / (d4 - d3 + d5 - d6); return L(1 - q, q); } const s = 1 / (va + vb + vc); return L(vb * s, vc * s);
  };
  const SKIN = .12;                                                                                       // a surface with no thickness gets this much for the player

  /* Grid of cells with lists of near parts. A cell with no list knows how many cells it is from one, so the distance is a true lower bound. */
  function collider() {
    const nR = rods.n, nB = boxes.n; let nT = 0; for (const m of meshes) if (m.solid) nT += m.idx.length / 3; tri = new Float32Array(nT * 9); { let o = 0; for (const m of meshes) if (m.solid) for (const i of m.idx) { tri[o++] = m.pos[3 * i]; tri[o++] = m.pos[3 * i + 1]; tri[o++] = m.pos[3 * i + 2]; } }
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], bb = new Float32Array(6), box = id => {
      if (id < nR) { const a = rods.a, o = id * 12; for (let k = 0; k < 3; k++) { bb[k] = Math.min(a[o + k] - a[o + 3], a[o + 4 + k] - a[o + 7]); bb[k + 3] = Math.max(a[o + k] + a[o + 3], a[o + 4 + k] + a[o + 7]); } }
      else if (id < nR + nB) { const a = boxes.a, o = (id - nR) * 10; for (let k = 0; k < 3; k++) { bb[k] = a[o + k] - a[o + 3 + k]; bb[k + 3] = a[o + k] + a[o + 3 + k]; } }
      else { const o = (id - nR - nB) * 9; for (let k = 0; k < 3; k++) { bb[k] = Math.min(tri[o + k], tri[o + 3 + k], tri[o + 6 + k]); bb[k + 3] = Math.max(tri[o + k], tri[o + 3 + k], tri[o + 6 + k]); } }
    }, N = nR + nB + nT, dP = (id, x, y, z) => id < nR ? dRod(id, x, y, z) : id < nR + nB ? dBox(id - nR, x, y, z) : dTri(id - nR - nB, x, y, z) - SKIN;
    for (let i = 0; i < N; i++) { box(i); for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], bb[k]); hi[k] = Math.max(hi[k], bb[k + 3]); } }
    if (fld) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], fld.org[k]); hi[k] = Math.max(hi[k], fld.org[k] + (fld.n[k] - 1) * fld.h); }
    if (vol) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], vol.lo[k]); hi[k] = Math.max(hi[k], vol.hi[k]); }
    if (!N && !fld && !vol) { const S = stars.d; for (let o = 0; o < S.length; o += 8) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], S[o + k]); hi[k] = Math.max(hi[k], S[o + k]); } }
    w.lo = lo; w.hi = hi; let dPart = null;
    if (N) {
      const ex = hi.map((v, k) => v - lo[k]), fine = nT > 6e4, c = Math.max(fine ? .5 : .9, Math.cbrt(ex[0] * ex[1] * ex[2] / (fine ? 3e6 : 5e5)), Math.max(...ex) / (fine ? 320 : 190)), m = Math.max(c * .6, fine ? .8 : 0), n = ex.map(v => Math.ceil(v / c) + 3), o = lo.map(v => v - c * 1.5), NC = n[0] * n[1] * n[2], head = new Int32Array(NC).fill(-1); let nx = new Int32Array(N * 12 + 1000), it = new Int32Array(N * 12 + 1000), q = 0; const diag = c * .8661;
      for (let i = N - 1; i >= 0; i--) {
        box(i); const a = [0, 1, 2].map(k => Math.max(0, Math.floor((bb[k] - m - o[k]) / c))), b = [0, 1, 2].map(k => Math.min(n[k] - 1, Math.floor((bb[k + 3] + m - o[k]) / c))), one = (b[0] - a[0] + 1) * (b[1] - a[1] + 1) * (b[2] - a[2] + 1) < 2;
        for (let z = a[2]; z <= b[2]; z++) for (let y = a[1]; y <= b[1]; y++) for (let x = a[0]; x <= b[0]; x++) {
          if (!one && dP(i, o[0] + (x + .5) * c, o[1] + (y + .5) * c, o[2] + (z + .5) * c) > m + diag) continue; if (q === nx.length) { let t = new Int32Array(q * 2); t.set(nx); nx = t; t = new Int32Array(q * 2); t.set(it); it = t; }
          const k = x + n[0] * (y + n[1] * z); it[q] = i; nx[q] = head[k]; head[k] = q++;
        }
      }
      const hop = new Uint8Array(NC).fill(255), Q = new Int32Array(NC); let qa = 0, qb = 0; for (let k = 0; k < NC; k++) if (head[k] >= 0) { hop[k] = 0; Q[qb++] = k; }
      while (qa < qb) { const k = Q[qa++], x = k % n[0], y = (k / n[0] | 0) % n[1], z = k / (n[0] * n[1]) | 0, h = hop[k] + 1; if (h > 250) continue; for (let dz = -1; dz < 2; dz++) for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { const X = x + dx, Y = y + dy, Z = z + dz; if (X < 0 || Y < 0 || Z < 0 || X >= n[0] || Y >= n[1] || Z >= n[2]) continue; const j = X + n[0] * (Y + n[1] * Z); if (hop[j] === 255) { hop[j] = h; Q[qb++] = j; } } }
      dPart = (x, y, z) => { const X = clamp(Math.floor((x - o[0]) / c), 0, n[0] - 1), Y = clamp(Math.floor((y - o[1]) / c), 0, n[1] - 1), Z = clamp(Math.floor((z - o[2]) / c), 0, n[2] - 1), k = X + n[0] * (Y + n[1] * Z); if (hop[k]) return m + (hop[k] - 1) * c; let d = m; for (let e = head[k]; e >= 0; e = nx[e]) { const i = it[e]; if (i >= limit && i < nR) continue; const v = dP(i, x, y, z); if (v < d) d = v; } return d; };
    }
    const dF = fld && fieldDist(fld); w.de = dPart && dF ? (x, y, z) => Math.min(dPart(x, y, z), dF(x, y, z)) : dPart || dF || null;
    K.nTri = nT;
  }
  function fieldDist(F) {                                                                                 // exact cell distances far from the surface, the field divided by the steepest slope around it near it
    const { n, h, org, f } = F, N = n[0] * n[1] * n[2], D = new Float32Array(N), M = Math.max(...n), a = new Float64Array(M), v = new Int32Array(M), z = new Float64Array(M + 1), sx = 1, sy = n[0], sz = n[0] * n[1]; for (let i = 0; i < N; i++) D[i] = f[i] < 0 ? 0 : 1e6;
    for (const [L, st, c1, s1, c2, s2] of [[n[0], sx, n[1], sy, n[2], sz], [n[1], sy, n[0], sx, n[2], sz], [n[2], sz, n[0], sx, n[1], sy]]) for (let i = 0; i < c1; i++) for (let j = 0; j < c2; j++) {
      const o = i * s1 + j * s2; let any = false; for (let q = 0; q < L; q++) { a[q] = D[o + q * st]; if (a[q] < 1e6) any = true; } if (!any) continue; let k = 0; v[0] = 0; z[0] = -1e20; z[1] = 1e20;
      for (let q = 1; q < L; q++) { let s; while ((s = (a[q] + q * q - a[v[k]] - v[k] * v[k]) / (2 * q - 2 * v[k])) <= z[k]) k--; k++; v[k] = q; z[k] = s; z[k + 1] = 1e20; } k = 0; for (let q = 0; q < L; q++) { while (z[k + 1] < q) k++; D[o + q * st] = (q - v[k]) ** 2 + a[v[k]]; }
    }
    const s = (A, X, Y, Z) => { const i = Math.min(X | 0, n[0] - 2), j = Math.min(Y | 0, n[1] - 2), k = Math.min(Z | 0, n[2] - 2), u = X - i, v = Y - j, t = Z - k, o = i + sy * j + sz * k; return mix(mix(mix(A[o], A[o + 1], u), mix(A[o + sy], A[o + sy + 1], u), v), mix(mix(A[o + sz], A[o + sz + 1], u), mix(A[o + sz + sy], A[o + sz + sy + 1], u), v), t); };
    /* G: the steepest slope at the 8 corners of each cell. The slope at the point itself is near 0 in the middle of a narrow valley, and the distance would be too long there. */
    const g1 = new Float32Array(N), G = new Float32Array(N); for (let k = 0, o = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++, o++) { const e = f[o], m = (c, M, st) => Math.max(c > 0 ? Math.abs(f[o - st] - e) : 0, c < M - 1 ? Math.abs(f[o + st] - e) : 0), a = m(i, n[0], 1), b = m(j, n[1], sy), c = m(k, n[2], sz); g1[o] = Math.sqrt(a * a + b * b + c * c); }
    for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) { const o = i + sy * j + sz * k; G[o] = Math.max(g1[o], g1[o + 1], g1[o + sy], g1[o + sy + 1], g1[o + sz], g1[o + sz + 1], g1[o + sz + sy], g1[o + sz + sy + 1]); }
    F.at = (x, y, z) => s(f, clamp((x - org[0]) / h, 0, n[0] - 1.001), clamp((y - org[1]) / h, 0, n[1] - 1.001), clamp((z - org[2]) / h, 0, n[2] - 1.001));
    return (x, y, z) => { const X = clamp((x - org[0]) / h, 1, n[0] - 2.001), Y = clamp((y - org[1]) / h, 1, n[1] - 2.001), Z = clamp((z - org[2]) / h, 1, n[2] - 2.001), e = Math.sqrt(D[(X + .5 | 0) + sy * (Y + .5 | 0) + sz * (Z + .5 | 0)]); if (e > 3.5) return (e - 1.9) * h; const g = G[(X | 0) + sy * (Y | 0) + sz * (Z | 0)]; return clamp(s(f, X, Y, Z) / Math.max(g, 1e-6), -1.5, 1.6) * h; };
  }
  function nets(F) {                                                                                      // surface nets: one corner for each cell that the surface crosses
    const { n, h, org, f, col } = F, sy = n[0], sz = n[0] * n[1], id = new Int32Array(sz * n[2]).fill(-1), pos = [], nr = [], cl = [], ix = [], off = [0, 1, sy, sy + 1, sz, sz + 1, sz + sy, sz + sy + 1], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], v = new Float64Array(8);
    for (let z = 0; z < n[2] - 1; z++) for (let y = 0; y < n[1] - 1; y++) for (let x = 0; x < n[0] - 1; x++) {
      const o = x + sy * y + sz * z; let m = 0; for (let k = 0; k < 8; k++) { v[k] = f[o + off[k]]; if (v[k] < 0) m++; } if (!m || m === 8) continue; let a = 0, b = 0, c = 0, q = 0; for (const [i, j] of E) if (v[i] < 0 !== v[j] < 0) { const t = v[i] / (v[i] - v[j]); a += (i & 1) + ((j & 1) - (i & 1)) * t; b += (i >> 1 & 1) + ((j >> 1 & 1) - (i >> 1 & 1)) * t; c += (i >> 2) + ((j >> 2) - (i >> 2)) * t; q++; }
      a /= q; b /= q; c /= q; const gx = v[1] + v[3] + v[5] + v[7] - v[0] - v[2] - v[4] - v[6], gy = v[2] + v[3] + v[6] + v[7] - v[0] - v[1] - v[4] - v[5], gz = v[4] + v[5] + v[6] + v[7] - v[0] - v[1] - v[2] - v[3], l = Math.hypot(gx, gy, gz) || 1, p = [org[0] + (x + a) * h, org[1] + (y + b) * h, org[2] + (z + c) * h], N = [gx / l, gy / l, gz / l]; id[o] = pos.length / 3; pos.push(...p); nr.push(...N); cl.push(...col(p[0], p[1], p[2], N));
    }
    for (let z = 1; z < n[2] - 1; z++) for (let y = 1; y < n[1] - 1; y++) for (let x = 1; x < n[0] - 1; x++) { const o = x + sy * y + sz * z, s = f[o] < 0; const q = (b, u, v) => { if (f[o + b] < 0 === s) return; const a = id[o], c = id[o - u], d = id[o - u - v], e = id[o - v]; s ? ix.push(a, c, d, a, d, e) : ix.push(a, d, c, a, e, d); }; q(1, sy, sz); q(sy, sz, 1); q(sz, 1, sy); }
    return { pos, nrm: nr, col: cl, idx: ix };
  }

  /* ---------- soft shade: how full the space is around a point, and how much is above it ---------- */
  function shadeGrid() {
    const n = 48, N = n ** 3, D = new Float32Array(N), ex = w.hi.map((v, k) => (v - w.lo[k]) * 1.16 + 2), lo = w.lo.map((v, k) => v - (ex[k] - (w.hi[k] - v)) / 2), cs = ex.map(v => v / n), cv = cs[0] * cs[1] * cs[2], mc = Math.min(...cs);
    const put = (x, y, z, v) => { const i = (x - lo[0]) / cs[0] | 0, j = (y - lo[1]) / cs[1] | 0, k = (z - lo[2]) / cs[2] | 0; if (i >= 0 && j >= 0 && k >= 0 && i < n && j < n && k < n) D[i + n * (j + n * k)] += v / cv; };
    const a = rods.d; for (let o = 0; o < a.length; o += 12) { const L = Math.hypot(a[o + 4] - a[o], a[o + 5] - a[o + 1], a[o + 6] - a[o + 2]), s = Math.min(40, Math.ceil(L / mc * 1.5)) || 1, r = (a[o + 3] + a[o + 7]) / 2; if (r > mc * .8) { const q = Math.min(Math.ceil(r / mc), 14), v = (mc * r / Math.ceil(r / mc) / mc) ** 3; for (let e = 0; e < s; e++) { const t = (e + .5) / s, x = mix(a[o], a[o + 4], t), y = mix(a[o + 1], a[o + 5], t), z = mix(a[o + 2], a[o + 6], t); for (let i = -q; i <= q; i++) for (let j = -q; j <= q; j++) for (let k = -q; k <= q; k++) if (i * i + j * j + k * k <= q * q) put(x + i * r / q, y + j * r / q, z + k * r / q, v / Math.max(1, s * mc / (2 * r))); } } else for (let e = 0; e < s; e++) { const t = (e + .5) / s; put(mix(a[o], a[o + 4], t), mix(a[o + 1], a[o + 5], t), mix(a[o + 2], a[o + 6], t), (Math.PI * r * r * L + (L ? 0 : 4.19 * r ** 3)) / s); } }
    const b = boxes.d; for (let o = 0; o < b.length; o += 10) { const q = [3, 4, 5].map((k, i) => Math.min(30, Math.ceil(b[o + k] * 2 / cs[i] * 1.3)) || 1), v = 8 * b[o + 3] * b[o + 4] * b[o + 5] / (q[0] * q[1] * q[2]); for (let i = 0; i < q[0]; i++) for (let j = 0; j < q[1]; j++) for (let k = 0; k < q[2]; k++) put(b[o] + b[o + 3] * ((2 * i + 1) / q[0] - 1), b[o + 1] + b[o + 4] * ((2 * j + 1) / q[1] - 1), b[o + 2] + b[o + 5] * ((2 * k + 1) / q[2] - 1), v); }
    for (const m of meshes) { const p = m.pos; for (let t = 0; t < m.idx.length; t += 3) { const i = m.idx[t] * 3, j = m.idx[t + 1] * 3, k = m.idx[t + 2] * 3, e = [p[j] - p[i], p[j + 1] - p[i + 1], p[j + 2] - p[i + 2]], f = [p[k] - p[i], p[k + 1] - p[i + 1], p[k + 2] - p[i + 2]], A = V.len(V.cross(e, f)) / 2, q = Math.min(12, Math.ceil(Math.sqrt(A) / mc * 1.5)) || 1; for (let u = 0; u < q; u++) for (let v = 0; v < q - u; v++) { const x = (u + .33) / q, y = (v + .33) / q; put(p[i] + e[0] * x + f[0] * y, p[i + 1] + e[1] * x + f[1] * y, p[i + 2] + e[2] * x + f[2] * y, A * mc * .3 * 2 / (q * (q + 1))); } } }
    if (fld) { const F = fld, v = F.h ** 3; for (let z = 0, o = 0; z < F.n[2]; z++) for (let y = 0; y < F.n[1]; y++) for (let x = 0; x < F.n[0]; x++, o++) if (F.f[o] < 0) put(F.org[0] + x * F.h, F.org[1] + y * F.h, F.org[2] + z * F.h, v); }
    for (let i = 0; i < N; i++) D[i] = Math.min(D[i] * 1.2, 1);
    const blur = S => { for (const st of [1, n, n * n]) { const c = S.slice(); for (let i = 0; i < N; i++) { const q = (i / st | 0) % n; S[i] = (c[i] * 2 + (q ? c[i - st] : 0) + (q < n - 1 ? c[i + st] : 0)) / 4; } } return S; };
    const U = new Float32Array(N); for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) { let s = 0; for (let y = n - 1; y >= 0; y--) { const i = x + n * (y + n * z); U[i] = 1 - Math.exp(-s * .55); s += D[i]; } } blur(blur(blur(U))); blur(blur(D));
    const t = new Uint8Array(N * 2); for (let i = 0; i < N; i++) { t[2 * i] = Math.min(D[i], 1) * 255; t[2 * i + 1] = U[i] * 255; }
    const tx = own(new T.Data3DTexture(t, n, n, n)); tx.format = T.RGFormat; tx.unpackAlignment = 1; tx.magFilter = tx.minFilter = T.LinearFilter; tx.wrapS = tx.wrapT = tx.wrapR = T.ClampToEdgeWrapping; tx.needsUpdate = true; u.aoMap.value = tx; u.aoLo.value.set(...lo); u.aoSz.value.set(...ex);
  }
  const g = w.ground || {}, M = w.look || {}, v = x => ({ value: x }), u = { shMap: v(null), shM: v(new T.Matrix4()), shOn: v(0), shPx: v(.05), lamp: v(0), unitD: v(1), aoMap: v(null), aoLo: v(new T.Vector3()), aoSz: v(new T.Vector3(1, 1, 1)), gCol: v(new T.Vector3(...(g.col || [.3, .3, .3]))), look: v(new T.Vector4(M.shine ?? .12, M.mirror ?? 0, M.grain ?? .12, M.size ?? .8)), wet: v(g.wet || 0), wave: v(g.water ? 1 : 0) };
  K.u = u;
  function shadow() {                                                                                     // one picture of the parts from the sun
    if (w.noShadow || !w.de || api.U.sun.value.y < .05) return; if (!sh) { sh = own(new T.WebGLRenderTarget(4096, 4096, { depthTexture: new T.DepthTexture(4096, 4096, T.UnsignedIntType), magFilter: T.NearestFilter, minFilter: T.NearestFilter })); sunCam = new T.OrthographicCamera(-1, 1, 1, -1, 1, 2); }
    const c = new T.Vector3(...w.lo).add(new T.Vector3(...w.hi)).multiplyScalar(.5), R = .5 * Math.hypot(...w.hi.map((h, k) => h - w.lo[k])) + 1, sc = sunCam; sc.left = sc.bottom = -R; sc.right = sc.top = R; sc.near = 1; sc.far = 2 * R + 2; sc.position.copy(c).addScaledVector(api.U.sun.value, R + 1); sc.up.set(0, Math.abs(api.U.sun.value.y) > .95 ? 0 : 1, Math.abs(api.U.sun.value.y) > .95 ? 1 : 0); sc.lookAt(c); sc.updateProjectionMatrix(); sc.updateMatrixWorld();
    u.shOn.value = 0; u.shMap.value = null; const hid = []; scene.traverse(o => { if (o.isMesh || o.isPoints) if (!o.userData.cast && o.visible) { o.visible = false; hid.push(o); } }); api.R.setRenderTarget(sh); api.R.clear(); api.R.render(scene, sc); api.R.setRenderTarget(null); for (const o of hid) o.visible = true;
    u.shMap.value = sh.depthTexture; u.shOn.value = 1; u.shPx.value = 2 * R / 4096; u.shM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(sc.projectionMatrix).multiply(sc.matrixWorldInverse);
  }
  const mat = (fs, o = {}) => api.mat(LIT + fs, { ...o, u: { ...u, ...(o.u || {}) } });
  K.mat = mat; K.add = add; K.shadow = shadow;
  K.build = () => {
    collider(); shadeGrid();
    if (rods.n) {
      const q = api.coarse ? 8 : 1, full = rods.n, many = full * q >= 3500 && P.grow === undefined, ord = many ? Array.from({ length: full }, (_, i) => i).sort((a, b) => Math.max(rods.a[b * 12 + 3], rods.a[b * 12 + 7]) - Math.max(rods.a[a * 12 + 3], rods.a[a * 12 + 7])) : null;
      for (const part of many ? [0, 1] : [0]) {                                                             // many parts: the 1,200 thickest get a fine shape, the others a simple one
      const sel = many ? part ? ord.slice(1200) : ord.slice(0, 1200) : null, n = sel ? sel.length : full, geo = many && !part ? CAP(26, 9) : n * q < 3500 ? CAP(22, 7) : n * q < 12000 ? CAP(14, 4) : n * q < 45000 ? CAP(9, 3) : CAP(6, 2), src = sel ? new Float32Array(n * 12) : rods.a.slice(0, n * 12); if (sel) sel.forEach((i, k) => { for (let j = 0; j < 12; j++) src[k * 12 + j] = rods.a[i * 12 + j]; }); const ib = new T.InstancedInterleavedBuffer(src, 12); geo.setAttribute('iA', new T.InterleavedBufferAttribute(ib, 4, 0)); geo.setAttribute('iB', new T.InterleavedBufferAttribute(ib, 4, 4)); geo.setAttribute('iC', new T.InterleavedBufferAttribute(ib, 4, 8)); geo.instanceCount = n;
      rodObj = add(geo, mat('varying vec3 vW,vN; varying vec4 vC; void main(){ vec3 v=vW-cameraPosition; float t=length(v); vec3 d=v/t; gl_FragColor=vec4(fin(lit(vW,normalize(vN),vC.rgb,vC.a,t,d),t,d),1.); }', { vs: `attribute float end; attribute vec4 iA,iB,iC; varying vec3 vW,vN; varying vec4 vC;
void main(){ vec3 a=iB.xyz-iA.xyz; float L=length(a); vec3 y=L>1e-5?a/L:vec3(0.,1.,0.), h=abs(y.y)<.99?vec3(0.,1.,0.):vec3(1.,0.,0.), x=normalize(cross(h,y)), z=cross(x,y); vN=x*position.x+y*position.y+z*position.z; vW=mix(iA.xyz,iB.xyz,end)+vN*mix(iA.w,iB.w,end); vC=iC; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }` }), 3); rodObj.ib = ib; rodObj.userData.n = n; K.rodObj = rodObj; (K.rodObjs = K.rodObjs || []).push(rodObj); }
      if (!w.movesRods) {                                                                                  // close to the visitor the corners of a simple shape show: the nearest parts are drawn again with a fine one
        const M = 96, geo = CAP(48, 16), src = new Float32Array(M * 12), ib = new T.InstancedInterleavedBuffer(src, 12); geo.setAttribute('iA', new T.InterleavedBufferAttribute(ib, 4, 0)); geo.setAttribute('iB', new T.InterleavedBufferAttribute(ib, 4, 4)); geo.setAttribute('iC', new T.InterleavedBufferAttribute(ib, 4, 8)); geo.instanceCount = 0; const o = add(geo, rodObj.material, 3, false), n = rods.n, seen = new T.Vector3(1e9, 0, 0); let wait = 0, full = true;
        const pick = me => { const a = rods.a, L = []; let cut = .12; for (let i = 0, q = 0, N = Math.min(n, limit); i < N; i++, q += 12) { const r = a[q + 3] > a[q + 7] ? a[q + 3] : a[q + 7], far = r / cut, hx = (a[q] + a[q + 4]) / 2 - me.x, hy = (a[q + 1] + a[q + 5]) / 2 - me.y, hz = (a[q + 2] + a[q + 6]) / 2 - me.z, hl = Math.hypot(a[q + 4] - a[q], a[q + 5] - a[q + 1], a[q + 6] - a[q + 2]) / 2 + r + far; if (hx * hx + hy * hy + hz * hz > hl * hl) continue; const d = Math.max(dRod(i, me.x, me.y, me.z), 1e-3); if (d < far) { L.push([r / d, i]); if (L.length > 4 * M) { L.sort((x, y) => y[0] - x[0]); L.length = M; cut = L[M - 1][0]; } } }
          L.sort((x, y) => y[0] - x[0]); const m = Math.min(L.length, M); for (let j = 0; j < m; j++) { const q = L[j][1] * 12; for (let c = 0; c < 12; c++) src[j * 12 + c] = a[q + c]; } ib.needsUpdate = true; geo.instanceCount = m; };
        K.fine = (me, part) => { if (part !== undefined) { full = part; o.visible = full; seen.x = 1e9; return; } if (!full) return; const d = seen.distanceTo(me); if (d < 1e-4 || ++wait < 8 && d < 4) return; wait = 0; seen.copy(me); pick(me); };
      }
    }
    if (boxes.n) {
      const n = boxes.n, bg = own(new T.BoxGeometry(2, 2, 2)), geo = new T.InstancedBufferGeometry(), ib = new T.InstancedInterleavedBuffer(boxes.a.slice(0, n * 10), 10); geo.index = bg.index; geo.setAttribute('position', bg.attributes.position); geo.setAttribute('normal', bg.attributes.normal); geo.setAttribute('iA', new T.InterleavedBufferAttribute(ib, 3, 0)); geo.setAttribute('iB', new T.InterleavedBufferAttribute(ib, 3, 3)); geo.setAttribute('iC', new T.InterleavedBufferAttribute(ib, 4, 6)); geo.instanceCount = n;
      K.boxObj = add(geo, mat('varying vec3 vW,vN,vE; varying vec4 vC; void main(){ vec3 v=vW-cameraPosition; float t=length(v); vec3 d=v/t; vec3 c=vC.rgb; gl_FragColor=vec4(fin(lit(vW,normalize(vN),c,vC.a,t,d),t,d),1.); }', { vs: 'attribute vec3 iA,iB; attribute vec4 iC; varying vec3 vW,vN,vE; varying vec4 vC; void main(){ vW=iA+iB*position; vN=normal; vE=position; vC=iC; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }' }), 3); K.boxObj.ib = ib;
    }
    if (fld) { const m = nets(fld); K.mesh(m.pos, m.idx, m.col, { solid: false, nrm: m.nrm }); }
    for (const m of meshes) {
      let geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(m.pos, 3)); geo.setAttribute('col', new T.BufferAttribute(m.col, 3)); geo.setIndex(new T.BufferAttribute(m.idx, 1)); if (m.nrm) geo.setAttribute('normal', new T.Float32BufferAttribute(m.nrm, 3)); else { if (m.flat) geo = geo.toNonIndexed(); geo.computeVertexNormals(); }
      m.obj = add(geo, mat(`varying vec3 vW,vN,vC; uniform float glow; ${m.fs || 'vec3 paint(vec3 c,vec3 p){ return c; }'} void main(){ vec3 v=vW-cameraPosition; float t=length(v); vec3 d=v/t, n=normalize(vN), g=cross(dFdx(vW),dFdy(vW)); if(dot(g,d)>0.) g=-g; if(dot(n,g)<0.) n=-n; gl_FragColor=vec4(fin(lit(vW,n,paint(vC,vW),glow,t,d),t,d),1.); }`, { side: T.DoubleSide, u: { glow: v(m.glow), ...(m.u || {}) }, vs: 'attribute vec3 col; varying vec3 vW,vN,vC; void main(){ vW=position; vN=normal; vC=col; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }' }), 3);
    }
    if (stars.n) {
      const geo = new T.BufferGeometry(), S = stars.a.slice(0, stars.n * 8), ib = new T.InterleavedBuffer(S, 8); geo.setAttribute('position', new T.InterleavedBufferAttribute(ib, 3, 0)); geo.setAttribute('sz', new T.InterleavedBufferAttribute(ib, 1, 3)); geo.setAttribute('col', new T.InterleavedBufferAttribute(ib, 4, 4));
      const m = api.mat('varying vec4 vC; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); if(r>1.) discard; gl_FragColor=vec4(vC.rgb*vC.a*(exp(-r*5.)+.6*exp(-r*40.)),1.); }', { dw: false, vs: 'attribute float sz; attribute vec4 col; uniform float px,fog; varying vec4 vC; void main(){ vec4 p=viewMatrix*vec4(position,1.); float t=length(p.xyz), s=sz/(t*px), b=2.2; vC=col; vC.a*=exp(-t*fog)*min(1.,s*s/(b*b)+.02)*smoothstep(0.,2.,t); gl_PointSize=clamp(s,b,90.); gl_Position=projectionMatrix*p; }' }); m.blending = T.AdditiveBlending; m.transparent = true; const o = new T.Points(geo, m); o.frustumCulled = false; o.renderOrder = 5; scene.add(o); drop.push(geo, m); K.starObj = o;
    }
    if (vol) {
      const n = vol.n, t = new Uint8Array(n ** 3 * 2), L = api.U.sun.value, st = 1.5; for (let z = 0, o = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++, o++) { t[2 * o] = clamp(vol.f[o], 0, 1) * 255; if (vol.f[o] <= 0 && !vol.f[Math.min(o + 1, n ** 3 - 1)]) { t[2 * o + 1] = 255; continue; } let s = 0; for (let i = 1; i < 26; i++) { const X = x + L.x * i * st + .5 | 0, Y = y + L.y * i * st + .5 | 0, Z = z + L.z * i * st + .5 | 0; if (X < 0 || Y < 0 || Z < 0 || X >= n || Y >= n || Z >= n) break; s += vol.f[X + n * (Y + n * Z)]; } t[2 * o + 1] = 255 * Math.exp(-s * st * (vol.shade ?? .12)); }
      const tx = own(new T.Data3DTexture(t, n, n, n)); tx.format = T.RGFormat; tx.unpackAlignment = 1; tx.magFilter = tx.minFilter = T.LinearFilter; tx.needsUpdate = true; const c = vol.lo.map((v, k) => (v + vol.hi[k]) / 2), e = vol.hi.map((v, k) => v - vol.lo[k]), bg = new T.BoxGeometry(...e).translate(...c);
      const m = api.mat(`precision highp sampler3D; varying vec3 vW; uniform sampler3D vt; uniform vec3 vlo,vsz; uniform float thick; ${vol.glsl}
void main(){ vec3 d=normalize(vW-cameraPosition); vec2 b=slab(cameraPosition,d,vlo,vlo+vsz); float t=max(b.x,.2), dt=length(vsz)/150., T=1., D=0., W=0.; vec3 C=vec3(0.); t+=dt*hash(gl_FragCoord.xy+fract(time)*61.); float ph=.6+.9*pow(.5+.5*dot(d,sun),6.);
  for(int i=0;i<150;i++){ if(t>b.y||T<.02) break; vec3 p=cameraPosition+d*t; vec2 q=textureLod(vt,(p-vlo)/vsz,0.).rg; if(q.x>.004){ float a=1.-exp(-q.x*thick*dt); C+=T*a*puff(q.x,q.y,p,ph); D+=T*a*t; W+=T*a; T*=1.-a; t+=dt; } else t+=dt*1.3; }
  if(W<.002) discard; C/=W; gl_FragColor=vec4(fin(C,D/W,d),min(W,1.)); }`, { side: T.BackSide, dw: false, dt: false, u: { vt: v(tx), vlo: v(new T.Vector3(...vol.lo)), vsz: v(new T.Vector3(...e)), thick: v(vol.thick) } }); m.transparent = true; add(bg, m, 6, false);
    }
    const dome = add(new T.SphereGeometry(4000, 24, 16), api.mat('varying vec3 vW; void main(){ vec3 d=normalize(vW-cameraPosition), c=skyFull(d); ' + (g.y === undefined ? 'if(d.y<0.) c=mix(sky(vec3(d.x,-d.y*.8,d.z)),skyC*.7,smoothstep(0.,1.,-d.y));' : '') + ' gl_FragColor=vec4(fin(c,0.,d),1.); }', { side: T.BackSide, dw: false, dt: false }), 0, false); K.dome = dome;
    if (g.y !== undefined) {
      const p = add(new T.PlaneGeometry(9000, 9000).rotateX(-Math.PI / 2), mat(`varying vec3 vW; uniform float wet,wave;
float wv(vec2 q){ return noise(q*.35+time*.35)+.5*noise(q*.9-time*.5)+.25*noise(q*2.3+time*.7); }
void main(){ vec3 v=vW-cameraPosition; float t=length(v); vec3 d=v/t; vec2 m=vW.xz; vec3 c;
  ${g.cloud ? 'vec2 q=m*.006; float f=fbm(q+time*.006), g=fbm(q+sun.xz*.12+time*.006); c=mix(skyB*.55+skyA*.2,skyA*1.1+light*.22,clamp(.5+(f-g)*3.2+(f-.45)*.9,0.,1.));' : `float e=.15+t*.004, k=1.-smoothstep(20.,260.,t), b=wave>.5?wv(m):fbm(m*.35); vec3 n=wave>.5?vec3(-(wv(m+vec2(e,0.))-b)/e*.14,1.,-(wv(m+vec2(0.,e))-b)/e*.14):vec3(-(fbm((m+vec2(e,0.))*.35)-b)/e*.5*k,1.,-(fbm((m+vec2(0.,e))*.35)-b)/e*.5*k); n=normalize(mix(n,vec3(0.,1.,0.),wave*smoothstep(100.,1200.,t)*.8)); vec3 a=gCol*(wave>.5?1.:.72+.5*b+.18*(noise(m*.03)-.5)); vec2 q=occ(vW,vec3(0.,1.,0.)); float s=shade(vW,vec3(0.,1.,0.));
  c=a*(light*max(dot(n,sun),0.)*s+amb*(.5+.5*n.y)*q.x*mix(1.,.4,q.y)+(light*.5+.15)*lamp*max(-d.y,0.)*.5/(1.+t*t*.003)); if(wet>0.){ vec3 r=reflect(d,n); r.y=abs(r.y)+.01; r=normalize(r); float w=wave>.5?1.:smoothstep(.35,.62,noise(m*.045)+.25*b); c=mix(c,sky(r)*mix(.5,1.,s),wet*w*(.04+.96*pow(1.-max(-d.y,0.),5.))); c+=light*s*wet*w*pow(max(dot(r,sun),0.),300.); }`}
  gl_FragColor=vec4(fin(c,t,d),1.); }`), 1, false); p.position.y = g.y;
    }
    if (w.after) w.after(K, P); shadow();
  };
  /* For a film: show a part of the rods, or of the boxes if there are no rods. Sorted rods come thick first, so equal steps make them thinner by equal factors. The collider does not change. */
  K.reveal = (f, sun) => { if (K.fine) K.fine(null, f >= 1 && limit >= rods.n); const R = K.rodObjs || [], full = rods.n || boxes.n; if (R.length > 1) { const a = R[0].userData.n, n = f >= 1 ? full : Math.round(Math.max(1, Math.pow(full, f))); R[0].geometry.instanceCount = Math.min(a, n); R[1].geometry.instanceCount = Math.max(0, n - a); R[1].visible = n > a; } else { const o = R[0] || K.boxObj; if (o) o.geometry.instanceCount = Math.max(1, Math.round(full * f * (w.P && w.P.grow ? w.P.grow / 100 : 1))); } if (sun) shadow(); };
  K.grow = f => { limit = Math.max(1, Math.round(rods.n * f)); if (K.fine) K.fine(null, true); if (rodObj) rodObj.geometry.instanceCount = limit; shadow(); };
  K.tick = (me, dt) => { K.dome.position.copy(me); if (K.fine) K.fine(me); u.lamp.value = (w.lamp ?? .35) * (1 - smooth(4, 60, w.de ? api.dist() : 0) * .7); if (K.onTick) K.onTick(dt, me); };
  K.dispose = () => { for (const o of drop) o.dispose(); if (sh) sh.depthTexture.dispose(); scene.clear(); };
  return K;
}
