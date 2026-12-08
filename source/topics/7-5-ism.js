ATLAS.topic({
id: "7.5",
title: "Fractal interstellar clouds",
hook: "Larson (1981) found that molecular-cloud velocity dispersion grows as σ ∝ L<sup>0.38</sup> with size, and that clouds are roughly virialized. Falgarone, Elmegreen and others found cloud perimeters with D ≈ 1.3–1.4 and a mass–size dimension near 2.3. The animation builds a synthetic column-density map and line-of-sight velocity map with prescribed spectral slopes and measures the same three statistics (perimeter–area, mass–size, σ–L) with the same estimators.",
status: "contested",
statusNote: "Larson's σ–L relation and the perimeter–area dimension of projected clouds are empirical (D_per ≈ 1.2–1.5 across studies); the inference D = D_per + 1 ≈ 2.3 for the 3D structure is disputed (simulations of projection suggest 2.5–2.7), and Heyer et al. (2009) found the σ/L<sup>1/2</sup> coefficient is not constant but scales with surface density.",
dim: { value: 2.3, lo: 2.3, hi: 2.7, approx: true, text: "mass–size (fractal) dimension of molecular-cloud structure, D ≈ 2.3 if D = D<sub>per</sub> + 1 with D<sub>per</sub> ≈ 1.3; simulations of projected 3D fractals give 2.5–2.7 for the same observed D<sub>per</sub>" },
tags: ["interstellar medium", "molecular clouds", "Larson's laws", "turbulence", "star formation", "column density"],
kin: ["7.3", "7.4", "9.4", "7.7"],
sections: {
claim: `<p>Larson (1981) compiled molecular clouds and condensations and found power laws in cloud size <span class="m">L</span>: line-of-sight velocity dispersion <span class="m">σ ∝ L<sup>0.38</sup></span> (close to the Kolmogorov value 1/3, quite different from the Burgers value 1/2 expected for shocks), mean density decreasing with size, and approximate virial balance. The geometric side is that cloud images have perimeter–area relations <span class="m">P ∼ A<sup>D<sub>per</sub>/2</sup></span> with <span class="m">D<sub>per</sub> ≈ 1.2–1.5</span> over several decades (Falgarone, Phillips and Walker 1991, and many later studies), and that the mass in a region grows as <span class="m">M ∝ L<sup>D</sup></span> with <span class="m">D &lt; 3</span>. Elmegreen and Falgarone (1996) argued that a fractal structure with <span class="m">D ≈ 2.3</span> accounts for the observed power-law mass spectrum of clouds as well as the size–linewidth relation, and that it follows from turbulence.</p>
<p>None of this is as clean as the original formulation. Heyer et al. (2009) re-derived cloud properties from 13CO data and found that <span class="m">σ/L<sup>1/2</sup></span> is not constant but scales as <span class="m">Σ<sup>1/2</sup></span> with surface density, as expected for gravitational equilibrium, rather than being a universal turbulent relation.</p>`,
math: `<h3>Self-affine fields and their statistics</h3>
<p>Treat the velocity field <span class="m">v(x)</span> as a self-affine random field with Hurst exponent <span class="m">H<sub>v</sub></span>: the second-order structure function is <span class="m">⟨|v(x+ℓ) − v(x)|²⟩ ∝ ℓ<sup>2H<sub>v</sub></sup></span>. The rms dispersion within a region of size <span class="m">L</span> then scales as <span class="m">σ(L) ∝ L<sup>H<sub>v</sub></sup></span>, so Larson's 0.38 is a statement that <span class="m">H<sub>v</sub> ≈ 0.38</span>. Incompressible Kolmogorov turbulence has <span class="m">H<sub>v</sub> = 1/3</span> (energy spectrum <span class="m">E(k) ∝ k<sup>−5/3</sup></span>); Burgers turbulence of shocks has <span class="m">H<sub>v</sub> = 1/2</span> (<span class="m">E(k) ∝ k<sup>−2</sup></span>); and the observed 0.38 lies between them, as in simulations of supersonic turbulence with finite Mach number. The structure-function exponent corresponds to <span class="m">E(k) ∝ k<sup>−(2H<sub>v</sub>+1)</sup></span>.</p>
<h3>Virial scaling</h3>
<p>Virial balance <span class="m">σ² ∼ GM/L</span> gives <span class="m">M ∝ Lσ² ∝ L<sup>1+2H<sub>v</sub></sup></span>; for <span class="m">H<sub>v</sub> = 0.38</span> this is <span class="m">M ∝ L<sup>1.76</sup></span> and a mean density <span class="m">∝ L<sup>−1.24</sup></span>, near Larson's <span class="m">L<sup>−1.1</sup></span>. For <span class="m">H<sub>v</sub> = 1/2</span> one gets <span class="m">M ∝ L<sup>2</sup></span>, i.e. constant surface density, the form favoured when the relation is fitted to modern data (Heyer et al. 2009: <span class="m">σ² ∝ ΣL</span>).</p>
<h3>Projected column density</h3>
<p>If the 3D density has isotropic power spectrum <span class="m">P<sub>3</sub>(k) ∝ k<sup>−β</sup></span>, the column density <span class="m">Σ(x,y) = ∫ρ dz</span> has the 2D spectrum <span class="m">P<sub>2</sub>(k) = P<sub>3</sub>(k, k<sub>z</sub>=0) ∝ k<sup>−β</sup></span> (Fourier slice theorem). A Gaussian field with 2D spectrum <span class="m">k<sup>−β</sup></span> is fractional Brownian with <span class="m">H′ = (β − 2)/2</span>, and a monotone transform such as <span class="m">Σ = e<sup>s g</sup></span> does not change level sets. Using the contour-loop result for Gaussian surfaces (Kondev and Henley 1995, see plate 7.3), the isocontours of column density have</p>
<div class="eq">D<sub>per</sub> = (3 − H′)/2 = (8 − β)/4, &nbsp; P ∼ A<sup>D<sub>per</sub>/2</sup>.</div>
<p>The observed <span class="m">D<sub>per</sub> ≈ 1.3</span> corresponds to <span class="m">β ≈ 2.8</span>. Mass in a map region is the integral of <span class="m">Σ</span>; for an unbiased Gaussian-log field its dependence on <span class="m">L</span> at fixed threshold is trivially <span class="m">L²</span>, so the mass–size exponent depends on how regions are defined (nested at one threshold, or isolated islands pooled over thresholds).</p>
<p class="warn"><b>D = D<sub>per</sub> + 1 is an assumption.</b> For a fractal cloud with dimension <span class="m">D<sub>f</sub></span> in 3D, the projected boundary dimension is not simply <span class="m">D<sub>f</sub> − 1</span>; simulations of projected fractals with <span class="m">D<sub>per</sub> ≈ 1.35</span> favour <span class="m">D<sub>f</sub> ≈ 2.5–2.7</span> (Sánchez, Alfaro and Pérez 2005), and resolution and opacity change the result.</p>`,
sim: `<p>Two independent 256 × 256 periodic Gaussian fields are generated by spectral synthesis with random-phase Fourier coefficients, (the column-density field retains wavelengths of at least 8 pixels; the velocity field retains all). (i) The column-density map has 2D power spectrum <span class="m">k<sup>−β</sup></span> (slider <span class="m">β</span>) and is exponentiated to a lognormal <span class="m">Σ</span> with unit standard deviation of <span class="m">ln Σ</span>. (ii) The line-of-sight centroid-velocity map has spectrum <span class="m">k<sup>−(2H<sub>v</sub>+2)</sup></span>, i.e. Hurst exponent <span class="m">H<sub>v</sub></span> (slider; Larson's value 0.38); its Fourier amplitudes are deterministic with random phases, to reduce the single-realization scatter of the slope. A threshold sweeps through 25 quantile levels centred on the median. At each level islands of <span class="m">Σ &gt; level</span> are labelled (four-connected, periodic); each island gives area <span class="m">A</span>, perimeter <span class="m">P</span> (pixel edges) and mass <span class="m">M = Σ Σ<sub>i</sub>/⟨Σ⟩</span>, pooled over levels. Bottom plots show (a) log-binned <span class="m">P</span> against <span class="m">A</span> with fit <span class="m">D<sub>per</sub> = 2 × slope</span> and theory <span class="m">(8 − β)/4</span>; (b) <span class="m">M</span> against <span class="m">L = √A</span> with fitted exponent <span class="m">D<sub>M</sub></span>; (c) mean rms of <span class="m">v</span> in non-overlapping <span class="m">L × L</span> blocks (<span class="m">L = 8…128</span>), with fitted <span class="m">σ ∝ L<sup>h</sup></span> over <span class="m">L = 8…32</span> (larger blocks feel the finite periodic box, whose lowest modes dominate the dispersion in a single realization). Since the velocity and density fields are independent, the plate shows the estimators and the geometry; it contains no hydrodynamics, no gravity and no correlation between <span class="m">v</span> and <span class="m">Σ</span>. The σ–L exponent in particular is an input (<span class="m">H<sub>v</sub></span>) that the estimator recovers, with a small bias (about +0.04 at the default setting, from lattice and finite-box effects).</p>`,
caveats: `<p>The fields are Gaussian (the density lognormal) and uncorrelated with each other and contain no shocks, self-gravity or magnetic fields; real molecular clouds are intermittent, non-Gaussian and gravitationally bound at the densest scales. The pooled mass–size slope depends on the thresholds pooled and the island-size window, and should be read as a property of this estimator on this synthetic map, not as a reproduction of Elmegreen and Falgarone's number. Observational values of <span class="m">D<sub>per</sub></span> (1.2–1.5) scatter with tracer, resolution, noise and opacity; Heyer et al. (2009) show that the σ–L coefficient varies with <span class="m">Σ</span>. The synthetic pixel size is arbitrary: nothing here sets a physical scale in parsecs.</p>`,
frontier: `<p>Current work uses large 3D magnetohydrodynamic simulations of supersonic turbulence with self-gravity and feedback to ask which of the observed laws are turbulent and which gravitational, and surveys such as Gaia-based 3D dust maps to measure the fractal and spectral structure of the local ISM in three dimensions rather than in projection. Open problems include the correct 3D-to-2D dimension relation, the origin of the Σ dependence of the line-width coefficient (virial balance versus gravitational collapse), and the dependence of mass spectra and star-formation efficiency on the density probability function, which for supersonic turbulence is close to lognormal with width set by the Mach number.</p>`,
build: `<p>Generate 3D lognormal fBm density cubes at 128³ with several spectral slopes <span class="m">β</span>, project along each axis, and compute <span class="m">D<sub>per</sub></span> from the projected maps by both the pixel-edge and the divider method. Plot <span class="m">D<sub>per</sub></span> against the 3D fractal dimension and against the resolution to rebuild the comparison of Sánchez et al. (2005), then apply it to a public 13CO or dust-extinction map of Orion A or Taurus and see which 3D dimension is implied.</p>`
},
sources: [
 { t: "R. B. Larson, Turbulence and star formation in molecular clouds, Mon. Not. R. Astron. Soc. 194 (1981) 809–826." },
 { t: "E. Falgarone, T. G. Phillips, C. K. Walker, The edges of molecular clouds: fractal boundaries and density structure, Astrophys. J. 378 (1991) 186–201." },
 { t: "B. G. Elmegreen, E. Falgarone, A fractal origin for the mass spectrum of interstellar clouds, Astrophys. J. 471 (1996) 816–821." },
 { t: "M. Heyer, C. Krawczyk, J. Duval, J. M. Jackson, Re-examining Larson's scaling relationships in Galactic molecular clouds, Astrophys. J. 699 (2009) 1092–1103.", u: "https://arxiv.org/abs/0809.1397" },
 { t: "N. Sánchez, E. J. Alfaro, E. Pérez, The fractal dimension of projected clouds, arXiv:astro-ph/0501573 (2005).", u: "https://arxiv.org/abs/astro-ph/0501573" },
 { t: "J. Kondev, C. L. Henley, Geometrical exponents of contour loops on random Gaussian surfaces, Phys. Rev. Lett. 74 (1995) 4580–4583.", u: "https://doi.org/10.1103/PhysRevLett.74.4580" }
],
controls: [
 { k: "beta", label: "column-density spectral index β", min: 2.4, max: 3.4, step: 0.2, v: 2.8 },
 { k: "hv", label: "velocity Hurst exponent H_v", min: 0.3, max: 0.5, step: 0.02, v: 0.38 }
],
sim: {
 init(S) {
  const n = 256, N = n * n, R = S.rand, U = S.U;
  const synth = (amp, ph, kc) => {
   const re = new Float64Array(N), im = new Float64Array(N);
   for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const kx = x <= n / 2 ? x : x - n, ky = y <= n / 2 ? y : y - n, k = Math.hypot(kx, ky); if (k === 0 || k > kc) continue; const a = amp(k); if (ph) { const t = 6.2832 * R(); re[y * n + x] = a * Math.cos(t); im[y * n + x] = a * Math.sin(t); } else { re[y * n + x] = a * U.gauss(R); im[y * n + x] = a * U.gauss(R); } }
   const rr = new Float64Array(n), ri = new Float64Array(n);
   for (let y = 0; y < n; y++) { for (let x = 0; x < n; x++) { rr[x] = re[y * n + x]; ri[x] = im[y * n + x]; } U.fft(rr, ri, true); for (let x = 0; x < n; x++) { re[y * n + x] = rr[x]; im[y * n + x] = ri[x]; } }
   for (let x = 0; x < n; x++) { for (let y = 0; y < n; y++) { rr[y] = re[y * n + x]; ri[y] = im[y * n + x]; } U.fft(rr, ri, true); for (let y = 0; y < n; y++) re[y * n + x] = rr[y]; }
   return Float32Array.from(re);
  };
  const g = synth(k => Math.pow(k, -S.p.beta / 2), false, n / 8), v = synth(k => Math.pow(k, -(S.p.hv + 1)), true, n);
  let m = 0, s2 = 0; for (let i = 0; i < N; i++) m += g[i]; m /= N; for (let i = 0; i < N; i++) s2 += (g[i] - m) ** 2; const sd = Math.sqrt(s2 / N);
  const sig = new Float32Array(N); let sm = 0; for (let i = 0; i < N; i++) { sig[i] = Math.exp((g[i] - m) / sd); sm += sig[i]; } sm /= N; for (let i = 0; i < N; i++) sig[i] /= sm;
  const sorted = Float32Array.from(g).sort();
  const q = [0.5]; for (let i = 1; i <= 12; i++) { q.push(0.5 - 0.027 * i); q.push(0.5 + 0.027 * i); }
  // sigma-L
  const sl = []; for (let L = 8; L <= 128; L *= 2) { let acc = 0, c = 0; for (let by = 0; by + L <= n; by += L) for (let bx = 0; bx + L <= n; bx += L) { let a = 0, b = 0; for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) { const t = v[(by + y) * n + bx + x]; a += t; b += t * t; } const mu = a / (L * L); acc += Math.sqrt(Math.max(0, b / (L * L) - mu * mu)); c++; } sl.push([Math.log(L), Math.log(acc / c)]); }
  const slf = sl.filter(a => a[0] >= Math.log(8) - 1e-9 && a[0] <= Math.log(32) + 1e-9); const hS = U.slope(slf.map(a => a[0]), slf.map(a => a[1]));
  let gmin = 1e9, gmax = -1e9; for (let i = 0; i < N; i++) { gmin = Math.min(gmin, g[i]); gmax = Math.max(gmax, g[i]); }
  let vmin = 1e9, vmax = -1e9; for (let i = 0; i < N; i++) { vmin = Math.min(vmin, v[i]); vmax = Math.max(vmax, v[i]); }
  Object.assign(S.data, { n, N, g, v, sig, sorted, q, qi: 0, lab: new Int32Array(N), stack: new Int32Array(N), b1: U.buffer(n, n), b2: U.buffer(n, n), binsA: {}, binsM: {}, count: 0, sl, hS, gmin, gmax, vmin, vmax, beta: S.p.beta, hv: S.p.hv });
  const b2 = S.data.b2; for (let i = 0; i < N; i++) { const t = (v[i] - vmin) / (vmax - vmin), c = U.cmap('div', t); b2.set(i, c[0], c[1], c[2]); }
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, n = d.n, N = d.N, g = d.g, sig = d.sig;
  if (d.qi < d.q.length && S.n % 6 === 0) {
   const lev = d.sorted[Math.min(N - 1, Math.floor(d.q[d.qi] * N))]; d.qi++;
   const lab = d.lab; lab.fill(0); let nl = 0; const st = d.stack;
   for (let s = 0; s < N; s++) {
    if (g[s] <= lev || lab[s]) continue;
    nl++; let sp = 0, A = 0, P = 0, M = 0; st[sp++] = s; lab[s] = nl;
    while (sp) { const i = st[--sp]; A++; M += sig[i]; const x = i % n, y = (i - x) / n; const nb = [y * n + (x + 1) % n, y * n + (x + n - 1) % n, ((y + 1) % n) * n + x, ((y + n - 1) % n) * n + x];
     for (let k = 0; k < 4; k++) { const j = nb[k]; if (g[j] > lev) { if (!lab[j]) { lab[j] = nl; st[sp++] = j; } } else P++; } }
    if (A >= 2) { d.count++; if (A >= 20 && A <= 3000) { const kb = Math.floor(Math.log2(A) * 2); const ea = d.binsA[kb] || (d.binsA[kb] = [0, 0, 0]); ea[0] += Math.log(A); ea[1] += Math.log(P); ea[2]++; const em = d.binsM[kb] || (d.binsM[kb] = [0, 0, 0]); em[0] += 0.5 * Math.log(A); em[1] += Math.log(M); em[2]++; } }
   }
  }
  const b = d.b1, sg = d.sig; for (let i = 0; i < N; i++) { const t = (g[i] - d.gmin) / (d.gmax - d.gmin); if (d.lab[i]) { const c = U.cmap('fire', 0.35 + 0.65 * t); b.set(i, c[0], c[1], c[2]); } else { const c = U.cmap('ice', 0.05 + 0.5 * t); b.set(i, c[0] * .8, c[1] * .8, c[2] * .8); } }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const sz = Math.min(S.H * 0.46, S.W * 0.3), ox = 12, oy = 8;
  b.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(b.canvas, ox, oy, sz, sz); d.b2.put(); ctx.drawImage(d.b2.canvas, ox + sz + 14, oy, sz, sz); ctx.imageSmoothingEnabled = true;
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.strokeRect(ox + .5, oy + .5, sz, sz); ctx.strokeRect(ox + sz + 14.5, oy + .5, sz, sz);
  U.text(ctx, 'column density (islands above level in orange)', ox, oy + sz + 14, { size: 10, color: '#99a' }); U.text(ctx, 'centroid velocity (blue to red)', ox + sz + 14, oy + sz + 14, { size: 10, color: '#99a' });
  const arrA = Object.values(d.binsA).filter(e => e[2] >= 3).map(e => [e[0] / e[2], e[1] / e[2]]);
  const arrM = Object.values(d.binsM).filter(e => e[2] >= 3).map(e => [e[0] / e[2], e[1] / e[2]]);
  const sA = arrA.length >= 3 ? U.slope(arrA.map(a => a[0]), arrA.map(a => a[1])) : NaN, sM = arrM.length >= 3 ? U.slope(arrM.map(a => a[0]), arrM.map(a => a[1])) : NaN;
  const Dp = 2 * sA, th = (8 - d.beta) / 4;
  // text block
  const tx = ox + 2 * sz + 40; let ty = oy + 22;
  const L = (s, col, sz2 = 12) => { U.text(ctx, s, tx, ty, { size: sz2, color: col }); ty += sz2 + 6; };
  L(`β = ${d.beta}: H′ = (β − 2)/2 = ${((d.beta - 2) / 2).toFixed(2)}`, '#ccd'); L(`D_per fitted ${isNaN(Dp) ? '-' : Dp.toFixed(2)}`, '#ff7a59'); L(`Kondev–Henley (8 − β)/4 = ${th.toFixed(2)}`, '#b6f08a'); L('observed clouds: D_per ≈ 1.2–1.5', '#999', 11);
  ty += 8; L(`mass–size D_M = ${isNaN(sM) ? '-' : sM.toFixed(2)} (pooled islands)`, '#f2d16b'); L('Elmegreen–Falgarone: about 2.3', '#999', 11); L('virial from H_v: 1 + 2H_v = ' + (1 + 2 * d.hv).toFixed(2), '#999', 11);
  ty += 8; L(`σ ∝ L^${d.hS.toFixed(3)} (input H_v = ${d.hv}; Larson 0.38)`, '#8fd3ff');
  // plots
  const by = oy + sz + 54, bh = S.H - by - 52, pw = (S.W - 3 * 70) / 3, x1 = 56, x2 = x1 + pw + 70, x3 = x2 + pw + 70;
  const mk = (x, xr, yr, o) => U.plot(ctx, x, by, pw, bh, xr, yr, o);
  const P1 = mk(x1, [Math.log(1), Math.log(6000)], [Math.log(3), Math.log(9000)], { xl: 'area A (log)', yl: 'perimeter P (log)', title: 'perimeter–area' });
  ctx.fillStyle = '#ff7a59'; for (const q of arrA) ctx.fillRect(P1.X(q[0]) - 2.5, P1.Y(q[1]) - 2.5, 5, 5);
  const ln = (P, a, x, bx0, sl, col, dash, x0, x1v) => { if (!a.length) return; const mx = a.reduce((s, q) => s + q[0], 0) / a.length, my = a.reduce((s, q) => s + q[1], 0) / a.length; ctx.save(); ctx.beginPath(); ctx.rect(x, by, pw, bh); ctx.clip(); ctx.setLineDash(dash); ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(P.X(x0), P.Y(my + sl * (x0 - mx))); ctx.lineTo(P.X(x1v), P.Y(my + sl * (x1v - mx))); ctx.stroke(); ctx.restore(); };
  ln(P1, arrA, x1, 0, th / 2, '#b6f08a', [5, 4], 0, Math.log(6000)); if (!isNaN(sA)) ln(P1, arrA, x1, 0, sA, '#ff7a59', [], 0, Math.log(6000));
  const P2 = mk(x2, [0, Math.log(60)], [Math.log(20), Math.log(4e5)], { xl: 'size L = √A (log)', yl: 'mass M (log)', title: 'mass–size' });
  ctx.fillStyle = '#f2d16b'; for (const q of arrM) ctx.fillRect(P2.X(q[0]) - 2.5, P2.Y(q[1]) - 2.5, 5, 5);
  if (!isNaN(sM)) ln(P2, arrM, x2, 0, sM, '#f2d16b', [], 0, Math.log(60)); ln(P2, arrM, x2, 0, 2.3, '#999', [3, 4], 0, Math.log(60));
  const sl = d.sl, P3 = mk(x3, [Math.log(6), Math.log(160)], [sl[0][1] - 0.4, sl[sl.length - 1][1] + 0.4], { xl: 'box size L (log, 8 to 128 px)', yl: 'rms velocity σ (log)', title: 'size–linewidth' });
  ctx.fillStyle = '#8fd3ff'; for (const q of sl) ctx.fillRect(P3.X(q[0]) - 2.5, P3.Y(q[1]) - 2.5, 5, 5);
  ln(P3, sl, x3, 0, 0.38, '#999', [3, 4], Math.log(6), Math.log(160)); ln(P3, sl, x3, 0, d.hS, '#8fd3ff', [], Math.log(6), Math.log(160));
  S.say(`ISM proxy, β = ${d.beta}, H_v = ${d.hv}: perimeter-area D_per = ${isNaN(Dp) ? 'n/a' : Dp.toFixed(2)} (theory (8−β)/4 = ${th.toFixed(2)}; observed 1.2–1.5); pooled mass-size exponent ${isNaN(sM) ? 'n/a' : sM.toFixed(2)}; σ ∝ L^${d.hS.toFixed(3)} (input H_v, Larson 0.38); ${d.count} islands.`);
  if (d.qi >= d.q.length) return false;
 }
}
});
