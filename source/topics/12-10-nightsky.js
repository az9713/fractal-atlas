ATLAS.topic({
id: "12.10",
title: "Why the night sky is dark: a fractal answer that was not the answer",
hook: "If stars fill an endless, even universe, every line of sight ends on one, and the night sky should blaze. A clustered, fractal arrangement of stars can fix that on paper. The real reason the sky is dark is different.",
verdict: { answer: "no", text: "A hierarchical (fractal) distribution with dimension below 2 would make the night sky dark even in an infinite universe (Charlier 1908; Mandelbrot 1982). But galaxy surveys show that on scales above roughly 70 Mpc/h the matter is smooth, with the count of galaxies in a sphere growing as the cube of the radius to within about 1 percent (Scrimgeour et al. 2012). The accepted answer to the dark sky is that the universe and its stars have finite ages (Harrison; Wesson 1991), with expansion a smaller effect." },
status: "mixed",
statusNote: "The geometry of the argument is a theorem about idealised star distributions; as an explanation of the real dark sky it is ruled out by observed large-scale homogeneity. The simulation is an artificial cascade with chosen dimension, not a map of real stars.",
dim: null,
tags: ["Olbers' paradox", "Charlier", "hierarchical cosmology", "mass-radius", "dark sky"],
kin: ["12.9", "12.1", "1.1"],
sections: {
plain: `<p>Why is the sky dark at night? The question sounds childish, but astronomers puzzled over it for centuries. Suppose the universe is infinite and filled evenly with stars like our Sun. Then in any direction you look, your line of sight must eventually hit the surface of a star, and the whole sky should shine as bright as a star's surface. The paradox is usually named after Heinrich Olbers, who discussed it in 1823.</p>
<p>The arithmetic is simple. A star twice as far away looks four times fainter. But in a shell twice as far away there are four times as many stars, so each shell adds the same amount of light, and an endless number of shells adds up to an endless amount.</p>
<p>In 1908 the Swedish astronomer Carl Charlier noticed a loophole. If stars were not spread evenly but clumped into clusters of clusters of clusters, in a hierarchy, then the number of stars in a shell would grow more slowly than four times when the distance doubles. If it grows slower than that, the light added by each shell shrinks, the total stays finite, and the sky can be dark even in an endless universe. Benoit Mandelbrot later described such a distribution as a fractal dust, with a fractal dimension below 2.</p>
<p>It is an elegant idea, and it is not what actually happens. Galaxy surveys show that the universe is smooth on large scales. The real explanation is that stars have only been shining for a finite time, and the universe is only about 14 billion years old, so light from stars beyond a certain distance has not reached us yet. Expansion, which stretches and dims light, helps by a smaller amount.</p>
<p>The animation builds an artificial clustered star field with a dimension you can set, shows the sky as seen from one star, and measures how much light each distance shell contributes.</p>`,
claim: `<p>Claims: (1) for a set of sources with mass-radius dimension <span class="m">D</span>, the light received from sources in a shell at distance <span class="m">R</span> scales as <span class="m">R<sup>D−2</sup></span>, so the total converges if <span class="m">D &lt; 2</span> (Charlier; Mandelbrot); (2) observed galaxies do not have <span class="m">D &lt; 2</span> on large scales, as the distribution is homogeneous above about 70 Mpc/h (Scrimgeour et al. 2012); (3) the standard resolution of the dark-sky puzzle is the finite age of stars and of the universe, with expansion a smaller effect.</p>`,
math: `<h3>The argument</h3>
<p>Let <span class="m">N(&lt;R) ∝ R<sup>D</sup></span> be the number of sources within distance <span class="m">R</span> of a typical source (mass-radius relation, as in the plate on cauliflower). Each source of luminosity <span class="m">L</span> delivers flux <span class="m">L / (4π r<sup>2</sup>)</span>. The flux from sources in the logarithmic shell <span class="m">R &lt; r &lt; 2R</span> is then <span class="m">∝ N(R) / R<sup>2</sup> ∝ R<sup>D−2</sup></span>. For uniform matter, <span class="m">D = 3</span> and every doubling of the distance adds more light (<span class="m">∝ R</span>): the total diverges. For <span class="m">D = 2</span>, each shell adds the same light and the sum diverges slowly (logarithmically). For <span class="m">D &lt; 2</span> the shell contributions decrease as a power law and the total converges.</p>
<p>(Sources are also blocked by nearer ones, which already limits the sky to at most the brightness of a stellar surface, but that is still enormously brighter than the real night sky.)</p>
<h3>Why it fails for the real universe</h3>
<p>Scrimgeour and co-workers (2012) measured the galaxy count in spheres in the WiggleZ survey. They found that the count scales as <span class="m">r<sup>3</sup></span> to within 1 percent beyond a homogeneity scale of about 70 to 80 Mpc/h (the value depends on redshift), and could exclude a fractal dimension below 2.97 for scales from about 80 to 300 Mpc/h at 99.99 percent confidence. On smaller scales, galaxies do cluster. Hogg and co-workers (2005) examined the same question with luminous red galaxies.</p>
<h3>The accepted resolution</h3>
<p>Edward Harrison's analysis, followed by Paul Wesson's calculations (1991), says that the light of stars accumulates only over their lifetimes, and the sky is dark mainly because the universe has not existed long enough to fill space with starlight at the brightness of a stellar surface. Overduin and Wesson summarise that expansion reduces the brightness by only a factor of about 0.6 ± 0.1 compared with a static universe of the same age, so age is the principal effect.</p>`,
sim: `<p>The star field is a random hierarchical cascade: a point is replaced by a few points scattered in a sphere, each of which is replaced in turn by a few points in a smaller sphere, and so on for several levels. The average number of children per level is chosen to give the <b>Fractal dimension D</b> you select (1.0 to 2.6); the field has 15,000 to 30,000 points. The top picture is the sky seen from one of the points, with longitude and latitude unrolled into a rectangle that drifts as the sky turns. Brighter dots are nearer stars (on a log scale). <b>Look-out depth</b> sets how far out we draw stars. The graph on the right averages 15 observers and shows, for each distance bin, the total starlight arriving from that distance on a log-log graph. The measured slope is compared with the prediction <span class="m">D − 2</span>.</p>`,
caveats: `<p>The cascade is a particular kind of fractal; real clustered matter is not a perfect hierarchy. Fits are affected by the finite number of levels, and above about <span class="m">D = 2.4</span> the measured slope falls below the prediction because there are too few levels. The model is purely geometric: no stellar lifetime, no expansion, no redshift, no absorption. It demonstrates Charlier's loophole and nothing about the real universe. Real galaxies are clustered with a dimension below 3 on small scales but smooth on large ones, so the argument does not rescue an infinite static universe.</p>`,
frontier: `<p>Cosmologists test homogeneity with ever larger surveys and with different statistics, and use the extragalactic background light, the total starlight from all galaxies, as a measurable quantity. Tests of whether the universe is smooth on large scales remain a live topic because the standard cosmology depends on it.</p>`,
build: `<p>Generate your own Charlier universe with a chosen dimension. Measure the mass in spheres around many sources to recover <span class="m">D</span>, then compute the starlight per distance shell. Check that its slope is <span class="m">D − 2</span>. Then add a finite lifetime: let only stars closer than <span class="m">c t</span> contribute, and see how the sky brightness grows with the age <span class="m">t</span>.</p>`,
uses: `<p>No established practical use for the fractal star-field idea. The conceptual tools (counts in spheres, correlation dimension) are used in practice to test galaxy surveys for homogeneity, and the measured extragalactic background light is used to study the history of star formation.</p>`
},
sources: [
 { t: "B. B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982), chapters on the distribution of galaxies." },
 { t: "E. R. Harrison, Darkness at Night: A Riddle of the Universe, Harvard University Press (1987)." },
 { t: "P. S. Wesson, Olbers' paradox and the spectral intensity of the extragalactic background light, Astrophys. J. 367 (1991) 399–406.", u: "https://ui.adsabs.harvard.edu/abs/1991ApJ...367..399W/abstract" },
 { t: "J. M. Overduin, P. S. Wesson, Dark matter and background light, Phys. Rep. 402 (2004) 267–406 (arXiv:astro-ph/0407207).", u: "https://arxiv.org/abs/astro-ph/0407207" },
 { t: "M. Scrimgeour et al., The WiggleZ Dark Energy Survey: the transition to large-scale cosmic homogeneity, Mon. Not. R. Astron. Soc. 425 (2012) 116–134.", u: "https://arxiv.org/abs/1205.6812" },
 { t: "D. W. Hogg, D. J. Eisenstein, M. R. Blanton, et al., Cosmic homogeneity demonstrated with luminous red galaxies, Astrophys. J. 624 (2005) 54–58." }
],
controls: [
 { k: "D", label: "Fractal dimension D", min: 1, max: 2.6, step: 0.2, v: 1.6 },
 { k: "depth", label: "Look-out depth", min: 0.3, max: 1, step: 0.1, v: 0.7 }
],
sim: {
 init(S) { S.data.D = -1; S.data.buf = S.U.buffer(288, 144); },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, rnd = S.rand;
  if (p.D !== d.D) {
   d.D = p.D; const lam = 2.2, per = Math.pow(lam, p.D), L = Math.max(3, Math.min(14, Math.round(Math.log(22000) / Math.log(per))));
   let pts = [[0, 0, 0]];
   for (let l = 1; l <= L; l++) {
    const R = Math.pow(lam, L - l + 1), nx = [];
    for (const q of pts) { const n = Math.floor(per + rnd()); for (let k = 0; k < n; k++) { let x, y, z; do { x = rnd() * 2 - 1; y = rnd() * 2 - 1; z = rnd() * 2 - 1; } while (x * x + y * y + z * z > 1); nx.push([q[0] + x * R, q[1] + y * R, q[2] + z * R]); } }
    pts = nx; if (pts.length > 40000) { pts.length = 40000; break; }
   }
   d.pts = pts; d.L = L; d.lam = lam;
   const nb = 14, lo = Math.log(1.5), hi = Math.log(Math.pow(lam, L - 1)), F = new Float64Array(nb), NO = 15; d.lo = lo; d.hi = hi; d.nb = nb;
   d.obs = [];
   for (let k = 0; k < NO; k++) {
    const o = pts[(rnd() * pts.length) | 0]; if (k === 0) d.o = o;
    for (const q of pts) { const dx = q[0] - o[0], dy = q[1] - o[1], dz = q[2] - o[2], r = Math.sqrt(dx * dx + dy * dy + dz * dz); if (r <= 0) continue; const b = Math.floor((Math.log(r) - lo) / (hi - lo) * nb); if (b >= 0 && b < nb) F[b] += 1 / (r * r); }
   }
   d.xs = []; d.ys = [];
   for (let b = 0; b < nb; b++) if (F[b] > 0) { d.xs.push((lo + (b + 0.5) * (hi - lo) / nb) / Math.LN10); d.ys.push(Math.log10(F[b] / NO)); }
   const fx = d.xs.slice(1, -1), fy = d.ys.slice(1, -1); d.sl = fx.length > 3 ? U.slope(fx, fy) : NaN; d.fx = fx; d.fy = fy;
   const n = pts.length, lon = new Float32Array(n), lat = new Float32Array(n), r2 = new Float32Array(n); let m = 0;
   for (const q of pts) { const dx = q[0] - d.o[0], dy = q[1] - d.o[1], dz = q[2] - d.o[2], r = Math.sqrt(dx * dx + dy * dy + dz * dz); if (r <= 0) continue; lon[m] = Math.atan2(dy, dx); lat[m] = Math.asin(dz / r); r2[m] = r; m++; }
   d.lon = lon; d.lat = lat; d.rr = r2; d.m = m;
  }
  const Rmax = Math.exp(d.lo + (d.hi - d.lo) * p.depth), Bf = d.buf, B = Bf.data, BW = 288, BH = 144, rot = S.t * 0.35;
  B.fill(0); for (let i = 3; i < B.length; i += 4) B[i] = 255;
  let vis = 0; const lf0 = Math.log10(1 / (Rmax * Rmax));
  for (let i = 0; i < d.m; i++) {
   const r = d.rr[i]; if (r > Rmax) continue; vis++;
   let lo = d.lon[i] + rot; lo = ((lo + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
   const x = (lo / (2 * Math.PI) * BW) | 0, y = ((0.5 - d.lat[i] / Math.PI) * (BH - 1)) | 0;
   const b = Math.max(0.25, Math.min(1, (Math.log10(1 / (r * r)) - lf0) / 3.2)), v = 60 + 195 * b, k = (y * BW + x) * 4;
   B[k] = Math.max(B[k], v); B[k + 1] = Math.max(B[k + 1], v); B[k + 2] = Math.max(B[k + 2], v * 0.9);
   if (b > 0.7 && x < BW - 1 && y < BH - 1) { const k2 = k + 4, k3 = k + BW * 4; B[k2] = Math.max(B[k2], v * 0.7); B[k2 + 1] = B[k2]; B[k2 + 2] = B[k2] * 0.9; B[k3] = Math.max(B[k3], v * 0.7); B[k3 + 1] = B[k3]; B[k3 + 2] = B[k3] * 0.9; }
  }
  Bf.put(); ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sw = W * 0.52, sh = sw / 2;
  ctx.imageSmoothingEnabled = true; ctx.drawImage(Bf.canvas, 8, 30, sw, sh);
  U.text(ctx, 'the whole sky from one star, unrolled (' + vis + ' stars shown); brighter dot = nearer star', 10, 18, { color: '#fff', size: 12 });
  U.text(ctx, 'sideways: direction round the sky; up-down: up or down from the horizon', 10, 30 + sh + 16, { color: 'rgba(255,255,255,.7)', size: 11 });
  const rx = sw + 70, rw = W - rx - 16, ry = 34, rh = H * 0.5;
  const ymin = Math.min(...d.ys) - 0.4, ymax = Math.max(...d.ys) + 0.4;
  const P = U.plot(ctx, rx, ry, rw, rh, [d.lo / Math.LN10, d.hi / Math.LN10], [ymin, ymax], { xl: 'log10 distance R (model units)', yl: 'log10 starlight from distance R to 2R', title: 'light added by each distance shell' });
  ctx.fillStyle = '#8fd3ff'; for (let i = 0; i < d.xs.length; i++) { ctx.beginPath(); ctx.arc(P.X(d.xs[i]), P.Y(d.ys[i]), 3, 0, 7); ctx.fill(); }
  if (!isNaN(d.sl)) {
   const xm = d.fx.reduce((a, b) => a + b) / d.fx.length, ym = d.fy.reduce((a, b) => a + b) / d.fy.length, x0 = d.fx[0], x1 = d.fx[d.fx.length - 1];
   ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P.X(x0), P.Y(ym + d.sl * (x0 - xm))); ctx.lineTo(P.X(x1), P.Y(ym + d.sl * (x1 - xm))); ctx.stroke();
   ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(P.X(x0), P.Y(ym + (p.D - 2) * (x0 - xm))); ctx.lineTo(P.X(x1), P.Y(ym + (p.D - 2) * (x1 - xm))); ctx.stroke(); ctx.setLineDash([]);
  }
  const lx = Math.log10(Rmax); ctx.strokeStyle = '#6fcf97'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P.X(lx), P.Y(ymin)); ctx.lineTo(P.X(lx), P.Y(ymax)); ctx.stroke();
  U.text(ctx, 'measured slope ' + (isNaN(d.sl) ? '...' : d.sl.toFixed(2)) + ' (orange)   prediction D - 2 = ' + (p.D - 2).toFixed(2) + ' (dashed)', rx, ry + rh + 36, { color: '#fff', size: 12 });
  U.text(ctx, 'green line: how far we look. Below slope 0 the total light converges.', rx, ry + rh + 54, { color: 'rgba(255,255,255,.7)', size: 12 });
  S.say('Artificial fractal star field, D = ' + p.D + ', ' + vis + ' stars shown. Measured slope of starlight per distance shell ' + (isNaN(d.sl) ? '...' : d.sl.toFixed(2)) + ' versus predicted D - 2 = ' + (p.D - 2).toFixed(2) + ' (averaged over 15 stars). Real galaxies are smooth (D = 3) beyond about 70 Mpc/h (Scrimgeour et al. 2012), so this is not why the real sky is dark.');
 }
}
});
