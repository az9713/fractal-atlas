ATLAS.topic({
id: "12.6",
title: "Craters on the Moon",
hook: "Look at the Moon through binoculars: big craters, smaller craters inside them, and smaller ones on those. Counting craters by size gives a power law that is used to date planetary surfaces. Is that a fractal?",
verdict: { answer: "partly", text: "Crater counts by size follow power laws over several decades of diameter (metres to hundreds of kilometres), with slopes that change at certain sizes and an equilibrium slope of about −2 for small craters on old surfaces. This is a scale-free size distribution, not a fractal set: the craters themselves cover the surface with dimension 2." },
status: "empirical",
statusNote: "Crater size-frequency distributions are measured on the Moon, Mars and other bodies with well-documented slopes and saturation behaviour; the production function is a calibrated empirical fit, not a derived law.",
dim: null,
tags: ["craters", "power law", "saturation", "size distribution", "surface dating"],
kin: ["12.5", "12.7", "7.7"],
sections: {
plain: `<p>The Moon has no weather to wipe its surface clean, so every impact that has hit it in billions of years is still visible. There are very few big craters and a great many small ones. If you count craters by diameter, the number larger than a given size falls off as a power: make the diameter twice as big and the count falls by a constant factor. On a log-log plot the counts are a straight line, or a few straight segments joined together.</p>
<p>That regularity is not only for show. Planetary scientists count craters on a patch of surface to estimate how old it is: the more craters, the longer it has been exposed. The counting method is calibrated with rock samples from the Apollo missions, whose ages were measured in the laboratory.</p>
<p>Is it a fractal? Partly. A power law of sizes with no typical size is scale-free, like a fractal. But the set of craters is not a fractal object, because the craters are discs scattered on a plane: their dimension is 2. The "self-similarity" is in how many craters there are at each size.</p>
<p>There is one more twist. On very old surfaces, small craters are so numerous that new ones destroy older ones as fast as they form. The count of small craters then stops following the steep production law and follows a shallower line, with a cumulative slope of about −2. This is called equilibrium or saturation, and it is a statement about geometry: you cannot fit more than a certain number of small circles on a plane without overlap.</p>
<p>The animation lets craters fall at random with a power-law size distribution that you set. With overlap-erasing switched on, each new crater destroys smaller ones under it, and you can watch the small-crater counts bend toward the −2 line. With it off, you keep the production slope.</p>`,
claim: `<p>Claims: (1) the production function of lunar craters is a (piecewise) power law of cumulative number versus diameter, <span class="m">N(&gt;D) ∝ D<sup>−b</sup></span>, with <span class="m">b</span> larger than 2 for small craters; (2) surfaces saturate: small craters reach an equilibrium in which the cumulative slope is about −2 and the areal density is a few percent of geometric saturation (Gault 1970); (3) counts at larger sizes where equilibrium has not been reached are used for age dating with a calibrated production function (Neukum et al. 2001).</p>`,
math: `<h3>Cumulative size distribution</h3>
<p>Let <span class="m">N(&gt;D)</span> be the number of craters with diameter greater than <span class="m">D</span> per unit area. For a power-law production function <span class="m">N<sub>p</sub>(&gt;D) = K t D<sup>−b</sup></span> after an exposure time <span class="m">t</span>. The density per diameter is <span class="m">n(D) = bKt D<sup>−b−1</sup></span>. The fraction of the surface covered by craters of diameters in <span class="m">[D, 2D]</span> is proportional to <span class="m">D<sup>2−b</sup></span> (area <span class="m">πD²/4</span> times <span class="m">D<sup>−b</sup></span>). For <span class="m">b &gt; 2</span> the small craters dominate the coverage, and for <span class="m">b &lt; 2</span> the large ones do.</p>
<h3>Geometric saturation and equilibrium</h3>
<p>Geometric saturation is the density at which craters just touch in a hexagonal-like packing: <span class="m">N<sub>gs</sub>(&gt;D) = 1.54 D<sup>−2</sup></span> per unit area (Gault 1970). Take a production with <span class="m">b &gt; 2</span> and let a crater of diameter <span class="m">d</span> be destroyed when a later crater of diameter <span class="m">D &gt; d</span> lands with its centre within a distance of order <span class="m">D/2</span>. The destruction rate for diameter <span class="m">d</span> is the production rate of larger craters times their area:</p>
<div class="eq">λ(d) ∝ ∫<sub>D&gt;d</sub> D<sup>−b−1</sup> D² dD ∝ d<sup>2−b</sup>,</div>
<p>so the lifetime of a crater of size <span class="m">d</span> is <span class="m">τ(d) ∝ d<sup>b−2</sup></span> and the steady-state density per diameter is <span class="m">n<sub>eq</sub>(d) ∼ production rate × lifetime ∝ d<sup>−b−1</sup> d<sup>b−2</sup> = d<sup>−3</sup></span>, i.e. a cumulative slope of exactly <span class="m">−2</span>, independent of <span class="m">b</span>. Equilibrium holds below the diameter at which the age of the surface equals the lifetime <span class="m">τ(d)</span>. For <span class="m">b ≤ 2</span> large craters dominate destruction for all <span class="m">d</span> and the shape does not change. This is the simple argument behind the slope of −2 found in observations; real equilibrium is more complex (degradation by many small impacts, ejecta, regolith) and the observed level is a few percent of geometric saturation (see Xiao and Werner 2015 for a recent review of lunar crater equilibrium).</p>
<h3>Dimension</h3>
<p>The cumulative number scales as <span class="m">D<sup>−b</sup></span>, which has the same form as Mandelbrot's number-size rule for fractal sets (the exponent plays the role of a dimension), but a set of non-overlapping discs filling a plane has dimension 2 by box counting. So the craters are statistically scale-free in their sizes and a dimension from the exponent is not the dimension of a set.</p>`,
sim: `<p>A <b>model</b> surface of about 200 × 200 model pixels (drawn at three times the size in the square panel). Each frame a few craters land at uniformly random positions, with diameters drawn from <span class="m">N(&gt;D) ∝ D<sup>−b</sup></span> between 3 and 50 model pixels (the production slope <span class="m">b</span> is your control). With <b>Erase</b> on (default), a new crater destroys any existing crater of smaller diameter whose centre lies within the new crater's radius (a rough version of ejecta blanketing and overlap); with it off, craters are never destroyed. Craters are drawn as shaded rings, with the newest on top. The inset plots the cumulative number of surviving craters larger than <span class="m">d</span> (log-log) with dashed lines of slope <span class="m">−b</span> (production) and <span class="m">−2</span> (equilibrium) for reference. The fitted slope uses diameters from 4.5 to 22 model pixels. About 45 impacts land per frame and the run stops after 60,000 impacts (many more impacts than craters survive, which is the point).</p>`,
caveats: `<p>The simulation is a toy with a one-line erasure rule. It reproduces the logic that gives an equilibrium slope of −2 for <span class="m">b &gt; 2</span>, but real craters are not circles of one size class, the destruction depends on the depth of craters and on the ejecta thickness, and production has been non-constant over time (the Late Heavy Bombardment is debated). The production function of the Moon, in practice, is a polynomial fit to measured data (Neukum et al. 2001), with a changing slope. Sizes in the simulation have no physical scale. Do not read exponents here as lunar values.</p>`,
frontier: `<p>Current work refines production functions with high-resolution orbital images (Lunar Reconnaissance Orbiter), studies the role of secondary craters and of degradation in equilibrium, and improves age uncertainty estimates for partially resurfaced terrain (Michael and Neukum 2010). Calibration of the Martian and outer Solar System chronologies from the lunar one is a continuing source of debate.</p>`,
build: `<p>Download crater catalogue data for a lunar region (for example the Robbins catalogue) and compute the cumulative size-frequency curve. Overlay the Neukum production function for several ages, find the diameter where the data bend to the −2 line, and use it to estimate the surface age. Try it on a mare and on a highland region, and compare.</p>`,
uses: `<p>Verifiable use: <b>planetary surface dating</b>. Crater size-frequency distributions on the Moon, Mars, Mercury and asteroids are used to estimate the age of surfaces, calibrated with radiometric ages of Apollo and Luna samples (Neukum et al. 2001; Michael and Neukum 2010). The approach relies on the power-law size distribution and on knowing where saturation sets in; it does not rely on a fractal dimension of the crater set.</p>`
},
sources: [
 { t: "D. E. Gault, Saturation and equilibrium conditions for impact cratering on the lunar surface: criteria and implications, Radio Sci. 5 (1970) 273–291." },
 { t: "G. Neukum, B. A. Ivanov, W. K. Hartmann, Cratering records in the inner solar system in relation to the lunar reference system, Space Sci. Rev. 96 (2001) 55–86." },
 { t: "G. G. Michael, G. Neukum, Planetary surface dating from crater size–frequency distribution measurements: partial resurfacing events and statistical age uncertainty, Earth Planet. Sci. Lett. 294 (2010) 223–229." },
 { t: "Z. Xiao, S. C. Werner, Size-frequency distribution of crater populations in equilibrium on the Moon, J. Geophys. Res. Planets 120 (2015) 2277–2292." },
 { t: "H. J. Melosh, Planetary Surface Processes, Cambridge University Press (2011)." }
],
controls: [
 { k: "b", label: "Production slope b", min: 1.5, max: 3.5, step: 0.25, v: 3 },
 { k: "erase", label: "Erase", options: ["Overlap erases smaller craters", "Never erased"], v: "Overlap erases smaller craters" }
],
tour: { k: "erase" },
sim: {
 init(S) {
  const d = S.data; d.c = []; d.total = 0; d.sc = 3; d.A = Math.floor(Math.min(S.W * 0.58, S.H - 8) / 3); d.dmin = 3; d.dmax = 50; d.seed0 = S.rand() * 1000;
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, A = d.A, b = p.b, erase = p.erase.charAt(0) === 'O';
  for (let k = 0; k < 45 && d.total < 60000; k++) {
   const u = S.rand(), D = Math.pow(Math.pow(d.dmin, -b) - u * (Math.pow(d.dmin, -b) - Math.pow(d.dmax, -b)), -1 / b);
   const x = S.rand() * A, y = S.rand() * A; d.total++;
   if (erase) { const R = D / 2; for (let i = d.c.length - 1; i >= 0; i--) { const q = d.c[i]; if (q.D < D && (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y) < R * R) { d.c[i] = d.c[d.c.length - 1]; d.c.pop(); } } }
   d.c.push({ x, y, D, t: d.total });
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(4, 4); ctx.scale(d.sc, d.sc); ctx.beginPath(); ctx.rect(0, 0, A, A); ctx.clip();
  ctx.fillStyle = '#6a6862'; ctx.fillRect(0, 0, A, A);
  const cs = d.c;
  for (const q of cs) { const r = q.D / 2; if (q.D > 6) { ctx.fillStyle = 'rgba(70,68,64,.9)'; ctx.beginPath(); ctx.arc(q.x, q.y, r, 0, 6.2832); ctx.fill(); } ctx.strokeStyle = 'rgba(205,200,190,.85)'; ctx.lineWidth = Math.max(0.8, r * 0.12); ctx.beginPath(); ctx.arc(q.x - r * 0.04, q.y - r * 0.04, r, 0, 6.2832); ctx.stroke(); }
  ctx.restore();
  U.text(ctx, d.c.length + ' craters on the surface (' + d.total + ' impacts)', 12, 22, { color: '#fff', size: 12 });
  const ds = d.c.map(q => q.D).sort((u1, v1) => v1 - u1), n = ds.length;
  const rx = A * d.sc + 56, rw = W - rx - 14, ry = 36, rh = H * 0.55;
  const x0 = Math.log10(d.dmin) - 0.05, x1 = Math.log10(d.dmax) + 0.05, ymax = Math.log10(Math.max(100, d.total * 0.4));
  const P = U.plot(ctx, rx, ry, rw, rh, [x0, x1], [0, ymax], { xl: 'log10 diameter (model pixels)', yl: 'log10 number larger than D', title: 'surviving craters larger than D' });
  ctx.fillStyle = '#8fd3ff'; const stp = Math.max(1, Math.floor(n / 150)); for (let i = 0; i < n; i += stp) { ctx.beginPath(); ctx.arc(P.X(Math.log10(ds[i])), P.Y(Math.log10(i + 1)), 2.2, 0, 7); ctx.fill(); }
  // reference lines anchored at D=45 count
  let c45 = ds.filter(v => v > 15).length; if (c45 < 1) c45 = 1; const ly = Math.log10(c45), lx = Math.log10(15);
  [[-b, '#f2994a', 'production −' + b], [-2, '#8be0c0', 'equilibrium −2']].forEach(([s, col, lab]) => { ctx.setLineDash([5, 4]); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P.X(x0), P.Y(ly + s * (x0 - lx))); ctx.lineTo(P.X(x1), P.Y(ly + s * (x1 - lx))); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = col; ctx.font = '11px Arial'; ctx.fillText(lab, rx + rw - 100, s === -2 ? ry + 50 : ry + 28); });
  const xs = [], ys = []; for (let i = 0; i < n; i++) if (ds[i] >= 4.5 && ds[i] <= 15) { xs.push(Math.log10(ds[i])); ys.push(Math.log10(i + 1)); }
  const sl = xs.length > 15 ? U.slope(xs, ys) : NaN;
  let cov = 0; for (const q of d.c) cov += Math.PI * q.D * q.D / 4; const sat = cov / (A * A);
  U.text(ctx, 'fitted slope (4.5–15 px) ' + (isNaN(sl) ? '...' : sl.toFixed(2)), rx, ry + rh + 36, { color: '#fff', size: 12 });
  U.text(ctx, 'area covered by craters: ' + (sat * 100).toFixed(0) + '% (overlaps counted twice)', rx, ry + rh + 54, { color: 'rgba(255,255,255,.7)', size: 12 });
  S.say('Model craters, production slope −' + b.toFixed(2) + (erase ? ', smaller craters erased by overlap' : ', no erasure') + '. Measured slope of survivors ' + (isNaN(sl) ? '...' : sl.toFixed(2)) + ' for diameters of 4.5–15 model pixels. With erasure and b > 2 the small-crater slope tends to −2 (equilibrium); without it, it stays at −b. A toy model, not lunar data.');
  if (d.total >= 60000) return false;
 }
}
});
