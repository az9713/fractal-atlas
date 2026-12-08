ATLAS.topic({
id: "17.4",
title: "River meanders",
hook: "Meandering rivers wiggle on wiggles; sinuosity, oxbows and the evidence for fractal channel paths.",
verdict: { answer: "partly", text: "Long reaches of Amazon rivers show power-law scaling over more than two orders of magnitude and are self-affine fractals (Stølum 1998), and simulations of free meandering with cutoffs settle into a statistically steady, fractal state (Stølum 1996). But a river path is self-affine rather than self-similar, the scaling range of any one reach is limited, and the standard models explain sinuosity and cutoffs without needing a fractal dimension." },
status: "empirical",
statusNote: "Fractal scaling of meandering river planforms is measured for several rivers and reproduced by simulation, but the claim of self-organised criticality rests on models, and results differ between rivers and data sources.",
dim: null,
tags: ["meanders", "sinuosity", "oxbow lakes", "cutoffs", "self-organised criticality"],
kin: ["17.3", "12.1", "17.9"],
sections: {
plain: `<p>A river on a flat floodplain does not flow straight. It bends, the bends grow into loops, and eventually a loop closes on itself: the river breaks through the narrow neck and abandons the loop as an oxbow lake. Seen on a map, a long reach has bends of many sizes on top of each other, which suggests scaling.</p>
<p>The simplest model of this was set out by Howard and Knutson in 1984. A bend migrates outward at a rate that increases with curvature, but depends on a weighted average of the local and upstream curvature, not on the local curvature alone. Starting from a nearly straight channel with tiny irregularities, this produces realistic meanders. When a loop closes, the model cuts it off. Hans-Henrik Stølum showed in 1996 that long simulations with cutoffs keep the river in a kind of dynamic balance in which the sinuosity fluctuates around a steady value while the planform is fractal, and in 1998 that Amazon rivers show power-law scaling over more than two decades of length.</p>
<p>The animation is a simple version of this model. You can watch the sinuosity (path length divided by straight valley length) rise as bends grow, drop when a cutoff leaves an oxbow behind, and then rise again. The live box-counting dimension of the channel is shown, but I do not print a published number for it because the published fractal statement for rivers is that they are self-affine with power-law scaling, not a single dimension I could verify.</p>`,
claim: `<p>Claim (Howard and Knutson 1984): a model in which migration rate rises with curvature up to a limit, is a weighted average of local and upstream rates and allows neck cutoffs reproduces realistic meandering. Claim (Stølum 1996): simulations of freely meandering rivers and empirical data show that the meandering process organises the river planform into a critical state characterised by fractal geometry, oscillating in space and time between an ordered and a chaotic state, with clusters of cutoffs driving the transition and keeping the system in stationary fluctuation. Claim (Stølum 1998): long reaches of the Purus and Juruá rivers (Amazon basin) were power-law scaling over more than two orders of magnitude and so were self-affine fractals; oxbow lakes were consistent with a Pareto size distribution; simulations were consistent with self-organised criticality, with a stationary mean sinuosity and a spatiotemporal fractal structure.</p>`,
math: `<h3>The migration model</h3>
<p>Parametrise the centreline by arc length <span class="m">s</span>, with tangent angle <span class="m">θ(s)</span> and curvature <span class="m">κ = dθ/ds</span>. Define the weighted curvature <span class="m">ω(s)</span> that includes the upstream memory,</p>
<div class="eq">ω(s) = (1 − λ) κ(s) + λ ω(s − Δs),</div>
<p>a discrete exponentially weighted average. The centreline moves normal to itself, toward the outer bank of a bend, by an amount <span class="m">M ω</span> in each time step. The curvature is capped, since observed migration rates have a maximum when the bend radius is about three channel widths (Howard and Knutson 1984). After each move the line is resampled at equal spacing. When two nonadjacent parts of the line come closer than a cutoff distance, the loop between them is removed and kept as an oxbow.</p>
<p>This is my minimal discretisation of the structure described in the paper; it is not their code and its constants are not theirs.</p>
<h3>Sinuosity and scaling</h3>
<p>Sinuosity is <span class="m">P = (channel length) / (valley length)</span>. A self-affine curve has a roughness exponent <span class="m">H</span>: over a lag <span class="m">ℓ</span> the transverse wander scales as <span class="m">ℓ<sup>H</sup></span>, with a local dimension <span class="m">2 − H</span> only for lags below a crossover. A river meander has a natural wavelength, a few times the width, which limits the range of scaling at the small end, and the valley width at the large end.</p>`,
sim: `<p>A channel of 240 width units along a valley starts almost straight. It migrates by the rule above, <b>Migration rate</b> scales the speed, and loops are cut off when their necks come within <b>Cutoff distance</b> (in channel widths); cut loops are drawn as grey oxbows. Eight time steps are run per frame. The upstream and downstream ends are held fixed.</p>
<p>The panel shows the sinuosity against time: it rises, then fluctuates around a roughly steady value with drops at cutoffs. The live box-counting dimension of the current channel, with boxes of 2 to 32 widths, is printed.</p>`,
caveats: `<p>The model is a bare-bones sketch: no floodplain heterogeneity, vegetation, sediment supply, bank height or chute cutoffs, and the downstream boundary is crude. Its sinuosity (near 3 here) is a property of the chosen constants, not a prediction for any river. The published fractal results rest on specific rivers and maps and on the range of scales examined; river planforms are self-affine so a box-counting dimension depends on the aspect ratio of the box. Cutoffs are the key limit on complexity (Camporeale, Perucca and Ridolfi 2008), and whether the steady state is truly critical is an interpretation.</p>`,
frontier: `<p>Current work studies how cutoff dynamics (both neck and chute cutoffs) shape long-term statistics, how vegetation and flood variability affect migration, and how to link planform statistics to remote sensing of real rivers. Camporeale et al. (2008) show that cutoffs both limit geometric complexity and create noise waves that travel along the whole river.</p>`,
build: `<p>Trace a long reach of a meandering river from a satellite image, resample it at equal spacing, and compute sinuosity and the divider length for step sizes from one channel width to 30 widths. Plot the length against the step size and note over how many decades the slope is steady.</p>`,
uses: `<p>No established practical use of a fractal dimension for rivers that I could verify. Meander migration models of the Howard–Knutson type are used in river and floodplain research to forecast channel migration (the 1984 abstract says the model may be used to forecast future patterns of channel migration); I did not verify engineering use of the fractal description.</p>`
},
sources: [
 { t: "A. D. Howard, T. R. Knutson, Sufficient conditions for river meandering: a simulation approach, Water Resources Research 20 (1984) 1659–1667.", u: "https://doi.org/10.1029/wr020i011p01659" },
 { t: "H.-H. Stølum, River meandering as a self-organization process, Science 271 (1996) 1710–1713.", u: "https://doi.org/10.1126/science.271.5256.1710" },
 { t: "H.-H. Stølum, Planform geometry and dynamics of meandering rivers, GSA Bulletin 110 (1998) 1485–1498.", u: "https://doi.org/10.1130/0016-7606(1998)110<1485:PGADOM>2.3.CO;2" },
 { t: "C. Camporeale, E. Perucca, L. Ridolfi, Significance of cutoff in meandering river dynamics, Journal of Geophysical Research 113 (2008) F01001.", u: "https://doi.org/10.1029/2006jf000694" }
],
controls: [
 { k: "M", label: "Migration rate", min: 0.2, max: 0.5, step: 0.1, v: 0.4 },
 { k: "thr", label: "Cutoff distance (widths)", min: 2, max: 8, step: 1, v: 3 }
],
sim: {
 init(S) { const d = S.data, rnd = S.rand, n = 240; d.x = []; d.y = []; for (let i = 0; i < n; i++) { d.x.push(i); d.y.push(0.4 * Math.sin(i * 0.31 + rnd()) + (rnd() - 0.5) * 0.2); } d.ox = []; d.cuts = 0; d.sin = []; d.step = 0; d.D = NaN; d.end = n - 1; },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, M = S.p.M, THR = S.p.thr, lam = 0.88, end = d.end;
  for (let rep = 0; rep < 8; rep++) {
   const x = d.x, y = d.y, n = x.length, th = [], k = new Array(n).fill(0);
   for (let i = 0; i < n - 1; i++) th.push(Math.atan2(y[i + 1] - y[i], x[i + 1] - x[i]));
   for (let i = 1; i < n - 1; i++) { let q = th[i] - th[i - 1]; while (q > Math.PI) q -= 2 * Math.PI; while (q < -Math.PI) q += 2 * Math.PI; k[i] = Math.max(-0.3, Math.min(0.3, q)); }
   const om = new Array(n).fill(0); for (let i = 1; i < n - 1; i++) om[i] = (1 - lam) * k[i] + lam * om[i - 1];
   const nx = [], ny = []; for (let i = 0; i < n; i++) { const t = i < n - 1 ? th[i] : th[n - 2], f = (i < 4 || i > n - 6) ? 0 : 1; nx.push(x[i] + f * M * om[i] * Math.sin(t)); ny.push(y[i] - f * M * om[i] * Math.cos(t)); }
   const cx = [nx[0]], cy = [ny[0]]; let acc = 0, px = nx[0], py = ny[0];
   for (let i = 1; i < n; i++) { let dx = nx[i] - px, dy = ny[i] - py, L = Math.hypot(dx, dy); while (acc + L >= 1) { const f = (1 - acc) / L; px += dx * f; py += dy * f; cx.push(px); cy.push(py); dx = nx[i] - px; dy = ny[i] - py; L = Math.hypot(dx, dy); acc = 0; } acc += L; px = nx[i]; py = ny[i]; }
   if ((d.step & 1) === 0) {
    outer: for (let i = 0; i < cx.length; i += 2) for (let j = i + 12; j < cx.length; j += 2) if (Math.hypot(cx[i] - cx[j], cy[i] - cy[j]) < THR) { d.ox.push({ x: cx.slice(i, j + 1), y: cy.slice(i, j + 1) }); cx.splice(i + 1, j - i - 1); cy.splice(i + 1, j - i - 1); d.cuts++; break outer; }
   }
   while (cx.length > 1 && cx[cx.length - 1] > end) { cx.pop(); cy.pop(); }
   while (cx[cx.length - 1] < end - 0.5) { cx.push(cx[cx.length - 1] + 1); cy.push(cy[cy.length - 1]); }
   d.x = cx; d.y = cy; d.step++;
  }
  let len = 0; for (let i = 1; i < d.x.length; i++) len += Math.hypot(d.x[i] - d.x[i - 1], d.y[i] - d.y[i - 1]);
  const sinu = len / (d.x[d.x.length - 1] - d.x[0]); if (S.n % 3 === 0) d.sin.push(sinu);
  if (S.n % 12 === 0) { const xs = [], ys = []; for (const e of [2, 3, 4, 6, 8, 12, 16, 24, 32]) { const set = new Set(); for (let i = 1; i < d.x.length; i++) { const L = Math.hypot(d.x[i] - d.x[i - 1], d.y[i] - d.y[i - 1]), m = Math.ceil(L / 0.3); for (let q = 0; q <= m; q++) set.add(Math.floor((d.x[i - 1] + (d.x[i] - d.x[i - 1]) * q / m) / e) * 5003 + Math.floor((d.y[i - 1] + (d.y[i] - d.y[i - 1]) * q / m + 200) / e)); } xs.push(Math.log10(1 / e)); ys.push(Math.log10(set.size)); } d.D = -U.slope(xs.map(v => -v), ys); }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sc = Math.min((W * 0.56) / 250, 2.8), ox = 50, oy = H * 0.4;
  ctx.strokeStyle = 'rgba(150,160,175,.55)'; ctx.lineWidth = 1.2; for (const o of d.ox) { ctx.beginPath(); o.x.forEach((v, i) => { const X = ox + v * sc, Y = oy + o.y[i] * sc; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); }
  ctx.strokeStyle = '#6fb6ff'; ctx.lineWidth = 2.2; ctx.beginPath(); d.x.forEach((v, i) => { const X = ox + v * sc, Y = oy + d.y[i] * sc; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
  U.text(ctx, 'meandering channel (blue) and cut-off oxbows (grey); flow left to right; simple model', 14, 22, { color: '#fff' });
  U.text(ctx, 'sinuosity ' + sinu.toFixed(2) + ', cutoffs so far ' + d.cuts, 14, H - 14, { color: 'rgba(255,255,255,.75)' });
  const px2 = ox + 240 * sc + 50, pw = W - px2 - 16, py = 60, ph = H * 0.32;
  if (pw > 120) {
   const P = U.plot(ctx, px2, py, pw, ph, [0, Math.max(60, d.sin.length)], [1, 5], { xl: 'time', yl: 'sinuosity', title: 'sinuosity with cutoffs' });
   ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 2; ctx.beginPath(); d.sin.forEach((v, i) => { const X = P.X(i), Y = P.Y(Math.min(5, v)); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
   U.text(ctx, 'box dimension of channel now: ' + (isNaN(d.D) ? '…' : d.D.toFixed(2)), px2, py + ph + 40, { color: '#fff' });
   U.text(ctx, 'published: self-affine power-law scaling over > 2 decades', px2, py + ph + 60, { color: '#f2994a', size: 12 });
   U.text(ctx, '(Amazon rivers, Stølum 1998); no single value given', px2, py + ph + 76, { color: '#f2994a', size: 12 });
  }
  S.say('Meander model: sinuosity ' + sinu.toFixed(2) + ' with ' + d.cuts + ' cutoffs; box-counting dimension of the channel ' + (isNaN(d.D) ? 'n/a' : d.D.toFixed(2)) + '. Published: long reaches of Amazon rivers scale as power laws over more than two orders of magnitude and are self-affine (Stølum 1998); simulations settle into a statistically steady fractal state (Stølum 1996). No single published dimension is quoted; a self-affine path does not have one.');
  if (d.step > 3600) return false;
 }
}
});
