ATLAS.topic({
id: "7.7",
title: "Self-affine topography",
hook: "Natural landscapes are statistically self-affine: rescale horizontal distance by λ and heights by λ<sup>H</sup> and the surface looks the same. The Hurst exponent H sets the graph dimension 3 − H, the roughness spectrum k<sup>−(2H+2)</sup> and the variogram r<sup>2H</sup>. The animation synthesizes surfaces by spectral synthesis, renders shaded relief and recovers H with three estimators.",
status: "mixed",
statusNote: "Self-affine scaling of topography over a limited range of scales is an empirical, widely used description; the identification of one Hurst exponent per planet is not supported, since measured roughness is scale- and terrain-dependent (Shepard et al. 2001); the spectral-synthesis identities (spectrum, variogram, dimension) are mathematical.",
dim: { value: 2.3, lo: 2.1, hi: 2.5, approx: true, text: "box-counting dimension of the graph of a self-affine surface, D = 3 − H; for H between 0.5 and 0.9 this is 2.5 to 2.1 (a profile has 2 − H); the animation default H = 0.7 gives 2.3" },
tags: ["topography", "Hurst exponent", "spectral synthesis", "variogram", "planetary surfaces", "self-affine"],
kin: ["7.1", "7.3", "1.1", "1.2"],
sections: {
claim: `<p>A surface <span class="m">z(x)</span> over the plane is self-affine if <span class="m">z(λx) ≐ λ<sup>H</sup> z(x)</span> in distribution, with <span class="m">0 &lt; H &lt; 1</span>. Fractional Brownian surfaces are the Gaussian model (Mandelbrot and Van Ness 1968; Voss's spectral synthesis). Terrestrial and planetary topography has been described this way since Sayles and Thomas (1978), who argued from spectra of surface profiles that surface topography is a nonstationary random process with power-law spectra, and in Mandelbrot's fractal-relief models. Roughness analyses of planetary surfaces (Shepard et al. 2001 for the methodology and Aharonson, Zuber and Rothman 2001 for Mars from MOLA laser altimetry) use variograms, structure functions and spectra.</p>
<p>The claim made in this plate is precise and mathematical: for a Gaussian field with Hurst exponent <span class="m">H</span>, the 2D radial power spectrum is <span class="m">k<sup>−(2H+2)</sup></span>, the 1D spectrum of a profile is <span class="m">k<sup>−(2H+1)</sup></span>, the variogram is <span class="m">γ(r) ∝ r<sup>2H</sup></span>, and the box dimension of the graph is <span class="m">3 − H</span> (<span class="m">2 − H</span> for a profile). The empirical question, which values of <span class="m">H</span>, over which scales, real terrain has, is not settled by a single number, and is discussed under caveats.</p>`,
math: `<h3>Definitions</h3>
<p>The variogram (semi-variance) of a stationary-increment field is <span class="m">γ(r) = ½⟨(z(x + r) − z(x))²⟩</span>. For fractional Brownian surfaces</p>
<div class="eq">γ(r) = ½ σ² |r|<sup>2H</sup>, &nbsp; S<sub>2D</sub>(k) ∝ k<sup>−(2H+2)</sup>, &nbsp; S<sub>1D</sub>(k) ∝ k<sup>−(2H+1)</sup>.</div>
<p>The 1D spectrum of a transect is the 2D spectrum integrated over the perpendicular wavenumber (projection-slice), which lowers the exponent by 1. Both spectra are written for a single realization as periodograms and require windowing or periodic synthesis to avoid leakage.</p>
<h3>Dimensions</h3>
<p class="thm"><b>Theorem (graph dimension of fBm).</b> For fractional Brownian motion with Hurst exponent <span class="m">H</span> on <span class="m">ℝ<sup>d</sup></span> the graph has Hausdorff and box dimension <span class="m">d + 1 − H</span> almost surely (Adler 1981; Falconer 1990). Hence <span class="m">2 − H</span> for a profile and <span class="m">3 − H</span> for a surface.</p>
<p>The graph dimension measures roughness at small scales only; the large-scale behaviour is governed by the corner wavelength (see below) and the prefactor <span class="m">σ</span>, the topothesy. Two surfaces can share <span class="m">H</span> and have different rms height at a given scale.</p>
<h3>Spectral synthesis</h3>
<p>Draw complex Gaussian coefficients <span class="m">c<sub>k</sub></span> with variance <span class="m">|k|<sup>−(2H+2)</sup></span> on a grid and take the inverse FFT (real part). This is the algorithm of Voss (1985) and Saupe. It generates a periodic surface whose spectrum is exact up to the grid cutoffs at wavelengths of 1 pixel and the box size. It is not exactly fBm (the field is stationary with finite variance, and increments are only fBm-like between the box size and the pixel), but the statistics of increments follow <span class="m">r<sup>2H</sup></span> for <span class="m">r</span> much smaller than the box (Peitgen and Saupe, <i>The Science of Fractal Images</i>, 1988, review the approximations; the Fourier method has no extra bias but imposes periodicity).</p>
<h3>Estimating H</h3>
<p>Three estimators are compared: (i) the variogram slope, <span class="m">2H</span>; (ii) the slope of the 1D transect spectrum, <span class="m">−(2H+1)</span>; (iii) the slope of the radially averaged 2D spectrum, <span class="m">−(2H+2)</span>. Their biases differ: spectral estimators suffer leakage when spectra are steep (<span class="m">H</span> close to 1, slope steeper than <span class="m">−3</span> in 1D), while variograms are biased by trends and by small-lag discretization. On real data, windowing, detrending, and fitting range matter at the level of 0.1 in <span class="m">H</span>.</p>
<p class="warn">A power-law spectrum is a necessary, not a sufficient, condition for self-affinity: a surface with spectral corner wavelengths, craters or a dichotomy will show different exponents in different bands. This is why Shepard et al. (2001) recommend scale-dependent roughness parameters rather than one exponent.</p>`,
sim: `<p>A 256 × 256 periodic surface is synthesized by spectral synthesis (complex Gaussian coefficients with amplitude <span class="m">k<sup>−(H+1)</sup></span>, real part of the inverse FFT) for the slider value of <span class="m">H</span>. It is rendered as shaded relief (Lambertian hillshade with a rotating illumination azimuth) coloured by elevation. The moving line is a transect, shown as a profile under the map. Three estimators are then computed from the finished surface, not from the input exponent: (i) the variogram averaged over all rows and columns for lags 1 to 64, fitted for lags 2 to 32 (slope <span class="m">2H</span>); (ii) the periodogram of every row, averaged, fitted over wavenumbers <span class="m">k = 4…64</span> (slope <span class="m">−(2H+1)</span>); (iii) the radially averaged 2D periodogram over <span class="m">k = 4…64</span> (slope <span class="m">−(2H+2)</span>). The right-hand plots show the data against the fits and the three estimates are printed with the input value.</p>`,
caveats: `<p>This is a synthetic surface, not data: no real DEM, altimeter profile or bathymetric track is used. For Earth and Mars the measured roughness depends on scale, terrain, instrument and estimator, and different bands give different exponents. Shepard et al. (2001) argue that single Hurst exponents are misleading and that roughness must be treated as scale-dependent; Aharonson et al. (2001) find that the long-wavelength spectra of the Martian lowlands and highlands differ, and invoke sedimentation and cratering to explain the behaviour at different wavelengths. A widely repeated textbook benchmark is that terrestrial topographic profiles have spectra close to <span class="m">k<sup>−2</sup></span> (Brownian, <span class="m">H ≈ 0.5</span>); I could not verify specific values in the primary literature for this plate, and the numbers in published surveys vary with band and terrain, so no planetary value of <span class="m">H</span> is asserted here. The spectral synthesis also produces Gaussian, stationary surfaces without the drainage networks, valleys, scarps and craters that real erosion creates: real landscapes are non-Gaussian and anisotropic.</p>`,
frontier: `<p>Recent work moves from single exponents to multiscale and multifractal descriptions of topography (wavelet leaders, structure functions of higher order) and to the physical origin of the spectra: landscape-evolution models with diffusion, advection and threshold erosion produce characteristic spectral breaks, and the dependence of roughness spectra on lithology and climate is used to infer erosion processes from DEMs. For planets, new altimetry (lunar, Mercury, Mars) provides global roughness maps at several baselines, used for landing-site selection and for radar-scattering models, where the Hurst exponent and rms slope at the radar wavelength control the backscatter.</p>`,
build: `<p>Download a 1-arc-second DEM (SRTM or Copernicus) for a mountain region and for a plain, extract many 256-point transects, and estimate <span class="m">H</span> by variogram and spectral methods over several fitting bands. Plot the local <span class="m">H</span> against scale. If the exponent changes systematically with the band, this is the content of the "scale-dependent roughness" argument, and the break scale usually corresponds to hillslope length. Then add a break to the spectral synthesis code to reproduce the DEM.</p>`
},
sources: [
 { t: "B. B. Mandelbrot, J. W. Van Ness, Fractional Brownian motions, fractional noises and applications, SIAM Rev. 10 (1968) 422–437.", u: "https://doi.org/10.1137/1010093" },
 { t: "R. S. Sayles, T. R. Thomas, Surface topography as a nonstationary random process, Nature 271 (1978) 431–434.", u: "https://doi.org/10.1038/271431a0" },
 { t: "R. F. Voss, Random fractal forgeries, in: Fundamental Algorithms for Computer Graphics, Springer (1985) 805–835." },
 { t: "M. K. Shepard, B. A. Campbell, M. H. Bulmer, T. G. Farr, L. R. Gaddis, J. J. Plaut, The roughness of natural terrain: a planetary and remote sensing perspective, J. Geophys. Res. 106 (2001) 32777–32795.", u: "https://doi.org/10.1029/2000JE001429" },
 { t: "O. Aharonson, M. T. Zuber, D. H. Rothman, Statistics of Mars' topography from the Mars Orbiter Laser Altimeter: slopes, correlations, and physical models, J. Geophys. Res. 106 (2001) 23723–23735.", u: "https://doi.org/10.1029/2000JE001403" },
 { t: "D. L. Turcotte, Fractals and Chaos in Geology and Geophysics, 2nd ed., Cambridge University Press (1997)." }
],
controls: [
 { k: "H", label: "Hurst exponent H", min: 0.3, max: 0.9, step: 0.1, v: 0.7 }
],
sim: {
 init(S) {
  const n = 256, N = n * n, H = S.p.H, R = S.rand, U = S.U;
  const re = new Float64Array(N), im = new Float64Array(N);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const kx = x <= n / 2 ? x : x - n, ky = y <= n / 2 ? y : y - n, k = Math.hypot(kx, ky); if (k === 0) continue; const a = Math.pow(k, -(H + 1)); re[y * n + x] = a * U.gauss(R); im[y * n + x] = a * U.gauss(R); }
  const rr = new Float64Array(n), ri = new Float64Array(n);
  for (let y = 0; y < n; y++) { for (let x = 0; x < n; x++) { rr[x] = re[y * n + x]; ri[x] = im[y * n + x]; } U.fft(rr, ri, true); for (let x = 0; x < n; x++) { re[y * n + x] = rr[x]; im[y * n + x] = ri[x]; } }
  for (let x = 0; x < n; x++) { for (let y = 0; y < n; y++) { rr[y] = re[y * n + x]; ri[y] = im[y * n + x]; } U.fft(rr, ri, true); for (let y = 0; y < n; y++) re[y * n + x] = rr[y]; }
  const z = Float32Array.from(re); let m = 0, s2 = 0; for (let i = 0; i < N; i++) m += z[i]; m /= N; for (let i = 0; i < N; i++) s2 += (z[i] - m) ** 2; const sd = Math.sqrt(s2 / N); for (let i = 0; i < N; i++) z[i] = (z[i] - m) / sd;
  // variogram
  const vg = []; for (let r = 1; r <= 64; r++) { let a = 0; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const d1 = z[y * n + (x + r) % n] - z[y * n + x], d2 = z[((y + r) % n) * n + x] - z[y * n + x]; a += d1 * d1 + d2 * d2; } vg.push([Math.log10(r), Math.log10(0.5 * a / (2 * N))]); }
  const vf = vg.filter(p => p[0] >= Math.log10(2) - 1e-9 && p[0] <= Math.log10(32) + 1e-9); const sv = U.slope(vf.map(p => p[0]), vf.map(p => p[1]));
  // 1D spectrum averaged over rows
  const P1 = new Float64Array(n / 2 + 1);
  for (let y = 0; y < n; y++) { for (let x = 0; x < n; x++) { rr[x] = z[y * n + x]; ri[x] = 0; } U.fft(rr, ri); for (let k = 1; k <= n / 2; k++) P1[k] += rr[k] * rr[k] + ri[k] * ri[k]; }
  const s1 = []; for (let k = 4; k <= 64; k++) s1.push([Math.log10(k), Math.log10(P1[k] / n)]);
  const f1 = U.slope(s1.map(p => p[0]), s1.map(p => p[1]));
  // 2D radial spectrum
  const fr = Float64Array.from(z), fi = new Float64Array(N);
  for (let y = 0; y < n; y++) { for (let x = 0; x < n; x++) { rr[x] = fr[y * n + x]; ri[x] = 0; } U.fft(rr, ri); for (let x = 0; x < n; x++) { fr[y * n + x] = rr[x]; fi[y * n + x] = ri[x]; } }
  for (let x = 0; x < n; x++) { for (let y = 0; y < n; y++) { rr[y] = fr[y * n + x]; ri[y] = fi[y * n + x]; } U.fft(rr, ri); for (let y = 0; y < n; y++) { fr[y * n + x] = rr[y]; fi[y * n + x] = ri[y]; } }
  const acc = new Float64Array(n / 2 + 1), cn = new Float64Array(n / 2 + 1);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const kx = x <= n / 2 ? x : x - n, ky = y <= n / 2 ? y : y - n, k = Math.round(Math.hypot(kx, ky)); if (k >= 1 && k <= n / 2) { acc[k] += fr[y * n + x] ** 2 + fi[y * n + x] ** 2; cn[k]++; } }
  const s2d = []; for (let k = 4; k <= 64; k++) s2d.push([Math.log10(k), Math.log10(acc[k] / cn[k])]);
  const f2 = U.slope(s2d.map(p => p[0]), s2d.map(p => p[1]));
  Object.assign(S.data, { n, N, H, z, vg, sv, s1, f1, s2d, f2, buf: U.buffer(n, n) });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, n = d.n, z = d.z, b = d.buf;
  const az = S.t * 0.35 + 2.2, lx = Math.cos(az), ly = Math.sin(az), lz = 0.75;
  const ex = 2.2 * Math.pow(n / 8, 0) / (0.5 + d.H * 1.5);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
   const i = y * n + x, gx = (z[y * n + (x + 1) % n] - z[y * n + (x + n - 1) % n]) * 0.5 * ex * 4, gy = (z[((y + 1) % n) * n + x] - z[((y + n - 1) % n) * n + x]) * 0.5 * ex * 4;
   const nz = 1 / Math.sqrt(1 + gx * gx + gy * gy), sh = Math.max(0, (-gx * lx - gy * ly + lz) * nz);
   const t = U.clamp(0.5 + z[i] * 0.2, 0, 1), c = U.cmap('viridis', 0.15 + 0.7 * t), f = 0.25 + 0.95 * sh;
   b.set(i, Math.min(255, c[0] * f), Math.min(255, c[1] * f), Math.min(255, c[2] * f));
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const sz = Math.min(S.H * 0.7, S.W * 0.42), ox = 12, oy = 8;
  b.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(b.canvas, ox, oy, sz, sz); ctx.imageSmoothingEnabled = true; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.strokeRect(ox + .5, oy + .5, sz, sz);
  const row = Math.floor((S.t * 14) % n); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.moveTo(ox, oy + (row + .5) / n * sz); ctx.lineTo(ox + sz, oy + (row + .5) / n * sz); ctx.stroke();
  const py = oy + sz + 14, ph = S.H - py - 24;
  ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.strokeRect(ox + .5, py + .5, sz, ph);
  ctx.strokeStyle = '#8fd3ff'; ctx.beginPath(); let lo = 1e9, hi = -1e9; for (let x = 0; x < n; x++) { lo = Math.min(lo, z[row * n + x]); hi = Math.max(hi, z[row * n + x]); }
  for (let x = 0; x < n; x++) { const X = ox + x / (n - 1) * sz, Y = py + ph - 3 - (z[row * n + x] - lo) / (hi - lo + 1e-9) * (ph - 6); x ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke();
  U.text(ctx, `transect, row ${row}`, ox + 4, py + ph + 14, { size: 10, color: '#99a' });
  const px = ox + sz + 60, pw = S.W - px - 16, h1 = S.H * 0.3;
  const P = U.plot(ctx, px, 22, pw, h1, [0, 1.9], [Math.min(...d.vg.map(p => p[1])) - 0.1, Math.max(...d.vg.map(p => p[1])) + 0.1], { xl: 'log₁₀ lag r (pixels, 1 to 64)', yl: 'log₁₀ γ(r)', title: 'variogram' });
  ctx.fillStyle = '#ff7a59'; for (const p of d.vg) ctx.fillRect(P.X(p[0]) - 2, P.Y(p[1]) - 2, 4, 4);
  const mid = d.vg.filter(p => p[0] >= 0.3 && p[0] <= 1.5), mx = mid.reduce((a, p) => a + p[0], 0) / mid.length, my = mid.reduce((a, p) => a + p[1], 0) / mid.length;
  ctx.save(); ctx.beginPath(); ctx.rect(px, 22, pw, h1); ctx.clip(); ctx.strokeStyle = '#ffd1c4'; ctx.beginPath(); ctx.moveTo(P.X(0.3), P.Y(my + d.sv * (0.3 - mx))); ctx.lineTo(P.X(1.5), P.Y(my + d.sv * (1.5 - mx))); ctx.stroke(); ctx.setLineDash([4, 4]); ctx.strokeStyle = '#b6f08a'; ctx.beginPath(); ctx.moveTo(P.X(0.3), P.Y(my + 2 * d.H * (0.3 - mx))); ctx.lineTo(P.X(1.5), P.Y(my + 2 * d.H * (1.5 - mx))); ctx.stroke(); ctx.restore();
  const y2 = 22 + h1 + 48;
  const all = d.s1.concat(d.s2d);
  const P2 = U.plot(ctx, px, y2, pw, h1, [0.5, 1.9], [Math.min(...all.map(p => p[1])) - 0.2, Math.max(...all.map(p => p[1])) + 0.2], { xl: 'log₁₀ wavenumber k (4 to 64)', yl: 'log₁₀ power', title: 'spectra (blue: transects, yellow: 2D radial)' });
  ctx.fillStyle = '#8fd3ff'; for (const p of d.s1) ctx.fillRect(P2.X(p[0]) - 1.5, P2.Y(p[1]) - 1.5, 3, 3); ctx.fillStyle = '#f2d16b'; for (const p of d.s2d) ctx.fillRect(P2.X(p[0]) - 1.5, P2.Y(p[1]) - 1.5, 3, 3);
  const Hv = d.sv / 2, H1 = (-d.f1 - 1) / 2, H2 = (-d.f2 - 2) / 2;
  let ty = y2 + h1 + 40;
  U.text(ctx, `input H = ${d.H}   graph dimension 3 − H = ${(3 - d.H).toFixed(2)}`, px, ty, { size: 12, color: '#ccd' });
  U.text(ctx, `variogram: slope ${d.sv.toFixed(2)} gives H = ${Hv.toFixed(3)}`, px, ty + 17, { size: 12, color: '#ff7a59' });
  U.text(ctx, `transect spectrum: slope ${d.f1.toFixed(2)} gives H = ${H1.toFixed(3)}`, px, ty + 34, { size: 12, color: '#8fd3ff' });
  U.text(ctx, `2D radial spectrum: slope ${d.f2.toFixed(2)} gives H = ${H2.toFixed(3)}`, px, ty + 51, { size: 12, color: '#f2d16b' });
  S.say(`Spectral synthesis with input H = ${d.H}: variogram estimate ${Hv.toFixed(3)}, transect-spectrum estimate ${H1.toFixed(3)}, 2D-spectrum estimate ${H2.toFixed(3)}; the surface has box dimension 3 − H = ${(3 - d.H).toFixed(2)}.`);
 }
}
});
