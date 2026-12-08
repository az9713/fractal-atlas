ATLAS.topic({
id: "1.7",
title: "Bernoulli convolutions",
hook: "Flip a fair coin for each n and add ±λ<sup>n</sup>. For which λ ∈ (1/2, 1) does the random sum have a density? A question from the 1930s that is answered for almost every λ, for all transcendental λ and, outside an exceptional set of dimension zero, at the level of dimension, but still not for every λ.",
status: "mixed",
statusNote: "Singular for reciprocals of Pisot numbers (Erdős 1939); absolutely continuous for almost every λ (Solomyak 1995); dimension 1 off a Hausdorff-dimension-zero set (Hochman 2014) and for all transcendental λ (Varjú 2019); absolute continuity for every λ ∈ (1/2,1) outside Pisot reciprocals is open.",
dim: { value: 1, lo: 0.757, hi: 1, text: "dim ν<sub>λ</sub> = min(1, log 2/log(1/λ)) for all λ outside an exceptional set of Hausdorff dimension 0 (Hochman, Varjú); for 1/2 &lt; λ &lt; 1 generic dimension 1, but for Pisot reciprocals it is &lt; 1, e.g. ≈ 0.9957 at λ = 1/φ (Alexander–Zagier)" },
tags: ["Bernoulli convolution", "Pisot numbers", "self-similar measure", "entropy", "absolute continuity"],
kin: ["1.1", "1.8", "8.3"],
sections: {
claim: `<p>Let <span class="m">ε<sub>0</sub>, ε<sub>1</sub>, … = ±1</span> be fair i.i.d. signs and <span class="m">λ ∈ (0,1)</span>. The <b>Bernoulli convolution</b> <span class="m">ν<sub>λ</sub></span> is the law of <span class="m">X = ∑<sub>n≥0</sub> ε<sub>n</sub>λ<sup>n</sup></span>, equivalently the infinite convolution of the measures <span class="m">½(δ<sub>−λ<sup>n</sup></sub>+δ<sub>λ<sup>n</sup></sub>)</span>. It is also the self-similar measure of the overlapping IFS <span class="m">{λx−1, λx+1}</span> with weights ½,½.</p>
<p>For <span class="m">λ &lt; 1/2</span> the supports of the two branches are disjoint and <span class="m">ν<sub>λ</sub></span> lives on a Cantor set of dimension <span class="m">log 2/log(1/λ) &lt; 1</span>. For <span class="m">λ ∈ [1/2, 1)</span> the two copies overlap, and the problem is to decide the fate of the measure: pure singular, absolutely continuous, or something in between. At <span class="m">λ = 1/2</span> it is Lebesgue measure on <span class="m">[−2, 2]</span> (up to normalisation): binary expansion.</p>`,
math: `<h3>The Fourier transform and the Erdős argument</h3>
<p>Independence gives <span class="m">ν̂<sub>λ</sub>(ξ) = ∏<sub>n≥0</sub> cos(λ<sup>n</sup>ξ)</span>. If <span class="m">λ = 1/θ</span> with <span class="m">θ ∈ (1,2)</span> a <b>Pisot number</b> (an algebraic integer whose other conjugates lie inside the unit disc) then</p>
<p class="thm"><b>Theorem (Erdős 1939).</b> For Pisot <span class="m">θ ∈ (1,2)</span>, <span class="m">ν̂<sub>1/θ</sub>(ξ)</span> does not tend to 0 as <span class="m">ξ → ∞</span> (along <span class="m">ξ = π θ<sup>k</sup></span> the distances of <span class="m">θ<sup>m</sup>·θ<sup>k</sup></span> to the nearest integer are summable, by the Pisot property, so the product of cosines stays bounded away from 0). Hence by Riemann–Lebesgue <span class="m">ν<sub>1/θ</sub></span> is not absolutely continuous, and by the law of pure types it is purely singular (Erdős 1939). Salem (1944) proved the converse: ν̂<sub>λ</sub>(ξ) → 0 iff <span class="m">1/λ</span> is not Pisot.</p>
<p class="thm"><b>Theorem (Solomyak 1995; Peres–Solomyak 1996).</b> For Lebesgue-a.e. <span class="m">λ ∈ (1/2, 1)</span>, <span class="m">ν<sub>λ</sub></span> is absolutely continuous with a density in <span class="m">L²</span>. The proof is a transversality argument for power series with coefficients in <span class="m">{−1,0,1}</span>: such a series cannot have a zero and a small derivative at the same <span class="m">λ</span>, which controls the <span class="m">L²</span> energy of <span class="m">ν<sub>λ</sub></span> after integrating over <span class="m">λ</span>; I have not reproduced the details. Shmerkin (2014) showed that the exceptional set of λ has Hausdorff dimension 0.</p>
<h3>Entropy, dimension and the modern results</h3>
<p>Let <span class="m">ν<sub>λ</sub><sup>(n)</sup></span> be the law of <span class="m">∑<sub>k&lt;n</sub> ε<sub>k</sub>λ<sup>k</sup></span> and <span class="m">h<sub>λ</sub> = lim (1/n)H(ν<sub>λ</sub><sup>(n)</sup>) ≤ log 2</span> its entropy rate. Then <span class="m">ν<sub>λ</sub></span> is exact dimensional and <span class="m">dim ν<sub>λ</sub> = h<sub>λ</sub>/log(1/λ)</span> (Feng–Hu 2009), which is <span class="m">min(1, log 2/log(1/λ))</span> unless coincidences among the <span class="m">2<sup>n</sup></span> sums lower the entropy. Exact coincidences occur for Pisot reciprocals (Garsia 1962), where <span class="m">dim ν<sub>λ</sub> &lt; 1</span>; for the golden mean Alexander and Zagier computed <span class="m">dim ≈ 0.9957</span>.</p>
<p class="thm"><b>Theorem (Hochman 2014).</b> If <span class="m">dim ν<sub>λ</sub> &lt; min(1, log 2/log(1/λ))</span>, then the minimal distance <span class="m">Δ<sub>n</sub></span> between distinct points of <span class="m">{∑<sub>k&lt;n</sub> ±λ<sup>k</sup>}</span> decays super-exponentially along a subsequence of <span class="m">n</span> (an inverse theorem for entropy: a measure with entropy deficit at all scales must look nearly like a convolution with itself, forcing near-coincidences). For algebraic <span class="m">λ</span> such near-coincidences must be exact, so the exceptional set lies in the set of <span class="m">λ</span> with super-exponential separation, which has Hausdorff dimension 0; in particular <span class="m">dim ν<sub>λ</sub> = 1</span> for every <span class="m">λ</span> outside a set of Hausdorff dimension 0.</p>
<p class="thm"><b>Theorem (Varjú 2019).</b> <span class="m">dim ν<sub>λ</sub> = 1</span> for every transcendental <span class="m">λ ∈ (1/2, 1)</span>. For algebraic <span class="m">λ</span>, Breuillard–Varjú (2020) bound the entropy below in terms of the Mahler measure of <span class="m">λ</span>, which gives dimension 1 for algebraic <span class="m">λ</span> of large Mahler measure and reduces the remaining algebraic cases to a Lehmer-type problem. Varjú (JAMS 2019) proved absolute continuity for algebraic <span class="m">λ</span> sufficiently close to 1, depending on the Mahler measure.</p>
<p class="conj"><b>Open.</b> Is <span class="m">ν<sub>λ</sub></span> absolutely continuous for every <span class="m">λ ∈ (1/2,1)</span> that is not the reciprocal of a Pisot number? Known absolutely continuous examples include Garsia's: <span class="m">λ = 2<sup>−1/k</sup></span> (<span class="m">1/λ</span> is an algebraic integer with minimal polynomial <span class="m">x<sup>k</sup> − 2</span>, all conjugates of modulus &gt; 1) (Garsia 1962).</p>`,
sim: `<p>The sim draws random sums <span class="m">X = ∑<sub>n&lt;N</sub> ε<sub>n</sub>λ<sup>n</sup></span> (<span class="m">N</span> chosen so that the tail is below <span class="m">10<sup>−3</sup></span> of the support, ≤ 120) at roughly <span class="m">10<sup>6</sup></span> floating-point operations per frame, accumulating up to 400 000 samples into histograms with <span class="m">2<sup>k</sup></span> bins, <span class="m">k = 3,…,9</span>, over the support <span class="m">[−1/(1−λ), 1/(1−λ)]</span>. The top panel shows the 512-bin density estimate: smooth for generic <span class="m">λ</span>, spiky or fractal for small <span class="m">λ</span> and Pisot reciprocals (try 0.618, 0.5437, 0.7549). The lower panel plots <span class="m">log(∑ p<sub>i</sub>²)</span> against <span class="m">log(bin width)</span>, bias-corrected as <span class="m">(∑c<sub>i</sub>² − n)/(n(n−1))</span>; its least-squares slope estimates the correlation dimension <span class="m">D<sub>2</sub></span>, printed against <span class="m">min(1, log 2/log(1/λ))</span>.</p>
<p>What it shows: for <span class="m">λ &lt; 1/2</span> the slope reproduces the Cantor dimension; for <span class="m">λ &gt; 1/2</span> it saturates at 1. It <b>cannot</b> distinguish absolute continuity from singularity with dimension 0.9957: the deficit is 0.4% and the resolution limit of a 512-bin histogram is far coarser. The Pisot-case failure of absolute continuity is visible only qualitatively as spikiness of the density at fine scales.</p>`,
caveats: `<p>Everything in the claim is a theorem except the final open problem. In the sim, truncating at <span class="m">N</span> terms replaces <span class="m">ν<sub>λ</sub></span> by a finite convolution (a discrete measure on <span class="m">2<sup>N</sup></span> points, absolutely continuous after the tail smoothing only in the limit); the histograms are smoothed at scale ~1e-3 of the support. Correlation dimension <span class="m">D<sub>2</sub></span> is not the Hausdorff dimension: <span class="m">D<sub>2</sub> ≤ dim ν</span> for an exact-dimensional measure, with equality when ν is absolutely continuous with a bounded-density (or in the non-overlapping Cantor regime). Where they differ, here at Pisot parameters, the gap is far below the resolution of this plot.</p>`,
frontier: `<p>Dimension for all algebraic λ is reduced to a Lehmer-type problem (Breuillard–Varjú); absolute continuity for a specific λ such as a non-Pisot, non-Garsia algebraic number in (1/2,1) is still not known in general. Hochman-type entropy methods are used for self-similar measures with overlaps in higher dimension and for projections and convolutions (Shmerkin–Solomyak, Trans. AMS 2016; Hochman–Shmerkin; see plate 1.8).</p>`,
build: `<p>Compute <span class="m">h<sub>λ</sub></span> exactly for Pisot λ by the transfer-matrix method of Alexander–Zagier (finite-state automaton of overlaps), and compare with a Monte-Carlo entropy estimator (nearest-neighbour entropy, Kozachenko–Leonenko) on <span class="m">10<sup>7</sup></span> samples. See at what resolution the estimator separates 0.9957 from 1, then use the same estimator on conjecturally absolutely continuous algebraic λ close to a Pisot reciprocal.</p>`
},
sources: [
 { t: "P. Erdős, On a family of symmetric Bernoulli convolutions, Amer. J. Math. 61 (1939) 974–976.", u: "https://doi.org/10.2307/2371641" },
 { t: "B. Solomyak, On the random series ∑ ±λ^n (an Erdős problem), Ann. of Math. 142 (1995) 611–625.", u: "https://doi.org/10.2307/2118556" },
 { t: "M. Hochman, On self-similar sets with overlaps and inverse theorems for entropy, Ann. of Math. 180 (2014) 773–822.", u: "https://doi.org/10.4007/annals.2014.180.2.7" },
 { t: "P. Varjú, On the dimension of Bernoulli convolutions for all transcendental parameters, Ann. of Math. 189 (2019) 1001–1011.", u: "https://doi.org/10.4007/annals.2019.189.3.9" },
 { t: "E. Breuillard, P. P. Varjú, Entropy of Bernoulli convolutions and uniform exponential growth for linear groups, J. Anal. Math. 140 (2020) 443–481.", u: "https://arxiv.org/abs/1510.04043" },
 { t: "P. Varjú, Absolute continuity of Bernoulli convolutions for algebraic parameters, J. Amer. Math. Soc. 32 (2019) 351–397." },
 { t: "J. C. Alexander, D. Zagier, The entropy of a certain infinitely convolved Bernoulli measure, J. London Math. Soc. 44 (1991) 121–134." },
 { t: "Y. Peres, W. Schlag, B. Solomyak, Sixty years of Bernoulli convolutions, in Fractal Geometry and Stochastics II, Progr. Probab. 46, Birkhäuser (2000) 39–65." }
],
controls: [
 { k: "lam", label: "Ratio λ", min: 0.3, max: 0.95, step: 0.001, v: 0.618 }
],
sim: {
 init(S) {
  const lam = S.p.lam, L = 1 / (1 - lam);
  const N = Math.min(120, Math.ceil(Math.log(1e-3) / Math.log(lam)) + 1);
  const KS = [3, 4, 5, 6, 7, 8, 9];
  S.data = { lam, L, N, n: 0, cnt: KS.map(k => new Float64Array(1 << k)), KS, hist: new Float64Array(512), pw: new Float64Array(N) };
  let p = 1; for (let i = 0; i < N; i++) { S.data.pw[i] = p; p *= lam; }
 },
 frame(S) {
  const D = S.data, { ctx, W, H, U } = S, N = D.N, lam = D.lam, L = D.L, pw = D.pw;
  const batch = Math.floor(1.0e6 / N);
  if (D.n < 400000) {
   for (let s = 0; s < batch; s++) {
    let x = 0, bits = 0, left = 0;
    for (let i = 0; i < N; i++) { if (left === 0) { bits = (S.rand() * 4294967296) >>> 0; left = 32; } x += (bits & 1) ? pw[i] : -pw[i]; bits >>>= 1; left--; }
    const u = (x + L) / (2 * L);
    for (let q = 0; q < D.KS.length; q++) { const nb = 1 << D.KS[q]; let b = (u * nb) | 0; if (b < 0) b = 0; if (b >= nb) b = nb - 1; D.cnt[q][b]++; }
    let b = (u * 512) | 0; if (b < 0) b = 0; if (b > 511) b = 511; D.hist[b]++;
   }
   D.n += batch;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const hh = H * 0.45, gx = 44, gw = W - 70;
  const mx = Math.max(...D.hist) || 1;
  const P = U.plot(ctx, gx, 16, gw, hh, [-L, L], [0, 1], { xl: 'x', yl: 'density (rel.)' });
  ctx.fillStyle = '#8fd3ff';
  for (let i = 0; i < 512; i++) { const h = D.hist[i] / mx * 0.95; ctx.fillRect(P.X(-L + 2 * L * i / 512), P.Y(h), Math.max(1, gw / 512), P.Y(0) - P.Y(h)); }
  // correlation sum
  const xs = [], ys = [], n = D.n;
  for (let q = 0; q < D.KS.length; q++) { let s2 = 0; const c = D.cnt[q]; for (let i = 0; i < c.length; i++) s2 += c[i] * c[i]; const est = (s2 - n) / (n * (n - 1)); if (est > 0) { xs.push(-D.KS[q] * Math.LN2); ys.push(Math.log(est)); } }
  const y0 = 16 + hh + 50, h2 = H - y0 - 40;
  const xr = [-9.5 * Math.LN2, -2.5 * Math.LN2], yr = [Math.min(...ys, -6) - 0.3, 0.1];
  const Q = U.plot(ctx, gx, y0, gw * 0.55, h2, xr, yr, { xl: 'log (bin width / support)', yl: 'log Σp²' });
  ctx.fillStyle = '#f2d16b'; xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(Q.X(x), Q.Y(ys[i]), 3.5, 0, 7); ctx.fill(); });
  const sl = xs.length > 2 ? U.slope(xs, ys) : 0, th = Math.min(1, Math.LN2 / Math.log(1 / lam));
  U.text(ctx, `fit D2 ≈ ${sl.toFixed(3)}`, gx + gw * 0.55 + 20, y0 + 30, { size: 16, color: '#fff' });
  U.text(ctx, `min(1, log2 / log(1/λ)) = ${th.toFixed(3)}`, gx + gw * 0.55 + 20, y0 + 54);
  const pis = [[0.6180, 'golden mean'], [0.5437, 'tribonacci'], [0.7549, 'plastic number'], [0.5698, 'root of x³−2x²+x−1'], [0.6823, 'root of x³−x²−1']].find(a => Math.abs(a[0] - lam) < 0.0006);
  U.text(ctx, pis ? `λ ≈ reciprocal of the Pisot number (${pis[1]}): ν singular (Erdős 1939)` : (lam < 0.5 ? 'λ < 1/2: Cantor support, no overlaps' : 'λ > 1/2: overlapping; a.c. for a.e. λ (Solomyak 1995)'), gx + gw * 0.55 + 20, y0 + 80, { color: pis ? '#ff7a8a' : 'rgba(255,255,255,.75)' });
  U.text(ctx, `${D.n.toLocaleString()} samples, N = ${N} terms`, gx + gw * 0.55 + 20, y0 + 104, { size: 12 });
  S.say(`λ = ${lam}: ${D.n.toLocaleString()} random sums of ${N} signed powers. D2 fit ${sl.toFixed(3)} vs ${th.toFixed(3)}. A 0.4% deficit (golden mean: dim ≈ 0.9957) is far below the resolution of this histogram.`);
  if (D.n >= 400000) return false;
 }
}
});
