ATLAS.topic({
id: "14.6",
title: "Cracks in drying mud and old paint",
hook: "Dry mud or old paint cracks in a pattern: first a few long cracks, then shorter ones that join them at right angles, then still shorter ones, until the cells are about as wide as the layer is thick. The hierarchy is real, but it stops. Where it stops, the fractal stops.",
status: "empirical",
statusNote: "Hierarchical, sequential crack formation and the proportionality of crack spacing to layer thickness are well documented; a fractal dimension for the network exists only at scales above the cell size and is not a robust single number.",
verdict: { answer: "partly", text: "The network has a few generations of cracks, each cutting the cells of the one before; this looks self-similar down to a smallest cell, about the same size as the layer thickness. A box count of such a network goes from slope 2 (cells are smaller than the box, the crack network 'fills' the plane) to slope 1 (boxes smaller than cells see only single lines): a crossover, not a power law. It is hierarchical over a limited range, then it stops." },
dim: null,
tags: ["desiccation cracks", "mud", "craquelure", "hierarchy", "T-junctions"],
kin: ["14.2", "14.5", "14.7", "10.3"],
sections: {
plain: `<p>Look at dried mud on a riverbed, an old oil painting, or the glaze on an old plate. The surface is divided into small cells by thin cracks. The cracks did not appear all at once. First a few long cracks opened, dividing the surface into big cells. Then new cracks started from the edges of those cells and ran across them, meeting the old ones at right angles. Then smaller cracks cut the smaller cells, and so on. Each generation of cracks was shorter than the last, and each joined the earlier ones in T-shaped junctions.</p>
<p>That is a hierarchy: big cells divided into smaller cells, divided into smaller ones. It looks like a fractal in the loose sense of "repeating at smaller and smaller scales". But the hierarchy does not go on forever. When the cells become about as wide as the layer is thick, the layer is too stubborn to crack further and new cracks stop. In dried mud and paint films the final cell size is proportional to the thickness of the layer (a thicker layer gives bigger cells).</p>
<p>So what does a box-count of this network show? Draw a grid over the pattern and count squares that contain a crack. For squares much bigger than the final cells, almost every square contains a crack, so the count grows like the area of the grid: slope 2. For squares much smaller than the cells, a square either crosses a crack (a line) or not: slope 1. In between there is a smooth transition. That crossover is the signature of a finite hierarchy rather than a fractal.</p>
<p>The animation cracks a virtual layer one crack at a time. Choose the layer's thickness (which sets the smallest cell) and how irregular the cracks are, and watch the box-count slope go from 2 at big scales to 1 at small ones, with the transition at the cell size.</p>`,
claim: `<p>Desiccation and ageing cracks form sequentially: each new crack ends on an existing one, usually near-orthogonally. Crack spacing is set by layer thickness, so the hierarchy has a smallest scale. The network is therefore a finite hierarchical pattern, with a scale-dependent box dimension that crosses from 2 (coarse) to 1 (fine) at the cell size; it is not an exact fractal.</p>`,
math: `<h3>Sequential domain division</h3>
<p>Model: a rectangular domain of sides <span class="m">a ≥ b</span> develops a crack perpendicular to its longer side, at a position <span class="m">x = a(½ + ε)</span> with small random offset <span class="m">ε</span>, dividing it into two. The process repeats on every domain larger than a threshold area <span class="m">A<sub>c</sub> ∝ h²</span>, where <span class="m">h</span> is the layer thickness. Starting from a domain of area <span class="m">A<sub>0</sub></span>, after <span class="m">g</span> generations of halving, there are <span class="m">2<sup>g</sup></span> cells of area <span class="m">A<sub>0</sub>2<sup>−g</sup></span>, so the final number of cells is about <span class="m">A<sub>0</sub>/A<sub>c</sub></span> and the number of generations is <span class="m">g<sub>max</sub> = log<sub>2</sub>(A<sub>0</sub>/A<sub>c</sub>)</span>: for a domain 100 thicknesses across there are about 13 generations, but the pattern is a few tens of cells wide in each direction.</p>
<h3>Box counting</h3>
<p>For cells of linear size <span class="m">ℓ</span> and a grid of box size <span class="m">ε</span> (in a domain of side <span class="m">L</span>), the number of boxes touched by cracks is</p>
<div class="eq">N(ε) ≈ (L/ε)<sup>2</sup>  for ε ≫ ℓ,   N(ε) ≈ (total crack length)/ε ≈ (2L²/ℓ)/ε  for ε ≪ ℓ.</div>
<p>The local slope <span class="m">−d log N/d log ε</span> goes from 2 to 1 across a crossover at <span class="m">ε ≈ ℓ</span>. A fractal network would have a constant non-integer slope over several decades. The width of the crossover depends on the spread of cell sizes: the hierarchical pattern has cells of many sizes (because early cracks are not subdivided as finely if they stop at threshold), so the crossover can occupy about a decade, which can look like a fractal dimension between 1 and 2 if fitted with a straight line.</p>
<p class="emp"><b>Empirical status.</b> Groisman and Kaplan (Europhys. Lett. 25, 1994) showed experimentally that the crack spacing of drying coffee-powder-and-water layers scales with the layer thickness. Bohn, Pauchard and Couder (Phys. Rev. E 71, 2005, parts I and II) analysed hierarchical crack patterns in drying and described them as successive domain divisions with a characteristic sequence of crack generations, with a regime from disorder to deterministic behaviour depending on the drying conditions. Tirumkudulu and Russel (Langmuir 21, 2005) derived a critical thickness below which a drying colloidal film does not crack.</p>`,
sim: `<p>The layer is a rectangle on the canvas. At each step the largest remaining cell (above the threshold area, set by "layer thickness") is divided by a straight crack perpendicular to its longer side, placed at a fraction <span class="m">½ ± (irregularity)</span> of its length; one new crack is added every third frame; when the layer is finished it is shown for three seconds and a fresh layer starts to crack. Old cracks are drawn wider than new ones.</p>
<p>The cracks are rasterised on a 256×160 grid, and the number of boxes containing crack is counted at box sizes 1, 2, 4, 8, 16, 32, 64 pixels, the local slope between neighbours is plotted against box size, and the mean cell size is marked. The expected pattern is slope 2 at the coarsest scales falling to 1 at the finest; the transition is at the cell size. This is a geometric model of sequential cracking, not a mechanical simulation of stress and drying; real cracks also meet at 120° in mud (hexagonal pattern) and in other angles in films.</p>`,
caveats: `<p>The model is a geometric cartoon. Real crack patterns vary with drying rate, substrate adhesion and material, and show T-junctions (sequential cracks, as here) or four-way and 120° junctions (simultaneous cracks) depending on conditions. The hierarchy has at most a few generations that can be distinguished, so claims of a single "crack fractal dimension" depend on the box range and the image resolution.</p>`,
uses: `<p>Verifiable: the control of film cracking by thickness is a practical engineering concern in coatings, ceramics and paints (cracks appear above a critical thickness; Tirumkudulu and Russel 2005). In art conservation, the pattern of cracks (craquelure) is documented and studied, but no fractal measure is a validated method for authentication or dating. There is no established practical use of a fractal dimension of crack networks.</p>`,
frontier: `<p>Current research studies how cracks nucleate and select angle and spacing, shrinkage-induced patterns in thin films and in lava columns (columnar jointing), engineered crack patterns for transparent electrodes, and how to estimate crack generations from images by algorithm (several recent papers).</p>`,
build: `<p>Spread a thin layer of cornstarch-and-water paste on a tray at three different thicknesses and let it dry under a lamp. Photograph the dry cracks and plot mean cell size against thickness. Then compute the box-count local slope and see the crossover from 2 to 1 for yourself.</p>`
},
sources: [
 { t: "A. Groisman, E. Kaplan, An experimental study of cracking induced by desiccation, Europhys. Lett. 25 (1994) 415–420.", u: "https://doi.org/10.1209/0295-5075/25/6/005" },
 { t: "S. Bohn, L. Pauchard, Y. Couder, Hierarchical crack pattern as formed by successive domain divisions. I. Temporal and geometrical hierarchy, Phys. Rev. E 71 (2005) 046214.", u: "https://doi.org/10.1103/PhysRevE.71.046214" },
 { t: "S. Bohn, L. Pauchard, Y. Couder, Hierarchical crack pattern as formed by successive domain divisions. II. From disordered to deterministic behavior, Phys. Rev. E 71 (2005) 046215.", u: "https://doi.org/10.1103/PhysRevE.71.046215" },
 { t: "M. S. Tirumkudulu, W. B. Russel, Cracking in drying latex films, Langmuir 21 (2005) 4938–4948.", u: "https://doi.org/10.1021/la048298k" }
],
tour: { k: "th" },
controls: [
 { k: "th", label: "Layer thickness (smallest cell)", min: 1, max: 6, step: 1, v: 2 },
 { k: "irr", label: "Crack irregularity", min: 0, max: 0.4, step: 0.1, v: 0.2 }
],
sim: {
 init(S) {
  const d = S.data, W = S.W, H = S.H; d.gx = 20; d.gy = 40; d.gw = Math.floor(W * 0.58); d.gh = Math.floor(Math.min(H - 80, d.gw / 1.6));
  d.cells = [{ x: 0, y: 0, w: d.gw, h: d.gh, g: 0 }]; d.cracks = []; d.amin = 130 * S.p.th * S.p.th * (d.gw / 600) ** 2; d.GW = 256; d.GH = 160; d.grid = new Uint8Array(256 * 160); d.fit = null; d.done = false;
  d.cellCol = []; d.rasterise = (x1, y1, x2, y2) => { const sx = d.GW / d.gw, sy = d.GH / d.gh, n = Math.ceil(Math.max(Math.abs(x2 - x1) * sx, Math.abs(y2 - y1) * sy)) + 1; for (let i = 0; i <= n; i++) { const t = i / n, gx = Math.min(d.GW - 1, Math.floor((x1 + (x2 - x1) * t) * sx)), gy = Math.min(d.GH - 1, Math.floor((y1 + (y2 - y1) * t) * sy)); d.grid[gy * d.GW + gx] = 1; } };
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, irr = S.p.irr;
  if (S.n % 3 === 0) {
   let bi = -1, ba = d.amin * 1.5;
   d.cells.forEach((c, i) => { const a = c.w * c.h; if (a > ba) { ba = a; bi = i; } });
   if (bi >= 0) {
    const c = d.cells[bi]; d.cells.splice(bi, 1); const f = 0.5 + irr * (S.rand() - 0.5) * 1.6;
    if (c.w >= c.h) { const x = c.w * f; d.cells.push({ x: c.x, y: c.y, w: x, h: c.h, g: c.g + 1 }, { x: c.x + x, y: c.y, w: c.w - x, h: c.h, g: c.g + 1 }); d.cracks.push([c.x + x, c.y, c.x + x, c.y + c.h, c.g]); d.rasterise(c.x + x, c.y, c.x + x, c.y + c.h); }
    else { const y = c.h * f; d.cells.push({ x: c.x, y: c.y, w: c.w, h: y, g: c.g + 1 }, { x: c.x, y: c.y + y, w: c.w, h: c.h - y, g: c.g + 1 }); d.cracks.push([c.x, c.y + y, c.x + c.w, c.y + y, c.g]); d.rasterise(c.x, c.y + y, c.x + c.w, c.y + y); }
    d.fit = null;
   } else d.done = true;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(d.gx, d.gy);
  ctx.fillStyle = '#b79a72'; ctx.fillRect(0, 0, d.gw, d.gh);
  for (const c of d.cells) { const sh = 0.9 + 0.2 * ((c.x * 7 + c.y * 13) % 17) / 17; ctx.fillStyle = 'rgb(' + (190 * sh | 0) + ',' + (158 * sh | 0) + ',' + (112 * sh | 0) + ')'; ctx.fillRect(c.x + 1, c.y + 1, c.w - 2, c.h - 2); }
  for (const k of d.cracks) { ctx.strokeStyle = '#2b1d12'; ctx.lineWidth = Math.max(0.9, 4.2 - 0.55 * k[4]); ctx.beginPath(); ctx.moveTo(k[0], k[1]); ctx.lineTo(k[2], k[3]); ctx.stroke(); }
  ctx.strokeStyle = '#2b1d12'; ctx.lineWidth = 2; ctx.strokeRect(0, 0, d.gw, d.gh); ctx.restore();
  U.text(ctx, 'Drying layer cracking in sequence: ' + d.cracks.length + ' cracks, ' + d.cells.length + ' cells' + (d.done ? ' (finished)' : ''), d.gx, 28);
  if (!d.fit) {
   const GW = d.GW, GH = d.GH, ns = []; let cur = d.grid, cw = GW, ch = GH; const cnts = [];
   for (let s = 1; s <= 64; s *= 2) { if (s >= 2) { const nw = cw / 2, nh = ch / 2, nx = new Uint8Array(nw * nh); for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) nx[y * nw + x] = cur[2 * y * cw + 2 * x] | cur[2 * y * cw + 2 * x + 1] | cur[(2 * y + 1) * cw + 2 * x] | cur[(2 * y + 1) * cw + 2 * x + 1]; cur = nx; cw = nw; ch = nh; } let c = 0; for (let i = 0; i < cur.length; i++) c += cur[i]; cnts.push(c); }
   const sl = []; for (let i = 0; i < cnts.length - 1; i++) sl.push([i + 0.5, Math.log(Math.max(1, cnts[i]) / Math.max(1, cnts[i + 1])) / Math.LN2]);
   const mc = Math.sqrt(d.gw * d.gh / d.cells.length) * d.GW / d.gw;
   d.fit = { sl, mc, cnts };
  }
  const qx = d.gx + d.gw + 70, qw = W - qx - 24, qy = 60, qh = H * 0.5, f = d.fit;
  const P = U.plot(ctx, qx, qy, qw, qh, [0, 6.5], [0.6, 2.4], { xl: 'box size (pixels of the 256-wide grid, log2 scale: 1 to 64)', yl: 'local box-count slope', title: 'Box-count slope vs box size' });
  ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.setLineDash([4, 4]); for (const v of [1, 2]) { ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(v)); ctx.lineTo(P.X(6.5), P.Y(v)); ctx.stroke(); } ctx.setLineDash([]);
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 2; ctx.beginPath(); f.sl.forEach((q, i) => i ? ctx.lineTo(P.X(q[0]), P.Y(q[1])) : ctx.moveTo(P.X(q[0]), P.Y(q[1]))); ctx.stroke();
  ctx.fillStyle = '#8fd3ff'; f.sl.forEach(q => { ctx.beginPath(); ctx.arc(P.X(q[0]), P.Y(q[1]), 3.5, 0, 7); ctx.fill(); });
  const lm = Math.log2(Math.max(1, f.mc)); ctx.strokeStyle = '#ffd36b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P.X(Math.min(6.5, lm)), qy); ctx.lineTo(P.X(Math.min(6.5, lm)), qy + qh); ctx.stroke();
  U.text(ctx, 'gold: mean cell size', qx + 8, qy + qh - 8, { size: 11, color: '#ffd36b' }); U.text(ctx, 'slope 2 = fills the plane; slope 1 = lines', qx + 8, qy + 30, { size: 11, color: 'rgba(255,255,255,.6)' });
  U.text(ctx, 'fine boxes: slope ' + f.sl[0][1].toFixed(2) + '   coarse boxes: ' + f.sl[f.sl.length - 1][1].toFixed(2), qx, qy + qh + 44, { size: 14, color: '#fff' });
  S.say('Box-count slope goes from about ' + f.sl[f.sl.length - 1][1].toFixed(1) + ' at the coarsest boxes to ' + f.sl[0][1].toFixed(1) + ' at the finest, crossing near the mean cell size (gold): a finite hierarchy, not a power law. Real cell size scales with layer thickness (Groisman and Kaplan 1994). Geometric model.');
  if (d.done) { d.doneT = d.doneT || S.t; if (S.t - d.doneT > 3) { d.cells = [{ x: 0, y: 0, w: d.gw, h: d.gh, g: 0 }]; d.cracks = []; d.grid.fill(0); d.fit = null; d.done = false; d.doneT = 0; } }
 }
}
});
