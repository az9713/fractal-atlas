ATLAS.topic({
id: "12.9",
title: "The dripping tap",
hook: "A slowly dripping tap can drip regularly, in a repeating pair, or irregularly. A growing mass on a spring reproduces this kind of switching, but the model here is a cartoon, not a calibrated tap.",
verdict: { answer: "model", text: "Real dripping faucets show regular and irregular drip timing as the flow rate changes (Shaw's experiments, Martien et al. 1985). A mass-on-a-spring model with growing mass produces similar behaviour. The model on this page is a qualitative sketch with made-up units; it is not fitted to any real tap, and it has no fractal dimension I could verify." },
status: "mixed",
statusNote: "The experiment and the mass-spring idea are published; the parameter values here were chosen by me to show irregular intervals and are not calibrated to any real faucet, so the numbers on this page describe the model only.",
dim: null,
tags: ["chaos", "dripping faucet", "return map", "strange attractor", "mass-spring model"],
kin: ["12.8", "12.10", "8.1"],
sections: {
plain: `<p>Turn a tap on until it drips slowly. At first the drops fall at an even pace, like a clock. Open the tap a little more and the rhythm can change: long gap, short gap, long gap, short gap. Open it a bit further and the gaps may stop repeating at all, even though the water supply is perfectly steady. Nothing random is feeding the tap. The irregularity comes from the physics of the drop itself.</p>
<p>This was studied by a group of physicists around Robert Shaw in the early 1980s. They recorded the times between drops and plotted each gap against the next one. A regular tap puts all the dots at one point. A tap that alternates gives two points. An irregular tap gives dots spread along a curve, a signature of chaos: the system is fully determined, yet cannot be predicted far ahead.</p>
<p>Shaw suggested a simple picture. Think of the hanging drop as a mass on a spring that is slowly getting heavier as water flows in. The spring stretches. When it stretches too far, the drop breaks off, and the remaining water bounces on its spring until the next drop is ready. Because the bounce left over from one drop affects the timing of the next, the system has memory, and memory is what allows period-doubling and chaos.</p>
<p>Chaos is not the same as a fractal in the everyday sense, but the dots on the return map trace out a set with fine structure, which in the mathematical theory of chaos is a fractal.</p>
<p>The animation shows a faucet with such a model drop: a mass on a spring, growing steadily, shedding a large part of itself whenever it stretches too far. The plot to the right shows each time gap against the next. Change the flow rate and watch the pattern move between a single point, a few points and a spread-out cloud. The units and numbers are invented for the sketch.</p>`,
claim: `<p>Claims: (1) real dripping faucets show regular, period-two and irregular drop timing as the flow rate varies (Martien et al. 1985); (2) a mass-on-spring with a growing mass is a published model that reproduces such behaviour qualitatively (Shaw 1984; Dreyer and Hickey 1991); (3) the model here, with my chosen parameters, shows regular, alternating and irregular drip intervals as the flow rate changes. Claim (3) is about the model only.</p>`,
math: `<h3>The model used here</h3>
<p>A hanging mass <span class="m">m(t)</span> at stretch <span class="m">x</span>, velocity <span class="m">v</span>, obeys <span class="m">d(mv)/dt = m g − k x − b v</span>. The mass grows at a constant rate <span class="m">μ</span> (the flow rate): <span class="m">dm/dt = μ</span>. Because the new water arrives at rest, this reads <span class="m">m dv/dt = m g − k x − b v − μ v</span>. When the stretch reaches <span class="m">x<sub>c</sub></span> a drop of mass <span class="m">Δm</span> falls away: <span class="m">m → m − Δm</span>, while <span class="m">x</span> and <span class="m">v</span> carry on. The time between consecutive drops is <span class="m">T<sub>n</sub></span>.</p>
<p>In units with <span class="m">k = g = 1</span> I used <span class="m">b = 0.162</span>, <span class="m">x<sub>c</sub> = 3.55</span>, <span class="m">Δm = 1.87</span>, a starting mass 0.54, and varied <span class="m">μ</span>. I found these values by a numerical search for irregular intervals; they correspond to no real faucet.</p>
<h3>Return map</h3>
<p>The return map is the set of points <span class="m">(T<sub>n</sub>, T<sub>n+1</sub>)</span>. A fixed point is regular dripping; two points, a period-two rhythm; a smooth curve of points with many different values suggests low-dimensional chaos. For the real experiment, Martien and co-workers reconstructed the attractor from drop times; I have not verified numerical dimensions from that work, so none are quoted.</p>
<h3>What the model does not do</h3>
<p>A real drop is a fluid, not a point mass: surface tension, neck formation and the satellite droplets after breakup are not in a spring model. Dreyer and Hickey (1991) discuss how well a mass-spring picture captures the real system.</p>`,
sim: `<p>The drawing shows the faucet and the hanging drop: the mass is shown as the size of the blob, the stretch as its distance below the nozzle. When the stretch reaches the limit, a drop falls and the blob shrinks. The graph shows the time between a drop and the next one (vertical) against the time before it (horizontal), in model time units. One dot is added per drop. Under it, a strip chart shows the last 60 intervals. <b>Flow rate</b> is the mass added per unit time, from 0.08 to 0.26 in the model's units. Changing it clears the graph. I measure in the model how many distinct interval values there are (to the nearest model time unit, among the last 100 drops).</p>`,
caveats: `<p>This is a model with invented units, tuned for illustration, not a simulation of a real faucet. The pattern of regular, alternating and irregular behaviour changes with the other parameters, and I have not mapped the route into chaos in detail (period-doubling cascade or otherwise). The flow rates above about 0.27 in this model give no drops at all, which is an artefact of the model and not of taps. Real experiments need long runs and careful instruments to separate chaos from noise. A fractal dimension of the real attractor is not claimed.</p>`,
frontier: `<p>Research has combined mass-spring ideas with fluid dynamics simulations of the drop and neck, and with time-series analysis to tell low-dimensional chaos from noise. The dripping faucet remains a standard teaching example of nonlinear time-series methods.</p>`,
build: `<p>Fix everything except <span class="m">μ</span> and plot the interval values (after discarding the first 100 drops) against <span class="m">μ</span> to get a bifurcation diagram. Compare with a microphone recording of a real tap: record drips with your phone, find the drop times, and make the return map.</p>`,
uses: `<p>No established practical use. The dripping faucet is a classic demonstration of low-dimensional chaos and of how to reconstruct dynamics from a time series of event times. I know of no application of the drip model itself.</p>`
},
sources: [
 { t: "R. Shaw, The Dripping Faucet as a Model Chaotic System, Aerial Press, Santa Cruz (1984)." },
 { t: "P. Martien, S. C. Pope, P. L. Scott, R. S. Shaw, The chaotic behavior of the leaky faucet, Phys. Lett. A 110 (1985) 399–404." },
 { t: "K. Dreyer, F. R. Hickey, The route to chaos in a dripping water faucet, Am. J. Phys. 59 (1991) 619–627." },
 { t: "S. H. Strogatz, Nonlinear Dynamics and Chaos, Westview Press (general text on return maps and chaos)." }
],
controls: [
 { k: "mu", label: "Flow rate", min: 0.08, max: 0.26, step: 0.01, v: 0.14 }
],
sim: {
 init(S) {
  const d = S.data; d.x = 0; d.v = 0; d.m = 0.54; d.t = 0; d.last = 0; d.armed = true; d.T = []; d.pts = []; d.mu = -1; d.drops = []; d.skip = 0; d.n = 0; d.distinct = 0;
  d.step = function (mu, dt) {
   const a = (d.m - d.x - 0.162 * d.v - mu * d.v) / d.m; d.v += a * dt; d.x += d.v * dt; d.m += mu * dt; d.t += dt;
   if (d.x < 3.54) d.armed = true;
   if (d.armed && d.x >= 3.55) { const T = d.t - d.last; d.last = d.t; d.m = Math.max(0.05, d.m - 1.87); d.armed = false; return T; }
   return 0;
  };
  for (let i = 0; i < 400000; i++) d.step(0.14, 0.004);
  d.last = d.t;
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data;
  if (p.mu !== d.mu) { d.mu = p.mu; d.T = []; d.pts = []; d.skip = 15; d.n = 0; }
  let adv = 0;
  while (adv < 2.2) {
   const T = d.step(p.mu, 0.004); adv += 0.004;
   if (T > 0) {
    d.drops.push({ y: 0, v: 0 });
    if (d.skip > 0) d.skip--; else { d.T.push(T); d.n++; if (d.T.length > 1) d.pts.push([d.T[d.T.length - 2], T]); }
    if (d.pts.length > 400) d.pts.shift(); if (d.T.length > 300) d.T.shift();
   }
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  // faucet
  const fx = W * 0.14, ny = 46, sc = (H * 0.55) / 4.5;
  ctx.fillStyle = '#6b7380'; ctx.fillRect(fx - 26, 20, 52, 16); ctx.fillRect(fx - 10, 34, 20, 12);
  const blobY = ny + 6 + Math.max(0, d.x) * sc * 0.7, rr = 6 + 5 * Math.sqrt(Math.max(0.05, d.m));
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(fx, ny); ctx.lineTo(fx, blobY); ctx.stroke();
  ctx.fillStyle = '#8fd3ff'; ctx.beginPath(); ctx.arc(fx, blobY + rr * 0.6, rr, 0, 7); ctx.fill();
  for (const q of d.drops) { q.v += 0.9; q.y += q.v; }
  d.drops = d.drops.filter(q => ny + 6 + 3.55 * sc * 0.7 + q.y < H - 10);
  ctx.fillStyle = '#b8e4ff'; for (const q of d.drops) { ctx.beginPath(); ctx.arc(fx, ny + 6 + 3.55 * sc * 0.7 + 12 + q.y, 7, 0, 7); ctx.fill(); }
  U.text(ctx, 'hanging drop: size = mass, depth = stretch', 10, H - 8, { color: 'rgba(255,255,255,.7)', size: 11 });
  // return map
  const mx = W * 0.3, mw = W * 0.34, my = 34, mh = H * 0.5;
  const P = U.plot(ctx, mx, my, mw, mh, [0, 45], [0, 45], { xl: 'time between drop n-1 and n (model units)', yl: 'time between drop n and n+1', title: 'each gap against the next' });
  ctx.fillStyle = '#8fd3ff'; for (const q of d.pts) { ctx.beginPath(); ctx.arc(P.X(Math.min(45, q[0])), P.Y(Math.min(45, q[1])), 2.5, 0, 7); ctx.fill(); }
  // strip chart
  const sx = W * 0.7, sw = W - sx - 16;
  const Q = U.plot(ctx, sx, my, sw, mh, [0, 60], [0, 45], { xl: 'drop number (last 60)', yl: 'time since previous drop', title: 'drip intervals in order' });
  const last = d.T.slice(-60); ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 1.5; ctx.beginPath();
  last.forEach((T, i) => { const X = Q.X(i), Y = Q.Y(Math.min(45, T)); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); ctx.stroke();
  const l100 = d.T.slice(-100), u = new Set(l100.map(t => Math.round(t))); d.distinct = u.size;
  U.text(ctx, 'distinct interval values among last ' + l100.length + ' drops (nearest unit): ' + (l100.length < 10 ? '...' : u.size), mx, my + mh + 52, { color: '#fff', size: 12 });
  U.text(ctx, 'model with invented units, not calibrated to a real tap; no published value to compare', mx, my + mh + 70, { color: 'rgba(255,255,255,.7)', size: 12 });
  if (d.n > 5000) return false;
  S.say('Mass-on-spring dripping model, flow rate ' + p.mu + '. ' + (l100.length < 10 ? 'Collecting drops.' : 'Distinct intervals among last ' + l100.length + ' drops: ' + u.size + ' (1 means regular dripping, 2 alternating, many irregular).') + ' Model units are invented and not calibrated to a real faucet; no measured-versus-published comparison exists.');
 }
}
});
