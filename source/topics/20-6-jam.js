ATLAS.topic({
id: "20.6",
title: "Pulling apart a jam sandwich",
hook: "Separate two surfaces stuck together with jam, honey or glue and the liquid between them splits into branching fingers: viscous fingering in a lifted cell, the same physics as adhesive tack tests.",
verdict: { answer: "no", text: "Fingers of air do invade a thin liquid layer when one plate is lifted, and they branch and coarsen for a few generations (Shelley, Tian and Wlodarski 1997; Lindner, Derks and Shelley 2005). The papers I could verify relate the pattern to the number and growth of fingers and to the lifting force; none that I could read reports a fractal or branching dimension, so no dimension is claimed. The animation is an analogue model and says so." },
status: "empirical",
statusNote: "Fingering in lifted Hele-Shaw cells is established by experiment and by Darcy-law simulations (Lindner, Derks and Shelley 2005; Shelley, Tian and Wlodarski 1997); no measured branching or fractal dimension was found, and the random-walker model in the animation is an analogue, not a solution of the lifted-cell equations.",
dim: null,
tags: ["viscous fingering", "Hele-Shaw", "adhesion", "tack test", "Saffman-Taylor"],
kin: ["20.5", "20.9", "3.2", "18.10"],
sections: {
plain: `<p>Put jam between two slices of bread, press, and pull the slices apart. The jam does not come away as an even layer. It draws up into ridges and fingers, with air pushing in between them. The same happens with honey between two plates, with glue between two sheets, and with the adhesive of a sticky tape pulled off a surface.</p>
<p>Physicists study this with a lifted Hele-Shaw cell: a thin layer of viscous liquid between two flat plates, one of which is lifted at a steady speed. The gap opens, the liquid must be sucked in toward the middle to fill it, and the edge of the liquid, which is the boundary with air, becomes unstable, like the Saffman-Taylor instability seen when a less viscous fluid pushes a more viscous one. Air fingers grow inward. The pattern then coarsens, and the fingers fade until the plates are fully separated.</p>
<p>Lindner, Derks and Shelley (2005) measured both the pattern and the force needed to lift the plate, and found that the number of fingers and the amplitude of their growth both matter for the force. Is the pattern a fractal? The papers I could verify describe finger patterns and a few generations of branching and merging; I found no measured fractal dimension, so I make no claim of one.</p>
<p>The animation grows air fingers into a disc of jam with a random-walker model, an analogy rather than a calculation of the real flow, and measures how many fingers cross a circle and the box dimension of the pattern.</p>`,
claim: `<p>Shelley, Tian and Wlodarski (Nonlinearity 10, 1471–1495, 1997) study a Hele-Shaw cell whose upper plate is lifted at a uniform rate: the interface is unstable in a variant of the Saffman-Taylor mechanism; they prove results for zero surface tension, construct exact solutions with cusps and bubble fission, and simulate pattern formation. Lindner, Derks and Shelley (Phys. Fluids 17, 072107, 2005; DOI 10.1063/1.1939927) report experiments and Darcy-law simulations on a liquid layer between two circular plates: an initial instability of the air-liquid interface, then coarsening to a circle until the plates debond, and that both the number of fingers and the amplitude of finger growth must be considered to relate the pattern to the lifting force. Ben Amar and Bonn (Physica D 209, 1–16, 2005, "Fingering instabilities in adhesive failure") review the topic; I could not retrieve their abstract. Nase, Lindner and Creton (Phys. Rev. Lett. 101, 074503, 2008) show two fingering regimes, elastic and viscoelastic, for confined layers from liquid to soft solid.</p>`,
math: `<h3>Why the interface is unstable</h3>
<p>For a thin layer, Darcy's law gives the depth-averaged velocity <span class="m">u = −(b²/12η)∇p</span> for gap <span class="m">b</span> and viscosity <span class="m">η</span>. Volume conservation with a gap that opens at rate <span class="m">ḃ</span> gives <span class="m">∇·(b u) = −ḃ</span>, so the pressure obeys a Poisson equation with a uniform sink, and air at the edge (where pressure is atmospheric) penetrates fastest where the interface is ahead. This is the Saffman-Taylor mechanism in a time-dependent gap, which is the setting of Shelley et al. The interface advances along <span class="m">∇p</span>, so it is a Laplacian-growth problem, like diffusion-limited aggregation (the analogy I use here).</p>
<h3>The analogue model</h3>
<p>Random walkers are released near the centre of the disc, where the liquid is drawn in, and stick to the air region, which starts at the rim. A walker's arrival probability is proportional to the harmonic field, so growth is Laplacian. This is not a time-dependent gap calculation, has no surface tension except the sticking probability, and cannot be read as a prediction of the experiments.</p>
<h3>Measurements</h3>
<p>(i) Fingers: the number of separate runs of air along a circle at 0.7 of the disc radius. (ii) Box dimension of the air pattern inside the disc, from boxes of 2 to 32 sites. Neither is compared with a published number, because I found none.</p>`,
sim: `<p>A disc of jam (dark red) in a 200 by 200 lattice. Air enters at <b>Entry points</b> equally spaced on the rim and grows toward the centre as branching fingers: random walkers released at the centre stick with probability <b>Sticking probability s</b> to the air. A run ends when a finger reaches the centre or after 2500 particles; then a new random one starts. The right panel shows the box count of the finger pattern with the fitted slope, and the finger count at 0.7 of the radius is printed. Approximation: Laplacian-growth analogue on a lattice, no gap that changes in time, no real jam rheology.</p>`,
caveats: `<p>Adhesive tack tests use the same geometry; the Lindner et al. paper treats it and relates pattern to lifting force, but I could not retrieve the introductions to check the connection to commercial adhesive tests. The model's dimension is a property of this analogue and is not a prediction of real experiments, where fingers also depend on speed, gap and surface tension, and where the pattern coarsens as the plate is lifted rather than growing without limit. No published measurement of a branching dimension in these experiments was found.</p>`,
frontier: `<p>Fingering in elastic and viscoelastic layers (Nase, Lindner and Creton 2008) and in yield-stress fluids is an active area; I did not verify other recent papers.</p>`,
build: `<p>Spread honey or syrup between two glass plates or CDs, lift one plate steadily with the other held, film from above, and count the fingers at different lifting speeds. Does the number change with speed?</p>`,
uses: `<p>No established practical use of a fractal or branching dimension. The relation between the finger pattern and the lifting force is used in these papers to interpret force measurements on thin liquid layers between plates, which is the geometry of adhesive tests, but I did not verify use in a specific industrial standard.</p>`
},
sources: [
 { t: "M. J. Shelley, F.-R. Tian and K. Wlodarski, Hele-Shaw flow and pattern formation in a time-dependent gap, Nonlinearity 10 (1997) 1471–1495.", u: "https://math.nyu.edu/~shelley/papers/STW1997.pdf" },
 { t: "A. Lindner, D. Derks and M. J. Shelley, Stretch flow of thin layers of Newtonian liquids: Fingering patterns and lifting forces, Phys. Fluids 17 (2005) 072107.", u: "https://doi.org/10.1063/1.1939927" },
 { t: "M. Ben Amar and D. Bonn, Fingering instabilities in adhesive failure, Physica D 209 (2005) 1–16.", u: "https://doi.org/10.1016/j.physd.2005.07.002" },
 { t: "J. Nase, A. Lindner and C. Creton, Pattern formation during deformation of a confined viscoelastic layer: from a viscous liquid to a soft elastic solid, Phys. Rev. Lett. 101 (2008) 074503, arXiv:0804.3873.", u: "https://arxiv.org/abs/0804.3873" }
],
controls: [
 { k: "ns", label: "Entry points of air", min: 1, max: 12, step: 1, v: 6 },
 { k: "st", label: "Sticking probability s", min: 0.2, max: 1, step: 0.4, v: 1 }
],
sim: {
 init(S) {
  const d = S.data, n = 200, c = 100, Rd = 92; d.n = n; d.c = c; d.Rd = Rd; d.g = new Uint8Array(n * n); d.xs = []; d.ys = []; d.tip = Rd; d.walker = false; d.D = NaN; d.F = 0; d.bx = []; d.by = []; d.hold = 0; d.cnt = 0; d.buf = S.U.buffer(n, n);
  const k = S.p.ns, a0 = S.rand() * 6.2832; for (let i = 0; i < k; i++) { const a = a0 + i * 6.2832 / k, x = Math.round(c + Rd * Math.cos(a)), y = Math.round(c + Rd * Math.sin(a)); d.g[y * n + x] = 1; d.xs.push(x); d.ys.push(y); }
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, n = d.n, c = d.c, g = d.g, r = S.rand, Rd = d.Rd, st = S.p.st, done = d.tip < 16 || d.xs.length > 2600;
  let budget = done ? 0 : 120000;
  while (budget > 0) {
   if (!d.walker) { const a = r() * 6.2832; d.wx = Math.round(c + 8 * Math.cos(a)); d.wy = Math.round(c + 8 * Math.sin(a)); d.walker = true; }
   let x = d.wx, y = d.wy;
   while (budget > 0) {
    budget--; const k = (r() * 4) | 0, nx = x + (k === 0 ? 1 : k === 1 ? -1 : 0), ny = y + (k === 2 ? 1 : k === 3 ? -1 : 0), dx = nx - c, dy = ny - c;
    if (dx * dx + dy * dy > (Rd + 1) * (Rd + 1)) continue;
    if (g[ny * n + nx]) continue; x = nx; y = ny;
    if (g[y * n + x + 1] || g[y * n + x - 1] || g[(y + 1) * n + x] || g[(y - 1) * n + x]) { if (r() < st) { g[y * n + x] = 1; d.xs.push(x); d.ys.push(y); const rr = Math.hypot(x - c, y - c); if (rr < d.tip) d.tip = rr; d.walker = false; break; } }
   }
   if (d.walker) { d.wx = x; d.wy = y; }
  }
  if (done) { d.hold += S.dt; if (d.hold > 1.5) { this.init(S); return; } }
  const N = d.xs.length, data = d.buf.data;
  for (let o = 0; o < n * n; o++) { const x = o % n, y = (o - x) / n, rr = Math.hypot(x - c, y - c), q = o * 4; if (rr <= Rd + 1) { data[q] = 120; data[q + 1] = 20; data[q + 2] = 40; } else { data[q] = 15; data[q + 1] = 16; data[q + 2] = 22; } data[q + 3] = 255; }
  for (let i = 0; i < N; i++) { const q = (d.ys[i] * n + d.xs[i]) * 4; data[q] = 245; data[q + 1] = 235; data[q + 2] = 215; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const side = Math.min(H * 0.9, W * 0.52); ctx.save(); ctx.imageSmoothingEnabled = false; d.buf.put(); ctx.drawImage(d.buf.canvas, 16, 30, side, side); ctx.restore();
  U.text(ctx, 'disc of jam between plates; pale = air fingers (analogue model, ' + N + ' sites)', 16, 20, { size: 12 });
  if (S.n % 10 === 0 && N > 60) {
   const xs = [], ys = []; for (const e of [2, 3, 4, 6, 8, 12, 16, 24, 32]) { const set = new Set(); for (let i = 0; i < N; i++) set.add(Math.floor(d.xs[i] / e) * 1024 + Math.floor(d.ys[i] / e)); xs.push(Math.log10(1 / e)); ys.push(Math.log10(set.size)); }
   d.bx = xs; d.by = ys; d.D = U.slope(xs.slice(0, 7), ys.slice(0, 7));
   let runs = 0, prev = false; const R7 = 0.7 * Rd; for (let a = 0; a < 720; a++) { const ang = a / 720 * 6.2832; let hit = false; for (let dr = -1.5; dr <= 1.5; dr += 1) { const X = Math.round(c + (R7 + dr) * Math.cos(ang)), Y = Math.round(c + (R7 + dr) * Math.sin(ang)); if (g[Y * n + X]) hit = true; } if (hit && !prev) runs++; prev = hit; } d.F = runs;
  }
  const px = 16 + side + 40, pw = W - px - 20, ph = H * 0.4, Pl = U.plot(ctx, px, 40, pw, ph, [-1.6, -0.2], [0, 3.6], { xl: 'log10 (1 / box size)', yl: 'log10 boxes touched', title: 'box count of the air fingers' });
  ctx.fillStyle = '#8fd3ff'; for (let i = 0; i < d.bx.length; i++) { ctx.beginPath(); ctx.arc(Pl.X(d.bx[i]), Pl.Y(d.by[i]), 3, 0, 7); ctx.fill(); }
  const ty = 40 + ph + 34;
  U.text(ctx, 'box dimension of the pattern ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + '   fingers at 0.7 R: ' + d.F, px, ty, { color: '#fff' });
  U.text(ctx, 'published branching dimension for lifted cells: none found', px, ty + 20, { size: 11 });
  U.text(ctx, 'Lindner et al. 2005: finger number and growth set the lifting force', px, ty + 38, { size: 11 });
  S.say('Laplacian-growth analogue of a lifted cell, ' + S.p.ns + ' entry points, sticking probability ' + st.toFixed(1) + ': ' + d.F + ' fingers cross 0.7 of the radius and the box dimension of the pattern is ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + '. No published branching or fractal dimension of lifted-cell fingering was found to compare with; Lindner, Derks and Shelley (2005) report that finger number and growth amplitude determine the lifting force.');
 }
}
});
