ATLAS.topic({
id: "9.1",
title: "The fractal boundary of neural network trainability",
hook: "Colour each pair of learning rates by whether gradient descent on a tiny network converges or diverges, and the boundary between the two is a fractal that keeps its intricacy over more than ten decades of zoom. Training is an iterated map, and iterated maps have Julia-like boundaries.",
status: "empirical",
statusNote: "Fractality of the boundary is a numerical observation over many zoom decades (Sohl-Dickstein 2024); no theorem yet establishes its dimension or proves it fractal for any non-trivial network.",
dim: { value: 1.4, approx: true, lo: 1.17, hi: 1.98, text: "box dimension of the boundary, measured 1.17 to 1.98 across configurations (Sohl-Dickstein 2024); about 1.2–1.6 in this toy" },
tags: ["deep learning", "hyperparameters", "gradient descent", "iterated maps", "basin boundary"],
kin: ["2.7", "9.4", "2.6", "9.2"],
sections: {
claim: `<p>Full-batch gradient descent with learning rate <span class="m">η</span> is the iterated map <span class="m">θ<sub>t+1</sub> = F<sub>η</sub>(θ<sub>t</sub>) = θ<sub>t</sub> − η∇L(θ<sub>t</sub>)</span>. For each hyperparameter <span class="m">h</span> (here: separate learning rates for the two layers), the run either converges or diverges. Sohl-Dickstein (2024) rendered this binary outcome over the hyperparameter plane and zoomed into the boundary: in every configuration studied (different nonlinearities, minibatch vs full batch, parameter initializations) the boundary remained intricate across many decades of magnification, with measured box dimensions between about 1.2 and nearly 2.</p>
<p>The analogy with the Mandelbrot set is precise in one respect: both are subsets of a parameter space, defined by whether an iteration started from a fixed initial point stays bounded. It differs in another: the training map is high-dimensional and not holomorphic, so none of the complex-dynamics theorems transfer.</p>`,
math: `<h3>Setting</h3>
<p>Let <span class="m">f(x; W<sub>0</sub>, W<sub>1</sub>) = W<sub>1</sub> tanh(W<sub>0</sub>x)</span> with <span class="m">W<sub>0</sub> ∈ R<sup>n×d</sup></span>, <span class="m">W<sub>1</sub> ∈ R<sup>1×n</sup></span>, and mean squared loss <span class="m">L</span> on a fixed dataset. The hyperparameters are <span class="m">h = (log<sub>10</sub>η<sub>0</sub>, log<sub>10</sub>η<sub>1</sub>)</span>; the training map is</p>
<div class="eq">G<sub>h</sub>(W<sub>0</sub>, W<sub>1</sub>) = (W<sub>0</sub> − η<sub>0</sub>∂<sub>W<sub>0</sub></sub>L, &nbsp;W<sub>1</sub> − η<sub>1</sub>∂<sub>W<sub>1</sub></sub>L),</div>
<p>and the trainable set is <span class="m">T = {h : sup<sub>t</sub> L(G<sub>h</sub><sup>t</sup>(θ<sub>0</sub>)) &lt; ∞}</span> for a fixed initialization <span class="m">θ<sub>0</sub></span>.</p>
<h3>Why a fractal boundary is expected</h3>
<p>Near a minimum with Hessian <span class="m">H</span>, gradient descent is linearly stable iff <span class="m">ηλ<sub>max</sub>(H) &lt; 2</span>: a smooth boundary. The fractal structure arises from the transient: for <span class="m">h</span> near the boundary, the trajectory spends a long time near the edge of stability, where small changes of <span class="m">h</span> change which basin (bounded or escaping) the orbit eventually enters. This is the mechanism of fractal basin boundaries in any smooth nonlinear map with competing attractors (plates 2.7, 2.9): if the boundary contains a chaotic saddle with Lyapunov exponents <span class="m">λ<sub>u</sub> &gt; 0</span> and escape rate <span class="m">κ</span>, its dimension in a 2D slice is, by the Kantz–Grassberger relation, approximately <span class="m">D ≈ 2 − κ/λ<sub>u</sub></span>. Hyperparameter space is not phase space, but the outcome map <span class="m">h ↦ 1<sub>T</sub>(h)</span> inherits the sensitivity because <span class="m">h</span> enters every step of the iteration.</p>
<p class="emp"><b>Empirical result (Sohl-Dickstein 2024).</b> Across experiments, the boundary is fractal over at least 10 decades of scale in some configurations; the box-counting dimension varies with architecture and data, from about 1.17 to 1.98.</p>
<p>The <b>edge of stability</b> phenomenon (Cohen et al. 2021), where training self-organizes so that the sharpness hovers at <span class="m">2/η</span>, means practical training often runs close to this boundary, which is one reason why learning-rate tuning is fragile.</p>`,
sim: `<p>A single-hidden-layer tanh network (input dimension 4, width 8, 8 training points; fixed random data and initialization) is trained by full-batch gradient descent for up to 300 steps for every pixel of the plane of layer-wise learning rates. The plane is computed progressively, a band of rows per frame. Blue shades: converged (brighter = lower final loss); red/orange shades: diverged (brighter = diverged sooner). The program then estimates the box dimension of the boundary pixels in the current view (counting at 4 grid scales).</p>
<p>The <b>Zoom</b> selector magnifies by 1×, 8×, 64× or 512× around a boundary point found automatically in the full view. At each zoom the structure is regenerated by recomputing training runs, not by enlarging pixels; the fact that new structure appears at every magnification is the observation.</p>`,
caveats: `<p>This is a toy (8 parameters per layer times a handful): it shows the mechanism, not the paper's specific dimensions. With 300 steps, points that diverge very late are misclassified as converged; the boundary is therefore approximated from one side. Box-dimension estimates from four scales at a pixel resolution of about 200×130 are rough. The phenomenon is established numerically for small networks; whether it matters for large-scale training (where schedules, Adam and normalization change the map) is open.</p>`,
frontier: `<p>Open questions: is the boundary's dimension predictable from the loss landscape (Hessian spectrum, curvature along the trajectory)? Does it persist for adaptive optimizers and learning-rate warmup, which are designed precisely to avoid the edge? Is there a renormalization explanation for its self-similarity, as for the Feigenbaum cascade (plate 2.10)? Related work on the edge of stability (Cohen et al. 2021; Damian, Nichani, Lee 2023 on self-stabilization) gives local, but not global, theory.</p>`,
build: `<p>Port this to a GPU (one training run per pixel is embarrassingly parallel) and zoom 10<sup>6</sup>× into a boundary point using float64. Then vary one thing at a time (activation function, width, batch size, warmup) and measure the boundary dimension: you will have a map of which design choices smooth the boundary, which is a practically useful result for hyperparameter search.</p>`
},
sources: [
 { t: "J. Sohl-Dickstein, The boundary of neural network trainability is fractal, arXiv:2402.06184 (2024).", u: "https://arxiv.org/abs/2402.06184" },
 { t: "J. M. Cohen, S. Kaur, Y. Li, J. Z. Kolter, A. Talwalkar, Gradient descent on neural networks typically occurs at the edge of stability, ICLR (2021).", u: "https://arxiv.org/abs/2103.00065" },
 { t: "A. Damian, E. Nichani, J. D. Lee, Self-stabilization: the implicit bias of gradient descent at the edge of stability, ICLR (2023).", u: "https://arxiv.org/abs/2209.15594" },
 { t: "S. W. McDonald, C. Grebogi, E. Ott, J. A. Yorke, Fractal basin boundaries, Physica D 17 (1985) 125–153.", u: "https://doi.org/10.1016/0167-2789(85)90001-6" },
 { t: "H. Kantz, P. Grassberger, Repellers, semi-attractors, and long-lived chaotic transients, Physica D 17 (1985) 75–86." }
],
controls: [
 { k: "zoom", label: "Zoom", options: ["1×", "8×", "64×", "512×"], v: "1×" }
],
sim: {
 init(S) {
  const R = S.U.rng(7), d = 4, n = 8, m = 8;
  const X = [], Y = []; for (let i = 0; i < m; i++) { const x = []; for (let j = 0; j < d; j++) x.push(S.U.gauss(R)); X.push(x); Y.push(S.U.gauss(R)); }
  const W0 = [], W1 = []; for (let a = 0; a < n; a++) { const r = []; for (let j = 0; j < d; j++) r.push(S.U.gauss(R) / Math.sqrt(d)); W0.push(r); W1.push(S.U.gauss(R) / Math.sqrt(n)); }
  const bw = Math.min(200, Math.round(S.W / 5)), bh = Math.round(bw * S.H / S.W);
  // view in (log10 eta0, log10 eta1)
  const base = { x0: -2, x1: 2, y0: -2, y1: 2 * bh / bw * 1 + 0 };
  base.y0 = -1.6; base.y1 = base.y0 + 4 * bh / bw;
  Object.assign(S.data, { X, Y, W0, W1, d, n, m, bw, bh, buf: S.U.buffer(bw, bh), row: 0, out: new Float32Array(bw * bh), view: base });
  const z = { '1×': 1, '8×': 8, '64×': 64, '512×': 512 }[S.p.zoom] || 1;
  S.data.zoom = z;
  if (z > 1) { // find boundary point along the diagonal of the base view by bisection
   let lo = -2, hi = 2; const ok = s => S.data.train(s, s + 0.3) < 1e6;
   S.data.train = this._train(S.data);
   if (!ok(lo)) lo = -3; for (let k = 0; k < 40; k++) { const mid = (lo + hi) / 2; if (S.data.train(mid, mid + 0.3) < 1e6) lo = mid; else hi = mid; }
   const c = [(lo + hi) / 2, (lo + hi) / 2 + 0.3], wx = 4 / z, wy = wx * bh / bw;
   S.data.view = { x0: c[0] - wx / 2, x1: c[0] + wx / 2, y0: c[1] - wy / 2, y1: c[1] + wy / 2 };
  }
  S.data.train = this._train(S.data);
 },
 _train(D) {
  return (le0, le1) => {
   const e0 = Math.pow(10, le0), e1 = Math.pow(10, le1), { X, Y, d, n, m } = D;
   const W0 = D.W0.map(r => r.slice()), W1 = D.W1.slice(); const H = new Float64Array(n), G0 = W0.map(r => r.map(() => 0)), G1 = new Float64Array(n);
   let L = 0;
   for (let t = 0; t < 300; t++) {
    L = 0; for (let a = 0; a < n; a++) { G1[a] = 0; for (let j = 0; j < d; j++) G0[a][j] = 0; }
    for (let i = 0; i < m; i++) { const x = X[i]; let f = 0; for (let a = 0; a < n; a++) { let s = 0; for (let j = 0; j < d; j++) s += W0[a][j] * x[j]; H[a] = Math.tanh(s); f += W1[a] * H[a]; }
     const r = f - Y[i]; L += r * r / m; const g = 2 * r / m;
     for (let a = 0; a < n; a++) { G1[a] += g * H[a]; const gh = g * W1[a] * (1 - H[a] * H[a]); for (let j = 0; j < d; j++) G0[a][j] += gh * x[j]; } }
    if (!(L < 1e6)) return 1e9 + (300 - t); // diverged: encode speed
    for (let a = 0; a < n; a++) { W1[a] -= e1 * G1[a]; for (let j = 0; j < d; j++) W0[a][j] -= e0 * G0[a][j]; }
   }
   return L;
  };
 },
 frame(S) {
  const D = S.data, U = S.U, { bw, bh, view } = D; const t0 = performance.now();
  D.col = D.col || 0;
  while (D.row < bh && performance.now() - t0 < 10) {
   const j = D.row, i = D.col, le1 = view.y1 - (j + .5) / bh * (view.y1 - view.y0), le0 = view.x0 + (i + .5) / bw * (view.x1 - view.x0);
   const L = D.train(le0, le1); D.out[j * bw + i] = L;
   const c = L >= 1e9 ? U.cmap('fire', 0.35 + 0.65 * (L - 1e9) / 300) : U.cmap('ice', U.clamp(0.3 + 0.07 * -Math.log10(L + 1e-12), 0.2, 1));
   D.buf.set(j * bw + i, c[0], c[1], c[2]);
   if (++D.col >= bw) { D.col = 0; D.row++; }
  }
  D.buf.draw(S, false);
  const ctx = S.ctx;
  U.text(ctx, `log₁₀ η₀ (hidden layer): ${view.x0.toFixed(3)} → ${view.x1.toFixed(3)}`, 12, S.H - 12, { color: '#fff', size: 12 });
  ctx.save(); ctx.translate(S.W - 10, S.H / 2); ctx.rotate(-Math.PI / 2); U.text(ctx, `log₁₀ η₁ (output layer): ${view.y0.toFixed(3)} → ${view.y1.toFixed(3)}`, 0, 0, { color: '#fff', size: 12, align: 'center' }); ctx.restore();
  if (D.row >= bh && !D.dim) {
   const B = new Uint8Array(bw * bh); for (let j = 1; j < bh - 1; j++) for (let i = 1; i < bw - 1; i++) { const k = j * bw + i, a = D.out[k] >= 1e9; if ((D.out[k + 1] >= 1e9) !== a || (D.out[k + bw] >= 1e9) !== a) B[k] = 1; }
   const xs = [], ys = []; for (const e of [2, 4, 8, 16]) { let c = 0; for (let y = 0; y < bh; y += e) for (let x = 0; x < bw; x += e) { let h = 0; for (let yy = y; yy < Math.min(bh, y + e) && !h; yy++) for (let xx = x; xx < Math.min(bw, x + e); xx++) if (B[yy * bw + xx]) { h = 1; break; } c += h; } xs.push(Math.log(1 / e)); ys.push(Math.log(Math.max(1, c))); }
   D.dim = U.slope(xs, ys);
  }
  S.say(D.row < bh ? `Training ${bw * bh} networks: row ${D.row} of ${bh} (zoom ${D.zoom}×).` : `Zoom ${D.zoom}×. Blue: training converged; red: diverged (brighter = sooner). Box-count dimension of the boundary in this view ≈ ${D.dim.toFixed(2)} (4 scales; rough).`);
  if (D.row >= bh) return false;
 }
}
});
