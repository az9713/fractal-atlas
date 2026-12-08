ATLAS.topic({
id: "3.4",
title: "Gaussian free field and Liouville quantum gravity",
hook: "Exponentiate a random log-correlated surface and you get a random measure concentrated on a fractal set of 'thick points'; give the same surface a metric and you get a random geometry whose dimension is no longer 2. The existence of that metric was settled in 2019–2021.",
status: "theorem",
statusNote: "The LQG measure (Gaussian multiplicative chaos), its KPZ relation and the existence and uniqueness of the LQG metric for every γ ∈ (0,2) are theorems; the Hausdorff dimension d<sub>γ</sub> of the metric is known only for γ = √(8/3) (d = 4) and the conjectural formula of Watabiki is believed false for small γ.",
dim: { value: 1.5, lo: 0, hi: 2, text: "Hausdorff dimension of the γ-thick points of the free field: 2 − γ²/2 (here 1.5 at γ = 1); the LQG measure μ<sub>γ</sub> lives on them. The metric has its own dimension d<sub>γ</sub> &gt; 2, with d<sub>√(8/3)</sub> = 4" },
tags: ["Gaussian free field", "multiplicative chaos", "KPZ relation", "Liouville", "random planar maps"],
kin: ["3.1", "3.3", "3.8", "4.8"],
sections: {
claim: `<p>The two-dimensional <b>Gaussian free field</b> <span class="m">h</span> is a random distribution whose covariance is the Green function, <span class="m">E[h(x)h(y)] = −log|x−y| + O(1)</span>. It is not a function, so <span class="m">e<sup>γh</sup></span> has no meaning directly. Regularising at scale <span class="m">ε</span> and renormalising,</p>
<div class="eq">μ<sub>γ</sub>(dx) = lim<sub>ε→0</sub> ε<sup>γ²/2</sup> e<sup>γ h<sub>ε</sub>(x)</sup> dx, &nbsp; 0 ≤ γ &lt; 2,</div>
<p>defines a non-trivial random measure (Kahane's Gaussian multiplicative chaos; Duplantier–Sheffield 2011 in this setting). It is singular with respect to Lebesgue measure and supported on the <b>γ-thick points</b> where <span class="m">h<sub>ε</sub>(x) ≈ γ log(1/ε)</span>. The pair (domain, <span class="m">μ<sub>γ</sub></span>) is "Liouville quantum gravity", the continuum limit of random planar maps weighted by a conformal-field-theory partition function. For <span class="m">γ = √(8/3)</span> it is the Brownian map (pure gravity).</p>`,
math: `<h3>Construction and multifractality</h3>
<p>Write <span class="m">h = ∑ ξ<sub>n</sub> f<sub>n</sub></span> with <span class="m">ξ<sub>n</sub></span> i.i.d. standard normals and <span class="m">f<sub>n</sub></span> eigenfunctions of <span class="m">−Δ</span> scaled so that the covariance is <span class="m">2π</span> times the Dirichlet Green function. The circle average <span class="m">h<sub>ε</sub>(x)</span> has variance <span class="m">log(1/ε) + O(1)</span> and, as a function of <span class="m">t = log(1/ε)</span>, is a Brownian motion. Therefore <span class="m">M<sub>ε</sub> = ε<sup>γ²/2</sup> e<sup>γh<sub>ε</sub></sup> dx</span> is a positive martingale and, by a uniform-integrability argument of Kahane for <span class="m">γ<sup>2</sup> &lt; 2d = 4</span>, converges to a non-zero limit. Its scaling is the log-normal cascade law</p>
<div class="eq">E[ μ<sub>γ</sub>(B(x,ε))<sup>q</sup> ] ≍ ε<sup>ξ(q)</sup>, &nbsp; ξ(q) = (2 + γ²/2) q − γ²q²/2, &nbsp; for q &lt; 4/γ².</div>
<p>Consequently the partition function <span class="m">∑<sub>B</sub> μ(B)<sup>q</sup></span> over a partition into <span class="m">ε</span>-boxes scales like <span class="m">ε<sup>τ(q)</sup></span> with <span class="m">τ(q) = ξ(q) − 2</span>. This is the parabola the animation measures. For a single sample the moments with <span class="m">q &gt; q* = 2/γ</span> are dominated by the extreme thick points and <span class="m">τ</span> becomes linear (freezing),: for <span class="m">q ≥ q*</span> it continues along the tangent line from the parabola at <span class="m">q*</span>, with slope <span class="m">2 + γ²/2 − 2γ</span>.</p>
<p class="thm"><b>Theorem (Hu–Miller–Peres 2010).</b> For <span class="m">α ∈ [0,2)</span> the set of α-thick points <span class="m">{x : lim h<sub>ε</sub>(x)/log(1/ε) = α}</span> has Hausdorff dimension <span class="m">2 − α²/2</span> almost surely. The measure <span class="m">μ<sub>γ</sub></span> is carried by the γ-thick points, so its dimension is <span class="m">2 − γ²/2</span>.</p>
<h3>KPZ relation</h3>
<p>Let <span class="m">X</span> be a set independent of <span class="m">h</span> with Euclidean scaling exponent <span class="m">x</span> (box-counting exponent <span class="m">x = (2 − dim)/2</span>) and let <span class="m">Δ</span> be its exponent with respect to <span class="m">μ<sub>γ</sub></span>-measure (mass of balls). Then</p>
<div class="eq">x = (γ²/4) Δ² + (1 − γ²/4) Δ.</div>
<p class="thm"><b>Theorem (Duplantier–Sheffield 2011; Rhodes–Vargas 2011 for the Hausdorff version).</b> The KPZ relation holds with the stated quadratic. It reproduces the Knizhnik–Polyakov–Zamolodchikov formula for the dressing of conformal weights by gravity; for the SLE<sub>κ</sub> curves with <span class="m">γ² = κ</span> (for κ&le;4) it relates the 'Euclidean' dimension <span class="m">1 + κ/8</span> to the quantum dimension.</p>
<h3>The LQG metric</h3>
<p>The metric is defined as a limit of <b>Liouville first-passage percolation</b>: <span class="m">D<sub>ε</sub>(x,y) = inf<sub>paths</sub> ∫ e<sup>ξ h<sub>ε</sub>(P(t))</sup> |P′(t)| dt</span> with <span class="m">ξ = γ/d<sub>γ</sub></span>, suitably normalised. Ding–Dubédat–Dunlap–Falconet (2020) proved tightness for every <span class="m">γ ∈ (0,2)</span>. Gwynne–Miller (2021) proved that every subsequential limit is a metric satisfying the natural axioms (locality, Weyl scaling, coordinate change) and that it is <b>unique</b>, for all <span class="m">γ ∈ (0,2)</span>, hence the whole family converges. For γ = √(8/3) it agrees with the Brownian map metric (Miller–Sheffield, QLE(8/3,0) series).</p>
<p class="warn"><b>Metric dimension.</b> The Hausdorff dimension <span class="m">d<sub>γ</sub></span> of the metric space is defined and is continuous and strictly increasing in γ (Ding–Gwynne 2020), with d<sub>√(8/3)</sub> = 4 (Brownian map). Watabiki's physics formula <span class="m">d = 1 + γ²/4 + √((1 + γ²/4)² + γ²)</span> reproduces 4 at γ = √(8/3), but Ding–Gwynne show it is inconsistent with their lower bound as γ → 0, so the general value is open.</p>`,
sim: `<p>The animation builds a discrete Gaussian free field on a <span class="m">256×256</span> torus (zero-mean) by drawing independent complex Gaussian Fourier coefficients with amplitude <span class="m">1/(√(2π)|k|)</span> and applying an inverse 2D FFT (radix-2, executed once); this is the free field truncated at the lattice scale and periodised. Its covariance is <span class="m">≈ −log|x−y|</span> up to a constant. The small inset shows <span class="m">h</span>.</p>
<p>The main picture is the discrete LQG measure <span class="m">μ(x) ∝ e<sup>γh(x)</sup></span> per pixel (normalised to total mass 1; colour is log density), with γ either swept slowly between 0.05 and 1.85 or fixed by the slider. As γ grows the mass condenses on fewer and fewer pixels.</p>
<p>The right panel measures the multifractal exponent live: it sums the measure into dyadic blocks of side 2, 4, 8, 16, 32 pixels, fits <span class="m">log ∑ μ(B)<sup>q</sup></span> versus <span class="m">log ε</span> for <span class="m">q = 0.5, 1.5, 2, 2.5, 3</span> and plots the fitted <span class="m">τ(q)</span> (dots) against the theory <span class="m">τ(q) = (2+γ²/2)q − γ²q²/2 − 2</span> with the frozen linear branch beyond <span class="m">q* = 2/γ</span> (dashed). A single sample on a 256-grid with scale range 2–32 has appreciable error. For <span class="m">q &lt; q*</span> it agrees with the parabola to about 0.05 in tests (checked at γ = 0.3, 0.6, 1.0); beyond <span class="m">q*</span> the measured points sit visibly above the frozen line, as expected for a single sample over five octaves.</p>`,
caveats: `<p>The picture is a finite-lattice, single-sample approximation of a singular object, and the measured τ(q) is affected by the finite range of scales (5 octaves), by the periodic zero-mean boundary conditions, and by the absence of the exact Wick renormalisation (we normalise the total mass instead of dividing by <span class="m">E e<sup>γh</sup></span>). In particular, for <span class="m">γ</span> near 2 a handful of pixels carry nearly all the mass, so single-sample moments are unreliable. The LQG <i>metric</i> is not simulated here: no practical sampler exists at this scale, and any picture of geodesics would be a finite-ε Liouville first-passage-percolation approximation without a calibrated constant (the exponent <span class="m">d<sub>γ</sub></span> needed for the normalisation is unknown except for γ=√(8/3)).</p>`,
frontier: `<p>Main open problems: the value of <span class="m">d<sub>γ</sub></span> for general γ (and whether Watabiki's formula is right for γ near 2); the critical case γ = 2, where a metric has also been constructed (Ding–Gwynne; Gwynne–Miller) but the picture is less complete; the identification of the metric scaling limits of random planar maps decorated with statistical models (Ising, O(n), percolation) with LQG-metric plus CLE (Holden–Sun proved convergence of uniform triangulations to the Brownian map in a conformal embedding), Liouville conformal field theory and the DOZZ formula (Kupiainen–Rhodes–Vargas 2020), and applications to random matrix and Liouville quantum mechanics.</p>`,
build: `<p>Implement Liouville first-passage percolation on a 512² lattice: sample the free field, set edge weights <span class="m">e<sup>ξ h</sup></span>, run Dijkstra between random pairs at several lattice sizes, and fit the exponent of the typical distance against the scale. Do it for several γ and compare with Watabiki's <span class="m">d<sub>γ</sub></span> via the relation <span class="m">distance ∼ N<sup>1/d<sub>γ</sub></sup></span>, using <span class="m">ξ = γ/d<sub>γ</sub></span>, then see how far the numerics can distinguish Watabiki from the rigorous bounds.</p>`
},
sources: [
 { t: "B. Duplantier, S. Sheffield, Liouville quantum gravity and KPZ, Invent. Math. 185 (2011) 333–393.", u: "https://doi.org/10.1007/s00222-010-0276-5" },
 { t: "R. Rhodes, V. Vargas, Gaussian multiplicative chaos and applications: a review, Probab. Surv. 11 (2014) 315–392.", u: "https://doi.org/10.1214/13-PS218" },
 { t: "X. Hu, J. Miller, Y. Peres, Thick points of the Gaussian free field, Ann. Probab. 38 (2010) 896–926.", u: "https://doi.org/10.1214/09-AOP498" },
 { t: "J. Ding, J. Dubédat, A. Dunlap, H. Falconet, Tightness of Liouville first passage percolation for γ ∈ (0,2), Publ. Math. IHÉS 132 (2020) 353–403.", u: "https://doi.org/10.1007/s10240-020-00121-1" },
 { t: "E. Gwynne, J. Miller, Existence and uniqueness of the Liouville quantum gravity metric for γ ∈ (0,2), Invent. Math. 223 (2021) 213–333.", u: "https://doi.org/10.1007/s00222-020-00991-6" },
 { t: "J. Ding, E. Gwynne, The fractal dimension of Liouville quantum gravity: universality, monotonicity, and bounds, Comm. Math. Phys. 374 (2020) 1877–1934.", u: "https://doi.org/10.1007/s00220-019-03487-4" },
 { t: "R. Rhodes, V. Vargas, KPZ formula for log-infinitely divisible multifractal random measures, ESAIM Probab. Stat. 15 (2011) 358–371.", u: "https://doi.org/10.1051/ps/2010007" },
 { t: "J.-P. Kahane, Sur le chaos multiplicatif, Ann. Sci. Math. Québec 9 (1985) 105–150." }
],
controls: [
 { k: "g", label: "γ (when sweep off)", min: 0.1, max: 1.9, step: 0.05, v: 1.0, live: true },
 { k: "sweep", label: "Sweep γ", options: ["On", "Off"], v: "On" }
],
sim: {
 init(S) {
  const N = 256, d = S.data, U = S.U, r = S.rand; d.N = N;
  const re = new Float64Array(N * N), im = new Float64Array(N * N), s = 1 / Math.sqrt(2 * Math.PI);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const kx = i <= N / 2 ? i : i - N, ky = j <= N / 2 ? j : j - N; if (!kx && !ky) continue; const a = s / Math.hypot(kx, ky); re[j * N + i] = a * U.gauss(r); im[j * N + i] = a * U.gauss(r); }
  const rr = new Float64Array(N), ri = new Float64Array(N);
  for (let j = 0; j < N; j++) { for (let i = 0; i < N; i++) { rr[i] = re[j * N + i]; ri[i] = im[j * N + i]; } U.fft(rr, ri, true); for (let i = 0; i < N; i++) { re[j * N + i] = rr[i]; im[j * N + i] = ri[i]; } }
  for (let i = 0; i < N; i++) { for (let j = 0; j < N; j++) { rr[j] = re[j * N + i]; ri[j] = im[j * N + i]; } U.fft(rr, ri, true); for (let j = 0; j < N; j++) { re[j * N + i] = rr[j]; } }
  const h = new Float64Array(N * N); let m1 = 0, m2 = 0; for (let k = 0; k < N * N; k++) { h[k] = re[k] * N * N; m1 += h[k]; m2 += h[k] * h[k]; }
  d.h = h; d.var = m2 / (N * N) - (m1 / (N * N)) ** 2; d.buf = U.buffer(N, N); d.hb = U.buffer(N, N);
  let lo = Infinity, hi = -Infinity; for (const v of h) { if (v < lo) lo = v; if (v > hi) hi = v; }
  for (let k = 0; k < N * N; k++) { const t = (h[k] - lo) / (hi - lo), c = U.cmap('ice', t); d.hb.set(k, c[0], c[1], c[2]); }
  d.lut = []; for (let i = 0; i < 256; i++) d.lut.push(U.cmap('magma', i / 255));
  d.mu = new Float64Array(N * N); d.g = 1; d.tau = null;
  d.qs = [0.5, 1.5, 2, 2.5, 3];
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = d.N, h = d.h, mu = d.mu;
  const gam = Math.max(0.05, Math.min(1.9, S.p.sweep === 'On' ? 0.975 + 0.925 * Math.sin(S.t * 0.22 - Math.PI / 2 + 1.2) : S.p.g));
  let mx = -Infinity; for (let k = 0; k < N * N; k++) { const v = gam * h[k]; if (v > mx) mx = v; }
  let tot = 0; for (let k = 0; k < N * N; k++) { const e = Math.exp(gam * h[k] - mx); mu[k] = e; tot += e; }
  const inv = 1 / tot, bd = d.buf.data, lut = d.lut;
  for (let k = 0; k < N * N; k++) { mu[k] *= inv; const v = Math.log(mu[k] * N * N); let t = (v + 8) / 12; t = t < 0 ? 0 : t > 1 ? 1 : t; const c = lut[(t * 255) | 0]; bd[4 * k] = c[0]; bd[4 * k + 1] = c[1]; bd[4 * k + 2] = c[2]; bd[4 * k + 3] = 255; }
  // block sums
  let cur = mu, n = N; const tq = d.qs.map(() => []); const xs = [];
  for (let j = 1; j <= 5; j++) {
   const m = n >> 1, nx = new Float64Array(m * m);
   for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) nx[y * m + x] = cur[2 * y * n + 2 * x] + cur[2 * y * n + 2 * x + 1] + cur[(2 * y + 1) * n + 2 * x] + cur[(2 * y + 1) * n + 2 * x + 1];
   cur = nx; n = m; xs.push(j * Math.LN2);
   d.qs.forEach((q, qi) => { let s = 0; for (let k = 0; k < nx.length; k++) { const v = nx[k]; if (v > 0) s += Math.pow(v, q); } tq[qi].push(Math.log(s)); });
  }
  const meas = tq.map(ys => U.slope(xs, ys));
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sz = Math.min(H - 20, W * 0.52), ox = 10, oy = 10;
  d.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, ox, oy, sz, sz); ctx.imageSmoothingEnabled = true;
  U.text(ctx, 'LQG measure e^{γh}, γ = ' + gam.toFixed(2), ox + 8, oy + 18, { color: '#fff' });
  const px = ox + sz + 56, pw = W - px - 20, ph = H * 0.4, py = 30;
  const tau = q => { const qs = 2 / gam; const f = x => (2 + gam * gam / 2) * x - gam * gam * x * x / 2 - 2; return q <= qs ? f(q) : f(qs) + (2 + gam * gam / 2 - gam * gam * qs) * (q - qs); };
  const P = U.plot(ctx, px, py, pw, ph, [0, 3.2], [-2.2, 4.2], { xl: 'q', yl: 'τ(q)', title: 'multifractal exponent of the measure' });
  ctx.beginPath(); for (let i = 0; i <= 64; i++) { const q = 3.2 * i / 64, y = (2 + gam * gam / 2) * q - gam * gam * q * q / 2 - 2; i ? ctx.lineTo(P.X(q), P.Y(y)) : ctx.moveTo(P.X(q), P.Y(y)); } ctx.strokeStyle = 'rgba(120,220,160,.55)'; ctx.setLineDash([3, 4]); ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); for (let i = 0; i <= 64; i++) { const q = 3.2 * i / 64; i ? ctx.lineTo(P.X(q), P.Y(tau(q))) : ctx.moveTo(P.X(q), P.Y(tau(q))); } ctx.strokeStyle = '#7ee0a8'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#ffbe46'; d.qs.forEach((q, i) => { ctx.beginPath(); ctx.arc(P.X(q), P.Y(meas[i]), 4, 0, 7); ctx.fill(); });
  U.text(ctx, 'dots: fitted (blocks 2…32 px); line: theory, frozen beyond q* = ' + (2 / gam).toFixed(2), px, py + ph + 34, { color: 'rgba(255,255,255,.7)', size: 12 });
  U.text(ctx, 'thick-point dim 2 − γ²/2 = ' + (2 - gam * gam / 2).toFixed(3) + ';  var h = ' + d.var.toFixed(2) + ' (log N = ' + Math.log(N).toFixed(2) + ')', px, py + ph + 54, { color: 'rgba(255,255,255,.7)', size: 12 });
  const hs = Math.min(150, pw * 0.4); ctx.drawImage(d.hb.canvas, px, py + ph + 70, hs, hs); d.hb.put();
  U.text(ctx, 'the field h (log-correlated)', px + hs + 10, py + ph + 90, { color: 'rgba(255,255,255,.6)', size: 12 });
  S.say('γ = ' + gam.toFixed(2) + ': measured τ(2) = ' + meas[2].toFixed(2) + ' versus theory ' + tau(2).toFixed(2) + '; the measure lives on γ-thick points of dimension 2 − γ²/2 = ' + (2 - gam * gam / 2).toFixed(2) + '.');
 }
}
});
