ATLAS.topic({
id: "5.8",
title: "Gelation as percolation",
hook: "Flory and Stockmayer (1941, 1943) solved gelation exactly on a tree: bonds form at random, a gel appears at α<sub>c</sub> = 1/(f − 1), and the gel fraction vanishes linearly. Stauffer, Coniglio and Adam (1982) and de Gennes argued that real gelation is bond percolation on a lattice with loops, where the exponents are the three-dimensional percolation ones (β ≈ 0.418, not 1) and gel clusters are fractals of dimension 2.52.",
status: "mixed",
statusNote: "Proved: Flory–Stockmayer exponents on the Bethe lattice; the existence of a percolation threshold and its exponent inequalities. Numerical: 3D exponents to 4 digits (Wang et al. 2013). Empirical and partly contested: which universality class a given chemical gel belongs to (mean-field versus 3D percolation).",
dim: { value: 2.523, approx: true, text: "mass dimension of the incipient infinite cluster of 3D bond percolation, d<sub>f</sub> = 3 − β/ν = 2.5229 (numerical); 4 in the Bethe/mean-field limit (mean-field value d<sub>f</sub> = 4, valid above d = 6)" },
tags: ["gelation", "percolation", "Flory–Stockmayer", "Bethe lattice", "cluster size distribution", "universality"],
kin: ["3.3", "5.1", "5.10", "3.8"],
sections: {
claim: `<p>When monomers of functionality f react irreversibly to form bonds, clusters grow until a single connected network spans the sample: the sol–gel transition. Flory (1941) and Stockmayer (1943) assumed that bonds form independently and that no closed loops form (Bethe-lattice or tree statistics). They obtained the gel point <span class="m">α<sub>c</sub> = 1/(f − 1)</span>, a gel fraction that vanishes linearly at the threshold, and a cluster-size distribution <span class="m">n<sub>s</sub> ∼ s<sup>−5/2</sup></span> at the gel point. Stauffer, Coniglio and Adam (1982) pointed out that this is the percolation problem on a tree, and that real gels, in which monomers occupy sites in a 3D space, should be described by percolation on a lattice with closed loops: the gel point is higher (loops waste bonds), the gel fraction vanishes with the 3D exponent β ≈ 0.42, and the clusters are fractals. Mechanical exponents (viscosity, modulus) near the gel point were similarly interpreted by de Gennes (1976, 1979) as percolation conductivity exponents.</p>`,
math: `<h3>Bond percolation and the gel fraction</h3>
<p>Each bond of a lattice is occupied independently with probability p. Let <span class="m">P<sub>∞</sub>(p)</span> be the probability that a site belongs to an infinite cluster (the gel fraction) and <span class="m">n<sub>s</sub>(p)</span> the number of s-clusters per site. Near <span class="m">p<sub>c</sub></span> the scaling hypothesis gives</p>
<div class="eq">P<sub>∞</sub> ∼ (p − p<sub>c</sub>)<sup>β</sup>, &nbsp; ξ ∼ |p − p<sub>c</sub>|<sup>−ν</sup>, &nbsp; n<sub>s</sub> ∼ s<sup>−τ</sup> f(s/s<sub>ξ</sub>), &nbsp; s<sub>ξ</sub> ∼ |p − p<sub>c</sub>|<sup>−1/σ</sup>,</div>
<p>with hyperscaling relations <span class="m">d<sub>f</sub> = d − β/ν</span> and <span class="m">τ = 1 + d/d<sub>f</sub></span>, and <span class="m">σ = 1/(ν d<sub>f</sub>)</span>.</p>
<p class="thm"><b>Bethe lattice (Fisher and Essam 1961; Flory–Stockmayer).</b> On the Bethe lattice with coordination z the critical probability is <span class="m">p<sub>c</sub> = 1/(z − 1)</span> and with T the probability that a branch does not lead to infinity, <span class="m">T = 1 − p + p T<sup>z−1</sup></span>, <span class="m">P<sub>∞</sub> = 1 − T<sup>z</sup></span>. Expanding around p<sub>c</sub> gives β = 1, and the other exponents are γ = 1, ν = 1/2, σ = 1/2 and τ = 5/2. These are the mean-field exponents, expected to be exact for d &gt; 6 and proved for nearest-neighbour percolation in sufficiently high dimension (Hara and Slade 1990 by the lace expansion; Fitzner and van der Hofstad 2017 for d ≥ 11). For the cubic lattice z = 6 the Bethe value is p<sub>c</sub> = 0.2, and the bond-percolation threshold p<sub>c</sub> = 0.248 811 82(10) (Wang et al. 2013) is higher, because loops reduce the number of independent paths.</p>
<p class="emp"><b>Three dimensions.</b> Monte Carlo gives 1/ν = 1.1410(15) and β/ν = 0.47705(15), so ν ≈ 0.876, β ≈ 0.418, d<sub>f</sub> ≈ 2.5230 and τ = 1 + 3/d<sub>f</sub> ≈ 2.189. In two dimensions the exponents are exact (conformal field theory, proved for site percolation on the triangular lattice, Smirnov 2001 and Smirnov–Werner 2001): β = 5/36, ν = 4/3, d<sub>f</sub> = 91/48, τ = 187/91.</p>
<h3>Mapping chemistry onto percolation</h3>
<p>In a real gel monomers are not on a lattice, bonds form between near neighbours, and bonding is a kinetic process with cyclisation. The percolation mapping predicts a gel point shifted from Flory–Stockmayer in the direction of more bonding (intramolecular loops are 'wasted' bonds), which is observed. Predicted mechanical exponents (modulus <span class="m">G ∼ (p − p<sub>c</sub>)<sup>t</sup></span> with t ≈ 2.0 in 3D, viscosity exponent s ≈ 0.7 in the percolation picture) differ from the mean-field values (t = 3, s = 0), and experiments report values in both classes depending on the chemistry and on the elasticity mechanism (entropic versus bond-bending).</p>`,
sim: `<p>Newman–Ziff bond percolation on a 64×64×64 simple cubic lattice (262 144 sites, 786 432 bonds, free boundaries). The bonds are placed in a uniformly random order; after each batch of bonds the union–find structure gives the largest cluster, from which P<sub>∞</sub> ≈ s<sub>max</sub>/N is plotted against p = (bonds placed)/(786 432) together with the analytic Bethe-lattice curve for the same coordination z = 6 (p<sub>c</sub> = 0.2). The fitted effective exponent β is the log–log slope of s<sub>max</sub>/N versus p − 0.24881 over 0.025 ≤ p − p<sub>c</sub> ≤ 0.09. When p reaches the control value the program records the finite-cluster size distribution (clusters excluding the largest), log-binned, and fits the exponent τ over 3 ≤ s ≤ 300. The slice shows z = 32 with the largest cluster in orange and finite clusters in random colours. One realization on one L; the mapping from p to chemical conversion is not modelled. Expected: effective β of 0.4–0.5 (finite-size and correction-to-scaling effects, asymptotic 0.418), and at p = p<sub>c</sub> an exponent τ near 2.19 against Bethe 2.5.</p>`,
caveats: `<p>Status: mixed. The mean-field and percolation classes are both mathematically well-defined; the interpretation of any particular gelling system is empirical. Experiments on near-critical gels (light scattering, rheology) have given exponents consistent with 3D percolation in some systems and with Flory–Stockmayer or intermediate values in others; cluster-size distributions are broadened by polydispersity, and rheological exponents depend on whether the network is entropic or isostatic. Effective exponents from fits within a decade of p − p<sub>c</sub> are not asymptotic: for this plate's L = 64 lattice the finite-size and correction terms are visible. The bond-percolation threshold of the cubic lattice is not exactly known; only the numerical value 0.248 811 82(10) is.</p>`,
frontier: `<p>Gel-like transitions now matter in biological condensates and in vitrimers, where bond exchange and phase separation interplay with percolation (the 'sticker–spacer' framework for biomolecular condensates is a percolation-coupled phase separation). Rigorous work includes the proof of mean-field exponents for percolation in high dimensions (Hara–Slade; Fitzner–van der Hofstad), the Kozma–Nachmias results for the incipient infinite cluster in high dimensions (plate 5.10), and numerics for higher-order critical quantities in d = 3, 4, 5.</p>`,
build: `<p>Replace the lattice by a random geometric network of monomers with functionality f and measure the gel point and exponents as a function of how frequently intramolecular loops are allowed. Reproduce the shift of the gel point relative to 1/(f − 1) and test whether the apparent exponents interpolate between the mean-field and the 3D values.</p>`
},
sources: [
 { t: "P. J. Flory, Molecular size distribution in three dimensional polymers. I. Gelation, J. Am. Chem. Soc. 63 (1941) 3083–3090." },
 { t: "W. H. Stockmayer, Theory of molecular size distribution and gel formation in branched-chain polymers, J. Chem. Phys. 11 (1943) 45–55." },
 { t: "D. Stauffer, A. Coniglio, M. Adam, Gelation and critical phenomena, Adv. Polym. Sci. 44 (1982) 103–158." },
 { t: "P.-G. de Gennes, On a relation between percolation theory and the elasticity of gels, J. Phys. Lett. (Paris) 37 (1976) L1–L2." },
 { t: "J. Wang, Z. Zhou, W. Zhang, T. M. Garoni, Y. Deng, Bond and site percolation in three dimensions, Phys. Rev. E 87 (2013) 052107.", u: "https://arxiv.org/abs/1302.0421" },
 { t: "M. E. J. Newman, R. M. Ziff, Efficient Monte Carlo algorithm and high-precision results for percolation, Phys. Rev. Lett. 85 (2000) 4104–4107.", u: "https://arxiv.org/abs/cond-mat/0005264" }
],
controls: [
 { k: "ps", label: "histogram taken at p =", options: ["0.2488", "0.20", "0.30"], v: "0.2488" }
],
sim: {
 init(S) {
  const L = 64, N = L * L * L, NB = 3 * N, R = S.rand;
  const order = new Int32Array(NB); for (let i = 0; i < NB; i++) order[i] = i;
  for (let i = NB - 1; i > 0; i--) { const j = (R() * (i + 1)) | 0, t = order[i]; order[i] = order[j]; order[j] = t; }
  const par = new Int32Array(N); for (let i = 0; i < N; i++) par[i] = -1; // negative: root with size
  Object.assign(S.data, { L, N, NB, order, par, nb: 0, smax: 1, curve: [], hist: null, ps: +S.p.ps, buf: S.U.buffer(L, L), colors: null, done: false });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, L = d.L, N = d.N, par = d.par;
  const find = x => { let r = x; while (par[r] >= 0) r = par[r]; while (par[x] >= 0) { const n = par[x]; par[x] = r; x = n; } return r; };
  const target = Math.round(d.ps * d.NB), end = Math.round(0.42 * d.NB);
  let steps = 0;
  while (d.nb < end && steps < 14000) {
   const b = d.order[d.nb], s = b % N, dir = (b / N) | 0, x = s % L, y = ((s / L) | 0) % L, z = (s / (L * L)) | 0; let t = -1;
   if (dir === 0 && x < L - 1) t = s + 1; else if (dir === 1 && y < L - 1) t = s + L; else if (dir === 2 && z < L - 1) t = s + L * L;
   if (t >= 0) { let a = find(s), c = find(t); if (a !== c) { if (par[a] > par[c]) { const q = a; a = c; c = q; } par[a] += par[c]; par[c] = a; if (-par[a] > d.smax) d.smax = -par[a]; } }
   d.nb++; steps++;
   if (d.nb % 1500 === 0) d.curve.push([d.nb / d.NB, d.smax / N]);
   if (d.nb === target) { const cnt = new Map(); let big = 0; for (let i = 0; i < N; i++) if (par[i] < 0) { if (-par[i] > big) big = -par[i]; } let skipped = false; for (let i = 0; i < N; i++) if (par[i] < 0) { const sz = -par[i]; if (sz === big && !skipped) { skipped = true; continue; } cnt.set(sz, (cnt.get(sz) || 0) + 1); } const bins = []; for (let k = 0; k < 20; k++) { const lo = Math.pow(1.6, k), hi = Math.pow(1.6, k + 1); let c = 0, w = 0; cnt.forEach((v, sz) => { if (sz >= lo && sz < hi) { c += v; } }); w = hi - lo; if (c > 0) bins.push([Math.sqrt(lo * hi), c / w / N]); } d.hist = bins; d.big = big; }
  }
  if (d.nb >= end) d.done = true;
  // slice picture
  const z0 = L >> 1, buf = d.buf; const root = new Int32Array(L * L);
  let bigRoot = -1, bs = 0; for (let i = 0; i < L * L; i++) { const r = find(i + z0 * L * L); root[i] = r; }
  // largest cluster root: find via smax
  for (let i = 0; i < L * L; i++) { const r = root[i]; if (-par[r] === d.smax) { bigRoot = r; break; } }
  for (let i = 0; i < L * L; i++) { const r = root[i], sz = -par[r]; if (r === bigRoot && sz > 50) buf.set(i, 255, 160, 60); else if (sz === 1) buf.set(i, 22, 24, 34); else { const h = (r * 2654435761 >>> 0) % 360; const c = [80 + (h % 120), 90 + ((h * 7) % 110), 160 + (h % 80)]; buf.set(i, c[0], c[1], c[2]); } }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const side = Math.min(S.W * 0.27, S.H * 0.5); buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(buf.canvas, 0, 0, L, L, 10, 24, side, side); ctx.imageSmoothingEnabled = true;
  U.text(ctx, 'slice z = 32 (largest cluster orange)', 10, 18, { size: 11, color: '#aab' });
  const p = d.nb / d.NB, zc = 6; let T = 0.5; const bethe = pp => { let t = 0.5; for (let i = 0; i < 400; i++) t = 1 - pp + pp * Math.pow(t, zc - 1); return 1 - Math.pow(t, zc); };
  const px = side + 70, pw = S.W - px - 14, h1 = (S.H - 150) * 0.5, h2 = (S.H - 150) * 0.5;
  const P1 = U.plot(ctx, px, 22, pw, h1, [0, 0.42], [0, 1], { xl: 'bond probability p', yl: 'gel fraction', title: 'P∞(p): L = 64 cubic vs Bethe z = 6' });
  ctx.strokeStyle = '#ffb070'; ctx.beginPath(); for (let i = 0; i <= 100; i++) { const pp = 0.42 * i / 100, y = pp < 0.2 ? 0 : bethe(pp); i ? ctx.lineTo(P1.X(pp), P1.Y(y)) : ctx.moveTo(P1.X(pp), P1.Y(y)); } ctx.stroke();
  ctx.fillStyle = '#fff'; d.curve.forEach(c => ctx.fillRect(P1.X(c[0]) - 1.5, P1.Y(c[1]) - 1.5, 3, 3));
  ctx.setLineDash([3, 4]); ctx.strokeStyle = '#8fd3ff'; ctx.beginPath(); ctx.moveTo(P1.X(0.24881), P1.Y(0)); ctx.lineTo(P1.X(0.24881), P1.Y(1)); ctx.stroke(); ctx.strokeStyle = '#ffb070'; ctx.beginPath(); ctx.moveTo(P1.X(0.2), P1.Y(0)); ctx.lineTo(P1.X(0.2), P1.Y(1)); ctx.stroke(); ctx.setLineDash([]);
  U.text(ctx, 'p_c = 0.2488', P1.X(0.2488) + 4, P1.Y(0.92), { size: 10, color: '#8fd3ff' }); U.text(ctx, '1/(z−1) = 0.2', P1.X(0.2) - 4, P1.Y(0.8), { size: 10, color: '#ffb070', align: 'right' });
  // beta fit
  const xs = [], ys = []; d.curve.forEach(c => { const e = c[0] - 0.24881; if (e >= 0.025 && e <= 0.09) { xs.push(Math.log10(e)); ys.push(Math.log10(c[1])); } }); const beta = xs.length >= 4 ? U.slope(xs, ys) : null;
  const P2 = U.plot(ctx, px, 22 + h1 + 44, pw, h2, [0, 2.6], [-8, -1], { xl: 'log₁₀ s', yl: 'log₁₀ n_s (per site, per unit s)', title: `finite-cluster sizes at p = ${d.ps}` });
  let tau = null;
  if (d.hist) { ctx.fillStyle = '#fff'; const hx = [], hy = []; d.hist.forEach(h => { const lx = Math.log10(h[0]), ly = Math.log10(h[1]); if (ly < -1.05 && ly > -8) ctx.fillRect(P2.X(lx) - 2.5, P2.Y(ly) - 2.5, 5, 5); if (h[0] >= 3 && h[0] <= 300) { hx.push(lx); hy.push(ly); } }); if (hx.length >= 4) tau = -U.slope(hx, hy); const a = hx[0] === undefined ? 0.5 : hx[0], b = hy[0] === undefined ? -3 : hy[0]; for (const [tt, col] of [[2.189, '#8fd3ff'], [2.5, '#ffb070']]) { ctx.setLineDash([4, 4]); ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(P2.X(a), P2.Y(b)); ctx.lineTo(P2.X(2.6), P2.Y(b - tt * (2.6 - a))); ctx.stroke(); ctx.setLineDash([]); } U.text(ctx, 'slope −2.189', P2.X(1.7), P2.Y(b - 2.189 * 0.9) + 20, { size: 10, color: '#8fd3ff' }); U.text(ctx, 'slope −5/2', P2.X(1.1), P2.Y(b - 2.5 * 0.5) - 6, { size: 10, color: '#ffb070' }); }
  const ty = 22 + h1 + 44 + h2 + 36;
  U.text(ctx, beta !== null ? `fitted β (0.025 ≤ p − p_c ≤ 0.09) = ${beta.toFixed(2)};  3D percolation 0.418, Bethe 1` : `p = ${p.toFixed(3)}, sweeping…`, px, ty, { size: 12, color: '#fff' });
  U.text(ctx, tau !== null ? `τ_eff = ${tau.toFixed(2)} at p = ${d.ps};  3D 2.189, Bethe 2.5` : '', px, ty + 17, { size: 12, color: '#fff' });
  S.say(`p = ${p.toFixed(3)}, largest cluster ${(100 * d.smax / N).toFixed(1)}% of sites. ${beta !== null ? 'Effective β = ' + beta.toFixed(2) + ' (3D 0.418, Bethe 1). ' : ''}${tau !== null ? 'Cluster-size exponent τ_eff = ' + tau.toFixed(2) + ' at p = ' + d.ps + ' (3D 2.19 at p_c, Bethe 2.5).' : ''}`);
  if (d.done) return false;
 }
}
});
