ATLAS.topic({
id: "5.3",
title: "Electrodeposition fractals",
hook: "Matsushita and co-workers (1984) electrodeposited zinc from a thin layer of ZnSO<sub>4</sub> solution between two electrodes and obtained branched leaves whose mass dimension is near the 1.7 of diffusion-limited aggregation. The analogy is real but partial: the model is a statement about the Laplace field, and the experiments cross over to other morphologies as voltage and concentration change.",
status: "empirical",
statusNote: "Quasi-2D electrodeposits have a DLA-like regime with D ≈ 1.6–1.7 (measured); DLA's own dimension has no proof; the physical link is the Laplace equation for the ion concentration or potential, which holds only in a limit.",
dim: { value: 1.7, lo: 1.6, hi: 1.75, approx: true, text: "mass dimension of the DLA-like regime; planar DLA ≈ 1.71, deposits ≈ 1.6–1.7; other morphologies (dense-branching, dendritic) are not fractal in the same sense" },
tags: ["DLA", "electrochemistry", "Laplacian growth", "noise reduction", "morphology diagram"],
kin: ["3.2", "4.9", "4.10", "6.9"],
sections: {
claim: `<p>Brady and Ball (1984) grew copper from copper sulphate solutions in thin cells and recognised the Witten–Sander structure; Matsushita et al. (1984) did the same for zinc leaves in a circular cell with a ring anode and a point-like cathode at the centre and reported a mass dimension in the DLA range. The physical picture is that ions diffuse in the solution (or drift in an electric field in the supporting-electrolyte limit) towards the growing deposit; tips of the deposit capture the flux preferentially because the potential or concentration field obeys Laplace's equation outside the deposit, so protrusions grow faster than fjords.</p>
<p>Real deposits do not always look like DLA. Grier et al. (1986) and Sawada, Dougherty and Gollub (1986) mapped the morphology as a function of voltage and concentration: ramified fractal growth at low concentration and moderate voltage, dense-branching and dendritic growth with a well-defined tip when the surface kinetics and crystalline anisotropy matter.</p>`,
math: `<h3>From electrochemistry to a Laplace problem</h3>
<p>Let c(x) be the cation concentration in a quasi-2D cell and suppose a quasi-stationary diffusion regime so that <span class="m">∇²c = 0</span> outside the deposit. If the deposit surface is a perfect sink (c = 0, reaction fast compared with diffusion) the local growth velocity is <span class="m">v<sub>n</sub> ∝ ∂<sub>n</sub>c</span>. This is the free-boundary law for Laplacian growth, the same one that DLA realises stochastically: a random walker released from far away is a Brownian trajectory whose first hitting point has the harmonic measure of the deposit (plate 3.2). The correspondence is an identification of the growth law, not a theorem about the electrodeposition experiment.</p>
<p class="conj"><b>DLA dimension.</b> For DLA on <span class="m">ℤ²</span>, <span class="m">N(R) ∼ R<sup>D</sup></span> with <span class="m">D ≈ 1.71</span> (numerical value from large off-lattice simulations, Tolman and Meakin 1989). No proof exists; the best rigorous bound is Kesten's, <span class="m">R<sub>n</sub> ≤ C n<sup>2/3</sup></span>, i.e. <span class="m">D ≥ 3/2</span>.</p>
<h3>Why DLA is a crude model of electrodeposition</h3>
<ul>
<li><b>Surface kinetics.</b> If a finite fraction of arrivals is rejected (sticking probability p &lt; 1), or the interface has a surface tension, the screening that makes the pattern fractal is weakened below a length that grows as p decreases, and the deposit becomes denser on small scales.</li>
<li><b>Noise.</b> A real deposit has about 10<sup>12</sup> ions per grain, so the fluctuations of DLA are much larger than in the experiment. Noise-reduced DLA (Tang 1985; Nittmann and Stanley 1986) requires m hits at a perimeter site before it becomes occupied; with large m the cluster develops anisotropic arms with lattice symmetry (four arms on the square lattice), a hint that the stable continuum limit is dendritic with anisotropy, not fractal.</li>
<li><b>Fields.</b> In the supporting-electrolyte case the field is the electrostatic potential and the boundary condition is a constant potential on the deposit, which gives the same Laplace problem (dielectric-breakdown model with η = 1, plate 4.9); without a supporting electrolyte both migration and diffusion matter.</li>
</ul>
<h3>Measuring the dimension</h3>
<p>The cumulative mass inside radius r from the seed, <span class="m">N(&lt;r) ∼ r<sup>D</sup></span>, is the simplest estimator; box counting gives the same D for DLA clusters when the range is large enough. Both estimators are biased low by finite size and the central crossover (the first few lattice units are compact).</p>`,
sim: `<p>On-lattice radial DLA on a 320×320 grid: a walker is launched on a circle 8 cells outside the cluster and performs a simple random walk; it is discarded at distance 40 beyond the launch radius. When the walker is adjacent to the cluster it tries to attach: with probability p (the sticking control) it counts one hit on its current site, and the site is occupied after m hits (the noise-reduction control, Tang's rule); the walker is removed after each such hit. Particles are coloured by order of arrival. The measured quantity is the log–log slope of N(&lt;r) against r on 8 ≤ r ≤ 0.7 R<sub>max</sub>, which is printed against 1.71. Increasing m produces the four-arm anisotropic growth expected on a square lattice and a slope toward 2 on moderate scales; reducing p fattens the branches. This is a stochastic proxy for the Laplace problem; it is not an electrochemical simulation, and no voltage or concentration enters. The result for p = 1, m = 1 should read 1.6–1.75 for clusters of several thousand particles.</p>`,
caveats: `<p>Status: empirical. Dimensions reported for zinc leaves and copper deposits cluster near 1.6–1.7 but are measured over one to two decades in a rather small number of experiments, and the specific values depend on voltage and concentration; the transition to dense-branching morphology is observed. The DLA dimension itself is numerical. On-lattice DLA is also anisotropic at large sizes (weak four-fold arms), so the lattice used here is itself a source of systematic error, and the finite cluster sizes here (a few thousand particles) bias the fitted D slightly low. A deposit is a time-dependent morphology, not a fixed point; D is meaningful only in the ramified regime.</p>`,
frontier: `<p>Conformal-mapping methods (Hastings–Levitov, 1998) formulate DLA as an iteration of random conformal maps and provide a route to analytic statements; the simplest versions of the model (ALE with η) do not give the DLA dimension, and whether any version does remains open. In electrochemistry, the current practical interest is in dendrite suppression in lithium and zinc batteries, where the same Laplacian instability limits cycle life and where operando imaging now measures the growth front at micrometre resolution.</p>`,
build: `<p>Solve the Laplace equation exactly on the grown cluster with a multigrid or fast Poisson solver each time 100 particles are added, and grow the cluster by the harmonic measure (the dielectric-breakdown model with η = 1) instead of by random walkers. Compare D and the multifractal spectrum of the harmonic measure with the walker version to see how stochastic noise differs from the deterministic field.</p>`
},
sources: [
 { t: "P. Tolman, P. Meakin, Off-lattice and hypercubic-lattice models for diffusion-limited aggregation in dimensionalities 2–8, Phys. Rev. A 40 (1989) 428–437." },
 { t: "T. A. Witten, L. M. Sander, Diffusion-limited aggregation, a kinetic critical phenomenon, Phys. Rev. Lett. 47 (1981) 1400–1403.", u: "https://doi.org/10.1103/PhysRevLett.47.1400" },
 { t: "M. Matsushita, M. Sano, Y. Hayakawa, H. Honjo, Y. Sawada, Fractal structures of zinc metal leaves grown by electrodeposition, Phys. Rev. Lett. 53 (1984) 286–289.", u: "https://doi.org/10.1103/PhysRevLett.53.286" },
 { t: "R. M. Brady, R. C. Ball, Fractal growth of copper electrodeposits, Nature 309 (1984) 225–229.", u: "https://doi.org/10.1038/309225a0" },
 { t: "D. Grier, E. Ben-Jacob, R. Clarke, L. M. Sander, Morphology and microstructure in electrochemical deposition of zinc, Phys. Rev. Lett. 56 (1986) 1264–1267.", u: "https://doi.org/10.1103/PhysRevLett.56.1264" },
 { t: "Y. Sawada, A. Dougherty, J. P. Gollub, Dendritic and fractal patterns in electrolytic metal deposits, Phys. Rev. Lett. 56 (1986) 1260–1263." },
 { t: "C. Tang, Diffusion-limited aggregation and the Saffman–Taylor problem, Phys. Rev. A 31 (1985) 1977–1979." }
],
controls: [
 { k: "m", label: "noise reduction m (hits to fill)", min: 1, max: 20, step: 1, v: 1 },
 { k: "p", label: "sticking probability p", min: 0.05, max: 1, step: 0.05, v: 1 }
],
sim: {
 init(S) {
  const G = 320, c = G / 2, buf = S.U.buffer(G, G);
  for (let i = 0; i < G * G; i++) buf.set(i, 15, 16, 22);
  const grid = new Uint8Array(G * G), cnt = new Uint8Array(G * G), rad = new Int32Array(200);
  grid[c + G * c] = 1; buf.set(c + G * c, 255, 255, 255); rad[0] = 1;
  Object.assign(S.data, { G, c, buf, grid, cnt, rad, N: 1, Rmax: 1, rs: (S.rand() * 4e9) >>> 0 || 7, done: false, D: null });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, G = d.G, c = d.c, grid = d.grid, cnt = d.cnt, buf = d.buf, m = S.p.m, p = S.p.p;
  const t0 = performance.now(); let s = d.rs;
  const maxN = 22000;
  while (!d.done && performance.now() - t0 < 8) {
   for (let w = 0; w < 20; w++) {
    const Rl = d.Rmax + 8, Rk = Rl + 40, Rk2 = Rk * Rk;
    s ^= s << 13; s ^= s >>> 17; s ^= s << 5; const ang = (s >>> 0) / 4294967296 * 6.283185307;
    let x = Math.round(c + Rl * Math.cos(ang)), y = Math.round(c + Rl * Math.sin(ang));
    for (let st = 0; st < 400000; st++) {
     s ^= s << 13; s ^= s >>> 17; s ^= s << 5;
     const r4 = (s >>> 7) & 3; if (r4 === 0) x++; else if (r4 === 1) x--; else if (r4 === 2) y++; else y--;
     const dx = x - c, dy = y - c; if (dx * dx + dy * dy > Rk2 || x < 1 || y < 1 || x >= G - 1 || y >= G - 1) break;
     const k = x + G * y; if (grid[k]) { if (r4 === 0) x--; else if (r4 === 1) x++; else if (r4 === 2) y--; else y++; continue; }
     if (grid[k + 1] || grid[k - 1] || grid[k + G] || grid[k - G]) {
      s ^= s << 13; s ^= s >>> 17; s ^= s << 5;
      if ((s >>> 0) / 4294967296 < p) {
       if (++cnt[k] >= m) { grid[k] = 1; d.N++; const r = Math.sqrt(dx * dx + dy * dy); if (r > d.Rmax) d.Rmax = r; d.rad[Math.min(199, r | 0)]++; const col = U.cmap('magma', 0.15 + 0.8 * Math.min(1, d.N / 12000)); buf.set(k, col[0], col[1], col[2]); }
       break;
      }
     }
    }
   }
   if (d.N >= maxN || d.Rmax > 135) d.done = true;
  }
  d.rs = s;
  // dimension from cumulative mass
  if (d.N > 200) { const cum = []; let a = 0; for (let r = 0; r < 200; r++) { a += d.rad[r]; cum.push(a); } const xs = [], ys = []; for (let r = 8; r <= 0.7 * d.Rmax; r += Math.max(1, r * 0.08)) { xs.push(Math.log10(r)); ys.push(Math.log10(cum[Math.floor(r)])); } if (xs.length > 4) d.D = U.slope(xs, ys); d.xs = xs; d.ys = ys; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const side = Math.min(S.H - 20, S.W * 0.55); buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(buf.canvas, 0, 0, G, G, 10, 10, side, side); ctx.imageSmoothingEnabled = true;
  const px = 10 + side + 60, pw = S.W - px - 14, ph = Math.min(S.H * 0.55, side * 0.75);
  const P = U.plot(ctx, px, 26, pw, ph, [0.6, 2.3], [0, 4.4], { xl: 'log₁₀ r', yl: 'log₁₀ N(<r)', title: 'mass inside radius r' });
  if (d.xs) { ctx.fillStyle = '#fff'; d.xs.forEach((x, i) => ctx.fillRect(P.X(x) - 2, P.Y(d.ys[i]) - 2, 4, 4)); const y0 = d.ys[0], x0 = d.xs[0]; ctx.setLineDash([5, 4]); ctx.strokeStyle = '#ffb070'; ctx.beginPath(); ctx.moveTo(P.X(x0), P.Y(y0)); ctx.lineTo(P.X(2.3), P.Y(y0 + 1.71 * (2.3 - x0))); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, 'slope 1.71', P.X(1.4), P.Y(y0 + 1.71 * (1.4 - x0)) - 12, { size: 11, color: '#ffb070' }); }
  U.text(ctx, `N = ${d.N}, R_max = ${d.Rmax.toFixed(0)}`, px, 26 + ph + 40, { size: 12 }); U.text(ctx, d.D ? `fitted D = ${d.D.toFixed(2)}` : '', px, 26 + ph + 58, { size: 12, color: '#fff' });
  U.text(ctx, `m = ${m}, p = ${p}`, px, 26 + ph + 76, { size: 12, color: '#aab' });
  S.say(`Radial lattice DLA, noise reduction m = ${m}, sticking p = ${p}: N = ${d.N} particles, R_max = ${d.Rmax.toFixed(0)}. ${d.D ? 'Mass–radius D = ' + d.D.toFixed(2) + ' (planar DLA: 1.71; zinc leaves: 1.6–1.7).' : 'Growing.'}`);
  if (d.done) return false;
 }
}
});
