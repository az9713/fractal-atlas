ATLAS.topic({
id: "1.6",
title: "Minkowski's question-mark function",
hook: "A strictly increasing homeomorphism of [0,1] that sends the Stern–Brocot tree to the dyadic rationals and quadratic irrationals to rationals, yet has derivative 0 almost everywhere. Its derivative is infinite on a set of positive Hausdorff dimension.",
status: "theorem",
statusNote: "Singularity (derivative 0 Lebesgue-a.e., Denjoy 1938, Salem 1943), the dimension of the associated measure and the Dushistova–Moshchevitin criteria for ?′(x) = ∞ or 0 are theorems; the numerical value of the dimension is computed, not given in closed form.",
dim: { value: 0.875, approx: true, text: "Hausdorff dimension of the Minkowski measure d?(x) ≈ 0.875 (entropy 2 ln 2 divided by the Lyapunov exponent of the Gauss map under that measure); the measure is supported on a set of full d?-measure and Lebesgue measure 0" },
tags: ["singular function", "continued fractions", "Stern–Brocot", "Farey", "Minkowski measure"],
kin: ["1.7", "2.6", "1.3"],
sections: {
claim: `<p>For <span class="m">x = [0; a<sub>1</sub>, a<sub>2</sub>, …]</span> define</p>
<div class="eq">?(x) = 2 ∑<sub>k≥1</sub> (−1)<sup>k+1</sup> 2<sup>−(a<sub>1</sub>+…+a<sub>k</sub>)</sup>.</div>
<p>Minkowski (1904) introduced ? as a map sending the Farey/Stern–Brocot ordering of the rationals onto the dyadic rationals: <span class="m">?(p/q)</span> is obtained by following the Stern–Brocot path of <span class="m">p/q</span> and writing 0/1 for left/right turns. Equivalently, the Stern–Brocot mediant of two Farey neighbours goes to the midpoint of their ?-images. It is a strictly increasing homeomorphism of <span class="m">[0,1]</span> with <span class="m">?(1−x) = 1 − ?(x)</span> and <span class="m">?(x/(1+x)) = ?(x)/2</span>. The images of quadratic irrationals are non-dyadic rationals (Salem 1943), so the map exchanges the two classical ways of listing "simple" numbers.</p>
<p>Claim: ? is <b>singular</b> (derivative <span class="m">0</span> Lebesgue-almost everywhere) but strictly increasing. The measure <span class="m">d?</span> is supported on a set of Hausdorff dimension ≈ 0.875, and the set where <span class="m">?′ = +∞</span> has positive dimension.</p>`,
math: `<h3>Measure and digit statistics</h3>
<p>The binary expansion of <span class="m">y = ?(x)</span> is the sequence of runs of length <span class="m">a<sub>1</sub>, a<sub>2</sub>, …</span> (alternating 0s and 1s, up to a shift of the first). Thus if <span class="m">y</span> is uniform on <span class="m">[0,1]</span>, i.e. <span class="m">x ∼ d?</span>, the partial quotients are i.i.d. with <span class="m">P(a = k) = 2<sup>−k</sup></span>: geometric with mean 2. Under Lebesgue measure the partial quotients have the Gauss–Kuzmin law with infinite mean, with <span class="m">(a<sub>1</sub>+…+a<sub>n</sub>)/n → ∞</span> in measure (Khinchin, Lévy). The two laws are mutually singular.</p>
<p class="thm"><b>Theorem (Denjoy 1938; Salem 1943).</b> <span class="m">?′(x) = 0</span> for Lebesgue-almost every <span class="m">x</span> (and where <span class="m">?′(x)</span> exists it is 0 or +∞, as quoted in Dushistova–Moshchevitin from Paradis–Viader–Bibiloni 2001).</p>
<p><i>Idea.</i> Let <span class="m">I<sub>n</sub>(x)</span> be the continued-fraction cylinder of depth <span class="m">n</span>; its length is <span class="m">≍ q<sub>n</sub><sup>−2</sup></span> and its <span class="m">d?</span>-mass is <span class="m">2<sup>−(a<sub>1</sub>+…+a<sub>n</sub>)</sup></span>. So the difference quotient over <span class="m">I<sub>n</sub></span> is of order <span class="m">q<sub>n</sub><sup>2</sup>·2<sup>−S<sub>n</sub></sup></span> with <span class="m">S<sub>n</sub> = a<sub>1</sub>+…+a<sub>n</sub></span>. For Lebesgue-typical <span class="m">x</span>, <span class="m">q<sub>n</sub><sup>2</sup> ≈ e<sup>nπ²/(6 ln 2)</sup></span> (Lévy), but <span class="m">S<sub>n</sub> ≈ n log<sub>2</sub> n</span> in probability (Khinchin–Lévy), so <span class="m">2<sup>−S<sub>n</sub></sup></span> wins and the quotient tends to 0.</p>
<p class="thm"><b>Theorem (Dushistova–Moshchevitin).</b> Let <span class="m">S<sub>t</sub> = a<sub>1</sub>+…+a<sub>t</sub></span>. If <span class="m">limsup S<sub>t</sub>/t &lt; κ<sub>1</sub> = 2 log λ<sub>1</sub>/log 2 ≈ 1.388</span> (<span class="m">λ<sub>1</sub> = (1+√5)/2</span>), then <span class="m">?′(x) = +∞</span>. If <span class="m">liminf S<sub>t</sub>/t &gt; κ<sub>2</sub> ≈ 4.401</span> (explicit expression in <span class="m">log((j+√(j²+4))/2)</span>), then <span class="m">?′(x) = 0</span>. The paper states both constants are best possible; if all partial quotients are ≤ 4 then <span class="m">?′(x) = ∞</span> (false for ≤ 5).</p>
<h3>Dimension of the Minkowski measure</h3>
<p>The measure <span class="m">μ = d?</span> is a Bernoulli (i.i.d.-digit) measure for the continued-fraction coding. Its entropy per digit is <span class="m">h = ∑ k2<sup>−k</sup>·ln 2 = 2 ln 2</span> and its Lyapunov exponent is <span class="m">λ = lim 2 ln q<sub>n</sub> / n</span> (a.s., by the ergodic theorem for random matrix products). The dimension of such a measure is <span class="m">h/λ</span> (Kinney 1960 computed this numerically, finding ≈ 0.875; the value is not known in closed form). The sim estimates <span class="m">λ</span> by Monte Carlo and prints <span class="m">h/λ</span>. Since <span class="m">dim μ &lt; 1</span>, <span class="m">μ</span> is singular, which is a second proof of Denjoy–Salem's theorem.</p>
<h3>Local exponents</h3>
<p>For <span class="m">x</span> whose digits satisfy <span class="m">a<sub>i</sub> ≡ a</span> (a quadratic irrational of period 1) the local exponent of <span class="m">μ</span> is <span class="m">α(x) = a ln 2 / (2 ln θ<sub>a</sub>)</span> with <span class="m">θ<sub>a</sub> = (a+√(a²+4))/2</span>; <span class="m">α = 0.720</span> for the golden mean <span class="m">a=1</span>, <span class="m">0.786</span> for <span class="m">√2−1</span> (<span class="m">a=2</span>). The two-sided difference quotient at scale <span class="m">h</span> then behaves like <span class="m">h<sup>α−1</sup></span> (along the cylinder scales), so <span class="m">?′ = ∞</span> there: the 'infinite derivative' points are exactly those with local exponent <span class="m">α &lt; 1</span>.</p>`,
sim: `<p>?(x) is computed exactly by the Stern–Brocot descent (60 mediant steps, resolution <span class="m">2<sup>−60</sup></span>, accumulated in doubles, no CF series). Three views. <b>Graph</b>: ? on <span class="m">[0,1]</span> with Stern–Brocot levels marked: the images of the Farey points of level <span class="m">n</span> are the dyadic points <span class="m">k/2<sup>n</sup></span>. <b>Derivative</b>: for a chosen <span class="m">x</span> the difference quotient <span class="m">(?(x+h) − ?(x))/h</span> at <span class="m">h = 2<sup>−j</sup></span>, <span class="m">j = 2…28</span>, plotted as <span class="m">log<sub>2</sub></span> of the quotient against <span class="m">j</span> with a least-squares slope (theory: <span class="m">1 − α</span> for the two quadratic points, a positive slope meaning the quotient grows as <span class="m">h → 0</span>). <b>Zoom</b>: the graph of ? on <span class="m">[x−h, x+h]</span> normalised to the unit square, for decreasing <span class="m">h</span>.</p>
<p>The four <span class="m">x</span> choices: golden mean, <span class="m">√2−1</span>, a Lebesgue-random <span class="m">x</span> (quotients Gauss–Kuzmin, expected downward slope in the quotient), and a Minkowski-typical <span class="m">x</span> obtained by pulling back a uniformly random binary string through the Stern–Brocot descent (expected slope <span class="m">≈ 1 − 0.875 = 0.125</span>, with large fluctuations). Individual random points fluctuate strongly, so re-run with Restart. The caption also gives the Monte Carlo estimate of <span class="m">dim d?</span> from <span class="m">3·10<sup>5</sup></span> geometric digits.</p>`,
caveats: `<p>The theorems above are rigorous; the dimension 0.875 is numerical (Kinney 1960 and later refinements), I make no claim to its closed form. The difference-quotient slopes are measured over only 26 dyadic scales; for random points they are noisy and are a heuristic illustration of almost-sure statements, not a verification. Two-sided quotients at <span class="m">x</span> use the symmetric scale <span class="m">h</span>, whereas the derivative uses arbitrary pairs; the Dushistova–Moshchevitin theorems cover the genuine derivative.</p>`,
frontier: `<p>Fourier–Stieltjes coefficients of <span class="m">d?</span> tend to 0 (Salem 1943, quantified by Jordan–Sahlsten 2016 via the Gauss map; for Gibbs measures of the Gauss map polynomial decay holds, and I have not checked what is known for d? itself). The Hausdorff dimension of <span class="m">{x: ?′(x) = ∞}</span> is bounded below by that of the set with partial quotients ≤ 4 (≈ 0.789, Jenkinson); the exact value is open. Others: the Minkowski function in other numeration systems, moments and the 'dyadic period function' (Alkauskas), and the relation to the Eisenstein-series/Lewis–Zagier period theory.</p>`,
build: `<p>Reimplement ? and its inverse with exact rational arithmetic and test the two quasi-statements of the Dushistova–Moshchevitin theorem by building <span class="m">x</span> with prescribed digit statistics (mean digit 1.3 versus 4.5) and measuring <span class="m">log<sub>2</sub>(?(x+h) − ?(x))/h</span> over 60 scales. Then estimate the Hausdorff dimension of the infinite-derivative set by a box-counting in the digit simplex.</p>`
},
sources: [
 { t: "H. Minkowski, Zur Geometrie der Zahlen, Verhandlungen des III. Internationalen Mathematiker-Kongresses, Heidelberg 1904 (Teubner 1905) 164–173." },
 { t: "R. Salem, On some singular monotonic functions which are strictly increasing, Trans. Amer. Math. Soc. 53 (1943) 427–439.", u: "https://doi.org/10.1090/S0002-9947-1943-0007929-6" },
 { t: "A. A. Dushistova, N. G. Moshchevitin, On the derivative of the Minkowski question mark function ?(x), arXiv:0706.2219.", u: "https://arxiv.org/abs/0706.2219" },
 { t: "J. Paradis, P. Viader, L. Bibiloni, The derivative of Minkowski's ?(x) function, J. Math. Anal. Appl. 253 (2001) 107–125." },
 { t: "J. R. Kinney, Note on a singular function of Minkowski, Proc. Amer. Math. Soc. 11 (1960) 788–794.", u: "https://doi.org/10.1090/S0002-9939-1960-0120327-4" },
 { t: "T. Jordan, T. Sahlsten, Fourier transforms of Gibbs measures for the Gauss map, Math. Ann. 364 (2016) 983–1023.", u: "https://arxiv.org/abs/1312.3619" },
 { t: "G. Alkauskas, The Minkowski question mark function: explicit series for the dyadic period function and moments, Math. Comp. 79 (2010) 383–418." }
],
controls: [
 { k: "x", label: "Point x", options: ["golden mean", "sqrt2 - 1", "Lebesgue-random", "Minkowski-typical"], v: "golden mean" },
 { k: "mode", label: "View", options: ["Derivative", "Graph", "Zoom"], v: "Derivative" }
],
sim: {
 init(S) {
  const Qf = (x) => { let a = 0, b = 1, c = 1, d = 1, y = 0, w = 0.5; for (let i = 0; i < 60; i++) { const p = a + c, q = b + d; if (x * q < p) { c = p; d = q; } else { a = p; b = q; y += w; } w *= 0.5; } return y + w; };
  S.data.Q = Qf;
  let x;
  const xs = S.p.x;
  if (xs === 'golden mean') x = (Math.sqrt(5) - 1) / 2;
  else if (xs === 'sqrt2 - 1') x = Math.SQRT2 - 1;
  else if (xs === 'Lebesgue-random') x = 0.05 + 0.9 * S.rand();
  else { let a = 0, b = 1, c = 1, d = 1; for (let i = 0; i < 44; i++) { const p = a + c, q = b + d; if (S.rand() < 0.5) { c = p; d = q; } else { a = p; b = q; } } x = (a + c) / (b + d); }
  S.data.x = x;
  const js = [], ls = [];
  for (let j = 2; j <= 28; j++) { const h = Math.pow(2, -j); const q = (Qf(Math.min(1, x + h)) - Qf(x)) / h; if (q > 0) { js.push(j); ls.push(Math.log2(q)); } }
  S.data.js = js; S.data.ls = ls; S.data.slope = S.U.slope(js, ls);
  // Monte Carlo lyapunov and dimension of Minkowski measure
  const r = S.U.rng(12345); let p0 = 0, p1 = 1, lg = 0; const NN = 300000;
  for (let n = 0; n < NN; n++) { let k = 1; while (r() < 0.5) k++; const t = p1; p1 = k * p1 + p0; p0 = t; if (p1 > 1e100) { lg += Math.log(p1); p0 /= p1; p1 = 1; } }
  lg += Math.log(p1);
  const lam = 2 * lg / NN; S.data.lam = lam; S.data.dimMu = 2 * Math.LN2 / lam;
  const th = a => (a + Math.sqrt(a * a + 4)) / 2;
  S.data.theory = xs === 'golden mean' ? 1 - Math.LN2 / (2 * Math.log(th(1))) : xs === 'sqrt2 - 1' ? 1 - Math.LN2 / Math.log(th(2)) : null;
 },
 frame(S) {
  const { ctx, W, H, U } = S, D = S.data, Qf = D.Q, mode = S.p.mode;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const pad = 40, gx = pad + 6, gy = 16, gh = H - 70;
  if (mode === 'Graph') {
   const gw = Math.min(gh, W - 2 * pad), x0 = (W - gw) / 2;
   const P = U.plot(ctx, x0, gy, gw, gh, [0, 1], [0, 1], { xl: 'x', yl: '?(x)' });
   const lev = Math.min(7, 1 + Math.floor(S.t * 1.2));
   // Stern-Brocot points of level <= lev
   const pts = []; const rec = (a, b, c, d, y0, y1, l) => { if (l > lev) return; const p = a + c, q = b + d, ym = (y0 + y1) / 2; pts.push([p / q, ym, l, p, q]); rec(a, b, p, q, y0, ym, l + 1); rec(p, q, c, d, ym, y1, l + 1); };
   rec(0, 1, 1, 1, 0, 1, 1);
   ctx.beginPath(); for (let i = 0; i <= 600; i++) { const x = i / 600, X = P.X(x), Y = P.Y(Qf(x)); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.strokeStyle = '#f2d16b'; ctx.lineWidth = 1.5; ctx.stroke();
   pts.forEach(t => { ctx.fillStyle = U.css(U.cmap('ice', 0.4 + t[2] / 12)); ctx.beginPath(); ctx.arc(P.X(t[0]), P.Y(t[1]), Math.max(2, 5 - t[2] * 0.5), 0, 7); ctx.fill(); if (t[2] <= 3) U.text(ctx, `${t[3]}/${t[4]}`, P.X(t[0]) + 5, P.Y(t[1]) + 14, { size: 11, color: 'rgba(255,255,255,.8)' }); });
   S.say(`Stern–Brocot levels 1..${lev} (${pts.length} Farey points) land exactly on the dyadic ordinates k/2^${lev}. Staircase flats everywhere, strictly increasing: ?'=0 a.e.`);
  } else if (mode === 'Derivative') {
   const gw = W - 2 * pad - 10, gh2 = gh * 0.85;
   const n = Math.min(D.js.length, 3 + Math.floor(S.t * 6));
   const ymin = Math.min(...D.ls) - 1, ymax = Math.max(...D.ls) + 1;
   const P = U.plot(ctx, gx, gy, gw, gh2, [2, 28], [ymin, ymax], { xl: 'j  (h = 2^-j)', yl: 'log2 of (?(x+h) - ?(x))/h' });
   ctx.strokeStyle = '#f2d16b'; ctx.lineWidth = 1.2; ctx.beginPath(); for (let i = 0; i < n; i++) { const X = P.X(D.js[i]), Y = P.Y(D.ls[i]); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke();
   ctx.fillStyle = '#8fd3ff'; for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.arc(P.X(D.js[i]), P.Y(D.ls[i]), 3, 0, 7); ctx.fill(); }
   if (n >= D.js.length) { const sl = D.slope; const my = D.ls.reduce((a, b) => a + b, 0) / D.ls.length, mx = D.js.reduce((a, b) => a + b, 0) / D.js.length;
    ctx.strokeStyle = 'rgba(255,122,138,.8)'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(P.X(2), P.Y(my + sl * (2 - mx))); ctx.lineTo(P.X(28), P.Y(my + sl * (28 - mx))); ctx.stroke(); ctx.setLineDash([]); }
   U.text(ctx, `x = ${D.x.toFixed(10)}   fitted slope ${D.slope.toFixed(3)}${D.theory !== null ? '   theory 1−α = ' + D.theory.toFixed(3) : ''}`, gx + 8, gy + 18, { color: '#fff' });
   S.say(`${S.p.x}: log2 of the difference quotient vs j. Positive slope: quotient grows as h→0 (?'=∞); negative: ?'=0. Monte Carlo dim of the Minkowski measure = 2 ln2/λ = ${D.dimMu.toFixed(4)} (λ = ${D.lam.toFixed(4)}).`);
  } else {
   const gw = Math.min(gh, W - 2 * pad), x0 = (W - gw) / 2;
   const s = 1 + (S.t * 0.7) % 14, h = Math.pow(2, -s), xa = D.x - h, xb = D.x + h;
   const ya = Qf(Math.max(0, xa)), yb = Qf(Math.min(1, xb)), sp = yb - ya || 1e-300;
   const P = U.plot(ctx, x0, gy, gw, gh, [0, 1], [0, 1], { xl: 'x in [x0−h, x0+h]', yl: 'normalised ?' });
   ctx.beginPath(); for (let i = 0; i <= 500; i++) { const u = i / 500, y = (Qf(xa + 2 * h * u) - ya) / sp; i ? ctx.lineTo(P.X(u), P.Y(y)) : ctx.moveTo(P.X(u), P.Y(y)); } ctx.strokeStyle = '#f2d16b'; ctx.lineWidth = 1.5; ctx.stroke();
   ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(0)); ctx.lineTo(P.X(1), P.Y(1)); ctx.stroke();
   S.say(`Window half-width h = 2^-${s.toFixed(2)} about x0 = ${D.x.toFixed(6)}; mass of the window under d? = ${sp.toExponential(2)}, ratio to window length = ${(sp / (2 * h)).toExponential(2)}.`);
  }
  U.text(ctx, '?(x) = 2 Σ (−1)^(k+1) 2^−(a1+…+ak)', 12, H - 10, { color: 'rgba(255,255,255,.7)' });
 }
}
});
