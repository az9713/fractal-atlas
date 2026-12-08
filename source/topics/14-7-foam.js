ATLAS.topic({
id: "14.7",
title: "Soap foam and coarsening",
hook: "In a soap froth the small bubbles shrink and vanish while the large ones grow, and the whole pattern slowly gets coarser. After a while it looks the same at every time, apart from a change of scale. That is a scaling state in time. It is not a fractal.",
status: "theorem",
statusNote: "The von Neumann–Mullins law for 2D cell growth is exact; the resulting growth law (mean area proportional to time) and the existence of a self-similar size distribution are established by experiment and simulation, with the exact limiting distribution still a research topic.",
verdict: { answer: "no", text: "A foam has, at any instant, one typical bubble size and a bounded range of sizes around it; it is not self-similar across scales in space and has no fractal dimension. What is scale-free is its evolution: rescale lengths by the mean bubble size and the distribution of sizes does not change with time. Self-similar in time, not fractal in space." },
dim: null,
tags: ["foam", "coarsening", "scaling state", "von Neumann law", "Potts model"],
kin: ["14.6", "3.8", "13.10", "3.3"],
sections: {
plain: `<p>Blow soap bubbles in a flat tray, or look at the head of a beer. The bubbles press against each other and form a network of thin walls meeting three at a time. Over minutes the foam changes: small bubbles shrink and disappear, their neighbours grow, and the average bubble gets bigger. Gas slowly diffuses through the soap films from small bubbles (where the pressure is higher) into larger ones.</p>
<p>A beautiful rule governs this in two dimensions. A bubble's area changes at a rate that depends only on how many neighbours it has: a bubble with fewer than six sides shrinks, one with more than six grows, and one with exactly six stays the same size. This follows from the fact that the pressure difference across a curved wall is proportional to its curvature, and it is exact (von Neumann, 1952; Mullins, 1956).</p>
<p>A consequence is that the average bubble area grows in proportion to time. And if you watch long enough, the pattern settles into a state where the foam looks statistically the same at all times, if you only zoom out by the right factor. This is called a scaling state. It can look like fractal behaviour, but it is not. At any moment, the foam is made of bubbles of about the same size. There is no tiny structure inside the bubbles that repeats the pattern and no bigger version of the pattern above them: the scale is set by the mean bubble size, and it is only in time that the pattern is self-similar.</p>
<p>The animation simulates this with a standard grain-growth model, the Potts model, which describes soap froth well. Watch the cells coarsen and compare the measured growth law with the exact one. The same mathematics governs grain growth in metals.</p>`,
claim: `<p>In a 2D foam, <span class="m">dA/dt = (π/3) γ M (n − 6)</span> for a cell with <span class="m">n</span> sides (von Neumann 1952, Mullins 1956), and the mean cell area grows linearly in time, <span class="m">⟨A⟩ ∝ t</span>. After a transient the cell-size distribution is time-independent when lengths are scaled by <span class="m">√⟨A⟩</span>. This is scale-invariance in time, not fractal geometry.</p>`,
math: `<h3>The von Neumann–Mullins law</h3>
<p>Soap films meet in threes at 120° (Plateau's rules). A film separating two bubbles with pressure difference <span class="m">Δp</span> has curvature <span class="m">κ = Δp/γ</span> (surface tension <span class="m">γ</span>), and the gas permeates it at a rate proportional to <span class="m">Δp</span> (permeability <span class="m">M</span>). Integrating the normal velocity <span class="m">v = Mγκ</span> around the perimeter of a cell, and using that the total turning of the tangent along the boundary of an <span class="m">n</span>-sided cell with 120° corners is <span class="m">2π − n·(π/3)</span>, gives</p>
<div class="eq">dA/dt = −Mγ ∮ κ ds = −Mγ (2π − nπ/3) = (π/3) M γ (n − 6).</div>
<p class="thm"><b>Theorem (von Neumann 1952, Mullins 1956).</b> The area of an <span class="m">n</span>-sided cell in a 2D froth (or grain in a 2D polycrystal) changes at the constant rate <span class="m">(π/3) Mγ (n−6)</span>, independent of its shape and size.</p>
<p>Since the mean number of sides is 6 (Euler's relation for trivalent planar networks), the total area is conserved while cells with <span class="m">n &lt; 6</span> shrink and disappear. Dimensional analysis then gives the growth law <span class="m">⟨A⟩ ∝ Mγ t</span>, or characteristic length <span class="m">ℓ ∝ t<sup>1/2</sup></span>.</p>
<h3>Scaling state</h3>
<p>Define the normalised size <span class="m">x = A/⟨A⟩</span>. The scaling hypothesis says the probability density <span class="m">P(x, t)</span> becomes time-independent, <span class="m">P(x, t) → P<sub>∞</sub>(x)</span>, while <span class="m">⟨A⟩ ∼ t</span>. This was confirmed experimentally by Stavans and Glazier (Phys. Rev. Lett. 62, 1989) for soap froth and by simulations. The limiting <span class="m">P<sub>∞</sub></span> is not a power law: it has a finite width, small cells are depleted, and the largest cells are a few times the mean size. Hence at each instant there is a single scale, <span class="m">⟨A⟩<sup>1/2</sup></span>.</p>
<h3>The Potts model as a froth</h3>
<p>The large-<span class="m">Q</span> Potts model assigns each lattice site a spin among <span class="m">Q</span> values, with energy <span class="m">E = J ∑<sub>⟨ij⟩</sub> (1 − δ<sub>σ<sub>i</sub>σ<sub>j</sub></sub>)</span> counting unlike neighbours (a boundary-length energy, i.e. surface tension). Metropolis spin flips at low temperature move boundaries by curvature, reproducing 120° junctions, the von Neumann law and a scaling state (Glazier, Anderson and Grest 1990). On a lattice, the growth exponent is the same as for the froth, and the equivalent grain-growth problem in metals obeys <span class="m">ℓ² ∝ t</span> (Burke and Turnbull 1952).</p>`,
sim: `<p>The grid is 160×100 sites with periodic boundaries, <span class="m">Q = 64</span> spin states, and the 8-neighbour (Moore) Potts energy. Each attempted move picks a random site, copies the spin of a random neighbour, and accepts it with Metropolis probability at your temperature <span class="m">T</span> (in units of <span class="m">J</span>). About 1.25 Monte Carlo sweeps (one sweep is one attempt per site) are done per frame. The initial condition is random spins in blocks of side <span class="m">b</span>, the "initial grain size" control. Boundaries are drawn dark.</p>
<p>The characteristic length is estimated as <span class="m">ℓ = N/B</span>, with <span class="m">N</span> the number of sites and <span class="m">B</span> the number of unlike nearest-neighbour bonds. The mean cell area scales as <span class="m">ℓ²</span>, which should grow like <span class="m">t</span> (the von Neumann–Mullins law) after an initial transient. The plot shows <span class="m">log ℓ²</span> against <span class="m">log(sweeps)</span> and the slope fitted over times from 10 sweeps. Lattice effects slow the dynamics at low <span class="m">T</span> and finite size (160×100) ends the scaling when only a few cells are left.</p>`,
caveats: `<p>The Potts model is a standard but approximate model: lattice anisotropy, pinning at low temperature and finite size bias the measured exponent, which often comes out slightly below 1 for the area. Real foams add liquid drainage, three-dimensional structure and film rupture. The limiting size distribution of the scaling state is known numerically and experimentally, but there is no exact analytic form. This plate does not simulate fluid flow or gas diffusion explicitly.</p>`,
uses: `<p>Verifiable: the coarsening laws are used to understand ageing of foams in food (beer head, whipped cream, ice cream), cosmetics, fire-fighting foams and mineral flotation, and the same von Neumann–Mullins mathematics describes grain growth in polycrystalline metals and ceramics, which matters for the strength of materials. Not fractal methods: the quantity of use is the growth law, not a dimension.</p>`,
frontier: `<p>Active topics: the exact form of the scaling state distribution, 3D foam coarsening (where there is no exact analogue of the von Neumann law, but there is a related result of MacPherson and Srolovitz 2007), the role of film drainage in wet foams, and coarsening in biological tissues.</p>`,
build: `<p>Film a soap froth between two glass plates (a Hele-Shaw cell) once a minute with a phone, extract the bubbles, and test the von Neumann law by tracking the area change of individual bubbles against their number of sides. You will see the law hold on average, with scatter from drainage and imperfect geometry.</p>`
},
sources: [
 { t: "J. von Neumann, Discussion: Shape of metal grains, in Metal Interfaces, American Society for Metals (1952) 108–110." },
 { t: "W. W. Mullins, Two-dimensional motion of idealized grain boundaries, J. Appl. Phys. 27 (1956) 900–904.", u: "https://doi.org/10.1063/1.1722511" },
 { t: "J. Stavans, J. A. Glazier, Soap froth revisited: dynamic scaling in the two-dimensional froth, Phys. Rev. Lett. 62 (1989) 1318–1321.", u: "https://doi.org/10.1103/PhysRevLett.62.1318" },
 { t: "J. A. Glazier, M. P. Anderson, G. S. Grest, Coarsening in the two-dimensional soap froth and the large-Q Potts model: a detailed comparison, Phil. Mag. B 62 (1990) 615–645.", u: "https://doi.org/10.1080/13642819008206554" },
 { t: "D. Weaire, S. Hutzler, The Physics of Foams, Oxford University Press (1999)." },
 { t: "R. D. MacPherson, D. J. Srolovitz, The von Neumann relation generalized to coarsening of three-dimensional microstructures, Nature 446 (2007) 1053–1055.", u: "https://doi.org/10.1038/nature05745" }
],
tour: { k: "T" },
controls: [
 { k: "T", label: "Temperature T", min: 0.3, max: 1.2, step: 0.3, v: 0.6 },
 { k: "b", label: "Initial grain size (sites)", min: 1, max: 4, step: 1, v: 2 }
],
sim: {
 init(S) {
  const NX = 160, NY = 100, d = S.data, Q = 64, b = S.p.b, rnd = S.rand;
  d.NX = NX; d.NY = NY; d.s = new Uint8Array(NX * NY); d.Q = Q;
  const bx = Math.ceil(NX / b), by = Math.ceil(NY / b), blk = new Uint8Array(bx * by); for (let i = 0; i < blk.length; i++) blk[i] = (rnd() * Q) | 0;
  for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) d.s[y * NX + x] = blk[Math.floor(y / b) * bx + Math.floor(x / b)];
  d.buf = S.U.buffer(NX, NY); d.sweeps = 0; d.hist = []; d.pal = []; for (let q = 0; q < Q; q++) { const c = S.U.cmap('viridis', ((q * 37) % Q) / Q); d.pal.push([c[0] * 0.8 + 40, c[1] * 0.8 + 30, c[2] * 0.8 + 40]); }
  d.nb = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]]; d.fit = null;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, NX = d.NX, NY = d.NY, s = d.s, T = S.p.T, rnd = S.rand, nb = d.nb;
  const tries = 20000;
  for (let k = 0; k < tries; k++) {
   const x = (rnd() * NX) | 0, y = (rnd() * NY) | 0, i = y * NX + x, o = s[i], nn = nb[(rnd() * 8) | 0], nx = (x + nn[0] + NX) % NX, ny = (y + nn[1] + NY) % NY, ns = s[ny * NX + nx];
   if (ns === o) continue;
   let eo = 0, en = 0; for (let q = 0; q < 8; q++) { const xx = (x + nb[q][0] + NX) % NX, yy = (y + nb[q][1] + NY) % NY, c = s[yy * NX + xx]; if (c !== o) eo++; if (c !== ns) en++; }
   const dE = en - eo; if (dE <= 0 || rnd() < Math.exp(-dE / T)) s[i] = ns;
  }
  d.sweeps += tries / (NX * NY);
  // render
  const b = d.buf;
  for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const i = y * NX + x, c = s[i], edge = c !== s[y * NX + (x + 1) % NX] || c !== s[((y + 1) % NY) * NX + x]; const p = d.pal[c]; if (edge) b.set(i, 12, 12, 18); else b.set(i, p[0], p[1], p[2]); }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const pw = Math.min(W * 0.58, (H - 80) * 1.6), ph = pw / 1.6, px = 16, py = 44;
  b.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(b.canvas, px, py, pw, ph); ctx.imageSmoothingEnabled = true;
  U.text(ctx, 'Coarsening froth (Potts model): sweeps = ' + d.sweeps.toFixed(0), px, py - 10);
  if (S.n % 4 === 0) {
   let B = 0; for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const c = s[y * NX + x]; if (c !== s[y * NX + (x + 1) % NX]) B++; if (c !== s[((y + 1) % NY) * NX + x]) B++; }
   const l = (NX * NY) / Math.max(B, 1); d.hist.push([d.sweeps, l]); d.cur = l;
   const xs = [], ys = []; for (const q of d.hist) if (q[0] >= 10) { xs.push(Math.log(q[0])); ys.push(Math.log(q[1] * q[1])); }
   d.fit = xs.length > 10 ? U.slope(xs.slice(Math.floor(xs.length * 0.3)), ys.slice(Math.floor(ys.length * 0.3))) : null;
  }
  const qx = px + pw + 70, qw = W - qx - 24, qh = H * 0.45, qy = 60;
  const pts = d.hist.filter(q => q[0] >= 1).map(q => [Math.log(q[0]), Math.log(q[1] * q[1])]);
  let ylo = 0, yhi = 4; if (pts.length) { ylo = Math.min(...pts.map(q => q[1])); yhi = Math.max(...pts.map(q => q[1])); }
  const P = U.plot(ctx, qx, qy, qw, qh, [0, Math.log(Math.max(d.sweeps, 40)) + 0.2], [ylo - 0.2, yhi + 0.6], { xl: 'log(time, sweeps)', yl: 'log(mean cell area ~ length²)', title: 'Cells grow in proportion to time' });
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 1.6; ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(P.X(q[0]), P.Y(q[1])) : ctx.moveTo(P.X(q[0]), P.Y(q[1]))); ctx.stroke();
  if (pts.length > 5) { const q0 = pts[Math.floor(pts.length * 0.4)]; ctx.strokeStyle = 'rgba(255,211,107,.7)'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(P.X(q0[0]), P.Y(q0[1])); ctx.lineTo(P.X(q0[0] + 3), P.Y(q0[1] + 3)); ctx.stroke(); ctx.setLineDash([]); }
  U.text(ctx, 'dashed gold: slope 1 (von Neumann–Mullins)', qx + 6, qy + qh - 8, { size: 11, color: '#ffd36b' });
  U.text(ctx, 'measured slope of area vs time: ' + (d.fit === null ? '...' : d.fit.toFixed(2)), qx, qy + qh + 44, { size: 15, color: '#8fd3ff' });
  U.text(ctx, 'theory: 1 (mean area proportional to time)', qx, qy + qh + 68, { size: 13 });
  S.say('Measured area growth exponent ' + (d.fit === null ? '...' : d.fit.toFixed(2)) + ' (von Neumann-Mullins: mean area proportional to time, exponent 1). The foam always has one typical bubble size, so it is self-similar in time, not a spatial fractal. Potts-model simulation.');
 }
}
});
