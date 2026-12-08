ATLAS.topic({
id: "1.1",
title: "Takagi–Landsberg functions",
hook: "A single line of formula, a sum of tent functions, yields a continuous curve with no tangent anywhere. Turn one weight <i>w</i> and its graph dimension slides from 1 to 2.",
status: "mixed",
statusNote: "Box dimension 2 + log<sub>2</sub> w is a theorem; Hausdorff dimension equals it whenever an associated Bernoulli convolution has dimension 1, which is now known outside a tiny exceptional set.",
dim: { value: 1.585, lo: 1, hi: 2, text: "box dim = 2 + log<sub>2</sub> w, from 1 (w = 1/2) to 2 (w → 1); 1.585 at w = 3/4" },
tags: ["nowhere differentiable", "self-affine", "graph dimension", "Bernoulli convolution", "Takagi"],
kin: ["1.2", "1.7", "8.3"],
sections: {
claim: `<p>Let <span class="m">φ(x)</span> be the distance from <span class="m">x</span> to the nearest integer, a tent of height 1/2. For a weight <span class="m">w</span>, define</p>
<div class="eq">T<sub>w</sub>(x) = ∑<sub>n≥0</sub> w<sup>n</sup> φ(2<sup>n</sup>x).</div>
<p>For <span class="m">w = 1/2</span> this is Takagi's 1903 function: continuous everywhere, differentiable nowhere, yet its graph has dimension exactly 1. For <span class="m">1/2 &lt; w &lt; 1</span> the graph becomes genuinely fractal, with box-counting dimension <span class="m">2 + log<sub>2</sub> w</span>. The family is the simplest place where one can watch a graph's dimension change continuously with a parameter and see why.</p>`,
math: `<h3>Self-affinity</h3>
<p>The series converges uniformly for <span class="m">|w| &lt; 1</span>, so <span class="m">T<sub>w</sub></span> is continuous and 1-periodic. It solves the de Rham-type functional equation</p>
<div class="eq">T<sub>w</sub>(x) = φ(x) + w·T<sub>w</sub>(2x).</div>
<p>On a dyadic interval <span class="m">I = [k2<sup>−m</sup>, (k+1)2<sup>−m</sup>]</span> the first <span class="m">m</span> terms are affine, so</p>
<div class="eq">T<sub>w</sub>(x) = (affine on I) + w<sup>m</sup> T<sub>w</sub>(2<sup>m</sup>x − k),</div>
<p>i.e. the graph over <span class="m">I</span> is an affine image of the whole graph, contracted by <span class="m">2<sup>−m</sup></span> horizontally and <span class="m">w<sup>m</sup></span> vertically (plus a shear). The graph is therefore the attractor of two affine maps; it is self-affine, not self-similar, which is why dimension theory is hard here.</p>
<h3>Box dimension</h3>
<p class="thm"><b>Proposition.</b> For <span class="m">1/2 &lt; w &lt; 1</span>, the oscillation of <span class="m">T<sub>w</sub></span> on a dyadic interval of length <span class="m">δ = 2<sup>−m</sup></span> is bounded above and below by constants times <span class="m">w<sup>m</sup> = δ<sup>−log<sub>2</sub>w</sup></span>. Covering the graph by <span class="m">δ</span>-squares column by column needs <span class="m">N(δ) ≍ δ<sup>−1</sup> · w<sup>m</sup>/δ = δ<sup>−2 − log<sub>2</sub> w</sup></span> squares, so</p>
<div class="eq">dim<sub>B</sub> graph T<sub>w</sub> = 2 + log<sub>2</sub> w.</div>
<p>The upper bound follows from a Hölder estimate with exponent <span class="m">α = −log<sub>2</sub> w</span>; the lower bound needs that the oscillation really is of order <span class="m">w<sup>m</sup></span> on every dyadic interval, which comes from the self-affine identity above (the tail <span class="m">w<sup>m</sup>T<sub>w</sub></span> has oscillation at least <span class="m">w<sup>m</sup>· osc(T<sub>w</sub>)</span> once the affine part is removed). At <span class="m">w = 1/2</span>, the formula gives 1: the Takagi graph has infinite length but dimension 1.</p>
<h3>Hausdorff dimension and Bernoulli convolutions</h3>
<p>Box dimension is easy; Hausdorff dimension is not. Ledrappier (1992) showed that if the Bernoulli convolution <span class="m">ν<sub>λ</sub></span> (law of <span class="m">∑ ±λ<sup>n</sup></span> with fair independent signs) with <span class="m">λ = 1/(2w)</span> has dimension 1, then <span class="m">dim<sub>H</sub></span> graph <span class="m">T<sub>w</sub> = 2 + log<sub>2</sub> w</span>. Hochman (2014) proved <span class="m">dim ν<sub>λ</sub> = 1</span> for all <span class="m">λ ∈ (1/2,1)</span> outside a set of packing dimension 0, and Varjú (2019) for every transcendental <span class="m">λ</span>. The obstruction comes from Pisot numbers, where exact overlaps of the signed sums occur; this is plate 1.7.</p>
<p class="thm"><b>Nowhere differentiability.</b> For <span class="m">w = 1/2</span>, at a dyadic-approximating sequence the difference quotients equal the number of 0-digits minus 1-digits among the first <span class="m">m</span> binary digits of <span class="m">x</span>, an unbounded walk, so no finite derivative exists (Takagi 1903; Billingsley's proof). For <span class="m">w &gt; 1/2</span> the quotients blow up like <span class="m">(2w)<sup>m</sup></span>.</p>`,
sim: `<p><b>Build</b> mode adds the terms <span class="m">w<sup>n</sup>φ(2<sup>n</sup>x)</span> one at a time (exact evaluation at one sample per pixel column), so you see the graph acquire structure at each dyadic scale. <b>Zoom</b> mode magnifies a dyadic window around <span class="m">x<sub>0</sub> = 1/3</span> continuously by <span class="m">2<sup>s</sup></span> horizontally and <span class="m">w<sup>−s</sup></span> vertically after removing the chord: by self-affinity the picture returns to itself (up to shear) at each integer <span class="m">s</span>. At <span class="m">w = 1/2</span> both scalings agree, which is the geometric content of "dimension 1".</p>
<p>The inset is an actual box count on <span class="m">2<sup>15</sup></span> exact samples with grid sizes <span class="m">2<sup>−2</sup></span> to <span class="m">2<sup>−11</sup></span>; the fitted slope is printed beside the theoretical value <span class="m">2 + log<sub>2</sub> w</span>. Sampling at finite resolution biases the estimate slightly low at the smallest boxes; the discrepancy you see is that finite-resolution bias.</p>`,
caveats: `<p>The box-dimension formula is a theorem for every <span class="m">w ∈ [1/2, 1)</span>. The Hausdorff-dimension equality is proved for all <span class="m">w</span> with <span class="m">1/(2w)</span> transcendental and for all but a packing-dimension-zero set of algebraic parameters; whether there are genuine exceptions (Pisot reciprocals, where <span class="m">dim ν<sub>λ</sub> &lt; 1</span> by Garsia) for the graph is, to our knowledge, not settled in full generality. Numerical box counts cannot distinguish these cases.</p>`,
frontier: `<p>Two lines are active. First, the analogous question for the Weierstrass function was solved only in 2018 (Shen; plate 1.2), and the general theory of self-affine graphs leans on Hochman-type entropy-increase results. Second, the Takagi function is a hub of real analysis: its level sets (Lagarias–Maddock), its role as the "missing" second derivative of the binary entropy function, and its appearance in the Riesz–Nagy singular functions all remain topics of current papers (see the surveys of Allaart–Kawamura and Lagarias).</p>`,
build: `<p>Write a 200-line program that estimates graph dimension three ways (box counting, variation method of Dubuc et al., and wavelet-leader regression) and run it on <span class="m">T<sub>w</sub></span> across <span class="m">w</span>. Then add a tiny network that learns <span class="m">w</span> from a sampled graph. You will discover which estimator is biased where, and you will have built a reusable fractal-estimation toolkit for later plates (rough volatility, terrain, heartbeat).</p>`
},
sources: [
 { t: "T. Takagi, A simple example of the continuous function without derivative, Proc. Phys.-Math. Soc. Japan 1 (1903) 176–177." },
 { t: "J. C. Lagarias, The Takagi function and its properties, RIMS Kôkyûroku Bessatsu B34 (2012) 153–189.", u: "https://arxiv.org/abs/1112.4205" },
 { t: "P. C. Allaart, K. Kawamura, The Takagi function: a survey, Real Anal. Exchange 37 (2011/12) 1–54.", u: "https://arxiv.org/abs/1110.1691" },
 { t: "F. Ledrappier, On the dimension of some graphs, Contemp. Math. 135 (1992) 285–293." },
 { t: "M. Hochman, On self-similar sets with overlaps and inverse theorems for entropy, Annals of Math. 180 (2014) 773–822.", u: "https://doi.org/10.4007/annals.2014.180.2.7" },
 { t: "P. Varjú, On the dimension of Bernoulli convolutions for all transcendental parameters, Annals of Math. 189 (2019) 1001–1011.", u: "https://doi.org/10.4007/annals.2019.189.3.9" },
 { t: "K. Barański, B. Bárány, J. Romanowska, On the dimension of the graph of the classical Weierstrass function, Adv. Math. 265 (2014) 32–59.", u: "https://arxiv.org/abs/1309.3759" }
],
controls: [
 { k: "w", label: "Weight w", min: 0.5, max: 0.95, step: 0.01, v: 0.75 },
 { k: "mode", label: "Mode", options: ["Build", "Zoom"], v: "Build" }
],
sim: {
 init(S) {
  const w = S.p.w;
  const T = (x, N) => { let s = 0, a = 1, y = x; for (let n = 0; n < N; n++) { const f = y - Math.floor(y); s += a * Math.min(f, 1 - f); a *= w; y *= 2; } return s; };
  S.data.T = T;
  // box count on 2^15 exact samples
  const M = 1 << 15, N = 40, v = new Float64Array(M + 1);
  for (let i = 0; i <= M; i++) v[i] = T(i / M, N);
  const xs = [], ys = [];
  for (let k = 2; k <= 11; k++) {
   const cols = 1 << k, per = M / cols, d = 1 / cols; let cnt = 0;
   for (let c = 0; c < cols; c++) { let lo = Infinity, hi = -Infinity; for (let i = c * per; i <= (c + 1) * per; i++) { if (v[i] < lo) lo = v[i]; if (v[i] > hi) hi = v[i]; } cnt += Math.floor(hi / d) - Math.floor(lo / d) + 1; }
   xs.push(k * Math.LN2); ys.push(Math.log(cnt));
  }
  S.data.bc = { xs, ys, slope: S.U.slope(xs, ys) };
  S.data.max = Math.max(...v);
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, w = p.w, T = S.data.T;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const pad = 24, gx = pad, gw = W - 2 * pad, gy = pad + 10, gh = H * 0.72 - pad;
  ctx.lineWidth = 1.2;
  if (p.mode === 'Build') {
   const terms = Math.min(24, Math.floor(S.t * 1.6) + 1);
   const ymax = S.data.max * 1.05;
   for (let layer = Math.max(1, terms - 3); layer <= terms; layer++) {
    ctx.beginPath();
    for (let i = 0; i <= gw; i++) { const x = i / gw, y = T(x, layer); const X = gx + i, Y = gy + gh - y / ymax * gh; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
    const a = layer === terms ? 1 : 0.18 * (layer - terms + 4);
    ctx.strokeStyle = layer === terms ? '#f2d16b' : `rgba(120,160,255,${a})`; ctx.stroke();
   }
   S.say(`Partial sum with ${terms} term${terms > 1 ? 's' : ''}; the finest tent has width 2^-${terms - 1}. Max of the limit ≈ ${S.data.max.toFixed(4)}${w === 0.5 ? ' (exactly 2/3 for Takagi)' : ''}.`);
  } else {
   const s = (S.t * 0.6) % 6, L = Math.pow(2, -s), x0 = 1 / 3, a = x0 - L / 2, b = x0 + L / 2;
   const ya = T(a, 48), yb = T(b, 48), sc = Math.pow(w, s);
   const pts = []; let lo = Infinity, hi = -Infinity;
   for (let i = 0; i <= gw; i++) { const u = i / gw, x = a + u * L; const y = (T(x, 48) - (ya + (yb - ya) * u)) / sc; pts.push(y); if (y < lo) lo = y; if (y > hi) hi = y; }
   const span = Math.max(0.6, hi - lo);
   ctx.beginPath(); pts.forEach((y, i) => { const X = gx + i, Y = gy + gh / 2 - (y - (hi + lo) / 2) / span * gh * 0.9; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
   ctx.strokeStyle = '#f2d16b'; ctx.stroke();
   S.say(`Window width 2^-${s.toFixed(2)} around x0 = 1/3, chord removed, vertical scale w^-${s.toFixed(2)} = ${(1 / sc).toFixed(2)}. The shape recurs: the graph is self-affine.`);
  }
  // box-count inset
  const bc = S.data.bc, iw = Math.min(260, W * 0.42), ih = H * 0.22, ix = W - iw - 16, iy = H - ih - 26;
  ctx.fillStyle = 'rgba(15,16,22,.85)'; ctx.fillRect(ix - 34, iy - 6, iw + 44, ih + 30);
  const xr = [bc.xs[0], bc.xs[bc.xs.length - 1]], yr = [Math.min(...bc.ys), Math.max(...bc.ys)];
  const P = U.plot(ctx, ix, iy, iw, ih, xr, yr, { xl: 'log(1/δ)', yl: 'log N' });
  ctx.fillStyle = '#8fd3ff'; bc.xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(bc.ys[i]), 3, 0, 7); ctx.fill(); });
  U.text(ctx, `fit ${bc.slope.toFixed(3)}   theory ${(2 + Math.log2(w)).toFixed(3)}`, ix + 6, iy + 15, { color: '#fff' });
  U.text(ctx, `T_w(x) = Σ w^n φ(2^n x),  w = ${w}`, gx, H - 10, { color: 'rgba(255,255,255,.7)' });
 }
}
});
