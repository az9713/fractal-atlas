ATLAS.topic({
id: "17.6",
title: "Soil: pores within crumbs",
hook: "Soil aggregates and pore spaces are described with fractal models used to estimate how soil holds and passes water.",
verdict: { answer: "partly", text: "Fractal pore models give a clean link between a single dimension and how a soil drains (Tyler and Wheatcraft 1990: higher fractal dimension, more clay-like, slower dewatering), and they match the Brooks–Corey form of the retention curve. But the original model has no lower size cut-off and gives unit porosity, real pore spaces are disordered, and different fractal models fit the same data about equally well, so which fractal model (if any) is right is unresolved." },
status: "contested",
statusNote: "Fractal soil-water retention models are widely studied and tied to the standard Brooks–Corey curve; their physical realism, scaling ranges and the uniqueness of fitted dimensions are debated.",
dim: null,
tags: ["soil", "pore size distribution", "water retention", "Sierpinski carpet", "Brooks–Corey"],
kin: ["17.5", "12.1", "17.8"],
sections: {
plain: `<p>Soil is a heap of grains and crumbs with holes in between, and the holes come in many sizes: gaps between sand grains, finer gaps inside clay crumbs, cracks and root channels. How much water a soil holds as it dries out depends on how those holes are distributed by size. Water is held by capillary forces, strongest in the smallest pores. When the soil is put under suction, the largest pores empty first, then smaller and smaller ones.</p>
<p>In 1990 Tyler and Wheatcraft proposed that the pore structure be modelled as a fractal: a Sierpinski carpet, a square with a hole punched in the middle at every scale. With such a pattern, the amount of water left at each suction follows a power law, with an exponent set by the fractal dimension. A higher dimension (more solid at small scales, more tiny pores) means a clay-like soil that dries slowly; a lower dimension means a sand-like one that drains quickly. This matches a long-used empirical form of the retention curve, the Brooks–Corey equation, and gives its exponent a geometric meaning.</p>
<p>The animation builds a carpet, drains it step by step from the largest pores down, and reads the exponent from the water that remains. The measured slope and the one predicted from the dimension agree by construction, which tests the idea, not any soil. What the animation cannot show is how real the carpet is: real soils do not have a pore at exactly every third of every scale.</p>`,
claim: `<p>Claim (Tyler and Wheatcraft 1990): a soil pore structure can be modelled by a Sierpinski carpet, a self-similar fractal with holes at all scales; the water retention curve of the carpet is directly related to its fractal dimension and to the Brooks–Corey (Campbell) empirical model, with higher dimensions mimicking clay-type soils (very slow dewatering) and lower dimensions sandy soils (rapid dewatering); the fractal model removes the empirical fitting parameters of the retention models and replaces them with an intrinsic parameter, the dimension.</p>
<p>The critique: in the review of Ghanbarian-Alavijeh, Millán and Huang (2011), the main drawback of the Tyler–Wheatcraft model is that it has no lower scale cut-off, iterates infinitely and so gives unit porosity, which is unrealistic; the pore-solid-fractal model of Perrier et al. seemed to them the most consistent approach; in practice, unique values of the fitted parameters may be hard to obtain from retention data for a given soil.</p>`,
math: `<h3>The carpet and its drainage curve</h3>
<p>Divide a square into <span class="m">b × b</span> cells and remove <span class="m">n</span> of them as pores; repeat in each remaining cell, down to <span class="m">k</span> levels. The solid left after level <span class="m">i</span> has area fraction <span class="m">((b² − n)/b²)<sup>i</sup></span>, and the mass fractal dimension of the solid is</p>
<div class="eq">D = ln(b² − n) / ln b  (for b = 3 and n = 1: D = ln 8 / ln 3 ≈ 1.893).</div>
<p>Pores created at level <span class="m">i</span> have size <span class="m">l<sub>i</sub> = b<sup>−i</sup></span>. Under capillarity, a pore of size <span class="m">l</span> drains at suction <span class="m">h ∝ 1/l</span>, so the pores of level <span class="m">i</span> drain at <span class="m">h<sub>i</sub> = h<sub>min</sub> b<sup>i</sup></span>. The water left when level-<span class="m">i</span> pores have drained is the area of all smaller pores, which, assuming the process continues indefinitely, is the area still solid at level <span class="m">i</span>:</p>
<div class="eq">θ(h<sub>i</sub>) = ((b² − n)/b²)<sup>i</sup> = (h<sub>i</sub>/h<sub>min</sub>)<sup>−(2 − D)</sup>.</div>
<p>That is a Brooks–Corey law, <span class="m">θ ∝ h<sup>−λ</sup></span>, with <span class="m">λ = E − D</span> where <span class="m">E = 2</span> is the embedding dimension. For a three-dimensional carpet (a Menger sponge) <span class="m">E = 3</span>. This derivation is mine, following the idea of the paper; it uses unit porosity at infinite resolution, which is exactly the drawback noted in the review.</p>`,
sim: `<p>A 243 by 243 carpet with five levels of pores. <b>Pores per cell</b> sets how many of the nine cells are removed at each level (1 to 4), which sets the dimension from 1.89 down to 1.46. Suction is raised from low to high over about six seconds: pores whose level is larger (bigger) than the current suction drain first and turn white; smaller pores stay water-filled (blue); solid is brown. <b>Levels drained</b> is not a control: it is the animated suction.</p>
<p>The right panel plots water content against suction on log-log axes at each level, fits the slope, and prints it against the slope predicted from the dimension, −(2 − D). <b>Layout</b> chooses whether the removed cells are placed in a regular pattern or shuffled at random at each level, which keeps the dimension but destroys the exact self-similarity.</p>`,
caveats: `<p>The carpet is an idealisation. It has five levels, so the power law spans a factor of 81 in suction (about two decades), and the first and last levels are affected by finite size. A real soil's retention curve also depends on hysteresis, on solid-fraction changes with moisture, and on the texture, and fractal models of the retention curve have been criticised for physical consistency and for the weak identifiability of the dimension from data. I do not give any measured fractal dimension of a real soil because I did not verify one from a primary source. The correlations reported in the literature between fitted fractal dimension and soil properties (such as clay content or water content at the wilting point) are empirical regressions from specific data sets.</p>`,
frontier: `<p>Current work uses prefractal and pore-solid-fractal models with finite upper and lower cut-offs (Perrier et al.; Bird et al.), models of hydraulic conductivity from the same structure, and imaging of soil pore networks by X-ray tomography to test whether pore structure is scale-invariant over the range relevant to water retention.</p>`,
build: `<p>Take a measured retention curve of a soil (water content against suction) from an open soil database, plot it on log-log axes, and fit a straight line over the range where it is straight. Report the slope and the corresponding fractal dimension <span class="m">D = 3 − λ</span> under the Tyler–Wheatcraft interpretation, and fit a second model to the same data to see whether the data can tell them apart.</p>`,
uses: `<p>Fractal models are used in soil physics research to parameterise retention curves, and regressions have been published that estimate the fractal dimension from readily measured soil properties, for example from clay content (Huang and Zhang 2005, R² = 0.82) or water content at wilting point (Ghanbarian-Alavijeh and Millán 2009, R² = 0.97), as summarised in the 2011 review. Empirical retention functions (Brooks–Corey, van Genuchten) remain among the established alternatives, and I found no evidence in the sources I checked that fractal models have replaced them in routine practice.</p>`
},
sources: [
 { t: "S. W. Tyler, S. W. Wheatcraft, Fractal processes in soil water retention, Water Resources Research 26 (1990) 1047–1054.", u: "https://doi.org/10.1029/wr026i005p01047" },
 { t: "B. Ghanbarian-Alavijeh, H. Millán, G. Huang, A review of fractal, prefractal and pore-solid-fractal models for parameterizing the soil water retention curve, Canadian Journal of Soil Science 91 (2011) 1–14.", u: "https://doi.org/10.4141/cjss10008" },
 { t: "S. W. Tyler, S. W. Wheatcraft, Application of fractal mathematics to soil water retention estimation, Soil Science Society of America Journal 53 (1989) 987–996.", u: "https://doi.org/10.2136/sssaj1989.03615995005300040001x" },
 { t: "E. Perrier, M. Rieu, G. Sposito and G. de Marsily, Models of the water retention curve for soils with a fractal pore size distribution, Water Resources Research 32 (1996) 3025–3031.", u: "https://doi.org/10.1029/96WR01779" }
],
controls: [
 { k: "n", label: "Pores per cell", min: 1, max: 4, step: 1, v: 1 },
 { k: "lay", label: "Layout", options: [["reg", "regular carpet"], ["rnd", "shuffled each level"]], v: "reg" }
],
sim: {
 init(S) {
  const d = S.data, rnd = S.rand, N = 243, L = 5, n = S.p.n; d.N = N; d.L = L;
  const sets = { 1: [4], 2: [3, 5], 3: [1, 4, 7], 4: [1, 3, 5, 7] }; const base = sets[n];
  // for each level choose which cell indices are pores (regular: same each level and cell; shuffled: random per parent cell)
  d.lev = new Int8Array(N * N).fill(0); // 0 = solid, k = pore of level k
  const rec = (x0, y0, size, lvl) => { if (lvl > L) return; const s3 = size / 3; let idxs = base; if (S.p.lay === 'rnd') { const a = [0, 1, 2, 3, 4, 5, 6, 7, 8]; for (let i = 8; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } idxs = a.slice(0, n); }
   for (let k = 0; k < 9; k++) { const cx = x0 + (k % 3) * s3, cy = y0 + Math.floor(k / 3) * s3; if (idxs.includes(k)) { for (let y = cy; y < cy + s3; y++) for (let x = cx; x < cx + s3; x++) d.lev[y * N + x] = lvl; } else rec(cx, cy, s3, lvl + 1); } };
  rec(0, 0, N, 1);
  d.cntL = new Array(L + 1).fill(0); for (let i = 0; i < N * N; i++) d.cntL[d.lev[i]]++;
  d.Dth = Math.log(9 - n) / Math.log(3);
  // theta after draining levels <= j
  d.theta = []; let dr = 0; for (let j = 0; j <= L; j++) { if (j > 0) dr += d.cntL[j]; d.theta.push(1 - dr / (N * N)); }
  const xs = [], ys = []; for (let j = 0; j <= L; j++) if (d.theta[j] > 0) { xs.push(j * Math.log10(3)); ys.push(Math.log10(d.theta[j])); } d.slope = U_slope(xs, ys); d.xs = xs; d.ys = ys;
  function U_slope(xs, ys) { const n2 = xs.length; let sx = 0, sy = 0, sxx = 0, sxy = 0; for (let i = 0; i < n2; i++) { sx += xs[i]; sy += ys[i]; sxx += xs[i] * xs[i]; sxy += xs[i] * ys[i]; } return (n2 * sxy - sx * sy) / (n2 * sxx - sx * sx); }
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = d.N, L = d.L, su = Math.min(L, S.t / 1.2), j = Math.floor(su);
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  if (!d.buf) d.buf = U.buffer(N, N);
  for (let i = 0; i < N * N; i++) { const l = d.lev[i]; if (l === 0) d.buf.set(i, 120, 84, 52); else if (l <= j) d.buf.set(i, 240, 240, 235); else d.buf.set(i, 70, 130, 220); }
  const vw = Math.min(W * 0.5, H - 70); d.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, 14, 34, vw, vw); ctx.imageSmoothingEnabled = true;
  U.text(ctx, 'carpet soil: brown solid, white = drained pore, blue = water-filled pore; suction level ' + j + ' of ' + L, 14, 22, { color: '#fff' });
  const px = 14 + vw + 56, pw = W - px - 16, py = 60, ph = H * 0.42;
  const P = U.plot(ctx, px, py, pw, ph, [0, 2.6], [-1.6, 0.1], { xl: 'log10 suction h (in units of the smallest)', yl: 'log10 water content θ', title: 'retention curve of the carpet' });
  ctx.fillStyle = '#8fd3ff'; for (let k = 0; k <= L; k++) { if (d.theta[k] <= 0) continue; const X = P.X(k * Math.log10(3)), Y = P.Y(Math.log10(d.theta[k])); ctx.fillRect(X - 3, Y - 3, 6, 6); if (k === j) { ctx.strokeStyle = '#fff'; ctx.strokeRect(X - 6, Y - 6, 12, 12); } }
  const b0 = d.ys[0] - d.slope * d.xs[0]; ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(b0)); ctx.lineTo(P.X(2.6), P.Y(b0 + d.slope * 2.6)); ctx.stroke();
  U.text(ctx, 'measured slope ' + d.slope.toFixed(2) + '   predicted −(2 − D) = ' + (-(2 - d.Dth)).toFixed(2) + '  (D = ' + d.Dth.toFixed(2) + ')', px, py + ph + 40, { color: '#fff' });
  U.text(ctx, 'Tyler & Wheatcraft 1990: higher D = clay-like, slow dewatering', px, py + ph + 60, { color: '#f2994a', size: 12 });
  S.say('Pore carpet with D = ' + d.Dth.toFixed(2) + ': measured retention slope ' + d.slope.toFixed(2) + ', predicted −(2 − D) = ' + (-(2 - d.Dth)).toFixed(2) + ' (agreement is by construction). Published: the fractal model relates the retention curve to the dimension and to Brooks–Corey, with higher D like clay and lower D like sand (Tyler and Wheatcraft 1990); the model has no lower cut-off and is debated.');
  if (S.t > 9.5) return false;
 }
}
});
