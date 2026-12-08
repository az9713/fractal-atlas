ATLAS.topic({
id: "19.8",
title: "Bursts of email and messages",
hook: "People answer emails in bursts: many quick replies and a few that wait for days. Barabási (2005) explained heavy-tailed waiting times with a priority-queue model, while critics showed that daily rhythms and cascades of activity can produce similar tails without any queue.",
verdict: { answer: "no", text: "Waiting times in human activity are heavy-tailed, and the choice between a power law and other heavy-tailed shapes is contested. A distribution of waiting times is a scale-free statement about durations, not a shape with a fractal dimension. The set of event times of a bursty sequence can in principle be analysed for a dimension, but I found no verified measurement; this plate therefore says no." },
status: "contested",
statusNote: "Heavy-tailed inter-event or waiting times are well documented; the priority-queue explanation (Barabási 2005; Vázquez et al. 2006) predicts exponents 1 and 3/2; Malmgren et al. (2008) fitted e-mail data with a Poisson model modulated by circadian and weekly cycles and cascades, with no queue.",
dim: null,
tags: ["bursts", "email", "waiting times", "priority queue", "heavy tails"],
kin: ["19.6", "19.1", "13.6", "3.7"],
sections: {
plain: `<p>If you look at when you reply to emails, you will notice two things. Most replies happen within minutes. A few take days. If replies were independent random events, like raindrops, the waits would follow an exponential curve and a wait of three days would almost never happen when the average is an hour. In real data the long waits are far more common than that, along a heavy tail.</p>
<p>Albert-László Barabási proposed in 2005 that this comes from how people choose what to do next. You keep a to-do list. You do the most urgent thing first, so low-priority tasks wait, and wait. His model makes this precise: a list of tasks with priorities, a rule that with probability p you take the highest priority task, otherwise a random one, and new tasks arrive as old ones are done. The waiting time of a task then follows a power law, with exponent 1 when you are strict about priority and the list is short.</p>
<p>Others disagreed on the mechanism. Malmgren, Stouffer, Motter and Amaral (2008) analysed the e-mail records of 3,188 accounts at a European university and showed that the heavy tail in the time between a user's e-mails can arise from circadian and weekly cycles combined with cascades of activity, with no priority queue at all.</p>
<p>A heavy-tailed waiting time is a statement about a distribution of durations. It is not a shape, and "fractal" does not apply to it without a further argument. That is why the verdict is no. The animation lets you vary how strict the queue is and see the tail change, and compares it with Poisson (random) timing.</p>`,
claim: `<p>Barabási (Nature 435, 207–211, 2005) proposed that bursts and heavy tails in human dynamics come from decision-based queuing, which gives waiting-time distributions with a power-law tail <span class="m">P(τ) ∼ τ<sup>−α</sup></span>. Vázquez et al. (Phys. Rev. E 73, 036127, 2006) report that a model with an unlimited queue gives exponent 3/2 and a limited queue gives exponent 1, with empirical support for both. Malmgren, Stouffer, Motter and Amaral (PNAS 105, 18153–18158, 2008) analysed the e-mail records of 3,188 accounts at a European university over 83 days, kept 394 accounts with enough data and no sign of being spam or lists, found inter-event times roughly <span class="m">τ<sup>−α</sup></span> with <span class="m">α ≈ 1</span>, and showed that a cascading non-homogeneous Poisson process, in which circadian and weekly cycles are combined with bursts of activity, fits the data (one of 394 users rejected at the 5% level, against 344 for a truncated power-law null model).</p>`,
math: `<h3>Priority queue with a fixed list</h3>
<p>The animation implements the model with a list of <span class="m">L</span> tasks, each with a random priority in <span class="m">[0,1)</span>. At each step, with probability <span class="m">p</span> the task with the highest priority is executed, otherwise a task chosen uniformly at random; the executed task is replaced by a new one with a fresh priority. The waiting time <span class="m">τ</span> of a task is the number of steps between its arrival and execution. For <span class="m">L = 2</span> and <span class="m">p → 1</span> the tail is <span class="m">P(τ) ∼ τ<sup>−1</sup></span> up to a cutoff of order <span class="m">1/(1 − p)</span>, the result reported by Barabási (2005). For small <span class="m">p</span> the model behaves like random selection and waits are geometric with mean <span class="m">L</span>, so the tail is exponential.</p>
<h3>Heavy tails and the exponent</h3>
<p>For <span class="m">α = 1</span> the distribution is not normalisable without a cutoff and has a mean which grows logarithmically with the cutoff; for <span class="m">1 &lt; α ≤ 2</span> the mean is finite but the variance infinite. Estimating <span class="m">α</span> by a straight line fit to a log-binned histogram is biased; the animation uses it for visibility only, with bins at factors of <span class="m">√2</span> and fitting over <span class="m">4 ≤ τ ≤ 300</span>.</p>
<h3>A non-queue route to heavy tails</h3>
<p>A Poisson process whose rate is modulated by a daily cycle has inter-event times that are a mixture of exponentials with widely different rates. Such mixtures are heavy-tailed. Malmgren et al. add cascades (an event raising the chance of the next) and show good fits. A power law over a few decades of inter-event time therefore cannot by itself identify a queue.</p>
<h3>No fractal dimension</h3>
<p>One could ask for the dimension of the set of event times (a Cantor-like dust for a sequence with power-law gaps). I did not find a verified measurement of this for e-mail, so the plate makes no such claim.</p>`,
sim: `<p>Two processes run side by side. In the top strip a <b>priority queue</b> with <b>Queue length L</b> tasks and strictness <b>1 − p = 10<sup>−x</sup></b> (slider x; x = 0.3 is p = 0.5 and x = 3 is p = 0.999) executes three tasks per frame; each dot is a task at its execution time, with height the logarithm of the time it waited. The second strip draws waits for the same number of events from an exponential (Poisson) law with the same mean, for contrast. In the background the same queue is run for 1500 steps per frame to accumulate the waiting-time distribution, whose log-binned density is plotted with the fitted slope over <span class="m">4 ≤ τ ≤ 300</span> against the published exponents 1 (limited queue, strict priority) and 3/2 (unlimited queue). Approximations: discrete time (one task per step) and log-bin fits.</p>`,
caveats: `<p>The model's exponent of 1 appears only in the limit of strict priority (p close to 1) and over a limited range set by the cutoff <span class="m">1/(1 − p)</span>, as the animation shows; for moderate p the tail is steeper or exponential. Real human timing includes circadian rhythms, weekends and cascades of replies, and the e-mail data of Malmgren et al. show that these alone can account for the tail. Different data sets (letters, web browsing, mobile calls) were used to argue for either picture, and I did not verify those studies. There is no fractal measurement here, only a distribution of durations.</p>`,
frontier: `<p>The debate between queueing and cyclic-cascade explanations is not settled in the sources I read, and recent work examines memory effects and correlations between successive waiting times (burstiness measures). I did not verify specific 2015–2026 papers for this plate.</p>`,
build: `<p>Export your own mail timestamps (a mailbox export contains them), compute the waiting time between receiving a message and replying, and fit a power law, a log-normal and an exponential. Then remove nights and weekends from the time axis (count only working hours) and refit: how much of the heavy tail was the daily cycle?</p>`,
uses: `<p>No established practical use of fractal analysis of human timing. The statistics of waiting times are used in designing queueing and scheduling systems and in modelling spreading processes (burstiness slows or speeds epidemics on temporal networks), but I did not verify a specific application, so none is claimed.</p>`
},
sources: [
 { t: "A.-L. Barabási, The origin of bursts and heavy tails in human dynamics, Nature 435 (2005) 207–211.", u: "https://doi.org/10.1038/nature03459" },
 { t: "A. Vázquez, J. Gama Oliveira, Z. Dezső, K.-I. Goh, I. Kondor and A.-L. Barabási, Modeling bursts and heavy tails in human dynamics, Phys. Rev. E 73 (2006) 036127.", u: "https://arxiv.org/abs/physics/0510117" },
 { t: "R. D. Malmgren, D. B. Stouffer, A. E. Motter and L. A. N. Amaral, A Poissonian explanation for heavy tails in e-mail communication, Proc. Natl. Acad. Sci. USA 105 (2008) 18153–18158.", u: "https://doi.org/10.1073/pnas.0800332105" },
 { t: "D. B. Stouffer, R. D. Malmgren and L. A. N. Amaral, Comment on Barabási, Nature 435, 207 (2005), arXiv:physics/0510216.", u: "https://arxiv.org/abs/physics/0510216" }
],
controls: [
 { k: "x", label: "Strictness x (1 − p = 10^−x)", min: 0.3, max: 3, step: 0.3, v: 2.7 },
 { k: "L", label: "Queue length L", min: 2, max: 40, step: 2, v: 2 }
],
sim: {
 init(S) {
  const d = S.data, L = S.p.L; d.p = 1 - Math.pow(10, -S.p.x);
  const mk = () => ({ pr: Array.from({ length: L }, () => S.rand()), ar: new Array(L).fill(0), t: 0 });
  d.vis = mk(); d.bg = mk(); d.step = (q) => { q.t++; let j; if (S.rand() < d.p) { j = 0; for (let i = 1; i < L; i++) if (q.pr[i] > q.pr[j]) j = i; } else j = Math.floor(S.rand() * L); const w = q.t - q.ar[j]; q.pr[j] = S.rand(); q.ar[j] = q.t; return w; };
  d.nb = 24; d.cnt = new Float64Array(d.nb); d.tot = 0; d.sum = 0; d.dots = []; d.pdots = []; d.slope = NaN;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data;
  for (let i = 0; i < 1500; i++) { const w = d.step(d.bg); d.cnt[Math.min(d.nb - 1, Math.floor(Math.log2(w) * 2))]++; d.tot++; d.sum += w; }
  for (let i = 0; i < 3; i++) { const w = d.step(d.vis), pw = Math.max(1, -Math.log(1 - S.rand()) * (d.sum / d.tot)); d.dots.push([d.vis.t, w]); d.pdots.push([d.vis.t, pw]); }
  while (d.dots.length > 400) { d.dots.shift(); d.pdots.shift(); }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const x0 = 16, tw = W * 0.55, th = H * 0.27, t1 = d.dots[0][0], t2 = d.dots[d.dots.length - 1][0] + 1;
  const mkp = (y0, title) => U.plot(ctx, x0, y0, tw, th, [t1, t2], [0, 4.5], { yl: 'log10 (wait)', title });
  const P1 = mkp(36, 'priority queue: height = how long each executed task waited (steps)'), P2 = mkp(36 + th + 34, 'Poisson timing with the same mean wait');
  ctx.fillStyle = '#f2994a'; for (const q of d.dots) { ctx.beginPath(); ctx.arc(P1.X(q[0]), P1.Y(Math.min(4.5, Math.log10(q[1]))), 2.2, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#8fd3ff'; for (const q of d.pdots) { ctx.beginPath(); ctx.arc(P2.X(q[0]), P2.Y(Math.min(4.5, Math.log10(q[1]))), 2.2, 0, 7); ctx.fill(); }
  const xs = [], ys = [], al = []; for (let j = 0; j < d.nb; j++) { if (d.cnt[j] < 1) continue; const lo = Math.pow(2, j / 2), hi = Math.pow(2, (j + 1) / 2), cen = Math.sqrt(lo * hi), dens = d.cnt[j] / d.tot / (hi - lo); al.push([Math.log10(cen), Math.log10(dens)]); if (cen >= 4 && cen <= 300 && d.cnt[j] >= 5) { xs.push(Math.log10(cen)); ys.push(Math.log10(dens)); } }
  const px = W * 0.64, pw = W * 0.33, ph = H * 0.42, Pl = U.plot(ctx, px, 40, pw, ph, [0, 3.6], [-9, 0], { xl: 'log10 (waiting time τ)', yl: 'log10 (probability density)', title: 'waiting-time distribution' });
  ctx.fillStyle = '#f2994a'; for (const a of al) { if (a[1] > -0.05 || a[0] < 0.2) continue; ctx.beginPath(); ctx.arc(Pl.X(a[0]), Pl.Y(Math.max(-9, a[1])), 3, 0, 7); ctx.fill(); }
  if (xs.length >= 3) d.slope = U.slope(xs, ys); else d.slope = NaN;
  const mean = d.sum / d.tot; ctx.strokeStyle = '#8fd3ff'; ctx.setLineDash([4, 4]); ctx.beginPath(); for (let i = 0; i <= 60; i++) { const x = i * 0.06, t = Math.pow(10, x), y = Math.log10(Math.exp(-t / mean) / mean); const yy = Pl.Y(Math.max(-9, y)); i ? ctx.lineTo(Pl.X(x), yy) : ctx.moveTo(Pl.X(x), yy); } ctx.stroke(); ctx.setLineDash([]);
  if (xs.length) { ctx.strokeStyle = '#ff8fa3'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(Pl.X(xs[0]), Pl.Y(ys[0])); ctx.lineTo(Pl.X(xs[0] + 1.5), Pl.Y(ys[0] - 1.5)); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, 'slope −1', Pl.X(xs[0] + 0.8), Pl.Y(ys[0] - 0.8) - 8, { size: 11, color: '#ff8fa3' }); }
  U.text(ctx, 'blue dashed: exponential (Poisson)', px + 8, 40 + ph - 8, { size: 11, color: '#8fd3ff' });
  const ty = 40 + ph + 34;
  U.text(ctx, 'fitted tail slope ' + (isNaN(d.slope) ? '...' : d.slope.toFixed(2)) + '   p = ' + d.p.toFixed(4) + ', L = ' + S.p.L, px, ty, { color: '#fff' });
  U.text(ctx, 'published: −1 (limited queue), −3/2 (unlimited), Barabási 2005; Vázquez 2006', px, ty + 20, { size: 11 });
  U.text(ctx, 'mean wait ' + mean.toFixed(1) + ' steps; a distribution of durations, not a shape', px, ty + 38, { size: 12 });
  S.say('Priority queue with L = ' + S.p.L + ', p = ' + d.p.toFixed(4) + ': fitted tail slope ' + (isNaN(d.slope) ? '...' : d.slope.toFixed(2)) + ' over waits 4 to 300. Published: exponent 1 for a limited queue and 3/2 for an unlimited one (Barabási 2005; Vázquez et al. 2006); Malmgren et al. (2008) explain e-mail tails without a queue. A heavy-tailed distribution of durations is not a fractal shape.');
 }
}
});
