ATLAS.topic({
id: "1.10",
tour: { k: "K", values: [0, 2, 6, 12, 24, 40] },
title: "Fractal strings and complex dimensions",
hook: "The lengths of the gaps of a Cantor set form a sequence; its zeta function has poles at log 2/log 3 + 2πik/log 3. The real pole is the dimension, and the imaginary ones are the oscillations in the geometry, which can be read off explicitly.",
status: "theorem",
statusNote: "The explicit formulas for geometric counting functions and tube volumes, the Cantor-string complex dimensions, and the Lapidus–Maier equivalence between the Riemann hypothesis and a family of inverse spectral statements are theorems; the Riemann hypothesis itself is open.",
dim: { value: 0.6309, approx: true, text: "Minkowski (= Hausdorff) dimension of the Cantor set D = log 2 / log 3 ≈ 0.6309; its complex dimensions are D + 2πik/log 3, k ∈ ℤ" },
tags: ["fractal string", "complex dimension", "zeta function", "tube formula", "lattice vs non-lattice", "Riemann hypothesis"],
kin: ["1.6", "1.8", "10.1"],
sections: {
claim: `<p>A <b>fractal string</b> is a bounded open subset <span class="m">Ω ⊂ ℝ</span>, i.e. a disjoint union of intervals of lengths <span class="m">ℓ<sub>1</sub> ≥ ℓ<sub>2</sub> ≥ … → 0</span> with <span class="m">∑ ℓ<sub>j</sub> &lt; ∞</span>; the boundary <span class="m">∂Ω</span> is the fractal. Its <b>geometric zeta function</b> is <span class="m">ζ<sub>L</sub>(s) = ∑<sub>j</sub> ℓ<sub>j</sub><sup>s</sup></span>, convergent for <span class="m">Re s &gt; D</span> (the Minkowski dimension of <span class="m">∂Ω</span>) and, in good cases, meromorphic beyond. The <b>complex dimensions</b> are its poles. Claim (Lapidus–van Frankenhuijsen): the geometry (counting functions of the lengths, volumes of tubular neighbourhoods) is given by explicit formulas that are sums over complex dimensions, so non-real poles encode oscillations ('log-periodic' corrections) in the geometry.</p>
<p>For the Cantor string (<span class="m">Ω = [0,1] \\ C</span>, lengths <span class="m">3<sup>−n</sup></span> with multiplicity <span class="m">2<sup>n−1</sup></span>) the poles are an infinite vertical lattice on the line <span class="m">Re s = D = log<sub>3</sub>2</span>. The plate shows these poles producing the staircase of the counting function exactly.</p>`,
math: `<h3>Cantor string</h3>
<div class="eq">ζ<sub>CS</sub>(s) = ∑<sub>n≥1</sub> 2<sup>n−1</sup>3<sup>−ns</sup> = 3<sup>−s</sup> / (1 − 2·3<sup>−s</sup>).</div>
<p>The poles solve <span class="m">3<sup>s</sup> = 2</span>: <span class="m">ω<sub>k</sub> = D + i k p</span> with <span class="m">D = log 2/log 3</span> and <span class="m">p = 2π/log 3</span>, all simple. The residue at <span class="m">ω<sub>k</sub></span> is <span class="m">1/(2 log 3)</span> for every <span class="m">k</span>. Also <span class="m">ζ<sub>CS</sub>(0) = −1</span>.</p>
<h3>Geometric counting function</h3>
<p>Let <span class="m">N(x) = #{j : ℓ<sub>j</sub><sup>−1</sup> ≤ x}</span>. For the Cantor string, <span class="m">N(x) = 2<sup>⌊log<sub>3</sub> x⌋</sup> − 1</span>. Write <span class="m">u = log<sub>3</sub> x</span>; then <span class="m">2<sup>⌊u⌋</sup> = x<sup>D</sup>·2<sup>−{u}</sup></span>, so</p>
<div class="eq">N(x) = x<sup>D</sup> G(log<sub>3</sub> x) − 1, &nbsp; G(u) = 2<sup>−{u}</sup>,</div>
<p>with <span class="m">G</span> 1-periodic and bounded between <span class="m">1/2</span> and <span class="m">1</span>, so <span class="m">N(x)/x<sup>D</sup></span> has no limit: the Cantor set is <b>not Minkowski measurable</b>. Perron's formula applied to <span class="m">ζ<sub>CS</sub>(s)x<sup>s</sup>/s</span> and the residue computation give</p>
<div class="eq">N(x) = −1 + (1/(2 log 3)) ∑<sub>k∈ℤ</sub> x<sup>ω<sub>k</sub></sup>/ω<sub>k</sub> &nbsp; (symmetric partial sums; value ½(N(x⁺)+N(x⁻)) at jumps),</div>
<p>the <b>explicit formula</b> of Lapidus–van Frankenhuijsen: the Fourier series of the periodic function <span class="m">G</span>, with coefficient <span class="m">1/(2 log 3 · ω<sub>k</sub>)</span>.</p>
<h3>Tube formula</h3>
<p>The inner volume of the <span class="m">ε</span>-neighbourhood of <span class="m">∂Ω</span> is <span class="m">V(ε) = ∑<sub>j</sub> min(ℓ<sub>j</sub>, 2ε)</span>. For the Cantor string <span class="m">V(ε) = ε<sup>1−D</sup> H(log<sub>3</sub>(1/ε)) − (a constant)·ε</span> with <span class="m">H</span> periodic, and the same pole lattice enters through <span class="m">ζ<sub>CS</sub>(ω) / (ω(1−ω))</span>:</p>
<div class="eq">V(ε) = ∑<sub>ω ∈ 𝒟</sub> res( (2ε)<sup>1−s</sup> ζ<sub>L</sub>(s)/(s(1−s)) , ω ) + (smooth term in ε).</div>
<p class="thm"><b>Theorem (Lapidus–Pomerance 1993; Lapidus–van Frankenhuijsen).</b> A fractal string of dimension <span class="m">D ∈ (0,1)</span> is Minkowski measurable (<span class="m">V(ε) ~ c·ε<sup>1−D</sup></span>) iff <span class="m">D</span> is its only complex dimension on the line <span class="m">Re s = D</span> (more precisely, <span class="m">N(x) ~ c x<sup>D</sup></span> iff there are no others and the zeta function has a suitable meromorphic continuation). Lattice strings (all ratios powers of one number, like the Cantor string) always have a full vertical lattice of poles on <span class="m">Re s = D</span> and are never Minkowski measurable.</p>
<h3>The Riemann hypothesis, spectrally</h3>
<p>The Dirichlet-Laplacian of <span class="m">Ω</span> has eigenvalues <span class="m">(πk/ℓ<sub>j</sub>)²</span>, and the spectral counting function <span class="m">N<sub>ν</sub>(x)</span> is a sum <span class="m">∑<sub>k≥1</sub> N(x/(πk))</span>, so its Mellin transform contains <span class="m">π<sup>−s</sup>ζ(s)ζ<sub>L</sub>(s)</span>, with <span class="m">ζ</span> the Riemann zeta function. Following Lapidus–Maier (1995), fix <span class="m">D ∈ (0,1)</span> and call (ISP)<sub>D</sub> the statement: every fractal string of Minkowski dimension <span class="m">D</span> whose spectral volume term has the form <span class="m">W(x) − C x<sup>D</sup> + o(x<sup>D</sup>)</span> for some nonzero real <span class="m">C</span> is Minkowski measurable.</p>
<p class="thm"><b>Theorem (Lapidus–Maier 1995).</b> (ISP)<sub>D</sub> holds iff <span class="m">ζ(s)</span> has no zero on the line <span class="m">Re s = D</span>. Consequently (ISP)<sub>D</sub> holds for every <span class="m">D ∈ (0,1)</span> other than <span class="m">1/2</span> iff the Riemann hypothesis is true. (At <span class="m">D = 1/2</span> it fails, since <span class="m">ζ</span> does have zeros on <span class="m">Re s = 1/2</span>.)</p>
<p>Lapidus and Hérichi later recast this via a <i>spectral operator</i>: invertibility of <span class="m">ζ(∂)</span>, with <span class="m">∂</span> the infinitesimal shift of the real line, in the critical strip is equivalent to RH.</p>`,
sim: `<p>Top panel: the exact normalised counting function <span class="m">N(x)/x<sup>D</sup> + x<sup>−D</sup> = 2<sup>−{u}</sup></span> (the 'sawtooth' staircase, in black-on-gold) against the partial sum of the explicit formula using the <span class="m">2K+1</span> poles with <span class="m">|k| ≤ K</span>, <span class="m">K</span> from the slider (0 gives the smooth average <span class="m">1/(2D log 3)</span>, the contribution of the real dimension alone). Gibbs overshoot at the jumps is real and persists as <span class="m">K → ∞</span>. The RMS error over one period is printed, with its theoretical decay <span class="m">~ K<sup>−1/2</sup></span> (coefficients <span class="m">~1/|ω<sub>k</sub>|</span>). Left panel: the complex plane with the poles <span class="m">ω<sub>k</sub></span>, those used in the partial sum filled. Bottom: <span class="m">V(ε)/ε<sup>1−D</sup></span> from the exact sum <span class="m">∑ min(ℓ<sub>j</sub>, 2ε)</span> over 30 levels, plotted against <span class="m">log<sub>3</sub>(1/ε)</span> over 4…10; its log-periodic oscillation is the geometric signature of the poles and its limsup/liminf are printed.</p>`,
caveats: `<p>The sim treats the Cantor string only, where the zeta function is explicit. For general strings, meromorphic continuation can fail and the explicit formulas need growth conditions (languidity) which Lapidus–van Frankenhuijsen verify in the cases they treat; the extension to higher dimensions is by <i>fractal tube formulas</i>, with complications at non-isolated singularities. The statement of (ISP)<sub>D</sub> above follows the survey formulation; for the precise hypotheses (the form of the spectral remainder) consult Lapidus–Maier 1995 and the Lapidus–van Frankenhuijsen book. The Riemann hypothesis is not tested numerically here; the Riemann zeta function does not appear in the simulation.</p>`,
frontier: `<p>Open: RH itself; but the spectral-operator formulation (Herichi–Lapidus) and the 'quantized number theory' programme give new equivalent forms; the theory of complex dimensions and fractal zeta functions has been extended to arbitrary compact subsets of <span class="m">ℝ<sup>N</sup></span> via distance and tube zeta functions (Lapidus–Radunović–Žubrinić, 2017), to <span class="m">p</span>-adic and self-similar tilings, and to random fractal strings. Questions on the topological and 'meromorphic extension to the whole plane' of tube zeta functions of natural fractals (Sierpinski carpet; non-lattice cases with dense poles) are active.</p>`,
build: `<p>Take the Sierpiński-carpet or Koch snowflake boundary, compute <span class="m">V(ε)</span> numerically over 6 decades with a distance transform, fit <span class="m">V(ε) = ε<sup>2−D</sup>(a + b cos(p log ε + φ))</span>, and compare the fitted period and relative amplitude with the predicted pole spacing <span class="m">2π/log(scale)</span>. An agreement test is a real measurement of complex dimension from an image.</p>`
},
sources: [
 { t: "M. L. Lapidus, M. van Frankenhuijsen, Fractal Geometry, Complex Dimensions and Zeta Functions: Geometry and Spectra of Fractal Strings and Drums, 2nd ed., Springer Monographs in Mathematics (2013).", u: "https://doi.org/10.1007/978-1-4614-2176-4" },
 { t: "M. L. Lapidus, H. Maier, The Riemann hypothesis and inverse spectral problems for fractal strings, J. London Math. Soc. 52 (1995) 15–34." },
 { t: "M. L. Lapidus, C. Pomerance, The Riemann zeta-function and the one-dimensional Weyl–Berry conjecture for fractal drums, Proc. London Math. Soc. 66 (1993) 41–69." },
 { t: "M. L. Lapidus, The sound of fractal strings and the Riemann hypothesis (survey), arXiv:1505.01548 (2015).", u: "https://arxiv.org/abs/1505.01548" },
 { t: "M. L. Lapidus, G. Radunović, D. Žubrinić, Fractal Zeta Functions and Fractal Drums: Higher-Dimensional Theory of Complex Dimensions, Springer Monographs in Mathematics (2017)." },
 { t: "H. Herichi, M. L. Lapidus, Riemann zeroes and phase transitions via the spectral operator on fractal strings, J. Phys. A 45 (2012) 374005.", u: "https://arxiv.org/abs/1203.4828" }
],
controls: [
 { k: "K", label: "Poles used |k| ≤ K", min: 0, max: 40, step: 1, v: 6, live: true }
],
sim: {
 init(S) {
  const D = Math.log(2) / Math.log(3), ln3 = Math.log(3), p = 2 * Math.PI / ln3;
  const M = 300, us = new Float64Array(M);
  for (let i = 0; i < M; i++) us[i] = (i + 0.5) / M;
  // V(eps)/eps^(1-D) for v = log3(1/eps) in [2, 9]
  const vs = [], Rv = [];
  for (let i = 0; i <= 280; i++) { const v = 4 + 6 * i / 280, eps = Math.pow(3, -v); let V = 0; for (let n = 1; n <= 40; n++) { const l = Math.pow(3, -n); V += Math.pow(2, n - 1) * Math.min(l, 2 * eps); } vs.push(v); Rv.push(V / Math.pow(eps, 1 - D)); }
  S.data = { D, ln3, p, us, vs, Rv, rvMin: Math.min(...Rv), rvMax: Math.max(...Rv) };
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, K = S.p.K, D = d.D, ln3 = d.ln3, p = d.p;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const wide = W / H > 1.3, pad = 44;
  const Lw = wide ? W * 0.27 : W - pad - 20, Lh = wide ? H * 0.62 : H * 0.26, Lx = pad, Ly = 20;
  const Mx = wide ? Lx + Lw + 50 : pad, My = wide ? 20 : Ly + Lh + 34, Mw = wide ? W - Mx - 20 : W - pad - 20, Mh = wide ? H * 0.46 : H * 0.25;
  // complex plane
  const ymax = 22 * p / 3.2 * 1.0, im = (Math.max(K, 4) + 1.2) * p;
  const P = U.plot(ctx, Lx, Ly, Lw, Lh, [-0.4, 1.0], [-im, im], { xl: 'Re s', yl: 'Im s', title: 'complex dimensions' });
  ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.beginPath(); ctx.moveTo(P.X(D), P.Y(-im)); ctx.lineTo(P.X(D), P.Y(im)); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(-im)); ctx.lineTo(P.X(0), P.Y(im)); ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.stroke();
  for (let k = -Math.floor(im / p); k <= Math.floor(im / p); k++) { const used = Math.abs(k) <= K; ctx.fillStyle = used ? '#f2d16b' : 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.arc(P.X(D), P.Y(k * p), used ? 3.5 : 2.5, 0, 7); ctx.fill(); }
  U.text(ctx, `D = ${D.toFixed(4)}`, P.X(D) + 6, P.Y(0) - 6, { size: 11 });
  U.text(ctx, `spacing 2π/ln3 = ${p.toFixed(3)}`, Lx + 8, Ly + Lh - 8, { size: 11 });
  // counting function
  const Q = U.plot(ctx, Mx, My, Mw, Mh, [0, 4], [0.35, 1.15], { xl: 'u = log₃ x', yl: 'N(x)/x^D + x^-D', title: 'counting function vs explicit formula' });
  const nu = 1200; let se = 0;
  const G = u => { const f = u - Math.floor(u); return Math.pow(2, -f); };
  const GK = u => { let s = 1 / (2 * ln3 * D); for (let k = 1; k <= K; k++) { const a = D, b = k * p, den = a * a + b * b; s += 2 / (2 * ln3) * (a * Math.cos(2 * Math.PI * k * u) + b * Math.sin(2 * Math.PI * k * u)) / den; } return s; };
  ctx.beginPath(); for (let i = 0; i <= nu; i++) { const u = 4 * i / nu, g = G(u); const X = Q.X(u), Y = Q.Y(g); (i && Math.floor(u) === Math.floor(4 * (i - 1) / nu)) ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.strokeStyle = 'rgba(242,209,107,.9)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.beginPath(); for (let i = 0; i <= nu; i++) { const u = 4 * i / nu, g = GK(u); const X = Q.X(u), Y = Q.Y(g); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 1.3; ctx.stroke();
  for (let i = 0; i < d.us.length; i++) { const e = G(d.us[i]) - GK(d.us[i]); se += e * e; } const rms = Math.sqrt(se / d.us.length);
  U.text(ctx, `K = ${K}: RMS error over a period ${rms.toExponential(2)}`, Mx + 10, My + Mh - 10, { size: 12, color: '#8fd3ff' });
  // tube volume ratio
  const Ty = My + Mh + 54, Th = (wide ? H : H) - Ty - 30;
  const T = U.plot(ctx, Mx, Ty, Mw, Th, [4, 10], [Math.floor(d.rvMin * 100) / 100 - 0.01, d.rvMax + 0.02], { xl: 'log₃(1/ε)', yl: 'V(ε) / ε^(1−D)', title: 'tube volume: log-periodic, no limit' });
  ctx.beginPath(); d.vs.forEach((v, i) => { const X = T.X(v), Y = T.Y(d.Rv[i]); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.strokeStyle = '#ff7a8a'; ctx.lineWidth = 1.4; ctx.stroke();
  U.text(ctx, `min ${d.rvMin.toFixed(3)}, max ${d.rvMax.toFixed(3)}`, Mx + 10, Ty + Th - 8, { size: 12 });
  S.say(`Cantor string: ζ(s) = 3^-s/(1−2·3^-s), poles ${D.toFixed(4)} + ik·${p.toFixed(3)}. Partial explicit formula with ${2 * K + 1} poles: RMS error ${rms.toExponential(2)} (gold = exact 2^-{u}; Gibbs overshoot at jumps persists). V(ε)ε^(D−1) oscillates between ${d.rvMin.toFixed(3)} and ${d.rvMax.toFixed(3)}: not Minkowski measurable.`);
 }
}
});
