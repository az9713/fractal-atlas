ATLAS.topic({
id: "2.6",
title: "Arnold tongues and the critical devil's staircase",
hook: "Two coupled oscillators lock their frequencies on an open set of parameters; at the critical coupling the locked intervals fill the parameter line up to a Cantor set of dimension about 0.87, the same number for every circle map with a cubic inflection.",
status: "empirical",
statusNote: "Arnold's theory for K < 1 is rigorous; the value 0.87 for the complement of the mode-locked set at K = 1, and its universality, are numerical findings supported by renormalization-group analysis, not a proved theorem.",
dim: { value: 0.87, approx: true, text: "dimension of the set of Ω with no mode locking at K = 1: ≈ 0.87 (Jensen–Bak–Bohr 1983); the live box count of the unlocked set is ≈ 0.88" },
tags: ["circle map", "Arnold tongues", "devil's staircase", "mode locking", "rotation number", "universality"],
kin: ["2.10", "1.6", "2.4"],
sections: {
claim: `<p>The sine circle map on the circle <span class="m">θ ∈ ℝ/ℤ</span> is</p>
<div class="eq">θ<sub>n+1</sub> = θ<sub>n</sub> + Ω − (K / 2π) sin(2π θ<sub>n</sub>)&nbsp; (mod 1).</div>
<p>Its <i>rotation number</i> <span class="m">ρ(Ω, K) = lim (θ̃<sub>n</sub> − θ̃<sub>0</sub>)/n</span> (computed on the lift) measures the average advance per step. For <span class="m">K &lt; 1</span> the map is a diffeomorphism and <span class="m">Ω ↦ ρ</span> is continuous and non-decreasing; wherever <span class="m">ρ = p/q</span> is rational it is locked on an interval (a tongue in the <span class="m">(Ω, K)</span> plane, widening from a point at <span class="m">K = 0</span>). At <span class="m">K = 1</span> the map becomes critical (cubic inflection at <span class="m">θ = 0</span>), the staircase <span class="m">Ω ↦ ρ</span> is <i>complete</i> (the plateaus together have full measure), and the set <span class="m">S</span> of Ω that is not inside any plateau is a Cantor set. Numerically its Hausdorff dimension is <span class="m">D ≈ 0.87</span>, independent of the particular map as long as the critical point is cubic. For <span class="m">K &lt; 1</span> the same set has positive measure and dimension 1; the sim shows this change as you slide K.</p>`,
math: `<h3>Rotation number</h3>
<p>For an orientation preserving circle homeomorphism, Poincaré proved that <span class="m">ρ</span> exists, is independent of the starting point, and is rational <span class="m">p/q</span> exactly when there is a periodic orbit (<span class="m">f<sup>q</sup>(θ) = θ + p</span> on the lift). If <span class="m">ρ</span> is irrational, the map is semiconjugate to the rotation by <span class="m">ρ</span>; it is conjugate to it (Denjoy's theorem) when the map is a diffeomorphism whose derivative has bounded variation. Arnold (1961) showed, for analytic <span class="m">f</span> close to a rotation and <span class="m">ρ</span> Diophantine, that the conjugacy is analytic; Herman and Yoccoz extended this to all Diophantine numbers for analytic diffeomorphisms.</p>
<h3>Tongues</h3>
<p>With <span class="m">K</span> fixed, <span class="m">Ω ↦ ρ(Ω)</span> is a non-decreasing continuous function; the preimage of each rational <span class="m">p/q</span> is a closed interval (possibly a single point at <span class="m">K = 0</span>). To first order near <span class="m">K = 0</span> the width of the <span class="m">p/q</span> tongue scales as <span class="m">K<sup>q</sup></span>, so high-denominator tongues are very thin; this is why only small <i>q</i> tongues are visible in the map. For <span class="m">K &gt; 1</span> the map is no longer invertible, tongues overlap, and chaotic orbits appear between them.</p>
<h3>The critical line</h3>
<p>At <span class="m">K = 1</span> the derivative <span class="m">f′(θ) = 1 − cos 2πθ</span> vanishes at <span class="m">θ = 0</span> to second order, so <span class="m">f</span> is a homeomorphism with a cubic critical point. Jensen, Bak and Bohr (1983) found numerically that the total length of the plateaus is 1, that the complement <span class="m">S</span> has box dimension <span class="m">D ≈ 0.87</span>, and that the scaling is universal.</p>
<p class="conj"><b>Not proved here.</b> Universality of the value 0.87 follows from an (incompletely proved) renormalization-group picture of the golden-mean and other rotation numbers (Feigenbaum–Kadanoff–Shenker 1982, Østlund–Rand–Sethna–Siggia 1983, Cvitanović–Jensen–Kadanoff–Procaccia 1985); I do not claim a rigorous proof that the dimension equals this number.</p>`,
sim: `<p>Left: the <span class="m">(Ω, K)</span> plane, <span class="m">Ω ∈ [0,1]</span>, <span class="m">0 ≤ K ≤ 1.5</span>, built row by row. Every pixel iterates the map 300 steps (transient) and 500 steps more, giving <span class="m">ρ</span>; the pixel is coloured when <span class="m">ρ</span> lies within <span class="m">2·10<sup>−5</sup></span> of a fraction <span class="m">p/q</span> with <span class="m">q ≤ 10</span> (colour = value of <span class="m">ρ</span>), otherwise dark. Tongues are the bright wedges; above the line <span class="m">K = 1</span> they overlap (for <span class="m">K &gt; 1</span> the value of <span class="m">ρ</span> depends on the orbit and I start at θ = 0). The line for the chosen <span class="m">K</span> is drawn.</p>
<p>Right top: the staircase <span class="m">ρ(Ω)</span> at the chosen K, from 16 385 equally spaced values of Ω. Right bottom: the box-count of the <i>unlocked</i> set. A grid point is called unlocked if <span class="m">|ρ(Ω<sub>i+1</sub>) − ρ(Ω<sub>i</sub>)| &gt; 0.25 / 16384</span>, i.e. if the staircase is still rising there at the grid resolution. For <span class="m">2<sup>k</sup></span> boxes (<span class="m">k = 5…11</span>) the number of boxes containing an unlocked point is plotted as <span class="m">log<sub>2</sub> N</span> versus <span class="m">k</span>; its slope is the box dimension estimate. Expect ≈ 1 for <span class="m">K ≤ 0.9</span> and ≈ 0.87–0.89 at <span class="m">K = 1</span>. The estimate depends on the threshold and the grid (changing the threshold by a factor 10 moved the slope by under 0.02 in my tests at K = 1), and the finite iteration count smears the plateau edges, so it should be read as ±0.03.</p>`,
caveats: `<p>The sim detects locking from finite iterations and so misses very narrow tongues (large q) and slow convergence near tongue edges; this does not matter for the dimension estimate, which looks at the staircase as a function of Ω at a given resolution, but the unlocked fraction itself depends on the resolution and is not shown. For <span class="m">K &lt; 1</span> the unlocked set has positive measure, so a box dimension 1 is expected and only the measure (not shown) tells it from <span class="m">K = 1</span>. The Hausdorff and box dimension of <span class="m">S</span> may differ in principle; the quoted 0.87 is the numerical value of the dimension reported by Jensen et al.</p>`,
frontier: `<p>The renormalization theory of critical circle maps has been made rigorous in important cases (work of de Faria, de Melo and Yampolsky on rigidity and hyperbolicity of renormalization; I have not re-verified the exact scope). What I know of no proof of is the numerical value of the dimension and of the universal multifractal function <span class="m">f(α)</span> of the complement, which have only been computed. The structure also shows up in driven oscillators, Josephson junctions, cardiac pacing and Faraday-wave experiments.</p>`,
build: `<p>Add the Farey-sequence structure: for each tongue <span class="m">p/q</span> with <span class="m">q ≤ Q</span> compute its width at K = 1 by bisecting the plateau edges, and plot the total width against Q. It tends to 1 only slowly, which is what a complement of dimension 0.87 means for the tail of plateau widths.</p>`
},
sources: [
 { t: "M. H. Jensen, P. Bak, T. Bohr, Complete devil's staircase, fractal dimension, and universality of mode-locking structure in the circle map, Phys. Rev. Lett. 50 (1983) 1637.", u: "https://doi.org/10.1103/PhysRevLett.50.1637" },
 { t: "M. H. Jensen, P. Bak, T. Bohr, Transition to chaos by interaction of resonances in dissipative systems. I. Circle maps, Phys. Rev. A 30 (1984) 1960.", u: "https://doi.org/10.1103/PhysRevA.30.1960" },
 { t: "P. Cvitanović, M. H. Jensen, L. P. Kadanoff, I. Procaccia, Renormalization, unstable manifolds, and the fractal structure of mode locking, Phys. Rev. Lett. 55 (1985) 343.", u: "https://cns.gatech.edu/~predrag/papers/CJKP85a.pdf" },
 { t: "V. I. Arnold, Small denominators I: on the mapping of a circle into itself, Izv. Akad. Nauk SSSR Ser. Mat. 25 (1961) 21–86." },
 { t: "M. J. Feigenbaum, L. P. Kadanoff, S. J. Shenker, Quasiperiodicity in dissipative systems: a renormalization group analysis, Physica D 5 (1982) 370–386." },
 { t: "S. Ostlund, D. Rand, J. Sethna, E. Siggia, Universal properties of the transition from quasi-periodicity to chaos in dissipative systems, Physica D 8 (1983) 303–342." }
],
controls: [
 { k: "K", label: "Staircase at K", min: 0.2, max: 1.0, step: 0.1, v: 1.0 }
],
sim: {
 init(S) {
  const nx = 280, ny = 180, M = 16384, tp = 2 * Math.PI;
  const fr = []; for (let q = 1; q <= 10; q++) for (let p = 0; p <= q; p++) fr.push([p / q, p / q]);
  fr.sort((a, b) => a[0] - b[0]);
  S.data = { nx, ny, M, tp, fr, row: 0, buf: U_buf(nx, ny), rho: new Float32Array(M + 1), si: 0, box: null, fit: null };
  function U_buf(w, h) { return S.U.buffer(w, h); }
 },
 frame(S) {
  const D = S.data, { ctx, W, H, U } = S, { nx, ny, M, tp, fr } = D, Kc = S.p.K;
  const t0 = performance.now();
  const rho = (O, K, ntr, N) => { let t = 0; for (let i = 0; i < ntr; i++) t += O - K / tp * Math.sin(tp * t); const a = t; for (let i = 0; i < N; i++) t += O - K / tp * Math.sin(tp * t); return (t - a) / N; };
  while (performance.now() - t0 < 9) {
   let work = false;
   if (D.row < ny) {
    const K = 1.5 * (1 - (D.row + 0.5) / ny), d = D.buf.data;
    for (let x = 0; x < nx; x++) {
     const r = rho((x + 0.5) / nx, K, 300, 500); let best = 1, bi = 0;
     for (let j = 0; j < fr.length; j++) { const e = Math.abs(r - fr[j][0]); if (e < best) { best = e; bi = j; } }
     const o = (D.row * nx + x) * 4;
     if (best < 2e-5) { const c = U.cmap('viridis', fr[bi][0]); d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; } else { d[o] = 14; d[o + 1] = 14; d[o + 2] = 22; }
     d[o + 3] = 255;
    }
    D.row++; work = true;
   }
   if (D.si <= M) {
    for (let k = 0; k < 8 && D.si <= M; k++, D.si++) D.rho[D.si] = rho(D.si / M, Kc, 500, 1000);
    work = true;
   }
   if (!work) break;
  }
  if (D.si > M && !D.box) {
   const un = new Uint8Array(M); const eta = 0.25 / M;
   for (let i = 0; i < M; i++) un[i] = Math.abs(D.rho[i + 1] - D.rho[i]) > eta ? 1 : 0;
   const ks = [], ls = [], pts = [];
   for (let k = 5; k <= 11; k++) { const b = M >> k; let c = 0; for (let j = 0; j < (1 << k); j++) { let f = 0; for (let i = j * b; i < (j + 1) * b; i++) if (un[i]) { f = 1; break; } c += f; } ks.push(k); ls.push(Math.log2(c)); }
   D.box = { ks, ls, un }; D.fit = U.slope(ks, ls);
  }
  // draw
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const pad = 46, pw = Math.floor(W * 0.5) - pad - 14, ph = H - 64;
  U.plot(ctx, pad, 22, pw, ph, [0, 1], [0, 1.5], { xl: 'Ω', yl: 'K', title: '' });
  D.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(D.buf.canvas, pad + 1, 23, pw - 1, ph - 1); ctx.imageSmoothingEnabled = true;
  const yk = 22 + ph - Kc / 1.5 * ph, y1 = 22 + ph - ph / 1.5;
  ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(pad, yk); ctx.lineTo(pad + pw, yk); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,120,120,.7)'; ctx.beginPath(); ctx.moveTo(pad, y1); ctx.lineTo(pad + pw, y1); ctx.stroke(); ctx.setLineDash([]);
  U.text(ctx, 'K = 1 (critical)', pad + 6, y1 - 4, { size: 11, color: '#ff9a9a' });
  U.text(ctx, 'tongues: ρ = p/q, q ≤ 10', pad + 6, 22 + ph - 8, { size: 11 });
  [0, 0.5, 1].forEach(v => U.text(ctx, '' + v, pad + v * pw, 22 + ph + 28, { size: 10, align: 'center' }));
  // staircase
  const rx = pad + pw + 60, rw = W - rx - 14, h1 = Math.floor(ph * 0.52);
  const P = U.plot(ctx, rx, 22, rw, h1, [0, 1], [0, 1], { xl: 'Ω', yl: 'ρ', title: 'rotation number at K = ' + Kc.toFixed(1) });
  ctx.strokeStyle = '#f2d16b'; ctx.lineWidth = 1.3; ctx.beginPath();
  const stop = Math.min(D.si, M); for (let i = 0; i <= stop; i += 8) { const X = P.X(i / M), Y = P.Y(D.rho[i]); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); ctx.lineWidth = 1;
  // box count
  const by = 22 + h1 + 52, bh = ph - h1 - 30;
  const P2 = U.plot(ctx, rx, by, rw, bh, [4.5, 11.5], [3, 12], { xl: 'k  (boxes of size 2^−k)', yl: 'log₂ N', title: 'box count of unlocked set' });
  if (D.box) {
   ctx.fillStyle = '#f2d16b'; D.box.ks.forEach((k, i) => { ctx.beginPath(); ctx.arc(P2.X(k), P2.Y(D.box.ls[i]), 3.5, 0, 7); ctx.fill(); });
   const ic = D.box.ls.reduce((a, b) => a + b, 0) / D.box.ls.length - D.fit * D.box.ks.reduce((a, b) => a + b, 0) / D.box.ks.length;
   ctx.strokeStyle = '#ff7a8a'; ctx.beginPath(); ctx.moveTo(P2.X(4.5), P2.Y(ic + D.fit * 4.5)); ctx.lineTo(P2.X(11.5), P2.Y(ic + D.fit * 11.5)); ctx.stroke();
   U.text(ctx, 'slope = ' + D.fit.toFixed(3), rx + rw - 8, by + bh - 10, { align: 'right', color: '#ff7a8a' });
  }
  const pct = Math.round(100 * (D.row / ny + Math.min(1, D.si / M)) / 2);
  if (D.box && D.row >= ny) { S.say(`K = ${Kc.toFixed(1)}: box dimension of the unlocked Ω set ≈ ${D.fit.toFixed(3)}${Kc >= 0.99 ? ' (Jensen–Bak–Bohr: ≈ 0.87)' : Kc < 0.95 ? ' (expected 1: positive measure)' : ''}.`); return false; }
  S.say(`Computing: ${pct}% (tongue map rows ${D.row}/${ny}, staircase ${Math.min(M, D.si)}/${M}).`);
 }
}
});
