ATLAS.topic({
id: "7.3",
title: "The area–perimeter law of clouds",
hook: "Lovejoy (1982) plotted perimeters of satellite and radar cloud and rain areas against their areas, from 1 to about 10<sup>6</sup> km<sup>2</sup>, and found a single power law P ∼ A<sup>D/2</sup> with D ≈ 1.35 ≈ 4/3. For level sets of a Gaussian self-affine surface with Hurst exponent H, the contour loops have D = (3 − H)/2 (Kondev and Henley 1995), which gives 4/3 at H = 1/3. The animation measures this relation on synthetic fractional Brownian surfaces.",
status: "mixed",
statusNote: "Lovejoy's scaling is an empirical fit, later qualified (scale breaks, dependence on cloud type and threshold); D = (3 − H)/2 for Gaussian surfaces is a theoretical and numerical result (Kondev–Henley; exact only at H = 0 and in related solvable cases), not a proved theorem for general H; whether cloud fields are such surfaces is an interpretation.",
dim: { value: 1.33, lo: 1.2, hi: 1.45, approx: true, text: "box/perimeter dimension of cloud and rain boundaries, D ≈ 1.35 ± 0.05 (Lovejoy 1982); for a Gaussian self-affine surface the contour loops have D = (3 − H)/2, so 4/3 corresponds to H = 1/3" },
tags: ["clouds", "area-perimeter", "level sets", "fBm surface", "contour loops", "atmosphere"],
kin: ["7.5", "7.7", "9.6", "3.3"],
sections: {
claim: `<p>Lovejoy (1982) used GOES infrared satellite images and radar maps to measure areas <span class="m">A</span> and perimeters <span class="m">P</span> of cloud and rain areas defined by thresholds. His data, from about 1 to <span class="m">1.2 × 10<sup>6</sup></span> km<sup>2</sup> in area (1 to 1000 km in linear size), fit <span class="m">P ∼ A<sup>D/2</sup></span> with a single <span class="m">D = 1.35 ± 0.05</span>, taken to show that there is no characteristic horizontal scale in the atmosphere over that range and that cloud perimeters are fractal with <span class="m">D ≈ 4/3</span>. A smooth shape would have <span class="m">D = 1</span>.</p>
<p>The result is robust enough to be the canonical value, but later work finds that the dimension depends on cloud type and intensity threshold and that a double power law with a break at a characteristic size fits better (Cahalan and Joseph 1989). A recent global MODIS-based analysis (Rees et al. 2024) revisits the question and relates the exponent to the anisotropy of turbulence across scales.</p>`,
math: `<h3>Area–perimeter and perimeter dimension</h3>
<p>For a family of statistically similar islands whose boundary has dimension <span class="m">D</span> measured by the yardstick method, a region of linear size <span class="m">ℓ</span> has area <span class="m">A ∼ ℓ²</span> and perimeter <span class="m">P ∼ ℓ<sup>D</sup></span>, so <span class="m">P ∼ A<sup>D/2</sup></span> (Mandelbrot's number-area relation for coastlines and islands). The statement involves a whole population of islands: over many islands the log-log relation of <span class="m">P</span> against <span class="m">A</span> has slope <span class="m">D/2</span>, and a single smooth-boundary shape population has slope <span class="m">1/2</span>.</p>
<h3>Level sets of self-affine surfaces</h3>
<p>Let <span class="m">h(x)</span> be a Gaussian random surface on the plane with fractional-Brownian covariance, <span class="m">⟨(h(x) − h(y))²⟩ ∝ |x − y|<sup>2H</sup></span>, <span class="m">0 &lt; H &lt; 1</span>. Its power spectrum is <span class="m">S(k) ∝ k<sup>−(2H+2)</sup></span>. Its graph has dimension <span class="m">3 − H</span>, but the contour lines, loops <span class="m">h = const</span>, are a different object.</p>
<p class="conj"><b>Formula (Kondev and Henley 1995).</b> Contour loops of a Gaussian self-affine surface in two dimensions have fractal dimension <span class="m">D<sub>f</sub> = (3 − H)/2</span>. Hence <span class="m">P ∼ A<sup>(3−H)/4</sup></span>.</p>
<p>Kondev and Henley derived this by a field-theoretic (Coulomb-gas) argument for the loop ensemble and tested it numerically; the exactly solved point is <span class="m">H = 0</span> (logarithmic correlations, the Gaussian free field), where <span class="m">D<sub>f</sub> = 3/2</span>, consistent with SLE<sub>4</sub>-type level lines at <span class="m">κ = 4</span>, whose dimension is <span class="m">1 + κ/8 = 3/2</span>. The slider here stays within <span class="m">0.2 ≤ H ≤ 0.8</span>, where the formula has been tested numerically on synthetic surfaces (agreement within a few hundredths). For strongly negative <span class="m">H</span> short-range-correlated percolation (hull dimension 7/4) is expected to take over, and the formula is not claimed there.</p>
<p class="emp"><b>Reading Lovejoy's number.</b> <span class="m">D = 4/3</span> corresponds to <span class="m">H = 3 − 2D = 1/3</span>, the Kolmogorov–Obukhov value for a passive scalar advected by Kolmogorov turbulence. This is suggestive, not a derivation: cloud radiance is not a Gaussian field (it is intermittent, multifractal) and the level sets of multifractal surfaces do not follow the monofractal formula; a numerical study of singular multifractal (cascade p-model) surfaces finds <span class="m">D<sub>f</sub> ≈ 1.4</span> nearly independent of <span class="m">H</span>.</p>
<h3>Spectral synthesis</h3>
<p>A Gaussian surface with the above covariance is generated by drawing Fourier coefficients with random phases and amplitude <span class="m">|k|<sup>−(H+1)</sup></span> and inverting the transform (Voss, Saupe). On a periodic grid this is exact up to the lattice cutoff; the lattice also modifies perimeters at small scales.</p>`,
sim: `<p>A 256 × 256 periodic surface is synthesized by spectral synthesis with slider <span class="m">H</span> (amplitude <span class="m">k<sup>−(H+1)</sup></span> for wavenumbers up to <span class="m">k = n/8</span>, i.e. wavelengths of at least 8 pixels, random complex Gaussian coefficients, real part of the inverse FFT). The animation sweeps a threshold through 25 quantile levels centred on the median (levels 0.5, 0.46, 0.54, ... , 0.18, 0.82). At each level it labels the four-connected components of <span class="m">{h &gt; level}</span> (periodic boundaries), records for each island its area <span class="m">A</span> (pixel count) and perimeter <span class="m">P</span> (number of pixel edges between the island and its complement), and adds them to a pooled scatter, as Lovejoy pooled clouds above thresholds. The right plot shows log-binned mean <span class="m">log P</span> against <span class="m">log A</span> for <span class="m">20 ≤ A ≤ 3000</span> pixels, with the fitted slope <span class="m">s</span> and the dimension <span class="m">D = 2s</span>, against the Kondev–Henley slope <span class="m">(3 − H)/4</span> (dashed) and the smooth-island slope 1/2 (dotted). The image shows the current level's islands in orange over the grey field.</p>`,
caveats: `<p>The fit window covers only about two decades of area, the pixel-edge perimeter has lattice bias at small <span class="m">A</span>, and the pooled population mixes thresholds with different correlation lengths, so measured slopes deviate from theory by a few hundredths. The spectral cutoff at 8 pixels is deliberate: without it, pixel-scale roughness makes pixel-edge perimeters overestimate <span class="m">D</span> by about 0.1 in my tests with 256² grids (the surfaces are then not scale-free below 8 pixels); a single run of one 256² surface has visible scatter. Lovejoy's range of six decades is a statement about real data, not reproduced here. His result was challenged in detail: perimeter dimension depends on how perimeters are measured (pixel edge counts versus yardstick), on resolution, on cloud type and on threshold (Cahalan and Joseph 1989), and different analyses of modern satellite data find a dimension that varies with scale, which Rees et al. (2024) interpret physically. The formula <span class="m">D = (3 − H)/2</span> is for Gaussian fields; clouds are multifractal and the identification <span class="m">H = 1/3</span> is a consistency check, not evidence of Gaussianity. No real cloud data are used in this plate.</p>`,
frontier: `<p>Open questions include the exact value of <span class="m">D<sub>f</sub></span> for <span class="m">0 &lt; H &lt; 1</span> (rigorous results exist for the Gaussian free field at <span class="m">H = 0</span> through SLE<sub>4</sub> and level-line couplings, not for general <span class="m">H</span>); contour geometry of non-Gaussian and multifractal surfaces; and the use of perimeter–area and cloud-size distributions as diagnostics for convective parametrizations, where climate and cloud-resolving models are compared with satellite scaling (large-eddy simulations show disagreements in cloud perimeter distributions at small scales). The anisotropy-aware analysis of Rees et al. (2024) is a current line of work on why the observed exponent varies with scale.</p>`,
build: `<p>Take a month of freely available geostationary infrared images, threshold at several brightness levels, label connected regions, and compute <span class="m">P(A)</span> by both pixel-edge counting and the divider method. Plot the local slope of <span class="m">log P</span> against <span class="m">log A</span> as a function of scale and threshold, and compare with synthetic fBm and multifractal (log-stable cascade) surfaces tuned to the same spectral slope. Whether the data's local slope tracks the monofractal or the multifractal curve is a small research question.</p>`
},
sources: [
 { t: "S. Lovejoy, Area-perimeter relation for rain and cloud areas, Science 216 (1982) 185–187.", u: "https://doi.org/10.1126/science.216.4542.185" },
 { t: "J. Kondev, C. L. Henley, Geometrical exponents of contour loops on random Gaussian surfaces, Phys. Rev. Lett. 74 (1995) 4580–4583.", u: "https://doi.org/10.1103/PhysRevLett.74.4580" },
 { t: "R. F. Cahalan, J. H. Joseph, Fractal statistics of cloud fields, Mon. Weather Rev. 117 (1989) 261–272." },
 { t: "K. N. Rees, T. J. Garrett, T. D. DeWitt, C. Bois, S. K. Krueger, J. C. Riedi, A global analysis of the fractal properties of clouds revealing anisotropy of turbulence across scales, Nonlin. Processes Geophys. 31 (2024) 497–513.", u: "https://doi.org/10.5194/npg-31-497-2024" },
 { t: "S. Hosseinabadi, M. A. Rajabpour, M. S. Movahed, S. M. Vaez Allaei, Geometrical exponents of contour loops on synthetic multifractal rough surfaces: multiplicative hierarchical cascade p-model, Phys. Rev. E 85 (2012) 031113.", u: "https://arxiv.org/abs/1107.5287" },
 { t: "M. B. Isichenko, Percolation, statistical topography, and transport in random media, Rev. Mod. Phys. 64 (1992) 961–1043.", u: "https://doi.org/10.1103/RevModPhys.64.961" }
],
controls: [
 { k: "H", label: "surface Hurst exponent H", min: 0.2, max: 0.8, step: 0.05, v: 0.35 }
],
sim: {
 init(S) {
  const n = 256, N = n * n, H = S.p.H, R = S.rand, U = S.U;
  const re = new Float64Array(N), im = new Float64Array(N);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const kx = x <= n / 2 ? x : x - n, ky = y <= n / 2 ? y : y - n, k = Math.hypot(kx, ky); if (k === 0 || k > n / 8) continue; const a = Math.pow(k, -(H + 1)); re[y * n + x] = a * U.gauss(R); im[y * n + x] = a * U.gauss(R); }
  const rr = new Float64Array(n), ri = new Float64Array(n);
  for (let y = 0; y < n; y++) { for (let x = 0; x < n; x++) { rr[x] = re[y * n + x]; ri[x] = im[y * n + x]; } U.fft(rr, ri, true); for (let x = 0; x < n; x++) { re[y * n + x] = rr[x]; im[y * n + x] = ri[x]; } }
  for (let x = 0; x < n; x++) { for (let y = 0; y < n; y++) { rr[y] = re[y * n + x]; ri[y] = im[y * n + x]; } U.fft(rr, ri, true); for (let y = 0; y < n; y++) { re[y * n + x] = rr[y]; } }
  const h = Float32Array.from(re); const sorted = Float32Array.from(h).sort();
  const q = [0.5]; for (let i = 1; i <= 12; i++) { q.push(0.5 - 0.027 * i); q.push(0.5 + 0.027 * i); }
  const mn = sorted[0], mx = sorted[N - 1];
  Object.assign(S.data, { n, N, h, sorted, q, qi: 0, lab: new Int32Array(N), buf: U.buffer(n, n), pts: [], H, mn, mx, stack: new Int32Array(N), bins: {}, count: 0, level: 0 });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, n = d.n, N = d.N, h = d.h;
  if (d.qi < d.q.length && S.n % 6 === 0) {
   const lev = d.sorted[Math.min(N - 1, Math.floor(d.q[d.qi] * N))]; d.level = lev; d.qi++;
   const lab = d.lab; lab.fill(0); let nl = 0; const st = d.stack;
   for (let s = 0; s < N; s++) {
    if (h[s] <= lev || lab[s]) continue;
    nl++; let sp = 0, A = 0, P = 0; st[sp++] = s; lab[s] = nl;
    while (sp) { const i = st[--sp]; A++; const x = i % n, y = (i - x) / n; const nb = [y * n + (x + 1) % n, y * n + (x + n - 1) % n, ((y + 1) % n) * n + x, ((y + n - 1) % n) * n + x];
     for (let k = 0; k < 4; k++) { const j = nb[k]; if (h[j] > lev) { if (!lab[j]) { lab[j] = nl; st[sp++] = j; } } else P++; } }
    if (A >= 2) { d.count++; if (A >= 20 && A <= 3000) { const kb = Math.floor(Math.log2(A) * 2); const e = d.bins[kb] || (d.bins[kb] = [0, 0, 0]); e[0] += Math.log(A); e[1] += Math.log(P); e[2]++; } d.pts.push(A, P); }
   }
  }
  if (d.pts.length > 40000) d.pts.splice(0, d.pts.length - 40000);
  // image
  const b = d.buf; for (let i = 0; i < N; i++) { const v = (h[i] - d.mn) / (d.mx - d.mn); if (d.lab[i]) b.set(i, 255, 140, 70); else { const g = 30 + 120 * v; b.set(i, g, g, g + 10); } }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const sz = Math.min(S.H - 30, S.W * 0.45); b.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(b.canvas, 12, 10, sz, sz); ctx.imageSmoothingEnabled = true; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.strokeRect(12.5, 10.5, sz, sz);
  U.text(ctx, `islands above level ${(d.q[Math.max(0, d.qi - 1)] * 100).toFixed(0)}th percentile`, 14, 10 + sz + 16, { size: 11, color: '#ccd' });
  const px = 12 + sz + 56, pw = S.W - px - 16, ph = S.H * 0.58;
  const P1 = U.plot(ctx, px, 22, pw, ph, [Math.log(1), Math.log(6000)], [Math.log(3), Math.log(8000)], { xl: 'area A (pixels, log scale)', yl: 'perimeter P (edges, log scale)' });
  ctx.fillStyle = 'rgba(143,211,255,.12)'; const pp = d.pts; const st0 = Math.max(0, pp.length - 8000); for (let i = st0; i < pp.length; i += 2) ctx.fillRect(P1.X(Math.log(pp[i])), P1.Y(Math.log(pp[i + 1])), 1.5, 1.5);
  const arr = Object.values(d.bins).filter(e => e[2] >= 3).map(e => [e[0] / e[2], e[1] / e[2]]);
  ctx.fillStyle = '#ff7a59'; for (const q of arr) ctx.fillRect(P1.X(q[0]) - 3, P1.Y(q[1]) - 3, 6, 6);
  let s = NaN; if (arr.length >= 3) { s = U.slope(arr.map(q => q[0]), arr.map(q => q[1])); const mx = arr.reduce((a, q) => a + q[0], 0) / arr.length, my = arr.reduce((a, q) => a + q[1], 0) / arr.length;
   const line = (sl, col, dash) => { ctx.save(); ctx.beginPath(); ctx.rect(px, 22, pw, ph); ctx.clip(); ctx.setLineDash(dash); ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(P1.X(0), P1.Y(my + sl * (0 - mx))); ctx.lineTo(P1.X(Math.log(6000)), P1.Y(my + sl * (Math.log(6000) - mx))); ctx.stroke(); ctx.restore(); };
   line((3 - d.H) / 4, '#b6f08a', [5, 4]); line(0.5, '#888', [2, 4]); line(s, '#ff7a59', []); }
  let ty = 22 + ph + 40;
  U.text(ctx, `fitted slope ${isNaN(s) ? '-' : s.toFixed(3)} gives D = ${isNaN(s) ? '-' : (2 * s).toFixed(2)}`, px, ty, { size: 12, color: '#ff7a59' });
  U.text(ctx, `Kondev–Henley (3 − H)/2 = ${((3 - d.H) / 2).toFixed(3)}, slope ${((3 - d.H) / 4).toFixed(3)} (green dashed)`, px, ty + 17, { size: 11, color: '#b6f08a' });
  U.text(ctx, `Lovejoy 1982: D = 1.35 ± 0.05 (clouds); smooth islands: D = 1 (grey dotted)`, px, ty + 34, { size: 11, color: '#999' });
  U.text(ctx, `${d.count} islands pooled from ${d.qi} levels`, px, ty + 51, { size: 11 });
  S.say(`fBm surface H = ${d.H}: area-perimeter fit gives D = ${isNaN(s) ? 'n/a' : (2 * s).toFixed(3)} from ${d.count} islands at ${d.qi} thresholds; Kondev–Henley (3 − H)/2 = ${((3 - d.H) / 2).toFixed(3)}; Lovejoy's clouds D ≈ 1.35 corresponds to H ≈ ${(3 - 2 * 1.35).toFixed(2)}.`);
  if (d.qi >= d.q.length) return false;
 }
}
});
