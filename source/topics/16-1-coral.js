ATLAS.topic({
id: "16.1",
title: "Branching corals",
hook: "A staghorn coral looks like a tree made of stone. A model in which each growing tip competes for food drifting in from the water produces the same branching. How fractal is a reef, and what is it worth to measure it?",
verdict: { answer: "partly", text: "Branching coral colonies are well modelled by diffusion-limited growth (Kaandorp et al. 2005), a process that makes fractal clusters in theory. But I found no published measurement of a scaling range for a single colony. What has been measured is the roughness of whole reef surfaces from lidar: a surface dimension between 2.28 and 2.61 at scales from 1 m up to hundreds of metres (Zawada and Brock 2009)." },
status: "empirical",
statusNote: "Reef-surface fractal dimensions are measured from lidar and sonar; the diffusion-limited growth model reproduces the form of one species (Madracis mirabilis) but a fractal dimension of individual colonies is not established in the sources I could verify.",
dim: { value: 2.4, lo: 2.28, hi: 2.61, approx: true, text: "Surface (variation-method) dimension of reef topography measured from 1 m lidar over a 5 km by 5 km area of the northern Florida Keys: about 2.35 on smooth patch reefs, about 2.5 on rough knoll-shaped reefs, 2.28 to 2.61 overall (Zawada and Brock 2009). This describes the seabed relief, not a single coral colony. For reference a flat surface is 2 and a space-filling one is 3." },
tags: ["coral", "reef rugosity", "diffusion-limited growth", "roughness", "accretive growth"],
kin: ["3.2", "17.1", "11.7"],
sections: {
plain: `<p>A branching coral is a colony of thousands of tiny animals (polyps) that deposit a limestone skeleton and live off sunlight-fed algae and plankton carried in by the water. A branch tip sticks out into fresh water and gets more food than the sheltered crotch between two branches. So tips grow faster, the colony branches, and the sheltered parts stay small. This is the same competition that makes a snowflake or a mineral dendrite branch, and physicists call it diffusion-limited growth.</p>
<p>Jaap Kaandorp and colleagues built a computer model on exactly this rule, with food supplied by diffusion, and compared it with CT scans of the coral <i>Madracis mirabilis</i>. The simulated colonies were hard to tell from real ones, and the branch spacing agreed. In faster flow, real corals are more compact and in slower flow more open, which the model also captures.</p>
<p>Is a reef then a fractal? Over a limited range, partly. Divers measure the roughness of a reef with a chain laid along the seabed: the chain's length divided by the straight distance is the <i>rugosity</i>. Flat sand gives 1, a complex reef gives 2 or more. Lidar and sonar maps allow a fractal roughness measure instead, which was found to vary between about 2.3 and 2.6 over a 5 km stretch of reef. That is a measured, useful number. It is not the same as showing that a single coral colony is a fractal over many scales, which, as far as I could verify, nobody has done.</p>
<p>The animation grows a model coral cross-section and measures its dimension while it grows. Make the food supply less diffusion-limited and the colony becomes a compact blob.</p>`,
claim: `<p>Two separate claims are in play. (1) Growth form: branching of phototrophic corals can arise from accretive growth limited by diffusion of a dissolved nutrient (dissolved inorganic carbon) around a colony, which also generates a stagnant, diffusion-dominated region inside the colony (Kaandorp, Sloot, Merks, Bak, Vermeij and Maier, 2005). (2) Reef roughness: the surface of a reef, as seen in a digital elevation model, has a fractal dimension that depends on the type of reef, ranging from 2.28 to 2.61 in the northern Florida Keys (Zawada and Brock 2009) and from 2.0 on mostly hard-bottom seabed to 2.5 where coral cover is high around Navassa Island (Zawada, Piniak and Hearn 2010).</p>
<p>Neither claim says that a colony is a mathematical fractal. The first is a growth mechanism, the second a roughness descriptor over the range of scales the data resolve.</p>`,
math: `<h3>Diffusion-limited growth</h3>
<p>Let a nutrient concentration <span class="m">c</span> obey the steady diffusion equation outside a colony,</p>
<div class="eq">∇²c = 0, c = c<sub>∞</sub> far away, c = 0 on the absorbing surface.</div>
<p>In the accretive model, the surface advances along its normal at a speed proportional to the local flux <span class="m">∂c/∂n</span> (Kaandorp et al. 2005 use a linear relation between the thickness of the new layer and the absorbed nutrient). A bump that protrudes sees steeper gradients and grows faster, so a flat front is unstable (the Mullins–Sekerka instability). Because the equation is Laplace's, this is Laplacian growth, and its stochastic cousin diffusion-limited aggregation (DLA, plate 3.2) produces random branched clusters.</p>
<h3>Measuring dimension</h3>
<p>For a planar cluster, count the squares <span class="m">N(ε)</span> of side <span class="m">ε</span> that contain part of it. If</p>
<div class="eq">N(ε) ∝ ε<sup>−D</sup> over a range of ε,</div>
<p>the box dimension is <span class="m">D</span>. Off-lattice DLA in the plane has <span class="m">D ≈ 1.71</span> (Witten and Sander 1981, estimated by simulation; there is no rigorous proof, see plate 3.2). Where the supply is not purely diffusive, because flow mixes nutrient to the surface, the growth rule is less selective and the cluster is more compact, with <span class="m">D</span> approaching 2 in the plane.</p>
<h3>Rugosity and surface dimension</h3>
<p>The chain rugosity along a transect is <span class="m">R = L<sub>chain</sub> / L<sub>horizontal</sub> ≥ 1</span>. It depends on the chain link size, so it is a single-scale quantity. The fractal surface dimension <span class="m">D<sub>S</sub> ∈ [2, 3]</span> instead uses how the height range in a window of size <span class="m">ε</span> grows with <span class="m">ε</span>. Zawada and Brock estimated it with the variation method of Dubuc et al. (1989) over scales from 1 m to hundreds of metres. If a transect has dimension <span class="m">D<sub>T</sub></span>, an isotropic surface has <span class="m">D<sub>S</sub> = D<sub>T</sub> + 1</span> (Zawada et al. 2010 report both: transects 1.0 to 1.7, surfaces 2.0 to 2.5).</p>`,
sim: `<p>A two-dimensional cross-section of coral growth on a 180 by 130 lattice. Random walkers are released above the colony and diffuse; a walker that touches the colony sticks with probability <b>Uptake probability</b> and then becomes skeleton (coloured by age, old to young). A walker that reaches the seabed disappears, so colonies compete for the walkers, and several seeds make several colonies. With uptake 1 this is classical DLA. With low uptake a walker visits the whole surface before sticking, so the growth rule is no longer tip-selective, which stands in for faster flow mixing nutrient into the crevices.</p>
<p>The right panel box-counts the colony at sizes 2, 4, 8, 16 and 32 cells and fits the slope (updated every 20 frames), and prints the rugosity of the top profile of the structure (profile length divided by width, flat seabed = 1). The colony is only a cluster of at most a few thousand cells, so the fit covers about one decade: it is a model measurement, not coral data.</p>`,
caveats: `<p>The Kaandorp model matched one species (<i>Madracis mirabilis</i>) with a branch spacing that is regular, which a DLA cluster does not have: real colonies have a characteristic spacing set by polyp size and the boundary layer, so they are not scale-free below the branch spacing. I could not find a peer-reviewed measurement of the box-counting dimension of a coral colony with its scaling range. The Zawada surface dimensions depend on the estimator (variation method), the resolution (1 m lidar, 1 m sonar DEM) and the window size (440 m in the 2010 study); they do not resolve colonies. Rugosity is not a fractal dimension.</p>`,
frontier: `<p>Current work couples accretive growth to full flow-and-transport simulations, so that morphology responds to current speed and light; and uses structure-from-motion photogrammetry of reefs to measure 3-D roughness at centimetre scale, where fractal and rugosity measures can be compared on the same reef. The question of how much the loss of branching Acropora corals flattens a reef (Alvarez-Filip et al. 2009) is a direct application of structural complexity measurement.</p>`,
build: `<p>Take 20 photographs of a reef transect (or any rough surface such as bark or a crumpled foil) at known scale. Estimate chain rugosity from the height profile at three link sizes, and a variation-method dimension over the same range. You will see that rugosity changes with the link size while the dimension summarises how it changes: that is the whole point of the fractal measure.</p>`,
uses: `<p>Real, but mostly of the roughness idea, not the fractal claim. Reef structural complexity is measured with the chain rugosity index and tracked as a reef-health indicator. Alvarez-Filip et al. (2009) pooled 464 rugosity records from 200 Caribbean reefs between 1969 and 2008 and found that the average rugosity fell from about 2.5 to about 1.2 (the proportion of reefs with rugosity above 2 fell from about 45% to about 2%), which tracks the loss of branching corals and has consequences for fish habitat. The fractal surface dimension is used in research to map roughness over whole reefscapes from lidar and sonar (Zawada and Brock 2009; Zawada et al. 2010), as a proxy for habitat complexity and for parameterising hydrodynamic models. I did not find a regulatory standard that specifies a fractal dimension.</p>`
},
sources: [
 { t: "J. A. Kaandorp, P. M. A. Sloot, R. M. H. Merks, R. P. M. Bak, M. J. A. Vermeij, C. Maier, Morphogenesis of the branching reef coral Madracis mirabilis, Proc. R. Soc. B 272 (2005) 127–133.", u: "https://doi.org/10.1098/rspb.2004.2934" },
 { t: "D. G. Zawada, J. C. Brock, A multiscale analysis of coral reef topographic complexity using lidar-derived bathymetry, J. Coastal Res. SI 53 (2009) 6–15.", u: "https://doi.org/10.2112/si53-002.1" },
 { t: "D. G. Zawada, G. A. Piniak, C. J. Hearn, Topographic complexity and roughness of a tropical benthic seascape, Geophys. Res. Lett. 37 (2010) L14604.", u: "https://doi.org/10.1029/2010GL043789" },
 { t: "L. Alvarez-Filip, N. K. Dulvy, J. A. Gill, I. M. Côté, A. R. Watkinson, Flattening of Caribbean coral reefs: region-wide declines in architectural complexity, Proc. R. Soc. B 276 (2009) 3019–3025.", u: "https://doi.org/10.1098/rspb.2009.0339" },
 { t: "T. A. Witten, L. M. Sander, Diffusion-limited aggregation, a kinetic critical phenomenon, Phys. Rev. Lett. 47 (1981) 1400–1403.", u: "https://doi.org/10.1103/PhysRevLett.47.1400" }
],
controls: [
 { k: "p", label: "Uptake probability", min: 0.05, max: 1, step: 0.05, v: 1 },
 { k: "seeds", label: "Colonies on the seabed", min: 1, max: 4, step: 1, v: 2 }
],
sim: {
 init(S) {
  const d = S.data, GW = 180, GH = 130;
  d.GW = GW; d.GH = GH; d.g = new Uint8Array(GW * GH); d.buf = S.U.buffer(GW, GH);
  d.n = 0; d.minY = GH - 2; d.fit = null; d.rug = 1; d.cells = [];
  const b = d.buf; for (let i = 0; i < GW * GH; i++) b.set(i, 16, 20, 34);
  for (let x = 0; x < GW; x++) b.set((GH - 1) * GW + x, 70, 62, 48);
  const ns = S.p.seeds;
  for (let s = 0; s < ns; s++) { const x = Math.floor(GW * (s + 0.5) / ns); d.g[(GH - 2) * GW + x] = 1; b.set((GH - 2) * GW + x, 253, 231, 37); d.n++; }
  d.w = null;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, { GW, GH, g, buf } = d, p = S.p.p;
  const rnd = S.rand;
  const launch = () => { d.w = [Math.floor(rnd() * GW), Math.max(2, d.minY - 10)]; };
  if (!d.w) launch();
  let budget = 26000, wx = d.w[0], wy = d.w[1];
  const ymax = GH - 2;
  while (budget-- > 0) {
   const r = rnd() * 4 | 0;
   if (r === 0) wx = wx + 1 >= GW ? 0 : wx + 1; else if (r === 1) wx = wx - 1 < 0 ? GW - 1 : wx - 1; else if (r === 2) wy++; else wy--;
   if (wy >= GH - 1 || wy < d.minY - 28) { wx = Math.floor(rnd() * GW); wy = Math.max(1, d.minY - 10); continue; }
   if (wy < 0) wy = 0;
   const xl = wx === 0 ? GW - 1 : wx - 1, xr = wx === GW - 1 ? 0 : wx + 1;
   if (g[wy * GW + xl] || g[wy * GW + xr] || g[(wy + 1) * GW + wx] || (wy > 0 && g[(wy - 1) * GW + wx])) {
    if (wy <= ymax && !g[wy * GW + wx] && rnd() < p) {
     g[wy * GW + wx] = 1; d.n++; d.cells.push(wy * GW + wx);
     const c = U.cmap('viridis', 0.15 + 0.8 * Math.min(1, d.n / 3600));
     buf.set(wy * GW + wx, c[0], c[1], c[2]);
     if (wy < d.minY) d.minY = wy;
     wx = Math.floor(rnd() * GW); wy = Math.max(1, d.minY - 10);
    }
   }
  }
  d.w = [wx, wy];
  // measurement
  if (S.n % 20 === 0 && d.n > 30) {
   const xs = [], ys = [];
   for (let k = 1; k <= 5; k++) {
    const s = 1 << k, set = new Set(); const nx = Math.ceil(GW / s);
    for (let y = 0; y < GH - 1; y++) for (let x = 0; x < GW; x++) if (g[y * GW + x]) set.add(Math.floor(y / s) * nx + Math.floor(x / s));
    xs.push(-Math.log2(s)); ys.push(Math.log2(set.size));
   }
   d.fit = { xs, ys, D: -U.slope(xs.map(v => -v), ys) };
   let L = 0, prev = 0;
   for (let x = 0; x < GW; x++) { let h = 0; for (let y = 0; y < GH - 1; y++) if (g[y * GW + x]) { h = GH - 1 - y; break; } if (x) L += Math.hypot(1, h - prev); prev = h; }
   d.rug = L / (GW - 1);
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const ix = 14, iy = 34, iw = W * 0.58, ih = iw * GH / GW;
  buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(buf.canvas, ix, iy, iw, ih); ctx.imageSmoothingEnabled = true;
  U.text(ctx, 'model coral cross-section (seabed at the bottom, food diffuses in from above)', ix, 22, { color: '#fff' });
  U.text(ctx, 'skeleton cells: ' + d.n + '   colour = age', ix, iy + ih + 18, { color: 'rgba(255,255,255,.7)' });
  // plot
  const px = W * 0.7, py = 60, pw = W * 0.26, ph = H * 0.4;
  const P = U.plot(ctx, px, py, pw, ph, [0, 5.4], [0, 13], { xl: 'log2 (1 / box size)', yl: 'log2 (box count)', title: 'box counting' });
  if (d.fit) {
   d.fit.xs.forEach((x, i) => { ctx.fillStyle = '#8fd3ff'; ctx.beginPath(); ctx.arc(P.X(-x), P.Y(d.fit.ys[i]), 3.5, 0, 7); ctx.fill(); });
   { const x0 = d.fit.xs[0], y0 = d.fit.ys[0]; ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P.X(-x0), P.Y(y0)); ctx.lineTo(P.X(-d.fit.xs[4]), P.Y(y0 - d.fit.D * (-d.fit.xs[4] + x0))); ctx.stroke(); }
   U.text(ctx, 'fitted D = ' + d.fit.D.toFixed(2), px + 8, py + ph - 10, { color: '#fff' });
   U.text(ctx, 'top-profile rugosity = ' + d.rug.toFixed(2), px, py + ph + 40, { color: '#fff' });
   S.say('Model colony: measured box dimension ' + d.fit.D.toFixed(2) + ' over about one decade (large DLA clusters in the plane: about 1.71, Witten and Sander 1981; a cluster of a few thousand cells gives a lower value over this short range). Real reef surfaces: 2.28 to 2.61 (Zawada and Brock 2009, lidar, 1 m to hundreds of m). Model rugosity ' + d.rug.toFixed(2) + '; Caribbean reefs fell from about 2.5 to about 1.2 (Alvarez-Filip et al. 2009).');
  } else S.say('Growing the colony...');
  if (d.minY < 6) return false;
 }
}
});
