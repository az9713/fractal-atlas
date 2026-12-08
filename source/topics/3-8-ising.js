ATLAS.topic({
id: "3.8",
title: "Critical Ising clusters",
hook: "At the Curie point of the planar Ising model there are clusters of aligned spins at every scale. Those obtained from the Fortuin–Kasteleyn representation have dimension 15/8, the plain spin clusters 187/96, and their boundaries are SLE<sub>16/3</sub> and SLE<sub>3</sub> curves.",
status: "mixed",
statusNote: "Convergence of Ising spin and FK interfaces to SLE<sub>3</sub> and SLE<sub>16/3</sub> and of the full loop ensembles to CLE<sub>3</sub> and CLE<sub>16/3</sub> are theorems, and the CLE gasket dimension formula is a theorem; the lattice mass exponents 15/8 and 187/96 follow from these only after additional input, and 187/96 was originally a Coulomb-gas prediction.",
dim: { value: 1.9479, lo: 1.875, hi: 1.9479, text: "mass dimension 187/96 ≈ 1.948 for spin clusters and 15/8 = 1.875 for FK clusters at T<sub>c</sub>; hulls 11/8 (spin) and 5/3 (FK)" },
tags: ["Ising model", "FK clusters", "CLE", "Wolff algorithm", "conformal field theory"],
kin: ["3.3", "3.5", "3.1", "3.4"],
sections: {
claim: `<p>The 2D Ising model assigns spins <span class="m">σ<sub>x</sub> = ±1</span> to the sites of a lattice with weight <span class="m">exp(β ∑<sub>⟨xy⟩</sub> σ<sub>x</sub>σ<sub>y</sub>)</span>. It is critical at <span class="m">β<sub>c</sub> = ½ log(1+√2)</span>, i.e. <span class="m">T<sub>c</sub> = 2/log(1+√2) ≈ 2.269</span> (Kramers–Wannier 1941, Onsager 1944). At <span class="m">T<sub>c</sub></span> there are two natural families of clusters:</p>
<div class="eq">spin clusters (maximal connected sets of equal spin): dim = 187/96 ≈ 1.948;<br>FK clusters (Fortuin–Kasteleyn, equal spins joined by bonds with p = 1−e<sup>−2β</sup>): dim = 15/8 = 1.875.</div>
<p>The mass of the largest cluster in an <span class="m">L × L</span> box scales as <span class="m">L<sup>D</sup></span> with these exponents; the two exponents differ by <span class="m">187/96 − 15/8 = 7/96 ≈ 0.073</span>, small but measurable in good data.</p>`,
math: `<h3>FK/Edwards–Sokal coupling and cluster algorithms</h3>
<p>Joint measure on spins and bonds: bond <span class="m">⟨xy⟩</span> is open with probability <span class="m">p = 1 − e<sup>−2β</sup></span> if <span class="m">σ<sub>x</sub> = σ<sub>y</sub></span>, closed otherwise, with independent bonds. The marginal on spins is Ising; the marginal on bonds is the random-cluster measure with <span class="m">q = 2</span>. Flipping each bond-cluster with probability 1/2 gives the Swendsen–Wang algorithm (1987); flipping one cluster grown from a random seed gives Wolff's (1989). At <span class="m">T<sub>c</sub></span>, <span class="m">p = 2 − √2 ≈ 0.586</span>.</p>
<p>The connection probability of the FK clusters equals the spin correlation: <span class="m">P(x ↔ y) = ⟨σ<sub>x</sub>σ<sub>y</sub>⟩ ∼ |x−y|<sup>−1/4</sup></span> at <span class="m">T<sub>c</sub></span>. Hence the one-arm exponent is <span class="m">1/8</span>, the mass of an FK cluster of diameter <span class="m">R</span> is <span class="m">R<sup>2−1/8</sup> = R<sup>15/8</sup></span> and the mean cluster size scales like the susceptibility, <span class="m">L<sup>7/4</sup></span>.</p>
<h3>Conformal loop ensembles</h3>
<p class="thm"><b>Theorem (Smirnov 2010; Chelkak–Smirnov 2012).</b> The FK-Ising interface with Dobrushin boundary conditions converges to chordal SLE<sub>16/3</sub>, and the spin-Ising interface to SLE<sub>3</sub>, in the scaling limit, for the square lattice and a wide class of other lattices (universality).</p>
<p class="thm"><b>Theorem (Kemppainen–Smirnov 2016; Benoist–Hongler 2019).</b> The full collection of FK-Ising interfaces converges to CLE<sub>16/3</sub> and the collection of all spin-cluster boundaries to CLE<sub>3</sub>.</p>
<p>The <b>gasket</b> of a CLE<sub>κ</sub> (points not surrounded by any loop) is the scaling limit of a "cluster" in the sense of connectivity, and for <span class="m">8/3 &lt; κ ≤ 8</span>:</p>
<p class="thm"><b>Theorem (Miller–Sun–Wilson 2014).</b> The Hausdorff dimension of the CLE<sub>κ</sub> gasket is a.s.</p>
<div class="eq">d(κ) = 2 − (8−κ)(3κ−8) / (32κ).</div>
<p>Checks: κ = 6 gives <span class="m">2 − 5/48 = 91/48</span> (percolation, plate 3.3); κ = 16/3 gives <span class="m">2 − 1/8 = 15/8</span> (FK-Ising); κ = 3 gives <span class="m">2 − 5/96 = 187/96</span> (spin clusters). The boundaries are SLE<sub>κ</sub> curves of dimension <span class="m">1 + κ/8</span>: <span class="m">5/3</span> for FK, <span class="m">11/8</span> for spin clusters. The values 15/8 and 187/96 were first predicted by Coulomb-gas and conformal-field-theory arguments (Duplantier–Saleur 1989; Stella–Vanderzande 1989: spin clusters are the geometric clusters, a tricritical q = 1 Potts problem).</p>
<h3>What the exponents mean on the lattice</h3>
<p>The statement "the largest cluster in an <span class="m">L×L</span> box has mass <span class="m">≍ L<sup>D</sup></span>" is a statement about the lattice, which requires matching the gasket dimension to arm exponents (via the convergence of loop ensembles and uniform control). For FK clusters it follows from the exact one-arm exponent <span class="m">1/8</span>; for spin clusters it rests on CLE<sub>3</sub> plus standard-but-not-fully-written arguments, so we call the lattice statement "mixed".</p>`,
sim: `<p>The simulation runs the Wolff algorithm at <span class="m">T = (T/T<sub>c</sub>)·T<sub>c</sub></span> (control; default 1) with periodic boundaries on five lattices simultaneously, <span class="m">L = 16, 32, 64, 128, 256</span>. Each frame performs Wolff updates totalling about one sweep (L² flipped-or-tested spins) on every lattice (L = 256 every second frame). After a burn-in of 20 frames it samples on each lattice (every frame, several for the small ones): (1) the largest <b>spin cluster</b> (equal neighbours, 4-connectivity); (2) the largest <b>FK cluster</b>, built from the current spins by opening each equal-spin bond independently with <span class="m">p = 1 − e<sup>−2β</sup></span>. The running means of the two largest-cluster masses are plotted against <span class="m">L</span> on a log–log plot together with fitted slopes and the theory values 187/96 and 15/8.</p>
<p>The pictures show the displayed lattice (control): up and down spins dark, the largest spin cluster in gold and the largest FK cluster (a subset of it) in cyan. For <span class="m">T ≠ T<sub>c</sub></span> the clusters do not scale as power laws; compare <span class="m">T/T<sub>c</sub> = 0.9</span> (one dominating cluster, dimension 2) and 1.15 (clusters of finite size).</p>`,
caveats: `<p>Largest-cluster masses on lattices of size 16–256 are strongly affected by finite-size corrections and by the strong correlation between successive Wolff updates; the printed exponents have an uncertainty of several hundredths, and the two theoretical values differ by only 0.073, so the animation cannot by itself discriminate 187/96 from 15/8 on a single run; it can show the clear ordering (spin-cluster mass above FK mass, slopes between 1.8 and 2) and the ratio's slow growth. The cluster mass is the mass of the <i>largest</i> cluster, whose exponent coincides with the cluster dimension in the scaling limit; the corrections for it are known to be large. Periodic boundary conditions allow clusters that wrap around the torus, which changes the largest-cluster statistics slightly relative to the planar scaling limit. The Wolff dynamics is a sampler for the equilibrium measure and does not model any physical time evolution.</p>`,
frontier: `<p>Recent proofs: conformal invariance of spin correlations (Chelkak–Hongler–Izyurov 2015), the full scaling limit of the FK-Ising model and of spin clusters (above), and rigorous derivations of the Ising critical exponents on general isoradial graphs. Open or active: the exact derivation of the lattice cluster exponent 187/96 from arm events (the spin-cluster arm exponents are conformal-field-theory predictions with partial proofs), the three-dimensional Ising model (conformal bootstrap fixes the exponents to six digits, <span class="m">Δ<sub>σ</sub> = 0.518148806(24)</span>, Kos–Poland–Simmons-Duffin–Vichi 2016, but there is no rigorous construction), and the nature of the 3D FK clusters, whose dimension is not given by any exact formula.</p>`,
build: `<p>Implement Swendsen–Wang with a union-find structure on a GPU for <span class="m">L = 4096</span>, measure the largest FK and spin cluster masses with the same stream of configurations, and fit the exponents with the correction-to-scaling form <span class="m">M = aL<sup>D</sup>(1 + bL<sup>−ω</sup>)</span>. The scatter between the FK exponent 15/8 and the spin-cluster exponent 187/96 is a precise test of whether the numerics can resolve a 4% difference.</p>`
},
sources: [
 { t: "L. Onsager, Crystal statistics. I. A two-dimensional model with an order-disorder transition, Phys. Rev. 65 (1944) 117–149.", u: "https://doi.org/10.1103/PhysRev.65.117" },
 { t: "R. H. Swendsen, J.-S. Wang, Nonuniversal critical dynamics in Monte Carlo simulations, Phys. Rev. Lett. 58 (1987) 86–88.", u: "https://doi.org/10.1103/PhysRevLett.58.86" },
 { t: "U. Wolff, Collective Monte Carlo updating for spin systems, Phys. Rev. Lett. 62 (1989) 361–364.", u: "https://doi.org/10.1103/PhysRevLett.62.361" },
 { t: "S. Smirnov, Conformal invariance in random cluster models. I. Holomorphic fermions in the Ising model, Ann. of Math. 172 (2010) 1435–1467.", u: "https://doi.org/10.4007/annals.2010.172.1435" },
 { t: "D. Chelkak, S. Smirnov, Universality in the 2D Ising model and conformal invariance of fermionic observables, Invent. Math. 189 (2012) 515–580.", u: "https://doi.org/10.1007/s00222-011-0371-2" },
 { t: "S. Benoist, C. Hongler, The scaling limit of critical Ising interfaces is CLE<sub>3</sub>, Ann. Probab. 47 (2019) 2049–2086.", u: "https://doi.org/10.1214/18-AOP1297" },
 { t: "J. Miller, N. Sun, D. B. Wilson, The Hausdorff dimension of the CLE gasket, Ann. Probab. 42 (2014) 1644–1665.", u: "https://doi.org/10.1214/13-AOP884" },
 { t: "A. L. Stella, C. Vanderzande, Scaling and fractal dimension of Ising clusters at the d = 2 critical point, Phys. Rev. Lett. 62 (1989) 1067–1070.", u: "https://doi.org/10.1103/PhysRevLett.62.1067" }
],
controls: [
 { k: "T", label: "T / T_c", min: 0.9, max: 1.2, step: 0.05, v: 1.0 },
 { k: "show", label: "Displayed L", options: ["64", "128", "256"], v: "128" }
],
sim: {
 init(S) {
  const d = S.data, Ls = [16, 32, 64, 128, 256], Tc = 2 / Math.log(1 + Math.SQRT2), beta = 1 / (Tc * S.p.T); d.p = 1 - Math.exp(-2 * beta);
  d.sys = Ls.map(L => ({ L, s: Int8Array.from({ length: L * L }, () => (S.rand() < 0.5 ? 1 : -1)), lab: new Int32Array(L * L), st: new Int32Array(L * L), bR: new Uint8Array(L * L), bD: new Uint8Array(L * L), sumS: 0, sumF: 0, n: 0, big: null }));
  d.U = S.U; d.bufs = [S.U.buffer(256, 256), S.U.buffer(256, 256)]; d.frames = 0;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, rnd = S.rand, p = d.p; d.frames++;
  const wolff = (c) => { const { L, s, st } = c; let sp = 0, seed = (rnd() * L * L) | 0; const sg = s[seed]; s[seed] = -sg; st[sp++] = seed; let size = 1;
   while (sp > 0) { const i = st[--sp], x = i % L, y = (i - x) / L;
    const j0 = y * L + (x + 1) % L, j1 = y * L + (x + L - 1) % L, j2 = ((y + 1) % L) * L + x, j3 = ((y + L - 1) % L) * L + x;
    if (s[j0] === sg && rnd() < p) { s[j0] = -sg; st[sp++] = j0; size++; } if (s[j1] === sg && rnd() < p) { s[j1] = -sg; st[sp++] = j1; size++; }
    if (s[j2] === sg && rnd() < p) { s[j2] = -sg; st[sp++] = j2; size++; } if (s[j3] === sg && rnd() < p) { s[j3] = -sg; st[sp++] = j3; size++; } }
   return size; };
  const label = (c, fk) => { // returns [largest size, label of largest]; fills c.lab
   const { L, s, lab, st, bR, bD } = c; lab.fill(0);
   if (fk) for (let i = 0; i < L * L; i++) { const x = i % L, y = (i - x) / L; bR[i] = (s[i] === s[y * L + (x + 1) % L] && rnd() < p) ? 1 : 0; bD[i] = (s[i] === s[((y + 1) % L) * L + x] && rnd() < p) ? 1 : 0; }
   let nl = 0, best = 0, bl = 0;
   for (let i0 = 0; i0 < L * L; i0++) { if (lab[i0]) continue; nl++; let sp = 0, sz = 0; st[sp++] = i0; lab[i0] = nl;
    while (sp > 0) { const i = st[--sp]; sz++; const x = i % L, y = (i - x) / L;
     const r = y * L + (x + 1) % L, l = y * L + (x + L - 1) % L, dn = ((y + 1) % L) * L + x, up = ((y + L - 1) % L) * L + x;
     if (!lab[r] && (fk ? bR[i] : s[r] === s[i])) { lab[r] = nl; st[sp++] = r; }
     if (!lab[l] && (fk ? bR[l] : s[l] === s[i])) { lab[l] = nl; st[sp++] = l; }
     if (!lab[dn] && (fk ? bD[i] : s[dn] === s[i])) { lab[dn] = nl; st[sp++] = dn; }
     if (!lab[up] && (fk ? bD[up] : s[up] === s[i])) { lab[up] = nl; st[sp++] = up; } }
    if (sz > best) { best = sz; bl = nl; } }
   return [best, bl]; };
  const t0 = performance.now();
  const showL = +S.p.show;
  for (const c of d.sys) {
   if (c.L === 256 && (d.frames & 1)) continue; let vis = 0; const target = c.L * c.L; while (vis < target) vis += wolff(c);
   if (performance.now() - t0 > 10) continue;
   const reps = c.L <= 32 ? 4 : c.L <= 64 ? 2 : 1;
   for (let r = 0; r < reps; r++) {
    const a = label(c, false); const lb = c.L === showL && r === reps - 1 ? Int32Array.from(c.lab) : null; const bsl = a[1];
    const f = label(c, true);
    if (d.frames > 20) { c.sumS += a[0]; c.sumF += f[0]; c.n++; }
    if (lb) { c.snap = { sp: lb, bl: bsl, fk: Int32Array.from(c.lab), fbl: f[1], s: Int8Array.from(c.s) }; }
   }
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const cs = d.sys.find(c => c.L === showL); const sn = cs.snap;
  const sz = Math.min(H * 0.44, W * 0.3);
  if (sn) {
   for (let k = 0; k < 2; k++) { const b = d.bufs[k]; for (let i = 0; i < showL * showL; i++) {
     const up = sn.s[i] > 0; let c = up ? [34, 42, 66] : [20, 22, 32];
     if (sn.sp[i] === sn.bl) c = [255, 200, 70];
     if (k === 1 && sn.fk[i] === sn.fbl) c = [90, 230, 255];
     else if (k === 1 && sn.sp[i] === sn.bl) c = [150, 120, 50];
     b.data[4 * i] = c[0]; b.data[4 * i + 1] = c[1]; b.data[4 * i + 2] = c[2]; b.data[4 * i + 3] = 255; }
    b.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(b.canvas, 0, 0, showL, showL, 12 + k * (sz + 14), 30, sz, sz); ctx.imageSmoothingEnabled = true; }
   U.text(ctx, 'largest spin cluster (gold)', 12, 22, { color: '#ffc846', size: 12 }); U.text(ctx, 'largest FK cluster (cyan)', 12 + sz + 14, 22, { color: '#5ae6ff', size: 12 });
  }
  const px = 12 + 2 * sz + 70, pw = W - px - 22, py = 40, ph = H * 0.5;
  const ok = d.sys.every(c => c.n > 3);
  let msg = 'Equilibrating (T/Tc = ' + S.p.T + ').';
  if (ok) {
   const xs = d.sys.map(c => Math.log(c.L)), yS = d.sys.map(c => Math.log(c.sumS / c.n)), yF = d.sys.map(c => Math.log(c.sumF / c.n));
   const dS = U.slope(xs, yS), dF = U.slope(xs, yF);
   const P = U.plot(ctx, px, py, pw, ph, [Math.log(12), Math.log(320)], [Math.min(...yF) - 0.4, Math.max(...yS) + 0.4], { xl: 'log L', yl: 'log ⟨largest cluster⟩', title: 'largest-cluster mass versus L' });
   for (const [ys, col, th] of [[yS, '#ffc846', 187 / 96], [yF, '#5ae6ff', 15 / 8]]) { ctx.fillStyle = col; xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(ys[i]), 3.5, 0, 7); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(P.X(xs[0]), P.Y(ys[0])); ctx.lineTo(P.X(xs[4]), P.Y(ys[0] + th * (xs[4] - xs[0]))); ctx.strokeStyle = col; ctx.setLineDash([4, 4]); ctx.globalAlpha = 0.6; ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; }
   U.text(ctx, 'spin clusters: fit ' + dS.toFixed(3) + '   theory 187/96 = 1.948', px, py + ph + 36, { color: '#ffc846' });
   U.text(ctx, 'FK clusters:   fit ' + dF.toFixed(3) + '   theory 15/8 = 1.875', px, py + ph + 56, { color: '#5ae6ff' });
   U.text(ctx, 'ratio spin/FK at L = 256: ' + (d.sys[4].sumS / d.sys[4].sumF).toFixed(3), px, py + ph + 76, { color: 'rgba(255,255,255,.65)', size: 12 });
   U.text(ctx, 'bond probability p = ' + p.toFixed(4) + (Math.abs(S.p.T - 1) < 0.01 ? ' (= 2 − √2 at Tc)' : ''), px, py + ph + 94, { color: 'rgba(255,255,255,.65)', size: 12 });
   msg = 'Largest-cluster scaling over L = 16…256: spin ' + dS.toFixed(3) + ' (187/96 = 1.948), FK ' + dF.toFixed(3) + ' (15/8 = 1.875); samples per size ' + d.sys.map(c => c.n).join(', ') + '.';
  }
  S.say(msg);
 }
}
});
