ATLAS.topic({
id: "5.6",
title: "Polymers as fractals: random and self-avoiding walks",
hook: "An ideal chain has R ∼ N<sup>1/2</sup>, so its mass dimension is 2 in any embedding dimension. Excluded volume swells the chain to R ∼ N<sup>ν</sup> with d<sub>f</sub> = 1/ν: exactly 4/3 in the plane, 1.702 in three dimensions (ν = 0.5876), and 2 again from d = 4. Flory's 3/(d + 2) is a lucky mean-field guess, exact in two dimensions and in four, and about 2% off in three.",
status: "mixed",
statusNote: "Proved: ν = 1/2 for d ≥ 5 (Hara–Slade 1992) and the existence of the 2D scaling limit is conjectured to be SLE<sub>8/3</sub> (Lawler–Schramm–Werner, assuming existence); ν = 3/4 in 2D is exact by Coulomb-gas methods (Nienhuis 1982) but not proved; ν ≈ 0.5876 in 3D is numerical and field-theoretic.",
dim: { value: 1.702, lo: 4/3, hi: 2, approx: true, text: "mass dimension d<sub>f</sub> = 1/ν of the self-avoiding walk: 4/3 (2D), 1.7016 (3D, ν = 0.587597(7)), 2 for d ≥ 4; Flory gives (d + 2)/3" },
tags: ["polymers", "self-avoiding walk", "pivot algorithm", "Flory exponent", "SLE", "renormalization group"],
kin: ["3.5", "3.1", "6.5", "1.7"],
sections: {
claim: `<p>A linear polymer in a good solvent is modelled by a self-avoiding walk (SAW): a nearest-neighbour path on a lattice that never revisits a site. Its mean-squared end-to-end distance for N steps obeys <span class="m">⟨R²⟩ ∼ N<sup>2ν</sup></span>, with a universal exponent ν that depends on the spatial dimension only. The chain is therefore a random fractal of dimension <span class="m">d<sub>f</sub> = 1/ν</span> (a statistical, not an exact, self-similarity: it appears in averages).</p>
<table class="t"><tr><th>d</th><th>ν Flory 3/(d+2)</th><th>ν best value</th><th>d<sub>f</sub> = 1/ν</th></tr><tr><td>2</td><td>0.75</td><td>3/4 (exact, Nienhuis)</td><td>4/3</td></tr><tr><td>3</td><td>0.6</td><td>0.587597(7) (Clisby)</td><td>1.7016</td></tr><tr><td>4</td><td>0.5</td><td>1/2 with log corrections</td><td>2</td></tr></table>`,
math: `<h3>Flory's argument</h3>
<p>Flory (1949) balances the entropic elasticity of a Gaussian chain against the repulsion energy of N monomers in volume R<sup>d</sup>: with <span class="m">F(R) ≈ R²/N + N²/R<sup>d</sup></span> (units k<sub>B</sub>T and monomer size), the minimum is <span class="m">R ∼ N<sup>3/(d+2)</sup></span>. It is the result of two errors that cancel: the mean-field repulsion overestimates swelling and the Gaussian elasticity overestimates the stiffness. In d = 4 the repulsion is marginal and the answer is 1/2, the correct value up to logarithms; in d = 2 it gives 3/4, which is exact; in d = 3 it gives 0.6, close to but not equal to the true value.</p>
<h3>Rigorous and exact results</h3>
<p class="thm"><b>Theorem (Hara and Slade 1992).</b> For the nearest-neighbour SAW on ℤ<sup>d</sup> with d ≥ 5 the mean-square displacement is <span class="m">⟨R²⟩ ∼ N</span> and the scaling limit is Brownian motion (proved by lace expansion). In d = 4 the exponent is conjectured to be 1/2 with logarithmic corrections <span class="m">(ln N)<sup>1/4</sup></span> (field-theory prediction; the logarithmic correction to the susceptibility of the 4D weakly self-avoiding walk was proved by Bauerschmidt, Brydges and Slade).</p>
<p class="conj"><b>Planar value.</b> ν = 3/4 follows from Coulomb-gas/conformal field theory (Nienhuis 1982) and is equivalent to the O(n → 0) loop model at n = 0 being at the dilute critical point. Lawler, Schramm and Werner (2004) showed that if the SAW has a conformally invariant scaling limit, it is SLE<sub>8/3</sub> and the dimension of its trace is 1 + κ/8 = 4/3. Existence of the limit is open. Duminil-Copin and Smirnov (2012) proved the hexagonal-lattice connective constant <span class="m">μ = √(2 + √2)</span>, the first rigorous exact result for the planar SAW.</p>
<h3>Renormalization group</h3>
<p>de Gennes (1972) observed that the SAW is the n → 0 limit of the O(n) model, with ν the correlation-length exponent of that limit. The ε = 4 − d expansion and fixed-dimension field theory give ν = 0.588 (Guida and Zinn-Justin 1998: 0.5882 ± 0.0011); the accurate lattice Monte Carlo value is <span class="m">ν = 0.587597(7)</span> (Clisby 2010).</p>
<h3>The pivot algorithm</h3>
<p>Madras and Sokal (1988) showed that sampling SAWs by choosing a site k uniformly and applying a random lattice symmetry (rotation or reflection) to the part of the chain beyond k (accepted only if the result is self-avoiding) satisfies detailed balance for the uniform measure on N-step SAWs and decorrelates global observables far faster than local-move dynamics.</p>`,
sim: `<p>The simulation runs the Madras–Sokal pivot algorithm on ℤ² or ℤ³ (control) for six chain lengths N = 16, 32, …, 512. A pivot site is chosen uniformly, a non-identity element of the lattice point group (7 in 2D, 47 in 3D) is applied to the tail, and the move is accepted if the new tail avoids the head. Chains start as straight rods and are equilibrated for 20N attempts. Every attempt (rejected moves included, since they are part of the Markov chain) contributes R<sub>e</sub>² = |r<sub>N</sub> − r<sub>0</sub>|². Batches of 1500 attempts give batch means; ν is the slope of ½ log⟨R<sub>e</sub>²⟩ against log N fitted over N ≥ 32, calculated for each batch index and displayed as mean ± standard deviation of the mean over batches (the batches are weakly correlated because of the autocorrelation time, so the error bar is somewhat optimistic). Free random walks of the same lengths are sampled in parallel; their fitted ν should be 0.5. The pictures show the N = 128 chain of each type. Corrections to scaling are included in the finite-N values, so the estimate lies a little off the asymptotic one (the 3D result may read 0.58–0.61).</p>`,
caveats: `<p>The exponents ν = 3/4 (2D) and 0.5876 (3D) are for the SAW; real polymer chains in good solvent are in the same universality class when long enough that bond-angle and persistence effects are in the corrections, and experiment (light and neutron scattering from dilute solutions) agrees with 0.588 at the 1% level. In a melt chains are ideal (Flory's theorem, screening), and in a θ-solvent they are ideal with log corrections; only the dilute good-solvent chain is a swollen fractal. The fractal dimension 1/ν is a statistical statement: any single chain has no scaling range beyond the persistence length at the bottom and the contour length at the top, so measured ranges are typically 1–2 decades in N. The simulation here is a lattice SAW with short chains and a modest number of batches.</p>`,
frontier: `<p>For SAW, the best Monte Carlo (Clisby, via the fast pivot implementation) fixes ν to about 10<sup>−5</sup>; an open mathematical problem is to prove existence of the 2D scaling limit and the value ν = 3/4, or even ν &gt; 1/2 in d = 2, 3, 4 (not known rigorously in d = 2, 3). Active directions are polymers with long-range interactions, knotted SAWs, and chromatin-scale polymers (plate 6.5), where topological constraints give a different exponent for the compact state.</p>`,
build: `<p>Implement the same pivot algorithm in 3D for a chain with a hard-core diameter greater than one lattice unit or a stiffness parameter, and measure how the crossover from the ideal to the swollen exponent depends on the stiffness, using a local-slope plot like the one on plate 5.5 rather than a single fit.</p>`
},
sources: [
 { t: "P. J. Flory, The configuration of real polymer chains, J. Chem. Phys. 17 (1949) 303–310.", u: "https://doi.org/10.1063/1.1747243" },
 { t: "B. Nienhuis, Exact critical point and critical exponents of O(n) models in two dimensions, Phys. Rev. Lett. 49 (1982) 1062–1065.", u: "https://doi.org/10.1103/PhysRevLett.49.1062" },
 { t: "N. Madras, A. D. Sokal, The pivot algorithm: a highly efficient Monte Carlo method for the self-avoiding walk, J. Stat. Phys. 50 (1988) 109–186.", u: "https://doi.org/10.1007/BF01022990" },
 { t: "T. Hara, G. Slade, Self-avoiding walk in five or more dimensions. I. The critical behaviour, Commun. Math. Phys. 147 (1992) 101–136.", u: "https://doi.org/10.1007/BF02099530" },
 { t: "N. Clisby, Accurate estimate of the critical exponent ν for self-avoiding walks via a fast implementation of the pivot algorithm, Phys. Rev. Lett. 104 (2010) 055702.", u: "https://arxiv.org/abs/1002.0494" },
 { t: "H. Duminil-Copin, S. Smirnov, The connective constant of the honeycomb lattice equals √(2+√2), Ann. Math. 175 (2012) 1653–1665.", u: "https://doi.org/10.4007/annals.2012.175.3.14" }
],
controls: [
 { k: "d", label: "dimension", type: "select", options: ["2", "3"], v: "2" }
],
sim: {
 init(S) {
  const d = +S.p.d, Ns = [16, 32, 64, 128, 256, 512];
  // point group: signed permutation matrices
  const ops = []; const perms = d === 2 ? [[0, 1], [1, 0]] : [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  for (const pm of perms) for (let sg = 0; sg < (1 << d); sg++) { const sgn = []; for (let i = 0; i < d; i++) sgn.push(sg >> i & 1 ? -1 : 1); const isId = pm.every((v, i) => v === i) && sgn.every(v => v === 1); if (!isId) ops.push({ pm, sgn }); }
  const K = 4096, key = (x, y, z) => ((x + 2048) * K + (y + 2048)) * K + (z + 2048);
  const chains = Ns.map(N => { const c = { N, X: new Int32Array(3 * (N + 1)), set: new Set(), att: 0, acc: 0, b: [], cur: 0, cn: 0 }; for (let i = 0; i <= N; i++) { c.X[3 * i] = i; c.set.add(key(i, 0, 0)); } return c; });
  const rw = Ns.map(N => ({ N, s: 0, n: 0, last: null }));
  Object.assign(S.data, { d, Ns, ops, key, chains, rw, ang: 0, nb: 8, B: 1500, done: false });
 },
 frame(S) {
  const D = S.data, U = S.U, ctx = S.ctx, R = S.rand, d = D.d, key = D.key;
  const t0 = performance.now();
  while (!D.done && performance.now() - t0 < 8) {
   for (const c of D.chains) {
    const N = c.N, X = c.X, set = c.set;
    for (let rep = 0; rep < 20; rep++) {
     const k = 1 + ((R() * (N - 1)) | 0), op = D.ops[(R() * D.ops.length) | 0], px = X[3 * k], py = X[3 * k + 1], pz = X[3 * k + 2];
     const nx = new Int32Array(3 * (N - k)); let ok = true;
     for (let i = k + 1; i <= N; i++) { const rx = X[3 * i] - px, ry = X[3 * i + 1] - py, rz = X[3 * i + 2] - pz, r = [rx, ry, rz]; const o = (i - k - 1) * 3; for (let a = 0; a < d; a++) nx[o + a] = px * (a === 0) + py * (a === 1) + pz * (a === 2) + op.sgn[a] * r[op.pm[a]]; }
     for (let i = k + 1; i <= N; i++) set.delete(key(X[3 * i], X[3 * i + 1], X[3 * i + 2]));
     let j = 0; for (; j < N - k; j++) { const kk = key(nx[3 * j], nx[3 * j + 1], nx[3 * j + 2]); if (set.has(kk)) { ok = false; break; } set.add(kk); }
     if (ok) { for (let i = k + 1; i <= N; i++) { X[3 * i] = nx[3 * (i - k - 1)]; X[3 * i + 1] = nx[3 * (i - k - 1) + 1]; X[3 * i + 2] = nx[3 * (i - k - 1) + 2]; } c.acc++; }
     else { for (let q = 0; q < j; q++) set.delete(key(nx[3 * q], nx[3 * q + 1], nx[3 * q + 2])); for (let i = k + 1; i <= N; i++) set.add(key(X[3 * i], X[3 * i + 1], X[3 * i + 2])); }
     c.att++;
     if (c.att > 20 * N) { const dx = X[3 * N] - X[0], dy = X[3 * N + 1] - X[1], dz = X[3 * N + 2] - X[2]; c.cur += dx * dx + dy * dy + dz * dz; c.cn++; if (c.cn >= D.B) { c.b.push(c.cur / c.cn); c.cur = 0; c.cn = 0; } }
    }
   }
   D.rw.forEach(r => { for (let q = 0; q < 8; q++) { let x = 0, y = 0, z = 0; const pth = [[0, 0, 0]]; for (let i = 0; i < r.N; i++) { const a = (R() * (2 * d)) | 0, s = a & 1 ? -1 : 1; if (a >> 1 === 0) x += s; else if (a >> 1 === 1) y += s; else z += s; if (r.N === 128 && q === 0) pth.push([x, y, z]); } r.s += x * x + y * y + z * z; r.n++; if (r.N === 128 && q === 0) r.last = pth; } });
   if (D.chains.every(c => c.b.length >= D.nb)) D.done = true;
  }
  D.ang += 0.01;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const tw = Math.min(S.W * 0.36, 400), th = (S.H - 56) / 2;
  const draw = (pts, y0, col, label) => { let mx = 1; const ca = Math.cos(D.ang), sa = Math.sin(D.ang); const q = pts.map(p => { const x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca; return [x, p[1], z]; }); let x0 = 1e9, x1 = -1e9, y_0 = 1e9, y_1 = -1e9; q.forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y_0 = Math.min(y_0, p[1]); y_1 = Math.max(y_1, p[1]); }); const sc = Math.min((tw - 20) / (x1 - x0 + 1), (th - 22) / (y_1 - y_0 + 1)); ctx.lineWidth = 1.4; for (let i = 1; i < q.length; i++) { ctx.strokeStyle = U.css(U.cmap('viridis', i / q.length)); ctx.beginPath(); ctx.moveTo(12 + (q[i - 1][0] - x0) * sc, y0 + 18 + (q[i - 1][1] - y_0) * sc); ctx.lineTo(12 + (q[i][0] - x0) * sc, y0 + 18 + (q[i][1] - y_0) * sc); ctx.stroke(); } ctx.lineWidth = 1; U.text(ctx, label, 12, y0 + 10, { size: 11, color: col }); };
  const c128 = D.chains[3], pts = []; for (let i = 0; i <= c128.N; i++) pts.push([c128.X[3 * i], c128.X[3 * i + 1], c128.X[3 * i + 2]]);
  draw(pts, 8, '#ffb070', 'self-avoiding walk, N = 128 (pivot sample)'); if (D.rw[3].last) draw(D.rw[3].last, 8 + th + 8, '#8fd3ff', 'random walk, N = 128');
  const px = tw + 76, pw = S.W - px - 16, ph = S.H - 150;
  const nu0 = d === 2 ? 0.75 : 0.5876, P = U.plot(ctx, px, 22, pw, ph, [1, 2.9], [0.9, d === 2 ? 4.5 : 3.7], { xl: 'log₁₀ N', yl: 'log₁₀ ⟨R_e²⟩', title: 'end-to-end distance' });
  const xs = D.Ns.map(n => Math.log10(n)); const ys = [], yr = [];
  D.chains.forEach((c, i) => { const all = c.b.length ? c.b.reduce((a, b) => a + b) / c.b.length : (c.cn ? c.cur / c.cn : null); ys.push(all === null ? null : Math.log10(all)); const r = D.rw[i]; yr.push(Math.log10(r.s / r.n)); });
  ctx.fillStyle = '#ffb070'; ys.forEach((y, i) => { if (y !== null) ctx.fillRect(P.X(xs[i]) - 3, P.Y(y) - 3, 6, 6); });
  ctx.fillStyle = '#8fd3ff'; yr.forEach((y, i) => ctx.fillRect(P.X(xs[i]) - 3, P.Y(y) - 3, 6, 6));
  const fit = (X, Y) => { const a = [], b = []; X.forEach((x, i) => { if (i >= 1 && Y[i] !== null) { a.push(x); b.push(Y[i]); } }); return a.length >= 3 ? U.slope(a, b) / 2 : null; };
  const nuS = fit(xs, ys), nuR = fit(xs, yr);
  let nuB = null, nuE = 0; const nb = Math.min(...D.chains.map(c => c.b.length)); if (nb >= 3) { const vs = []; for (let b = 0; b < nb; b++) { const a = [], y = []; D.chains.forEach((c, i) => { if (i >= 1) { a.push(xs[i]); y.push(Math.log10(c.b[b])); } }); vs.push(U.slope(a, y) / 2); } nuB = vs.reduce((u, v) => u + v) / nb; nuE = Math.sqrt(vs.reduce((u, v) => u + (v - nuB) ** 2, 0) / (nb - 1) / nb); }
  [[1, 0.5, '#8fd3ff'], [1, nu0, '#ffb070']].forEach(([_, nu, col]) => { ctx.setLineDash([4, 4]); ctx.strokeStyle = col; ctx.beginPath(); const yb = col === '#ffb070' ? (ys[1] !== null ? ys[1] : 1.5) : yr[1]; ctx.moveTo(P.X(xs[1]), P.Y(yb)); ctx.lineTo(P.X(2.9), P.Y(yb + 2 * nu * (2.9 - xs[1]))); ctx.stroke(); ctx.setLineDash([]); });
  const ty = 22 + ph + 36;
  U.text(ctx, `SAW: ν = ${nuB !== null ? nuB.toFixed(3) + ' ± ' + nuE.toFixed(3) : nuS !== null ? nuS.toFixed(3) : '…'}   (theory ${d === 2 ? '3/4' : '0.5876'}; Flory ${(3 / (d + 2)).toFixed(3)})`, px, ty, { size: 12, color: '#ffb070' });
  U.text(ctx, `random walk: ν = ${nuR !== null ? nuR.toFixed(3) : '…'}   (theory 1/2)`, px, ty + 17, { size: 12, color: '#8fd3ff' });
  U.text(ctx, `batches ${nb}/${D.nb}, acceptance N=128: ${(c128.acc / Math.max(1, c128.att)).toFixed(2)}`, px, ty + 34, { size: 11, color: '#99a' });
  S.say(`d = ${d}: pivot-algorithm SAW gives ν = ${nuB !== null ? nuB.toFixed(3) + ' ± ' + nuE.toFixed(3) : nuS !== null ? nuS.toFixed(3) : '…'} against ${d === 2 ? '3/4 (exact)' : '0.5876 (Clisby)'} and Flory ${(3 / (d + 2)).toFixed(3)}; random walk ν = ${nuR !== null ? nuR.toFixed(3) : '…'} (theory 0.5). Mass dimension 1/ν ≈ ${nuB ? (1 / nuB).toFixed(2) : '…'}.`);
  if (D.done) return false;
 }
}
});
