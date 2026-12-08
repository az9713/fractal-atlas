ATLAS.topic({
id: "10.10",
title: "Voronin universality: the zeta function contains everything",
hook: "Slide a small disc up the critical strip and the Riemann zeta function, restricted to it, will eventually imitate any non-vanishing analytic function you choose, to any precision, and it does so on a set of shifts of positive density. A fractal-like 'everything at every height' property, and Bagchi showed it is equivalent, in a self-referential form, to the Riemann hypothesis.",
status: "theorem",
statusNote: "Voronin's universality theorem (1975) and Bagchi's equivalence (1981) are proved; effective bounds on how high one must go are weak and largely open.",
dim: null,
tags: ["Riemann zeta", "universality", "Voronin", "Bagchi", "Riemann hypothesis", "probabilistic number theory"],
kin: ["1.10", "9.8", "1.8"],
sections: {
claim: `<p>Fractal sets contain small copies of themselves. The Riemann zeta function has an even stronger internal richness: on any compact set <span class="m">K</span> inside the strip <span class="m">1/2 &lt; Re s &lt; 1</span>, the vertical translates <span class="m">ζ(s + iτ)</span> approximate every admissible target function, and approximate <span class="m">ζ</span> itself in the self-similar form that Bagchi proved equivalent to RH. The plate includes it as the extreme point of the atlas's theme: a single analytic function whose translates are dense in a whole function space.</p>`,
math: `<p class="thm"><b>Theorem (Voronin 1975; Bagchi 1981; Reich).</b> Let <span class="m">K</span> be a compact subset of the strip <span class="m">{1/2 &lt; Re s &lt; 1}</span> with connected complement, and let <span class="m">f</span> be continuous and non-vanishing on <span class="m">K</span>, analytic in its interior. Then for every <span class="m">ε &gt; 0</span></p>
<div class="eq">liminf<sub>T→∞</sub> (1/T) meas{ τ ∈ [0,T] : max<sub>s∈K</sub> |ζ(s + iτ) − f(s)| &lt; ε } &gt; 0.</div>
<p><b>Why it is true (Bagchi's probabilistic proof).</b> Consider the random Euler product <span class="m">ζ(s,ω) = ∏<sub>p</sub> (1 − ω(p)p<sup>−s</sup>)<sup>−1</sup></span> with <span class="m">ω(p)</span> independent and uniform on the unit circle. (i) By Kronecker–Weyl, since the <span class="m">log p</span> are linearly independent over <span class="m">Q</span>, the vector <span class="m">(p<sup>−iτ</sup>)<sub>p</sub></span> equidistributes on the infinite torus as <span class="m">τ</span> ranges over <span class="m">[0,T]</span>; a mean-square estimate in the strip upgrades this to: the law of <span class="m">ζ(· + iτ)</span>, for <span class="m">τ</span> uniform in <span class="m">[0,T]</span>, converges weakly in <span class="m">H(D)</span> to the law of <span class="m">ζ(·,ω)</span>. (ii) The support of the limit law is exactly the set of non-vanishing analytic functions together with 0 (a Hilbert-space rearrangement argument using <span class="m">∑ p<sup>−2σ</sup> &lt; ∞</span> but <span class="m">∑ p<sup>−σ</sup> = ∞</span> for <span class="m">σ ∈ (1/2, 1)</span>). Weak convergence plus the portmanteau theorem on an open neighbourhood of <span class="m">f</span> gives the positive lower density.</p>
<p class="thm"><b>Theorem (Bagchi 1981).</b> RH holds if and only if <span class="m">ζ</span> is <i>strongly recurrent</i>: for every compact <span class="m">K</span> as above and every <span class="m">ε &gt; 0</span>, the set of <span class="m">τ</span> with <span class="m">max<sub>K</sub>|ζ(s+iτ) − ζ(s)| &lt; ε</span> has positive lower density.</p>
<p>Necessity of non-vanishing: if <span class="m">f</span> had a zero in <span class="m">K</span>, approximation for a positive density of shifts would, by Hurwitz's theorem, produce too many zeros of <span class="m">ζ</span> to the right of the critical line, contradicting zero-density estimates (Bohr–Landau). So "<span class="m">ζ</span> imitates <span class="m">ζ</span>" is possible only if <span class="m">ζ</span> has no zeros there.</p>`,
sim: `<p>The program evaluates <span class="m">ζ(s)</span> by the Euler–Maclaurin formula with <span class="m">N = ⌈|t|/(2π)⌉ + 25</span> terms and three Bernoulli corrections (absolute error far below the drawing resolution for <span class="m">t</span> up to a few thousand). The compact set <span class="m">K</span> is the circle <span class="m">|s − 3/4| = r</span>. Each frame advances the shift <span class="m">τ</span> and draws the closed curve <span class="m">ζ(K + iτ)</span> in the complex plane, next to the target curve <span class="m">f(K)</span> for the chosen target. The caption reports the current sup-error on <span class="m">K</span> and the best shift found so far; the lower panel traces <span class="m">log|ζ(3/4 + iτ)|</span>.</p>
<p>The target "<span class="m">ζ itself</span>" (with <span class="m">τ</span> starting at 1) is Bagchi's strong recurrence. Because the theorem's densities are tiny for small <span class="m">ε</span>, you will see the error dip toward but not below about 0.1 to 0.3 in a few minutes of search; that is a genuine feature: the known effective bounds (Garunkštis, Laurinčikas and coauthors) for the first good <span class="m">τ</span> are astronomically large for small <span class="m">ε</span>.</p>`,
caveats: `<p>Fully proved, but non-effective in its classical form: it guarantees a positive density of good shifts without saying where the first one is. Numerical searches like this one therefore illustrate the mechanism (wandering through function space) rather than certify a good approximation for a given <span class="m">ε</span>.</p>`,
frontier: `<p>Effective universality (explicit <span class="m">τ</span> bounds) is an active area; so is joint universality for families of <span class="m">L</span>-functions (Dirichlet, Hurwitz zeta with transcendental parameter), discrete universality <span class="m">τ = nh</span>, and universality of derivatives. The probabilistic model <span class="m">ζ(s,ω)</span> is the same random-multiplicative-function model that now drives results on large values and moments (Harper's work on random multiplicative functions), tying this plate to multiplicative chaos (plate 3.4).</p>`,
build: `<p>Build a search engine for good shifts: precompute <span class="m">p<sup>−iτ</sup></span> phases for the first few hundred primes, use the Kronecker approximation to propose candidate <span class="m">τ</span> that align the phases with those of the target's Euler-product representation, and refine with Newton steps on the true <span class="m">ζ</span>. You will measure, empirically, how the first good <span class="m">τ</span> grows as <span class="m">ε → 0</span> and can compare it with the published effective bounds.</p>`
},
sources: [
 { t: "S. M. Voronin, Theorem on the 'universality' of the Riemann zeta-function, Izv. Akad. Nauk SSSR Ser. Mat. 39 (1975) 475–486; Math. USSR Izv. 9 (1975) 443–453.", u: "https://doi.org/10.1070/IM1975v009n03ABEH001485" },
 { t: "B. Bagchi, The statistical behaviour and universality properties of the Riemann zeta-function and other allied Dirichlet series, PhD thesis, Indian Statistical Institute, Calcutta (1981)." },
 { t: "B. Bagchi, Recurrence in topological dynamics and the Riemann hypothesis, Acta Math. Hungar. 50 (1987) 227–240." },
 { t: "A. Laurinčikas, Limit Theorems for the Riemann Zeta-Function, Kluwer (1996)." },
 { t: "K. Matsumoto, A survey on the theory of universality for zeta and L-functions, in Number Theory: Plowing and Starring through High Wave Forms, World Scientific (2015) 95–144.", u: "https://arxiv.org/abs/1407.4216" },
 { t: "J. Steuding, Value-Distribution of L-Functions, Lecture Notes in Math. 1877, Springer (2007)." }
],
controls: [
 { k: "target", label: "Target f", options: ["zeta itself (Bagchi)", "f(s) = 1 + (s - 3/4)", "f(s) = exp(2(s - 3/4))"], v: "f(s) = 1 + (s - 3/4)" },
 { k: "r", label: "Radius of K", min: 0.04, max: 0.2, step: 0.01, v: 0.1 }
],
sim: {
 init(S) {
  // complex helpers
  const cpow = (n, sr, si) => { const l = Math.log(n), m = Math.exp(-sr * l), a = -si * l; return [m * Math.cos(a), m * Math.sin(a)]; }; // n^{-s}
  const zeta = (sr, si) => {
   const N = Math.ceil(Math.abs(si) / (2 * Math.PI)) + 25; let re = 0, im = 0;
   for (let n = 1; n < N; n++) { const p = cpow(n, sr, si); re += p[0]; im += p[1]; }
   const pN = cpow(N, sr, si); // N^{-s}
   // N^{1-s}/(s-1) = N * N^{-s} / (s-1)
   const ar = N * pN[0], ai = N * pN[1], dr = sr - 1, di = si, dd = dr * dr + di * di;
   re += (ar * dr + ai * di) / dd; im += (ai * dr - ar * di) / dd;
   re += 0.5 * pN[0]; im += 0.5 * pN[1];
   // Bernoulli terms: B2k/(2k)! * s(s+1)...(s+2k-2) N^{-s-2k+1}
   const B = [1 / 6, -1 / 30, 1 / 42]; let fr = 1, fi = 0, fact = 1, k2 = 0;
   for (let k = 1; k <= 3; k++) {
    // multiply rising factorial by (s + 2k-3) and (s+2k-2) appropriately: build s(s+1)...(s+2k-2)
    const m1 = k === 1 ? [[sr, si]] : [[sr + 2 * k - 3, si], [sr + 2 * k - 2, si]];
    for (const [a, b] of m1) { const t = fr * a - fi * b; fi = fr * b + fi * a; fr = t; }
    fact *= (2 * k - 1) * (2 * k); k2 = 2 * k - 1;
    const q = cpow(N, sr + k2, si); const c = B[k - 1] / fact;
    re += c * (fr * q[0] - fi * q[1]); im += c * (fr * q[1] + fi * q[0]);
   }
   return [re, im];
  };
  S.data.zeta = zeta;
  S.data.tau = S.p.target.startsWith('zeta') ? 1 : 14;
  S.data.best = Infinity; S.data.bestTau = 0; S.data.trace = [];
  const M = 72, r = S.p.r, K = []; for (let i = 0; i < M; i++) { const a = 2 * Math.PI * i / M; K.push([0.75 + r * Math.cos(a), r * Math.sin(a)]); }
  S.data.K = K;
  // target values on K
  const tgt = K.map(([a, b]) => {
   if (S.p.target.startsWith('zeta')) return zeta(a, b + 0); // the unshifted zeta near the real axis
   if (S.p.target.startsWith('f(s) = 1')) return [1 + a - 0.75, b];
   const e = Math.exp(2 * (a - 0.75)); return [e * Math.cos(2 * b), e * Math.sin(2 * b)];
  });
  S.data.tgt = tgt;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, K = d.K;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  // advance tau by several small steps per frame, track best
  let cur = null, err = 0;
  for (let rep = 0; rep < 3; rep++) {
   d.tau += 0.05;
   cur = K.map(([a, b]) => d.zeta(a, b + d.tau));
   err = 0; for (let i = 0; i < K.length; i++) err = Math.max(err, Math.hypot(cur[i][0] - d.tgt[i][0], cur[i][1] - d.tgt[i][1]));
   if (err < d.best) { d.best = err; d.bestTau = d.tau; d.bestCurve = cur; }
   const z = d.zeta(0.75, d.tau); d.trace.push(Math.log(Math.hypot(z[0], z[1]))); if (d.trace.length > 900) d.trace.shift();
  }
  // panel: complex plane
  const ph = H * 0.68, cx = W * 0.5, cy = ph * 0.52, sc = Math.min(W, ph) * 0.16;
  ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.moveTo(cx, 0); ctx.lineTo(cx, ph); ctx.stroke();
  const P = z => [cx + z[0] * sc, cy - z[1] * sc];
  const curve = (arr, col, lw) => { ctx.beginPath(); arr.forEach((z, i) => { const [x, y] = P(z); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.lineWidth = 1; };
  if (d.bestCurve) curve(d.bestCurve, 'rgba(120,200,255,.45)', 1.5);
  curve(d.tgt, '#f2d16b', 2.5); curve(cur, '#ff6a4d', 1.8);
  ctx.fillStyle = '#fff'; const o = P([0, 0]); ctx.beginPath(); ctx.arc(o[0], o[1], 3, 0, 7); ctx.fill();
  U.text(ctx, 'gold: target f(K)    red: ζ(K + iτ)    blue: best so far    white dot: 0', 14, 22, { color: 'rgba(255,255,255,.85)' });
  U.text(ctx, `K = circle |s − 3/4| = ${S.p.r}`, 14, 42, { color: 'rgba(255,255,255,.6)' });
  // lower panel: log|zeta(3/4+i tau)|
  const y0 = ph + 18, h2 = H - y0 - 14; const pl = U.plot(ctx, 40, y0, W - 60, h2, [0, 900], [-3, 3], { yl: 'log|ζ|' });
  ctx.beginPath(); d.trace.forEach((v, i) => { const x = pl.X(i), y = pl.Y(U.clamp(v, -3, 3)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.strokeStyle = '#8fd3ff'; ctx.stroke();
  U.text(ctx, 'log|ζ(3/4 + iτ)| over the last 45 units of τ', 48, y0 + 14, { color: 'rgba(255,255,255,.7)', size: 12 });
  S.say(`τ = ${d.tau.toFixed(2)}: sup error on K = ${err.toFixed(3)}; best so far ${d.best.toFixed(3)} at τ = ${d.bestTau.toFixed(2)}.`);
  if (d.tau > 6000) return false;
 }
}
});
