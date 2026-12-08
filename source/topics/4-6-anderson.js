ATLAS.topic({
id: "4.6",
title: "Multifractal wavefunctions at the Anderson transition",
hook: "At the mobility edge an electron eigenstate is neither spread over the sample nor confined to a finite region: its moments scale with the system size through a continuum of exponents tau(q), a multifractal spectrum. The power-law random banded matrix model reproduces this on a one-dimensional chain.",
status: "mixed",
statusNote: "Multifractality of critical eigenstates is established numerically in many models and analytically in the weak-coupling (large b) limit of the power-law random banded matrix ensemble; the exact symmetry relation between exponents is derived from the sigma model and tested numerically; a complete analytic theory in finite-dimensional systems is open.",
dim: { value: 0.9, lo: 0.6, hi: 1, approx: true, text: "correlation dimension D2 of critical eigenstates of the power-law random banded matrix model; D2 = 1 − 1/(2πb) + O(b^−2) for b ≫ 1 (orthogonal class), and D2 → 0 as b → 0" },
tags: ["Anderson transition", "multifractal", "participation ratio", "random banded matrices", "mobility edge"],
kin: ["3.4", "4.1", "4.8", "3.6"],
sections: {
claim: `<p>Let <span class="m">ψ</span> be a normalised eigenvector of a disordered system of linear size <span class="m">L</span> (here <span class="m">N = L</span> sites in dimension 1). The <b>generalised inverse participation ratios</b> are</p>
<div class="eq">P<sub>q</sub> = Σ<sub>i</sub> |ψ(i)|<sup>2q</sup>, &nbsp; ⟨P<sub>q</sub>⟩ ∼ N<sup>−τ(q)</sup>.</div>
<p>In a metal the state is extended, <span class="m">τ(q) = q − 1</span> (that is, <span class="m">d(q−1)</span> in dimension <span class="m">d</span>); in an insulator it is localised, <span class="m">τ(q) = 0</span> for <span class="m">q &gt; 0</span>. At the Anderson transition (Anderson 1958 for the localisation phenomenon, Wegner 1980 and Castellani–Peliti 1986 for the multifractal scaling) <span class="m">τ(q)</span> is a <b>nonlinear</b> function of <span class="m">q</span>; the generalised dimensions <span class="m">D<sub>q</sub> = τ(q)/(q−1)</span> are less than the spatial dimension, the amplitude distribution is broad, and the set of sites carrying the weight looks like a fractal with a continuous spectrum of local exponents <span class="m">|ψ|² ∼ N<sup>−α</sup></span>, the number of sites with exponent <span class="m">α</span> being <span class="m">N<sup>f(α)</sup></span>. The two descriptions are related by a Legendre transform: <span class="m">α = τ'(q)</span>, <span class="m">f(α) = qα − τ(q)</span>.</p>
<p>The page uses the <b>power-law random banded matrix</b> (PRBM) ensemble of Mirlin, Fyodorov, Dittes, Quezada and Seligman (1996): real symmetric <span class="m">N × N</span> matrices with independent Gaussian entries of variance <span class="m">⟨H<sub>ij</sub>²⟩ = [1 + (|i − j|/b)²]<sup>−1</sup></span> (distance taken on a ring), which is critical for every <span class="m">b</span>, with <span class="m">b</span> playing the role of the dimensionless conductance.</p>`,
math: `<h3>Exponents and the multifractal spectrum</h3>
<p>If the weights satisfy <span class="m">|ψ(i)|² = N<sup>−α</sup></span> on <span class="m">N<sup>f(α)</sup></span> sites, then <span class="m">P<sub>q</sub> = ∫ dα N<sup>f(α) − qα</sup> ≈ N<sup>−min<sub>α</sub>(qα − f(α))</sup></span>, so <span class="m">τ(q) = min<sub>α</sub>(qα − f(α))</span>, and conversely <span class="m">f(α) = min<sub>q</sub>(qα − τ(q))</span>. Normalisation gives <span class="m">τ(1) = 0</span> and <span class="m">τ(0) = −d</span>; the correlation dimension is <span class="m">D<sub>2</sub> = τ(2)</span>.</p>
<h3>Weak multifractality</h3>
<p>For <span class="m">b ≫ 1</span> the PRBM can be treated by the supersymmetric sigma-model and perturbation theory (Mirlin and Evers 2000; Evers and Mirlin 2008). To the first order in <span class="m">1/b</span> the exponents are parabolic,</p>
<div class="eq">τ(q) = (q − 1) − q(q − 1) / (4πβ b) + O(b<sup>−2</sup>), &nbsp; β = 1 (orthogonal class),</div>
<p>which gives the parabolic spectrum <span class="m">f(α) = 1 − (α − α<sub>0</sub>)² / (4(α<sub>0</sub> − 1))</span>, with <span class="m">α<sub>0</sub> = 1 + 1/(4πβb)</span>. (Here <span class="m">α = τ'(q) = 1 − (2q − 1)/(4πβb)</span>, so <span class="m">q = 0</span> gives the maximum <span class="m">f = 1</span> at <span class="m">α<sub>0</sub></span>.) For <span class="m">b ≪ 1</span> the states are strongly multifractal and the exponents are proportional to <span class="m">b</span>; the page does not compare with that regime.</p>
<h3>Symmetry</h3>
<p>Mirlin, Fyodorov, Mildenberger and Evers (2006) found that the anomalous exponents <span class="m">Δ<sub>q</sub> = τ(q) − d(q − 1)</span> obey <span class="m">Δ<sub>q</sub> = Δ<sub>1−q</sub></span> (equivalently <span class="m">f(2d − α) = f(α) + d − α</span>) at Anderson transitions of the Wigner–Dyson classes; it is exact in the leading order of the sigma-model expansion and has been confirmed numerically. The caption of the page tests it with <span class="m">q = 0.75</span> and <span class="m">q = 0.25</span>.</p>`,
sim: `<p>The upper left panel shows the modulus of the matrix elements of a realisation (<span class="m">N = 128</span>): the power-law band, of width of order <span class="m">b</span>. The lower left panel shows <span class="m">|ψ(i)|²</span> of a central eigenstate (from the most recent realisation of the largest size): the spiky, scale-free pattern is typical of critical states.</p>
<p>The right-hand panels are measured live. The page diagonalises random PRBM matrices of sizes <span class="m">N = 32, 64, 128, 256</span> (Householder tridiagonalisation plus implicit QL, written as a generator so that it can be spread over frames), takes the eigenstates in the middle 20% of the spectrum, and accumulates the averages <span class="m">⟨P<sub>q</sub>⟩</span> for <span class="m">q = 0.25, 0.5, …, 3</span>. The first panel plots <span class="m">ln⟨P<sub>2</sub>⟩</span> against <span class="m">ln N</span> with its fitted slope <span class="m">−D<sub>2</sub></span>; the second plots the measured <span class="m">τ(q)</span> (points) against the parabolic prediction (line); the third plots <span class="m">f(α)</span>, obtained from the points by the Legendre transform (centred finite differences), against the parabola.</p>`,
caveats: `<p>The sizes <span class="m">N ≤ 256</span> span only one decade, the averages are annealed (mean of <span class="m">P<sub>q</sub></span>, not of <span class="m">ln P<sub>q</sub></span>), the number of samples is a few tens to thousands depending on the size, and the exponents are fitted over all four sizes without corrections to scaling, so the displayed <span class="m">D<sub>2</sub></span> typically differs from the large-<span class="m">N</span> limit by a few per cent or more, more at small <span class="m">b</span>. The finite-difference <span class="m">f(α)</span> is noisy and meaningful only for <span class="m">q</span> in the interior of the grid. The first-order formula is an asymptotic expansion in <span class="m">1/b</span>: at <span class="m">b = 1</span> it is not expected to be quantitatively accurate. The relation to three-dimensional Anderson transition (where the exponents are known only numerically) is by universality of the concept, not of the numbers.</p>`,
frontier: `<p>Open problems are the analytic form of the multifractal spectrum in finite dimensions (the three-dimensional orthogonal class has only numerical values of <span class="m">D<sub>2</sub></span> near 1.3), the role of the Anderson transition on random graphs and in the many-body localisation problem (where ergodic, fractal and localised phases of the Rosenzweig–Porter model have been discussed), and experiments with matter waves and light measuring the multifractality directly.</p>`,
build: `<p>Increase the sizes to N = 4096 with a banded eigen-solver, use the typical average <span class="m">exp⟨ln P<sub>q</sub>⟩</span>, estimate the finite-size-scaling parameters, and compare D<sub>2</sub>(b) with the large-b expansion and with the small-b formula.</p>`
},
sources: [
 { t: "P. W. Anderson, Absence of diffusion in certain random lattices, Phys. Rev. 109 (1958) 1492–1505.", u: "https://doi.org/10.1103/PhysRev.109.1492" },
 { t: "F. Wegner, Inverse participation ratio in 2+ε dimensions, Z. Phys. B 36 (1980) 209–214.", u: "https://doi.org/10.1007/BF01325284" },
 { t: "C. Castellani, L. Peliti, Multifractal wavefunction at the localisation threshold, J. Phys. A 19 (1986) L429–L432.", u: "https://doi.org/10.1088/0305-4470/19/8/004" },
 { t: "A. D. Mirlin, Y. V. Fyodorov, F.-M. Dittes, J. Quezada, T. H. Seligman, Transition from localized to extended eigenstates in the ensemble of power-law random banded matrices, Phys. Rev. E 54 (1996) 3221–3230.", u: "https://doi.org/10.1103/PhysRevE.54.3221" },
 { t: "A. D. Mirlin, F. Evers, Multifractality and critical fluctuations at the Anderson transition, Phys. Rev. B 62 (2000) 7920–7933.", u: "https://doi.org/10.1103/PhysRevB.62.7920" },
 { t: "A. D. Mirlin, Y. V. Fyodorov, A. Mildenberger, F. Evers, Exact relations between multifractal exponents at the Anderson transition, Phys. Rev. Lett. 97 (2006) 046803.", u: "https://doi.org/10.1103/PhysRevLett.97.046803" },
 { t: "F. Evers, A. D. Mirlin, Anderson transitions, Rev. Mod. Phys. 80 (2008) 1355–1417.", u: "https://doi.org/10.1103/RevModPhys.80.1355" },
 { t: "A. Rodriguez, L. J. Vasquez, K. Slevin, R. A. Römer, Critical parameters from a generalized multifractal analysis at the Anderson transition, Phys. Rev. Lett. 105 (2010) 046403.", u: "https://doi.org/10.1103/PhysRevLett.105.046403" }
],
controls: [
 { k: "b", label: "Bandwidth parameter b", min: 0.5, max: 8, step: 0.5, v: 2 }
],
sim: {
 init(S) {
  const d = S.data;
  d.diag = function* (V, d, e, n) {
    for (let j = 0; j < n; j++) d[j] = V[(n - 1) * n + j];
    for (let i = n - 1; i > 0; i--) {
      let scale = 0, h = 0;
      for (let k = 0; k < i; k++) scale += Math.abs(d[k]);
      if (scale === 0) { e[i] = d[i - 1]; for (let j = 0; j < i; j++) { d[j] = V[(i - 1) * n + j]; V[i * n + j] = 0; V[j * n + i] = 0; } }
      else {
        for (let k = 0; k < i; k++) { d[k] /= scale; h += d[k] * d[k]; }
        let f = d[i - 1], g = Math.sqrt(h); if (f > 0) g = -g;
        e[i] = scale * g; h -= f * g; d[i - 1] = f - g;
        for (let j = 0; j < i; j++) e[j] = 0;
        for (let j = 0; j < i; j++) { f = d[j]; V[j * n + i] = f; g = e[j] + V[j * n + j] * f;
          for (let k = j + 1; k <= i - 1; k++) { g += V[k * n + j] * d[k]; e[k] += V[k * n + j] * f; } e[j] = g; }
        f = 0; for (let j = 0; j < i; j++) { e[j] /= h; f += e[j] * d[j]; }
        const hh = f / (h + h); for (let j = 0; j < i; j++) e[j] -= hh * d[j];
        for (let j = 0; j < i; j++) { f = d[j]; g = e[j]; for (let k = j; k <= i - 1; k++) V[k * n + j] -= (f * e[k] + g * d[k]); d[j] = V[(i - 1) * n + j]; V[i * n + j] = 0; }
      }
      d[i] = h; yield;
    }
    for (let i = 0; i < n - 1; i++) {
      V[(n - 1) * n + i] = V[i * n + i]; V[i * n + i] = 1; const h = d[i + 1];
      if (h !== 0) { for (let k = 0; k <= i; k++) d[k] = V[k * n + i + 1] / h;
        for (let j = 0; j <= i; j++) { let g = 0; for (let k = 0; k <= i; k++) g += V[k * n + i + 1] * V[k * n + j]; for (let k = 0; k <= i; k++) V[k * n + j] -= g * d[k]; } }
      for (let k = 0; k <= i; k++) V[k * n + i + 1] = 0;
      yield;
    }
    for (let j = 0; j < n; j++) { d[j] = V[(n - 1) * n + j]; V[(n - 1) * n + j] = 0; }
    V[(n - 1) * n + n - 1] = 1; e[0] = 0;
    for (let i = 1; i < n; i++) e[i - 1] = e[i]; e[n - 1] = 0;
    let f = 0, tst1 = 0; const eps = Math.pow(2, -52);
    for (let l = 0; l < n; l++) {
      tst1 = Math.max(tst1, Math.abs(d[l]) + Math.abs(e[l]));
      let m = l; while (m < n) { if (Math.abs(e[m]) <= eps * tst1) break; m++; }
      if (m > l) {
        do {
          let g = d[l], p = (d[l + 1] - g) / (2 * e[l]), r = Math.hypot(p, 1); if (p < 0) r = -r;
          d[l] = e[l] / (p + r); d[l + 1] = e[l] * (p + r); const dl1 = d[l + 1]; let h = g - d[l];
          for (let i = l + 2; i < n; i++) d[i] -= h; f += h;
          p = d[m]; let c = 1, c2 = c, c3 = c; const el1 = e[l + 1]; let s = 0, s2 = 0;
          for (let i = m - 1; i >= l; i--) {
            c3 = c2; c2 = c; s2 = s; g = c * e[i]; h = c * p; r = Math.hypot(p, e[i]); e[i + 1] = s * r; s = e[i] / r; c = p / r; p = c * d[i] - s * g; d[i + 1] = h + s * (c * g + s * d[i]);
            for (let k = 0; k < n; k++) { h = V[k * n + i + 1]; V[k * n + i + 1] = s * V[k * n + i] + c * h; V[k * n + i] = c * V[k * n + i] - s * h; }
          }
          p = -s * s2 * c3 * el1 * e[l] / dl1; e[l] = s * p; d[l] = c * p; yield;
        } while (Math.abs(e[l]) > eps * tst1);
      }
      d[l] += f; e[l] = 0;
    }
  };
  
  d.sizes = [32, 64, 128, 256]; d.qs = []; for (let q = 0.25; q <= 3.001; q += 0.25) d.qs.push(q);
  d.acc = d.sizes.map(() => ({ n: 0, M: new Float64Array(d.qs.length) }));
  d.plan = []; for (let r = 0; r < 100; r++) { for (let i = 0; i < 4; i++) d.plan.push(0); if (r % 2 === 0) { d.plan.push(1); d.plan.push(1); } if (r % 4 === 0) d.plan.push(2); if (r % 8 === 0) d.plan.push(3); }
  d.planPos = 0; d.cur = null; d.sample = null; d.shown = null; d.mat = null; d.cycles = 0;
  d.b = S.p.b;
  d.makeMatrix = (N) => { const V = new Float64Array(N * N), b = d.b;
   for (let i = 0; i < N; i++) for (let j = 0; j <= i; j++) { let r = i - j; if (N - r < r) r = N - r; const a = 1 / Math.sqrt(1 + (r / b) * (r / b)), v = S.U.gauss(S.rand) * a * (i === j ? Math.SQRT2 : 1); V[i * N + j] = v; V[j * N + i] = v; }
   return V; };
  // matrix picture (N = 128)
  d.pic = S.U.buffer(128, 128); { const M = d.makeMatrix(128); let mx = 0; for (let i = 0; i < 128 * 128; i++) mx = Math.max(mx, Math.abs(M[i])); for (let i = 0; i < 128 * 128; i++) { const c = S.U.cmap('magma', Math.pow(Math.abs(M[i]) / mx * 1.4, 0.6)); d.pic.set(i, c[0], c[1], c[2]); } d.pic.put(); }
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, t0 = performance.now();
  while (performance.now() - t0 < 7) {
   if (!d.cur) { const si = d.plan[d.planPos % d.plan.length]; d.planPos++; const N = d.sizes[si]; d.cur = { si, N, V: d.makeMatrix(N), dv: new Float64Array(N), ev: new Float64Array(N) }; d.cur.gen = d.diag(d.cur.V, d.cur.dv, d.cur.ev, N); }
   const r = d.cur.gen.next();
   if (r.done) {
    const { si, N, V, dv } = d.cur, ord = []; for (let i = 0; i < N; i++) ord.push(i); ord.sort((a, b) => dv[a] - dv[b]);
    const lo = Math.floor(N * 0.4), hi = Math.floor(N * 0.6), acc = d.acc[si]; let lastIdx = -1;
    for (let k = lo; k < hi; k++) { const j = ord[k]; let s = 0; const p2 = new Float64Array(N); for (let i = 0; i < N; i++) { const v = V[i * N + j]; p2[i] = v * v; }
     for (let qi = 0; qi < d.qs.length; qi++) { const q = d.qs[qi]; let s = 0; for (let i = 0; i < N; i++) s += Math.pow(p2[i] + 1e-300, q); acc.M[qi] += s; } acc.n++; lastIdx = j; }
    if (si >= 2 || !d.shown) { const j = ord[Math.floor(N / 2)]; const p2 = new Float64Array(N); for (let i = 0; i < N; i++) p2[i] = V[i * N + j] * V[i * N + j]; d.shown = { N, p2 }; }
    d.cur = null; d.cycles++;
   }
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const lw = Math.min(W * 0.4, (H - 100) * 0.45), px = 28, py = 40;
  ctx.imageSmoothingEnabled = false; ctx.drawImage(d.pic.canvas, px, py, lw, lw); ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.strokeRect(px + .5, py + .5, lw, lw);
  U.text(ctx, '|H_ij|, N = 128, b = ' + d.b, px, py - 10, { size: 12 });
  const by = py + lw + 50, bh = H - by - 40;
  U.text(ctx, d.shown ? '|ψ(i)|² of a central eigenstate, N = ' + d.shown.N : 'waiting for the first diagonalisation', px, by - 10, { size: 12, color: '#ffc846' });
  ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.strokeRect(px + .5, by + .5, lw * 1.8 > W * 0.45 ? W * 0.45 : lw * 1.8, bh);
  if (d.shown) { const w = lw * 1.8 > W * 0.45 ? W * 0.45 : lw * 1.8, N = d.shown.N, p2 = d.shown.p2; let mx = 0; for (let i = 0; i < N; i++) mx = Math.max(mx, p2[i]); ctx.fillStyle = '#8fb0ff'; for (let i = 0; i < N; i++) { const h = bh * p2[i] / mx; ctx.fillRect(px + 1 + i * (w - 2) / N, by + bh - h, Math.max(1, (w - 2) / N), h); } }
  const rx = px + Math.max(lw * 1.8, 0) + 70 > W * 0.5 ? W * 0.5 : px + lw * 1.8 + 70, rw = W - rx - 20, ph = (H - 150) / 3;
  // moments
  const ready = d.acc.map(a => a.n > 0);
  const lnN = d.sizes.map(Math.log), qs = d.qs;
  const lnM = (si, qi) => Math.log(d.acc[si].M[qi] / d.acc[si].n);
  const usable = d.sizes.map((_, i) => d.acc[i].n >= 3);
  const xs = [], ix = []; d.sizes.forEach((n, i) => { if (usable[i]) { xs.push(lnN[i]); ix.push(i); } });
  const tau = qs.map((q, qi) => xs.length >= 2 ? -U.slope(xs, ix.map(i => lnM(i, qi))) : NaN);
  const iq2 = qs.indexOf(2), Pa = U.plot(ctx, rx, 40, rw, ph, [Math.log(24), Math.log(340)], [-3.4, -0.3], { xl: 'ln N', yl: 'ln⟨P2⟩', title: 'inverse participation ratio vs size' });
  ctx.fillStyle = '#ffc846'; ix.forEach(i => { ctx.beginPath(); ctx.arc(Pa.X(lnN[i]), Pa.Y(lnM(i, iq2)), 3.5, 0, 7); ctx.fill(); });
  const g = 1 / (4 * Math.PI * d.b), th = q => (q - 1) - q * (q - 1) * g;
  if (xs.length >= 2) { const D2 = tau[iq2]; const m0 = ix.reduce((s, i) => s + lnM(i, iq2), 0) / ix.length, x0 = xs.reduce((a, b) => a + b, 0) / xs.length; ctx.strokeStyle = '#ffc846'; ctx.beginPath(); ctx.moveTo(Pa.X(Math.log(24)), Pa.Y(m0 - D2 * (Math.log(24) - x0))); ctx.lineTo(Pa.X(Math.log(340)), Pa.Y(m0 - D2 * (Math.log(340) - x0))); ctx.stroke(); }
  const y2 = 40 + ph + 46, Pb = U.plot(ctx, rx, y2, rw, ph, [0, 3.2], [-1, 3], { xl: 'q', yl: 'τ(q)', title: 'multifractal exponents' });
  ctx.strokeStyle = 'rgba(126,224,168,.9)'; ctx.setLineDash([5, 4]); ctx.beginPath(); for (let i = 0; i <= 64; i++) { const q = i * 3.2 / 64; if (i === 0) ctx.moveTo(Pb.X(q), Pb.Y(th(q))); else ctx.lineTo(Pb.X(q), Pb.Y(th(q))); } ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.moveTo(Pb.X(0), Pb.Y(-0)); ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.moveTo(Pb.X(0), Pb.Y(-1)); ctx.lineTo(Pb.X(3.2), Pb.Y(2.2)); ctx.stroke();
  ctx.fillStyle = '#ffc846'; tau.forEach((t, i) => { if (isFinite(t)) { ctx.beginPath(); ctx.arc(Pb.X(qs[i]), Pb.Y(t), 3, 0, 7); ctx.fill(); } });
  const y3 = y2 + ph + 46, Pc = U.plot(ctx, rx, y3, rw, ph, [0.6, 1.8], [-0.2, 1.1], { xl: 'α', yl: 'f(α)', title: 'singularity spectrum (Legendre transform)' });
  ctx.strokeStyle = 'rgba(126,224,168,.9)'; ctx.setLineDash([5, 4]); ctx.beginPath(); let first = true; for (let i = 0; i <= 80; i++) { const q = -0.5 + i * 4 / 80, al = 1 - g * (2 * q - 1), f = q * al - th(q); if (al < 0.6 || al > 1.8) continue; if (first) { ctx.moveTo(Pc.X(al), Pc.Y(f)); first = false; } else ctx.lineTo(Pc.X(al), Pc.Y(f)); } ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#ffc846'; for (let i = 1; i < qs.length - 1; i++) if (isFinite(tau[i - 1]) && isFinite(tau[i + 1])) { const al = (tau[i + 1] - tau[i - 1]) / (qs[i + 1] - qs[i - 1]), f = qs[i] * al - tau[i]; ctx.beginPath(); ctx.arc(Pc.X(al), Pc.Y(f), 3, 0, 7); ctx.fill(); }
  const cnt = d.acc.map(a => a.n);
  if (xs.length >= 2) {
   const iq75 = qs.indexOf(0.75), iq25 = qs.indexOf(0.25), dq = q => tau[qs.indexOf(q)] - (q - 1);
   S.say('b = ' + d.b + ': measured D2 = ' + tau[iq2].toFixed(3) + ' (sizes 32–256; first-order large-b value 1 − 1/(2πb) = ' + (1 - 2 * g).toFixed(3) + ', valid only for b ≫ 1). Symmetry test: Δ(0.75) = ' + dq(0.75).toFixed(3) + ' vs Δ(0.25) = ' + dq(0.25).toFixed(3) + ' (expected equal). Eigenstates averaged per size: ' + cnt.join(', ') + '.');
  } else S.say('Diagonalising the first random matrices (sizes 32 to 256) …');
 }
}
});
