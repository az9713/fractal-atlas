ATLAS.topic({
id: "14.1",
title: "A crumpled paper ball",
hook: "Squash a sheet of paper into a ball and it is neither a solid sphere nor a flat sheet. Weigh the paper inside a growing radius and the mass grows with a power of the radius between 2 and 3. Here a simulated sheet is squeezed in a shrinking sphere and the same measurement is made.",
status: "empirical",
statusNote: "Measured mass-size exponents for crumpled sheets are reported roughly between 2.3 and 2.5 in several experiments and simulations, but they depend on how hard the ball is squeezed, on the sheet's thickness and on the number of crumpling steps; the measured range of sizes is small.",
verdict: { answer: "partly", text: "Mass inside a radius r grows roughly as r to the power 2.3–2.5 in experiments and simulations, measured over a factor of ten in size at best, with the exponent drifting as the ball is compressed. That is a fractal-like scaling over a short range, not a clean fractal; the exact exponent is not universal." },
dim: { value: 2.4, lo: 2.3, hi: 2.5, approx: true, text: "Mass dimension (exponent of mass versus radius) of crumpled sheets, reported values about 2.3–2.5; it depends on compaction and sheet properties and holds only over a limited range of sizes." },
tags: ["crumpling", "mass dimension", "thin sheets", "ridges", "molecular dynamics"],
kin: ["14.8", "14.2", "10.5", "5.3"],
sections: {
plain: `<p>Take a sheet of paper and crumple it into a ball. The ball is mostly air, but not randomly so: the paper forms a network of sharp ridges and flat facets, with smaller creases between larger ones. If you could weigh the paper that lies within different distances from the centre, you would find that the weight grows more slowly than it would for a solid ball. For a solid ball the weight grows as the cube of the radius (doubling the radius multiplies the weight by eight); for a flat sheet as the square (by four). For a crumpled ball it grows somewhere in between, like the radius to the power 2.3 to 2.5 in several experiments. That in-between number is the "mass dimension", and a non-whole value is what fractal means here.</p>
<p>Two cautions keep this honest. First, the range of sizes is short: the ball is only some ten or twenty paper thicknesses across at the smallest and a few centimetres at most, so the measurement covers about one factor of ten at best. Second, the exponent is not a fixed constant of nature. A loose ball gives a number near 2 (it is mostly flat sheet), a tightly compressed ball a number nearer 3, and the paper's thickness, stiffness and how many times it was folded all matter. So "crumpled paper is a fractal" is true only in the loose sense of a limited-range power law.</p>
<p>The animation squeezes a simulated elastic sheet of about 2,500 beads in a shrinking sphere, with beads that cannot pass through each other, and measures the weight-versus-radius curve as it goes. It is a physical model of a sheet, not a photograph or scan of paper; try loosening the ball or making the sheet floppier and watch the exponent change.</p>`,
claim: `<p>The mass <span class="m">M(r)</span> of a crumpled sheet within radius <span class="m">r</span> of its centre of mass follows approximately <span class="m">M(r) ∝ r<sup>D</sup></span> with <span class="m">2 &lt; D &lt; 3</span> (reports of about 2.3–2.5) over a limited range of <span class="m">r</span>. The exponent depends on compaction and on material, so it is not universal.</p>`,
math: `<h3>Mass dimension</h3>
<p>For a set of mass <span class="m">M</span> with centre <span class="m">c</span>, the mass–radius relation is</p>
<div class="eq">M(r) = #{ points with |x − c| &lt; r } ∝ r<sup>D</sup>,</div>
<p>valid for <span class="m">a ≪ r ≪ R</span>, with <span class="m">a</span> the sheet thickness (or bead size) and <span class="m">R</span> the ball radius. A flat sheet gives <span class="m">D = 2</span>; a uniformly filled ball <span class="m">D = 3</span>. A fully filled ball has no fractal range; the measured <span class="m">D</span> in between is the slope in the crossover from the sheet-like small scales to the ball-like large scales.</p>
<h3>Why crumpling concentrates the bending</h3>
<p>A thin elastic sheet stores energy in bending (cost ∝ <span class="m">κ ∫ H² dA</span>, with bending rigidity <span class="m">κ ∝ Y h³</span>) and in stretching (cost ∝ <span class="m">Y h ∫ ε² dA</span>, with Young's modulus <span class="m">Y</span> and thickness <span class="m">h</span>). Because bending is much cheaper than stretching for small <span class="m">h</span>, the sheet avoids stretching: it deforms isometrically except in thin regions. Under confinement the deformation is concentrated into ridges (curved lines of width <span class="m">∼ (h² L)<sup>1/3</sup></span>) joined at vertices (conical points), whose total length scales with the ball size; Witten's review (2007) explains this "stress focusing". The ridge network is hierarchical but is not an exact self-similar structure.</p>
<p class="emp"><b>Empirical findings.</b> Blair and Kudrolli (PRL 94, 2005) scanned crumpled paper by laser topography and found that surface roughness is self-affine with a Hurst exponent of 0.72 ± 0.01 and that ridge-length statistics follow power laws, consistent with a hierarchical network of ridges. Matan, Williams, Witten and Nagel (PRL 88, 2002) measured how a crumpled Mylar sheet's size shrinks under force and found a power-law dependence of the ball's size on the applied force and a logarithmic relaxation in time. Vliegenthart and Gompper (Nature Materials 5, 2006) simulated forced crumpling of self-avoiding sheets by molecular dynamics and reported a mass–size scaling with an exponent that depends on compression and sheet rigidity. Cambou and Menon (PNAS 108, 2011) imaged the full three-dimensional structure of a sheet crumpled into a ball by X-ray tomography and analysed its ridge and layer structure. Those papers differ in the exact exponents they report; values near 2.3–2.5 are often quoted for crumpled-paper mass dimension in the older and educational literature.</p>`,
sim: `<p>The sheet is a triangular lattice of 50×50 beads (2,500) with unit rest-length springs between neighbours (stretching, <span class="m">k = 4</span>) and springs spanning two collinear bonds (resisting bending, <span class="m">k<sub>b</sub></span> is your "bending stiffness"). Non-bonded beads repel with a soft core of diameter 0.9, so the sheet cannot pass through itself. The beads sit in a spherical wall whose radius shrinks smoothly from 60 to your chosen final radius over about 13 seconds. Dynamics are overdamped (position proportional to force), with a Euler step of 0.04 and three steps per frame, plus tiny random kicks to break symmetry. Everything is in lattice units.</p>
<p>The cloud is drawn in rotating projection, coloured by the bead's original row in the flat sheet, so you can see how the sheet folds. Every ten frames the number of beads within radius <span class="m">r</span> of the centre of mass is counted for ten radii between 20 % and 100 % of the 95th-percentile radius, and the log-log slope is printed. The total range is under one decade, which is exactly the limitation of real experiments. This is a coarse-grained model with no real paper parameters: the measured exponent is a property of the model, to be compared qualitatively with the literature.</p>`,
caveats: `<p>The scaling range of real crumpled balls is about one decade; the exponent depends on thickness, compaction, number of crumpling cycles and the material (paper, Mylar, aluminium foil). Reported values differ between laboratories, and some analyses find the mass–size relation is not a clean power law at all. The simulation has 2,500 beads, so the smallest resolved scale is only a couple of bead diameters. The measurement of the exponent from the simulation fluctuates and moves as the ball is compressed.</p>`,
uses: `<p>No established practical use of the fractal dimension of crumpled paper. The physics of crumpling (stress focusing, energy of ridges, compaction under force) is relevant to engineering of thin shells, packaging, deployable structures and graphene sheets, and it is an active research topic, but the quoted mass exponent is not used as a design parameter.</p>`,
frontier: `<p>Recent work uses X-ray tomography to image crumpled sheets in 3D, studies memory and ageing of crumpled sheets, relates crumpling to packing of ridges and to the statistics of mechanical response, and explores crumpled graphene and engineered mechanical metamaterials.</p>`,
build: `<p>Crumple sheets of several thicknesses of paper by a standard protocol (a fixed number of squeezes), weigh and measure the ball diameter, and compute mass versus diameter across a set of balls of different sizes. Compare the exponent with the one you get from the mass-versus-radius measurement of a single ball, if you can slice it. The comparison shows how the "mass dimension" depends on exactly what you measure.</p>`
},
sources: [
 { t: "A. D. Cambou, N. Menon, Three-dimensional structure of a sheet crumpled into a ball, Proc. Natl. Acad. Sci. USA 108 (2011) 14741–14745.", u: "https://doi.org/10.1073/pnas.1019192108" },
 { t: "D. L. Blair, A. Kudrolli, Geometry of crumpled paper, Phys. Rev. Lett. 94 (2005) 166107.", u: "https://doi.org/10.1103/PhysRevLett.94.166107" },
 { t: "K. Matan, R. B. Williams, T. A. Witten, S. R. Nagel, Crumpling a thin sheet, Phys. Rev. Lett. 88 (2002) 076101.", u: "https://doi.org/10.1103/PhysRevLett.88.076101" },
 { t: "G. A. Vliegenthart, G. Gompper, Forced crumpling of self-avoiding elastic sheets, Nature Materials 5 (2006) 216–221.", u: "https://doi.org/10.1038/nmat1581" },
 { t: "T. A. Witten, Stress focusing in elastic sheets, Rev. Mod. Phys. 79 (2007) 643–675.", u: "https://doi.org/10.1103/RevModPhys.79.643" }
],
controls: [
 { k: "Rf", label: "Final ball radius (lattice units)", min: 14, max: 30, step: 2, v: 18 },
 { k: "kb", label: "Bending stiffness", min: 0.1, max: 3, step: 0.3, v: 1 }
],
sim: {
 init(S) {
  const L = 50, n = L * L, d = S.data, rnd = S.rand; d.L = L; d.n = n;
  d.X = new Float32Array(n * 3); d.F = new Float32Array(n * 3);
  const idx = (i, j) => i * L + j;
  for (let i = 0; i < L; i++) for (let j = 0; j < L; j++) { const k = idx(i, j); d.X[3 * k] = j + 0.5 * (i & 1) - L / 2; d.X[3 * k + 1] = (i - L / 2) * 0.866; d.X[3 * k + 2] = (rnd() - .5) * 0.3; }
  const nb = (i, j, dd) => { const odd = i & 1; const O = [[0, 1], [0, -1], [-1, odd ? 1 : 0], [-1, odd ? 0 : -1], [1, odd ? 1 : 0], [1, odd ? 0 : -1]][dd]; const ni = i + O[0], nj = j + O[1]; return ni < 0 || nj < 0 || ni >= L || nj >= L ? -1 : idx(ni, nj); };
  const b1 = [], b2 = [], adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < L; i++) for (let j = 0; j < L; j++) { const k = idx(i, j); for (const dd of [0, 4, 5]) { const m = nb(i, j, dd); if (m >= 0) { b1.push(k, m); adj[k].push(m); adj[m].push(k); const m2 = nb(Math.floor(m / L), m % L, dd); if (m2 >= 0) b2.push(k, m2); } } }
  d.b1 = Int32Array.from(b1); d.b2 = Int32Array.from(b2); d.adj = adj;
  d.G = 72; d.head = new Int32Array(d.G ** 3); d.nxt = new Int32Array(n); d.steps = 0; d.slope = 0; d.hist = null;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, n = d.n, X = d.X, F = d.F, b1 = d.b1, b2 = d.b2, adj = d.adj, G = d.G, kb = S.p.kb, Rf = S.p.Rf;
  const dt = 0.04, ks = 4, kr = 10, kw = 6, sig = 0.9, off = G / 2, total = 3000;
  for (let sub = 0; sub < 3; sub++) {
   const R = Math.max(Rf, 60 - (60 - Rf) * d.steps / (total * 0.8)); d.steps++;
   F.fill(0);
   for (let q = 0; q < b1.length; q += 2) { const a = b1[q], b = b1[q + 1], dx = X[3 * b] - X[3 * a], dy = X[3 * b + 1] - X[3 * a + 1], dz = X[3 * b + 2] - X[3 * a + 2], r = Math.sqrt(dx * dx + dy * dy + dz * dz) + 1e-9, f = ks * (r - 1) / r; F[3 * a] += f * dx; F[3 * a + 1] += f * dy; F[3 * a + 2] += f * dz; F[3 * b] -= f * dx; F[3 * b + 1] -= f * dy; F[3 * b + 2] -= f * dz; }
   for (let q = 0; q < b2.length; q += 2) { const a = b2[q], b = b2[q + 1], dx = X[3 * b] - X[3 * a], dy = X[3 * b + 1] - X[3 * a + 1], dz = X[3 * b + 2] - X[3 * a + 2], r = Math.sqrt(dx * dx + dy * dy + dz * dz) + 1e-9, f = kb * (r - 2) / r; F[3 * a] += f * dx; F[3 * a + 1] += f * dy; F[3 * a + 2] += f * dz; F[3 * b] -= f * dx; F[3 * b + 1] -= f * dy; F[3 * b + 2] -= f * dz; }
   d.head.fill(-1);
   for (let k = 0; k < n; k++) { const cx = Math.min(G - 1, Math.max(0, Math.floor(X[3 * k] + off))), cy = Math.min(G - 1, Math.max(0, Math.floor(X[3 * k + 1] + off))), cz = Math.min(G - 1, Math.max(0, Math.floor(X[3 * k + 2] + off))), c = (cx * G + cy) * G + cz; d.nxt[k] = d.head[c]; d.head[c] = k; }
   for (let k = 0; k < n; k++) {
    const cx = Math.floor(X[3 * k] + off), cy = Math.floor(X[3 * k + 1] + off), cz = Math.floor(X[3 * k + 2] + off), ak = adj[k];
    for (let ax = -1; ax <= 1; ax++) for (let ay = -1; ay <= 1; ay++) for (let az = -1; az <= 1; az++) {
     const x = cx + ax, y = cy + ay, z = cz + az; if (x < 0 || y < 0 || z < 0 || x >= G || y >= G || z >= G) continue;
     for (let m = d.head[(x * G + y) * G + z]; m >= 0; m = d.nxt[m]) {
      if (m <= k) continue; let bd = false; for (let t = 0; t < ak.length; t++) if (ak[t] === m) { bd = true; break; } if (bd) continue;
      const dx = X[3 * m] - X[3 * k], dy = X[3 * m + 1] - X[3 * k + 1], dz = X[3 * m + 2] - X[3 * k + 2], r2 = dx * dx + dy * dy + dz * dz;
      if (r2 < sig * sig) { const r = Math.sqrt(r2) + 1e-9, f = -kr * (sig - r) / r; F[3 * k] += f * dx; F[3 * k + 1] += f * dy; F[3 * k + 2] += f * dz; F[3 * m] -= f * dx; F[3 * m + 1] -= f * dy; F[3 * m + 2] -= f * dz; }
     }
    }
   }
   for (let k = 0; k < n; k++) {
    const x = X[3 * k], y = X[3 * k + 1], z = X[3 * k + 2], r = Math.sqrt(x * x + y * y + z * z);
    if (r > R) { const f = -kw * (r - R) / r; F[3 * k] += f * x; F[3 * k + 1] += f * y; F[3 * k + 2] += f * z; }
    for (let c = 0; c < 3; c++) X[3 * k + c] += dt * F[3 * k + c] + 0.002 * (S.rand() - .5);
   }
  }
  const R = Math.max(Rf, 60 - (60 - Rf) * d.steps / (total * 0.8));
  // measurement
  if (S.n % 10 === 0 || !d.hist) {
   let cx = 0, cy = 0, cz = 0; for (let k = 0; k < n; k++) { cx += X[3 * k]; cy += X[3 * k + 1]; cz += X[3 * k + 2]; } cx /= n; cy /= n; cz /= n;
   const dd = new Float64Array(n); for (let k = 0; k < n; k++) dd[k] = Math.hypot(X[3 * k] - cx, X[3 * k + 1] - cy, X[3 * k + 2] - cz); dd.sort();
   const Rm = dd[Math.floor(n * 0.95)], xs = [], ys = [];
   for (let q = 0; q < 10; q++) { const r = Rm * (0.2 + 0.8 * q / 9); let lo = 0, hi = n; while (lo < hi) { const mm = (lo + hi) >> 1; if (dd[mm] < r) lo = mm + 1; else hi = mm; } xs.push(Math.log(r)); ys.push(Math.log(Math.max(1, lo))); }
   d.hist = { xs, ys, slope: U.slope(xs, ys), Rm };
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const cx0 = W * 0.3, cy0 = H * 0.5, ang = S.t * 0.35, ca = Math.cos(ang), sa = Math.sin(ang), sc = Math.min(W * 0.28, H * 0.42) / 32;
  const pts = []; for (let k = 0; k < n; k++) { const x = X[3 * k], y = X[3 * k + 1], z = X[3 * k + 2]; const xr = ca * x + sa * z, zr = -sa * x + ca * z; pts.push([xr, y, zr, k]); }
  pts.sort((a, b) => a[2] - b[2]);
  for (const p of pts) { const row = Math.floor(p[3] / d.L) / d.L, c = U.cmap('viridis', row), sh = 0.55 + 0.45 * (p[2] / 30 + 0.5); ctx.fillStyle = 'rgb(' + (c[0] * sh | 0) + ',' + (c[1] * sh | 0) + ',' + (c[2] * sh | 0) + ')'; ctx.fillRect(cx0 + p[0] * sc - 1.5, cy0 + p[1] * sc - 1.5, 3, 3); }
  ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.arc(cx0, cy0, R * sc, 0, 7); ctx.stroke();
  U.text(ctx, 'Elastic sheet squeezed in a shrinking sphere (colour: original row)', 14, 22);
  U.text(ctx, 'confining radius ' + R.toFixed(1) + ' (final ' + Rf + ')', 14, H - 12, { color: 'rgba(255,255,255,.7)' });
  const h = d.hist, qx = W * 0.62, qw = W - qx - 24, qh = H * 0.46, qy = 60;
  const P = U.plot(ctx, qx, qy, qw, qh, [Math.min(...h.xs) - 0.1, Math.max(...h.xs) + 0.1], [Math.min(...h.ys) - 0.2, Math.max(...h.ys) + 0.3], { xl: 'log(radius from centre)', yl: 'log(beads inside)', title: 'Mass inside a radius' });
  ctx.fillStyle = '#8fd3ff'; h.xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(h.ys[i]), 3.5, 0, 7); ctx.fill(); });
  const mx = h.xs.reduce((s, v) => s + v) / 10, my = h.ys.reduce((s, v) => s + v) / 10;
  for (const [sl, col] of [[2, 'rgba(255,255,255,.3)'], [3, 'rgba(255,255,255,.3)'], [h.slope, '#ffd36b']]) { ctx.strokeStyle = col; ctx.setLineDash(sl === h.slope ? [] : [4, 4]); ctx.lineWidth = sl === h.slope ? 1.8 : 1; ctx.beginPath(); ctx.moveTo(P.X(h.xs[0]), P.Y(my + sl * (h.xs[0] - mx))); ctx.lineTo(P.X(h.xs[9]), P.Y(my + sl * (h.xs[9] - mx))); ctx.stroke(); }
  ctx.setLineDash([]); U.text(ctx, 'dashed: slope 2 (flat sheet) and 3 (solid)', qx + 6, qy + qh - 8, { size: 11, color: 'rgba(255,255,255,.6)' });
  U.text(ctx, 'measured mass exponent: ' + h.slope.toFixed(2), qx, qy + qh + 44, { size: 16, color: '#ffd36b' });
  S.say('Model sheet: measured mass exponent ' + h.slope.toFixed(2) + ' over one decade at most (2 = flat sheet, 3 = solid ball). Reported values for crumpled paper and other sheets are about 2.3 to 2.5 and depend on compaction. This is a bead-spring model, not paper.');
 }
}
});
