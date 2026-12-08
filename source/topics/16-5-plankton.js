ATLAS.topic({
id: "16.5",
title: "Plankton patches in the ocean",
hook: "Phytoplankton form patches inside patches. Satellite and ship records of chlorophyll show power-law spectra over a range of scales, which turbulent stirring of a growing population can produce.",
verdict: { answer: "partly", text: "Chlorophyll concentration varies over many scales with a power-law variance spectrum over some range (a Landsat scene south of Iceland gave a slope of about −2.92; Gower, Denman and Holyer 1980), and stirring of a growing population by turbulence reproduces this kind of spectrum (Abraham 1998). But the spectral slope is not a universal number, the range is limited, and a spectrum is not a fractal dimension: I know of no accepted fractal dimension for plankton patches." },
status: "empirical",
statusNote: "Power-law spectra of chlorophyll are measured and have a standard stirring-plus-growth explanation; the exponents vary between regions and seasons, and the fractal-dimension language is not established.",
dim: null,
tags: ["phytoplankton", "patchiness", "turbulent stirring", "power spectrum", "satellite"],
kin: ["12.4", "16.4", "17.3"],
sections: {
plain: `<p>From a ship or a satellite, the green of chlorophyll in the sea is never even. There are blooms hundreds of kilometres across, streaks tens of kilometres long and finer filaments within them. Plankton are carried by water, and the water is stirred by eddies of every size, so a patch is stretched into a ribbon, the ribbon is folded, and the folds are stretched again. Meanwhile the plankton grow and die, which tends to smooth the pattern back toward the local conditions.</p>
<p>The measurement is a spectrum: cut the chlorophyll record into waves of different length and ask how much variance each carries. For a stirred substance the answer often falls off as a power of the wavenumber, so that no single patch size dominates. That is the sense in which plankton patchiness is scale-free. It is a statement about variance at different scales, not about a shape with a dimension.</p>
<p>The animation stirs a growing population with a made-up smooth flow and measures its spectrum live. Faster stirring builds more fine structure; faster growth toward the local background erases it. Neither control makes the model produce the oceanic number, and that is the point: the slope depends on the balance.</p>`,
claim: `<p>Claim, in two parts. First (Gower, Denman and Holyer 1980): the spatial variance spectrum of phytoplankton chlorophyll from a Landsat image off Iceland was a power law, with a slope reported as −2.92. Their reply to a critique (Lesieur and Sadourny 1981) stresses that phytoplankton are not a passive scalar, because they grow and die on time scales short compared with the life of eddies. Second (Abraham 1998): ship-transect spectra of plankton in surface waters have a power-law form over horizontal scales of about 1 to 100 km, and a model of turbulent stirring of phytoplankton and zooplankton populations generates such spectra, with phytoplankton resembling physical tracers such as sea-surface temperature and zooplankton being more variable at short scales.</p>`,
math: `<h3>Stirring and growth</h3>
<p>Let <span class="m">c(x,t)</span> be a concentration carried by an incompressible flow <span class="m">u</span> and relaxing toward a smooth background <span class="m">B(x)</span> at rate <span class="m">r</span>:</p>
<div class="eq">∂c/∂t + u·∇c = r (B − c) + κ∇²c.</div>
<p>The variance spectrum <span class="m">E(k)</span> is the variance carried by wavenumbers of magnitude <span class="m">k</span>. In a purely stirred, non-growing scalar, large scales feed small scales until diffusion removes the variance. With growth, scales whose stirring time <span class="m">1/(k u<sub>k</sub>)</span> is longer than <span class="m">1/r</span> are relaxed before they are stretched, so structure on small scales survives only where stirring is faster than growth. Denman, Okubo and Platt (1977) derived a spectrum for a growing, turbulently stirred population which follows the turbulence spectrum at high wavenumbers and flattens below a characteristic wavenumber set by the growth rate and the dissipation rate of turbulent energy; their estimate of the corresponding length was of order 1 to 100 km. This is a model result, not a measurement.</p>
<h3>A slope is not a dimension</h3>
<p>A power-law spectrum <span class="m">E(k) ∝ k<sup>−β</sup></span> describes a self-affine field. A fractal dimension of a field's isosurfaces can be tied to β for ideal fractional Brownian surfaces, but real chlorophyll fields are intermittent and the relation is not established for them.</p>`,
sim: `<p>A 64 by 64 periodic field of concentration is stirred by a smooth incompressible flow made of six sinusoidal modes whose phases drift in time. It is advected by a semi-Lagrangian step and relaxed toward a smooth large-scale background at rate <b>Growth rate</b>; <b>Stirring speed</b> scales the flow. Every few frames the two-dimensional power spectrum is computed with a fast Fourier transform, summed in rings of equal wavenumber, averaged over recent frames, and a straight line is fitted over wavenumbers 2 to 12 on log-log axes.</p>
<p>The dashed line has the slope −2.92 from Gower et al. 1980 for comparison. The model is not tuned to it. Numerical diffusion in the advection step removes the finest scales; that is a property of the code, not of the ocean.</p>`,
caveats: `<p>The published slope comes from one Landsat scene and was criticised at the time on the grounds that the range may be close to the scale at which quasi-geostrophic turbulence theory stops applying and that a regression slope depends on the range chosen (Lesieur and Sadourny 1981). Later ship data (as summarised by Abraham 1998) give power laws over 1 to 100 km, but exponents differ between data sets and seasons. Spectra of satellite chlorophyll can also be limited by sensor noise at small scales. Nothing here shows that plankton patches have a fractal dimension; their boundaries are set by stirring and by biology together. The animation's flow is invented and two-dimensional; real surface flow also has vertical motion and fronts.</p>`,
frontier: `<p>Work continues on how biology (growth, grazing, swimming) shapes the spectrum differently for phytoplankton and zooplankton, on submesoscale filaments revealed by high-resolution satellites and gliders, and on whether patchiness affects ecosystem productivity and grazing encounter rates.</p>`,
build: `<p>Take a clear-sky ocean-colour image of a bloom, subtract a smooth trend, compute its two-dimensional power spectrum, and fit a line to the ring-averaged spectrum on log-log axes. Report the range of wavenumbers used and the fit uncertainty, then repeat on a second date and see how much the slope moves.</p>`,
uses: `<p>No established practical use of a fractal description of plankton patches. Ocean-colour satellites are used operationally to map chlorophyll, but I know of no standard product that depends on a fractal dimension. In research, spectral slopes are used to test models of stirring and population dynamics against observation and to judge how sampling at one scale misrepresents another.</p>`
},
sources: [
 { t: "J. F. R. Gower, K. L. Denman, R. J. Holyer, Phytoplankton patchiness indicates the fluctuation spectrum of mesoscale oceanic structure, Nature 288 (1980) 157–159.", u: "https://doi.org/10.1038/288157a0" },
 { t: "K. L. Denman, A. Okubo, T. Platt, The chlorophyll fluctuation spectrum in the sea, Limnology and Oceanography 22 (1977) 1033–1038.", u: "https://doi.org/10.4319/lo.1977.22.6.1033" },
 { t: "E. R. Abraham, The generation of plankton patchiness by turbulent stirring, Nature (5 February 1998).", u: "https://www.nature.com/articles/35361" },
 { t: "M. R. Lesieur, R. Sadourny, Satellite-sensed turbulent ocean structure, Nature 294 (1981) 673, with reply by Gower et al.", u: "https://doi.org/10.1038/294673a0" }
],
controls: [
 { k: "stir", label: "Stirring speed", min: 0.4, max: 3, step: 0.2, v: 1.4 },
 { k: "grow", label: "Growth rate", min: 0.02, max: 1.2, step: 0.02, v: 0.2 }
],
sim: {
 init(S) {
  const d = S.data, N = 64, rnd = S.rand; d.N = N; d.c = new Float32Array(N * N); d.nc = new Float32Array(N * N);
  d.modes = []; for (let m = 0; m < 6; m++) { const kx = 1 + Math.floor(rnd() * 3), ky = 1 + Math.floor(rnd() * 3); d.modes.push({ kx: rnd() < 0.5 ? -kx : kx, ky: rnd() < 0.5 ? -ky : ky, a: 0.5 + rnd() * 0.7, ph: rnd() * 6.283, w: (rnd() - 0.5) * 1.6 }); }
  d.bg = new Float32Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { d.bg[j * N + i] = 0.5 + 0.5 * Math.sin(6.283 * j / N) * 0.9 + 0.1 * Math.cos(6.283 * i / N); d.c[j * N + i] = d.bg[j * N + i]; }
  d.E = null; d.beta = NaN; d.tm = 0;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = d.N, c = d.c, nc = d.nc, st = S.p.stir, r = S.p.grow;
  d.tm += 0.02;
  const M = d.modes; const h = 0.002 * st;
  for (let step = 0; step < 2; step++) {
   for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i / N, y = j / N; let u = 0, v = 0;
    for (let m = 0; m < 6; m++) { const q = M[m], arg = 6.283 * (q.kx * x + q.ky * y) + q.ph + q.w * d.tm, cs = Math.cos(arg) * 6.283 * q.a; u += cs * q.ky; v -= cs * q.kx; }
    let sx = (x - u * h * 0.5 + 1) % 1 * N, sy = (y - v * h * 0.5 + 1) % 1 * N;
    const i0 = Math.floor(sx), j0 = Math.floor(sy), fx = sx - i0, fy = sy - j0, i1 = (i0 + 1) % N, j1 = (j0 + 1) % N, ii = i0 % N, jj = j0 % N;
    const v00 = c[jj * N + ii], v10 = c[jj * N + i1], v01 = c[j1 * N + ii], v11 = c[j1 * N + i1];
    let val = v00 * (1 - fx) * (1 - fy) + v10 * fx * (1 - fy) + v01 * (1 - fx) * fy + v11 * fx * fy;
    val += r * 0.03 * (d.bg[j * N + i] - val);
    nc[j * N + i] = val;
   }
   c.set(nc);
  }
  if (S.n % 4 === 0) {
   const re = new Float64Array(N * N), im = new Float64Array(N * N); let mean = 0; for (let i = 0; i < N * N; i++) mean += c[i]; mean /= N * N;
   for (let i = 0; i < N * N; i++) re[i] = c[i] - mean;
   const r1 = new Float64Array(N), i1 = new Float64Array(N);
   for (let y = 0; y < N; y++) { for (let x = 0; x < N; x++) { r1[x] = re[y * N + x]; i1[x] = 0; } U.fft(r1, i1); for (let x = 0; x < N; x++) { re[y * N + x] = r1[x]; im[y * N + x] = i1[x]; } }
   for (let x = 0; x < N; x++) { for (let y = 0; y < N; y++) { r1[y] = re[y * N + x]; i1[y] = im[y * N + x]; } U.fft(r1, i1); for (let y = 0; y < N; y++) { re[y * N + x] = r1[y]; im[y * N + x] = i1[y]; } }
   const K = 24, E = new Float64Array(K);
   for (let ky = 0; ky < N; ky++) for (let kx = 0; kx < N; kx++) { const fx = kx > N / 2 ? kx - N : kx, fy = ky > N / 2 ? ky - N : ky, k = Math.round(Math.hypot(fx, fy)); if (k >= 1 && k < K) E[k] += re[ky * N + kx] ** 2 + im[ky * N + kx] ** 2; }
   if (!d.E) d.E = Array.from(E); else for (let k = 1; k < K; k++) d.E[k] = 0.85 * d.E[k] + 0.15 * E[k];
   const xs = [], ys = []; for (let k = 2; k <= 12; k++) if (d.E[k] > 0) { xs.push(Math.log10(k)); ys.push(Math.log10(d.E[k])); }
   if (xs.length > 4) d.beta = U.slope(xs, ys);
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const vw = Math.min(W * 0.5, H - 70), ox = 14, oy = 34;
  if (!d.buf) d.buf = U.buffer(N, N);
  let lo = 1e9, hi = -1e9; for (let i = 0; i < N * N; i++) { if (c[i] < lo) lo = c[i]; if (c[i] > hi) hi = c[i]; }
  for (let i = 0; i < N * N; i++) { const t = (c[i] - lo) / (hi - lo + 1e-9); const col = U.cmap('viridis', t); d.buf.set(i, col[0], col[1], col[2]); }
  d.buf.put(); ctx.imageSmoothingEnabled = true; ctx.drawImage(d.buf.canvas, ox, oy, vw, vw);
  U.text(ctx, 'chlorophyll-like field stirred by a made-up flow (yellow = high)', ox, 22, { color: '#fff' });
  const px = ox + vw + 50, pw = W - px - 16, py = 60, ph = H * 0.5;
  if (d.E) {
   const lx = [], ly = []; for (let k = 1; k < 24; k++) if (d.E[k] > 0) { lx.push(Math.log10(k)); ly.push(Math.log10(d.E[k])); }
   const ymax = Math.max(...ly) + 0.3, ymin = ymax - 6;
   const P = U.plot(ctx, px, py, pw, ph, [0, 1.4], [ymin, ymax], { xl: 'log10 wavenumber k (1 = whole domain)', yl: 'log10 variance in ring', title: 'variance spectrum of the field' });
   ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 2; ctx.beginPath(); lx.forEach((v, i) => { const X = P.X(v), Y = P.Y(Math.max(ymin, ly[i])); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
   ctx.setLineDash([5, 4]); ctx.strokeStyle = '#f2994a'; ctx.beginPath(); const x0 = Math.log10(2), y0 = ly[1]; ctx.moveTo(P.X(x0), P.Y(y0)); ctx.lineTo(P.X(1.1), P.Y(y0 - 2.92 * (1.1 - x0))); ctx.stroke(); ctx.setLineDash([]);
   U.text(ctx, 'orange: slope −2.92 (Landsat scene, Gower 1980)', px + 6, py + ph - 8, { color: '#f2994a', size: 12 });
   U.text(ctx, 'model slope over k = 2 to 12: ' + (isNaN(d.beta) ? '…' : d.beta.toFixed(2)), px, py + ph + 40, { color: '#fff' });
   S.say('Stirred and growing field: model spectral slope ' + (isNaN(d.beta) ? 'not yet' : d.beta.toFixed(2)) + ' over k = 2 to 12. Published: about −2.92 for one Landsat scene south of Iceland (Gower et al. 1980); ship transects show power laws over 1 to 100 km (Abraham 1998). The slope depends on stirring versus growth, so it is not a universal fractal number.');
  }
 }
}
});
