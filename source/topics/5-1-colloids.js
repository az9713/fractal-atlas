ATLAS.topic({
id: "5.1",
title: "Colloidal aggregation: DLCA and RLCA",
hook: "Gold, silica and polystyrene colloids, aggregated by very different chemistry, give clusters with one of two fractal dimensions: about 1.8 when every collision sticks and about 2.1 when most collisions fail. The universality is experimental and numerical; no derivation of either number exists.",
status: "empirical",
statusNote: "D<sub>f</sub> ≈ 1.8 (diffusion-limited) and ≈ 2.1 (reaction-limited) in 3D are numerical and light-scattering values (Meakin, Kolb et al. 1983; Weitz 1985; Lin et al. 1989); no exact derivation is known; the Smoluchowski scaling theory of the size distribution is rigorous only for solvable kernels.",
dim: { value: 1.8, lo: 1.8, hi: 2.1, approx: true, text: "mass dimension from R<sub>g</sub> ∝ N<sup>1/D<sub>f</sub></sup>: ≈ 1.8 for 3D DLCA, ≈ 2.1 for 3D RLCA (≈ 1.4 and 1.55 in 2D)" },
tags: ["aggregation", "Smoluchowski", "light scattering", "DLCA", "RLCA", "universality"],
kin: ["3.2", "5.2", "5.8", "3.3"],
sections: {
claim: `<p>In cluster-cluster aggregation (CCA) all clusters diffuse, and whenever two meet they may bond irreversibly. If the sticking probability per contact is one, the process is diffusion-limited (DLCA); if it is much smaller than one, so that a pair must meet many times before bonding, it is reaction-limited (RLCA). Simulations (Meakin 1983; Kolb, Botet and Jullien 1983) gave D<sub>f</sub> ≈ 1.75–1.8 for DLCA in three dimensions, markedly below the 2.5 of single-particle DLA. Static and dynamic light scattering on gold colloids (Weitz et al. 1985) gave 1.7–1.8 in the fast regime and larger values when aggregation was slowed; Lin et al. (1989) showed that gold, silica and polystyrene all fall on the same two values, 1.8 and about 2.1, which they termed universality classes of colloid aggregation.</p>
<p>The reason clusters of N monomers are more open in CCA than in DLA is that two large, already ramified objects interpenetrate poorly: they bond at their outer branches. The reason RLCA is denser is that a pair of clusters can explore many relative orientations before sticking, so they can interpenetrate and reach deeper sites.</p>`,
math: `<h3>Definitions</h3>
<p>Let <span class="m">n<sub>k</sub>(t)</span> be the concentration of clusters of k monomers. The mean-field (Smoluchowski 1916) rate equation is</p>
<div class="eq">dn<sub>k</sub>/dt = ½ Σ<sub>i+j=k</sub> K<sub>ij</sub> n<sub>i</sub> n<sub>j</sub> − n<sub>k</sub> Σ<sub>j</sub> K<sub>kj</sub> n<sub>j</sub></div>
<p>and the kernel is homogeneous, <span class="m">K(bi, bj) = b<sup>λ</sup> K(i, j)</span>. For DLCA in d = 3 with Stokes–Einstein diffusion <span class="m">D<sub>k</sub> ∝ 1/R<sub>k</sub></span> and collision radius <span class="m">R<sub>k</sub> ∝ k<sup>1/D<sub>f</sub></sup></span>, <span class="m">K<sub>ij</sub> ∝ (D<sub>i</sub> + D<sub>j</sub>)(R<sub>i</sub> + R<sub>j</sub>) ∝ (i<sup>−1/D<sub>f</sub></sup> + j<sup>−1/D<sub>f</sub></sup>)(i<sup>1/D<sub>f</sub></sup> + j<sup>1/D<sub>f</sub></sup>)</span>, which has λ = 0.</p>
<p class="thm"><b>Scaling solution (van Dongen and Ernst 1985).</b> For homogeneous kernels with λ &lt; 1 (and a kernel not too singular at small i/j) the size distribution obeys the dynamic scaling form <span class="m">n<sub>k</sub>(t) = s(t)<sup>−2</sup> φ(k/s(t))</span> with mean size <span class="m">s(t) ∝ t<sup>1/(1−λ)</sup></span>; for λ = 0 the mean size grows linearly in t. For λ &gt; 1 a gel (infinite cluster) forms in finite time. This is a theorem for the mean-field equation under stated hypotheses, not for the particle system.</p>
<p>In experiment the DLCA mean size does grow as a power of time with a bell-shaped scaling function, whereas RLCA shows exponential growth of the mean size and a power-law size distribution with a broad tail, consistent with a kernel whose rate grows faster than linearly in size (Lin et al. 1990). The unlimited growth of the RLCA rate reflects that the sticking probability depends on contact area, which increases with size.</p>
<h3>Measuring D<sub>f</sub></h3>
<p>The mass dimension appears in <span class="m">R<sub>g</sub><sup>2</sup> = N<sup>−1</sup>Σ|r<sub>i</sub> − r<sub>cm</sub>|<sup>2</sup> ∝ N<sup>2/D<sub>f</sub></sup></span>, and in scattering through the structure factor <span class="m">S(q) ∝ q<sup>−D<sub>f</sub></sup></span> for <span class="m">1/R<sub>g</sub> ≪ q ≪ 1/a</span>. Experiments therefore read D<sub>f</sub> off a log–log slope of intensity against wave vector (see plate 5.2 for the aggregate structure factor).</p>
<h3>Dimension is not the whole story</h3>
<p>Numerical D<sub>f</sub> depends weakly on the lattice and on the diffusion law <span class="m">D<sub>k</sub> ∝ k<sup>−γ</sup></span>; the standard 1.8 is for γ near 1/D<sub>f</sub> and low concentration. At finite concentration clusters are no longer isolated and the dimension crosses over toward 3 on large scales (gel). Stickiness may also depend on cluster orientation; a lattice model cannot represent that.</p>`,
sim: `<p>A three-dimensional lattice cluster-cluster aggregation on a periodic cubic lattice of side 40 with 700 monomers (volume fraction 1.1%). Clusters are rigid lattice animals. Each step picks a cluster uniformly, accepts it with probability N<sub>c</sub><sup>−1/2</sup> (an approximate size-dependent diffusion coefficient), and attempts a unit step in one of six directions; the step is rejected if it would overlap another cluster. After a successful step, every nearest-neighbour contact with another cluster bonds with probability p (the sticking control: 1 gives DLCA, small p gives an RLCA-like regime). On merger the smaller cluster is shifted by a lattice period vector so coordinates remain unwrapped, and R<sub>g</sub> of the merged cluster is recorded. Pooled over all mergers, bin means of log R<sub>g</sub> are fitted against log N for N ≥ 8; the fitted slope is 1/D<sub>f</sub>.</p>
<p>The left panel is the xy projection of the box (brightness is depth). Right: log R<sub>g</sub> against log N with the lines for D<sub>f</sub> = 1.8 and 2.1. Approximations: unit hops of rigid clusters, no rotation, no hydrodynamics, a small box, and a size cut-off near N = 300 so the largest cluster does not feel its periodic image. Expect lattice DLCA to give 1.7–1.9 and the low-p run to approach 2.0–2.1 only roughly, with noticeable uncertainty (stated in the caption as the fit's standard error).</p>`,
caveats: `<p>Status: empirical. The numbers 1.8 and 2.1 are observed to hold in many experimental systems, but sol-gel and light-scattering measurements fix D<sub>f</sub> to about ±0.1 and generally span only one decade of cluster size. Reported values below 1.7 and above 2.2 exist for specific systems with shear, with different particle shape or with stickiness anisotropy. Simulation values depend on the diffusion law and on finite volume fraction; lattice DLCA is known to give slightly different numbers than off-lattice DLCA. The universality classes are a numerical-experimental fact, not a theorem, and their exactness (as opposed to approximate closeness) has not been established.</p>`,
frontier: `<p>Open problems include an analytic derivation of D<sub>f</sub> (even approximate scaling arguments such as the Ball–Witten type give only crude values), the origin of the RLCA kernel exponent, and the behaviour of anisotropic or patchy particles, where aggregation produces open gels rather than compact clusters. Modern work uses confocal microscopy and holography on individual clusters and numerical rheology on gels; the connection between cluster fractal dimension and the elasticity of colloidal gels is an active question in soft-matter physics.</p>`,
build: `<p>Replace the rigid-lattice step by an off-lattice rigid-body simulation with random rotations and a contact-area-dependent sticking probability, then measure D<sub>f</sub> and the kernel exponent λ directly from the merger statistics. Compare with the Smoluchowski equation integrated numerically with the empirically fitted kernel to see whether mean-field scaling reproduces the measured size distribution.</p>`
},
sources: [
 { t: "P. Meakin, Formation of fractal clusters and networks by irreversible diffusion-limited aggregation, Phys. Rev. Lett. 51 (1983) 1119–1122." },
 { t: "M. Kolb, R. Botet, R. Jullien, Scaling of kinetically growing clusters, Phys. Rev. Lett. 51 (1983) 1123–1126." },
 { t: "D. A. Weitz, J. S. Huang, M. Y. Lin, J. Sung, Limits of the fractal dimension for irreversible kinetic aggregation of gold colloids, Phys. Rev. Lett. 54 (1985) 1416–1419." },
 { t: "M. Y. Lin, H. M. Lindsay, D. A. Weitz, R. C. Ball, R. Klein, P. Meakin, Universality in colloid aggregation, Nature 339 (1989) 360–362.", u: "https://doi.org/10.1038/339360a0" },
 { t: "M. Y. Lin, H. M. Lindsay, D. A. Weitz, R. Klein, R. C. Ball, P. Meakin, Universal reaction-limited colloid aggregation, Phys. Rev. A 41 (1990) 2005–2020.", u: "https://doi.org/10.1103/PhysRevA.41.2005" },
 { t: "P. G. J. van Dongen, M. H. Ernst, Dynamic scaling in the kinetics of clustering, Phys. Rev. Lett. 54 (1985) 1396–1399." }
],
controls: [
 { k: "p", label: "sticking probability per contact", type: "select", options: ["1", "0.1", "0.01"], v: "1" }
],
sim: {
 init(S) {
  const L = 40, n = 700, p = +S.p.p, R = S.rand, grid = new Int32Array(L * L * L);
  const cl = [null]; let id = 0;
  while (id < n) { const x = (R() * L) | 0, y = (R() * L) | 0, z = (R() * L) | 0, k = x + L * (y + L * z); if (grid[k]) continue; id++; grid[k] = id; cl.push({ x: [x], y: [y], z: [z], n: 1 }); }
  Object.assign(S.data, { L, N: n, p, grid, cl, alive: n, maxN: 1, steps: 0, bins: {}, fit: null, dirs: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], done: false });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, L = d.L, g = d.grid, cl = d.cl, R = S.rand, m = x => ((x % L) + L) % L;
  const t0 = performance.now();
  while (!d.done && performance.now() - t0 < 8) {
   for (let it = 0; it < 200; it++) {
    const ci = 1 + ((R() * d.N) | 0), c = cl[ci]; if (!c) continue;
    if (R() > Math.pow(c.n, -0.5)) continue;
    d.steps++;
    const dr = d.dirs[(R() * 6) | 0], n = c.n; let ok = true;
    for (let i = 0; i < n; i++) { const k = m(c.x[i] + dr[0]) + L * (m(c.y[i] + dr[1]) + L * m(c.z[i] + dr[2])); if (g[k] && g[k] !== ci) { ok = false; break; } }
    if (!ok) continue;
    for (let i = 0; i < n; i++) g[m(c.x[i]) + L * (m(c.y[i]) + L * m(c.z[i]))] = 0;
    for (let i = 0; i < n; i++) { c.x[i] += dr[0]; c.y[i] += dr[1]; c.z[i] += dr[2]; g[m(c.x[i]) + L * (m(c.y[i]) + L * m(c.z[i]))] = ci; }
    let hit = 0, hi = -1, hd = null;
    for (let i = 0; i < n && !hit; i++) for (let q = 0; q < 6; q++) { const e = d.dirs[q], o = g[m(c.x[i] + e[0]) + L * (m(c.y[i] + e[1]) + L * m(c.z[i] + e[2]))]; if (o && o !== ci && R() < d.p) { hit = o; hi = i; hd = e; break; } }
    if (hit) {
     const o = cl[hit], px = c.x[hi] + hd[0], py = c.y[hi] + hd[1], pz = c.z[hi] + hd[2], qx = m(px), qy = m(py), qz = m(pz);
     let j = 0; for (; j < o.n; j++) if (m(o.x[j]) === qx && m(o.y[j]) === qy && m(o.z[j]) === qz) break;
     const sx = px - o.x[j], sy = py - o.y[j], sz = pz - o.z[j];
     for (let i = 0; i < o.n; i++) { c.x.push(o.x[i] + sx); c.y.push(o.y[i] + sy); c.z.push(o.z[i] + sz); g[m(o.x[i]) + L * (m(o.y[i]) + L * m(o.z[i]))] = ci; }
     c.n += o.n; cl[hit] = null; d.alive--;
     if (c.n > d.maxN) d.maxN = c.n;
     if (c.n >= 8 && c.n <= 320) { let a = 0, b = 0, e = 0; for (let i = 0; i < c.n; i++) { a += c.x[i]; b += c.y[i]; e += c.z[i]; } a /= c.n; b /= c.n; e /= c.n; let s = 0; for (let i = 0; i < c.n; i++) s += (c.x[i] - a) ** 2 + (c.y[i] - b) ** 2 + (c.z[i] - e) ** 2; const rg = Math.sqrt(s / c.n + 0.0); const key = Math.floor(2 * Math.log2(c.n)); const B = d.bins[key] || (d.bins[key] = { s: 0, sn: 0, k: 0 }); B.s += Math.log10(rg); B.sn += Math.log10(c.n); B.k++; }
    }
   }
   if (d.maxN >= 320 || d.alive <= 2 || d.steps > 4e7) d.done = true;
  }
  const xs = [], ys = [], ks = []; for (const k in d.bins) { const B = d.bins[k]; if (B.k >= 3) { xs.push(B.sn / B.k); ys.push(B.s / B.k); ks.push(B.k); } }
  let Df = null, err = 0; if (xs.length >= 3) { const sl = U.slope(xs, ys); Df = 1 / sl; const mx = xs.reduce((a, b) => a + b) / xs.length, my = ys.reduce((a, b) => a + b) / ys.length; let sr = 0, sxx = 0; xs.forEach((x, i) => { sr += (ys[i] - my - sl * (x - mx)) ** 2; sxx += (x - mx) ** 2; }); err = Math.sqrt(sr / Math.max(1, xs.length - 2) / sxx) * Df * Df; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const side = Math.min(S.H - 24, S.W * 0.52), cs = side / L, ox = 12, oy = 12;
  ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.strokeRect(ox, oy, side, side);
  for (let ci = 1; ci <= d.N; ci++) { const c = cl[ci]; if (!c) continue; const hue = (ci * 47) % 360; for (let i = 0; i < c.n; i++) { const zz = m(c.z[i]) / L; ctx.fillStyle = c.n === 1 ? 'rgba(160,170,200,.5)' : `hsl(${hue},70%,${35 + 35 * zz}%)`; ctx.fillRect(ox + m(c.x[i]) * cs, oy + m(c.y[i]) * cs, Math.max(1.5, cs - .5), Math.max(1.5, cs - .5)); } }
  const px = ox + side + 56, pw = S.W - px - 14, ph = Math.min(S.H * 0.55, side * 0.8);
  const P = U.plot(ctx, px, 26, pw, ph, [0.8, 2.6], [0.0, 1.0], { xl: 'log₁₀ N', yl: 'log₁₀ R_g', title: 'pooled merger data' });
  const cx = xs.length ? xs.reduce((a, b) => a + b) / xs.length : 1.5, cy = xs.length ? ys.reduce((a, b) => a + b) / ys.length : 0.5;
  for (const [Dd, col] of [[1.8, '#7fd7ff'], [2.1, '#ffb070']]) { ctx.strokeStyle = col; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(P.X(0.8), P.Y(cy + (0.8 - cx) / Dd)); ctx.lineTo(P.X(2.6), P.Y(cy + (2.6 - cx) / Dd)); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, 'slope 1/' + Dd, P.X(2.05), P.Y(cy + (2.6 - cx) / Dd) + (Dd > 2 ? 14 : -5), { size: 11, color: col }); }
  [1, 2].forEach(v => U.text(ctx, v, P.X(v), 26 + ph + 12, { size: 10, align: 'center', color: '#aab' }));
  ctx.fillStyle = '#fff'; xs.forEach((x, i) => ctx.fillRect(P.X(x) - 3, P.Y(ys[i]) - 3, 6, 6));
  U.text(ctx, `sticking p = ${d.p}`, px, 26 + ph + 38, { size: 12 }); U.text(ctx, `clusters ${d.alive}, largest ${d.maxN}`, px, 26 + ph + 56, { size: 12 });
  U.text(ctx, Df ? `fitted D_f = ${Df.toFixed(2)} ± ${err.toFixed(2)}` : 'collecting statistics', px, 26 + ph + 74, { size: 12, color: '#fff' });
  S.say(`3D lattice CCA, p = ${d.p}: ${d.alive} clusters, largest ${d.maxN}, ${(d.steps / 1e6).toFixed(1)}M moves. ` + (Df ? `Fitted D_f = ${Df.toFixed(2)} ± ${err.toFixed(2)} (reference: DLCA ≈ 1.8, RLCA ≈ 2.1).` : 'Waiting for clusters of N ≥ 8.'));
  if (d.done) return false;
 }
}
});
