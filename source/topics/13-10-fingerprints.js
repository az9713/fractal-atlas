ATLAS.topic({
id: "13.10",
title: "Fingerprints: patterns that are not fractal",
hook: "Fingerprint ridges look intricate and swirling, but they are made by a pattern-forming process with a single preferred spacing. Grow one here and look at its spectrum: a sharp ring at one wavelength, the opposite of a fractal's broad power law.",
status: "empirical",
statusNote: "Ridge spacing, pad-dependent pattern types and the Turing-type signalling basis are supported by modelling and developmental experiments (Kücken and Newell 2004-05; Glover et al. 2023); the exact mechanism and its relative weighting of mechanics and chemistry are still being worked out.",
verdict: { answer: "no", text: "Fingerprint ridges have one characteristic spacing, about half a millimetre in adults, set by a pattern-forming instability. Their power spectrum is a narrow ring at that wavelength, not a power law over a range of scales, and they have no self-similar detail at finer or coarser scales. A clean counterexample: intricate-looking is not the same as fractal." },
dim: null,
tags: ["fingerprints", "Turing pattern", "Swift-Hohenberg", "single wavelength", "counterexample"],
kin: ["10.2", "4.10", "13.9", "14.7"],
sections: {
plain: `<p>The ridges on your fingertip form a pattern as unique as a signature, and they look complicated: loops, whorls and arches with ridges that split and end. It is tempting to call it fractal. It is not, and seeing why is a good way to understand what the word means.</p>
<p>A fractal looks similar at many scales: zoom in and you find smaller copies of the same kind of structure, and measuring detail with a finer ruler keeps finding more. A fingerprint has nothing like that. Under a magnifying glass you see ridges about half a millimetre apart; under a microscope you see sweat pores along the ridges and smooth skin between them; zoom out and you see the whole pattern of a loop or whorl made by the same ridges bending gently. There is just one length that matters, the ridge spacing.</p>
<p>Where does the single spacing come from? Early in pregnancy, ridges start to form as a regular pattern of folds in the skin, spreading from the tip of the finger. Models of this process (and recent experiments with signalling molecules) treat it as a pattern-forming instability: neighbouring regions interact so that a certain spacing is favoured over all others, like the stripes of a zebra or the ripples in a sand dune. The fingertip's shape and growth then steer the ridges into loops, whorls or arches.</p>
<p>The animation grows such a pattern in an expanding fingertip-shaped region. The picture on the right is the pattern's spectrum: a ring means one wavelength. A fractal texture would show a smear across many wavelengths instead.</p>`,
claim: `<p>Fingerprint ridge patterns are well described by a pattern-forming instability with a single dominant wavelength; their Fourier spectrum is a narrow ring at that wavelength, in contrast with the broad power-law spectrum of a fractal texture. They are an example of a complex-looking, non-fractal pattern.</p>`,
math: `<h3>The Swift–Hohenberg equation</h3>
<p>The generic model for a pattern with one preferred wavelength is</p>
<div class="eq">∂<sub>t</sub>u = r u − (k<sub>0</sub><sup>2</sup> + ∇<sup>2</sup>)<sup>2</sup> u − u<sup>3</sup>.</div>
<p>Linearising about <span class="m">u = 0</span> and writing <span class="m">u ∝ e<sup>σt + i k·x</sup></span> gives the growth rate</p>
<div class="eq">σ(k) = r − (k<sub>0</sub><sup>2</sup> − k<sup>2</sup>)<sup>2</sup>,</div>
<p>which for <span class="m">r &gt; 0</span> is positive in a band around <span class="m">|k| = k<sub>0</sub></span> of half-width about <span class="m">√r/(2k<sub>0</sub>)</span>. The nonlinearity saturates growth, leaving stripes at wavelength <span class="m">2π/k<sub>0</sub></span> (with slow modulations, dislocations and curvature), so the structure factor <span class="m">|û(k)|²</span> is concentrated on the ring <span class="m">|k| ≈ k<sub>0</sub></span> with relative width <span class="m">O(√r/k<sub>0</sub><sup>2</sup>)</span>. There is no power-law range: the pattern has a single scale plus slow geometry.</p>
<h3>Fractal versus single-scale spectra</h3>
<p>A random fractal surface has <span class="m">|û(k)|² ∝ k<sup>−(2H+2)</sup></span> with no preferred <span class="m">k</span>; a self-similar set has log-periodic or power-law Fourier structure. A pattern with a narrow ring has a correlation function that oscillates and decays on the length scale of its coherence, with no power-law tail.</p>
<h3>What is known biologically</h3>
<p class="emp"><b>Kücken and Newell (2004, 2005)</b> modelled fingerprint formation as buckling of the basal layer of the epidermis under compressive stress: a mechanical instability with one preferred wavelength whose orientation follows the shape of the volar pad, explaining why pad geometry determines arch, loop or whorl. <b>Glover et al. (Cell 2023)</b> showed in mouse and human fetal tissue that ridge formation involves a Turing-type reaction-diffusion mechanism using WNT, EDAR and BMP signalling, which sets the spacing, and that initiation sites and growth direction shape the final pattern type. Both views produce a single wavelength; they differ about whether chemistry or mechanics is the primary organiser, and the two may act together.</p>`,
sim: `<p>The animation integrates the Swift–Hohenberg equation above on a 128×128 grid with explicit Euler steps (<span class="m">dt = 0.02</span>, 6 steps per frame, 5-point Laplacian), with <span class="m">r = 0.35</span> and your wavelength <span class="m">λ = 2π/k<sub>0</sub></span> in pixels. The field is restricted to a fingertip-shaped ellipse whose radius grows from 50 % to 100 % over about 20 seconds (the field is zero outside), standing in for the growing finger, and newly covered cells get small random noise. The "seed order" control mixes in an initial concentric-ellipse stripe pattern, which produces whorl-like or loop-like ridges, against a purely random start which produces a maze with defects.</p>
<p>Every ten frames the 2D power spectrum is computed (Hann-windowed 128×128 FFT of the current field), shown as a log-intensity image, and averaged over angle to give <span class="m">P(|k|)</span>. The peak wavelength is compared with your setting, and the ring width is reported. This is a generic pattern model, not a simulation of skin mechanics or of any specific signalling network.</p>`,
caveats: `<p>The model has only a single parameter set and zero fingerprint-specific biology; its role is to show a single-wavelength pattern and its spectrum. Real fingerprints have features such as minutiae (ridge endings and bifurcations) which arise from the defects visible in the animation, but the exact developmental mechanism is a topic of active research. Ridge spacing in adults is about half a millimetre and varies with finger and person.</p>`,
uses: `<p>Verifiable: fingerprint patterns are used for identification (forensics, border control, phone unlocking), based on the uniqueness and persistence of ridge minutiae, not on any fractal property. Fractal dimension of fingerprints has been explored in the research literature, but it is not what identification systems use, and this plate makes no claim that it is.</p>`,
frontier: `<p>Open questions include the relative roles of reaction-diffusion and mechanics, how the volar pad geometry and growth select the pattern class (loop, whorl, arch), and how developmental noise creates individual differences, even between identical twins.</p>`,
build: `<p>Extend the code so the zero-field region is a fingertip-shaped growth front that expands anisotropically, and compare the distribution of pattern classes (loops, whorls, arches) with the population frequencies. Then measure the ring width in the spectrum as a function of noise. You will see how much of the observed variability a single-wavelength instability can reproduce.</p>`
},
sources: [
 { t: "M. Kücken, A. C. Newell, A model for fingerprint formation, Europhys. Lett. 68 (2004) 141–146.", u: "https://doi.org/10.1209/epl/i2004-10161-2" },
 { t: "M. Kücken, A. C. Newell, Fingerprint formation, J. Theor. Biol. 235 (2005) 71–83.", u: "https://doi.org/10.1016/j.jtbi.2004.12.020" },
 { t: "J. D. Glover et al., The developmental basis of fingerprint pattern formation and variation, Cell 186 (2023) 940–956.", u: "https://doi.org/10.1016/j.cell.2023.01.015" },
 { t: "J. Swift, P. C. Hohenberg, Hydrodynamic fluctuations at the convective instability, Phys. Rev. A 15 (1977) 319–328.", u: "https://doi.org/10.1103/PhysRevA.15.319" },
 { t: "M. C. Cross, P. C. Hohenberg, Pattern formation outside of equilibrium, Rev. Mod. Phys. 65 (1993) 851–1112.", u: "https://doi.org/10.1103/RevModPhys.65.851" }
],
controls: [
 { k: "lam", label: "Ridge wavelength (pixels)", min: 5, max: 12, step: 1, v: 7 },
 { k: "ord", label: "Seed order (0 random, 1 concentric)", min: 0, max: 1, step: 0.25, v: 0.75 }
],
sim: {
 init(S) {
  const N = 128, d = S.data, k0 = 6.2832 / S.p.lam, rnd = S.rand;
  d.N = N; d.k0 = k0; d.u = new Float32Array(N * N); d.w = new Float32Array(N * N); d.v = new Float32Array(N * N); d.rad = new Float32Array(N * N);
  const cx = N / 2, cy = N / 2 + 6, ax = 60, ay = 60;
  d.cx = cx; d.cy = cy; d.ax = ax; d.ay = ay;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const dx = (x - cx) / ax, dy = (y - cy) / ay; d.rad[y * N + x] = Math.sqrt(dx * dx + dy * dy); }
  d.seed = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const dx = (x - cx), dy = (y - cy - 14) * 1.15; d.seed[y * N + x] = Math.cos(k0 * Math.hypot(dx, dy * 1.0) + 0.0); }
  d.buf = S.U.buffer(N, N); d.prevR = 0; d.P = new Float64Array(64); d.pk = 0; d.sp = S.U.buffer(N, N);
  d.spec = null;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = d.N, k0 = d.k0, r = 0.35, dt = 0.02, u = d.u, w = d.w, v = d.v, k2 = k0 * k0;
  const R = Math.min(1, 0.5 + 0.5 * S.t / 20);
  if (R > d.prevR) { for (let i = 0; i < N * N; i++) if (d.rad[i] < R && d.rad[i] >= d.prevR) u[i] = (S.p.ord * 0.5 * d.seed[i]) + 0.1 * (S.rand() - 0.5) * (1.5 - S.p.ord); d.prevR = R; }
  for (let s = 0; s < 6; s++) {
   for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) { const i = y * N + x; w[i] = u[i - 1] + u[i + 1] + u[i - N] + u[i + N] - 4 * u[i] + k2 * u[i]; }
   for (let y = 2; y < N - 2; y++) for (let x = 2; x < N - 2; x++) { const i = y * N + x; v[i] = w[i - 1] + w[i + 1] + w[i - N] + w[i + N] - 4 * w[i] + k2 * w[i]; }
   for (let y = 2; y < N - 2; y++) for (let x = 2; x < N - 2; x++) { const i = y * N + x; if (d.rad[i] < R) { const q = u[i]; u[i] = q + dt * (r * q - v[i] - q * q * q); if (u[i] > 1.6) u[i] = 1.6; else if (u[i] < -1.6) u[i] = -1.6; } else u[i] = 0; }
  }
  const b = d.buf;
  for (let i = 0; i < N * N; i++) { if (d.rad[i] >= R) { b.set(i, 15, 16, 22); continue; } const g = Math.max(0, Math.min(1, 0.5 + 0.5 * u[i] / 1.1)); const c = U.cmap('ice', 0.1 + 0.9 * (1 - g)); b.set(i, 235 - 150 * g, 225 - 150 * g, 200 - 140 * g); }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const side = Math.min(H - 70, W * 0.5), px = 20, py = 50;
  b.put(); ctx.imageSmoothingEnabled = true; ctx.drawImage(b.canvas, px, py, side, side);
  U.text(ctx, 'Ridge pattern growing in a fingertip-shaped region', px, py - 12);
  if (S.n % 10 === 0 || !d.spec) {
   const re = new Float64Array(N * N), im = new Float64Array(N * N);
   for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const wx = 0.5 - 0.5 * Math.cos(6.2832 * x / (N - 1)), wy = 0.5 - 0.5 * Math.cos(6.2832 * y / (N - 1)); re[y * N + x] = u[y * N + x] * wx * wy; }
   const rr = new Float64Array(N), ri = new Float64Array(N);
   for (let y = 0; y < N; y++) { for (let x = 0; x < N; x++) { rr[x] = re[y * N + x]; ri[x] = im[y * N + x]; } U.fft(rr, ri); for (let x = 0; x < N; x++) { re[y * N + x] = rr[x]; im[y * N + x] = ri[x]; } }
   for (let x = 0; x < N; x++) { for (let y = 0; y < N; y++) { rr[y] = re[y * N + x]; ri[y] = im[y * N + x]; } U.fft(rr, ri); for (let y = 0; y < N; y++) { re[y * N + x] = rr[y]; im[y * N + x] = ri[y]; } }
   const P = new Float64Array(64), cnt = new Float64Array(64), mag = new Float64Array(N * N); let mx = 0;
   for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const kx = x < N / 2 ? x : x - N, ky = y < N / 2 ? y : y - N, k = Math.hypot(kx, ky), pw = re[y * N + x] ** 2 + im[y * N + x] ** 2; mag[((y + N / 2) % N) * N + (x + N / 2) % N] = pw; if (k < 63.5) { const kb = Math.round(k); P[kb] += pw; cnt[kb]++; } }
   for (let k = 0; k < 64; k++) P[k] = cnt[k] ? P[k] / cnt[k] : 0;
   let pk = 3, pm = 0; for (let k = 3; k < 40; k++) if (P[k] > pm) { pm = P[k]; pk = k; }
   // refine peak with parabola of log
   let kk = pk; if (pk > 3 && pk < 39) { const a = Math.log(P[pk - 1] + 1e-12), b2 = Math.log(P[pk] + 1e-12), c = Math.log(P[pk + 1] + 1e-12); kk = pk + 0.5 * (a - c) / (a - 2 * b2 + c); }
   let hw = 0; for (let k = 3; k < 64; k++) if (P[k] > pm / 2) hw++;
   d.P = P; d.pk = kk; d.hw = hw; d.spec = mag; let lm = 0; for (let i = 0; i < N * N; i++) { mag[i] = Math.log(1 + mag[i]); lm = Math.max(lm, mag[i]); } d.lm = lm;
  }
  // spectrum image
  const sx = px + side + 40, ss = Math.min(180, W - sx - 20), sb = d.sp;
  for (let i = 0; i < N * N; i++) { const g = d.spec[i] / (d.lm || 1); const c = U.cmap('magma', g); sb.set(i, c[0], c[1], c[2]); }
  sb.put(); ctx.drawImage(sb.canvas, sx, py, ss, ss);
  U.text(ctx, '2D power spectrum (log)', sx, py - 12); U.text(ctx, 'one ring = one wavelength', sx, py + ss + 18, { size: 12, color: 'rgba(255,255,255,.65)' });
  const qy = py + ss + 56, qh = Math.min(170, H - qy - 36);
  const Q = U.plot(ctx, sx, qy, Math.min(W - sx - 24, 340), qh, [0, 40], [-1, 3.2], { xl: 'spatial frequency |k| (cycles per frame)', yl: 'angle-averaged power (log)', title: 'Spectrum around the ring' });
  let ymx = 0; for (let k = 1; k < 64; k++) ymx = Math.max(ymx, d.P[k]); const qw = Math.min(W - sx - 24, 340);
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 1.6; ctx.beginPath(); for (let k = 1; k <= 40; k++) { const yy = Math.log10((d.P[k] + 1e-9) / (ymx + 1e-9)) * 1.0 + 3; k > 1 ? ctx.lineTo(Q.X(k), Q.Y(yy)) : ctx.moveTo(Q.X(k), Q.Y(yy)); } ctx.stroke();
  const lamMeas = d.pk > 0 ? N / d.pk : 0;
  U.text(ctx, 'peak wavelength ' + lamMeas.toFixed(1) + ' px  (set ' + S.p.lam + ')', sx, qy + qh + 40, { size: 14, color: '#fff' });
  S.say('Peak wavelength ' + lamMeas.toFixed(1) + ' px vs set ' + S.p.lam + ' px; about ' + d.hw + ' of 60 frequency bins hold more than half the peak power, a narrow ring (a fractal texture would spread power as a power law over many bins). Ridges in a real fingertip are about 0.5 mm apart. Pattern model, not skin mechanics.');
  if (S.t > 40) return false;
 }
}
});
