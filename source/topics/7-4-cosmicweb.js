ATLAS.topic({
id: "7.4",
title: "The cosmic web and the homogeneity scale",
hook: "At separations below about 10 Mpc/h galaxies cluster as a power law with correlation dimension D<sub>2</sub> ≈ 1.2. Pietronero and collaborators argued that this fractal scaling continues to hundreds of Mpc/h; large redshift surveys instead find counts-in-spheres turning over to N(&lt;r) ∝ r³ (D<sub>2</sub> = 3) by about 70–100 Mpc/h. The animation measures D<sub>2</sub>(r) on a Soneira–Peebles hierarchical model of known dimension embedded in a homogeneous background.",
status: "mixed",
statusNote: "Small-scale clustering and the approach to D₂ = 3 near 70–100 Mpc/h are empirical results from SDSS and WiggleZ that agree with ΛCDM; the fractal-universe claim of D₂ ≈ 2 out to about 1000 Mpc/h (Sylos Labini, Montuori, Pietronero) is a disputed minority position; the Soneira–Peebles model is a construction with exactly known dimension, not data.",
dim: { value: 1.2, lo: 1.2, hi: 3, approx: true, text: "galaxy correlation dimension D₂ = 3 − γ ≈ 1.2 for r ≲ 10 Mpc/h (ξ ∼ r<sup>−1.8</sup>), rising to 3 beyond the homogeneity scale of about 70–100 Mpc/h; the model in the animation has exact dimension ln η / ln λ below its outer scale" },
tags: ["cosmology", "large-scale structure", "correlation dimension", "homogeneity", "Soneira–Peebles", "counts-in-spheres"],
kin: ["7.5", "6.9", "3.2", "9.3"],
sections: {
claim: `<p>For a point set of density <span class="m">ρ</span> the mean number of neighbours within distance <span class="m">r</span> of a typical point is <span class="m">N(&lt;r)</span>. A homogeneous distribution has <span class="m">N(&lt;r) = (4π/3)ρ̄r³</span>; a fractal with correlation dimension <span class="m">D<sub>2</sub></span> has <span class="m">N(&lt;r) ∝ r<sup>D<sub>2</sub></sup></span>. The galaxy two-point function is <span class="m">ξ(r) = (r/r<sub>0</sub>)<sup>−γ</sup></span> with <span class="m">γ ≈ 1.8</span>, <span class="m">r<sub>0</sub> ≈ 5 h<sup>−1</sup></span> Mpc, so that <span class="m">D<sub>2</sub> = 3 − γ ≈ 1.2</span> for <span class="m">r ≲ 10 h<sup>−1</sup></span> Mpc, where the clustering is strong (<span class="m">ξ ≫ 1</span>).</p>
<p>The question is where, and whether, <span class="m">D<sub>2</sub></span> reaches 3. The cosmological principle requires it to, and Hogg et al. (2005) found with SDSS luminous red galaxies that counts in spheres grow as <span class="m">r<sup>3</sup></span> above about 70 h<sup>−1</sup> Mpc. Scrimgeour et al. (2012), using over 200,000 WiggleZ galaxies in roughly 1 (Gpc/h)<sup>3</sup>, found <span class="m">D<sub>2</sub></span> within 1% of 3 beyond homogeneity scales of 70–80 h<sup>−1</sup> Mpc (depending on redshift between 0.2 and 0.8) and excluded <span class="m">D<sub>2</sub> &lt; 2.97</span> over about 80–300 h<sup>−1</sup> Mpc at high confidence. Pietronero (1987) and Sylos Labini, Montuori and Pietronero (1998) argued instead for fractal clustering with <span class="m">D<sub>2</sub> ≈ 2</span> to scales of hundreds of Mpc/h or beyond.</p>`,
math: `<h3>Definitions</h3>
<p>For a statistically homogeneous point process with mean density <span class="m">ρ̄</span> the two-point function <span class="m">ξ</span> is defined by <span class="m">dP = ρ̄²(1 + ξ(r))dV<sub>1</sub>dV<sub>2</sub></span>, and the mean neighbour count about a typical point is</p>
<div class="eq">N(&lt;r) = ρ̄ ∫<sub>0</sub><sup>r</sup> 4πs² (1 + ξ(s)) ds, &nbsp; Γ(r) ≡ N(&lt;r)/(4π r³/3) = ρ̄ (1 + ξ̄(r)),</div>
<p>where Γ is Pietronero's conditional density, and the local correlation dimension is <span class="m">D<sub>2</sub>(r) = d ln N(&lt;r)/d ln r</span> (this is the box-counting-type definition of <span class="m">D<sub>2</sub></span> of Grassberger–Procaccia applied to the galaxy set). A power-law <span class="m">ξ = (r/r<sub>0</sub>)<sup>−γ</sup></span> gives <span class="m">D<sub>2</sub> = 3 − γ</span> when <span class="m">ξ ≫ 1</span> (the 1 in <span class="m">1 + ξ</span> is negligible). The two descriptions differ in what they assume about the mean: the standard analysis estimates <span class="m">ρ̄</span> from the survey volume, whereas the fractal analysis does not assume it exists.</p>
<p class="thm"><b>Homogeneity as a property of counts.</b> A distribution is statistically homogeneous at scale <span class="m">R</span> if <span class="m">Γ(r) → ρ̄</span> for <span class="m">r ≥ R</span>, equivalently <span class="m">D<sub>2</sub>(r) → 3</span>. Hogg et al. (2005) tested exactly this "counts in spheres grow as <span class="m">r<sup>3</sup></span>" without assuming a mean density, which answers the objection that the standard estimator presupposes homogeneity.</p>
<h3>Soneira–Peebles hierarchical model (1978)</h3>
<p>Place a sphere of radius <span class="m">R<sub>0</sub></span>. At level 1 put <span class="m">η</span> spheres of radius <span class="m">R<sub>0</sub>/λ</span> with centres uniformly in the parent sphere; repeat for <span class="m">L</span> levels and keep the centres of the last level as points. The number of points within the parent ball of radius <span class="m">r = R<sub>0</sub>λ<sup>−j</sup></span> is <span class="m">η<sup>L−j</sup></span>, so for scales between the last-level and first-level spheres</p>
<div class="eq">N(&lt;r) ∝ r<sup>D</sup>, &nbsp; D = ln η / ln λ.</div>
<p>Soneira and Peebles tuned the parameters so that projected realizations reproduce the Lick galaxy counts and angular correlation function, whose 3D equivalent has <span class="m">γ ≈ 1.8</span> (D ≈ 1.2) with a cutoff at large scales. In the version used here many independent top-level spheres are thrown uniformly into a periodic box. For <span class="m">r ≪ R<sub>0</sub></span> counts see mostly the own cluster (<span class="m">D</span>), and for <span class="m">r ≫ R<sub>0</sub></span> the number of other clusters entering the ball grows as <span class="m">r<sup>3</sup></span>, so <span class="m">Γ(r) → ρ̄</span> with the correction <span class="m">∝ η<sup>L</sup>/r<sup>3</sup></span>, i.e. the approach to homogeneity is a power law and <span class="m">D<sub>2</sub>(r)</span> crosses over to 3 over about a decade beyond <span class="m">R<sub>0</sub></span>.</p>
<p class="warn">The quantitative homogeneity scale is not a feature of the fractal (which has none) but of the cutoff: any measured scale depends on tolerance (1%, 10%) and on the galaxy population (biased tracers cluster more strongly and approach homogeneity more slowly than matter).</p>`,
sim: `<p>A periodic box of 600 h<sup>−1</sup> Mpc contains 144 independent Soneira–Peebles clusters with outer radius <span class="m">R<sub>0</sub> = 50</span> h<sup>−1</sup> Mpc, 4 levels, <span class="m">η = 4</span> children per node and <span class="m">λ = 4<sup>1/D</sup></span>, giving exactly <span class="m">D</span> (slider) in the fractal range; 36,864 points in all (256 per cluster, so the fractal range is only about one decade). Cluster centres are uniform. The picture is a 100 h<sup>−1</sup> Mpc-thick slab sliding along the third axis. In the background the program carries out counts-in-spheres: for 1200 randomly chosen points it counts all neighbours within 300 h<sup>−1</sup> Mpc under periodic boundary conditions (about 4.4 × 10<sup>7</sup> pair tests, spread over frames), accumulates <span class="m">N(&lt;r)</span> in 44 logarithmic bins and plots <span class="m">Γ(r)/ρ̄</span> and the local slope <span class="m">D<sub>2</sub>(r)</span>. It fits <span class="m">D<sub>2</sub></span> over <span class="m">1.5R<sub>0</sub>λ<sup>−(L−1)</sup> ≤ r ≤ R<sub>0</sub>/2</span>, and reports the smallest <span class="m">r &gt; R<sub>0</sub></span> at which <span class="m">Γ/ρ̄</span> falls below 1.1 as a 10%-homogeneity scale; because the own-cluster excess decays like <span class="m">r<sup>−3</sup></span>, this scale is a few times <span class="m">R<sub>0</sub></span> and depends on cluster mass and number, and is not tuned to match the survey values. This is a toy distribution scaled to cosmological-looking units, not galaxy data.</p>`,
caveats: `<p>This plate does not analyse a galaxy catalog; the numbers 70–100 h<sup>−1</sup> Mpc come from published surveys cited above and the model's outer radius and cluster number are arbitrary and its crossover scale is not tuned to the data. The model has no peculiar velocities, no BAO feature (a real <span class="m">ξ</span> has a bump near 105 h<sup>−1</sup> Mpc, so approach to homogeneity is not monotone) and no mass–galaxy bias. Counts-in-spheres on real surveys require complete spheres, K-corrections and survey-geometry masks, and Sylos Labini and others dispute that the standard estimators and the fixed-tolerance criteria are the right test; their position is that <span class="m">D<sub>2</sub> ≈ 2</span> persists to the survey limits. The majority view since SDSS and WiggleZ is that the data are consistent with <span class="m">D<sub>2</sub> = 3</span> beyond about 70–100 h<sup>−1</sup> Mpc, and that the "fractal" range is the nonlinear clustering regime of ΛCDM, whose <span class="m">ξ</span> is a power law only approximately (and not to the same scales as a fractal would require).</p>`,
frontier: `<p>Current work tests homogeneity with the largest samples (BOSS, eBOSS, DESI) and with independent probes such as the uniformity of the Hubble flow in supernova data. Other directions are multifractal and lacunarity analyses of the cosmic web, the scale dependence of <span class="m">D<sub>2</sub></span> under redshift-space distortions and galaxy bias, and the claims of very large structures whose statistical significance against standard expectations is still debated.</p>`,
build: `<p>Download a public halo or galaxy mock (for example a Quijote or Uchuu halo catalog, or a lognormal field you generate yourself from a ΛCDM <span class="m">P(k)</span>), compute <span class="m">N(&lt;r)</span> and <span class="m">D<sub>2</sub>(r)</span> by counts-in-spheres in complete spheres only, and find the scale where <span class="m">D<sub>2</sub> &gt; 2.97</span>. Repeat for subsamples with increasing bias to see how the apparent homogeneity scale moves, and compare with a Soneira–Peebles set tuned to <span class="m">γ = 1.8</span>.</p>`
},
sources: [
 { t: "R. M. Soneira, P. J. E. Peebles, A computer model universe: simulation of the nature of the galaxy distribution in the Lick catalog, Astron. J. 83 (1978) 845–849." },
 { t: "L. Pietronero, The fractal structure of the universe: correlations of galaxies and clusters and the average mass density, Physica A 144 (1987) 257–284." },
 { t: "F. Sylos Labini, M. Montuori, L. Pietronero, Scale-invariance of galaxy clustering, Phys. Rep. 293 (1998) 61–226.", u: "https://arxiv.org/abs/astro-ph/9711073" },
 { t: "D. W. Hogg, D. J. Eisenstein, M. R. Blanton et al., Cosmic homogeneity demonstrated with luminous red galaxies, Astrophys. J. 624 (2005) 54–58.", u: "https://arxiv.org/abs/astro-ph/0411197" },
 { t: "M. I. Scrimgeour et al., The WiggleZ Dark Energy Survey: the transition to large-scale cosmic homogeneity, Mon. Not. R. Astron. Soc. 425 (2012) 116–134.", u: "https://arxiv.org/abs/1205.6812" }
],
controls: [
 { k: "D", label: "model dimension D", min: 1.2, max: 2.6, step: 0.2, v: 1.8 }
],
sim: {
 init(S) {
  const R = S.rand, D = S.p.D, B = 600, R0 = 50, L = 4, eta = 4, lam = Math.pow(eta, 1 / D), Nc = 144;
  const per = Math.pow(eta, L), N = Nc * per;
  const X = new Float32Array(N), Y = new Float32Array(N), Z = new Float32Array(N);
  let n = 0;
  const ball = () => { const u = Math.cbrt(R()), a = S.U.gauss(R), b = S.U.gauss(R), c = S.U.gauss(R), m = Math.hypot(a, b, c) || 1; return [u * a / m, u * b / m, u * c / m]; };
  for (let c = 0; c < Nc; c++) {
   let lev = [[R() * B, R() * B, R() * B]], rad = R0;
   for (let l = 0; l < L; l++) { const nx = []; for (const p of lev) for (let k = 0; k < eta; k++) { const q = ball(); nx.push([p[0] + q[0] * rad, p[1] + q[1] * rad, p[2] + q[2] * rad]); } lev = nx; rad /= lam; }
   for (const p of lev) { X[n] = ((p[0] % B) + B) % B; Y[n] = ((p[1] % B) + B) % B; Z[n] = ((p[2] % B) + B) % B; n++; }
  }
  const nb = 44, lr0 = Math.log(0.05), lr1 = Math.log(300), M = 1200, sel = new Int32Array(M); for (let i = 0; i < M; i++) sel[i] = Math.floor(R() * N);
  Object.assign(S.data, { B, R0, L, eta, lam, D, N, X, Y, Z, nb, lr0, lr1, cnt: new Float64Array(nb), sel, M, ia: 0, rho: N / (B * B * B) });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, { N, X, Y, Z, B, nb, lr0, lr1, cnt, sel, M } = d;
  const t0 = performance.now(), kf = nb / (lr1 - lr0), rmax2 = 300 * 300, hb = B / 2;
  while (d.ia < M && performance.now() - t0 < 7) {
   const a = sel[d.ia], ax = X[a], ay = Y[a], az = Z[a];
   for (let j = 0; j < N; j++) { let dx = Math.abs(X[j] - ax), dy = Math.abs(Y[j] - ay), dz = Math.abs(Z[j] - az); if (dx > hb) dx = B - dx; if (dy > hb) dy = B - dy; if (dz > hb) dz = B - dz; const r2 = dx * dx + dy * dy + dz * dz; if (r2 > rmax2 || r2 === 0) continue; let k = Math.floor((0.5 * Math.log(r2) - lr0) * kf); if (k < 0) k = 0; cnt[k]++; }
   d.ia++;
  }
  const done = d.ia >= M;
  // cumulative
  const rs = [], Ns = []; let run = 0; for (let k = 0; k < nb; k++) { run += cnt[k]; rs.push(Math.exp(lr0 + (k + 1) * (lr1 - lr0) / nb)); Ns.push(run / Math.max(1, d.ia)); }
  const G = rs.map((r, k) => Ns[k] / (4 * Math.PI * r * r * r / 3) / d.rho);
  const loc = rs.map((r, k) => k >= 1 && k < nb - 1 && Ns[k - 1] > 0 ? (Math.log(Ns[k + 1]) - Math.log(Ns[k - 1])) / (Math.log(rs[k + 1]) - Math.log(rs[k - 1])) : NaN);
  const ra = 1.5 * d.R0 / Math.pow(d.lam, d.L - 1), rb = d.R0 / 2, fx = [], fy = [];
  rs.forEach((r, k) => { if (r >= ra && r <= rb && Ns[k] > 0) { fx.push(Math.log(r)); fy.push(Math.log(Ns[k])); } });
  const D2 = fx.length > 3 ? U.slope(fx, fy) : NaN;
  let rh = NaN; for (let k = 0; k < nb; k++) if (rs[k] > d.R0 && G[k] < 1.1) { rh = rs[k]; break; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const sz = Math.min(S.H - 34, S.W * 0.42), ox = 12, oy = 10;
  ctx.fillStyle = '#070810'; ctx.fillRect(ox, oy, sz, sz);
  const z0 = (S.t * 25) % B, th = 100; ctx.fillStyle = 'rgba(190,220,255,.8)';
  for (let i = 0; i < N; i++) { let dz = Z[i] - z0; if (dz < 0) dz += B; if (dz < th) ctx.fillRect(ox + X[i] / B * sz, oy + Y[i] / B * sz, 1.4, 1.4); }
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.strokeRect(ox + .5, oy + .5, sz, sz);
  ctx.strokeStyle = 'rgba(255,122,89,.8)'; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(ox + sz - 14 - d.R0 / B * sz, oy + sz - 14 - d.R0 / B * sz, d.R0 / B * sz, 0, 7); ctx.stroke(); ctx.setLineDash([]);
  U.text(ctx, `slab 100 of ${B} h⁻¹ Mpc; dashed circle: cluster radius R₀ = ${d.R0}`, ox + 2, oy + sz + 15, { size: 10, color: '#99a' });
  const px = ox + sz + 56, pw = S.W - px - 16, ph1 = S.H * 0.32, ph2 = S.H * 0.3;
  const lx = v => Math.log10(v);
  const P1 = U.plot(ctx, px, 20, pw, ph1, [lx(0.05), lx(300)], [-1, 3.2], { xl: 'log₁₀ r (h⁻¹ Mpc, 0.05 to 300)', yl: 'log₁₀ Γ(r)/ρ̄', title: 'conditional density' });
  ctx.fillStyle = '#8fd3ff'; rs.forEach((r, k) => { if (G[k] > 0 && d.ia > 20) ctx.fillRect(P1.X(lx(r)) - 2, P1.Y(Math.log10(G[k])) - 2, 4, 4); });
  ctx.setLineDash([4, 4]); ctx.strokeStyle = '#999'; ctx.beginPath(); ctx.moveTo(P1.X(lx(0.05)), P1.Y(0)); ctx.lineTo(P1.X(lx(300)), P1.Y(0)); ctx.stroke(); ctx.setLineDash([]);
  const y2 = 20 + ph1 + 50;
  const P2 = U.plot(ctx, px, y2, pw, ph2, [lx(0.05), lx(300)], [0, 3.6], { xl: 'log₁₀ r (h⁻¹ Mpc)', yl: 'local D₂(r)', title: 'local correlation dimension' });
  ctx.fillStyle = '#f2d16b'; rs.forEach((r, k) => { if (!isNaN(loc[k]) && loc[k] > 0 && loc[k] < 3.6 && d.ia > 20) ctx.fillRect(P2.X(lx(r)) - 2, P2.Y(loc[k]) - 2, 4, 4); });
  ctx.setLineDash([5, 4]); ctx.strokeStyle = '#ff7a59'; ctx.beginPath(); ctx.moveTo(P2.X(lx(ra)), P2.Y(d.D)); ctx.lineTo(P2.X(lx(rb)), P2.Y(d.D)); ctx.stroke(); ctx.strokeStyle = '#b6f08a'; ctx.beginPath(); ctx.moveTo(P2.X(lx(0.05)), P2.Y(3)); ctx.lineTo(P2.X(lx(300)), P2.Y(3)); ctx.stroke(); ctx.strokeStyle = '#99a'; ctx.beginPath(); ctx.moveTo(P2.X(lx(d.R0)), P2.Y(0)); ctx.lineTo(P2.X(lx(d.R0)), P2.Y(3.6)); ctx.stroke(); ctx.setLineDash([]);
  let ty = y2 + ph2 + 40;
  U.text(ctx, `fitted D₂ over ${ra.toFixed(1)}–${rb.toFixed(0)} Mpc/h: ${isNaN(D2) ? '-' : D2.toFixed(2)}  (exact ln η/ln λ = ${d.D})`, px, ty, { size: 12, color: '#ff7a59' });
  U.text(ctx, `Γ/ρ̄ < 1.1 first at r = ${isNaN(rh) ? '-' : rh.toFixed(0)} Mpc/h; D₂ → 3 (green); R₀ marked grey`, px, ty + 17, { size: 11, color: '#b6f08a' });
  U.text(ctx, 'surveys: D₂ within 1% of 3 beyond about 70–80 Mpc/h (WiggleZ); counts ∝ r³ above 70 (SDSS LRG)', px, ty + 33, { size: 10, color: '#999' });
  S.say(`Soneira–Peebles clusters, D = ${d.D}: counts-in-spheres from ${d.ia} centres give fitted D2 = ${isNaN(D2) ? 'n/a' : D2.toFixed(3)} in the fractal range and Γ/ρ̄ < 1.1 beyond r = ${isNaN(rh) ? 'n/a' : rh.toFixed(0)} h⁻¹ Mpc (model outer radius ${d.R0}); real surveys reach D2 = 3 near 70–100 h⁻¹ Mpc.`);
  if (done && S.t > 12) return false;
 }
}
});
