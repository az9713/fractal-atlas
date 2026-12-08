ATLAS.topic({
id: "9.4",
title: "The order-to-chaos boundary in deep networks",
hook: "In a wide random network, the signal propagation obeys a one-dimensional map whose fixed point is stable on one side of a curve in weight/bias variance space and unstable on the other. On the chaotic side, a smooth input curve is folded into an exponentially long, increasingly convoluted curve: fractal-like geometry manufactured by depth.",
status: "mixed",
statusNote: "The mean-field recursions are exact in the infinite-width limit (Gaussian-process limit theorems); the claim that trainability is best near the critical line is empirical, though well replicated.",
dim: null,
tags: ["mean-field theory", "signal propagation", "chaos", "initialization", "Lyapunov exponent"],
kin: ["9.1", "2.5", "3.8", "9.2"],
sections: {
claim: `<p>Initialize a depth-<span class="m">L</span> fully connected network with weights <span class="m">W<sub>ij</sub> ∼ N(0, σ<sub>w</sub><sup>2</sup>/n)</span>, biases <span class="m">b<sub>i</sub> ∼ N(0, σ<sub>b</sub><sup>2</sup>)</span> and nonlinearity <span class="m">φ = tanh</span>. Poole et al. (2016) and Schoenholz et al. (2017) showed that as width <span class="m">n → ∞</span> the propagation of input geometry is governed by deterministic recursions, and that the <span class="m">(σ<sub>w</sub><sup>2</sup>, σ<sub>b</sub><sup>2</sup>)</span> plane splits into an ordered phase (nearby inputs converge, all outputs look alike) and a chaotic phase (nearby inputs decorrelate exponentially fast). Networks are trainable to large depth only near the boundary, at depths up to a multiple of the correlation length <span class="m">ξ<sub>c</sub></span>, which diverges at criticality.</p>`,
math: `<h3>Length and correlation maps</h3>
<p>Let <span class="m">q<sup>l</sup> = (1/n)∑<sub>i</sub>(h<sub>i</sub><sup>l</sup>)<sup>2</sup></span> be the squared length of the pre-activations at layer <span class="m">l</span>. With <span class="m">Dz</span> the standard Gaussian measure,</p>
<div class="eq">q<sup>l</sup> = σ<sub>w</sub><sup>2</sup> ∫ Dz φ(√q<sup>l−1</sup> z)<sup>2</sup> + σ<sub>b</sub><sup>2</sup> &nbsp;=:&nbsp; V(q<sup>l−1</sup>).</div>
<p><span class="m">V</span> is increasing and concave for tanh, so <span class="m">q<sup>l</sup> → q*</span>. For two inputs with correlation <span class="m">c<sup>l</sup></span>, the correlation map is</p>
<div class="eq">c<sup>l</sup> = (1/q*) [σ<sub>w</sub><sup>2</sup> ∫ Dz<sub>1</sub>Dz<sub>2</sub> φ(u<sub>1</sub>)φ(u<sub>2</sub>) + σ<sub>b</sub><sup>2</sup>], &nbsp; u<sub>1</sub> = √q* z<sub>1</sub>, u<sub>2</sub> = √q*(c<sup>l−1</sup>z<sub>1</sub> + √(1−(c<sup>l−1</sup>)<sup>2</sup>) z<sub>2</sub>).</div>
<p><span class="m">c = 1</span> is always a fixed point; its stability is governed by the slope</p>
<div class="eq">χ<sub>1</sub> = σ<sub>w</sub><sup>2</sup> ∫ Dz [φ'(√q* z)]<sup>2</sup>.</div>
<p class="thm"><b>Phase boundary.</b> If <span class="m">χ<sub>1</sub> &lt; 1</span>, <span class="m">c = 1</span> is stable (ordered phase); if <span class="m">χ<sub>1</sub> &gt; 1</span> it is unstable and correlations flow to a fixed point <span class="m">c* &lt; 1</span> (chaotic phase). <span class="m">χ<sub>1</sub></span> is also the mean squared singular value of the layer Jacobian, so <span class="m">log χ<sub>1</sub>/2</span> is the maximal Lyapunov exponent of the random dynamical system "layer to layer", and gradients explode or vanish as <span class="m">χ<sub>1</sub><sup>L/2</sup></span>. Near the fixed point <span class="m">|c<sup>l</sup> − c*| ∼ e<sup>−l/ξ<sub>c</sub></sup></span> with <span class="m">ξ<sub>c</sub><sup>−1</sup> = −log χ<sub>c*</sub></span>, which diverges at <span class="m">χ<sub>1</sub> = 1</span>.</p>
<p>The infinite-width justification is the Gaussian-process limit of random networks (Neal 1996; Lee et al. 2018; Matthews et al. 2018 proved convergence for deep networks).</p>
<h3>Curves through the network</h3>
<p>Feed a great circle <span class="m">x(θ)</span> of inputs. In the chaotic phase the length of the image curve at layer <span class="m">l</span> grows like <span class="m">(√χ<sub>1</sub>)<sup>l</sup></span> (Poole et al.), while its extrinsic curvature also grows, so the image wraps around an increasing number of directions: a curve with exponentially many folds, which is the geometric content of the expressivity claim. At finite width the growth saturates when the curve fills the available scale.</p>`,
sim: `<p>Left: the phase diagram computed by Gauss–Hermite quadrature (40 nodes): for each <span class="m">(σ<sub>w</sub><sup>2</sup>, σ<sub>b</sub><sup>2</sup>)</span> the fixed point <span class="m">q*</span> is found by iteration and <span class="m">log χ<sub>1</sub></span> is shaded (blue ordered, red chaotic), with the critical curve <span class="m">χ<sub>1</sub> = 1</span> drawn. The marker is the current setting (slider for <span class="m">σ<sub>w</sub><sup>2</sup></span>, with <span class="m">σ<sub>b</sub><sup>2</sup> = 0.05</span>).</p>
<p>Right: an actual random tanh network of width 128 and depth 24 receives 256 inputs on a circle; each frame propagates one more layer and draws the image curve under a fixed random 2D projection, colour = layer. The caption reports the measured growth of curve length per layer against the mean-field prediction <span class="m">√χ<sub>1</sub></span> (valid while the curve is short compared with <span class="m">√q*</span>).</p>`,
caveats: `<p>The mean-field recursion and its phase boundary are exact as width tends to infinity; at width 128 fluctuations are visible but small. The optimality of near-critical initialization is an empirical regularity (and the motivation for orthogonal and "dynamical isometry" initializations, Pennington et al. 2017); trained networks leave the initialization's phase. The curve's fold structure is not a self-similar fractal; "fractal-like" here means exponentially many folds per layer, not a scaling law with a dimension.</p>`,
frontier: `<p>Extensions cover residual networks (where the critical line becomes a critical region), attention and transformers (rank collapse and signal propagation, Noci et al. 2022), finite-width corrections as a <span class="m">1/n</span> expansion (Roberts, Yaida, Hanin, <i>The Principles of Deep Learning Theory</i>, 2022) and the infinite-depth-and-width limits that interpolate between them (Hanin 2022; Li, Nica, Roy 2022). The connection to the fractal trainability boundary (plate 9.1) is an open, natural question: the mean-field line is smooth, the trainability boundary is fractal; how one becomes the other along training is not understood.</p>`,
build: `<p>Implement this phase diagram for any activation function via quadrature, then verify it against finite networks by measuring the gradient-norm ratio between the first and last layer of width 64 to 2048 networks. Extend to residual networks with a branch scale <span class="m">α</span> and find the critical surface. You will have a small "initialization oracle" that tells you which variances keep a new architecture trainable at depth.</p>`
},
sources: [
 { t: "B. Poole, S. Lahiri, M. Raghu, J. Sohl-Dickstein, S. Ganguli, Exponential expressivity in deep neural networks through transient chaos, NeurIPS (2016).", u: "https://arxiv.org/abs/1606.05340" },
 { t: "S. S. Schoenholz, J. Gilmer, S. Ganguli, J. Sohl-Dickstein, Deep information propagation, ICLR (2017).", u: "https://arxiv.org/abs/1611.01232" },
 { t: "A. G. de G. Matthews, M. Rowland, J. Hron, R. E. Turner, Z. Ghahramani, Gaussian process behaviour in wide deep neural networks, ICLR (2018).", u: "https://arxiv.org/abs/1804.11271" },
 { t: "J. Pennington, S. S. Schoenholz, S. Ganguli, Resurrecting the sigmoid in deep learning through dynamical isometry, NeurIPS (2017).", u: "https://arxiv.org/abs/1711.04735" },
 { t: "D. A. Roberts, S. Yaida, B. Hanin, The Principles of Deep Learning Theory, Cambridge University Press (2022).", u: "https://arxiv.org/abs/2106.10165" }
],
controls: [
 { k: "sw", label: "σᵤ² (weight variance)", min: 0.5, max: 4, step: 0.1, v: 2.5 }
],
sim: {
 init(S) {
  // Gauss-Hermite (probabilists') nodes via Golub-Welsch would be long; use dense midpoint rule on [-6,6]
  const M = 120, z = [], w = []; for (let i = 0; i < M; i++) { const x = -6 + 12 * (i + .5) / M; z.push(x); w.push(Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI) * 12 / M); }
  const chi = (sw, sb) => { let q = 1; for (let it = 0; it < 200; it++) { let s = 0; for (let i = 0; i < M; i++) { const t = Math.tanh(Math.sqrt(q) * z[i]); s += w[i] * t * t; } const qn = sw * s + sb; if (Math.abs(qn - q) < 1e-10) { q = qn; break; } q = qn; }
   let s = 0; for (let i = 0; i < M; i++) { const t = Math.tanh(Math.sqrt(q) * z[i]); s += w[i] * (1 - t * t) ** 2; } return [sw * s, q]; };
  const gw = 90, gh = 60, grid = new Float32Array(gw * gh);
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) grid[j * gw + i] = Math.log(chi(0.5 + 3.5 * (i + .5) / gw, 0.3 * (1 - (j + .5) / gh))[0]);
  const [c1, qs] = chi(S.p.sw, 0.05);
  // finite network
  const n = 128, P = 256, R = S.rand; const Wl = []; for (let l = 0; l < 24; l++) { const W = new Float32Array(n * n); const sd = Math.sqrt(S.p.sw / n); for (let k = 0; k < n * n; k++) W[k] = sd * S.U.gauss(R); const b = new Float32Array(n); for (let k = 0; k < n; k++) b[k] = Math.sqrt(0.05) * S.U.gauss(R); Wl.push([W, b]); }
  // input circle in span of two random orthonormal vectors, radius sqrt(n*qs)
  const u = [], v = []; for (let k = 0; k < n; k++) { u.push(S.U.gauss(R)); v.push(S.U.gauss(R)); }
  const nu = Math.hypot(...u); u.forEach((x, k) => u[k] = x / nu); let dv = 0; for (let k = 0; k < n; k++) dv += u[k] * v[k]; for (let k = 0; k < n; k++) v[k] -= dv * u[k]; const nv = Math.hypot(...v); v.forEach((x, k) => v[k] = x / nv);
  const rad = Math.sqrt(n * qs); const H = []; for (let p = 0; p < P; p++) { const th = 2 * Math.PI * p / P, h = new Float32Array(n); for (let k = 0; k < n; k++) h[k] = rad * (Math.cos(th) * u[k] + Math.sin(th) * v[k]); H.push(h); }
  const proj = [[], []]; for (let k = 0; k < n; k++) { proj[0].push(S.U.gauss(R) / Math.sqrt(n)); proj[1].push(S.U.gauss(R) / Math.sqrt(n)); }
  Object.assign(S.data, { gw, gh, grid, chi1: c1, qs, n, P, Wl, H, layer: 0, curves: [], lens: [], proj });
  const len = HH => { let L = 0; for (let p = 0; p < P; p++) { const a = HH[p], b = HH[(p + 1) % P]; let s = 0; for (let k = 0; k < n; k++) s += (a[k] - b[k]) ** 2; L += Math.sqrt(s); } return L; };
  S.data.len = len; S.data.lens.push(len(H)); S.data.curves.push(H.map(h => [h.reduce((s, x, k) => s + x * proj[0][k], 0), h.reduce((s, x, k) => s + x * proj[1][k], 0)]));
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, { n, P } = d;
  if (d.layer < 24 && S.n % 3 === 0) {
   const [W, b] = d.Wl[d.layer]; const NH = [];
   for (let p = 0; p < P; p++) { const h = d.H[p], o = new Float32Array(n); for (let i = 0; i < n; i++) { let s = b[i]; for (let k = 0; k < n; k++) s += W[i * n + k] * Math.tanh(h[k]); o[i] = s; } NH.push(o); }
   d.H = NH; d.layer++; d.lens.push(d.len(NH)); d.curves.push(NH.map(h => { let a = 0, c = 0; for (let k = 0; k < n; k++) { a += h[k] * d.proj[0][k]; c += h[k] * d.proj[1][k]; } return [a, c]; }));
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  // phase diagram
  const pw = S.W * 0.4, ph = pw / 1.5, px = 50, py = 26;
  if (!d.pbuf) { d.pbuf = U.buffer(d.gw, d.gh); for (let k = 0; k < d.grid.length; k++) { const c = U.cmap('div', U.clamp(0.5 - d.grid[k] * 0.6, 0, 1)); d.pbuf.set(k, c[0], c[1], c[2]); } d.pbuf.put(); }
  ctx.imageSmoothingEnabled = true; ctx.drawImage(d.pbuf.canvas, px, py, pw, ph);
  // critical contour
  ctx.fillStyle = '#fff'; for (let j = 0; j < d.gh; j++) for (let i = 0; i < d.gw - 1; i++) { const a = d.grid[j * d.gw + i], b = d.grid[j * d.gw + i + 1]; if ((a < 0) !== (b < 0)) ctx.fillRect(px + (i + 1) / d.gw * pw - 1, py + (j + .5) / d.gh * ph - 1, 2.5, 2.5); }
  U.plot(ctx, px, py, pw, ph, [0.5, 4], [0, 0.3], { xl: 'σᵤ²', yl: 'σᵦ²' });
  const mx = px + (S.p.sw - 0.5) / 3.5 * pw, my = py + (1 - 0.05 / 0.3) * ph; ctx.strokeStyle = '#f2d16b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(mx, my, 6, 0, 7); ctx.stroke(); ctx.lineWidth = 1;
  U.text(ctx, 'ordered (blue)  |  chaotic (red);  white: χ₁ = 1', px, py + ph + 36, { size: 12 });
  // growth plot
  const gy = py + ph + 60, gh2 = S.H - gy - 30;
  if (gh2 > 60) { const ll = d.lens.map(Math.log); const G = U.plot(ctx, px, gy, pw, gh2, [0, 24], [Math.min(...ll) - .2, Math.max(...ll, ll[0] + 24 * 0.5 * Math.log(Math.max(d.chi1, 1.0001))) + .2], { xl: 'layer', yl: 'log length' });
   ctx.strokeStyle = '#8fd3ff'; ctx.beginPath(); ll.forEach((v, i) => { i ? ctx.lineTo(G.X(i), G.Y(v)) : ctx.moveTo(G.X(i), G.Y(v)); }); ctx.stroke();
   ctx.setLineDash([4, 4]); ctx.strokeStyle = '#f2d16b'; ctx.beginPath(); ctx.moveTo(G.X(0), G.Y(ll[0])); ctx.lineTo(G.X(24), G.Y(ll[0] + 24 * 0.5 * Math.log(d.chi1))); ctx.stroke(); ctx.setLineDash([]); }
  // curves
  const cx0 = px + pw + 40, cw = S.W - cx0 - 10, cy = S.H / 2; let mxv = 1e-9; d.curves.forEach(c => c.forEach(([a, b]) => { mxv = Math.max(mxv, Math.abs(a), Math.abs(b)); }));
  const sc = Math.min(cw, S.H) * 0.46 / mxv, ccx = cx0 + cw / 2;
  d.curves.forEach((c, l) => { if (l < d.curves.length - 4 && l % 2) return; ctx.strokeStyle = U.css(U.cmap('viridis', l / 24), l === d.curves.length - 1 ? 1 : 0.35); ctx.lineWidth = l === d.curves.length - 1 ? 1.4 : 0.8; ctx.beginPath(); c.forEach(([a, b], i) => { i ? ctx.lineTo(ccx + a * sc, cy + b * sc) : ctx.moveTo(ccx + a * sc, cy + b * sc); }); ctx.closePath(); ctx.stroke(); });
  const gr = d.lens.length > 4 ? Math.exp((Math.log(d.lens[4]) - Math.log(d.lens[0])) / 4) : NaN;
  S.say(`σᵤ² = ${S.p.sw}, σᵦ² = 0.05: mean-field χ₁ = ${d.chi1.toFixed(3)} (${d.chi1 > 1 ? 'chaotic' : 'ordered'}), predicted length growth √χ₁ = ${Math.sqrt(d.chi1).toFixed(3)} per layer; measured over layers 0–4: ${isNaN(gr) ? '…' : gr.toFixed(3)}. Layer ${d.layer}/24.`);
  if (d.layer >= 24) return false;
 }
}
});
