ATLAS.topic({
id: "18.6",
title: "Where your eyes go",
hook: "Your eyes do not glide over a scene; they jump, about three times a second, and the jump lengths are mostly short with a few long ones. A small number of studies treat that as a scale-free pattern and ask whether it changes with the image.",
verdict: { answer: "partly", text: "Brockmann and Geisel (2000) reported that the distribution of saccade lengths during free viewing of natural images has a power-law tail (a straight line on a log-log plot), and Fairbanks and Taylor reported that the dimension of scan paths over computer-made fractal images stayed near 1.5 whatever the image's own dimension (6 observers; as summarised in a 2011 review by Taylor and colleagues). Both are small-sample results mostly from one or two groups, and a power-law tail in jump lengths is a distribution, not a shape." },
status: "empirical",
statusNote: "A power-law tail of saccade amplitudes is reported for free viewing (Brockmann and Geisel 2000); a path dimension of about 1.5 is reported by one group with six observers; neither has been established as a general law of human gaze.",
dim: { value: 1.5, approx: true, text: "Box dimension of eye-movement scan paths reported near 1.5 for viewers of computer-generated fractal images with image dimension D from 1.1 to 1.9 (Fairbanks and Taylor, 2011, as summarised in the review by Taylor et al. 2011; six observers, 30 s per image). This is a property of a path, not of the image." },
tags: ["eye movements", "saccades", "Lévy walk", "scan path", "attention"],
kin: ["3.9", "18.7", "13.6"],
sections: {
plain: `<p>When you read this page or look at a face, it feels as if your eyes sweep smoothly. They do not. The eye jumps from one point to the next, stays still for a fraction of a second, and jumps again. These jumps are called saccades. If you record where the eyes land and join the landing points with straight lines, you get a scribble called a scan path.</p>
<p>Two kinds of scale-free claims have been made about that scribble. The first is about <i>how long the jumps are</i>: many short ones and a few long ones, with the share of long ones falling off along a straight line on a log-log plot. Animals foraging for food also move this way sometimes, so researchers have asked whether gaze is a kind of foraging for information. The second is about <i>the shape of the scribble itself</i>: one research group reported that its box-counting dimension was near 1.5 for people looking at computer-made fractal pictures, even when the pictures were very different from one another.</p>
<p>These results are interesting but modest. The studies used few viewers, the jump-length law is a statement about a distribution and not a picture that repeats, and the path dimension depends strongly on how long you record and how big the screen is. The animation below is a model that makes this last point concrete: it draws gaze jumps from a power-law distribution you can tune, builds a scan path over a pattern, and box-counts the path live. Note that the pattern behind the path does not influence the path in this model.</p>`,
claim: `<p>Brockmann and Geisel (2000, Neurocomputing 32–33, 643–650) analysed saccades of subjects scanning natural images on a screen and reported that the probability <span class="m">P(x &gt; H)</span> of a saccade larger than <span class="m">H</span> is well fitted by a straight line on a double-logarithmic plot, and proposed that gaze shifts follow Lévy-flight statistics, <span class="m">p(x) ∼ x<sup>−(1+μ)</sup></span> with <span class="m">0 &lt; μ &lt; 2</span>. I could not retrieve a numerical value of their fitted exponent, so none is quoted here.</p><p>Fairbanks and Taylor (2011), as summarised in Taylor et al. (Frontiers in Human Neuroscience 5:60, 2011), recorded six observers viewing computer-generated fractal images for 30 s each and found saccade paths whose dimension stayed near 1.5 for image dimensions D between 1.1 and 1.9.</p>`,
math: `<h3>Lévy flights and the dimension of their trace</h3>
<p>A Lévy flight in the plane has i.i.d. step lengths with tail <span class="m">P(ℓ &gt; x) = (ℓ<sub>min</sub>/x)<sup>μ</sup></span> and uniform random direction. For <span class="m">0 &lt; μ &lt; 2</span> the process is a Lévy process whose range has Hausdorff dimension <span class="m">min(μ, 2)</span> (a classical result for stable subordinators and Lévy flights, which I state without citation to a specific source). For <span class="m">μ ≥ 2</span> the steps have finite variance and the walk converges to Brownian motion, whose trace has dimension 2 in the plane. A scan path with measured dimension 1.5 is therefore compatible with <span class="m">μ ≈ 1.5</span> in this idealisation, but that is a statement about a model, not a demonstrated mechanism for the human eye.</p>
<h3>Estimating the tail exponent</h3>
<p>If steps follow the Pareto law above, the maximum-likelihood estimate from <span class="m">n</span> jumps is <span class="m">μ̂ = n / Σ ln(ℓ<sub>i</sub>/ℓ<sub>min</sub>)</span>, with standard error <span class="m">μ̂/√n</span>. The animation uses the log-log slope of the empirical complementary distribution, which is cruder but visible.</p>
<h3>Why a measured path dimension is fragile</h3>
<p>The box-counting dimension of a finite path sampled at points spacing 1 px is bounded between 1 (at box sizes larger than a single segment) and 2 (when the path has covered the screen). Its value therefore depends on the recording time and the box range. A path that has made <span class="m">N</span> jumps of an exponent-<span class="m">μ</span> flight in a window of size <span class="m">L</span> reaches the fractal regime only for boxes between the smallest jump and the span of the path; with a few hundred jumps this is about one decade. This is why the plate says "partly".</p>`,
sim: `<p>The left panel shows a binary pattern with contour dimension set by <b>Image D</b>, built from six octaves of value noise with amplitude falling as <span class="m">2<sup>−Ho</sup></span> per octave, <span class="m">H = 2 − D</span>, thresholded at the median. The orange path is a simulated scan path: every jump has a length drawn from a Pareto law with exponent <b>Saccade tail μ</b> and minimum length 6 px, in a uniformly random direction, reflected at the frame edges. The path restarts after 600 jumps. <b>The path does not depend on the pattern</b>: the simulation is a null model that asks only what the path statistics look like. In the data of Fairbanks and Taylor the path dimension also did not depend on the image.</p>
<p>The upper right plot is the empirical complementary distribution of jump lengths (all jumps so far) with the least-squares slope; the lower right plot is a box count of the current path sampled every pixel, at box sizes from 1/64 to 1/2 of the panel width, with its fitted slope as the measured path dimension. Both are printed next to the value of the model (<span class="m">μ</span>) and the published path value 1.5.</p>`,
caveats: `<p>The Taylor-group result rests on six observers and simple high-contrast stimuli, and the review that reports it says the underlying explanations (that gaze scanning "resonates" with fractal patterns) are speculative and untested. I could not verify any independent replication. The path dimension is not an invariant: it depends on screen size, recording time and box range, as the simulation shows. The Lévy-flight interpretation of saccades is a modelling proposal; real saccades have a finite maximum amplitude set by the screen and the eye's mechanical range (about 1.5 decades at most), and fixation durations are not scale-free in the same way.</p><p>This plate makes no claim that looking at fractals changes eye movements in a way useful for anything.</p>`,
frontier: `<p>Open questions are whether power-law jump statistics survive when the finite size of the stimulus and measurement noise are properly accounted for, whether gaze follows image content strongly enough that the "path is independent of the image" finding fails with larger samples, and whether foraging models such as Lévy walks or intermittent search describe gaze better than simple memory-based models. Pupil dilations to fractal images have been reported to show their own scaling (Moon et al., Int. J. Psychophysiol. 2014), which I list as a source but do not describe further.</p>`,
build: `<p>Take a public eye-tracking data set (many exist for free viewing of natural images), extract saccade amplitudes, and fit a power law, a log-normal and an exponential by maximum likelihood with the screen size as an upper cutoff. Then compute the box-counting dimension of each trial's path for several trial lengths and plot it against trial length. You will see whether a "1.5" appears as a plateau or is just a point on a curve that rises with recording time.</p>`,
uses: `<p>No established practical use of the fractal or scale-free analysis of gaze. Eye tracking itself is used in usability research and clinical neurology, but those uses do not rely on a fractal dimension. In research, power-law and path-dimension descriptions are used to compare viewing behaviour across images and across individuals.</p>`
},
sources: [
 { t: "D. Brockmann and T. Geisel, The ecology of gaze shifts, Neurocomputing 32–33 (2000) 643–650.", u: "https://rocs.tech.northwestern.edu/publications/index_assets/brockmann2000neurocomputing.pdf" },
 { t: "R. P. Taylor, B. Spehar, P. Van Donkelaar and C. M. Hagerhall, Perceptual and physiological responses to Jackson Pollock's fractals, Front. Hum. Neurosci. 5 (2011) 60.", u: "https://doi.org/10.3389/fnhum.2011.00060" },
 { t: "P. Moon, J. Muday, S. Raynor, J. Schirillo, C. Boydston, M. S. Fairbanks and R. P. Taylor, Fractal images induce fractal pupil dilations and constrictions, Int. J. Psychophysiol. 93 (2014) 316–321.", u: "https://doi.org/10.1016/j.ijpsycho.2014.06.013" }
],
controls: [
 { k: "mu", label: "Saccade tail μ", min: 0.8, max: 2.6, step: 0.1, v: 1.5 },
 { k: "D", label: "Image D", min: 1.1, max: 1.9, step: 0.2, v: 1.5 }
],
sim: {
 init(S) {
  const d = S.data, r = S.rand, U = S.U, gw = 160, gh = 100; d.gw = gw; d.gh = gh;
  const H = 2 - S.p.D, img = new Float32Array(gw * gh);
  for (let o = 0; o < 6; o++) {
   const cw = 3 + (1 << o), ch = Math.max(3, Math.round(cw * gh / gw)), g = []; for (let i = 0; i < (cw + 1) * (ch + 1); i++) g.push(r());
   const amp = Math.pow(2, -H * o);
   for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { const fx = x / gw * (cw - 1), fy = y / gh * (ch - 1), ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy, sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty); const a = g[iy * (cw + 1) + ix], b = g[iy * (cw + 1) + ix + 1], c = g[(iy + 1) * (cw + 1) + ix], e = g[(iy + 1) * (cw + 1) + ix + 1]; img[y * gw + x] += amp * ((a + (b - a) * sx) * (1 - sy) + (c + (e - c) * sx) * sy); }
  }
  const s = Array.from(img).sort((a, b) => a - b), med = s[s.length >> 1]; d.buf = U.buffer(gw, gh);
  for (let i = 0; i < img.length; i++) { const on = img[i] > med; d.buf.set(i, on ? 70 : 20, on ? 90 : 24, on ? 110 : 32); }
  d.path = []; d.pos = [0.5, 0.5]; d.lens = []; d.jumps = 0; d.Dm = NaN; d.bx = []; d.by = [];
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, r = S.rand;
  const L = Math.min(W * 0.56, H * 0.62 * 1.6), pw = L, ph = L / 1.6, ox = 18, oy = 44;
  // advance gaze
  if (true) {
   const lmin = 6 / pw; let l = lmin * Math.pow(1 - r(), -1 / p.mu); l = Math.min(l, 1.3); const a = r() * 6.2832; let nx = d.pos[0] + l * Math.cos(a), ny = d.pos[1] + l * Math.sin(a) * 1.6;
   for (let k = 0; k < 4; k++) { if (nx < 0) nx = -nx; if (nx > 1) nx = 2 - nx; if (ny < 0) ny = -ny; if (ny > 1) ny = 2 - ny; }
   nx = Math.max(0, Math.min(1, nx)); ny = Math.max(0, Math.min(1, ny)); d.lens.push(l * pw); if (d.lens.length > 6000) d.lens.shift();
   d.path.push([nx, ny]); d.pos = [nx, ny]; d.jumps++;
   if (d.path.length > 600) { d.path = [[nx, ny]]; }
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.imageSmoothingEnabled = false; d.buf.put(); ctx.drawImage(d.buf.canvas, ox, oy, pw, ph); ctx.restore();
  U.text(ctx, 'a pattern with contour dimension D = ' + p.D.toFixed(1) + ' and a simulated scan path (orange)', ox, 28, { size: 12 });
  ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 2; ctx.beginPath(); d.path.forEach((q, i) => { const x = ox + q[0] * pw, y = oy + q[1] * ph; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); ctx.fillStyle = 'rgba(255,200,120,0.55)'; d.path.forEach((q) => { ctx.beginPath(); ctx.arc(ox + q[0] * pw, oy + q[1] * ph, 4, 0, 7); ctx.fill(); });
  const c = d.pos; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ox + c[0] * pw, oy + c[1] * ph, 7, 0, 7); ctx.stroke();
  U.text(ctx, 'jumps in this trial: ' + d.path.length + ' / 600', ox, oy + ph + 20, { size: 12 });
  // box counting of the path
  if (S.n % 8 === 0 && d.path.length > 25) {
   const pts = []; for (let i = 1; i < d.path.length; i++) { const a = d.path[i - 1], b = d.path[i], n = Math.max(1, Math.ceil(Math.hypot((b[0] - a[0]) * pw, (b[1] - a[1]) * ph))); for (let k = 0; k <= n; k++) pts.push([a[0] + (b[0] - a[0]) * k / n, (a[1] + (b[1] - a[1]) * k / n) / 1.0]); }
   const xs = [], ys = [];
   for (let e = 1; e <= 5; e++) { const m = Math.pow(2, e); const set = new Set(); for (const q of pts) set.add(Math.min(m * 1.6 - 1, Math.floor(q[0] * m * 1.6)) * 4096 + Math.min(m - 1, Math.floor(q[1] * m))); xs.push(Math.log10(m)); ys.push(Math.log10(set.size)); }
   d.bx = xs; d.by = ys; d.Dm = U.slope(xs, ys);
  }
  const px = W * 0.64, pw2 = W * 0.32, ph2 = H * 0.27;
  // CCDF
  const P1 = U.plot(ctx, px, 38, pw2, ph2, [0.6, 3.2], [-3, 0.05], { xl: 'log10 (jump length, px)', yl: 'log10 P(longer)', title: 'jump lengths' });
  let mu = NaN;
  if (d.lens.length > 100) {
   const n = d.lens.length, xs = [], ys = [];
   for (let k = 0; k < 24; k++) { const x = 6 * Math.pow(1.3, k); let c = 0; for (let i = 0; i < n; i++) if (d.lens[i] >= x) c++; const f = c / n; if (f > 0) { const X = P1.X(Math.log10(x)), Y = P1.Y(Math.log10(f)); ctx.fillStyle = '#8fd3ff'; ctx.beginPath(); ctx.arc(X, Y, 2.5, 0, 7); ctx.fill(); if (f > 0.01 && x < 200) { xs.push(Math.log10(x)); ys.push(Math.log10(f)); } } }
   if (xs.length >= 4) mu = -U.slope(xs, ys);
  }
  // box plot
  const by = 38 + ph2 + 56, P2 = U.plot(ctx, px, by, pw2, ph2, [0.2, 1.8], [0.2, 3.6], { xl: 'log10 (boxes per panel height)', yl: 'log10 boxes touched', title: 'box count of the path' });
  ctx.fillStyle = '#ffd36e'; for (let i = 0; i < d.bx.length; i++) { ctx.beginPath(); ctx.arc(P2.X(d.bx[i]), P2.Y(d.by[i]), 3.5, 0, 7); ctx.fill(); }
  const ty = by + ph2 + 40;
  U.text(ctx, 'tail exponent: model ' + p.mu.toFixed(1) + ', fitted ' + (isNaN(mu) ? '...' : mu.toFixed(2)), px, ty, { color: '#fff' });
  U.text(ctx, 'path dimension: measured ' + (isNaN(d.Dm) ? '...' : d.Dm.toFixed(2)) + '   reported 1.5', px, ty + 20, { color: '#fff' });
  S.say('Simulated Lévy-type gaze with tail exponent μ = ' + p.mu.toFixed(1) + ': fitted ' + (isNaN(mu) ? '...' : mu.toFixed(2)) + ', box-counted path dimension ' + (isNaN(d.Dm) ? '...' : d.Dm.toFixed(2)) + '. Published: saccade lengths show a power-law tail (Brockmann and Geisel 2000, exponent not retrieved); scan-path dimension near 1.5 for 6 observers (Fairbanks and Taylor 2011). The path here ignores the pattern, so changing Image D changes the picture but not the statistics.');
 }
}
});
