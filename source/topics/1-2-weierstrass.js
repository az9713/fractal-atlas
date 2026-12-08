ATLAS.topic({
id: "1.2",
title: "The Weierstrass graph and Shen's theorem",
hook: "Weierstrass's 1872 curve is a sum of cosines with a one-line formula. That its graph has Hausdorff dimension exactly 2 + log<sub>b</sub> a was conjectured by Mandelbrot in the 1970s and proved for every integer b ≥ 2 only in 2018.",
status: "theorem",
statusNote: "Box dimension 2 + log<sub>b</sub> a is classical (Kaplan–Mallet-Paret–Yorke 1984); the Hausdorff dimension equals it for all integer b ≥ 2 and all a ∈ (1/b, 1) (Shen 2018, after Barański–Bárány–Romanowska 2014 and Keller 2017 for partial ranges).",
dim: { value: 1.369, lo: 1, hi: 2, text: "Hausdorff = box dim = 2 + log<sub>b</sub> a for 1/b &lt; a &lt; 1; value shown is the default a = 1/2, b = 3 (1.369). The range 1 → 2 is swept as a goes from 1/b to 1." },
tags: ["Weierstrass function", "nowhere differentiable", "self-affine", "graph dimension", "Hölder"],
kin: ["1.1", "1.7", "8.3"],
sections: {
claim: `<p>For <span class="m">0 &lt; a &lt; 1</span> and an integer <span class="m">b ≥ 2</span> put</p>
<div class="eq">W(x) = W<sub>a,b</sub>(x) = ∑<sub>n≥0</sub> a<sup>n</sup> cos(2π b<sup>n</sup> x).</div>
<p>Weierstrass (1872) used odd <span class="m">b</span> with <span class="m">ab &gt; 1 + 3π/2</span> in his original proof of nowhere differentiability; Hardy (1916) lowered the condition to <span class="m">ab ≥ 1</span>, which is sharp. For <span class="m">ab &gt; 1</span> the graph <span class="m">Γ = {(x, W(x)) : x ∈ [0,1]}</span> is a continuous curve of Hölder exponent exactly <span class="m">α = −log<sub>b</sub> a</span> and the claim is</p>
<div class="eq">dim<sub>H</sub> Γ = dim<sub>B</sub> Γ = 2 + log<sub>b</sub> a = 2 − α.</div>
<p>The box-dimension half is a one-paragraph oscillation count. The Hausdorff half is the problem: it asks that a self-affine curve with <em>no</em> separation condition be as large as its natural upper bound, and it resisted proof for 40 years after Mandelbrot named the formula.</p>`,
math: `<h3>Self-affinity and the upper bound</h3>
<p>The defining series gives the functional equation</p>
<div class="eq">W(x) = cos(2πx) + a·W(bx).</div>
<p>On an interval <span class="m">I = [k/b<sup>m</sup>, (k+1)/b<sup>m</sup>]</span>, split <span class="m">W = W<sub>&lt;m</sub> + a<sup>m</sup>W(b<sup>m</sup>·)</span>. The head <span class="m">W<sub>&lt;m</sub></span> has derivative bounded by <span class="m">2π∑<sub>n&lt;m</sub>(ab)<sup>n</sup> ≲ (ab)<sup>m</sup></span>, so it varies by at most <span class="m">≲ (ab)<sup>m</sup>b<sup>−m</sup> = a<sup>m</sup></span> over <span class="m">I</span>; the tail oscillates by at most <span class="m">2a<sup>m</sup>/(1−a)</span>. So <span class="m">osc<sub>I</sub> W ≲ a<sup>m</sup> = |I|<sup>α</sup></span>, with <span class="m">α = −log<sub>b</sub> a</span>. Covering the graph over <span class="m">I</span> by squares of side <span class="m">b<sup>−m</sup></span> takes at most <span class="m">a<sup>m</sup>b<sup>m</sup> + 1</span> of them, hence</p>
<div class="eq">N(b<sup>−m</sup>) ≲ b<sup>m</sup>·(ab)<sup>m</sup> ⇒ dim<sub>B</sub> Γ ≤ 2 + log<sub>b</sub> a.</div>
<p>The matching lower bound needs the oscillation on every interval of length <span class="m">b<sup>−m</sup></span> to be <span class="m">≳ a<sup>m</sup></span> too; this is where <span class="m">ab&gt;1</span> enters (via a Hardy-type lemma). That computation is due to Kaplan, Mallet-Paret and Yorke (1984), who phrased it as the Lyapunov dimension of a nowhere-differentiable attracting torus.</p>
<h3>Hausdorff dimension</h3>
<p>The Hausdorff lower bound uses the mass distribution principle with the occupation measure <span class="m">μ = (id, W)<sub>*</sub>Leb</span>: one needs the energy bound <span class="m">∫∫ |(x, W(x)) − (y, W(y))|<sup>−s</sup> dx dy &lt; ∞</span> for every <span class="m">s &lt; 2 + log<sub>b</sub> a</span>, equivalently a decay estimate for the measure of <span class="m">{(x,y): |x−y|&lt;r, |W(x)−W(y)|&lt;r}</span>. Two routes were found.</p>
<p class="thm"><b>Theorem (Hunt 1998, random phases).</b> For the randomised function <span class="m">∑ a<sup>n</sup> cos(2π b<sup>n</sup>x + θ<sub>n</sub>)</span> with i.i.d. uniform phases, the graph has Hausdorff dimension <span class="m">2 + log<sub>b</sub> a</span> almost surely, for real <span class="m">b</span> with <span class="m">ab&gt;1</span>.</p>
<p class="thm"><b>Theorem (Barański–Bárány–Romanowska 2014).</b> For integer <span class="m">b ≥ 2</span> there is <span class="m">a<sub>0</sub>(b) &lt; 1</span> with <span class="m">dim<sub>H</sub> Γ = 2 + log<sub>b</sub> a</span> for all <span class="m">a ∈ (a<sub>0</sub>, 1)</span>. The method follows Przytycki–Urbański and Ledrappier: write the graph as the projection of a Bernoulli-type invariant measure and use transversality with an a priori Lyapunov-exponent identity (a Ledrappier–Young formula for self-affine measures).</p>
<p class="thm"><b>Theorem (Shen 2018).</b> For every integer <span class="m">b ≥ 2</span> and every <span class="m">a ∈ (1/b, 1)</span>, <span class="m">dim<sub>H</sub> Γ = 2 + log<sub>b</sub> a</span>.</p>
<p><i>Strategy.</i> Following Przytycki–Urbański and Ledrappier, the graph is a projection of the attractor of the skew map <span class="m">(x, y) ↦ (bx mod 1, (y − cos 2πx)/a)</span>, and its Hausdorff dimension is the Lyapunov dimension if the SRB-type measure has absolutely continuous conditional measures along the contracting direction. This reduces to a transversality statement: the pieces of the graph over two points whose <span class="m">b</span>-adic expansions agree to a given depth must not be too close in shape. BBR established this for <span class="m">a</span> close to 1 (depending on <span class="m">b</span>); Shen proved it for the full range <span class="m">a &gt; 1/b</span> by a new quantitative analysis of those near-coincidences. I have not reproduced the technical heart of that argument here.</p>
<p class="warn">The theorem is for integer <span class="m">b</span>; for non-integer <span class="m">b &gt; 1</span> with deterministic phase the Hausdorff dimension is still open in general (the box dimension is not).</p>`,
sim: `<p>The sim evaluates <span class="m">W<sub>a,b</sub></span> exactly (cosine sum truncated when <span class="m">a<sup>N</sup> &lt; 10<sup>−4</sup></span>, at most 60 terms). <b>Zoom</b> magnifies a window of width <span class="m">b<sup>−s</sup></span> around <span class="m">x<sub>0</sub> = 0.2183…</span> and divides the chord-subtracted graph by <span class="m">a<sup>s</sup></span>: the self-affine renormalisation, so the same picture recurs at integer <span class="m">s</span> (up to shear and the smooth head). <b>Isotropic</b> zooms with the <em>same</em> factor in both axes: since the oscillation scales as <span class="m">L<sup>α</sup></span> with <span class="m">α &lt; 1</span>, the picture gets steeper and exits the window, which is the failure of differentiability made visible; the caption prints oscillation/width.</p>
<p>The inset is a real box count on <span class="m">2<sup>14</sup></span> samples (column-wise min/max cover) at grid sizes <span class="m">2<sup>−2</sup>…2<sup>−9</sup></span> with a least-squares slope printed next to <span class="m">2 + log<sub>b</sub> a</span> (clipped to 1 when <span class="m">ab ≤ 1</span>). Sampling resolution biases the fitted slope low when <span class="m">a</span> is near 1 and the smallest box approaches the sampling step; read the agreement as consistent, not as a measurement of a Hausdorff dimension (box counts cannot see the difference between box and Hausdorff dimension at all).</p>`,
caveats: `<p>Everything in the claim is rigorous for integer <span class="m">b</span>; the simulation is a finite-resolution box count of the box dimension, which was never in doubt. The historical point is that the <em>Hausdorff</em> dimension needed new ideas. For non-integer <span class="m">b</span> or other periodic profiles the answer is only known in cases (random phase; analytic profile with transversality; Bárány–Romanowska–Barański-type conditions). Box counts over 2–3 decades of scale (all that fits in a browser) cannot distinguish dimensions closer than about 0.05.</p>`,
frontier: `<p>Since Shen: extensions to Weierstrass-type functions with other periodic profiles and to non-integer <span class="m">b</span> under extra hypotheses are active; connections with self-affine carpets and Bernoulli convolutions (plate 1.7 enters because for <span class="m">b = 2</span> Takagi–Landsberg and Weierstrass graphs share the same transversality problem); and the question of exact Hausdorff measure and of the pointwise and level-set structure of <span class="m">W</span>.</p>`,
build: `<p>Implement Ledrappier's formula numerically: estimate the Lyapunov exponent of the skew map <span class="m">(x,y) ↦ (bx, (y − cos 2πx)/a)</span> and the entropy of a quantised orbit, then compare 2 + log<sub>b</sub> a to the Lyapunov dimension and to a mass-based correlation-dimension estimate from the occupation measure. Add a classifier that tries to tell integer from non-integer <span class="m">b</span> from graph samples; the failure of that classifier is the experimental face of the open problem.</p>`
},
sources: [
 { t: "W. Shen, Hausdorff dimension of the graphs of the classical Weierstrass functions, Math. Z. 289 (2018) 223–266.", u: "https://arxiv.org/abs/1505.03986" },
 { t: "K. Barański, B. Bárány, J. Romanowska, On the dimension of the graph of the classical Weierstrass function, Adv. Math. 265 (2014) 32–59.", u: "https://arxiv.org/abs/1309.3759" },
 { t: "G. Keller, A simpler proof for the dimension of the graph of the classical Weierstrass function, Ann. Inst. H. Poincaré Probab. Statist. 53 (2017) 169–181." },
 { t: "J. L. Kaplan, J. Mallet-Paret, J. A. Yorke, The Lyapunov dimension of a nowhere differentiable attracting torus, Ergodic Theory Dynam. Systems 4 (1984) 261–281." },
 { t: "B. R. Hunt, The Hausdorff dimension of graphs of Weierstrass functions, Proc. Amer. Math. Soc. 126 (1998) 791–800." },
 { t: "G. H. Hardy, Weierstrass's non-differentiable function, Trans. Amer. Math. Soc. 17 (1916) 301–325.", u: "https://doi.org/10.1090/S0002-9947-1916-1501044-1" },
 { t: "F. Przytycki, M. Urbański, On the Hausdorff dimension of some fractal sets, Studia Math. 93 (1989) 155–186." }
],
controls: [
 { k: "a", label: "Amplitude a", min: 0.3, max: 0.95, step: 0.01, v: 0.5 },
 { k: "b", label: "Integer b", options: [2, 3, 4, 5, 7], v: 3 },
 { k: "mode", label: "Mode", options: ["Zoom", "Isotropic"], v: "Zoom" }
],
sim: {
 init(S) {
  const a = S.p.a, b = +S.p.b;
  const N = Math.min(60, Math.ceil(Math.log(1e-4) / Math.log(a)) + 1);
  const W = (x) => { let s = 0, c = 1, f = 1; for (let n = 0; n < N; n++) { s += c * Math.cos(2 * Math.PI * f * x); c *= a; f *= b; } return s; };
  S.data.W = W; S.data.N = N;
  const M = 1 << 14, v = new Float64Array(M + 1);
  for (let i = 0; i <= M; i++) v[i] = W(i / M);
  const xs = [], ys = [];
  for (let k = 2; k <= 9; k++) {
   const cols = 1 << k, per = M / cols, d = 1 / cols; let cnt = 0;
   for (let c = 0; c < cols; c++) { let lo = Infinity, hi = -Infinity; for (let i = c * per; i <= (c + 1) * per; i++) { if (v[i] < lo) lo = v[i]; if (v[i] > hi) hi = v[i]; } cnt += Math.floor(hi / d) - Math.floor(lo / d) + 1; }
   xs.push(k * Math.LN2); ys.push(Math.log(cnt));
  }
  S.data.bc = { xs, ys, slope: S.U.slope(xs, ys) };
  S.data.full = v;
 },
 frame(S) {
  const { ctx, W: Wd, H, p, U } = S, a = p.a, b = +p.b, W = S.data.W;
  const theory = Math.max(1, 2 + Math.log(a) / Math.log(b));
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, Wd, H);
  const pad = 24, gx = pad, gw = Wd - 2 * pad, gy = pad + 6, gh = H * 0.7 - pad;
  const x0 = 0.2183, s = (S.t * 0.45) % 5, L = Math.pow(b, -s);
  const n = Math.floor(gw);
  const ys = new Float64Array(n + 1);
  let lo = Infinity, hi = -Infinity;
  if (p.mode === 'Zoom') {
   const ya = W(x0 - L / 2), yb = W(x0 + L / 2), sc = Math.pow(a, s);
   for (let i = 0; i <= n; i++) { const u = i / n; const y = (W(x0 - L / 2 + u * L) - (ya + (yb - ya) * u)) / sc; ys[i] = y; if (y < lo) lo = y; if (y > hi) hi = y; }
   const span = Math.max(0.5, hi - lo), mid = (hi + lo) / 2;
   ctx.beginPath(); for (let i = 0; i <= n; i++) { const X = gx + i, Y = gy + gh / 2 - (ys[i] - mid) / span * gh * 0.9; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
   ctx.strokeStyle = '#f2d16b'; ctx.lineWidth = 1.2; ctx.stroke();
   S.say(`Window width ${b}^-${s.toFixed(2)} at x0 = 0.2183, chord removed, vertical divide by a^s = ${sc.toExponential(2)}. Self-affine renormalisation: the shape recurs at integer s. Theory: dim = ${theory.toFixed(3)}; box-count fit ${S.data.bc.slope.toFixed(3)}.`);
  } else {
   for (let i = 0; i <= n; i++) { const y = W(x0 - L / 2 + (i / n) * L); ys[i] = y; if (y < lo) lo = y; if (y > hi) hi = y; }
   const mid = (hi + lo) / 2, side = Math.min(gw, gh);
   const cx = gx + gw / 2, cy = gy + gh / 2;
   ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.strokeRect(cx - side / 2, cy - side / 2, side, side);
   ctx.save(); ctx.beginPath(); ctx.rect(cx - side / 2, cy - side / 2, side, side); ctx.clip();
   ctx.beginPath(); for (let i = 0; i <= n; i++) { const X = cx - side / 2 + i / n * side, Y = cy - (ys[i] - mid) / L * side; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
   ctx.strokeStyle = '#f2d16b'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
   S.say(`Equal-aspect window of width ${b}^-${s.toFixed(2)}: oscillation / width = ${((hi - lo) / L).toFixed(2)} (grows like L^(α−1), α = ${(-Math.log(a) / Math.log(b)).toFixed(3)}). A differentiable function would flatten to a line.`);
  }
  const bc = S.data.bc, iw = Math.min(250, Wd * 0.4), ih = H * 0.2, ix = Wd - iw - 16, iy = H - ih - 26;
  ctx.fillStyle = 'rgba(15,16,22,.85)'; ctx.fillRect(ix - 34, iy - 6, iw + 44, ih + 30);
  const xr = [bc.xs[0], bc.xs[bc.xs.length - 1]], yr = [Math.min(...bc.ys), Math.max(...bc.ys)];
  const P = U.plot(ctx, ix, iy, iw, ih, xr, yr, { xl: 'log(1/δ)', yl: 'log N' });
  ctx.fillStyle = '#8fd3ff'; bc.xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(bc.ys[i]), 3, 0, 7); ctx.fill(); });
  U.text(ctx, `fit ${bc.slope.toFixed(3)}  theory ${theory.toFixed(3)}`, ix + 6, iy + 15, { color: '#fff' });
  U.text(ctx, `W(x) = Σ a^n cos(2π b^n x),  a = ${a}, b = ${b}${a * b <= 1 ? '  (ab ≤ 1: differentiable)' : ''}`, gx, H - 10, { color: 'rgba(255,255,255,.7)' });
 }
}
});
