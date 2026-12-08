ATLAS.topic({
id: "4.2",
tour: { k: "time", values: ["golden (0.6180)", "√2 − 1 (0.4142)", "1/2", "1/3", "2/7"] },
title: "Quantum carpets: fractals in time",
hook: "Release a particle from a narrow box in an infinite square well. At rational multiples of the revival time the wavefunction is a finite sum of copies of the initial state; at every irrational time its real and imaginary parts are continuous but fractal curves of dimension 3/2. The space-time intensity is the 'quantum carpet', the optical Talbot carpet's wave-mechanical twin.",
status: "mixed",
statusNote: "For step initial data the graph of Re ψ and Im ψ at almost every time has upper Minkowski dimension 3/2 (a theorem, Rodnianski 2000, Chousionis–Erdoğan–Tzirakis 2019, after Berry's 1996 prediction); Hausdorff dimension, every individual irrational time and the dimension of the density |ψ|² in general are open.",
dim: { value: 1.5, text: "box (Minkowski) dimension 3/2 of the graph of Re ψ(·, t) or Im ψ(·, t) at generic irrational t/T<sub>rev</sub>; 1 at rational times" },
tags: ["Talbot effect", "quantum revivals", "Schrödinger equation", "Weyl sums", "wavefunction fractals"],
kin: ["4.1", "4.7", "1.2", "9.6"],
sections: {
claim: `<p>A particle of mass <span class="m">m</span> in the infinite well <span class="m">[0, L]</span> has eigenfunctions <span class="m">√(2/L) sin(nπx/L)</span> with energies <span class="m">E<sub>n</sub> = ħ²π²n²/(2mL²)</span>. Because <span class="m">E<sub>n</sub> ∝ n²</span>, every state is periodic up to a phase with the <b>revival time</b></p>
<div class="eq">T<sub>rev</sub> = 4mL²/(πħ), &nbsp; ψ(x, t + T<sub>rev</sub>) = ψ(x, t).</div>
<p>In units with <span class="m">L = 1</span> and the phase <span class="m">τ = 2πt/T<sub>rev</sub></span>,</p>
<div class="eq">ψ(x, τ) = ∑<sub>n≥1</sub> c<sub>n</sub> √2 sin(nπx) e<sup>−i n² τ</sup>, &nbsp; c<sub>n</sub> = √2 ∫ ψ(x,0) sin(nπx) dx.</div>
<p>For a step (box) initial state <span class="m">c<sub>n</sub> ∼ 1/n</span>. At <span class="m">τ/2π = p/q</span> the sum is a finite combination of translates (<b>fractional revivals</b>: Averbukh–Perelman 1989); at irrational <span class="m">τ/2π</span> the sum does not converge absolutely and defines a continuous, nowhere differentiable function whose graph has dimension 3/2 (Berry 1996).</p>`,
math: `<h3>Rational times: Gauss sums</h3>
<p>Let <span class="m">τ = 2πp/q</span>. The phases <span class="m">e<sup>−i n² τ</sup></span> are periodic in <span class="m">n</span> with period <span class="m">q</span> (or <span class="m">2q</span>), so they have a finite Fourier expansion over the <span class="m">q</span>-th roots of unity with coefficients that are quadratic Gauss sums <span class="m">G<sub>k</sub> = q<sup>−1</sup>∑<sub>n mod q</sub> e<sup>−2πi(pn² + kn)/q</sup></span> of modulus <span class="m">q<sup>−1/2</sup></span> or 0. Hence</p>
<div class="eq">ψ(x, 2πp/q) = ∑<sub>k=0</sub><sup>q−1</sup> G<sub>k</sub> ψ̃(x − k/q, 0),</div>
<p>a superposition of at most <span class="m">q</span> translated copies (of the odd 2-periodic extension) of the initial state with amplitudes of modulus <span class="m">q<sup>−1/2</sup></span> (Talbot effect, fractional revival). For <span class="m">p/q = 1/2</span> only two copies appear, giving mirror images; a step function stays a step function, so the graph has dimension 1. Hence <i>the carpet is not fractal along rational time lines</i>; it is the set of Gauss-sum "images" at rational times that organises the carpet's visible structure.</p>
<h3>Irrational times: Weyl sums and dimension 3/2</h3>
<p>For irrational <span class="m">τ/2π</span> the partial sums behave like Weyl sums <span class="m">∑<sub>n ≤ N</sub> e<sup>i(n²τ + nx)</sup></span>, whose size is governed by the continued-fraction expansion of <span class="m">τ/2π</span> (Hardy–Littlewood; Fiedler–Jurkat–Körner). For generic <span class="m">τ</span> the partial sums are of order <span class="m">N<sup>1/2</sup></span>, so that with <span class="m">c<sub>n</sub> ∼ 1/n</span> the increment of <span class="m">ψ</span> over a distance <span class="m">h</span> is of order <span class="m">h<sup>1/2</sup></span>:</p>
<div class="eq">|ψ(x+h, τ) − ψ(x, τ)| ≈ h<sup>1/2</sup> ⟹ graph box dimension 2 − 1/2 = 3/2.</div>
<p class="thm"><b>Theorem (Oskolkov 1992; Rodnianski 2000; Chousionis–Erdoğan–Tzirakis 2019).</b> Let <span class="m">g</span> be of bounded variation (e.g. a step), not in any <span class="m">H<sup>1/2+ε</sup></span>. Then for almost every <span class="m">t</span> the solution <span class="m">e<sup>it∂<sub>x</sub>²</sub>g</span> of the periodic Schrödinger equation is continuous in <span class="m">x</span> and both its real and imaginary parts have upper Minkowski (box) dimension 3/2. (For general <span class="m">H<sup>r</sup></span> with <span class="m">r<sub>0</sub> ∈ [1/2, 3/4)</span> the upper bound on the dimension is 3/2 and the lower bound <span class="m">5/2 − 2r<sub>0</sub></span>.)</p>
<p>For the box of the infinite well, the sine series is the periodic solution for the odd extension, so the statement applies. Berry (1996) conjectured the more general rule <span class="m">D = n + 1/2</span> for the real part, imaginary part and density in an <span class="m">n</span>-dimensional box; the density <span class="m">|ψ|²</span> is proved fractal only for step data with jumps at rational points (Chousionis–Erdoğan–Tzirakis, Theorem 3.10), and its dimension in the carpet's time direction (Berry–Klein report 7/4 for generic sections) has not been proved. The Hausdorff dimension of the graph is unknown.</p>
<p class="warn"><b>Exceptional times</b> are dense. At rational <span class="m">τ/2π</span> the dimension is 1; at times of Liouville type (very well approximated by rationals) the Weyl sums are larger and the dimension can exceed or vary. The statement "almost every time" is sharp in this sense.</p>
<h3>Optical Talbot effect</h3>
<p>Paraxial diffraction of a grating of period <span class="m">d</span> obeys the same equation with <span class="m">t ↔ z</span>; the self-image (Talbot) distance is <span class="m">z<sub>T</sub> = 2d²/λ</span>, and the fractional Talbot images at <span class="m">z = (p/q)z<sub>T</sub></span> are the Gauss-sum copies above. The carpet in the <span class="m">(x,z)</span> plane is the famous Talbot carpet (Talbot 1836; Berry–Klein 1996). Matter-wave versions have been observed with atoms (Nowak et al. 1997).</p>`,
sim: `<p>The left picture is the quantum carpet: <span class="m">|ψ(x, τ)|²</span> for a box initial state of width 0.1 centred at <span class="m">x = 1/2</span>, <span class="m">x ∈ [0,1]</span> horizontal, <span class="m">τ ∈ [0, π]</span> (half a revival period; since the initial state is real, <span class="m">|ψ(x, T<sub>rev</sub> − t)| = |ψ(x, t)|</span>, so the second half is the mirror image) downward, computed from the 511-term sine series with a 1024-point FFT per row (400 rows). The coefficients are <span class="m">c<sub>n</sub> = √2 (cos(0.45nπ) − cos(0.55nπ))/(nπ)</span>.</p>
<p>The selected time <span class="m">t/T<sub>rev</sub></span> (control) is marked on the carpet; at that time the animation evaluates <span class="m">ψ(x)</span> from 4095 modes on a grid of 4096 points (one 8192-point FFT), plots <span class="m">Re ψ</span>, and computes the box count of its graph at box sizes <span class="m">δ = 2<sup>−k</sup>, k = 2…9</span> (columns of width δ, counting the cells of height δ, after scaling the vertical range to 1). The fitted slope for the real and imaginary parts is compared with 3/2. At rational times you see the Gauss-sum copies (slope near 1); at the golden-mean and <span class="m">√2−1</span> times (badly approximable) slopes near 1.4–1.5; the "custom" slider lets you explore.</p>`,
caveats: `<p>With a finite number of modes (4095) the function is smooth below the scale 1/4096, the box-count window covers only 8 octaves, and finite-size slopes at irrational times are typically 1.35–1.5, approaching 3/2 slowly. Truncation also produces Gibbs ringing at the jumps, which affects rational-time curves. The "irrational" times chosen are only approximated by floating-point numbers, but the computation uses finite sums whose phases depend on the rational approximation <span class="m">q</span> only when <span class="m">q &lt; N</span>, so the discriminating power between rational and irrational is a statement about denominators below the mode cutoff. The carpet's visual structure (the lines of the Farey hierarchy) is the same at every scale of truncation. The theorem is for almost every time and for the periodic problem; the box well with hard walls is the odd extension, covered, but potentials other than the square well (for example the harmonic oscillator) have no such fractality.</p>`,
frontier: `<p>Recent work proves fractality for dispersive PDEs on the torus (Erdoğan–Tzirakis; Chousionis–Erdoğan–Tzirakis; Erdoğan–Shakan for Hausdorff-type properties and families with polynomial dispersion), the nonlinear Talbot effect for cubic NLS, and the connection to Riemann's non-differentiable function and to Weyl sums (the continued-fraction analysis of Fiedler–Jurkat–Körner). Open: the Hausdorff dimension of the graph, its value for all irrational times, the density's fractal dimension for generic data, the three-dimensional case, and the exact form of Berry's n + 1/2 conjecture in a non-separable box. Experiments continue in atom optics, in waveguide arrays (discrete Talbot carpets) and with X-rays.</p>`,
build: `<p>Compute the carpet of a free particle in a box for a Gaussian initial state and for a box state with irrational edge positions; extract the Farey structure by detecting, at each rational time <span class="m">p/q</span>, the number of copies from the autocorrelation of the carpet row (it should equal q or q/2). Then compute the multifractal spectrum of the density along rows with wavelet leaders and see where Berry's n + 1/2 fails.</p>`
},
sources: [
 { t: "M. V. Berry, Quantum fractals in boxes, J. Phys. A 29 (1996) 6617–6629.", u: "https://doi.org/10.1088/0305-4470/29/20/016" },
 { t: "M. V. Berry, S. Klein, Integer, fractional and fractal Talbot effects, J. Mod. Opt. 43 (1996) 2139–2164.", u: "https://doi.org/10.1080/09500349608232876" },
 { t: "I. Rodnianski, Fractal solutions of the Schrödinger equation, Contemp. Math. 255 (2000) 181–187." },
 { t: "V. Chousionis, M. B. Erdoğan, N. Tzirakis, Fractal solutions of linear and nonlinear dispersive partial differential equations, arXiv:1406.3283 (2014).", u: "https://arxiv.org/abs/1406.3283" },
 { t: "I. Sh. Averbukh, N. F. Perelman, Fractional revivals: universality in the long-term evolution of quantum wave packets beyond the correspondence principle dynamics, Phys. Lett. A 139 (1989) 449–453.", u: "https://doi.org/10.1016/0375-9601(89)90756-6" },
 { t: "H. F. Talbot, Facts relating to optical science. No. IV, Phil. Mag. 9 (1836) 401–407." },
 { t: "S. Nowak, C. Kurtsiefer, T. Pfau, C. David, High-order Talbot fringes for atomic matter waves, Opt. Lett. 22 (1997) 1430–1432.", u: "https://doi.org/10.1364/OL.22.001430" }
],
controls: [
 { k: "time", label: "t / T_rev", options: ["golden (0.6180)", "√2 − 1 (0.4142)", "1/2", "1/3", "2/7", "custom"], v: "golden (0.6180)" },
 { k: "tc", label: "custom t / T_rev", min: 0, max: 1, step: 0.001, v: 0.1234, live: true }
],
sim: {
 init(S) {
  const d = S.data, U = S.U; d.M = 512; d.rows = 400; d.img = U.buffer(512, 400); d.row = 0; d.lut = Array.from({ length: 256 }, (_, i) => U.cmap('fire', i / 255)); for (let k = 0; k < 512 * 400; k++) d.img.set(k, 15, 16, 22); d.a = 0.45; d.b = 0.55;
  d.psi = (M, f, mode) => { // returns {re, im} arrays of length M+1 on x=j/M
   const re = new Float64Array(2 * M), im = new Float64Array(2 * M), tau = 2 * Math.PI * f;
   for (let n = 1; n < M; n++) { const c = Math.SQRT2 * (Math.cos(n * Math.PI * d.a) - Math.cos(n * Math.PI * d.b)) / (n * Math.PI); const ph = -((n * n * f) % 1) * 2 * Math.PI; const cr = c * Math.cos(ph), ci = c * Math.sin(ph); re[n] = cr; im[n] = ci; re[2 * M - n] = -cr; im[2 * M - n] = -ci; }
   U.fft(re, im, true); const R = new Float64Array(M + 1), I = new Float64Array(M + 1), s = 2 * M; for (let j = 0; j <= M; j++) { const k = j % (2 * M); R[j] = im[k] * s / 2; I[j] = -re[k] * s / 2; } return { R, I }; };
  d.tf = () => { const t = S.p.time; return t.startsWith('golden') ? (Math.sqrt(5) - 1) / 2 : t.startsWith('√2') ? Math.SQRT2 - 1 : t === '1/2' ? 0.5 : t === '1/3' ? 1 / 3 : t === '2/7' ? 2 / 7 : S.p.tc; };
  d.sec = null; d.dirty = true; d.peak = 0;
 },
 live(S, k) { S.data.dirty = true; },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, t0 = performance.now(), M = d.M;
  let nrows = 0; while (d.row < d.rows && performance.now() - t0 < 5) { const f = 0.5 * d.row / d.rows, p = d.psi(M, f), base = d.row * 512; 
   for (let j = 0; j < 512; j++) { const I = p.R[j] * p.R[j] + p.I[j] * p.I[j], c = d.lut[Math.round(255 * Math.sqrt(Math.min(1, I / 2.5)))]; d.img.set(base + j, c[0], c[1], c[2]); } d.row++; }
  if (d.dirty) { d.dirty = false; const f = d.tf(), MM = 4096, p = d.psi(MM, f), ys = [p.R, p.I].map(y => { const lo = Math.min(...y), hi = Math.max(...y), z = new Float64Array(MM + 1); for (let i = 0; i <= MM; i++) z[i] = (y[i] - lo) / (hi - lo); return z; });
   const fits = ys.map(z => { const xs = [], ls = []; for (let k = 2; k <= 9; k++) { const cols = 1 << k, per = MM / cols, dl = 1 / cols; let cnt = 0; for (let c = 0; c < cols; c++) { let lo = 1e9, hi = -1e9; for (let i = c * per; i <= (c + 1) * per; i++) { const v = z[i]; if (v < lo) lo = v; if (v > hi) hi = v; } cnt += Math.floor(hi / dl) - Math.floor(lo / dl) + 1; } xs.push(k * Math.LN2); ls.push(Math.log(cnt)); } return { xs, ls, s: U.slope(xs, ls) }; });
   d.sec = { f, R: p.R, I: p.I, fits, MM }; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const cw = Math.min(W * 0.46, (H - 60) * 1.28), ch = cw * 400 / 512 * 1.0, ox = 14, oy = 34;
  d.img.put(); ctx.imageSmoothingEnabled = true; ctx.drawImage(d.img.canvas, ox, oy, cw, ch);
  U.text(ctx, 'quantum carpet |ψ(x,t)|²: x across, t down from 0 to T_rev/2; initial box [0.45, 0.55]', ox, oy - 10, { color: '#fff', size: 12 });
  const s = d.sec; if (s) {
   const ty = oy + Math.min(s.f, 1 - s.f) * 2 * ch; ctx.strokeStyle = '#7ee0a8'; ctx.beginPath(); ctx.moveTo(ox, ty); ctx.lineTo(ox + cw, ty); ctx.stroke();
   const rx = ox + cw + 40, rw = W - rx - 20, rh = H * 0.3;
   const P = U.plot(ctx, rx, 34, rw, rh, [0, 1], [-1, 1], { xl: 'x', yl: 'Re ψ', title: 'Re ψ(x) at t/T_rev = ' + s.f.toFixed(4) });
   let amax = 0; for (let i = 0; i <= s.MM; i++) amax = Math.max(amax, Math.abs(s.R[i])); ctx.beginPath(); const px = Math.floor(rw); for (let i = 0; i <= px; i++) { const j = Math.min(s.MM, Math.round(i / px * s.MM)); const X = rx + i, Y = 34 + rh / 2 - s.R[j] / amax * rh / 2 * 0.95; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.strokeStyle = '#ffc846'; ctx.lineWidth = 1; ctx.stroke();
   const by = 34 + rh + 50, bh = H - by - 60, f0 = s.fits[0];
   const P2 = U.plot(ctx, rx, by, rw, bh, [f0.xs[0], f0.xs[f0.xs.length - 1]], [Math.min(...f0.ls) - 0.3, Math.max(...f0.ls) + 0.3], { xl: 'log(1/δ)', yl: 'log N(δ)', title: 'box count of the graph' });
   for (const [fit, col] of [[s.fits[0], '#ffc846'], [s.fits[1], '#8fb0ff']]) { ctx.fillStyle = col; fit.xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(P2.X(x), P2.Y(fit.ls[i]), 3, 0, 7); ctx.fill(); }); }
   ctx.beginPath(); ctx.moveTo(P2.X(f0.xs[0]), P2.Y(f0.ls[0])); ctx.lineTo(P2.X(f0.xs[7]), P2.Y(f0.ls[0] + 1.5 * (f0.xs[7] - f0.xs[0]))); ctx.strokeStyle = 'rgba(120,220,160,.7)'; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
   U.text(ctx, 'slope Re ' + s.fits[0].s.toFixed(3) + ', Im ' + s.fits[1].s.toFixed(3) + '   (3/2 generic irrational t; 1 at rational t)', rx, by + bh + 36, { color: '#ffc846', size: 12 });
   S.say('t/T_rev = ' + s.f.toFixed(4) + ': box-count dimension of Re ψ ≈ ' + s.fits[0].s.toFixed(2) + ', of Im ψ ≈ ' + s.fits[1].s.toFixed(2) + ' (3/2 for almost every t; 1 for rational t); carpet ' + d.row + '/' + d.rows + ' rows.');
  }
 }
}
});
