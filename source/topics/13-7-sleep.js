ATLAS.topic({
id: "13.7",
title: "Sleep and waking bouts",
hook: "Lo and colleagues (2002) reported that the lengths of the pauses of wakefulness during the night follow a power law, while the lengths of the sleep bouts between them follow an exponential. One state has no typical duration; the other does.",
status: "empirical",
statusNote: "The contrast (power-law wake bouts, exponential sleep bouts) is reported in humans and other mammals; the exact functional form of the wake tail, and its explanation, are still discussed, and distinguishing a power law from other heavy tails needs careful statistics.",
verdict: { answer: "partly", text: "The scale-free part is only the distribution of wake-bout durations, over roughly one to two decades of bout length (from the scoring resolution of about a minute upward), measured in group data. It is a statement about how long things last, not about a shape, and sleep bouts are not scale-free at all. The plate's simulation is a model with stated parameters, not recorded sleep." },
dim: null,
tags: ["sleep", "power law", "waiting times", "wake bouts", "heavy tails"],
kin: ["13.6", "13.8", "9.2", "3.7"],
sections: {
plain: `<p>During the night you do not simply fall asleep and stay asleep. You wake briefly, drift off, wake again. Researchers can record how long each stretch of sleep and each stretch of waking lasts (in minutes), over many nights and many people, and then ask how likely a stretch is to last more than a given time.</p>
<p>For sleep stretches the answer is the familiar one: the chance of lasting more than <i>t</i> minutes drops off exponentially, so there is a typical length and long stretches are rare in a predictable way. Wake stretches behave differently. In the analysis of Lo and colleagues (2002), the chance of a wake stretch lasting longer than <i>t</i> falls as a power of <i>t</i>. A power law has no typical size: most pauses are short, but there are long ones too, more than an exponential would allow. This pattern is also seen in some other animals.</p>
<p>"Fractal" here means scale-free: there is no special wake length, and the chance of a pause lasting more than twice as long is a fixed fraction regardless of whether you start at 2 minutes or 20. It does not mean a jagged shape. The pattern also holds only over a limited range of durations, and a power law is hard to tell from other heavy-tailed shapes on a few decades of data.</p>
<p>The animation simulates many nights from a simple two-state model with exactly this property, built in by construction, and rebuilds the statistics bout by bout so you can see how a power law and an exponential look on log-log and semi-log axes, and how many nights you need before the straight line is believable. It is not recorded data.</p>`,
claim: `<p>In the data of Lo et al. (2002), the probability density of wake-bout durations <span class="m">T</span> during sleep periods decays as a power law, <span class="m">p(T) ∝ T<sup>−a</sup></span>, while sleep-bout durations are exponentially distributed with a characteristic time that changes over the night. The claim is about distributions of durations: waking has no characteristic time scale in a range of minutes to tens of minutes; sleeping does.</p>`,
math: `<h3>Power-law versus exponential survival</h3>
<p>For a duration distribution, the survival function <span class="m">S(t) = Pr(T &gt; t)</span> tells the two cases apart:</p>
<div class="eq">exponential: S(t) = e<sup>−t/τ</sup>  (straight on semi-log axes, slope −1/τ);   power law: S(t) = (t/t<sub>min</sub>)<sup>−(a−1)</sup>  (straight on log-log axes, slope −(a−1)).</div>
<p>The exponential has the <b>memoryless</b> property: the expected remaining duration does not depend on how long the bout has lasted. A power law with <span class="m">a ≤ 2</span> has infinite mean (before truncation) and its residual lifetime grows with age: the longer you have been awake, the longer you will expect to remain awake. This is the statistical sense in which waking is "scale-free".</p>
<h3>Where the exponent comes from</h3>
<p>Heavy-tailed waiting times arise from many mechanisms. A random walk that returns to zero has first-return times with exponent 3/2; a barrier-crossing process with a distribution of barrier heights <span class="m">E</span> yields <span class="m">τ = τ<sub>0</sub> e<sup>E/kT</sup></span> and a power law if <span class="m">E</span> is exponentially distributed. Lo et al. suggest that sleep stability and wake stability are governed by different thresholds. Which mechanism is actually responsible is an open question.</p>
<p class="emp"><b>Empirical status.</b> Lo, Amaral, Havlin, Ivanov, Penzel, Peter and Stanley (Europhys. Lett. 57, 2002, 625–631) analysed polysomnographic recordings and found power-law wake-bout durations and exponential sleep-bout durations. Subsequent studies in mice and other species (Lo et al., PNAS 2004) report similar contrasts with species-dependent exponents. Fitting power laws is delicate: Clauset, Shalizi and Newman (SIAM Review 51, 2009) show that maximum-likelihood fits with goodness-of-fit tests are required, and that many apparent power laws are equally consistent with other heavy-tailed distributions.</p>`,
sim: `<p>Each simulated night is 8 hours long. Sleep and wake bouts alternate, starting asleep. Sleep-bout durations are exponential with a mean you can set. Wake-bout durations are drawn from a Pareto law, <span class="m">p(T) ∝ T<sup>−a</sup></span>, with minimum 1 minute (the epoch scale of scoring), truncated at 120 minutes, with the exponent <span class="m">a</span> you set. These distributions are put in by hand: the model illustrates how the statistics look, not why sleep works this way.</p>
<p>Time runs at two hours of night per second; every completed bout is added to the pool. The two lower panels show survival functions of the pooled bouts: wake bouts on log-log axes with a fitted line from 1.5 to 30 minutes (slope should be −(a−1)), sleep bouts on semi-log axes with a fitted line (slope −1/τ). The fits are ordinary least-squares on the survival curve, which is a crude estimator (maximum likelihood is better); with few nights they fluctuate, which is the point. Parameters are illustrative, not fitted to data.</p>`,
caveats: `<p>The distributions are for pooled bouts across many nights and people; individual nights have only dozens of bouts. Scoring is in 30-second epochs, so very short bouts are unobserved. Using a survival plot and least squares is a visual diagnostic only. Whether the wake tail is truly a power law or, for example, a stretched exponential or log-normal over this range is not settled by one study. Sleep-wake dynamics also depend on age, disorders and measurement method. Nothing here is clinical: bout-duration statistics are not used to diagnose a sleep disorder.</p>`,
uses: `<p>No established practical use. In research, bout-duration statistics are used to characterise sleep fragmentation and to compare species, ages and conditions, and as a target for models of sleep-wake regulation. Clinical sleep studies score sleep stages and arousals from polysomnography; they do not use power-law exponents as a diagnostic criterion.</p>`,
frontier: `<p>Open questions include the neural mechanism behind the asymmetry (for example, interactions between sleep-promoting and wake-promoting neuronal populations), how the exponents change with age and in disease, and whether other behavioural states (rest-activity in animals, wearable-measured activity) share the same asymmetry. Better estimation methods are used in more recent analyses.</p>`,
build: `<p>Take a public sleep dataset or a wearable activity log (several weeks), extract rest and activity bout durations, and fit power-law, exponential, log-normal and stretched exponential models by maximum likelihood with a goodness-of-fit test, as in Clauset et al. You will find out how often the data can truly distinguish them.</p>`
},
sources: [
 { t: "C.-C. Lo, L. A. N. Amaral, S. Havlin, P. Ch. Ivanov, T. Penzel, J.-H. Peter, H. E. Stanley, Dynamics of sleep-wake transitions during sleep, Europhys. Lett. 57 (2002) 625–631.", u: "https://doi.org/10.1209/epl/i2002-00508-7" },
 { t: "C.-C. Lo et al., Common scale-invariant patterns of sleep-wake transitions across mammalian species, Proc. Natl. Acad. Sci. USA 101 (2004) 17545–17548.", u: "https://doi.org/10.1073/pnas.0408242101" },
 { t: "A. Clauset, C. R. Shalizi, M. E. J. Newman, Power-law distributions in empirical data, SIAM Review 51 (2009) 661–703.", u: "https://doi.org/10.1137/070710111" }
],
controls: [
 { k: "a", label: "Wake exponent a  (p ∝ T⁻ᵃ)", min: 1.5, max: 3.5, step: 0.25, v: 2.25 },
 { k: "tau", label: "Mean sleep bout (min)", min: 10, max: 60, step: 5, v: 30 }
],
sim: {
 init(S) {
  const d = S.data; d.wake = []; d.sleep = []; d.night = 0; d.bouts = []; d.tn = 0; d.state = 0; d.bend = 0; d.nextEnd = 0; d.start = 0;
  d.draw = () => d.state === 0 ? -Math.log(1 - S.rand()) * S.p.tau : Math.min(120, Math.pow(1 - S.rand(), -1 / (S.p.a - 1)));
  for (let nn = 0; nn < 40; nn++) { let t = 0, st = 0; while (t < 480) { const dur = d.draw(); (st ? d.wake : d.sleep).push(dur); t += dur; st ^= 1; d.state = st; } }
  d.state = 0; d.nextEnd = d.draw(); d.start = 0; d.night = 40;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, a = S.p.a, tau = S.p.tau;
  const adv = 2 * 60 * S.dt; // minutes per frame at 2 h/s
  d.tn += adv;
  while (d.tn >= d.nextEnd && d.tn < 480) {
   const dur = d.nextEnd - d.start; d.bouts.push([d.start, d.nextEnd, d.state]);
   if (d.state === 0) d.sleep.push(dur); else d.wake.push(dur);
   d.state ^= 1; d.start = d.nextEnd; d.nextEnd = d.start + d.draw();
  }
  if (d.tn >= 480) { d.night++; d.tn = 0; d.bouts = []; d.state = 0; d.start = 0; d.nextEnd = d.draw(); }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gx = 24, gw = W - 48, gy = 44, gh = 56;
  ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.fillRect(gx, gy, gw, gh);
  const seg = (s, e, st) => { ctx.fillStyle = st ? '#ff9f6b' : '#4f86d6'; ctx.fillRect(gx + s / 480 * gw, st ? gy : gy + gh * 0.45, Math.max(1, (e - s) / 480 * gw), st ? gh * 0.45 : gh * 0.55); };
  d.bouts.forEach(b => seg(b[0], b[1], b[2])); seg(d.start, d.tn, d.state);
  U.text(ctx, 'Night ' + (d.night + 1) + ' (8 h, simulated): blue = asleep, orange = awake', gx, gy - 10);
  U.text(ctx, '0 h', gx, gy + gh + 14, { size: 11, color: 'rgba(255,255,255,.5)' }); U.text(ctx, '8 h', gx + gw, gy + gh + 14, { size: 11, color: 'rgba(255,255,255,.5)', align: 'right' });
  const surv = (arr, tt) => { let lo = 0, hi = arr.length; while (lo < hi) { const m = (lo + hi) >> 1; if (arr[m] > tt) hi = m; else lo = m + 1; } return (arr.length - lo) / arr.length; };
  if (S.n % 5 === 0 || !d.ws) { d.ws = Float64Array.from(d.wake).sort(); d.ss = Float64Array.from(d.sleep).sort(); }
  const py = gy + gh + 50, ph = H - py - 40, pw = (W - 120) / 2;
  // wake
  const P1 = U.plot(ctx, 56, py, pw, ph, [0, Math.log10(130)], [-3, 0], { xl: 'wake bout length (min, log scale)', yl: 'fraction longer (log)', title: 'Wake bouts: log-log' });
  const xs = [], ys = [];
  if (d.ws.length > 20) {
   ctx.fillStyle = '#ff9f6b'; for (let q = 0; q <= 40; q++) { const t = Math.pow(10, q / 40 * Math.log10(130)); if (t < 1) continue; const s = surv(d.ws, t); if (s <= 0) continue; ctx.beginPath(); ctx.arc(P1.X(Math.log10(t)), P1.Y(Math.max(-3, Math.log10(s))), 2.5, 0, 7); ctx.fill(); if (t >= 1.5 && t <= 30 && s > 5 / d.ws.length) { xs.push(Math.log10(t)); ys.push(Math.log10(s)); } }
  }
  let sl = null; if (xs.length > 4) { sl = U.slope(xs, ys); const mx = xs.reduce((s, v) => s + v) / xs.length, my = ys.reduce((s, v) => s + v) / ys.length; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(P1.X(0), P1.Y(my + sl * (0 - mx))); ctx.lineTo(P1.X(Math.log10(130)), P1.Y(my + sl * (Math.log10(130) - mx))); ctx.stroke(); ctx.setLineDash([]); }
  // sleep
  const P2 = U.plot(ctx, 56 + pw + 56, py, pw, ph, [0, 150], [-3, 0], { xl: 'sleep bout length (min, linear)', yl: 'fraction longer (log)', title: 'Sleep bouts: semi-log' });
  const xs2 = [], ys2 = [];
  if (d.ss.length > 20) {
   ctx.fillStyle = '#4f86d6'; for (let q = 0; q <= 60; q++) { const t = q / 60 * 150; const s = surv(d.ss, t); if (s <= 0) continue; ctx.beginPath(); ctx.arc(P2.X(t), P2.Y(Math.max(-3, Math.log10(s))), 2.5, 0, 7); ctx.fill(); if (s > 5 / d.ss.length && t > 2 && t < 4 * tau) { xs2.push(t); ys2.push(Math.log(s)); } }
  }
  let sl2 = null; if (xs2.length > 4) { sl2 = U.slope(xs2, ys2); const mx = xs2.reduce((s, v) => s + v) / xs2.length, my = ys2.reduce((s, v) => s + v) / ys2.length; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(P2.X(0), P2.Y((my + sl2 * (0 - mx)) / Math.LN10)); ctx.lineTo(P2.X(150), P2.Y((my + sl2 * (150 - mx)) / Math.LN10)); ctx.stroke(); ctx.setLineDash([]); }
  U.text(ctx, 'wake bouts counted: ' + d.wake.length + '   sleep bouts: ' + d.sleep.length, 56, H - 8, { color: 'rgba(255,255,255,.7)' });
  S.say('Model with illustrative parameters. Wake survival slope ' + (sl === null ? '...' : sl.toFixed(2)) + ' (built in: ' + (-(a - 1)).toFixed(2) + '); sleep decay time ' + (sl2 === null ? '...' : (-1 / sl2).toFixed(0)) + ' min (built in: ' + tau + ' min). Lo et al. 2002 report power-law wake and exponential sleep bouts in human data; this is not recorded sleep.');
 }
}
});
