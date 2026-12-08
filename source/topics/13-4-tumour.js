ATLAS.topic({
id: "13.4",
title: "Tumour borders",
hook: "A smooth round lump and a ragged, spiky one are read differently by a pathologist. Can the raggedness be turned into a number? Walk a ruler around a computer-made border and see what a 'fractal dimension' of an outline actually measures.",
status: "contested",
statusNote: "Fractal dimensions of tumour outlines can be computed and in some studies differ on average between benign and malignant lesions, but values depend strongly on image resolution and method, overlap between groups is large, and no fractal measure is an established diagnostic test.",
verdict: { answer: "partly", text: "Tumour outlines are rough over a limited range of scales (typically less than one decade between the pixel size of the image and the size of the lesion), so a ruler measurement gives a number between 1 and about 1.5, depending on method. It is a descriptor of roughness, not a validated diagnostic." },
dim: null,
tags: ["tumour", "ruler method", "perimeter", "medical imaging", "roughness"],
kin: ["13.3", "6.4", "9.5", "14.2"],
sections: {
plain: `<p>When a doctor looks at a scan of a lump, the shape of its edge carries information. A smooth, round or oval edge is more often benign; an edge with spikes and irregular projections raises suspicion. That is a visual judgement, and researchers have asked whether it can be turned into a number. One candidate is the fractal dimension of the outline.</p>
<p>The idea is the coastline measurement of Mandelbrot. Walk a ruler of length <i>s</i> around the outline and count the steps. For a smooth outline, halving the ruler doubles the count, so the measured perimeter hardly changes. For a ragged outline the ruler squeezes into more crevices, so the measured perimeter keeps growing as the ruler shrinks. How fast it grows defines the dimension: 1 for a smooth line, more for a rougher one.</p>
<p>The animation draws a synthetic tumour-like outline that wobbles slowly, walks rulers of several sizes around it, and plots perimeter against ruler length. You can tune roughness yourself. What it shows is the honest limitation: the outline of a real tumour in a scan has only a few pixels at its finest scale and spans maybe a hundred at its coarsest, so any "dimension" comes from a short stretch of the plot. Different groups, ruler sizes and image resolutions give different numbers, and a malignant lesion can have a smoother outline than a benign one. For this reason fractal analysis of tumour borders remains a research tool. It has not replaced the doctor's description of the margin, a biopsy, or the pathologist's microscope.</p>`,
claim: `<p>Tumour boundaries on images and in tissue sections have been measured with box-counting and ruler (divider) methods, and in several research studies malignant lesions have higher average boundary dimension than benign ones. The claim made here is only that the outline has roughness that can be measured over a limited range; the diagnostic value of the number is contested and unvalidated for clinical use.</p>`,
math: `<h3>Divider (ruler) dimension</h3>
<p>For a curve <span class="m">Γ</span>, let <span class="m">P(s)</span> be the length of the polygon obtained by stepping a divider of opening <span class="m">s</span> along <span class="m">Γ</span>. For a self-similar or self-affine curve of dimension <span class="m">D</span>,</p>
<div class="eq">P(s) ≈ c · s<sup>1−D</sup>,   so   D = 1 − d log P / d log s.</div>
<p>For a rectifiable (smooth) curve <span class="m">P(s) → length</span> and <span class="m">D = 1</span>. The Koch curve has <span class="m">D = log 4 / log 3 ≈ 1.262</span>.</p>
<h3>A model outline</h3>
<p>Write the boundary in polar form <span class="m">R(θ) = R<sub>0</sub>[1 + ∑<sub>k=2</sub><sup>K</sup> A k<sup>−σ</sup> cos(kθ + φ<sub>k</sub>)]</span> with random phases. Its increments have a power spectrum <span class="m">∝ k<sup>−2σ</sup></span>, so the radius, as a function of angle, behaves like fractional Brownian motion with Hurst exponent <span class="m">H = σ − ½</span> for <span class="m">½ &lt; σ &lt; 3/2</span>, and the graph (and the outline) has dimension <span class="m">D = 2 − H = 5/2 − σ</span> in the limit <span class="m">K → ∞</span>. With a finite <span class="m">K</span> (finite image resolution) the outline is smooth below the scale <span class="m">2πR<sub>0</sub>/K</span>, so the ruler measurement gives <span class="m">D</span> only for rulers larger than that, and approaches 1 below.</p>
<p class="warn"><b>Why numbers disagree.</b> Boundary dimension estimated on an image of <span class="m">n</span> pixels across spans at most <span class="m">log<sub>10</sub> n</span> decades, and uses the digitised, not the true, boundary. Different ruler schedules and fitting windows give different values even for the same outline.</p>
<p class="emp"><b>Empirical status.</b> Baish and Jain (2000) review fractal geometry applied to tumour vessels and boundaries and discuss both the promise and the limited ranges of scaling. Rangayyan and Nguyen studied fractal analysis of contours of breast masses on mammograms as a shape descriptor for classifying benign and malignant masses; shape descriptors of this kind improve classification in research data sets but are not used as stand-alone clinical tests.</p>`,
sim: `<p>The outline is built from the polar Fourier series above with <span class="m">K = 512</span> modes, amplitude <span class="m">A</span> (irregularity) and decay <span class="m">σ</span> (smoothness). Phases drift slightly every frame (a random walk), so the border slowly changes shape; the points are generated by an inverse FFT on 1024 angles.</p>
<p>Rulers of 3, 5, 8, 13, 21, 34 and 55 pixels are walked around the outline (first point at distance at least <span class="m">s</span> along the polyline, repeated until the loop closes) and the perimeter <span class="m">P(s)</span> plotted on log–log axes. The slope gives <span class="m">D = 1 − slope</span>. One ruler size is shown on the picture, cycling through sizes. The predicted limit <span class="m">5/2 − σ</span> applies only for a long range of scales; the finite resolution makes your measurement come out lower. This is a synthetic outline, not tumour data.</p>`,
caveats: `<p>The synthetic outline is a mathematical stand-in. Real borders are not statistically stationary: they combine smooth lobes, spicules and imaging blur. No measured dimension on this page is a statement about any patient. Studies in the literature disagree on whether and how much fractal dimension discriminates benign from malignant lesions after adjusting for size and other features. The clinical standard for diagnosing a tumour is biopsy and pathology; imaging margin descriptors (for example irregular or spiculated margins in the standard reporting lexicon) are qualitative and are used, fractal dimension is not.</p>`,
uses: `<p>No established practical use in clinical care. In research, boundary fractal dimension and related shape descriptors are computed in computer-aided diagnosis studies of mammograms and other images and are compared with pathology results. The qualitative idea that irregular margins raise suspicion is standard clinical practice; the fractal number is not.</p>`,
frontier: `<p>Current work embeds shape roughness in machine-learning classifiers, asks whether tumour boundary roughness reflects invasion dynamics (growth models of cell proliferation with random motion produce rough fronts), and studies how segmentation error propagates into the fractal estimate.</p>`,
build: `<p>Segment lesions in a public image set (for example a mammography or skin-lesion collection) with three different algorithms, compute the divider dimension with three ruler schedules each, and tabulate how much of the spread between lesions is due to the algorithm and schedule versus the lesion. That table tells you what any published number is worth.</p>`
},
sources: [
 { t: "J. W. Baish, R. K. Jain, Fractals and cancer, Cancer Res. 60 (2000) 3683–3688." },
 { t: "R. M. Rangayyan, T. M. Nguyen, Fractal analysis of contours of breast masses in mammograms, J. Digit. Imaging 20 (2007) 223–237." },
 { t: "B. B. Mandelbrot, How long is the coast of Britain? Statistical self-similarity and fractional dimension, Science 156 (1967) 636–638.", u: "https://doi.org/10.1126/science.156.3775.636" },
 { t: "L. F. Richardson, The problem of contiguity: an appendix to Statistics of Deadly Quarrels, General Systems Yearbook 6 (1961) 139–187." }
],
controls: [
 { k: "A", label: "Irregularity A", min: 0, max: 0.5, step: 0.05, v: 0.25 },
 { k: "sig", label: "Smoothness decay σ", min: 0.7, max: 2.0, step: 0.1, v: 1.0 }
],
sim: {
 init(S) {
  const K = 512, N = 1024, d = S.data, U = S.U;
  d.phi = new Float64Array(K + 1); for (let k = 0; k <= K; k++) d.phi[k] = 6.2832 * S.rand();
  d.amp = new Float64Array(K + 1); for (let k = 2; k <= K; k++) d.amp[k] = Math.pow(k, -S.p.sig);
  let e = 0; for (let k = 2; k <= K; k++) e += d.amp[k] ** 2 / 2; d.norm = S.p.A / Math.sqrt(Math.max(1e-9, e)) * 0.5; d.K = K; d.N = N; d.R = Math.min(S.W * 0.3, S.H * 0.38);
  d.px = new Float64Array(N); d.py = new Float64Array(N); d.rs = [3, 5, 8, 13, 21, 34, 55];
  d.re = new Float64Array(N); d.im = new Float64Array(N);
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, K = d.K, N = d.N, R = d.R;
  d.re.fill(0); d.im.fill(0);
  for (let k = 2; k <= K; k++) { d.phi[k] += 0.035 * U.gauss(S.rand) * Math.min(1, 6 / k + 0.2); const a = d.amp[k] * d.norm * N / 2; d.re[k] = a * Math.cos(d.phi[k]); d.im[k] = a * Math.sin(d.phi[k]); d.re[N - k] = d.re[k]; d.im[N - k] = -d.im[k]; }
  U.fft(d.re, d.im, true);
  const cx = W * 0.3, cy = H * 0.5;
  for (let i = 0; i < N; i++) { const th = 6.2832 * i / N, r = R * (1 + d.re[i] * 1.0); d.px[i] = cx + r * Math.cos(th); d.py[i] = cy + r * Math.sin(th); }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  ctx.beginPath(); for (let i = 0; i < N; i++) i ? ctx.lineTo(d.px[i], d.py[i]) : ctx.moveTo(d.px[i], d.py[i]); ctx.closePath();
  ctx.fillStyle = 'rgba(200,90,110,.28)'; ctx.fill(); ctx.strokeStyle = '#ff9fb0'; ctx.lineWidth = 1.4; ctx.stroke();
  // rulers
  const xs = [], ys = [], cur = Math.floor(S.t / 1.5) % d.rs.length; let curPts = null;
  d.rs.forEach((s, si) => {
   const pts = [[d.px[0], d.py[0]]]; let i = 0, steps = 0, tot = 0;
   while (true) { let j = i + 1; while (j < N && Math.hypot(d.px[j] - pts[pts.length - 1][0], d.py[j] - pts[pts.length - 1][1]) < s) j++; if (j >= N) break; tot += Math.hypot(d.px[j] - pts[pts.length - 1][0], d.py[j] - pts[pts.length - 1][1]); pts.push([d.px[j], d.py[j]]); i = j; steps++; if (steps > 4000) break; }
   const endd = Math.hypot(d.px[0] - pts[pts.length - 1][0], d.py[0] - pts[pts.length - 1][1]);
   const P = tot + endd; xs.push(Math.log(s)); ys.push(Math.log(P)); if (si === cur) curPts = { pts, P, s };
  });
  const slope = U.slope(xs, ys), D = 1 - slope;
  if (curPts) { ctx.strokeStyle = '#ffd36b'; ctx.lineWidth = 1.6; ctx.beginPath(); curPts.pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.stroke(); ctx.fillStyle = '#ffd36b'; curPts.pts.forEach(q => { ctx.beginPath(); ctx.arc(q[0], q[1], 2, 0, 7); ctx.fill(); }); }
  U.text(ctx, 'Synthetic tumour-like outline (slowly changing); gold: a ruler of ' + (curPts ? curPts.s : '') + ' px stepped around it', 14, 22);
  const qx = W * 0.62, qw = W - qx - 24, qh = H * 0.5, qy = 70;
  const P = U.plot(ctx, qx, qy, qw, qh, [Math.log(2.5), Math.log(60)], [Math.min(...ys) - 0.1, Math.max(...ys) + 0.1], { xl: 'log(ruler length)', yl: 'log(perimeter measured)' });
  ctx.fillStyle = '#8fd3ff'; xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(ys[i]), 3.5, 0, 7); ctx.fill(); });
  const my = ys.reduce((a, b) => a + b) / ys.length, mx = xs.reduce((a, b) => a + b) / xs.length;
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.moveTo(P.X(xs[0]), P.Y(my + slope * (xs[0] - mx))); ctx.lineTo(P.X(xs[xs.length - 1]), P.Y(my + slope * (xs[xs.length - 1] - mx))); ctx.stroke();
  const lim = 2.5 - S.p.sig;
  S.say('Measured ruler dimension ' + D.toFixed(2) + ' (3 to 55 px rulers). The model\'s infinite-resolution limit is ' + (lim > 1 ? lim.toFixed(2) : '1.00 (smooth)') + '; finite resolution pulls the measurement down. Published values for real tumour outlines vary with method and are not a diagnostic.');
 }
}
});
