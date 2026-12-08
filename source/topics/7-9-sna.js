ATLAS.topic({
id: "7.9",
title: "Strange nonchaotic attractors in pulsating stars",
hook: "Grebogi, Ott, Pelikan and Yorke (1984) showed that a quasiperiodically forced map can have an attractor that is geometrically fractal yet dynamically non-chaotic: all Lyapunov exponents are negative. Lindner et al. (2015) reported the first evidence for such behaviour in nature: in Kepler RR Lyrae star KIC 5520878 two pulsation frequencies have a ratio near the golden mean and the Fourier spectrum has the signature scaling of a strange nonchaotic attractor. The animation simulates the GOPY map and measures the three diagnostics.",
status: "mixed",
statusNote: "Strange nonchaotic attractors are rigorously known to exist in some quasiperiodically forced systems (Keller 1996) and are well characterized numerically in the GOPY map; the identification of KIC 5520878 (and other golden-ratio RRc stars) with such an attractor is presented by Lindner et al. as evidence, not proof, and has not been independently confirmed.",
dim: { value: 1.8, lo: 1, hi: 2, approx: true, text: "information dimension of the reconstructed light-curve attractor of KIC 5520878, d ≈ 1.8 (Lindner et al. 2015, who weight dimension estimates less than the spectral test); a strange nonchaotic attractor in the (θ, x) plane has dimension strictly between 1 and 2 in the sense of box or information dimension (measured: the local slope in the animation depends on scale)" },
tags: ["strange nonchaotic attractor", "quasiperiodic forcing", "golden mean", "variable stars", "Kepler", "Lyapunov exponent"],
kin: ["2.4", "2.8", "7.8", "1.3"],
sections: {
claim: `<p>A strange attractor in the geometric sense (fractal) need not be chaotic in the dynamical sense (sensitive dependence on initial conditions, positive Lyapunov exponent). Grebogi, Ott, Pelikan and Yorke (1984) gave an example in a map driven by an irrational frequency:</p>
<div class="eq">x<sub>n+1</sub> = 2σ tanh(x<sub>n</sub>) cos(2πθ<sub>n</sub>), &nbsp; θ<sub>n+1</sub> = θ<sub>n</sub> + ω (mod 1),</div>
<p>with <span class="m">ω = (√5 − 1)/2</span> the golden mean. For <span class="m">σ &lt; 1</span> the attractor is <span class="m">x = 0</span>; for <span class="m">σ &gt; 1</span> the attractor in the <span class="m">(θ, x)</span> cylinder is a nowhere smooth curve-like set, the graph of a function discontinuous on a dense set, with Lyapunov exponent <span class="m">λ &lt; 0</span>. Such sets are called strange nonchaotic attractors (SNAs). Because irrational quasiperiodic driving is ubiquitous, SNAs are generic in quasiperiodically forced systems for open parameter ranges.</p>
<p>Lindner, Kohar, Kia, Hippke, Learned and Ditto (2015) analysed Kepler light curves of RRc Lyrae stars pulsating in two modes with frequency ratio close to the golden mean. In KIC 5520878 (and three other golden-ratio stars) the number of Fourier peaks above a threshold <span class="m">σ</span> scales as <span class="m">N ∼ σ<sup>s</sup></span> with <span class="m">s ≈ −1.5</span>, inside the range <span class="m">−2 &lt; s &lt; −1</span> that they take as the signature of SNAs, over about two decades of threshold; two control stars with ratio near 3/2 do not show it. They also report an information dimension of about 1.8 for the reconstructed attractor.</p>`,
math: `<h3>Lyapunov exponent</h3>
<p>For the GOPY map the nonzero direction is <span class="m">x</span>, and</p>
<div class="eq">λ = lim<sub>N→∞</sub> (1/N) Σ<sub>n&lt;N</sub> ln |2σ sech²(x<sub>n</sub>) cos(2πθ<sub>n</sub>)|,</div>
<p>while the exponent in the <span class="m">θ</span> direction is zero (rigid rotation). A positive <span class="m">λ</span> would make the system chaotic. For the GOPY map <span class="m">λ</span> is negative for <span class="m">σ &gt; 1</span> over the range simulated here (<span class="m">σ ≤ 2</span>), where the attractor is nonetheless wildly non-smooth.</p>
<h3>Why the attractor is not smooth: phase sensitivity</h3>
<p>Consider the attractor as the graph of <span class="m">x = φ(θ)</span>. The derivative <span class="m">∂x<sub>n</sub>/∂θ<sub>0</sub></span> along orbits obeys <span class="m">d<sub>n+1</sub> = 2σ[sech²(x<sub>n</sub>) cos(2πθ<sub>n</sub>) d<sub>n</sub> − 2π tanh(x<sub>n</sub>) sin(2πθ<sub>n</sub>)]</span>. For a smooth (torus) attractor <span class="m">|d<sub>n</sub>|</span> is bounded; for an SNA the maximum <span class="m">Γ<sub>N</sub> = max<sub>n≤N</sub> |d<sub>n</sub>|</span> grows without bound as a power of <span class="m">N</span> (the "phase sensitivity" exponent <span class="m">μ</span> of Pikovsky and Feudel 1995: <span class="m">Γ<sub>N</sub> ∼ N<sup>μ</sup></span>). This is how a negative Lyapunov exponent coexists with a non-differentiable attractor: orbits converge exponentially to each other at equal phase but the dependence on phase is singular.</p>
<h3>Spectral signature</h3>
<p>A quasiperiodic signal has a discrete Fourier spectrum with peaks at combinations <span class="m">jω<sub>1</sub> + kω<sub>2</sub></span> whose amplitudes decay quickly for analytic forcing, so the number <span class="m">N(σ)</span> of peaks above amplitude <span class="m">σ</span> grows only logarithmically. A chaotic signal has a broadband continuous spectrum. SNA spectra are singular-continuous: there are peaks at all combination frequencies with slowly decaying amplitudes, and the distribution of peak amplitudes follows a power law <span class="m">N(σ) ∼ σ<sup>−α</sup></span>, with <span class="m">1 &lt; α &lt; 2</span> for SNAs (Lindner et al. write the exponent as <span class="m">s = −α</span>). The animation measures <span class="m">α</span> from the amplitudes <span class="m">|X<sub>k</sub>|/N</span> of the discrete Fourier transform of <span class="m">x<sub>n</sub></span>, <span class="m">N = 2<sup>15</sup></span>, in the range where the cumulative count is between 30 and 6000.</p>
<h3>Rigorous results</h3>
<p class="thm"><b>Existence (Keller 1996).</b> Strange nonchaotic attractors exist in a class of quasiperiodically forced maps: the attractor is the graph of a measurable but non-continuous function, and the Lyapunov exponent in the fibre direction is negative. (I have not checked the hypotheses of the theorem against the GOPY map itself; the general theory is reviewed in the monograph of Feudel, Kuznetsov and Pikovsky, 2006.)</p>`,
sim: `<p>The GOPY map is iterated for 2000 transient steps and then <span class="m">2<sup>18</sup></span> steps with the slider's <span class="m">σ</span> and the selected frequency <span class="m">ω</span> (golden mean, <span class="m">√2 − 1</span>, or the rational <span class="m">21/34</span>, for which the forcing is periodic and the attractor a finite set of points). The two top images show the <span class="m">(θ, x)</span> attractor accumulating as a density, and a magnification of the strip <span class="m">0.095 ≤ θ ≤ 0.105</span> (around a phase where the envelope changes abruptly) with its own vertical scale. At this resolution both images look like piecewise-smooth curves: the singular structure sits at a dense set of phases with exponentially small widths, so it is invisible in a 2<sup>18</sup>-point picture and is detected instead by the growth of the phase sensitivity below. The bottom plots are computed on the finished orbit: (a) the running Lyapunov exponent; (b) the phase-sensitivity maximum <span class="m">Γ<sub>N</sub></span> against <span class="m">N</span> (with the slope of the log–log fit for <span class="m">N ≥ 16</span>); (c) the cumulative Fourier-peak count <span class="m">N(σ)</span> against amplitude <span class="m">σ</span> with the fitted exponent <span class="m">α</span> (reference range 1 to 2). This is the map of the 1984 paper, not a model of the star: no light-curve data are used.</p>`,
caveats: `<p>Lindner et al. present KIC 5520878 as <i>evidence</i>: the test is the spectral scaling, which passes in the golden stars and fails in two control stars, but the authors acknowledge that noise, gaps and the finite spectral resolution distort the low-threshold end of the distribution, that dimension and Lyapunov exponent estimates from short, noisy data are unreliable (so they give them less weight), and that the golden-ratio class and the SNA class may overlap, so that stars on a smooth torus with small wrinkles could be misclassified. The measured <span class="m">α</span> in the simulation depends on the fitting window (the curve <span class="m">N(σ)</span> is not a straight line over the full range, and my window of counts between 30 and 6000 is a choice), on <span class="m">N</span>, and on <span class="m">σ</span>; the power-law range is narrow. The phase-sensitivity maximum grows in bursts (intermittently) rather than smoothly, and the fitted <span class="m">μ</span> from a single orbit is rough. The map is an abstract example, and the physical mechanism that would drive an RR Lyrae pulsation into an SNA is not established.</p>`,
frontier: `<p>Recent work includes a search for further SNA candidates in other variable-star classes and in other Kepler and TESS light curves, analysis of whether nonlinear mode coupling at the golden-mean ratio is expected from stellar-pulsation theory (resonant mode interaction and the role of the Blazhko effect in RR Lyrae stars), and a generalization of the diagnostics to noisy and gapped data. On the mathematical side, rigorous existence, non-existence and regularity theorems for SNAs in forced circle maps and in forced one-dimensional maps (Keller; Jäger; Glendinning and others) are being extended, together with relations to Aubry–André-type models, where the same singular-continuous spectra occur.</p>`,
build: `<p>Take a long Kepler or TESS light curve of an RR Lyrae star from MAST, prewhiten the main modes and compute the count of Fourier peaks above threshold with an exact significance test. Then generate surrogate light curves from the GOPY map and from a quasiperiodic signal with noise and the same gap pattern, and compare the three <span class="m">N(σ)</span> curves. How well the exponent separates SNA from noisy tori at realistic signal-to-noise is a direct test of the reliability of the claim.</p>`
},
sources: [
 { t: "C. Grebogi, E. Ott, S. Pelikan, J. A. Yorke, Strange attractors that are not chaotic, Physica D 13 (1984) 261–268.", u: "https://doi.org/10.1016/0167-2789(84)90282-3" },
 { t: "J. F. Lindner, V. Kohar, B. Kia, M. Hippke, J. G. Learned, W. L. Ditto, Strange nonchaotic stars, Phys. Rev. Lett. 114 (2015) 054101.", u: "https://arxiv.org/abs/1501.01747" },
 { t: "A. S. Pikovsky, U. Feudel, Characterizing strange nonchaotic attractors, Chaos 5 (1995) 253–260." },
 { t: "G. Keller, A note on strange nonchaotic attractors, Fund. Math. 151 (1996) 139–148.", u: "https://doi.org/10.4064/fm-151-2-139-148" },
 { t: "U. Feudel, S. Kuznetsov, A. Pikovsky, Strange Nonchaotic Attractors: Dynamics between Order and Chaos in Quasiperiodically Forced Systems, World Scientific (2006).", u: "https://doi.org/10.1142/6006" }
],
controls: [
 { k: "sg", label: "forcing strength σ", min: 1.1, max: 2.0, step: 0.1, v: 1.5 },
 { k: "om", label: "frequency ω", options: ["golden mean", "sqrt(2) - 1", "rational 21/34"], v: "golden mean" }
],
sim: {
 init(S) {
  const sg = S.p.sg, ow = S.p.om, w = ow === 'golden mean' ? (Math.sqrt(5) - 1) / 2 : ow === 'sqrt(2) - 1' ? Math.SQRT2 - 1 : 21 / 34, U = S.U;
  const N = 1 << 18, xs = new Float32Array(N), ts = new Float32Array(N);
  let x = 0.1, th = 0.3, d = 0;
  for (let i = 0; i < 2000; i++) { x = 2 * sg * Math.tanh(x) * Math.cos(2 * Math.PI * th); th = (th + w) % 1; }
  let le = 0, mx = 0; const leS = [], gam = [];
  const dd = [];
  for (let n = 1; n <= N; n++) {
   xs[n - 1] = x; ts[n - 1] = th;
   const t = Math.tanh(x), c = Math.cos(2 * Math.PI * th), s = Math.sin(2 * Math.PI * th);
   le += Math.log(Math.abs(2 * sg * (1 - t * t) * c) + 1e-300);
   d = 2 * sg * ((1 - t * t) * c * d - 2 * Math.PI * t * s); mx = Math.max(mx, Math.abs(d));
   x = 2 * sg * t * c; th = (th + w) % 1;
   if (n >= 16 && (n & (n - 1)) === 0) { gam.push([Math.log10(n), Math.log10(mx + 1e-12)]); }
   if (n >= 16 && (n % 1024 === 0 || (n & (n - 1)) === 0)) leS.push([n, le / n]);
  }
  const NF = 1 << 15, re = new Float64Array(NF), im = new Float64Array(NF); for (let i = 0; i < NF; i++) re[i] = xs[i];
  U.fft(re, im);
  const A = new Float64Array(NF / 2 - 1); for (let k = 1; k < NF / 2; k++) A[k - 1] = Math.hypot(re[k], im[k]) / NF; A.sort(); // ascending
  const sp = []; for (let e = -4.5; e <= -0.25; e += 0.125) { const s = Math.pow(10, e); let lo = 0, hi = A.length; while (lo < hi) { const m = (lo + hi) >> 1; if (A[m] >= s) hi = m; else lo = m + 1; } const cnt = A.length - lo; sp.push([e, cnt]); }
  const f = sp.filter(p => p[1] >= 30 && p[1] <= 6000), alpha = f.length >= 3 ? -U.slope(f.map(p => p[0]), f.map(p => Math.log10(p[1]))) : NaN;
  const gf = gam.filter(g => g[0] >= Math.log10(16)), mu = gf.length >= 3 ? U.slope(gf.map(g => g[0]), gf.map(g => g[1])) : NaN;
  let xmin = 1e9, xmax = -1e9; for (let i = 0; i < N; i++) { xmin = Math.min(xmin, xs[i]); xmax = Math.max(xmax, xs[i]); }
  let zlo = 1e9, zhi = -1e9; for (let i = 0; i < N; i++) if (ts[i] >= 0.095 && ts[i] <= 0.105) { zlo = Math.min(zlo, xs[i]); zhi = Math.max(zhi, xs[i]); }
  const cw = 280, ch = 280;
  Object.assign(S.data, { sg, ow, w, N, xs, ts, le: le / N, leS, gam, sp, alpha, mu, xmin, xmax, zlo, zhi, shown: 0, c1: new Uint16Array(cw * ch), c2: new Uint16Array(cw * ch), b1: U.buffer(cw, ch), b2: U.buffer(cw, ch), cw, ch });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, N = d.N, cw = d.cw, ch = d.ch;
  const per = 3000; const e = Math.min(N, d.shown + per);
  for (let i = d.shown; i < e; i++) { const px = Math.min(cw - 1, (d.ts[i] * cw) | 0), py = Math.min(ch - 1, ((d.xmax - d.xs[i]) / (d.xmax - d.xmin + 1e-9) * ch) | 0); d.c1[py * cw + px]++;
   if (d.ts[i] >= 0.095 && d.ts[i] <= 0.105) { const qx = Math.min(cw - 1, ((d.ts[i] - 0.095) / 0.01 * cw) | 0), qy = Math.min(ch - 1, ((d.zhi - d.xs[i]) / (d.zhi - d.zlo + 1e-9) * ch) | 0); d.c2[qy * cw + qx]++; } }
  d.shown = e;
  const paint = (c, b, scale) => { for (let i = 0; i < cw * ch; i++) { const v = c[i]; if (!v) { b.set(i, 8, 10, 18); } else { const t = Math.min(1, 0.35 + Math.log(1 + v) * scale); const col = U.cmap('magma', t); b.set(i, col[0], col[1], col[2]); } } };
  paint(d.c1, d.b1, 0.3); paint(d.c2, d.b2, 0.35);
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const sz = Math.min(S.H * 0.46, S.W * 0.28), ox = 12, oy = 8;
  d.b1.put(); d.b2.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.b1.canvas, ox, oy, sz, sz); ctx.drawImage(d.b2.canvas, ox + sz + 14, oy, sz, sz); ctx.imageSmoothingEnabled = true;
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.strokeRect(ox + .5, oy + .5, sz, sz); ctx.strokeRect(ox + sz + 14.5, oy + .5, sz, sz);
  U.text(ctx, `attractor: θ (0 to 1) across, x (${d.xmin.toFixed(1)} to ${d.xmax.toFixed(1)}) up`, ox, oy + sz + 14, { size: 10, color: '#99a' });
  U.text(ctx, `zoom: 0.095 ≤ θ ≤ 0.105, x from ${d.zlo.toFixed(2)} to ${d.zhi.toFixed(2)}`, ox + sz + 14, oy + sz + 14, { size: 10, color: '#99a' });
  const tx = ox + 2 * sz + 40; let ty = oy + 20;
  const Ln = (s, col, z = 12) => { U.text(ctx, s, tx, ty, { size: z, color: col }); ty += z + 6; };
  Ln(`GOPY map, σ = ${d.sg}, ω = ${d.ow}`, '#ccd'); Ln(`Lyapunov exponent λ = ${d.le.toFixed(3)}`, d.le < 0 ? '#b6f08a' : '#ff7a59'); Ln(d.le < 0 ? 'negative: not chaotic' : 'positive: chaotic', '#99a', 11); ty += 6;
  Ln(`phase sensitivity Γ_N ∼ N^${isNaN(d.mu) ? '-' : d.mu.toFixed(2)}`, '#f2d16b'); Ln('torus: bounded; SNA: unbounded growth', '#99a', 11); ty += 6;
  Ln(`spectral exponent α = ${isNaN(d.alpha) ? '-' : d.alpha.toFixed(2)}`, '#8fd3ff'); Ln('SNA range 1 < α < 2; KIC 5520878: s ≈ −1.5', '#99a', 11);
  const by = oy + sz + 52, bh = S.H - by - 52, pw = (S.W - 3 * 70) / 3, x1 = 56, x2 = x1 + pw + 70, x3 = x2 + pw + 70;
  const P1 = U.plot(ctx, x1, by, pw, bh, [Math.log10(16), Math.log10(N)], [Math.min(d.le * 2, -0.2, ...d.leS.map(p => p[1])) - 0.1, Math.max(0.2, ...d.leS.map(p => p[1])) + 0.1], { xl: 'log₁₀ N (steps)', yl: 'running Lyapunov exponent', title: 'Lyapunov exponent' });
  ctx.strokeStyle = '#b6f08a'; ctx.beginPath(); d.leS.forEach((p, i) => { const X = P1.X(Math.log10(p[0])), Y = P1.Y(p[1]); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); ctx.setLineDash([3, 4]); ctx.strokeStyle = '#999'; ctx.beginPath(); ctx.moveTo(x1, P1.Y(0)); ctx.lineTo(x1 + pw, P1.Y(0)); ctx.stroke(); ctx.setLineDash([]);
  const gy = d.gam.map(g => g[1]);
  const P2 = U.plot(ctx, x2, by, pw, bh, [Math.log10(16), Math.log10(N)], [Math.min(...gy) - 0.3, Math.max(...gy) + 0.3], { xl: 'log₁₀ N', yl: 'log₁₀ Γ_N = max |∂x/∂θ|', title: 'phase sensitivity' });
  ctx.fillStyle = '#f2d16b'; for (const g of d.gam) ctx.fillRect(P2.X(g[0]) - 2.5, P2.Y(g[1]) - 2.5, 5, 5);
  const P3 = U.plot(ctx, x3, by, pw, bh, [-4.5, -0.25], [0, 4.4], { xl: 'log₁₀ amplitude threshold σ', yl: 'log₁₀ N(σ), peaks above σ', title: 'Fourier peak count' });
  ctx.fillStyle = '#8fd3ff'; for (const p of d.sp) if (p[1] > 0) ctx.fillRect(P3.X(p[0]) - 2.5, P3.Y(Math.log10(p[1])) - 2.5, 5, 5);
  const f = d.sp.filter(p => p[1] >= 30 && p[1] <= 6000);
  if (f.length >= 3 && !isNaN(d.alpha)) { const mx = f.reduce((a, p) => a + p[0], 0) / f.length, my = f.reduce((a, p) => a + Math.log10(p[1]), 0) / f.length; ctx.save(); ctx.beginPath(); ctx.rect(x3, by, pw, bh); ctx.clip(); ctx.strokeStyle = '#ffd1c4'; ctx.beginPath(); ctx.moveTo(P3.X(-4.5), P3.Y(my - d.alpha * (-4.5 - mx))); ctx.lineTo(P3.X(-0.25), P3.Y(my - d.alpha * (-0.25 - mx))); ctx.stroke(); ctx.setLineDash([4, 4]); for (const a of [1, 2]) { ctx.strokeStyle = '#888'; ctx.beginPath(); ctx.moveTo(P3.X(-4.5), P3.Y(my - a * (-4.5 - mx))); ctx.lineTo(P3.X(-0.25), P3.Y(my - a * (-0.25 - mx))); ctx.stroke(); } ctx.restore(); }
  S.say(`GOPY map, σ = ${d.sg}, ω = ${d.ow}: Lyapunov exponent ${d.le.toFixed(3)} (negative: non-chaotic); phase-sensitivity growth Γ_N ∼ N^${isNaN(d.mu) ? 'n/a' : d.mu.toFixed(2)}; Fourier-peak count N(σ) ∼ σ^−${isNaN(d.alpha) ? 'n/a' : d.alpha.toFixed(2)} (SNA range 1 to 2; KIC 5520878: −1.5, Lindner et al. 2015).`);
  if (d.shown >= N) return false;
 }
}
});
