ATLAS.topic({
id: "17.2",
title: "Fog on a bathroom mirror",
hook: "Droplets condensing on cold glass grow and merge into a self-similar size distribution (breath figures): scaling without a fractal shape.",
verdict: { answer: "no", text: "Breath figures have genuine scaling: the pattern is self-similar in time because coalescences only rescale the droplet pattern, and the mean droplet radius grows as a power of time (about t^0.75 measured, t^1 predicted, against t^(1/3) for isolated droplets). But the pattern has one length at any moment, the typical droplet size, with about 55% of the surface covered, so it is not a fractal shape." },
status: "empirical",
statusNote: "Growth laws and scaling of the droplet size distribution are measured and simulated (Beysens and Knobler 1986 onward); measured exponents are often below the ideal values.",
dim: null,
tags: ["breath figures", "condensation", "coalescence", "dynamic scaling", "droplets"],
kin: ["17.9", "16.8", "5.1"],
sections: {
plain: `<p>Breathe on a cold window and you see a haze of tiny droplets that is not uniform. If you watch with a magnifier, you see small droplets between big ones, and big droplets forming where two touch. Over seconds the pattern coarsens but looks much the same at a larger scale. This is a breath figure.</p>
<p>There is real scaling here, and it is worth stating carefully. A single droplet far from others grows slowly, with radius increasing as the cube root of time, because it can collect vapour only from the substrate around it. When droplets touch they merge into one larger drop, and a merged drop leaves bare glass behind it, which the vapour then fills with new droplets. After a while the surface looks statistically the same at all later times except for a change of length scale: zoom out and rescale and you cannot tell which time you are looking at. In that regime the average radius grows nearly in proportion to time, and the fraction of the surface covered by drops stays near 55%.</p>
<p>But the pattern is not a fractal. At any moment it has one typical droplet size, and there are no smaller droplets nested inside the gaps at all scales. This is scale invariance in time, not scale invariance in space. The animation runs a simple version: vapour quanta land on the glass, nucleate or feed the nearest droplet, and touching droplets merge.</p>`,
claim: `<p>Claim (Beysens and Knobler 1986): for water on a surface where drops form (contact angle 90°), at constant vapour flux the radius of an isolated droplet grows as <span class="m">t<sup>0.23</sup></span>, but as a result of coalescences the average radius grows as <span class="m">t<sup>0.75</sup></span>; the growth is self-similar, with coalescences simply rescaling distances and leaving the basic pattern unaltered. Fritter, Knobler and Beysens (1991) found individual drops grow with exponent 1/3 and a self-similar coalescing regime with exponent three times larger, i.e. 1, though apparent exponents are lower under some conditions. Viovy, Beysens and Knobler (1988) derived the same exponents (1/3 for a single droplet, 1 for the mean droplet) from scaling. Meakin (1992) reviews four stages and notes that in the coalescence-dominated stage the size distribution is narrow and a roughly constant fraction (about 55%) of the surface is covered.</p>`,
math: `<h3>Why 1/3 and then 1</h3>
<p>A droplet of volume <span class="m">V ∝ r³</span> on a plane. In stage 1 each droplet collects vapour flux from a roughly fixed patch of the surface, so <span class="m">dV/dt = const</span> and</p>
<div class="eq">r ∝ t<sup>1/3</sup>.</div>
<p>In the coalescence-dominated stage the pattern is statistically self-similar: its typical size <span class="m">R(t)</span> sets the only length, the coverage <span class="m">φ = n π R²</span> is constant (so the number density <span class="m">n ∝ R<sup>−2</sup></span>), and the total volume on the surface increases linearly in time because the vapour flux is constant: <span class="m">n R³ ∝ t</span>. Hence <span class="m">R<sup>3−2</sup> ∝ t</span>, i.e.</p>
<div class="eq">R ∝ t.</div>
<p>This is the Viovy–Beysens–Knobler scaling argument in my own words. The measured exponent is smaller than 1 in many experiments (0.75 in the first measurements), which the later literature attributes to heat transfer and flow conditions.</p>
<h3>What this does not give</h3>
<p>The droplet pattern at time <span class="m">t</span> has a single length <span class="m">R(t)</span>, so box counting of the droplet outlines gives slope 1 for boxes smaller than the droplets (smooth circles) and slope 2 for boxes larger than the droplet spacing (the surface is uniformly covered), with a crossover between and no extended range with a non-integer slope.</p>`,
sim: `<p>A 400 by 260 unit glass surface. Every frame, many small volume quanta land at random places (<b>Vapour flux</b> sets how many). A quantum that lands farther than <b>Nucleation spacing</b> from every droplet edge starts a new droplet; otherwise it is added to the droplet whose edge is nearest. Droplets that touch merge, conserving volume and moving to the volume-weighted centre. Radius follows <span class="m">V ∝ r³</span>.</p>
<p>The right panel plots the mean radius against time on log-log axes. The fits are over the first quarter and the last 40% of the record and are printed against the measured exponents 0.23 and 0.75 (Beysens and Knobler 1986) and the scaling values 1/3 and 1. Coverage is printed live; the published value in the coalescence stage is about 55%.</p>`,
caveats: `<p>The model collects vapour by nearest-droplet capture, a crude stand-in for diffusion in the vapour, and droplets are circles in two dimensions with no contact-angle physics, so its exponents need not equal the experimental ones; they are printed to compare, not tuned. Only a limited time range is simulated, and the late-time fit mixes stages 2 and 3. The measured 0.75 differs from the scaling value of 1 and the literature gives the reasons as experimental conditions, not as a flaw in the idea.</p>`,
frontier: `<p>Active work includes breath-figure growth on structured and soft surfaces, in hydrophobic coatings and on liquids, the role of droplet motion, and the connection to fog and cloud droplet growth (Family and Meakin 1989 describe the models as relevant from thin films to clouds).</p>`,
build: `<p>Chill a glass slide in a freezer, breathe on it under a phone macro lens and film for 30 seconds. Count droplets and measure mean diameter every five seconds. Plot mean diameter against time on log-log axes and compare the slope with 0.75 and 1.</p>`,
uses: `<p>No established practical use of fractal analysis, since the pattern is not fractal. The growth laws are used in the physics of condensation and in studying droplet coalescence generally, which, as Family and Meakin note, occurs in systems from thin films to fog and clouds; I did not verify a specific engineering application.</p>`
},
sources: [
 { t: "D. Beysens, C. M. Knobler, Growth of breath figures, Physical Review Letters 57 (1986) 1433–1436.", u: "https://doi.org/10.1103/PhysRevLett.57.1433" },
 { t: "J. L. Viovy, D. Beysens, C. M. Knobler, Scaling description for the growth of condensation patterns on surfaces, Physical Review A 37 (1988) 4965.", u: "https://doi.org/10.1103/PhysRevA.37.4965" },
 { t: "F. Family, P. Meakin, Kinetics of droplet growth processes: simulations, theory, and experiments, Physical Review A 40 (1989) 3836.", u: "https://doi.org/10.1103/PhysRevA.40.3836" },
 { t: "D. Fritter, C. M. Knobler, D. A. Beysens, Experiments and simulation of the growth of droplets on a surface (breath figures), Physical Review A 43 (1991) 2858.", u: "https://doi.org/10.1103/PhysRevA.43.2858" },
 { t: "P. Meakin, Droplet deposition growth and coalescence, Reports on Progress in Physics 55 (1992) 157–240.", u: "https://doi.org/10.1088/0034-4885/55/2/002" }
],
controls: [
 { k: "flux", label: "Vapour flux", min: 0.5, max: 2, step: 0.5, v: 1 },
 { k: "gap", label: "Nucleation spacing", min: 6, max: 24, step: 6, v: 12 }
],
sim: {
 init(S) { const d = S.data; d.dr = []; d.hist = []; d.cell = 24; d.AW = 400; d.AH = 260; d.cov = 0; d.fit1 = NaN; d.fit2 = NaN; },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, rnd = S.rand, AW = d.AW, AH = d.AH, C = d.cell, nx = Math.ceil(AW / C), ny = Math.ceil(AH / C);
  const rOf = V => Math.cbrt(3 * V / (2 * Math.PI));
  let dr = d.dr;
  const build = () => { const g = Array.from({ length: nx * ny }, () => []); dr.forEach((q, i) => { g[Math.min(ny - 1, Math.floor(q.y / C)) * nx + Math.min(nx - 1, Math.floor(q.x / C))].push(i); }); return g; };
  let grid = build();
  const M = Math.round(1100 * S.p.flux), dV = 1.0;
  for (let k = 0; k < M; k++) {
   const x = rnd() * AW, y = rnd() * AH, gx = Math.floor(x / C), gy = Math.floor(y / C); let best = -1, bd = 1e9;
   for (let j = Math.max(0, gy - 2); j <= Math.min(ny - 1, gy + 2); j++) for (let i = Math.max(0, gx - 2); i <= Math.min(nx - 1, gx + 2); i++) for (const id of grid[j * nx + i]) { const q = dr[id], e = Math.hypot(q.x - x, q.y - y) - rOf(q.V); if (e < bd) { bd = e; best = id; } }
   if (best < 0 || bd > S.p.gap) { const q = { x, y, V: 0.5 }; dr.push(q); grid[gy * nx + gx].push(dr.length - 1); } else dr[best].V += dV;
  }
  // coalescence passes
  for (let pass = 0; pass < 2; pass++) {
   grid = build(); const dead = new Set();
   for (let a = 0; a < dr.length; a++) { if (dead.has(a)) continue; const p = dr[a], gx = Math.min(nx - 1, Math.floor(p.x / C)), gy = Math.min(ny - 1, Math.floor(p.y / C));
    for (let j = Math.max(0, gy - 2); j <= Math.min(ny - 1, gy + 2); j++) for (let i = Math.max(0, gx - 2); i <= Math.min(nx - 1, gx + 2); i++) for (const b of grid[j * nx + i]) { if (b <= a || dead.has(b)) continue; const q = dr[b]; if (Math.hypot(p.x - q.x, p.y - q.y) < rOf(p.V) + rOf(q.V)) { const V = p.V + q.V; p.x = (p.x * p.V + q.x * q.V) / V; p.y = (p.y * p.V + q.y * q.V) / V; p.V = V; dead.add(b); } } }
   if (dead.size) { dr = dr.filter((_, i) => !dead.has(i)); d.dr = dr; }
  }
  d.dr = dr;
  let sr = 0, cov = 0; for (const q of dr) { const r = rOf(q.V); sr += r; cov += Math.PI * r * r; } const mean = sr / dr.length; d.cov = cov / (AW * AH);
  if (S.n % 5 === 0 && S.t > 0.3) d.hist.push([S.t, mean]);
  if (d.hist.length > 8) {
   const h = d.hist, n = h.length, e1 = Math.max(3, Math.floor(n * 0.25)), s2 = Math.floor(n * 0.6);
   d.fit1 = U.slope(h.slice(0, e1).map(v => Math.log10(v[0])), h.slice(0, e1).map(v => Math.log10(v[1])));
   d.fit2 = U.slope(h.slice(s2).map(v => Math.log10(v[0])), h.slice(s2).map(v => Math.log10(v[1])));
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sc = Math.min((W * 0.5) / AW, (H - 60) / AH), ox = 14, oy = 34;
  ctx.fillStyle = '#1b2433'; ctx.fillRect(ox, oy, AW * sc, AH * sc); ctx.save(); ctx.beginPath(); ctx.rect(ox, oy, AW * sc, AH * sc); ctx.clip();
  for (const q of dr) { const r = rOf(q.V); ctx.beginPath(); ctx.arc(ox + q.x * sc, oy + q.y * sc, Math.max(0.6, r * sc), 0, 6.283); ctx.fillStyle = 'rgba(150,200,240,.45)'; ctx.fill(); ctx.strokeStyle = 'rgba(220,240,255,.7)'; ctx.lineWidth = 0.7; ctx.stroke(); }
  ctx.restore();
  U.text(ctx, 'droplets condensing on glass (' + dr.length + ' droplets, mean radius ' + mean.toFixed(1) + ')', ox, 22, { color: '#fff' });
  const px = ox + AW * sc + 56, pw = W - px - 16, py = 60, ph = H * 0.45;
  const P = U.plot(ctx, px, py, pw, ph, [-0.6, 1.0], [0, 1.3], { xl: 'log10 time', yl: 'log10 mean radius', title: 'mean droplet radius' });
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 2; ctx.beginPath(); d.hist.forEach((v, i) => { const X = P.X(Math.log10(v[0])), Y = P.Y(Math.log10(Math.max(1, v[1]))); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
  U.text(ctx, 'early slope ' + (isNaN(d.fit1) ? '…' : d.fit1.toFixed(2)) + '   late slope ' + (isNaN(d.fit2) ? '…' : d.fit2.toFixed(2)) + '   coverage ' + (d.cov * 100).toFixed(0) + '%', px, py + ph + 40, { color: '#fff' });
  U.text(ctx, 'measured: 0.23 isolated, 0.75 coalescing (Beysens & Knobler 1986)', px, py + ph + 60, { color: '#f2994a', size: 12 });
  U.text(ctx, 'scaling theory: 1/3 and 1; coverage about 55% (Meakin 1992)', px, py + ph + 78, { color: '#f2994a', size: 12 });
  S.say('Model droplets: early exponent ' + (isNaN(d.fit1) ? 'n/a' : d.fit1.toFixed(2)) + ', late exponent ' + (isNaN(d.fit2) ? 'n/a' : d.fit2.toFixed(2)) + ', coverage ' + (d.cov * 100).toFixed(0) + '%. Experiments: 0.23 for an isolated droplet and 0.75 for the mean droplet with coalescence (Beysens and Knobler 1986); scaling theory 1/3 and 1; coverage about 55%. One typical size at any time: scale invariance in time, not a fractal shape.');
  if (S.t > 8.5) return false;
 }
}
});
