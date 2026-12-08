ATLAS.topic({
id: "18.10",
title: "Dental plaque and biofilms",
hook: "Bacteria grown on a plate of agar form colonies whose shape depends on how much food there is: smooth discs when food is rich, branching fingers when it is scarce. The branched ones look like diffusion-limited aggregates.",
verdict: { answer: "partly", text: "Bacillus subtilis colonies grown on agar under nutrient and agar-hardness stress form branched patterns that resemble diffusion-limited aggregation (Matsushita and Fujikawa 1990; a later modelling paper states that the fractal dimension is very similar to that of DLA, 1.71 in the plane, but gives no number of its own). That is a real morphology on a petri dish, covering a few decades of size at most. For dental plaque and biofilms on surfaces in general I found no verified fractal dimension, and the structures there are different (mushroom-shaped towers and water channels)." },
status: "empirical",
statusNote: "Branched DLA-like bacterial colonies on agar are published and well studied; the nutrient-limited growth explanation is accepted for that situation; a fractal dimension for dental plaque specifically is not something I could find.",
dim: { value: 1.71, approx: true, text: "Box (mass) dimension of two-dimensional diffusion-limited aggregates, about 1.71 (Witten and Sander 1981; Meakin 1983), which colonies in the DLA-like regime are said to resemble. I could not retrieve a measured value for <i>B. subtilis</i> colonies from the sources I read, so none is claimed for them." },
tags: ["bacteria", "biofilm", "DLA", "colony", "nutrient limitation"],
kin: ["3.2", "5.1", "11.7", "13.4"],
sections: {
plain: `<p>Dental plaque is a biofilm: a layer of bacteria stuck to a surface in a slime they make themselves. Biofilms grow on teeth, on pipes, on stones in a river and on the inside of catheters. In the laboratory, the simplest way to look at how a bacterial colony grows is to put a drop of bacteria on a flat dish of agar jelly and wait.</p>
<p>What grows depends on food and on how stiff the jelly is. With plenty of food, the colony is a smooth disc. When food is scarce and the jelly is firm, the colony grows branching fingers, much like frost on a window. The Japanese physicists Matsushita and Fujikawa studied this for <i>Bacillus subtilis</i> and compared the branched colonies to a computer model called diffusion-limited aggregation, in which particles wander randomly and stick to a growing cluster. The reason the comparison works: the colony eats the food around it, food diffuses slowly in from outside, and the tips of the branches catch most of it and starve what is behind them. Tips grow faster, and the pattern branches.</p>
<p>Is a plaque biofilm on a tooth a fractal? I could not find a verified measurement, and the structure of mature biofilms (towers, channels) is a different thing. What the petri-dish colony offers is a real example, over a limited range of scales, of a growth rule that produces a branching pattern with a dimension below 2.</p>
<p>The animation grows a model colony by random walkers. The <b>nutrient</b> slider sets how likely a wandering particle is to stick on contact: low nutrient means the first contact sticks (branched, DLA-like), rich nutrient means many contacts fail and the colony fills in (compact). The live mass-radius measurement shows the dimension rising from about 1.7 toward 2.</p>`,
claim: `<p>Fujikawa and Matsushita (1989, 1990) found that <i>Bacillus subtilis</i> colonies on agar form patterns that change with nutrient concentration and agar hardness: compact discs at rich nutrient and soft agar, and DLA-like branching at low nutrient and hard agar. A phase diagram of such patterns (five regimes, including concentric rings and a rough compact regime) is described in the modelling literature (Bonachela, Nadell, Xavier and Levin, J. Stat. Phys. 144, 303, 2011). The branched regime is said there to have a fractal dimension very similar to that of DLA. A numerical dimension for the bacterial colony itself was not available in what I could read.</p>`,
math: `<h3>Diffusion-limited aggregation</h3>
<p>Witten and Sander (1981) defined DLA: a seed at the origin; particles released far away perform random walks and stick irreversibly on first contact. The cluster of <span class="m">N</span> particles has radius of gyration <span class="m">R ∼ N<sup>1/D</sup></span> with <span class="m">D ≈ 1.71</span> in two dimensions (numerical; no proof) and the density-density correlation decays as <span class="m">r<sup>D−2</sup></span>. Mass inside radius <span class="m">r</span> from the seed: <span class="m">M(r) ∝ r<sup>D</sup></span>.</p>
<h3>Why growth of a nutrient-eating colony is Laplacian</h3>
<p>If the colony consumes nutrient at its boundary much faster than it diffuses in, the nutrient concentration <span class="m">c</span> is quasi-static and harmonic outside the colony, <span class="m">∇²c = 0</span>, with <span class="m">c = 0</span> on the colony; growth velocity is proportional to <span class="m">∂c/∂n</span> at the boundary. DLA is the stochastic version of this Laplacian growth: the probability a walker hits a given surface site is the harmonic measure, largest at tips. Shielding of fjords by tips makes the structure branch (Mullins–Sekerka instability).</p>
<h3>Sticking probability: from DLA to compact growth</h3>
<p>If a walker that touches the cluster sticks only with probability <span class="m">s &lt; 1</span>, it can wander along the surface and enter fjords; at length scales beyond a crossover <span class="m">ξ(s)</span> the cluster is still DLA-like, but below it the aggregate is compact. As <span class="m">s → 0</span> growth approaches the Eden model, whose clusters are compact with dimension 2 and rough boundary. The animation's nutrient slider is a modelling device that maps richer nutrient to smaller <span class="m">s</span>: <span class="m">s = 1.05 − n</span>. This mapping is an illustration, not a derived relation between agar chemistry and sticking.</p>
<h3>Mass-radius measurement</h3>
<p>The animation computes <span class="m">M(r)</span>, the number of occupied sites within distance <span class="m">r</span> of the seed centre, for <span class="m">r</span> from 4 sites to 60% of the cluster radius, and fits <span class="m">log M</span> vs <span class="m">log r</span>. Finite-size effects bias the result by a few hundredths in the best case.</p>`,
sim: `<p>A 240 × 240 lattice. A walker is released on a circle 6 sites outside the cluster, moves one site per step in a random direction (never onto an occupied site), is removed if it wanders 60 sites beyond the release circle, and sticks on touching a cluster site with probability <span class="m">s = 1.05 − n</span> where <b>n</b> is the Nutrient slider. 120,000 walker steps are done per frame. <b>Founding cells</b> sets the number of seeds (1 or 6) arranged on a small ring. Colour shows when each site was added. The right panel plots <span class="m">log M(r)</span> against <span class="m">log r</span> and prints the fitted slope as the measured dimension. The run ends when the cluster reaches radius 100 or 9000 sites, shows the result and starts again with a new random seed. It is a model of aggregation, not a simulation of cell biology: cells do not divide, consume nutrient or secrete slime.</p>`,
caveats: `<p>The link between DLA and bacterial colonies is an analogy supported by qualitative morphology and by modelling; the Princeton modelling paper I read notes that the colony roughness exponent in compact regimes differs from the simplest growth model (KPZ), so even for the colony the DLA picture only covers one regime of the phase diagram. I located no verified fractal dimension for dental plaque, and mature biofilms on surfaces are shaped by flow, cell division, matrix secretion and detachment as well as diffusion. The DLA value 1.71 is a numerical result, and finite-size estimates vary with the range fitted.</p>`,
frontier: `<p>Current work models colonies with agent-based simulations that include cell mechanics, nutrient fields and matrix production, and asks which universality class governs the rough compact regime (the Princeton paper reports quenched KPZ-like exponents in simulation, roughness about 0.68). Whether biofilm architecture in teeth and pipes can be summarised by a few scaling exponents is an open question, which I did not find resolved in the sources I read.</p>`,
build: `<p>Grow your own colony model on a nutrient field: solve diffusion of a nutrient with a consumption term on a grid, let cells divide where the nutrient exceeds a threshold, and scan the two parameters (initial nutrient, diffusion coefficient) to reproduce compact, branched and ramified colonies. Measure the mass-radius dimension in each regime and see where it sits relative to 1.71 and 2.</p>`,
uses: `<p>No established practical use of a fractal dimension of dental plaque or biofilm that I could verify. In microbiology research the morphology of colonies on agar is used as a readout of how growth depends on nutrient and surface conditions; DLA and related models are used to explain it.</p>`
},
sources: [
 { t: "M. Matsushita and H. Fujikawa, Diffusion-limited growth in bacterial colony formation, Physica A 168 (1990) 498–506.", u: "https://doi.org/10.1016/0378-4371(90)90402-E" },
 { t: "T. A. Witten and L. M. Sander, Diffusion-limited aggregation, a kinetic critical phenomenon, Phys. Rev. Lett. 47 (1981) 1400–1403.", u: "https://doi.org/10.1103/PhysRevLett.47.1400" },
 { t: "J. A. Bonachela, C. D. Nadell, J. B. Xavier and S. A. Levin, Universality in bacterial colonies, J. Stat. Phys. 144 (2011) 303–315.", u: "https://arxiv.org/abs/1108.1937" },
 { t: "J. W. T. Wimpenny and R. Colasanti, A unifying hypothesis for the structure of microbial biofilms based on cellular automaton models, FEMS Microbiol. Ecol. 22 (1997) 1–16.", u: "https://doi.org/10.1111/j.1574-6941.1997.tb00351.x" }
],
controls: [
 { k: "nut", label: "Nutrient (rich = high)", min: 0.1, max: 1, step: 0.15, v: 0.1 },
 { k: "seeds", label: "Founding cells", min: 1, max: 6, step: 5, v: 1 }
],
sim: {
 init(S) {
  const d = S.data, n = 240; d.n = n; d.g = new Int32Array(n * n).fill(-1); d.xs = []; d.ys = []; d.R = 3; d.cx = n / 2; d.cy = n / 2; d.w = false; d.D = NaN; d.mr = [];
  d.buf = S.U.buffer(n, n); d.ps = Math.max(0.03, Math.min(1, 1.05 - S.p.nut));
  const put = (x, y) => { d.g[y * n + x] = d.xs.length; d.xs.push(x); d.ys.push(y); };
  if (S.p.seeds === 1) put(n / 2, n / 2); else for (let i = 0; i < S.p.seeds; i++) { const a = i / S.p.seeds * 6.2832; put(Math.round(n / 2 + 6 * Math.cos(a)), Math.round(n / 2 + 6 * Math.sin(a))); }
  d.R = 8;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, n = d.n, g = d.g, r = S.rand, cx = d.cx, cy = d.cy;
  const done = d.R > 100 || d.xs.length > 9000;
  let budget = done ? 0 : 120000;
  const dxs = [1, -1, 0, 0], dys = [0, 0, 1, -1];
  while (budget > 0) {
   if (!d.w) { const a = r() * 6.2832, RR = d.R + 6; d.wx = Math.round(cx + RR * Math.cos(a)); d.wy = Math.round(cy + RR * Math.sin(a)); d.w = true; }
   let x = d.wx, y = d.wy; const rk2 = (d.R + 60) * (d.R + 60);
   while (budget > 0) {
    budget--; const k = (r() * 4) | 0, nx = x + dxs[k], ny = y + dys[k];
    if (nx < 1 || ny < 1 || nx >= n - 1 || ny >= n - 1) { d.w = false; break; }
    if (g[ny * n + nx] >= 0) continue; x = nx; y = ny;
    const ddx = x - cx, ddy = y - cy; if (ddx * ddx + ddy * ddy > rk2) { d.w = false; break; }
    if (g[y * n + x + 1] >= 0 || g[y * n + x - 1] >= 0 || g[(y + 1) * n + x] >= 0 || g[(y - 1) * n + x] >= 0) {
     if (r() < d.ps) { g[y * n + x] = d.xs.length; d.xs.push(x); d.ys.push(y); const rr = Math.sqrt(ddx * ddx + ddy * ddy); if (rr > d.R) d.R = rr; d.w = false; break; }
    }
   }
   if (d.w) { d.wx = x; d.wy = y; }
  }
  const N = d.xs.length, data = d.buf.data;
  for (let i = 0; i < n * n; i++) { data[i * 4] = 18; data[i * 4 + 1] = 20; data[i * 4 + 2] = 28; data[i * 4 + 3] = 255; }
  for (let i = 0; i < N; i++) { const c = U.cmap('viridis', Math.min(1, i / 9000)), k = (d.ys[i] * n + d.xs[i]) * 4; data[k] = c[0]; data[k + 1] = c[1]; data[k + 2] = c[2]; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const side = Math.min(H * 0.9, W * 0.55); ctx.save(); ctx.imageSmoothingEnabled = false; d.buf.put(); ctx.drawImage(d.buf.canvas, 16, 30, side, side); ctx.restore();
  U.text(ctx, 'model colony: ' + N + ' cells, radius ' + d.R.toFixed(0) + (done ? '  (run finished)' : ''), 16, 20, { size: 12 });
  if (S.n % 12 === 0 && N > 200) {
   const xsr = [], ysr = []; const rm = d.R * 0.6; for (let rr = 4; rr <= rm; rr *= 1.25) { let c = 0; for (let i = 0; i < N; i++) { const a = d.xs[i] - cx, b = d.ys[i] - cy; if (a * a + b * b <= rr * rr) c++; } xsr.push(Math.log10(rr)); ysr.push(Math.log10(c)); }
   d.mr = [xsr, ysr]; if (xsr.length >= 4) d.D = U.slope(xsr, ysr);
  }
  const px = 16 + side + 60, pw = W - px - 20, ph = H * 0.5, Pl = U.plot(ctx, px, 40, pw, ph, [0.5, 2.2], [0, 4], { xl: 'log10 (distance from centre, sites)', yl: 'log10 (cells within distance)', title: 'mass inside radius r' });
  if (d.mr.length) { ctx.fillStyle = '#8fd3ff'; for (let i = 0; i < d.mr[0].length; i++) { ctx.beginPath(); ctx.arc(Pl.X(d.mr[0][i]), Pl.Y(d.mr[1][i]), 3, 0, 7); ctx.fill(); } }
  if (d.mr.length) { const x0 = d.mr[0][0], y0 = d.mr[1][0]; ctx.setLineDash([4, 4]); ctx.strokeStyle = '#ff8fa3'; ctx.beginPath(); ctx.moveTo(Pl.X(x0), Pl.Y(y0)); ctx.lineTo(Pl.X(2.2), Pl.Y(y0 + 1.71 * (2.2 - x0))); ctx.stroke(); ctx.strokeStyle = '#8be0c0'; ctx.beginPath(); ctx.moveTo(Pl.X(x0), Pl.Y(y0)); ctx.lineTo(Pl.X(2.2), Pl.Y(y0 + 2 * (2.2 - x0))); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, 'slope 1.71 (DLA)', Pl.X(1.45), Pl.Y(y0 + 1.71 * (1.45 - x0)) + 18, { size: 11, color: '#ff8fa3' }); U.text(ctx, 'slope 2 (compact)', Pl.X(0.75), Pl.Y(y0 + 2 * (0.75 - x0)) - 26, { size: 11, color: '#8be0c0' }); }
  U.text(ctx, 'measured dimension ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + '  (sticking probability ' + d.ps.toFixed(2) + ')', px, 40 + ph + 34, { color: '#fff' });
  S.say('Model colony with sticking probability ' + d.ps.toFixed(2) + ' (nutrient ' + S.p.nut.toFixed(2) + '): measured mass-radius dimension ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + '. Reference: DLA about 1.71 (Witten and Sander 1981); compact growth 2. Branched B. subtilis colonies are described as DLA-like (Matsushita and Fujikawa 1990), but I found no measured colony dimension, and none for dental plaque.');
  if (done) return false;
 }
}
});
