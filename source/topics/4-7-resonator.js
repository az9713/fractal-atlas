ATLAS.topic({
id: "4.7",
title: "Fractal modes of unstable laser resonators",
hook: "In a laser cavity whose mirrors magnify the beam, the lowest-loss mode is not smooth: every round trip re-diffracts the hard mirror edge at a magnified scale, and the stationary pattern becomes self-similar, with a fractal intensity profile. Karman et al. (1999) saw it in a lab laser and Berry (2001) gave the theory.",
status: "mixed",
statusNote: "Fractal modes of unstable resonators are experimentally observed (Karman et al. 1999, and a later measurement on a polygonal-mirror laser) and Berry's theory gives the dimension D = 3 for the intensity of polygon-aperture modes in the limit of infinite Fresnel number; finite-Fresnel-number structure, and the strip geometry simulated here, are not covered by a closed formula that this page can cite.",
dim: { value: 3, lo: 2, hi: 3, approx: true, text: "Berry's limiting value D = 3 for the graph of a two-dimensional mode of a polygonal-aperture unstable resonator (N_F → ∞); the plate measures a one-dimensional cut in a finite-Fresnel-number strip cavity" },
tags: ["unstable resonator", "fractal modes", "Fresnel diffraction", "Karman", "Berry", "edge waves"],
kin: ["4.2", "4.8", "1.1", "3.10"],
sections: {
claim: `<p>A <b>stable</b> laser resonator confines the beam by focusing; its modes are the smooth Hermite–Gauss functions. An <b>unstable</b> resonator uses mirrors that make the beam grow by a factor <span class="m">M &gt; 1</span> per round trip (geometric magnification); the part that gets past the edge of the small mirror leaves as the output beam. Such cavities are used for high-power lasers because the mode fills a large volume. Its modes are determined by the diffraction at the hard edge of the mirror, and Karman, McDonald, New and Woerdman (1999) predicted and observed that they have a <b>fractal</b> structure: the intensity pattern has finer and finer ripples, and magnifying the mode by the factor <span class="m">M</span> reproduces its fine structure.</p>
<p>The reason is a feedback loop: the edge of the mirror emits a diffracted wave, this wave is magnified by <span class="m">M</span> in the next round trip and meets the edge again, producing a second diffracted wave, and so on; the stationary sum is a sum of waves at a geometric sequence of scales, <span class="m">… M<sup>−2</sup>, M<sup>−1</sup>, 1</span>, with amplitudes decaying geometrically. Berry (2001) analysed the resonators with polygonal and circular mirrors with this picture and showed that in the limit of large Fresnel number the mode has fractal dimension <span class="m">D = 3</span> (as a surface over the mirror plane) for polygonal apertures, i.e. a one-dimensional cut of the field has dimension 2 and a power spectrum that falls like <span class="m">1/k</span>; a later experiment on a laser with a polygonal mirror reports a measured dimension 3.01 ± 0.04 from the power spectrum of a one-dimensional cut (see sources).</p>`,
math: `<h3>The round-trip operator</h3>
<p>In the paraxial approximation a mode is a fixed point of the round-trip operator: <span class="m">γ ψ = 𝒦 ψ</span>, where <span class="m">𝒦</span> is composed of free propagation over the cavity length <span class="m">L</span> (the Fresnel transform, multiplication by <span class="m">exp(−iπλ L f²)</span> in Fourier space), a thin-lens phase <span class="m">exp(−iπx²/(λf))</span> and a hard aperture at each mirror. For a confocal resonator with convex mirror of focal length <span class="m">f<sub>1</sub> = −L/(M−1)</span> and concave mirror <span class="m">f<sub>2</sub> = ML/(M−1)</span> the beam leaving the small mirror (half-width <span class="m">a</span>) appears to come from a virtual source at the common focus, reaches the large mirror (half-width <span class="m">Ma</span>) as a spherical wave, is re-collimated, and comes back with half-width <span class="m">Ma</span>, of which the central part of width <span class="m">a</span> is reflected again. The eigenvalue <span class="m">γ</span> gives the loss per round trip: the geometric-optics value of the transmitted power fraction is <span class="m">|γ|² = 1/M</span> for a strip (one transverse dimension; <span class="m">1/M²</span> for a circular beam), with Fresnel-number-dependent oscillations about it (Siegman 1986).</p>
<h3>Fractal scaling</h3>
<p>Write the mode as the sum of a smooth geometric part and the edge waves. Because one round trip dilates the pattern by <span class="m">M</span> while the amplitude changes by a fixed factor, the edge waves generated at successive round trips form a geometric sequence in both scale and amplitude, which is what gives approximate self-affine scaling (Karman et al. 1999; Berry 2001). A field with power spectrum <span class="m">P(k) ∼ k<sup>−b</sup></span> has graph dimension <span class="m">D = (5 − b)/2</span> in the convention of the experimental paper in the sources (<span class="m">b = 1</span> gives the 1D-cut dimension 2) and structure function <span class="m">S(r) = ⟨|ψ(x + r) − ψ(x)|²⟩ ∼ r<sup>b−1</sup></span>; the page measures <span class="m">S(r)</span>.</p>`,
sim: `<p>The page simulates a one-dimensional (strip) confocal unstable resonator with magnification <span class="m">M</span> (slider) and Fresnel number <span class="m">N<sub>F</sub> = a²/(λL)</span> (slider) by repeated angular-spectrum Fresnel propagation on a 2048-point grid with hard apertures, lens phases of the two mirrors and an absorbing band limit. The field is started as a flat wave and iterated round trip after round trip (a power iteration), displayed as it converges to the dominant mode. When it has converged the page restarts from a random field to check that the same mode is reached.</p>
<p>The top panel shows the intensity <span class="m">|ψ|²</span> across the small mirror and the real part of the field after removing the geometric quadratic phase; the second panel zooms on a window around the centre and the third shows the intensity map as the beam travels from the small to the large mirror (virtual source on the left). The right panels show the convergence of the round-trip power transmission <span class="m">|γ|²</span> with the geometric value <span class="m">1/M</span>, and the structure function <span class="m">S(r)</span> on log–log axes with its fitted exponent.</p>`,
caveats: `<p>This is a 1D scalar paraxial model with an artificial band limit, not a three-dimensional vector simulation of a laser (no gain medium, no mode competition, no output coupling optimisation). Berry's <span class="m">D = 3</span> concerns polygon apertures in two dimensions in the limit <span class="m">N<sub>F</sub> → ∞</span>; for the strip the page simply reports the measured structure-function exponent and does not claim agreement with a formula, and over the accessible range of scales (one decade at most, limited below by the band limit and above by the mirror size) the fitted exponent is not a reliable dimension. The relation between the structure-function slope and the dimension used here assumes pure self-affine scaling. The eigenvalue comparison is with the geometric-optics value; the deviation is a diffraction effect which oscillates with <span class="m">N<sub>F</sub></span> and shrinks as <span class="m">N<sub>F</sub> → ∞</span>.</p>`,
frontier: `<p>Fractal modes have been studied in three dimensions and for non-confocal geometries (virtual-source method), with experimental measurements of the intensity spectra of polygonal unstable lasers, and in related problems (stadium and polygonal billiards, non-Hermitian operators whose eigenfunctions are fractals); questions include the exact dimension at finite Fresnel number and the role of the gain medium.</p>`,
build: `<p>Replace the strip by a square aperture and the 2048-point FFT by a 256×256 one, find the dominant mode by power iteration and compare the spectrum of a cut with 1/k; scan M and N<sub>F</sub> to map the eigenvalue |γ|² and its oscillations around 1/M<sup>2</sup>.</p>`
},
sources: [
 { t: "G. P. Karman, G. S. McDonald, G. H. C. New, J. P. Woerdman, Fractal modes in unstable resonators, Nature 402 (1999) 138.", u: "https://www.nature.com/articles/45960" },
 { t: "M. V. Berry, Fractal modes of unstable lasers with polygonal and circular mirrors, Optics Communications 200 (2001) 321–330." },
 { t: "Experimental observation of fractal modes in unstable optical resonators, arXiv:physics/0304046 (a laser with a polygonal mirror; measured D = 3.01 ± 0.04).", u: "https://arxiv.org/abs/physics/0304046" },
 { t: "A. E. Siegman, Lasers, University Science Books (1986), chapters on unstable resonators." }
],
controls: [
 { k: "M", label: "Magnification M", min: 1.3, max: 3, step: 0.1, v: 1.6 },
 { k: "NF", label: "Fresnel number N_F", min: 8, max: 60, step: 2, v: 30 }
],
sim: {
 init(S) {
  const d = S.data, Ng = 2048, M = S.p.M, NF = S.p.NF, a1 = 1, G = 2.2 * M, dx = 2 * G / Ng, L = 1 / NF;
  Object.assign(d, { Ng, M, NF, a1, G, dx, L });
  d.f1 = -L / (M - 1); d.f2 = M * L / (M - 1);
  const x = i => (i - Ng / 2) * dx, f = i => (i < Ng / 2 ? i : i - Ng) / (2 * G);
  d.x = x; d.H = new Float64Array(2 * Ng); d.t1 = new Float64Array(2 * Ng); d.t2 = new Float64Array(2 * Ng);
  d.band = i => Math.abs(f(i)) < 0.4 / dx ? 1 : 0; d.fq = f;
  for (let i = 0; i < Ng; i++) { const ph = -Math.PI * L * f(i) * f(i), w = d.band(i); d.H[2 * i] = Math.cos(ph) * w; d.H[2 * i + 1] = Math.sin(ph) * w;
   const X = x(i), p2 = -Math.PI * X * X / d.f2, p1 = -Math.PI * X * X / d.f1, in2 = Math.abs(X) <= M * a1 ? 1 : 0, in1 = Math.abs(X) <= a1 ? 1 : 0;
   d.t2[2 * i] = in2 * Math.cos(p2); d.t2[2 * i + 1] = in2 * Math.sin(p2); d.t1[2 * i] = in1 * Math.cos(p1); d.t1[2 * i + 1] = in1 * Math.sin(p1); }
  d.re = new Float64Array(Ng); d.im = new Float64Array(Ng);
  d.start = (rnd) => { for (let i = 0; i < Ng; i++) { if (Math.abs(x(i)) <= a1) { const p = Math.PI * x(i) * x(i) / (-d.f1) + (rnd ? 6.2832 * S.rand() * 0.5 : 0), A = rnd ? 0.5 + S.rand() : 1; d.re[i] = A * Math.cos(p); d.im[i] = A * Math.sin(p); } else { d.re[i] = 0; d.im[i] = 0; } } };
  d.start(false); d.trip = 0; d.gam = []; d.p0 = 0; for (let i = 0; i < Ng; i++) d.p0 += d.re[i] * d.re[i] + d.im[i] * d.im[i];
  d.state = 'run'; d.round = 0; d.ref = null; d.overlap = null; d.slice = 0; d.zmap = S.U.buffer(512, 64); d.zdone = false; d.mode = null; d.zI = new Float32Array(64 * 512);
  d.prop = (re, im, H) => { S.U.fft(re, im); for (let i = 0; i < Ng; i++) { const a = re[i], b = im[i]; re[i] = a * H[2 * i] - b * H[2 * i + 1]; im[i] = a * H[2 * i + 1] + b * H[2 * i]; } S.U.fft(re, im, true); };
  d.mul = (re, im, t) => { for (let i = 0; i < Ng; i++) { const a = re[i], b = im[i]; re[i] = a * t[2 * i] - b * t[2 * i + 1]; im[i] = a * t[2 * i + 1] + b * t[2 * i]; } };
  d.extract = () => { // field in |x| < a1 with geometric phase removed
   const out = []; for (let i = 0; i < Ng; i++) if (Math.abs(x(i)) <= 0.97 * a1) { const p = Math.PI * x(i) * x(i) / d.f1, c = Math.cos(p), s = Math.sin(p); out.push([x(i), d.re[i] * c - d.im[i] * s, d.re[i] * s + d.im[i] * c]); } return out; };
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, Ng = d.Ng, t0 = performance.now();
  while (d.state === 'run' && performance.now() - t0 < 8) {
   d.prop(d.re, d.im, d.H); d.mul(d.re, d.im, d.t2); d.prop(d.re, d.im, d.H); d.mul(d.re, d.im, d.t1);
   let p1 = 0; for (let i = 0; i < Ng; i++) p1 += d.re[i] * d.re[i] + d.im[i] * d.im[i];
   const g = p1 / d.p0; if (d.round === 0) d.gam.push(g); d.trip++; const sc = 1 / Math.sqrt(p1); for (let i = 0; i < Ng; i++) { d.re[i] *= sc; d.im[i] *= sc; } d.p0 = 1;
   if (d.round === 0 || d.trip >= 150) { /* record */ }
   if (d.round > 0) d.g2 = g;
   if (d.trip >= 150) {
    d.mode = d.extract();
    if (d.round === 0) { d.ref = d.mode.map(q => q[1] * q[1] + q[2] * q[2]); d.gfinal = g; d.zre = d.re.slice(); d.zim = d.im.slice(); d.state = 'zmap'; }
    else { const I = d.mode.map(q => q[1] * q[1] + q[2] * q[2]); let ma = 0, mb = 0, sab = 0, saa = 0, sbb = 0; const n = I.length; for (let i = 0; i < n; i++) { ma += I[i]; mb += d.ref[i]; } ma /= n; mb /= n; for (let i = 0; i < n; i++) { sab += (I[i] - ma) * (d.ref[i] - mb); saa += (I[i] - ma) ** 2; sbb += (d.ref[i] - mb) ** 2; } d.overlap = sab / Math.sqrt(saa * sbb); d.g2f = g; d.state = 'done'; }
   }
  }
  if (d.state === 'zmap') { // propagation map, 8 slices per frame
   const t1 = performance.now(); while (d.slice < 64 && performance.now() - t1 < 6) {
    const z = d.L * (d.slice + 0.5) / 64, re = d.zre.slice(), im = d.zim.slice(), Hh = new Float64Array(2 * Ng);
    for (let i = 0; i < Ng; i++) { const ph = -Math.PI * z * d.fq(i) * d.fq(i), w = d.band(i); Hh[2 * i] = Math.cos(ph) * w; Hh[2 * i + 1] = Math.sin(ph) * w; }
    d.prop(re, im, Hh); const row = 63 - d.slice, X0 = Math.floor(Ng / 2 - d.M * d.a1 / d.dx), X1 = Math.floor(Ng / 2 + d.M * d.a1 / d.dx);
    for (let c = 0; c < 512; c++) { const i = Math.min(Ng - 1, X0 + Math.floor(c / 512 * (X1 - X0))); const I = re[i] * re[i] + im[i] * im[i]; d.zI[row * 512 + c] = I; }
    d.slice++; }
   if (d.slice >= 64) { let mx = 0; for (let i = 0; i < d.zI.length; i++) mx = Math.max(mx, d.zI[i]); for (let i = 0; i < d.zI.length; i++) { const c = U.cmap('magma', Math.pow(d.zI[i] / mx, 0.5)); d.zmap.set(i, c[0], c[1], c[2]); } d.zmap.put(); d.zdone = true; d.state = 'run'; d.round = 1; d.start(true); d.trip = 0; d.p0 = 0; for (let i = 0; i < Ng; i++) d.p0 += d.re[i] * d.re[i] + d.im[i] * d.im[i]; }
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const lx = 24, lw = W * 0.58 - 24, rx = lx + lw + 50, rw = W - rx - 20;
  const cur = d.state === 'run' && d.round === 0 || d.state === 'zmap' ? d.extract() : (d.mode || d.extract());
  const h1 = (H - 170) / 3;
  // top: intensity and real part
  let Imax = 0; for (const q of cur) Imax = Math.max(Imax, q[1] * q[1] + q[2] * q[2]);
  let Pt = U.plot(ctx, lx, 40, lw, h1, [-1, 1], [-1.15, 1.15], { xl: 'x / a', yl: 'Re ψ, |ψ|²', title: 'mode on the small mirror (trip ' + (d.round === 0 ? d.trip : 150) + ')' });
  ctx.strokeStyle = 'rgba(143,176,255,.9)'; ctx.beginPath(); cur.forEach((q, i) => { const X = Pt.X(q[0]), Y = Pt.Y((q[1] * q[1] + q[2] * q[2]) / Imax * 2 - 1); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); ctx.stroke();
  let Rm = 0; for (const q of cur) Rm = Math.max(Rm, Math.abs(q[1])); ctx.strokeStyle = 'rgba(255,200,70,.7)'; ctx.beginPath(); cur.forEach((q, i) => { const X = Pt.X(q[0]), Y = Pt.Y(q[1] / Rm); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); ctx.stroke();
  // zoom
  const y2 = 40 + h1 + 36, zc = 0.55, zw = 0.25; const Pz = U.plot(ctx, lx, y2, lw, h1, [zc - zw / 2, zc + zw / 2], [-1.15, 1.15], { xl: 'x / a  (zoom ×8)', yl: 'Re ψ', title: 'zoom on the right half' });
  ctx.save(); ctx.beginPath(); ctx.rect(lx, y2, lw, h1); ctx.clip(); ctx.strokeStyle = 'rgba(255,200,70,.9)'; ctx.beginPath(); let st = false; cur.forEach(q => { if (q[0] < zc - zw / 2 - 0.01 || q[0] > zc + zw / 2 + 0.01) return; const X = Pz.X(q[0]), Y = Pz.Y(q[1] / Rm); if (st) ctx.lineTo(X, Y); else { ctx.moveTo(X, Y); st = true; } }); ctx.stroke(); ctx.restore();
  // z map
  const y3 = y2 + h1 + 36; U.text(ctx, 'intensity between the small mirror (left, virtual source) and the large mirror, |x| ≤ M a', lx, y3 - 6, { size: 12 });
  if (d.zdone) { ctx.imageSmoothingEnabled = true; ctx.drawImage(d.zmap.canvas, lx, y3, lw, h1); } else { ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.strokeRect(lx + .5, y3 + .5, lw, h1); U.text(ctx, 'propagating …', lx + 10, y3 + 20, { size: 12, color: 'rgba(255,255,255,.5)' }); }
  ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.strokeRect(lx + .5, y3 + .5, lw, h1);
  // convergence
  const ph2 = (H - 150) / 2, Pc = U.plot(ctx, rx, 40, rw, ph2, [0, 150], [0, 1.0], { xl: 'round trip', yl: 'power transmission |γ|²', title: 'convergence of the round-trip power ratio' });
  ctx.strokeStyle = 'rgba(126,224,168,.9)'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(Pc.X(0), Pc.Y(1 / d.M)); ctx.lineTo(Pc.X(150), Pc.Y(1 / d.M)); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#ffc846'; d.gam.forEach((g, i) => { ctx.beginPath(); ctx.arc(Pc.X(i + 1), Pc.Y(Math.min(1, g)), 2, 0, 7); ctx.fill(); });
  // structure function
  const y4 = 40 + ph2 + 56, sc = [], dx = d.dx; const u = cur; const pts = [];
  for (const s of [2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64]) { let Ssum = 0, c = 0; for (let i = 0; i + s < u.length; i++) { Ssum += (u[i + s][1] - u[i][1]) ** 2 + (u[i + s][2] - u[i][2]) ** 2; c++; } pts.push([Math.log10(s * dx), Math.log10(Ssum / c + 1e-30)]); }
  let ymin = 1e9, ymax = -1e9; for (const p of pts) { ymin = Math.min(ymin, p[1]); ymax = Math.max(ymax, p[1]); }
  const Ps = U.plot(ctx, rx, y4, rw, ph2, [pts[0][0] - 0.05, pts[pts.length - 1][0] + 0.05], [ymin - 0.2, ymax + 0.2], { xl: 'log10 r / a', yl: 'log10 S(r)', title: 'structure function of ψ' });
  ctx.fillStyle = '#ffc846'; pts.forEach(p => { ctx.beginPath(); ctx.arc(Ps.X(p[0]), Ps.Y(p[1]), 3, 0, 7); ctx.fill(); });
  const fitp = pts.slice(2, 9), slope = U.slope(fitp.map(p => p[0]), fitp.map(p => p[1]));
  const x0 = fitp.reduce((s, p) => s + p[0], 0) / fitp.length, y0 = fitp.reduce((s, p) => s + p[1], 0) / fitp.length;
  ctx.strokeStyle = 'rgba(255,200,70,.9)'; ctx.beginPath(); ctx.moveTo(Ps.X(fitp[0][0]), Ps.Y(y0 + slope * (fitp[0][0] - x0))); ctx.lineTo(Ps.X(fitp[fitp.length - 1][0]), Ps.Y(y0 + slope * (fitp[fitp.length - 1][0] - x0))); ctx.stroke();
  U.text(ctx, 'fitted S(r) ~ r^' + slope.toFixed(2) + ' (r from 4 to 32 grid steps)', rx + 8, y4 + ph2 - 8, { size: 11 });
  const gnow = d.gam.length ? d.gam[d.gam.length - 1] : 0;
  S.say('M = ' + d.M.toFixed(1) + ', N_F = ' + d.NF + ': round-trip power transmission |γ|² = ' + (d.round === 0 ? (d.trip >= 150 ? d.gfinal : gnow) : d.g2f || d.g2 || 0).toFixed(3) + ' versus geometric 1/M = ' + (1 / d.M).toFixed(3) + '; structure-function exponent ' + slope.toFixed(2) + (d.overlap !== null ? '; a restart from a random field converged to the same mode (intensity correlation ' + d.overlap.toFixed(4) + ').' : '.'));
 }
}
});
