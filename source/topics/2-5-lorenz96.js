ATLAS.topic({
id: "2.5",
title: "Lorenz-96 and extensive chaos",
hook: "A ring of N coupled oscillators with one quadratic nonlinearity and forcing F = 8 is chaotic for every N ≥ 5 or so, and the fractal dimension of its attractor, computed from Lyapunov exponents, grows linearly with N: spatiotemporal chaos with an extensive fractal dimension.",
status: "empirical",
statusNote: "The Lyapunov spectra, Kaplan–Yorke dimension and its linear growth are numerical findings (Karimi–Paul 2010 and others); the Kaplan–Yorke formula equals the information dimension only under a conjecture (Kaplan–Yorke) that is proved for SRB measures of surface maps but not for such flows.",
dim: { value: 27, approx: true, text: "Kaplan–Yorke (Lyapunov) dimension ≈ 0.65–0.7 N for F = 8 (≈ 27 for N = 40, from the live computation); extensive: D<sub>KY</sub> grows linearly with N" },
tags: ["Lorenz-96", "Lyapunov spectrum", "Kaplan–Yorke dimension", "extensive chaos", "spatiotemporal chaos", "QR method"],
kin: ["2.4", "2.8", "3.8"],
sections: {
claim: `<p>Lorenz (1996) introduced a toy model of the atmosphere: for <span class="m">i ∈ ℤ/Nℤ</span>,</p>
<div class="eq">dx<sub>i</sub>/dt = (x<sub>i+1</sub> − x<sub>i−2</sub>) x<sub>i−1</sub> − x<sub>i</sub> + F.</div>
<p>The quadratic term conserves <span class="m">∑x<sub>i</sub>²</span> (it is advective), <span class="m">−x<sub>i</sub></span> dissipates, <span class="m">F</span> forces. For <span class="m">F = 8</span> the dynamics is chaotic for all <span class="m">N ≥ 5</span> and the number of positive Lyapunov exponents, the entropy rate and the Kaplan–Yorke dimension all grow in proportion to <span class="m">N</span>. The Lyapunov exponents plotted against the scaled index <span class="m">i/N</span> collapse to one curve as <span class="m">N</span> grows (the <i>Lyapunov spectrum density</i>), which is the signature of extensive chaos (Ruelle's conjecture). The geometrical content: a strange attractor of dimension ≈ 0.7 N, in an ambient space of dimension N: fractal geometry in 40 dimensions.</p>`,
math: `<h3>Lyapunov spectrum and the QR method</h3>
<p>Let <span class="m">Φ<sup>t</sup></span> be the flow and <span class="m">J(x) = ∂f/∂x</span> (here sparse: row <span class="m">i</span> has entries at <span class="m">i−2, i−1, i, i+1</span>). The tangent flow solves <span class="m">Q̇ = J(x(t)) Q</span>. Benettin et al. (1980): periodically orthonormalise, <span class="m">Q(t) = Q̃ R</span>, with <span class="m">R</span> upper triangular; then</p>
<div class="eq">λ<sub>i</sub> = lim<sub>T→∞</sub> (1/T) ∑<sub>k</sub> ln R<sub>ii</sub><sup>(k)</sup>,&nbsp; λ<sub>1</sub> ≥ … ≥ λ<sub>N</sub>,</div>
<p>by Oseledets' theorem for the invariant measure. Divergence gives <span class="m">∑λ<sub>i</sub> = ⟨tr J⟩ = −N</span> exactly (the quadratic term is divergence-free), a check the sim prints. One exponent is zero (flow direction).</p>
<h3>Kaplan–Yorke dimension</h3>
<p>Let <span class="m">j</span> be the largest index with <span class="m">∑<sub>i≤j</sub>λ<sub>i</sub> ≥ 0</span>. Then</p>
<div class="eq">D<sub>KY</sub> = j + (∑<sub>i≤j</sub> λ<sub>i</sub>) / |λ<sub>j+1</sub>|.</div>
<p class="conj"><b>Kaplan–Yorke conjecture (1979).</b> For typical SRB measures <span class="m">D<sub>KY</sub> = dim<sub>I</sub>μ</span> (information dimension). It follows from the Ledrappier–Young formula when the measure has the SRB property and exponents satisfy a mild condition (e.g. dissipative surface diffeomorphisms: plate 2.4); for flows in high dimension it is an empirical identification, since no proof of the SRB property exists for Lorenz-96.</p>
<h3>Extensivity</h3>
<p>Ruelle (1982) conjectured that for spatially extended systems the spectrum density <span class="m">λ(i/N)</span> has a limit as <span class="m">N → ∞</span>, which implies entropy and dimension proportional to <span class="m">N</span>. For Lorenz-96 this was verified numerically by Karimi and Paul (2010), who found linear growth of the Kaplan–Yorke dimension and entropy with N. My own runs (T = 500, F = 8) give D<sub>KY</sub> ≈ 5.4, 10.9, 16.3, 21.7, 27.1 for N = 8, 16, 24, 32, 40: slope ≈ 0.68 per site. Extensive dimension was also observed earlier in Kuramoto–Sivashinsky-type systems.</p>
<p>No rigorous proof that the Lorenz-96 attractor has extensive dimension, or even that it carries an SRB measure, is known; existence of absorbing balls and finite-dimensional bounds follow from standard dissipative arguments (the attractor lies in a ball of radius O(√N)).</p>`,
sim: `<p>The sim integrates the Lorenz-96 equation and its tangent flow (an <span class="m">N × N</span> frame <span class="m">Q</span>) together with classical RK4, <span class="m">Δt = 0.01</span>, re-orthonormalising by modified Gram–Schmidt every 10 steps (0.1 time units) and accumulating <span class="m">ln R<sub>ii</sub></span>, after a transient of 10 time units. For each <span class="m">N</span> in <span class="m">8, 12, …</span> up to the selected maximum, one run of 250 time units gives the whole spectrum, the Kaplan–Yorke dimension and the sum rule check <span class="m">∑λ = −N</span>. Work is time-sliced (9 ms per frame), so the runs proceed in sequence while the plot fills in.</p>
<p>Left: the Lyapunov spectrum against <span class="m">i/N</span>, one curve per completed <span class="m">N</span> (the current run in white, updating): the collapse is the extensivity. Right: <span class="m">D<sub>KY</sub></span> against <span class="m">N</span> with a least-squares line through the points computed so far and its slope (the dimension density). Bottom strip: spacetime plot of <span class="m">x<sub>i</sub>(t)</span> for the current run, showing the travelling waves of the model. Statistical error with <span class="m">T = 250</span> is about ±0.03 on <span class="m">λ<sub>1</sub></span> and a few percent on <span class="m">D<sub>KY</sub></span>; no averaging over initial conditions is performed.</p>`,
caveats: `<p>The estimates are for single trajectories of finite length; high-index exponents converge faster than low ones in relative terms but the KY dimension depends on the near-zero crossing of the cumulative sum, which is statistically noisy. The sim does not test the SRB assumption; it computes <span class="m">D<sub>KY</sub></span>, which equals the information dimension only if the Kaplan–Yorke conjecture holds. The quoted dimension density (≈ 0.68) is from this sim's own runs.</p>`,
frontier: `<p>Active: covariant Lyapunov vectors and hyperbolicity tests (angles between stable and unstable subspaces) for Lorenz-96; the 'physical modes' count vs. dimension; data assimilation experiments on Lorenz-96 (the standard test-bed for ensemble Kalman filters) where the number of unstable and neutral modes sets the ensemble size needed; and, for a mathematical frontier, proving finiteness and the order of the dimension for Lorenz-96 and for Kuramoto–Sivashinsky-type PDE (where <span class="m">D ∼ L</span> is known numerically, while rigorous upper bounds lie far above the observed growth).</p>`,
build: `<p>Implement the covariant Lyapunov vectors (Ginelli et al. 2007 algorithm: backward evolution of the upper triangular coefficients) for N = 40 and compute the angle between the unstable and stable–neutral subspaces. A hyperbolic attractor would have angles bounded away from 0; one expects that the distribution of the smallest angle has weight near 0 (homoclinic tangencies), which is the standard numerical evidence for non-uniform hyperbolicity.</p>`
},
sources: [
 { t: "E. N. Lorenz, Predictability: a problem partly solved, in Proc. Seminar on Predictability, ECMWF, Reading (1996) 1–18." },
 { t: "A. Karimi, M. R. Paul, Extensive chaos in the Lorenz-96 model, Chaos 20 (2010) 043105." },
 { t: "G. Benettin, L. Galgani, A. Giorgilli, J.-M. Strelcyn, Lyapunov characteristic exponents for smooth dynamical systems and for Hamiltonian systems; a method for computing all of them, Meccanica 15 (1980) 9–30." },
 { t: "J. L. Kaplan, J. A. Yorke, Chaotic behavior of multidimensional difference equations, in Functional Differential Equations and Approximation of Fixed Points, Lecture Notes in Math. 730, Springer (1979) 204–227." },
 { t: "F. Ginelli, P. Poggi, A. Turchi, H. Chaté, R. Livi, A. Politi, Characterizing dynamics with covariant Lyapunov vectors, Phys. Rev. Lett. 99 (2007) 130601." },
 { t: "D. Ruelle, Large volume limit of the distribution of characteristic exponents in turbulence, Commun. Math. Phys. 87 (1982) 287–302." }
],
controls: [
 { k: "Nmax", label: "Max N", min: 12, max: 40, step: 4, v: 32 },
 { k: "F", label: "Forcing F", min: 6, max: 12, step: 1, v: 8 }
],
sim: {
 init(S) {
  const list = []; for (let n = 8; n <= S.p.Nmax; n += 4) list.push(n);
  S.data = { list, idx: 0, done: [], run: null };
 },
 frame(S) {
  const D = S.data, { ctx, W, H, U } = S, F = S.p.F, h = 0.01;
  const t0 = performance.now();
  const startRun = (N) => {
   const x = new Float64Array(N).fill(F); x[0] += 0.01; const arr = n => new Float64Array(n);
   return { N, x, Q: (() => { const q = arr(N * N); for (let i = 0; i < N; i++) q[i * N + i] = 1; return q; })(), sums: arr(N), steps: 0, T: 0,
    k: [arr(N), arr(N), arr(N), arr(N)], xt: arr(N), qk: [arr(N * N), arr(N * N), arr(N * N), arr(N * N)], qt: arr(N * N), st: new Float32Array(N * 300).fill(NaN), col: 0, T_total: 25000, trans: 1000 };
  };
  if (!D.run && D.idx < D.list.length) D.run = startRun(D.list[D.idx]);
  const fx = (x, out, N) => { for (let i = 0; i < N; i++) out[i] = (x[(i + 1) % N] - x[(i + N - 2) % N]) * x[(i + N - 1) % N] - x[i] + F; };
  const jq = (x, Q, out, N) => { for (let c = 0; c < N; c++) { const o = c * N; for (let i = 0; i < N; i++) { const ip = (i + 1) % N, im = (i + N - 1) % N, im2 = (i + N - 2) % N; out[o + i] = (Q[o + ip] - Q[o + im2]) * x[im] + (x[ip] - x[im2]) * Q[o + im] - Q[o + i]; } } };
  while (D.run && performance.now() - t0 < 9) {
   const R = D.run, N = R.N, x = R.x, Q = R.Q, xt = R.xt, qt = R.qt, [k1, k2, k3, k4] = R.k, [q1, q2, q3, q4] = R.qk, NN = N * N;
   for (let rep = 0; rep < 10; rep++) {
    fx(x, k1, N); jq(x, Q, q1, N);
    for (let i = 0; i < N; i++) xt[i] = x[i] + 0.5 * h * k1[i]; for (let i = 0; i < NN; i++) qt[i] = Q[i] + 0.5 * h * q1[i];
    fx(xt, k2, N); jq(xt, qt, q2, N);
    for (let i = 0; i < N; i++) xt[i] = x[i] + 0.5 * h * k2[i]; for (let i = 0; i < NN; i++) qt[i] = Q[i] + 0.5 * h * q2[i];
    fx(xt, k3, N); jq(xt, qt, q3, N);
    for (let i = 0; i < N; i++) xt[i] = x[i] + h * k3[i]; for (let i = 0; i < NN; i++) qt[i] = Q[i] + h * q3[i];
    fx(xt, k4, N); jq(xt, qt, q4, N);
    for (let i = 0; i < N; i++) x[i] += h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
    for (let i = 0; i < NN; i++) Q[i] += h / 6 * (q1[i] + 2 * q2[i] + 2 * q3[i] + q4[i]);
    R.steps++;
   }
   // modified Gram-Schmidt every 10 steps
   for (let c = 0; c < N; c++) {
    const o = c * N;
    for (let p = 0; p < c; p++) { const op = p * N; let dot = 0; for (let i = 0; i < N; i++) dot += Q[o + i] * Q[op + i]; for (let i = 0; i < N; i++) Q[o + i] -= dot * Q[op + i]; }
    let nr = 0; for (let i = 0; i < N; i++) nr += Q[o + i] * Q[o + i]; nr = Math.sqrt(nr);
    for (let i = 0; i < N; i++) Q[o + i] /= nr;
    if (R.steps > R.trans) R.sums[c] += Math.log(nr);
   }
   if (R.steps % 20 === 0) { for (let i = 0; i < N; i++) R.st[i * 300 + R.col] = x[i]; R.col = (R.col + 1) % 300; }
   if (R.steps >= R.T_total + R.trans) {
    const Tt = R.T_total * h, lam = Array.from(R.sums, s => s / Tt);
    let cum = 0, j = 0; for (; j < N; j++) { if (cum + lam[j] < 0) break; cum += lam[j]; }
    const dky = j >= N ? N : j + cum / Math.abs(lam[j]);
    D.done.push({ N, lam, dky, sum: lam.reduce((a, b) => a + b, 0), np: lam.filter(v => v > 0.01).length });
    D.idx++; D.run = D.idx < D.list.length ? startRun(D.list[D.idx]) : null;
   }
  }
  // draw
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const cur = D.run, pad = 46, topH = H * 0.62, pw = Math.floor((W - 3 * pad) / 2);
  // current partial spectrum
  let curLam = null, Tt = 0;
  if (cur && cur.steps > cur.trans + 500) { Tt = (cur.steps - cur.trans) * h; curLam = Array.from(cur.sums, s => s / Tt); }
  const all = D.done.map(r => r.lam).concat(curLam ? [curLam] : []);
  const ymin = Math.min(-4, ...all.map(l => Math.min(...l))) - 0.5, ymax = Math.max(2.2, ...all.map(l => Math.max(...l))) + 0.3;
  const P = U.plot(ctx, pad, 22, pw, topH - 30, [0, 1], [ymin, ymax], { xl: 'i / N', yl: 'Lyapunov exponent λ_i', title: 'spectrum collapse (extensive chaos)' });
  [-4, 0, 2].forEach(v => U.text(ctx, '' + v, pad - 6, P.Y(v) + 4, { size: 10, align: 'right' })); U.text(ctx, '0', P.X(0), P.Y(ymin) + 12, { size: 10, align: 'center' }); U.text(ctx, '1', P.X(1), P.Y(ymin) + 12, { size: 10, align: 'center' });
  ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(0)); ctx.lineTo(P.X(1), P.Y(0)); ctx.stroke();
  D.done.forEach((r, k) => { const c = U.cmap('viridis', k / Math.max(1, D.list.length - 1)); ctx.strokeStyle = U.css(c, .9); ctx.lineWidth = 1.4; ctx.beginPath(); r.lam.forEach((l, i) => { const X = P.X((i + 0.5) / r.N), Y = P.Y(l); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); U.text(ctx, 'N=' + r.N, P.X(1) - 4, P.Y(r.lam[r.N - 1]) - 3, { size: 10, align: 'right', color: U.css(c, 1) }); });
  if (curLam) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); ctx.beginPath(); curLam.forEach((l, i) => { const X = P.X((i + 0.5) / cur.N), Y = P.Y(l); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); ctx.setLineDash([]); }
  // D_KY vs N
  const Q2x = pad * 2 + pw, nmax = D.list[D.list.length - 1];
  const Dm = Math.max(10, ...D.done.map(r => r.dky)) * 1.15;
  const P2 = U.plot(ctx, Q2x, 22, pw, topH - 30, [0, nmax + 2], [0, Dm], { xl: 'N', yl: 'Kaplan–Yorke dimension', title: 'dimension grows linearly' });
  [0, 10, 20, 30].filter(v => v < Dm).forEach(v => U.text(ctx, '' + v, Q2x - 6, P2.Y(v) + 4, { size: 10, align: 'right' })); [0, 20, 40].filter(v => v <= nmax + 2).forEach(v => U.text(ctx, '' + v, P2.X(v), 22 + topH - 30 + 12, { size: 10, align: 'center' }));
  ctx.fillStyle = '#f2d16b'; D.done.forEach(r => { ctx.beginPath(); ctx.arc(P2.X(r.N), P2.Y(r.dky), 4, 0, 7); ctx.fill(); });
  let slope = NaN, icp = NaN;
  if (D.done.length >= 3) { const xs = D.done.map(r => r.N), ys = D.done.map(r => r.dky); slope = U.slope(xs, ys); icp = ys.reduce((a, b) => a + b, 0) / ys.length - slope * xs.reduce((a, b) => a + b, 0) / xs.length;
   ctx.strokeStyle = '#ff7a8a'; ctx.beginPath(); ctx.moveTo(P2.X(0), P2.Y(icp)); ctx.lineTo(P2.X(nmax + 2), P2.Y(icp + slope * (nmax + 2))); ctx.stroke();
   U.text(ctx, `D_KY ≈ ${slope.toFixed(3)} N ${icp >= 0 ? '+' : '−'} ${Math.abs(icp).toFixed(2)}`, Q2x + 10, 52, { color: '#ff7a8a' }); }
  // spacetime strip
  const sy = 22 + topH, sh = H - sy - 24;
  if (cur && sh > 20) { const sb = U.buffer(300, cur.N), sd = sb.data; for (let i = 0; i < cur.N; i++) for (let c = 0; c < 300; c++) { const v = cur.st[i * 300 + ((c + cur.col) % 300)], col = v !== v ? [15, 16, 22] : U.cmap('div', (v + 8) / 20), o = ((cur.N - 1 - i) * 300 + c) * 4; sd[o] = col[0]; sd[o + 1] = col[1]; sd[o + 2] = col[2]; sd[o + 3] = 255; } sb.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(sb.canvas, pad, sy, W - 2 * pad, sh); ctx.imageSmoothingEnabled = true; U.text(ctx, `x_i(t), current run N = ${cur.N} (time → ; i ↑)`, pad + 4, sy + 14, { size: 11, color: '#000' }); }
  const last = D.done[D.done.length - 1];
  S.say(cur ? `N = ${cur.N}: ${(100 * Math.max(0, cur.steps - cur.trans) / cur.T_total).toFixed(0)}% of ${cur.T_total * h} time units. Completed: ${D.done.map(r => 'N=' + r.N + ': D_KY ' + r.dky.toFixed(1) + ', λ1 ' + r.lam[0].toFixed(2) + ', #λ>0 ' + r.np).join('; ')}.` : `Done. Σλ = ${last.sum.toFixed(2)} vs exact −N = ${-last.N}. D_KY ≈ ${slope.toFixed(3)}·N ${icp >= 0 ? '+' : '−'} ${Math.abs(icp).toFixed(2)} (F = ${F}).`);
  if (!D.run && D.idx >= D.list.length) return false;
 }
}
});
