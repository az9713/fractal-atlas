ATLAS.topic({
id: "20.4",
title: "A drop of ink in water",
hook: "A drop of ink falling into water forms a ring that breaks into droplets, some of which form rings of their own and break again. How many generations does it go through, and is that a fractal?",
verdict: { answer: "no", text: "The published experiments describe a falling drop forming a vortex ring that deforms, develops lobes and breaks into smaller droplets, which can form further rings and break again (Thomson and Newall 1885; Chapman and Critchlow 1967; Residori et al. 2007; Nakajima and Hayashi 2022). That is a cascade of a few generations, not a scale-free object: I found no published fractal dimension of an ink drop; the ring breaks into droplets rather than neatly into smaller rings." },
status: "empirical",
statusNote: "The break-up of a drop into a vortex ring and smaller droplets is documented; calling the result a fractal, or assigning it a dimension, is not supported by any source I could verify. The animation is a cartoon cascade, not a simulation of the fluid.",
dim: null,
tags: ["ink", "vortex ring", "drop", "cascade", "fluid"],
kin: ["20.5", "13.4", "5.1", "7.6"],
sections: {
plain: `<p>Put a drop of ink into a glass of water and watch from the side. The drop does not simply dissolve. It plunges, flattens into a ring (a vortex ring, like a smoke ring), and the ring develops lobes. The lobes can pinch off into smaller blobs of ink, and these in turn can curl into little rings of their own.</p>
<p>A fractal would need that to go on over many scales, with the same pattern at each. In a glass you see at most a few generations; viscosity and diffusion wash out the smaller ones. The people who studied it, from Thomson and Newall in 1885 to the more recent high-speed work, describe the drop breaking into droplets, and I did not find any published count of generations or any dimension for the resulting pattern.</p>
<p>The animation is a cartoon, not physics. It draws a cascade in which each ring spawns <i>m</i> smaller ones, <i>G</i> times, at a spacing ratio you choose, and then measures the box-counting dimension of the final blobs from above. It shows what a fractal reading would look like and how little a short cascade can say.</p>`,
claim: `<p>Thomson and Newall (Proc. R. Soc. Lond. 39, 1885) studied the fall of coloured drops into liquid. Chapman and Critchlow (J. Fluid Mech. 29, 177, 1967) is cited here on vortex rings from falling drops; I did not retrieve its contents. Residori, Buah-Bassuah and Arecchi (Eur. Phys. J. Special Topics 146, 357–374, 2007) and Nakajima and Hayashi (Int. J. Multiphase Flow 153, 104134, 2022) describe the ring breaking into droplets that can break again. I did not extract numerical values from these papers, so none are quoted.</p>`,
math: `<h3>Cascade model</h3>
<p>Generation <span class="m">g</span> has <span class="m">m<sup>g</sup></span> blobs. A blob of generation <span class="m">g</span> sits at distance <span class="m">ρ<sup>g</sup></span> from its parent and spawns <span class="m">m</span> children spaced evenly round it. The final positions form a Cantor-like point set whose similarity dimension is <span class="m">D = ln m / ln(1/ρ)</span> when the copies do not overlap (and at most 2 in the plane), a statement about the model, not about ink.</p>
<h3>Volume</h3>
<p>If ink volume is conserved and each blob splits into <span class="m">m</span> equal droplets, the droplet radius falls by <span class="m">m<sup>−1/3</sup></span> per generation. Counting droplets by volume, the exponent is 3, which is simply the statement that volume is conserved.</p>
<h3>Measurement</h3>
<p>The animation computes the box-counting number <span class="m">N(ε)</span> of the final blob positions for box sizes from 1/4 to 1/64 of the picture width and fits <span class="m">ln N</span> against <span class="m">ln(1/ε)</span>.</p>`,
sim: `<p>Each ring (a circle) spawns <b>m</b> children for <b>G</b> generations (sliders: children per ring, generations), placed at distance proportional to <b>ρ</b>, the spacing ratio. Birth is animated generation by generation and the whole picture slowly turns; after the last generation appears, it is held and starts again. The right panel shows <span class="m">ln N(ε)</span> against <span class="m">ln(1/ε)</span> for the final positions, the fitted slope, and the model value <span class="m">ln m/ln(1/ρ)</span>. The slope is limited by the few generations: with <span class="m">G = 2</span> there are fewer than 40 points. No fluid mechanics is simulated, and there is no published value to compare with.</p>`,
caveats: `<p>This is a model drawn to illustrate a cascade, not a record of ink. In real drops the break-up depends on drop height, ink and water density difference, viscosity and surface tension; the number of generations seen is a handful. The measured slope here is mostly a finite-size, short-cascade estimate of the chosen ρ and m, and it is not evidence that ink is a fractal.</p>`,
frontier: `<p>The break-up of vortex rings from drops is studied experimentally (see the 2022 paper above); I did not find recent work on a fractal description.</p>`,
build: `<p>Drop food colouring into a glass of still water from a few centimetres with a dropper, film it from the side with a phone, and count how many generations of lobes you can see.</p>`,
uses: `<p>No established practical use of a fractal description of an ink drop. The study of drop impact and vortex rings is used in understanding mixing and spray processes, but I did not verify a specific application.</p>`
},
sources: [
 { t: "Chapman and Critchlow, J. Fluid Mech. 29 (1967) 177 (cited on the topic of vortex rings from falling drops; I did not retrieve the title or abstract).", u: "https://doi.org/10.1017/S0022112067000709" },
 { t: "S. Residori, P. K. Buah-Bassuah and F. T. Arecchi, Fragmentation instabilities of a drop as it falls in a miscible fluid, Eur. Phys. J. Special Topics 146 (2007) 357–374.", u: "https://doi.org/10.1140/epjst/e2007-00193-8" },
 { t: "R. Nakajima and K. Hayashi, Fragmentation of drops falling through a miscible liquid with and without drop-drop interactions, Int. J. Multiphase Flow 153 (2022) 104134.", u: "https://doi.org/10.1016/j.ijmultiphaseflow.2022.104134" }
],
controls: [
 { k: "m", label: "Children per ring m", min: 2, max: 6, step: 1, v: 4 },
 { k: "G", label: "Generations G", min: 1, max: 4, step: 1, v: 3 },
 { k: "rho", label: "Spacing ratio ρ", min: 0.25, max: 0.6, step: 0.05, v: 0.4 }
],
sim: {
 init(S) {
  const d = S.data, m = S.p.m, G = S.p.G, rho = S.p.rho; d.nodes = [{ g: 0, x: 0, y: 0, px: 0, py: 0 }]; let layer = [0];
  for (let g = 1; g <= G; g++) { const nl = []; const dist = Math.pow(rho, g - 1); for (const pi of layer) { const p = d.nodes[pi], b = S.rand() * 6.2832; for (let k = 0; k < m; k++) { const a = b + k * 6.2832 / m; d.nodes.push({ g, x: p.x + dist * Math.cos(a), y: p.y + dist * Math.sin(a), px: p.x, py: p.y }); nl.push(d.nodes.length - 1); } } layer = nl; }
  d.t = 0; d.fin = d.nodes.filter(n => n.g === G); let xmin = 1e9, xmax = -1e9, ymin = 1e9, ymax = -1e9; for (const n of d.fin) { xmin = Math.min(xmin, n.x); xmax = Math.max(xmax, n.x); ymin = Math.min(ymin, n.y); ymax = Math.max(ymax, n.y); }
  const wd = Math.max(xmax - xmin, ymax - ymin, 1e-6); d.xs = [], d.ys = [];
  for (let k = 1; k <= 6; k++) { const nb = Math.pow(2, k), set = new Set(); for (const n of d.fin) set.add(Math.min(nb - 1, Math.floor((n.x - xmin) / wd * nb)) * 4096 + Math.min(nb - 1, Math.floor((n.y - ymin) / wd * nb))); if (set.size < 0.75 * d.fin.length && set.size > 1) { d.xs.push(Math.log2(nb)); d.ys.push(Math.log2(set.size)); } }
  d.D = d.xs.length >= 3 ? S.U.slope(d.xs, d.ys) : NaN; d.th = Math.min(2, Math.log(m) / Math.log(1 / rho)); d.ext = Math.max(wd, 1) * 0.6; d.cx = (xmin + xmax) / 2; d.cy = (ymin + ymax) / 2;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, G = S.p.G; d.t += S.dt; const per = 0.5, tot = (G + 1) * per + 1.5; if (d.t > tot) d.t = 0;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const cx = W * 0.3, cy = H * 0.5, sc = Math.min(W * 0.27, H * 0.46) / (d.ext * 1.15), rot = S.t * 0.15, cr = Math.cos(rot), sr = Math.sin(rot);
  for (const n of d.nodes) {
   const k = Math.min(1, Math.max(0, (d.t - n.g * per) / per)); if (k <= 0 && n.g > 0) continue; const e = k * k * (3 - 2 * k);
   const x = (n.px + (n.x - n.px) * e - d.cx), y = (n.py + (n.y - n.py) * e - d.cy), X = cx + (x * cr - y * sr) * sc, Y = cy + (x * sr + y * cr) * sc;
   const c = U.cmap('viridis', n.g / Math.max(1, G)), rad = Math.max(1.5, (n.g === 0 ? 0.45 : 0.3 * Math.pow(S.p.rho, n.g - 1)) * sc) * (0.4 + 0.6 * e);
   ctx.strokeStyle = U.css ? U.css(c) : 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')'; ctx.fillStyle = ctx.strokeStyle; ctx.lineWidth = n.g === G ? 1 : 1.4;
   ctx.beginPath(); ctx.arc(X, Y, rad, 0, 7); if (n.g === G) ctx.fill(); else ctx.stroke();
  }
  U.text(ctx, 'cartoon cascade: ' + S.p.m + ' children per ring, ' + G + ' generations (not a fluid simulation)', 16, 20, { size: 12 });
  const px = W * 0.58, pw = W * 0.38, ph = H * 0.42, ymax2 = Math.max(2, d.ys.length ? d.ys[d.ys.length - 1] + 0.5 : 2);
  const Pl = U.plot(ctx, px, 40, pw, ph, [0.5, 6.5], [0, ymax2], { xl: 'log2 (1/ε)', yl: 'log2 N(ε)', title: 'box counting of the final blobs' });
  ctx.fillStyle = '#8fd3ff'; for (let i = 0; i < d.xs.length; i++) { ctx.beginPath(); ctx.arc(Pl.X(d.xs[i]), Pl.Y(d.ys[i]), 3, 0, 7); ctx.fill(); }
  if (d.xs.length >= 3) { const b = d.ys[0] - d.D * d.xs[0]; ctx.strokeStyle = '#ff8fa3'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(Pl.X(d.xs[0]), Pl.Y(d.ys[0])); ctx.lineTo(Pl.X(d.xs[d.xs.length - 1]), Pl.Y(d.D * d.xs[d.xs.length - 1] + b)); ctx.stroke(); ctx.setLineDash([]); }
  const ty = 40 + ph + 34;
  U.text(ctx, 'measured slope ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + '   model ln m / ln(1/ρ) = ' + d.th.toFixed(2), px, ty, { color: '#fff' });
  U.text(ctx, 'published dimension of an ink drop: none found', px, ty + 20, { size: 11 });
  U.text(ctx, 'real drops show a few generations at most', px, ty + 38, { size: 11 });
  S.say('Cartoon ink cascade, m = ' + S.p.m + ', G = ' + G + ', spacing ratio ' + S.p.rho.toFixed(2) + ': box-count slope ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + ' against the model value ' + d.th.toFixed(2) + '. This is a drawing, not fluid physics; no published fractal dimension of an ink drop was found, and real drops break up through only a few generations.');
 }
}
});
