ATLAS.topic({
id: "4.9",
title: "Dielectric breakdown and Lichtenberg figures",
hook: "A spark in an insulator draws a branching tree, a Lichtenberg figure. In the Niemeyer–Pietronero–Wiesmann model the tree grows by adding a site next to it with probability proportional to a power η of the electric potential there: η = 1 is diffusion-limited aggregation, η = 0 is a compact Eden cluster, and the fractal dimension slides between them.",
status: "empirical",
statusNote: "The model, its identification with DLA at η = 1 and with the Eden model at η = 0 are exact; the fractal dimensions as a function of η are numerical estimates with no proved values, and the quantitative link to real discharges is approximate.",
dim: { value: 1.7, lo: 1.3, hi: 2, approx: true, text: "numerical: D ≈ 1.7 at η = 1 (DLA), D = 2 at η = 0 (Eden), decreasing for larger η; no exact value for η ≠ 0 is known" },
tags: ["dielectric breakdown", "Laplacian growth", "Lichtenberg figure", "DLA", "Eden model"],
kin: ["3.2", "4.10", "3.7", "1.4"],
sections: {
claim: `<p>When a high voltage breaks down an insulator (acrylic, air along a surface, a gas), a branched discharge channel grows from the electrode; the frozen pattern in a block of plastic is a Lichtenberg figure (after G. C. Lichtenberg, 1777). Niemeyer, Pietronero and Wiesmann (1984) modelled it on a lattice: the discharge cluster is an equipotential (conductor, <span class="m">φ = 0</span>), the potential satisfies the Laplace equation <span class="m">∇²φ = 0</span> outside it with <span class="m">φ = 1</span> on a distant electrode, and the next site added is one of the empty sites adjacent to the cluster, chosen with probability</p>
<div class="eq">P(i) = φ<sub>i</sub><sup>η</sup> / Σ<sub>j</sub> φ<sub>j</sub><sup>η</sup>, &nbsp; i, j on the perimeter.</div>
<p>For <span class="m">η = 1</span> this is exactly the harmonic measure of the cluster, i.e. diffusion-limited aggregation (plate 3.2): a random walker released far away hits the cluster at a perimeter site with probability proportional to <span class="m">φ</span>. For <span class="m">η = 0</span> all perimeter sites are equally likely (Eden model), and the cluster is compact with dimension 2. In between, the dimension decreases from 2 as <span class="m">η</span> grows: larger <span class="m">η</span> means the tips, where <span class="m">φ</span> is large, grow even more selectively. Niemeyer et al. reported <span class="m">D ≈ 1.75</span> for <span class="m">η = 1</span> and compared the pictures with the experimental figures.</p>`,
math: `<h3>The harmonic measure and the generalised model</h3>
<p>Let <span class="m">C<sub>n</sub></span> be the cluster of <span class="m">n</span> sites and <span class="m">φ</span> the solution of the discrete Laplace equation on the complement, with <span class="m">φ = 0</span> on <span class="m">C<sub>n</sub></span> and <span class="m">φ = 1</span> on the outer boundary: <span class="m">φ(x) = ¼ Σ<sub>y∼x</sub> φ(y)</span> at every free site. By the maximum principle <span class="m">0 &lt; φ &lt; 1</span>, and <span class="m">φ<sub>i</sub></span> at a perimeter site is proportional to the probability that a random walker started on the outer boundary first touches the cluster at that site. The flux balance is exact in the discrete setting: <span class="m">Σ<sub>perimeter p</sub> k<sub>p</sub> φ<sub>p</sub> = Σ<sub>outer-adjacent q</sub> (1 − φ<sub>q</sub>)</span>, where <span class="m">k</span> counts the neighbours of the other kind. The page uses this identity as a convergence test.</p>
<h3>Dimension</h3>
<p>The mass–radius relation <span class="m">N(r) = #{x ∈ C : |x − x<sub>0</sub>| &lt; r} ∼ r<sup>D</sup></span> defines <span class="m">D</span>. For <span class="m">η = 0</span> the Eden cluster is compact, <span class="m">D = 2</span> (with a rough surface). For <span class="m">η = 1</span> estimates from large simulations give <span class="m">D ≈ 1.71</span>; there is no proof of its value, only Kesten's bound, which gives <span class="m">D ≥ 3/2</span> for DLA in the plane. For the family <span class="m">η &gt; 0</span> numerical studies find a monotone decrease of the apparent dimension with <span class="m">η</span>; the large-<span class="m">η</span> regime depends delicately on the lattice and on the relaxation precision, and there are conflicting reports on whether the clusters stay fractal.</p>
<p>The model has a continuum analogue, the Hastings–Levitov conformal-map construction of Laplacian growth, in which the cluster is described by iterated conformal maps with random rotations; <span class="m">η</span> is replaced by a parameter controlling the size of the bumps.</p>`,
sim: `<p>The grid is <span class="m">181 × 181</span> sites with the outer electrode at radius 86. The Laplace equation is solved by successive over-relaxation (ω = 1.85) with a warm start from the previous solution: three sweeps after every batch of <span class="m">3</span> added sites. The batch growth is an approximation (the potential is not recomputed after each site); it is the same for all <span class="m">η</span>. The sites of the cluster are coloured by their time of arrival (magma colour map) over the faint potential field. Growth stops at 4000 sites or when the cluster approaches the outer electrode.</p>
<p>When the main cluster has finished, the page grows clusters of up to 2000 sites at <span class="m">η = 0, 0.5, …, 3</span> (the same code) and fills the lower right panel, the fractal dimension against <span class="m">η</span>, from the mass–radius fits. The upper right panel is the mass–radius plot of the current cluster; the caption reports the fitted <span class="m">D</span>, the flux-balance error of the Laplace solver, and the reference values <span class="m">D(0) = 2</span> and <span class="m">D(1) ≈ 1.71</span>.</p>`,
caveats: `<p>The cluster sizes are small (a few thousand sites), so that the fitted dimensions have errors of a few hundredths and a systematic bias towards larger values (finite-size effects: the mass–radius law is fitted over one decade of <span class="m">r</span> or less); the dimension at η = 1 from this page is expected to be somewhere between 1.6 and 1.8, and compact-looking clusters at <span class="m">η = 0</span> have a rough surface which makes the fit slightly below 2. The relaxation has finite precision (the flux error is printed) and the batch growth biases the model slightly. This is a lattice model; no claim is made that real Lichtenberg figures follow it with a particular <span class="m">η</span> (Niemeyer et al. compared patterns by eye).</p>`,
frontier: `<p>Questions include the exact dimension of DLA and of its η-deformations, the universality class of the model and of the growth of the branches, the continuum limit (Hastings–Levitov models and the Laplacian growth equation), and the physical realism of the model for streamer discharges in gases and for treeing in polymers.</p>`,
build: `<p>Replace SOR by a multigrid solver or by random-walk estimation of the harmonic measure to reach clusters of 10<sup>5</sup> sites; study the dependence of the dimension on η with finite-size scaling; add a variable-η model with a threshold (the original dielectric breakdown with a critical field).</p>`
},
sources: [
 { t: "L. Niemeyer, L. Pietronero, H. J. Wiesmann, Fractal dimension of dielectric breakdown, Phys. Rev. Lett. 52 (1984) 1033–1036.", u: "https://doi.org/10.1103/PhysRevLett.52.1033" },
 { t: "T. A. Witten, L. M. Sander, Diffusion-limited aggregation, a kinetic critical phenomenon, Phys. Rev. Lett. 47 (1981) 1400–1403.", u: "https://doi.org/10.1103/PhysRevLett.47.1400" },
 { t: "M. B. Hastings, L. S. Levitov, Laplacian growth as one-dimensional turbulence, Physica D 116 (1998) 244–252.", u: "https://doi.org/10.1016/S0167-2789(97)00244-3" },
 { t: "T. C. Halsey, Diffusion-limited aggregation: a model for pattern formation, Physics Today 53 (11) (2000) 36–41.", u: "https://doi.org/10.1063/1.1334478" },
 { t: "G. C. Lichtenberg, De nova methodo naturam ac motum fluidi electrici investigandi, Novi Commentarii Societatis Regiae Scientiarum Gottingensis 8 (1777) 168–180." }
],
controls: [
 { k: "eta", label: "Exponent η", min: 0, max: 3, step: 0.25, v: 1 }
],
sim: {
 init(S) {
  const d = S.data, n = 181, c = 90, Rb = 86; d.n = n; d.c = c; d.Rb = Rb; d.eta = S.p.eta;
  d.mk = (eta) => { const o = { eta, type: new Uint8Array(n * n), phi: new Float64Array(n * n), t: new Int32Array(n * n), per: [], inPer: new Uint8Array(n * n), N: 0, rmax: 0, steps: 0 };
   for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const r = Math.hypot(x - c, y - c), i = y * n + x; if (r > Rb) { o.type[i] = 2; o.phi[i] = 1; } else o.phi[i] = Math.max(0.02, Math.log(Math.max(r, 1) / 0.5) / Math.log(Rb / 0.5)); }
   d.add(o, c, c); return o; };
  d.add = (o, x, y) => { const i = y * n + x; o.type[i] = 1; o.phi[i] = 0; o.t[i] = o.N; o.N++; o.rmax = Math.max(o.rmax, Math.hypot(x - c, y - c));
   if (o.inPer[i]) { o.inPer[i] = 0; const k = o.per.indexOf(i); o.per[k] = o.per[o.per.length - 1]; o.per.pop(); }
   for (const j of [i - 1, i + 1, i - n, i + n]) if (o.type[j] === 0 && !o.inPer[j]) { o.inPer[j] = 1; o.per.push(j); } };
  d.relax = (o, sweeps) => { const w = 1.85, ph = o.phi, ty = o.type; for (let s = 0; s < sweeps; s++) for (let y = 1; y < n - 1; y++) for (let x = 1; x < n - 1; x++) { const i = y * n + x; if (ty[i] !== 0) continue; const g = 0.25 * (ph[i - 1] + ph[i + 1] + ph[i - n] + ph[i + n]); ph[i] += w * (g - ph[i]); } };
  d.grow = (o, nb) => { for (let b = 0; b < nb; b++) { const per = o.per; let tot = 0; const wts = d.wbuf || (d.wbuf = new Float64Array(8192)); for (let k = 0; k < per.length; k++) { const p = o.phi[per[k]]; wts[k] = o.eta === 0 ? 1 : Math.pow(Math.max(p, 1e-12), o.eta); tot += wts[k]; }
    let r = S.rand() * tot, k = 0; while (k < per.length - 1 && r > wts[k]) { r -= wts[k]; k++; } const i = per[k]; d.add(o, i % n, (i / n) | 0); } o.steps++; };
  d.flux = (o) => { let fin = 0, fout = 0; for (const i of o.per) { let k = 0; for (const j of [i - 1, i + 1, i - n, i + n]) if (o.type[j] === 1) k++; fin += k * o.phi[i]; }
   for (let y = 1; y < n - 1; y++) for (let x = 1; x < n - 1; x++) { const i = y * n + x; if (o.type[i] !== 0) continue; let k = 0; for (const j of [i - 1, i + 1, i - n, i + n]) if (o.type[j] === 2) k++; if (k) fout += k * (1 - o.phi[i]); }
   return Math.abs(fin - fout) / Math.max(fin, 1e-12); };
  d.dimOf = (o) => { const rs = []; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (o.type[y * n + x] === 1) rs.push(Math.hypot(x - c, y - c)); rs.sort((a, b) => a - b); const pts = [], rm = rs[rs.length - 1]; for (let r = 4; r <= 0.75 * rm; r *= 1.25) { let k = 0; while (k < rs.length && rs[k] < r) k++; pts.push([Math.log(r), Math.log(k)]); } if (pts.length < 3) return { D: NaN, pts }; return { D: S.U.slope(pts.map(p => p[0]), pts.map(p => p[1])), pts }; };
  d.cl = d.mk(d.eta); d.relax(d.cl, 150); d.phase = 'main'; d.sweep = []; d.sweepEtas = [0, 0.5, 1, 1.5, 2, 2.5, 3]; d.sw = null; d.swIdx = 0; d.img = S.U.buffer(n, n); d.flxErr = 0; d.Nmax = 4000;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, n = d.n, t0 = performance.now();
  const stopMain = o => o.N >= d.Nmax || o.rmax > 0.82 * d.Rb || o.per.length > 8000;
  if (d.phase === 'main') { const o = d.cl; while (performance.now() - t0 < 8 && !stopMain(o)) { d.relax(o, 3); d.grow(o, 3); } if (stopMain(o)) { d.relax(o, 100); d.flxErr = d.flux(o); d.dm = d.dimOf(o); d.phase = 'sweep'; } }
  else if (d.phase === 'sweep') { while (performance.now() - t0 < 8 && d.swIdx < d.sweepEtas.length) { if (!d.sw) { d.sw = d.mk(d.sweepEtas[d.swIdx]); d.relax(d.sw, 150); } const o = d.sw; if (o.N >= 2000 || o.rmax > 0.8 * d.Rb || o.per.length > 8000) { d.sweep.push([o.eta, d.dimOf(o).D]); d.sw = null; d.swIdx++; } else { d.relax(o, 3); d.grow(o, 3); } } if (d.swIdx >= d.sweepEtas.length) d.phase = 'done'; }
  const o = d.cl, bd = d.img.data, N = Math.max(o.N, 1);
  for (let i = 0; i < n * n; i++) { const k = i * 4; if (o.type[i] === 1) { const cc = U.cmap('magma', 0.15 + 0.85 * (1 - o.t[i] / N)); bd[k] = cc[0]; bd[k + 1] = cc[1]; bd[k + 2] = cc[2]; } else if (o.type[i] === 2) { bd[k] = 40; bd[k + 1] = 40; bd[k + 2] = 60; } else { const v = o.phi[i]; bd[k] = 10 + 40 * v; bd[k + 1] = 16 + 60 * v; bd[k + 2] = 30 + 90 * v; } bd[k + 3] = 255; }
  d.img.put();
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sz = Math.min(H - 70, W * 0.55), gx = 24, gy = 40; ctx.imageSmoothingEnabled = false; ctx.drawImage(d.img.canvas, gx, gy, sz, sz); ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.strokeRect(gx + .5, gy + .5, sz, sz);
  U.text(ctx, 'η = ' + d.eta + ', ' + o.N + ' sites (colour: arrival time; blue: potential φ)', gx, gy - 10, { size: 12, color: '#ffc846' });
  const rx = gx + sz + 50, rw = W - rx - 20, ph = (H - 150) / 2;
  const dm = d.dm || d.dimOf(o), pts = dm.pts;
  let lo = 0, hi = 1; if (pts.length) { lo = pts[0][1]; hi = pts[pts.length - 1][1]; }
  const P1 = U.plot(ctx, rx, 40, rw, ph, [Math.log(3), Math.log(90)], [0, Math.log(8000)], { xl: 'ln r', yl: 'ln N(r)', title: 'mass–radius of the current cluster' });
  ctx.fillStyle = '#ffc846'; pts.forEach(p => { ctx.beginPath(); ctx.arc(P1.X(p[0]), P1.Y(p[1]), 3, 0, 7); ctx.fill(); });
  if (isFinite(dm.D) && pts.length >= 3) { const x0 = pts.reduce((s, p) => s + p[0], 0) / pts.length, y0 = pts.reduce((s, p) => s + p[1], 0) / pts.length; ctx.strokeStyle = 'rgba(255,200,70,.9)'; ctx.beginPath(); ctx.moveTo(P1.X(pts[0][0]), P1.Y(y0 + dm.D * (pts[0][0] - x0))); ctx.lineTo(P1.X(pts[pts.length - 1][0]), P1.Y(y0 + dm.D * (pts[pts.length - 1][0] - x0))); ctx.stroke(); U.text(ctx, 'fitted slope D = ' + dm.D.toFixed(2), rx + 8, 40 + ph - 8, { size: 11 }); }
  const y2 = 40 + ph + 56, P2 = U.plot(ctx, rx, y2, rw, ph, [-0.1, 3.1], [1, 2.1], { xl: 'η', yl: 'dimension D', title: 'fractal dimension against η (clusters of ≤ 2000 sites)' });
  ctx.fillStyle = '#8fb0ff'; d.sweep.forEach(q => { if (isFinite(q[1])) { ctx.beginPath(); ctx.arc(P2.X(q[0]), P2.Y(q[1]), 4, 0, 7); ctx.fill(); } });
  ctx.strokeStyle = 'rgba(126,224,168,.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P2.X(-0.03), P2.Y(2)); ctx.lineTo(P2.X(0.03), P2.Y(2)); ctx.moveTo(P2.X(0.97), P2.Y(1.71)); ctx.lineTo(P2.X(1.03), P2.Y(1.71)); ctx.stroke(); ctx.lineWidth = 1;
  U.text(ctx, 'green: Eden D = 2 (η = 0), DLA D ≈ 1.71 (η = 1)', rx + 8, y2 + ph - 8, { size: 11 });
  const ph1 = d.phase === 'main' ? 'growing' : d.phase === 'sweep' ? 'η sweep ' + d.swIdx + '/' + d.sweepEtas.length : 'finished';
  S.say('η = ' + d.eta + ' (' + ph1 + '): ' + o.N + ' sites, fitted mass–radius dimension ' + (isFinite(dm.D) ? dm.D.toFixed(2) : '…') + ' (references: 2 at η = 0, about 1.71 at η = 1); Laplace-solver flux imbalance ' + (d.flxErr * 100).toFixed(2) + '%.');
 }
}
});
