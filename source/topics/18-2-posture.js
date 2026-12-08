ATLAS.topic({
id: "18.2",
title: "Posture: the sway of standing",
hook: "The centre of pressure under a standing person wanders like a fractional random walk, with one behaviour on short times and another on long ones.",
verdict: { answer: "partly", text: "Collins and De Luca (1993) analysed stabilograms of 25 young adults as fractional Brownian motion with persistent correlations over short times (open-loop control) and antipersistent ones over long times (closed-loop control). Later work showed that the long-time regime can arise simply because the sway is bounded, that other methods (DFA, R/S) give a single antipersistent, 1/f-like regime for position, and that the crossover is better read as bounding of velocity (Delignières et al. 2003, 2011). The statistics are real; the fractal interpretation is contested." },
status: "contested",
statusNote: "Persistent-then-antipersistent scaling of sway is a robust measurement; whether it reflects fractal control or simply a bounded process with a restoring force is disputed.",
dim: null,
tags: ["posture", "centre of pressure", "stabilogram", "fractional Brownian motion", "bounded process"],
kin: ["18.1", "18.3", "13.6"],
sections: {
plain: `<p>Stand still and your body still sways a little, and a force plate under your feet records the wandering of the point where the ground pushes up on you, the centre of pressure. Plotted over time it looks like a random walk, but a strange one: over about a second it drifts steadily in one direction (it is persistent), but over ten seconds it keeps coming back (it is antipersistent), because you do not fall over.</p>
<p>In 1993 Collins and De Luca read this as two control systems: an open-loop one at short times and a closed-loop one at long times, and described the sway as fractional Brownian motion. A decade later Delignières and colleagues argued that the long-time bend is what any bounded walk does, because the sway cannot grow without limit; in 2011 they proposed that what is bounded is the velocity of the centre of pressure, which suggests intermittent velocity-based control.</p>
<p>The animation does not model the nervous system. It uses the simplest bounded process, a noisy particle with inertia pulled back by a weak spring, and runs the same analysis as the papers on it. You see the persistent-then-antipersistent bend appear with no fractal rule built in, and you can move it by changing the spring. That is the point of the controversy: the bend alone does not prove a fractal control mechanism.</p>`,
claim: `<p>Claim (Collins and De Luca 1993): centre-of-pressure trajectories during quiet standing can be modelled as fractional Brownian motion, and stabilogram diffusion plots show at least two regimes, a short-term mechanism (open-loop control) and a long-term mechanism (closed-loop control). Twenty-five healthy young subjects were studied.</p>
<p>Challenge (Delignières, Deschamps, Legros and Caillou 2003): the approach is not suited to bounded series and leads to underestimation of long-term diffusion; the open- and closed-loop model is a consequence of this. With rescaled range or detrended fluctuation analysis, centre-of-pressure trajectories behave as continuous antipersistent fractional Brownian motion, like 1/f noise. Delignières, Torre and Bernard (2011) analysed 26 participants (25.6 s records at 40 Hz): the stabilogram diffusion analysis shows persistent short-term and antipersistent long-term regimes, but DFA finds a crossover in velocity series and not in position, indicating bounded velocity and intermittent velocity-based control.</p>`,
math: `<h3>Stabilogram diffusion analysis</h3>
<p>For position <span class="m">x(t)</span>, compute the mean squared displacement over a lag <span class="m">Δt</span>: <span class="m">⟨Δx²⟩ ∝ Δt<sup>2H</sup></span>. A log-log slope above 1 (H &gt; ½) means persistent, below 1 antipersistent. A pure fractional Brownian motion has one slope for all lags. A bounded process cannot keep diffusing, so at long lags the mean squared displacement saturates and the slope falls toward 0.</p>
<h3>The toy</h3>
<p>Each axis follows <span class="m">v<sub>t</sub> = a v<sub>t−1</sub> − k x<sub>t−1</sub> + b ε<sub>t</sub></span> and <span class="m">x<sub>t</sub> = x<sub>t−1</sub> + v<sub>t</sub></span>, with white noise <span class="m">ε</span>. Here <span class="m">a</span> is the memory of velocity and <span class="m">k</span> the spring strength. At short lags the particle moves ballistically (slope near 2); at long lags the spring bounds it (slope below 1). This is my own minimal example of a bounded process; it is not the model of Delignières et al. 2011 (a bounded correlated random walk for velocity).</p>`,
sim: `<p>Left: the wandering centre of pressure (anteroposterior and mediolateral axes simulated independently), with its recent path. Right: the stabilogram diffusion plot, mean squared displacement against lag on log-log axes, computed from the record so far; a dashed line marks slope 1. The orange lines are fits over the shortest and the longest lags. <b>Spring strength</b> k sets how strongly the particle is pulled back; a stiffer spring brings the bend to shorter times. <b>Velocity memory</b> a sets how long a push persists.</p>
<p>The sampling rate is set to 40 Hz to match the type of platform used in the 2011 study; all values are simulated.</p>`,
caveats: `<p>The toy shows that persistent-then-antipersistent statistics can arise without any fractal mechanism; it does not show that real sway works this way. Published exponents and crossover times differ with method, axis and conditions; I did not verify specific exponent values or a crossover time, so none are printed as published numbers. Quiet standing records are short (about 25 s in the 2011 study), which limits the accuracy of any exponent. Balance is maintained by control of the centre of mass; the centre of pressure is only an outcome.</p>`,
frontier: `<p>The live question is whether sway is better described by intermittent control with thresholds, by stochastic feedback with noise and delay, or by fractal models, and which variables (velocity bounds, maximal velocity) best describe postural disorders.</p>`,
build: `<p>Record the centre of pressure on a balance board or a phone-based force sensor for a few minutes of quiet standing. Compute the mean squared displacement versus lag on log-log axes and look for a bend. Then compute it for the differenced (velocity) series and compare.</p>`,
uses: `<p>No established practical use of the fractal exponent of postural sway was found. Delignières, Torre and Bernard (2011) suggest new variables of interest, such as the maximal absolute velocity of the centre of pressure, which they propose could describe and predict postural disorders; this is a proposal, not an established clinical test. The analysis is used in research on balance control.</p>`
},
sources: [
 { t: "J. J. Collins, C. J. De Luca, Open-loop and closed-loop control of posture: a random-walk analysis of center-of-pressure trajectories, Experimental Brain Research 95 (1993) 308–318.", u: "https://doi.org/10.1007/BF00229788" },
 { t: "D. Delignières, T. Deschamps, A. Legros, N. Caillou, A methodological note on nonlinear time series analysis: is the open- and closed-loop model of Collins and De Luca (1993) a statistical artifact?, Journal of Motor Behavior 35 (2003) 86–96.", u: "https://doi.org/10.1080/00222890309602124" },
 { t: "D. Delignières, K. Torre, P.-L. Bernard, Transition from persistent to anti-persistent correlations in postural sway indicates velocity-based control, PLoS Computational Biology 7 (2011) e1001089.", u: "https://doi.org/10.1371/journal.pcbi.1001089" }
],
controls: [
 { k: "k", label: "Spring strength k", min: 0.0005, max: 0.004, step: 0.0005, v: 0.001 },
 { k: "a", label: "Velocity memory a", min: 0.8, max: 0.95, step: 0.05, v: 0.9 }
],
sim: {
 init(S) { const d = S.data; d.n = 0; d.X = new Float64Array(8000); d.Y = new Float64Array(8000); d.vx = 0; d.vy = 0; d.x = 0; d.y = 0; d.fit = null; },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, rnd = S.rand, a = S.p.a, k = S.p.k, MAX = 8000;
  for (let s = 0; s < 18 && d.n < MAX; s++) { d.vx = a * d.vx - k * d.x + U.gauss(rnd); d.vy = a * d.vy - k * d.y + U.gauss(rnd); d.x += d.vx; d.y += d.vy; d.X[d.n] = d.x; d.Y[d.n] = d.y; d.n++; }
  const n = d.n, lags = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512];
  if (n > 1200 && S.n % 4 === 0) {
   const ys = lags.map((l) => { let s = 0, c = 0; for (let i = 0; i + l < n; i += 1) { const dx = d.X[i + l] - d.X[i], dy = d.Y[i + l] - d.Y[i]; s += dx * dx + dy * dy; c += 2; } return Math.log10(s / c); });
   const xs = lags.map((l) => Math.log10(l / 40));
   const sl = (i0, i1) => { const xa = xs.slice(i0, i1 + 1), ya = ys.slice(i0, i1 + 1); return U.slope(xa, ya); };
   d.fit = { xs, ys, sh: sl(0, 3), lo: sl(7, 9) };
   let cross = null; for (let i = 1; i < lags.length; i++) { const loc = (ys[i] - ys[i - 1]) / (xs[i] - xs[i - 1]); if (loc < 1) { cross = lags[i] / 40; break; } } d.fit.cross = cross;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const vw = Math.min(W * 0.4, H - 80), x0 = 14, y0 = 40;
  ctx.fillStyle = '#161b26'; ctx.fillRect(x0, y0, vw, vw); ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.strokeRect(x0 + .5, y0 + .5, vw, vw);
  let amp = 1; const m0 = Math.max(0, n - 600); for (let i = m0; i < n; i++) amp = Math.max(amp, Math.abs(d.X[i]), Math.abs(d.Y[i])); let R = d.R || 20; R = Math.max(R * 0.995, amp * 1.15); d.R = R;
  ctx.lineWidth = 1.5; for (let i = m0 + 1; i < n; i++) { const al = (i - m0) / (n - m0); ctx.strokeStyle = 'rgba(143,211,255,' + (0.1 + 0.8 * al).toFixed(2) + ')'; ctx.beginPath(); ctx.moveTo(x0 + vw / 2 + d.X[i - 1] / R * vw / 2, y0 + vw / 2 + d.Y[i - 1] / R * vw / 2); ctx.lineTo(x0 + vw / 2 + d.X[i] / R * vw / 2, y0 + vw / 2 + d.Y[i] / R * vw / 2); ctx.stroke(); }
  if (n) { ctx.fillStyle = '#f2994a'; ctx.beginPath(); ctx.arc(x0 + vw / 2 + d.X[n - 1] / R * vw / 2, y0 + vw / 2 + d.Y[n - 1] / R * vw / 2, 4, 0, 7); ctx.fill(); }
  U.text(ctx, 'centre of pressure, last 15 s (simulated, ' + (n / 40).toFixed(0) + ' s recorded)', x0, 28, { color: '#fff' });
  const px = x0 + vw + 64, pw = W - px - 16, py = 60, ph = H * 0.55, yl0 = d.fit ? Math.min(...d.fit.ys) - 0.4 : -1, yh0 = d.fit ? Math.max(...d.fit.ys) + 0.4 : 4;
  const P = U.plot(ctx, px, py, pw, ph, [-1.6, 1.2], [yl0, yh0], { xl: 'log10 lag (s)', yl: 'log10 mean squared displacement', title: 'stabilogram diffusion plot' });
  if (d.fit) { const f = d.fit; ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip(); ctx.fillStyle = '#8fd3ff'; f.xs.forEach((x, i) => ctx.fillRect(P.X(x) - 3, P.Y(f.ys[i]) - 3, 6, 6));
   ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(P.X(-1.6), P.Y(f.ys[0] - 0.6 * 1)); ctx.lineTo(P.X(1.2), P.Y(f.ys[0] - 0.6 * 1 + 2.8)); ctx.stroke(); ctx.setLineDash([]);
   const line = (i0, i1, s, col) => { const mx = (f.xs[i0] + f.xs[i1]) / 2, my = (f.ys[i0] + f.ys[i1]) / 2; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P.X(f.xs[i0] - 0.3), P.Y(my + s * (f.xs[i0] - 0.3 - mx))); ctx.lineTo(P.X(f.xs[i1] + 0.3), P.Y(my + s * (f.xs[i1] + 0.3 - mx))); ctx.stroke(); };
   line(0, 3, f.sh, '#f2994a'); line(7, 9, f.lo, '#7bd88f'); ctx.restore();
   U.text(ctx, 'short lags: slope ' + f.sh.toFixed(2) + ' (above 1: persistent)   long lags: slope ' + f.lo.toFixed(2) + ' (below 1: antipersistent)', px, py + ph + 44, { color: '#fff', size: 13 });
   U.text(ctx, 'slope falls below 1 at a lag of about ' + (f.cross ? f.cross.toFixed(1) + ' s' : 'more than 13 s') + '; dashed line = slope 1', px, py + ph + 64, { color: '#aab', size: 12 });
   U.text(ctx, 'Published: persistent short, antipersistent long (Collins and De Luca 1993; Delignières 2011)', px, py + ph + 84, { color: '#f2994a', size: 12 });
   if (S.n % 30 === 0) S.say('Bounded toy (velocity memory ' + a + ', spring ' + k + '): short-lag slope ' + f.sh.toFixed(2) + ', long-lag slope ' + f.lo.toFixed(2) + '. Published qualitatively: persistent (slope above 1) over the short term and antipersistent (below 1) over the long term (Collins and De Luca 1993; Delignières et al. 2011); Delignières et al. 2003 argue the long-term regime is a consequence of bounding. No published numerical exponent is compared.'); }
  if (n >= MAX && S.t > 0) { d.hold = (d.hold || 0) + S.dt; if (d.hold > 2) return false; }
 }
}
});
