ATLAS.topic({
id: "12.3",
title: "Rain: showers within storms",
hook: "Rain is not spread evenly. A storm has heavy cells, the cells have downpour cores, and the cores have bursts a few seconds long. Cascade models describe this nesting with one parameter.",
verdict: { answer: "partly", text: "The outlines of rain and cloud areas have a perimeter dimension of about 1.35 over areas from about 1 to 1,000,000 km², about three decades in length (Lovejoy 1982). Rain intensity is intermittent over many scales and multiplicative-cascade models fit it, but time and space scaling ranges have breaks and the multifractal descriptions differ among data sets, so the evidence is partial." },
status: "empirical",
statusNote: "Lovejoy's area–perimeter result (1982) is a measured empirical law; the multiplicative-cascade description of rain is a widely used model with documented scaling breaks (Fraedrich and Larnder 1993) and no first-principles derivation.",
dim: { value: 1.35, approx: true, text: "Perimeter (contour) dimension of rain and cloud areas, about 1.35, from the area–perimeter relation P ∝ A<sup>D/2</sup> (Lovejoy 1982)." },
tags: ["rainfall", "multifractal", "cascade", "intermittency", "area-perimeter"],
kin: ["7.3", "12.4", "3.7"],
sections: {
plain: `<p>Look at a weather radar map of a storm. The rain is not a smooth blob. There are big bands, within them cells of heavy rain, and within the cells small cores of very heavy rain. If you stood in one spot with a rain gauge, you would see the same thing in time: long dry spells, drizzle, then bursts of downpour that last minutes, and within those, seconds of extreme intensity. We say rain is <i>intermittent</i>: most of the rain falls in a small fraction of the space and time.</p>
<p>In 1982 the meteorologist Shaun Lovejoy measured the outlines of rain areas and cloud areas on radar and satellite pictures, from small patches of about one square kilometre up to areas of a million square kilometres. He found that the longer the area, the more wrinkled its outline, following a power law. In geometric terms the outline behaves like a curve of dimension about 1.35, over a range of sizes of three powers of ten. That is more than the typical fractal measurement in this atlas.</p>
<p>A way to make such nested bursts is a <i>cascade</i>. Start with a big square of average rain. Split it into four squares and multiply each by a random factor around one, some bigger, some smaller. Split those into four again and multiply again. After seven rounds you get a field with extreme peaks and large nearly dry areas. The only knob is how large the random factors are. This is the cascade model of rain, introduced into hydrology in the 1980s.</p>
<p>It is a model, not a law of nature: real rain has regimes, with scaling breaking at certain scales (for example, between hours and days), and the numbers differ from storm to storm.</p>
<p>The animation shows a model rain field with seven cascade levels that evolve in time, with fine scales changing faster than coarse ones. You choose the size of the multipliers and the rain threshold. It plots the rain at one point (intermittent bursts) and counts boxes along the edge of the rainy area.</p>`,
claim: `<p>Claims: (1) the perimeter <span class="m">P</span> of rain and cloud areas scales with area <span class="m">A</span> as <span class="m">P ∝ A<sup>D/2</sup></span> with <span class="m">D ≈ 1.35</span> over areas from about 1 to <span class="m">10<sup>6</sup></span> km² (Lovejoy 1982); (2) rain-rate fields are multiscaling: the moments of the field at resolution <span class="m">λ</span> scale as <span class="m">⟨R<sub>λ</sub><sup>q</sup>⟩ ∝ λ<sup>K(q)</sup></span> with a non-linear <span class="m">K(q)</span>, as produced by multiplicative cascades; (3) the scaling holds in space and in time in limited ranges, with documented breaks.</p>`,
math: `<h3>Area–perimeter relation</h3>
<p>For a family of shapes with fractal boundaries of dimension <span class="m">D</span> and linear size <span class="m">ℓ</span>, <span class="m">A ∝ ℓ²</span> and <span class="m">P ∝ ℓ<sup>D</sup></span>, hence</p>
<div class="eq">P ∝ A<sup>D/2</sup> (Lovejoy 1982; Mandelbrot 1982).</div>
<p>Lovejoy found <span class="m">D ≈ 1.35</span> for rain and cloud areas over about six orders of magnitude in area, using radar and satellite data. A circle gives <span class="m">D = 1</span>; the Brownian-motion frontier <span class="m">4/3</span> (Mandelbrot's conjecture, proved by Lawler–Schramm–Werner 2001), which is close to 1.35. Whether the closeness is more than a coincidence is not established.</p>
<h3>Multiplicative cascades</h3>
<p>Divide the unit square into <span class="m">4<sup>n</sup></span> cells (<span class="m">n</span> levels). At each level multiply each cell by an independent positive random weight <span class="m">W</span> with <span class="m">E[W] = 1</span>. The field at level <span class="m">n</span> is the product <span class="m">R = ∏<sub>l=1</sub><sup>n</sup> W<sub>l</sub></span>. For a lognormal cascade, <span class="m">W = exp(σ g − σ²/2)</span> with <span class="m">g ~ N(0,1)</span>, and the moments are</p>
<div class="eq">E[R<sup>q</sup>] = exp(n σ² q(q − 1)/2) = λ<sup>K(q)</sup>, λ = 2<sup>n</sup>, K(q) = σ² q(q − 1) / (2 ln 2).</div>
<p>The dimension of the set where <span class="m">R</span> exceeds a high threshold, and the codimension <span class="m">c(γ) = max<sub>q</sub>(qγ − K(q))</span>, follow from this <span class="m">K(q)</span> (Schertzer and Lovejoy 1987). In this convention <span class="m">λ = 2<sup>n</sup></span> is the linear resolution after <span class="m">n</span> halvings. For a lognormal cascade <span class="m">c(γ) = (γ + C<sub>1</sub>)²/(4C<sub>1</sub>)</span> with <span class="m">C<sub>1</sub> = K'(1) = σ²/(2 ln 2)</span>; the codimension of the set where <span class="m">R &gt; λ<sup>γ</sup></span> is <span class="m">c(γ)</span> and its fractal dimension is <span class="m">2 − c(γ)</span>. The intermittency parameter <span class="m">C<sub>1</sub></span> measures how concentrated the rain is.</p>
<h3>Real data</h3>
<p>Rainfall measured by radar, rain gauges and disdrometers shows multifractal scaling in various ranges: Gupta and Waymire (1993) analysed mesoscale rainfall as a random cascade, Deidda (2000) built a space-time cascade for downscaling, and Fraedrich and Larnder (1993) found scaling regimes separated by breaks in composite rainfall time series. A single universal exponent for rain does not exist.</p>`,
sim: `<p>A <b>model</b> rain field on a 128 × 128 grid with 7 cascade levels (cells of 128, 64, …, 2 pixels). At each level every cell has a Gaussian variable <span class="m">g</span> that evolves by an Ornstein–Uhlenbeck (AR(1)) process with correlation time <span class="m">12 × 0.6<sup>l</sup></span> seconds (finest levels change fastest, coarse levels slowest). Rain rate is <span class="m">R = exp(σ ∑<sub>l</sub> g<sub>l</sub> − 7σ²/2)</span>, so the mean of R is 1 for every σ. Colour shows <span class="m">log R</span>; pixels where R exceeds the <b>Threshold</b> (in units of the mean rain rate) are outlined. This evolves by the stochastic process described, <i>not</i> by atmospheric dynamics.</p>
<p>Top right: the rain rate at the marked pixel over the last 25 s, a time series of bursts. Bottom right: a box count of the boundary of the raining region (pixels at the edge of R &gt; threshold) with boxes of 2 to 32 pixels, recomputed every few frames, with the fitted slope printed next to Lovejoy's observed 1.35. The value for the model is not tuned to match it: it is simply what this cascade gives, and varies with σ and threshold.</p>`,
caveats: `<p>The cascade is a statistical model, not physics. Real rain fields are advected and organised by storm dynamics; the dimension 1.35 comes from the measurements of Lovejoy (1982) and is also close to the value 4/3 that appears for many random curves, so it is not by itself strong evidence of a cascade. Rain thresholds in radar images, instrument resolution and the definition of an "area" influence the perimeter estimates; later work found that the area–perimeter exponent is not constant over all scales. Scaling in rain time series has breaks (Fraedrich and Larnder 1993).</p>`,
frontier: `<p>Current work refines multifractal rainfall models with universal multifractal parameters, studies how scaling breaks relate to storm dynamics and to the sizes of weather systems, and uses cascades and machine learning for downscaling coarse climate-model rainfall to the fine scales needed for floods. Extreme-rain statistics under climate change are a major application area.</p>`,
build: `<p>Take a year of one-minute rain-gauge data from a public archive and compute the moment-scaling function <span class="m">K(q)</span> by aggregating over durations from 1 minute to several hours. Fit a lognormal and a universal multifractal form, and mark the duration at which the straight lines break. That break is part of the truth about rain that the simple cascade omits.</p>`,
uses: `<p>Verifiable use: <b>stochastic rainfall models and downscaling in hydrology</b>. Multiplicative cascades are used in research and some design studies to disaggregate coarse rainfall data to fine time scales for flood and drainage modelling (see Gupta and Waymire 1993; Deidda 2000). I could not verify that a design code or standard requires them; engineering design commonly relies on empirical intensity–duration–frequency curves.</p>`
},
sources: [
 { t: "S. Lovejoy, Area-perimeter relation for rain and cloud areas, Science 216 (1982) 185–187.", u: "https://doi.org/10.1126/science.216.4542.185" },
 { t: "D. Schertzer, S. Lovejoy, Physical modeling and analysis of rain and clouds by anisotropic scaling multiplicative processes, J. Geophys. Res. 92 (1987) 9693–9714." },
 { t: "V. K. Gupta, E. C. Waymire, A statistical analysis of mesoscale rainfall as a random cascade, J. Appl. Meteorol. 32 (1993) 251–267." },
 { t: "K. Fraedrich, C. Larnder, Scaling regimes of composite rainfall time series, Tellus A 45 (1993) 289–298." },
 { t: "R. Deidda, Rainfall downscaling in a space-time multifractal framework, Water Resour. Res. 36 (2000) 1779–1794." },
 { t: "G. F. Lawler, O. Schramm, W. Werner, The dimension of the planar Brownian frontier is 4/3, Math. Res. Lett. 8 (2001) 401–411." }
],
controls: [
 { k: "sig", label: "Intermittency σ", min: 0.2, max: 0.8, step: 0.05, v: 0.45 },
 { k: "thr", label: "Rain threshold (× mean)", min: 0.5, max: 4, step: 0.5, v: 1.5 }
],
sim: {
 init(S) {
  const d = S.data, L = 7; d.L = L; d.g = []; d.tau = [];
  for (let l = 0; l < L; l++) { const n = 1 << l; const a = new Float32Array(n * n); for (let i = 0; i < a.length; i++) a[i] = U_gauss(S); d.g.push(a); d.tau.push(12 * Math.pow(0.6, l)); }
  function U_gauss(S) { return S.U.gauss(S.rand); }
  d.buf = S.U.buffer(128, 128); d.ts = []; d.px = 40 + Math.floor(S.rand() * 48); d.py = 40 + Math.floor(S.rand() * 48); d.slope = NaN; d.bc = null; d.fld = new Float32Array(128 * 128);
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, L = d.L, sig = p.sig, dt = Math.max(0.004, Math.min(0.05, S.dt > 0 ? S.dt : 0.016));
  for (let l = 0; l < L; l++) { const a = d.g[l], k = Math.exp(-dt / d.tau[l]), s = Math.sqrt(1 - k * k); for (let i = 0; i < a.length; i++) a[i] = a[i] * k + s * U.gauss(S.rand); }
  const f = d.fld, N = 128, corr = L * sig * sig / 2;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let s = 0; for (let l = 0; l < L; l++) { const n = 1 << l, sh = 7 - l; s += d.g[l][(y >> sh) * n + (x >> sh)]; } f[y * N + x] = Math.exp(sig * s - corr); }
  const B = d.buf.data, thr = p.thr; const mask = new Uint8Array(N * N);
  for (let i = 0; i < N * N; i++) { const v = f[i]; const t = U.clamp((Math.log(v) + 3) / 6, 0, 1); const c = U.cmap('ice', t); const k = i * 4; B[k] = c[0]; B[k + 1] = c[1]; B[k + 2] = c[2]; B[k + 3] = 255; mask[i] = v > thr ? 1 : 0; }
  const edge = [];
  for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) { const i = y * N + x; if (mask[i] && (!mask[i - 1] || !mask[i + 1] || !mask[i - N] || !mask[i + N])) { edge.push(i); const k = i * 4; B[k] = 255; B[k + 1] = 190; B[k + 2] = 60; } }
  d.buf.put(); ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sz = Math.min(H - 8, W * 0.55); ctx.imageSmoothingEnabled = true; ctx.drawImage(d.buf.canvas, 4, 4, sz, sz);
  const mx = 4 + (d.px + 0.5) / N * sz, my = 4 + (d.py + 0.5) / N * sz; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(mx, my, 6, 0, 6.2832); ctx.stroke();
  d.ts.push(f[d.py * N + d.px]); if (d.ts.length > 420) d.ts.shift();
  U.text(ctx, 'model rain field (orange = edge of rain above threshold)', 10, 20, { color: '#fff', size: 12 });
  const rx = sz + 40, rw = W - rx - 14;
  const P1 = U.plot(ctx, rx, 30, rw, H * 0.27, [0, 420], [0, Math.max(4, ...d.ts) * 1.05], { title: 'rain rate at the white circle, last 7 s', xl: 'time', yl: 'rain / mean' });
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 1.2; ctx.beginPath(); d.ts.forEach((v, i) => { const X = P1.X(i + (420 - d.ts.length)), Y = P1.Y(v); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
  if (S.n % 5 === 0 && edge.length > 20) { const xs = [], ys = []; for (let k = 1; k <= 5; k++) { const b = 1 << k, set = new Set(); for (const i of edge) set.add(Math.floor((i % N) / b) * 256 + Math.floor(Math.floor(i / N) / b)); xs.push((6 - k) * Math.LN2); ys.push(Math.log(set.size)); } d.slope = U.slope(xs, ys); d.bc = { xs, ys }; }
  const by = H * 0.5, bh = H * 0.32;
  if (d.bc) { const P2 = U.plot(ctx, rx, by, rw, bh, [0, 3.8], [0, Math.max(...d.bc.ys) * 1.05], { xl: 'log (32 / box size in pixels)', yl: 'log (boxes on the edge)', title: 'box count of the rain edge' });
   d.bc.xs.forEach((x, i) => { ctx.fillStyle = '#f2994a'; ctx.beginPath(); ctx.arc(P2.X(x), P2.Y(d.bc.ys[i]), 3, 0, 7); ctx.fill(); });
   U.text(ctx, 'slope ' + d.slope.toFixed(2) + '   (observed rain/cloud areas: 1.35)', rx + 6, by + bh + 34, { color: '#fff', size: 12 }); }
  S.say('Cascade model, ' + L + ' levels, intermittency σ = ' + sig.toFixed(2) + ', threshold ' + thr + ' × mean. Model edge dimension ' + (isNaN(d.slope) ? '...' : d.slope.toFixed(2)) + ' over boxes of 2–32 pixels; Lovejoy (1982) measured about 1.35 for real rain and cloud areas. The model is statistical, not weather physics.');
 }
}
});
