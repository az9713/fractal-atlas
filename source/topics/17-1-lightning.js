ATLAS.topic({
id: "17.1",
title: "Lightning bolts",
hook: "A lightning channel branches as it steps toward the ground; measured image dimensions and the dielectric-breakdown model behind them.",
verdict: { answer: "partly", text: "Photographs of lightning give box-counting dimensions around 1.2 to 1.35 (about 1.34 in Tsonis and Elsner 1987; 1.31, 1.31 and 1.22 for three high-speed images in a 2025 study), and the dielectric-breakdown model (Niemeyer, Pietronero and Wiesmann 1984) gives branching channels with fractal dimension. But the number depends on the image, the projection and the processing, the scaling range is short, and the model's dimension depends on its free exponent." },
status: "empirical",
statusNote: "Dimensions of lightning images are measured and a stochastic growth model reproduces branching; a single true dimension is not established, and a title in the literature asks outright whether a lightning channel is fractal.",
dim: { value: 1.3, lo: 1.22, hi: 1.37, approx: true, text: "Box-counting dimension of lightning photographs: 1.34 (Tsonis and Elsner 1987); 1.31, 1.31, 1.22 for three high-speed images (Li et al. 2025). Image, projection and processing dependent." },
tags: ["lightning", "dielectric breakdown", "stochastic growth", "box counting", "stepped leader"],
kin: ["17.7", "16.1", "3.2"],
sections: {
plain: `<p>A lightning flash is a spark many kilometres long, and it does not go straight down. The leader that starts the flash advances in steps, and at each step it can branch. The result is a branching tree with large limbs and smaller twigs, which invites the word fractal.</p>
<p>Two things have been done with that idea. People have counted boxes on photographs of lightning and found dimensions a little above 1, in the range of 1.2 to 1.35, which is less branched than a diffusion-limited cluster. And people have built models in which the channel grows by random steps into the neighbouring site chosen with a probability that depends on the electric field there. This is the dielectric-breakdown model of Niemeyer, Pietronero and Wiesmann (1984). It makes branching channels with a fractal dimension, and a single exponent (η) controls how strongly the growth favours high-field sites: small η makes bushy clusters, large η makes a few thin channels.</p>
<p>The animation grows such a channel from a point in the cloud toward the ground plane at the bottom, solving the electric potential around the channel as it grows, and measures its box-counting dimension live. The number it gives depends on η, and the value that matches photographs is not a prediction of the model.</p>`,
claim: `<p>Claim: lightning channels have fractal geometry. Tsonis and Elsner (1987) analysed photographs and reported a reproducible dimension of about 1.34 and a stochastic model that gave about 1.37. Sañudo, Gómez, Castaño and Pacheco (1995) simulated three-dimensional dielectric breakdown and reported that projections of their patterns on vertical planes fit the photographic dimension. A 2025 conference paper (Li et al.) reports box-counting dimensions of 1.31, 1.31 and 1.22 for three high-speed images of negative cloud-to-ground flashes. Antrias, Ioannidis and Tsovilis (2024) estimated the dimension of downward stepped leaders from published high-speed video and compared it with earlier literature values.</p>
<p>The wording of the claim should stay modest: different studies give different numbers with different methods, and a paper by Kawasaki and Matsuura (2000) asks in its title whether a lightning channel shows a fractal at all.</p>`,
math: `<h3>The dielectric-breakdown model</h3>
<p>The channel is a conductor at potential 0; the far boundary (here the ground and the side walls) is at potential 1. Outside the channel the potential obeys the Laplace equation <span class="m">∇²φ = 0</span>. A new site is added next to the channel with probability</p>
<div class="eq">p(i) = φ<sub>i</sub><sup>η</sup> / ∑<sub>j</sub> φ<sub>j</sub><sup>η</sup>,</div>
<p>the sum running over empty sites adjacent to the channel. For <span class="m">η = 1</span> the growth probability is proportional to the local field, which gives clusters statistically similar to diffusion-limited aggregation; for <span class="m">η = 0</span> every neighbour is equally likely and the cluster is compact; large <span class="m">η</span> concentrates growth at the tips and the cluster approaches a single line (dimension tending to 1). The exponent is a free parameter and Niemeyer et al. compared the planar model with laboratory discharges.</p>
<h3>Box counting an image</h3>
<p>Count the squares of side <span class="m">ε</span> that contain channel, <span class="m">N(ε)</span>, over a range of <span class="m">ε</span>, and take <span class="m">D = −d ln N / d ln ε</span>. A photograph is a two-dimensional projection of a three-dimensional channel, so the measured value is a projection value, and a channel that is mostly one thick trunk will give a value near 1 whatever the scaling of its branches.</p>`,
sim: `<p>A grid of 110 by 150 sites; the channel starts at the top centre. The bottom row is the ground at potential 1; the top and the sides are insulating mirrors. The potential is relaxed by a few sweeps of successive over-relaxation around every growth step, so the field follows the growing channel. Six sites are added per frame. The colour shows when each site was added (dark to light). <b>Exponent η</b> sets the field bias, and <b>Domain width</b> changes how much room the branches have to spread sideways.</p>
<p>Every few frames the box-counting dimension of the channel is measured with boxes of 2 to 32 sites and shown with the fit line. It is printed against the photographic values 1.34 (1987) and 1.22 to 1.31 (2025); the model is not tuned to them.</p>`,
caveats: `<p>The model is two-dimensional and lattice-based; real leaders are three-dimensional and the physics of leader steps, space charge and streamer zones is not in it. The relation between η and any physical quantity is not fixed by the model. Photographs differ in resolution, exposure and angle; thresholding decides what counts as channel; and the box-counting range for a bolt is perhaps one or two decades. The studies cited disagree at the level of 0.1 in dimension, which is comparable to the effect of changing the processing. I do not claim that the model predicts the dimension of a bolt.</p>`,
frontier: `<p>Current work extracts channels from high-speed video with image processing, relates dimension to peak current and leader type, and builds three-dimensional leader-progression models. The 2024 study by Antrias et al. examined whether the dimension of the stepped leader depends on the lightning peak current.</p>`,
build: `<p>Take a good high-contrast lightning photograph, threshold it, skeletonise the channel, and count boxes of sizes from 2 to 128 pixels. Plot log N against log(1/ε), choose the straight part honestly (and say how long it is), and fit. Then repeat for a different threshold and see how far the dimension moves.</p>`,
uses: `<p>No established practical use that I could verify. Fractal channel models are used in research on lightning attachment and on electrical breakdown in insulators and gases; the 2024 paper by Antrias et al. states that its results may assist in modelling the attachment process and so the design of lightning protection, which is a stated aim and not a verified deployed application.</p>`
},
sources: [
 { t: "L. Niemeyer, L. Pietronero, H. J. Wiesmann, Fractal dimension of dielectric breakdown, Physical Review Letters 52 (1984) 1033–1036.", u: "https://doi.org/10.1103/PhysRevLett.52.1033" },
 { t: "A. A. Tsonis, J. B. Elsner, Fractal characterization and simulation of lightning, Beiträge zur Physik der Atmosphäre 60 (1987), from p. 187.", u: "https://myweb.fsu.edu/jelsner/PDF/Research/TsonisElsner1987.pdf" },
 { t: "J. Sañudo, J. B. Gómez, F. Castaño, A. F. Pacheco, Fractal dimension of lightning discharge, Nonlinear Processes in Geophysics 2 (1995) 101.", u: "https://npg.copernicus.org/articles/2/101/1995/npg-2-101-1995.html" },
 { t: "F. Li, Y. Xu, L. Zhang et al., Extraction of lightning channels from optical images and calculation of fractal dimension, Asia-Pacific International Conference on Lightning (2025).", u: "https://doi.org/10.1109/apl65034.2025.11108846" },
 { t: "C. Antrias, A. I. Ioannidis, T. E. Tsovilis, Fractal dimension of downward stepped leaders during negative downward flashes, IEEE IAS Annual Meeting (2024).", u: "https://doi.org/10.1109/ias55788.2024.11023746" },
 { t: "Z. Kawasaki, K. Matsuura, Does a lightning channel show a fractal?, Applied Energy 67 (2000) 147–158.", u: "https://doi.org/10.1016/s0306-2619(00)00011-8" }
],
controls: [
 { k: "eta", label: "Exponent η", min: 0.5, max: 4, step: 0.5, v: 2 },
 { k: "gw", label: "Domain width", min: 70, max: 150, step: 20, v: 110 }
],
sim: {
 init(S) {
  const d = S.data, GW = S.p.gw, GH = 150; d.GW = GW; d.GH = GH; const n = GW * GH;
  d.t = new Uint8Array(n); d.age = new Float32Array(n); d.phi = new Float32Array(n); d.cand = new Set(); d.cnt = 0; d.D = NaN; d.done = 0; d.fit = null;
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { const i = y * GW + x; if (y === GH - 1) { d.t[i] = 2; d.phi[i] = 1; } else d.phi[i] = y / GH; }
  const s = 1 * GW + (GW >> 1); d.t[s] = 1; d.phi[s] = 0; d.age[s] = 0; d.cnt = 1; d.seed = s;
  for (const m of [s - 1, s + 1, s + GW]) if (d.t[m] === 0) d.cand.add(m);
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, GW = d.GW, GH = d.GH, t = d.t, phi = d.phi, eta = S.p.eta, rnd = S.rand;
  if (!d.done) {
   for (let st = 0; st < 6; st++) {
    for (let sw = 0; sw < 5; sw++) for (let y = 0; y < GH - 1; y++) for (let x = 0; x < GW; x++) { const i = y * GW + x; if (t[i]) continue; const up = y === 0 ? phi[i + GW] : phi[i - GW], lf = x === 0 ? phi[i + 1] : phi[i - 1], rt = x === GW - 1 ? phi[i - 1] : phi[i + 1]; phi[i] += 1.75 * (0.25 * (up + phi[i + GW] + lf + rt) - phi[i]); }
    let sum = 0; const arr = []; d.cand.forEach(i => { const w = Math.pow(Math.max(phi[i], 1e-9), eta); arr.push(i, w); sum += w; });
    let r = rnd() * sum, pick = arr[0]; for (let k = 0; k < arr.length; k += 2) { r -= arr[k + 1]; if (r <= 0) { pick = arr[k]; break; } }
    d.cand.delete(pick); t[pick] = 1; phi[pick] = 0; d.age[pick] = d.cnt++;
    const x = pick % GW, y = (pick - x) / GW;
    for (const m of [pick - 1, pick + 1, pick - GW, pick + GW]) { if (m >= 0 && m < t.length && t[m] === 0 && Math.abs((m % GW) - x) <= 1) d.cand.add(m); }
    if (y >= GH - 3) { d.done = S.t; break; }
   }
  } else if (S.t - d.done > 1.5) return false;
  if (S.n % 8 === 0 || d.done) {
   const xs = [], ys = []; for (const e of [2, 3, 4, 6, 8, 12, 16, 24, 32]) { const set = new Set(); for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) if (t[y * GW + x] === 1) set.add(Math.floor(y / e) * 1000 + Math.floor(x / e)); xs.push(Math.log10(1 / e)); ys.push(Math.log10(set.size)); }
   d.D = -U.slope(xs.map(v => -v), ys); d.fit = { xs, ys };
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sc = Math.min((W * 0.45) / GW, (H - 60) / GH), ox = 14, oy = 34;
  if (!d.buf || d.buf.w !== GW) d.buf = U.buffer(GW, GH);
  for (let i = 0; i < GW * GH; i++) { if (t[i] === 1) { const c = U.cmap('fire', 0.25 + 0.75 * Math.min(1, d.age[i] / Math.max(60, d.cnt))); d.buf.set(i, c[0], c[1], c[2]); } else if (t[i] === 2) d.buf.set(i, 90, 70, 40); else { const v = Math.floor(20 + 40 * Math.min(1, phi[i])); d.buf.set(i, 10, 14 + v * 0.3, 30 + v); } }
  d.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, ox, oy, GW * sc, GH * sc); ctx.imageSmoothingEnabled = true;
  U.text(ctx, 'channel grown from the cloud (top) toward the ground (bottom, brown); blue = potential', ox, 22, { color: '#fff' });
  const px = ox + GW * sc + 56, pw = W - px - 16, py = 60, ph = H * 0.45;
  if (d.fit) {
   const P = U.plot(ctx, px, py, pw, ph, [-1.6, -0.2], [0, 3.6], { xl: 'log10 (1 / box size)', yl: 'log10 boxes N', title: 'box counting the channel' });
   ctx.fillStyle = '#8fd3ff'; d.fit.xs.forEach((x, i) => ctx.fillRect(P.X(x) - 2.5, P.Y(d.fit.ys[i]) - 2.5, 5, 5));
   const sl = d.D, b0 = d.fit.ys[0] - sl * d.fit.xs[0]; ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P.X(-1.6), P.Y(b0 + sl * -1.6)); ctx.lineTo(P.X(-0.2), P.Y(b0 + sl * -0.2)); ctx.stroke();
   U.text(ctx, 'model channel: D = ' + d.D.toFixed(2) + '  (' + d.cnt + ' sites)', px, py + ph + 40, { color: '#fff' });
   U.text(ctx, 'photographs: 1.34 (Tsonis & Elsner 1987); 1.22 to 1.31 (Li 2025)', px, py + ph + 60, { color: '#f2994a', size: 12 });
   S.say('Dielectric-breakdown channel, η = ' + eta + ': box-counting dimension ' + d.D.toFixed(2) + ' over ' + d.cnt + ' sites. Published image values: about 1.34 (Tsonis and Elsner 1987), 1.31, 1.31 and 1.22 (three high-speed images, Li et al. 2025). The model has a free exponent; matching a photograph is a fit, not a prediction.');
  }
 }
}
});
