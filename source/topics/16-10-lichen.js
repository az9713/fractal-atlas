ATLAS.topic({
id: "16.10",
title: "Lichens on rocks and trees",
hook: "Lichen patches spread as rough-edged colonies on stone and bark. How rough their edges are, and how lichen growth is used to date rock surfaces (lichenometry).",
verdict: { answer: "partly", text: "A few small studies have measured fractal dimensions for lichen outlines and transects (Shorrocks et al. 1991; De Marchi and Cassi 1993), but I could not verify their numbers from the primary papers, and no scaling range is established. Lichenometry, the dating method, uses the diameter of the largest thalli, not a fractal dimension, and its reliability is itself disputed." },
status: "contested",
statusNote: "Fractal measurements of lichens exist but are few and unreplicated here; lichenometric dating is debated (Osborn et al. 2015; Armstrong 2016).",
dim: null,
tags: ["lichens", "lichenometry", "radial growth", "colony edges", "surface dating"],
kin: ["16.1", "16.2", "17.6"],
sections: {
plain: `<p>Crustose lichens are the grey, yellow and green discs on gravestones and boulders. Each starts as a tiny colony and grows outward at a very slow rate, so large discs are old. Geologists use that: on a rock surface exposed by a retreating glacier or a rockfall, the biggest lichens give a minimum age for how long the surface has been bare. This is lichenometry.</p>
<p>It has nothing to do with fractals, and it is controversial. The key assumption is that the largest lichen on the surface was one of the first to settle and has survived and grown steadily since. Lichens die, regrow, merge and grow at different speeds in different places, and the growth curves used to turn a size into an age are built from surfaces of known age, which cannot show the growth of any single lichen over its life (Armstrong and Bradwell 2010).</p>
<p>The fractal part of the hook is separate: colony outlines are lumpy, and a handful of researchers have measured box-counting or divider dimensions of lichen edges and of transects across lichen-covered bark. I report that this has been done and I do not give a number, because I could not confirm any from the original papers.</p>
<p>The animation therefore models lichenometry, not roughness. Colonies settle at random times, grow with variable speed and may die. The estimated surface age from the largest colony is compared with the true age, live.</p>`,
claim: `<p>Claim (lichenometry): the largest diameter of crustose lichens (usually the genus <i>Rhizocarpon</i>) on a surface gives its minimum exposure age through a growth curve calibrated on surfaces of known age (Armstrong 2016 reviews the assumptions: that colonisation, growth and mortality are comparable on dated and undated surfaces).</p>
<p>Fractal claim: Shorrocks et al. (1991) report that transects across lichens (<i>Parmelia saxatilis</i>) are fractal and relate the size distribution of arthropods living on them to the dimension; De Marchi and Cassi (1993) report fractal dimensions and fractality ranges for a foliose (<i>Parmelia tiliacea</i>), a crustose (<i>Rhizocarpon geographicum</i>) and a fruticose (<i>Cladonia mediterranea</i>) lichen. A secondary summary quotes 1.37 to 1.78 for the lichen transects; I did not check that against the original.</p>`,
math: `<h3>The dating logic and where it fails</h3>
<p>If every thallus grows radially at a constant rate <span class="m">g</span> after a colonisation lag <span class="m">ℓ</span>, a surface of age <span class="m">T</span> carries a largest thallus of diameter <span class="m">D<sub>max</sub> = 2g(T − ℓ)</span> and the estimate is <span class="m">T̂ = D<sub>max</sub>/(2g) + ℓ</span>. In practice <span class="m">g</span> varies between thalli, and the largest of many thalli is a maximum of a random sample: if growth rates are lognormal with spread <span class="m">σ</span>, then the largest thallus is likely to be a fast grower and <span class="m">T̂</span> is biased high, increasingly so with more colonies. Mortality works the other way: a thallus that settled early may have died, so the largest survivor is younger than the surface.</p>
<h3>Limited scaling of an outline</h3>
<p>For an outline, the divider length <span class="m">L(s) ∝ s<sup>1−D</sup></span> can hold only between the size at which the edge is smooth (about the cell or hypha scale) and the colony size, so even a perfect fractal edge shows a range of one or two decades. The animation does not model the edge.</p>`,
sim: `<p>A rock face is exposed at time zero. Colonies settle at random positions (about one every few years) after a lag. Each grows radially at a rate drawn from a lognormal distribution with spread <b>Growth-rate spread</b>, and each dies with probability <b>Mortality per year</b> per year. The right panel plots the age estimated from the largest living colony, using the mean growth rate, against the true surface age. A perfect method would follow the diagonal.</p>
<p>The model is generic: time is in arbitrary years and sizes in arbitrary units. It illustrates how the stated assumptions of lichenometry (steady growth, survival, first colonisers) set its error, not how big the error is for real lichens.</p>`,
caveats: `<p>The toy model does not reproduce a real growth curve: real <i>Rhizocarpon</i> growth is not constant and was argued to follow a "great period" curve whose later decline may be an artefact of mortality and fragmentation (Winchester 2023, summarising Loso and Doak). The error sizes in the animation have no empirical meaning. Lichenometric dating has been described as unreliable for absolute ages and at best acceptable for relative dating (Winchester 2023), while some studies report agreement with independent dates (Armstrong 2016). I do not use any fractal dimension of lichens for dating, and none is used in the method as published.</p>`,
frontier: `<p>Current work revisits the biology of <i>Rhizocarpon</i> (colonisation, growth rings, radiocarbon dating of thalli), uses size-frequency distributions of one species for relative dating, and cross-dates several species to avoid relying on one.</p>`,
build: `<p>Photograph a boulder with crustose lichens beside a ruler, measure the largest ten thalli, and compute their size-frequency distribution. Then trace one thallus outline from the photograph and measure its divider dimension with step sizes from 1 mm to a quarter of the diameter, and note how short the straight stretch on the log-log plot is.</p>`,
uses: `<p>Lichenometry is a real method used in glacial geology and rockfall studies for dating surfaces, but it relies on lichen size, not fractal dimension, and its reliability is disputed (Osborn et al. 2015; Winchester 2023). A 2019 Russian paper uses lichen thallus fractal dimension as an indicator of air pollution near a road, reporting lower dimensions (1.25 to 1.45) near the road than at a control site (1.4 to 1.6); I read this as a single local study, not an established monitoring method.</p>`
},
sources: [
 { t: "R. A. Armstrong, T. Bradwell, Growth of crustose lichens: a review, Geografiska Annaler A 92 (2010).", u: "https://doi.org/10.1111/j.1468-0459.2010.00374.x" },
 { t: "R. A. Armstrong, Lichenometric dating (lichenometry) and the biology of the lichen genus Rhizocarpon: challenges and future directions, Geografiska Annaler A 98 (2016).", u: "https://doi.org/10.1111/geoa.12130" },
 { t: "G. D. Osborn, D. McCarthy, A. LaBrie, R. Burke, Lichenometric dating: science or pseudo-science?, Quaternary Research (2015).", u: "https://doi.org/10.1016/j.yqres.2014.09.006" },
 { t: "V. Winchester, Lichenometric dating and its limitations and problems: a guide for practitioners, Land 12 (2023) 611.", u: "https://www.mdpi.com/2073-445X/12/3/611" },
 { t: "B. Shorrocks, J. Marsters, I. Ward, P. Evennett, The fractal dimension of lichens and the distribution of arthropod body lengths, Functional Ecology 5 (1991).", u: "https://doi.org/10.2307/2389627" },
 { t: "A. De Marchi, D. Cassi, Fractal geometry and ecology of lichens, Fractals 1 (1993).", u: "https://doi.org/10.1142/s0218348x9300037x" }
],
controls: [
 { k: "sig", label: "Growth-rate spread", min: 0, max: 1.0, step: 0.1, v: 0.3 },
 { k: "mort", label: "Mortality per year", min: 0, max: 0.06, step: 0.01, v: 0.01 }
],
sim: {
 init(S) { const d = S.data; d.col = []; d.yr = 0; d.hist = []; d.lag = 8; },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, rnd = S.rand, sig = S.p.sig, mort = S.p.mort, g0 = 0.25;
  const target = Math.min(150, S.t * 55);
  while (d.yr < target) {
   d.yr++;
   if (d.yr > d.lag && rnd() < 0.35) d.col.push({ x: rnd() * 300, y: rnd() * 190, t0: d.yr, g: g0 * Math.exp(sig * U.gauss(rnd) - sig * sig / 2), alive: true, ph: rnd() * 6.283 });
   for (const c of d.col) if (c.alive && rnd() < mort) { c.alive = false; c.dead = d.yr; }
   let best = 0; for (const c of d.col) if (c.alive) best = Math.max(best, 2 * c.g * (d.yr - c.t0));
   const est = best / (2 * g0) + d.lag; d.hist.push([d.yr, est]);
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const rw = Math.min(W * 0.5, 480), sc = rw / 300, ox = 14, oy = 34;
  ctx.fillStyle = '#4a4540'; ctx.fillRect(ox, oy, rw, 190 * sc);
  ctx.save(); ctx.beginPath(); ctx.rect(ox, oy, rw, 190 * sc); ctx.clip();
  for (const c of d.col) { const r = c.g * (d.yr - c.t0); if (r < 0.4) continue; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283, rr = r * (1 + 0.07 * Math.sin(5 * a + c.ph) + 0.04 * Math.sin(11 * a + 2 * c.ph)); const X = ox + (c.x + rr * Math.cos(a)) * sc, Y = oy + (c.y + rr * Math.sin(a)) * sc; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.closePath(); ctx.fillStyle = c.alive ? 'rgba(190,205,110,.75)' : 'rgba(120,110,90,.55)'; ctx.fill(); }
  ctx.restore();
  U.text(ctx, 'rock face, surface age ' + d.yr + ' years (green: living colony, grey: dead)', ox, 22, { color: '#fff' });
  U.text(ctx, d.col.length + ' colonies settled, ' + d.col.filter(c => c.alive).length + ' alive', ox, oy + 190 * sc + 20, { color: 'rgba(255,255,255,.7)', size: 12 });
  const px = ox + rw + 60, pw = W - px - 16, py = 60, ph = H * 0.5;
  const P = U.plot(ctx, px, py, pw, ph, [0, 150], [0, 150], { xl: 'true surface age (years)', yl: 'age estimated from largest lichen', title: 'lichenometry in the toy model' });
  ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(0)); ctx.lineTo(P.X(150), P.Y(150)); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 2; ctx.beginPath(); d.hist.forEach((h, i) => { const X = P.X(h[0]), Y = P.Y(Math.min(150, h[1])); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
  const last = d.hist[d.hist.length - 1];
  if (last) { const err = (last[1] - last[0]) / last[0] * 100; U.text(ctx, 'estimate ' + last[1].toFixed(0) + ' years vs true ' + last[0] + ' (' + (err >= 0 ? '+' : '') + err.toFixed(0) + '%)', px, py + ph + 40, { color: '#fff' });
   U.text(ctx, 'dashed: perfect dating. No published fractal dimension is verified here.', px, py + ph + 60, { color: 'rgba(255,255,255,.65)', size: 12 });
   S.say('Toy lichenometry at surface age ' + last[0] + ' years: the largest living colony suggests ' + last[1].toFixed(0) + ' years (' + (err >= 0 ? '+' : '') + err.toFixed(0) + '%). Growth-rate spread biases the estimate high, mortality biases it low. Real error sizes are not given by this model; lichen fractal dimensions have been measured (De Marchi and Cassi 1993) but I could not verify the values.'); }
  if (d.yr >= 150 && S.t > 8) return false;
 }
}
});
