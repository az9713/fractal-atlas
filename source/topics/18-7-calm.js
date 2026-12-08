ATLAS.topic({
id: "18.7",
title: "Do fractal patterns calm us?",
hook: "Studies by Richard Taylor and colleagues report that people prefer, and may be calmed by, fractal patterns with a dimension between about 1.3 and 1.5, which is the range of many natural skylines and trees. The preference result is repeatable; the stress-reduction part rests on small studies.",
verdict: { answer: "partly", text: "Natural scenes do have statistically self-similar edges and, over the roughly one to two decades of scale that photographs resolve, a measurable dimension. Forced-choice experiments with 220 viewers found preference peaking at D between 1.3 and 1.5, and small physiological studies (24 participants for skin conductance, 32 for EEG) pointed the same way. The step from preference to a reliable calming effect is not established; the evidence is from small samples, simple stimuli and largely one research group." },
status: "contested",
statusNote: "Preference for mid-range D is reported in several samples (Spehar et al. 2003; Hagerhall et al. 2004); the stress-reduction and EEG findings are small studies, and the authors of the review themselves call the explanations speculative and untested.",
dim: { value: 1.4, lo: 1.3, hi: 1.5, text: "Not the dimension of an object: the range of box-counting dimension D of the line patterns (mostly profiles and trees) that viewers preferred in forced-choice tests (about 1.3–1.5; Spehar et al. 2003, Taylor et al. 2011). Skyline stimuli gave a most-preferred D of 1.3 in 119 participants (Hagerhall et al. 2004)." },
tags: ["aesthetics", "stress", "EEG", "natural scenes", "perception"],
kin: ["18.6", "10.1", "12.1", "11.2"],
sections: {
plain: `<p>Look at a mountain skyline, a tree against the sky, or the outline of a cloud. Each edge is rough at every size you can see: big bumps carry small bumps. A smooth curve has dimension 1, a curve so crinkly that it nearly fills the picture has dimension close to 2, and natural edges tend to fall in between. A group led by the physicist Richard Taylor made computer pictures with a chosen dimension and asked people which they liked. People preferred the middle: dimensions around 1.3 to 1.5.</p>
<p>The same group then asked whether looking at such patterns reduces stress. In one study, people doing a hard mental task showed the smallest rise in skin conductance (a stress marker) when the pictures in the room had a dimension of about 1.4. In another, brain recordings (EEG) of people looking at skylines showed stronger relaxation-related alpha activity at D near 1.3. These are suggestive, but small: 24 and 32 people, simple black-and-white pictures, and mostly the same research group. Nobody has shown that fractal wallpaper will lower your blood pressure.</p>
<p>So the honest summary has two halves. The images really are measurably self-similar over a limited range of scales, and a mid-range preference has been found repeatedly. The calming claim is plausible, it is contested, and the explanations offered (the eye's search pattern matching the picture, familiarity with nature) have not been tested.</p>
<p>The animation draws a skyline whose dimension you can set, and measures it live by box counting. Reduce the number of octaves of detail and you see how a short range of scales limits what "dimension" can mean for a picture.</p>`,
claim: `<p>Spehar, Clifford, Newell and Taylor (Computers &amp; Graphics 27, 813–820, 2003) tested 220 participants with computer-generated, natural and Pollock fractal patterns and found preference peaking for D between 1.3 and 1.5 across the three categories. Hagerhall, Purcell and Taylor (2004) found D = 1.3 most preferred among 119 participants for skylines. Hagerhall et al. (2008) recorded EEG from 32 subjects viewing skyline patterns at D = 1.14, 1.32, 1.51 and 1.70 and found the largest frontal alpha at D = 1.32. Taylor (2006) reported, from 24 participants in a simulated space-station cabin, the smallest stress-related rise in skin conductance during mental tasks with D = 1.4. These numbers are as summarised in the review of Taylor et al., Front. Hum. Neurosci. 5:60 (2011), which I could read; I did not read the individual studies in full.</p>`,
math: `<h3>Profiles with prescribed dimension</h3>
<p>A fractional Brownian profile <span class="m">y(x)</span> with Hurst exponent <span class="m">H ∈ (0,1)</span> has a graph with Hausdorff and box dimension</p>
<div class="eq">D = 2 − H,</div>
<p>and power spectrum <span class="m">S(k) ∝ k<sup>−(2H+1)</sup></span>. A skyline with <span class="m">D = 1.4</span> thus has <span class="m">H = 0.6</span> and spectral exponent 2.2. The animation synthesises <span class="m">y</span> by assigning independent random phases to Fourier modes with amplitude <span class="m">k<sup>−(H+1/2)</sup></span> and inverting by FFT. The graph is self-affine, not self-similar: scaling <span class="m">x</span> by <span class="m">λ</span> requires scaling <span class="m">y</span> by <span class="m">λ<sup>H</sup></span>. The lower panel shows exactly that (a zoom ×4 with the vertical scale stretched by <span class="m">4<sup>H</sup></span>), and the two panels look alike statistically.</p>
<h3>Box counting a profile</h3>
<p>Cover the graph over a window of width 1 with columns of width <span class="m">1/m</span>; if the profile (scaled to unit height) has range <span class="m">r<sub>j</sub></span> in column <span class="m">j</span>, the number of boxes of side <span class="m">1/m</span> is <span class="m">N(m) = Σ<sub>j</sub> ⌈r<sub>j</sub> m⌉</span>. The slope of <span class="m">log N</span> against <span class="m">log m</span> estimates <span class="m">D</span>. For a self-affine graph the asymptotic slope is attained only at box sizes small enough that the box resolves the local roughness; for large boxes the graph looks like a line (slope near 1) and the estimate is biased low. The usable range in a photograph is limited by the largest scale of the scene and the pixel size, typically one to two decades.</p>
<h3>The finite range</h3>
<p>With <span class="m">n</span> octaves of detail (<span class="m">k</span> from <span class="m">k<sub>0</sub></span> to <span class="m">2<sup>n</sup>k<sub>0</sub></span>), the scaling range is <span class="m">2<sup>n</sup></span>: 256 for 8 octaves, about 2.4 decades. Reduce <span class="m">n</span> to 3 and the graph is smooth below <span class="m">1/8</span> of its largest scale, so the fitted slope falls towards 1 whatever the nominal <span class="m">D</span>. This is the same effect that limits box-counting of real photographs and is a reason to treat a single "D" as a rough descriptor.</p>`,
sim: `<p>The top panel is a window of 512 samples from a periodic synthetic profile of 4096 samples with the chosen <b>Dimension D</b> and <b>Octaves of detail</b>; the window scrolls to the left at 40 samples per second so the skyline keeps moving. The lower panel is the middle quarter of the window magnified 4× horizontally and <span class="m">4<sup>H</sup></span> vertically (the self-affine rescaling). Every 8 frames the box dimension of the top profile is recomputed over columns of 1/4 to 1/64 of the window and the least-squares slope is printed. The gauge on the right marks the nominal D, the measured D and the shaded 1.3–1.5 band reported as preferred. The animation does <b>not</b> reproduce any preference or stress experiment: it only builds and measures the stimuli. No physiological data are shown.</p>`,
caveats: `<p>The review I could read (Taylor et al. 2011) notes that the studies used simple, high-contrast stimuli and not full natural scenes, that the sample sizes are modest, that much of the evidence comes from the same group, that the fMRI results are preliminary, and that the proposed explanations (resonance with the eye's search pattern, familiarity with nature, peak shift, habituation) are speculative and untested. I found no independent replication of the stress-reduction result and did not verify claims that fractal designs improve health outcomes in buildings. D is measured by box counting over a limited range, and different images with the same D can look very different. Mid-range preference may reflect general preferences for moderate visual complexity.</p>`,
frontier: `<p>Open questions: whether preference for mid-range D survives when other image statistics are controlled, whether the physiological changes are specific to fractal structure or simply to moderate complexity, and whether any effect is large enough to matter outside the laboratory. Eye-tracking and pupil studies from the same group (see plate 18.6) test whether viewing behaviour differs with D; independent replications with larger samples are the main missing ingredient.</p>`,
build: `<p>Generate fractional-Brownian skylines at D = 1.1 to 1.9, run a pairwise-preference survey on, say, 100 volunteers (an online form is enough), and fit the preference curve. Add a control set that matches the amplitude spectrum slope but randomises something else (for example the number of peaks or the contrast). Does the peak move when you control for visual complexity as measured by compressed file size?</p>`,
uses: `<p>No established practical use that I could verify. Claims that fractal patterns in buildings, flooring or screens reduce stress have been made, but I did not find controlled field evidence for them, so none is listed. In research, the dimension of image edges is used as a descriptor of visual complexity in studies of aesthetics and visual perception.</p>`
},
sources: [
 { t: "R. P. Taylor, B. Spehar, P. Van Donkelaar and C. M. Hagerhall, Perceptual and physiological responses to Jackson Pollock's fractals, Front. Hum. Neurosci. 5 (2011) 60.", u: "https://doi.org/10.3389/fnhum.2011.00060" },
 { t: "B. Spehar, C. W. G. Clifford, B. R. Newell and R. P. Taylor, Universal aesthetic of fractals, Computers & Graphics 27 (2003) 813–820.", u: "https://doi.org/10.1016/S0097-8493(03)00154-7" },
 { t: "C. M. Hagerhall, T. Laike, R. P. Taylor, M. Küller, R. Küller and T. P. Martin, Investigations of human EEG response to viewing fractal patterns, Perception 37 (2008) 1488–1494.", u: "https://pubmed.ncbi.nlm.nih.gov/19065853/" },
 { t: "B. B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982)." }
],
controls: [
 { k: "D", label: "Dimension D", min: 1.1, max: 1.9, step: 0.1, v: 1.4 },
 { k: "oct", label: "Octaves of detail", min: 2, max: 8, step: 1, v: 8 }
],
sim: {
 init(S) {
  const d = S.data, U = S.U, r = S.rand, N = 4096, H = 2 - S.p.D, re = new Float64Array(N), im = new Float64Array(N);
  const k0 = 4, k1 = Math.min(N / 2 - 1, k0 * Math.pow(2, S.p.oct));
  for (let k = k0; k <= k1; k++) { const a = Math.pow(k, -(H + 0.5)), ph = r() * 6.2832; re[k] = a * Math.cos(ph); im[k] = a * Math.sin(ph); re[N - k] = re[k]; im[N - k] = -im[k]; }
  U.fft(re, im, true); let m = 0, v = 0; for (let i = 0; i < N; i++) m += re[i]; m /= N; for (let i = 0; i < N; i++) v += (re[i] - m) * (re[i] - m); v = Math.sqrt(v / N);
  d.y = new Float64Array(N); for (let i = 0; i < N; i++) d.y[i] = (re[i] - m) / v; d.N = N; d.off = 0; d.Dm = NaN; d.sc = 1;
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, N = d.N, Hh = 2 - p.D;
  d.off = (d.off + 40 * S.dt) % N;
  const win = 512, pw = W * 0.64, x0 = 20, ph1 = H * 0.3, y1 = 40, y2 = y1 + ph1 + 52, ph2 = H * 0.3;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const get = (t) => { const i0 = Math.floor(t), f = t - i0, o = Math.floor(d.off); const a = d.y[((o + i0) % N + N) % N], b = d.y[((o + i0 + 1) % N + N) % N]; return a + (b - a) * f; };
  const frac = d.off - Math.floor(d.off);
  // top window
  let lo = 1e9, hi = -1e9; for (let i = 0; i < win; i++) { const v = get(i); if (v < lo) lo = v; if (v > hi) hi = v; }
  d.lo = d.lo === undefined ? lo : d.lo + (lo - d.lo) * 0.05; d.hi = d.hi === undefined ? hi : d.hi + (hi - d.hi) * 0.05;
  const draw = (yy, hh, n, step, scy, off0, col, label) => {
   const g = ctx.createLinearGradient(0, yy, 0, yy + hh); g.addColorStop(0, '#1d2a44'); g.addColorStop(1, '#3a4a66'); ctx.fillStyle = g; ctx.fillRect(x0, yy, pw, hh);
   ctx.save(); ctx.beginPath(); ctx.rect(x0, yy, pw, hh); ctx.clip(); ctx.beginPath(); ctx.moveTo(x0, yy + hh);
   for (let i = 0; i <= n + Math.ceil(2 / step); i++) { const v = get(off0 + i * step); const x = x0 + (i - frac / step) / n * pw, y = yy + hh * (0.6 - 0.15 * scy * v); ctx.lineTo(x, y); }
   ctx.lineTo(x0 + pw, yy + hh); ctx.closePath(); ctx.fillStyle = '#0b0d14'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
   U.text(ctx, label, x0 + 6, yy - 8, { size: 12 });
  };
  draw(y1, ph1, win, 1, 1, 0, '#f2994a', 'a skyline, ' + win + ' samples wide');
  draw(y2, ph2, 128, 0.25 * 1, Math.pow(4, Hh) * 1, 192, '#8fd3ff', 'zoom ×4 of the middle (height stretched by 4^H, the self-affine rescaling)');
  // measure
  if (S.n % 8 === 0) {
   const ys = []; let mn = 1e9, mx = -1e9; for (let i = 0; i < win; i++) { const v = get(i); ys.push(v); mn = Math.min(mn, v); mx = Math.max(mx, v); }
   const xs2 = [], ln = []; for (const m of [4, 8, 16, 32, 64]) { const cw = win / m; let nb = 0; for (let j = 0; j < m; j++) { let a = 1e9, b = -1e9; for (let i = Math.floor(j * cw); i <= Math.min(win - 1, Math.floor((j + 1) * cw)); i++) { if (ys[i] < a) a = ys[i]; if (ys[i] > b) b = ys[i]; } nb += Math.max(1, Math.ceil((b - a) / (mx - mn) * m)); } xs2.push(Math.log10(m)); ln.push(Math.log10(nb)); }
   d.Dm = U.slope(xs2, ln); d.bx = xs2; d.by = ln;
  }
  // gauge
  const gx = W * 0.72, gw = W * 0.24, gy = 70;
  U.text(ctx, 'dimension gauge', gx, gy - 24, { size: 13 });
  const X = v => gx + (v - 1) / 1 * gw;
  ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(gx, gy, gw, 26);
  ctx.fillStyle = 'rgba(120,200,140,.35)'; ctx.fillRect(X(1.3), gy, X(1.5) - X(1.3), 26);
  for (const t of [1, 1.2, 1.4, 1.6, 1.8, 2]) U.text(ctx, t.toFixed(1), X(t), gy + 42, { size: 11, align: 'center' });
  ctx.fillStyle = '#f2994a'; ctx.fillRect(X(p.D) - 2, gy - 6, 4, 38); U.text(ctx, 'nominal ' + p.D.toFixed(1), X(p.D), gy - 10, { size: 11, align: 'center', color: '#f2994a' });
  if (!isNaN(d.Dm)) { const dm = Math.max(1, Math.min(2, d.Dm)); ctx.fillStyle = '#ffd36e'; ctx.beginPath(); ctx.moveTo(X(dm), gy + 30); ctx.lineTo(X(dm) - 6, gy + 44); ctx.lineTo(X(dm) + 6, gy + 44); ctx.fill(); }
  U.text(ctx, 'shaded: 1.3–1.5 (preferred range)', gx, gy + 68, { size: 12 });
  U.text(ctx, 'yellow: box-count D of the top skyline', gx, gy + 86, { size: 12, color: '#ffd36e' });
  // box plot
  if (d.bx) { const P = U.plot(ctx, gx, gy + 120, gw, H * 0.28, [0.5, 2], [0.4, 3.2], { xl: 'log10 (boxes across)', yl: 'log10 boxes', title: 'box count' }); ctx.fillStyle = '#ffd36e'; for (let i = 0; i < d.bx.length; i++) { ctx.beginPath(); ctx.arc(P.X(d.bx[i]), P.Y(d.by[i]), 3.5, 0, 7); ctx.fill(); } }
  U.text(ctx, 'measured D = ' + (isNaN(d.Dm) ? '...' : d.Dm.toFixed(2)) + '   (nominal ' + p.D.toFixed(1) + ', ' + p.oct + ' octaves = scale range ×' + Math.pow(2, p.oct) + ')', x0, y2 + ph2 + 34, { color: '#fff' });
  S.say('Synthetic skyline with nominal D = ' + p.D.toFixed(1) + ' (Hurst ' + Hh.toFixed(1) + '), ' + p.oct + ' octaves of detail; box-counted D = ' + (isNaN(d.Dm) ? '...' : d.Dm.toFixed(2)) + '. Published: viewers prefer D between 1.3 and 1.5 (Spehar et al. 2003, 220 participants); skylines most preferred at D = 1.3 (119 participants). Whether this calms people is contested; no experiment is simulated here.');
 }
}
});
