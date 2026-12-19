ATLAS.topic({
id: "20.8",
title: "Dust bunnies under the bed",
hook: "Fluff and dust stick together into loose clusters; aggregates of this kind have fractal dimensions below 2, as in soot and cosmic dust.",
verdict: { answer: "model", text: "Particles that diffuse, collide and stick form clusters whose mass grows as a power of their size with a dimension below the embedding one: this is established for model clusters (diffusion-limited cluster aggregation, Meakin 1983) and measured for soot and similar aggregates. For a household dust bunny, which is a tangle of fibres, hair and lint rather than compact grains, I found no published measurement of a fractal dimension, so none is claimed." },
status: "empirical",
statusNote: "Cluster-cluster aggregation models give fractal dimensions of about 1.4 in two dimensions and about 1.8 in three (Meakin 1983, as recalled from secondary sources), and ballistic cluster aggregation about 1.88 in three dimensions (Arakawa et al.); no measured value for household dust was found.",
dim: { value: 1.4, approx: true, text: "Mass-radius dimension of diffusion-limited cluster-cluster aggregates on a plane, about 1.4; about 1.8 in three dimensions (model values, not measurements of dust bunnies)." },
tags: ["aggregation", "DLCA", "dust", "clusters", "mass-radius"],
kin: ["18.10", "20.9", "11.7", "13.4"],
sections: {
plain: `<p>Under a bed, dust and fibres drift and touch, and where they touch they stick. Small clumps drift into other clumps and stick to them in turn. After a while there are fewer, bigger, fluffier clumps. The fluffiness is not random: in computer models of this process the clumps are open networks with a mass that grows more slowly than the area they cover, which is the sign of a fractal dimension below 2.</p>
<p>The process is called cluster-cluster aggregation. The classic model lets whole clusters diffuse and stick on contact. In two dimensions it gives clusters of dimension about 1.4; in three about 1.8, and if clusters move in straight lines instead of diffusing, about 1.88. These are model results. Soot and some dust and ice aggregates in the laboratory and in space are described as having similar dimensions.</p>
<p>For a real dust bunny the honest answer is that I could not find a published measurement. A dust bunny is a mat of hair, lint and fibres held by static charge, not a cloud of round particles. The animation runs the two-dimensional model with a choice of grain or short rods and measures how the number of grains in a cluster grows with its radius, for all the clusters at once.</p>`,
claim: `<p>Meakin (Phys. Rev. Lett. 51, 1119, 1983) introduced diffusion-limited cluster-cluster aggregation and found fractal clusters; the dimensions I quote (about 1.4 in 2D, 1.8 in 3D) are as recalled from secondary descriptions and not re-verified from the paper. Arakawa et al. (arXiv:1908.03125) give 1.88 for ballistic cluster-cluster aggregation in three dimensions.</p>`,
math: `<h3>Cluster mass and radius</h3>
<p>For a cluster of <span class="m">N</span> grains with radius of gyration <span class="m">R<sub>g</sub></span>, <span class="m">N ∼ R<sub>g</sub><sup>D</sup></span> defines the mass dimension <span class="m">D</span>. A compact cluster has <span class="m">D = 2</span> in the plane.</p>
<h3>Model</h3>
<p>Grains start at random sites of an <span class="m">n × n</span> periodic lattice (or as short rods). At each step a random cluster is chosen and moves one site in a random direction with probability <span class="m">N<sup>−1/2</sup></span> (the mobility law is my choice, not a verified one), if the target sites are free. When any site of the cluster touches a site of another, the two merge into one rigid cluster, since the joint cluster is not allowed to rearrange.</p>
<h3>Measurement</h3>
<p>The animation computes <span class="m">R<sub>g</sub></span> for every cluster with at least 4 grains and fits <span class="m">ln N</span> against <span class="m">ln R<sub>g</sub></span> across clusters. This ensemble fit is a standard way to estimate the dimension for cluster-cluster aggregation.</p>`,
sim: `<p>A 100 by 100 periodic lattice with <b>Initial density</b> of occupied sites and the <b>Grain length</b> (1 is a round grain, larger values are rods of that many sites, placed horizontally or vertically). Clusters are coloured by size. The scatter plot shows <span class="m">ln N</span> against <span class="m">ln R<sub>g</sub></span> for all clusters of 4 or more grains with the fitted slope, against the model value 1.4 and the value 2 for compact clusters. A run ends when one cluster remains, or when time runs out; then a new random start is drawn. The model is two-dimensional and neither fibres nor static charge are modelled.</p>`,
caveats: `<p>The dimensions quoted are for models and are secondhand for 1.4 and 1.8. Measured dimensions for real soot are of three-dimensional aggregates. A dust bunny involves fibres and hair, which are not point grains, and a household surface is not a lattice. The slope measured here is for a small system and early times, and the clusters are few; it will move around the published model value of 1.4, not equal it. Fractal dimensions below 2 are established for model aggregates and measured for soot, but I verified no measurement for cosmic dust.</p>`,
frontier: `<p>Aggregation of dust in protoplanetary discs is studied with similar models (the ballistic result of Arakawa et al. is from such a context, as I read the abstract). I did not verify other recent work.</p>`,
build: `<p>Collect lint from the dryer, spread it on a flat surface, photograph it, and count how many pixels of fibre lie within circles of growing radius around the centre. Does the count rise with exponent below 2?</p>`,
uses: `<p>No established practical use of a fractal dimension of household dust. The fractal dimension of aerosol and soot aggregates is used in aerosol science to describe how they scatter light and settle, but I did not verify a specific application for this plate.</p>`
},
sources: [
 { t: "P. Meakin, Formation of fractal clusters and networks by irreversible diffusion-limited aggregation, Phys. Rev. Lett. 51 (1983) 1119–1122.", u: "https://doi.org/10.1103/PhysRevLett.51.1119" },
 { t: "S. Arakawa, M. Takemoto and T. Nakamoto, Geometrical structure and thermal conductivity of dust aggregates formed via ballistic cluster-cluster aggregation, Prog. Theor. Exp. Phys. (2019), arXiv:1908.03125.", u: "https://arxiv.org/abs/1908.03125" }
],
controls: [
 { k: "phi", label: "Initial density", min: 0.02, max: 0.12, step: 0.02, v: 0.06 },
 { k: "len", label: "Grain length (sites)", min: 1, max: 7, step: 2, v: 1 }
],
sim: {
 init(S) {
  const d = S.data, n = 100; d.n = n; d.g = new Int32Array(n * n); d.cl = new Map(); d.id = 1; d.buf = S.U.buffer(n, n); d.D = NaN; d.pts = []; d.moves = 0; d.age = 0;
  const L = S.p.len, target = Math.floor(S.p.phi * n * n); let placed = 0, tries = 0;
  while (placed < target && tries++ < 200000) { const hz = S.rand() < 0.5, x = Math.floor(S.rand() * n), y = Math.floor(S.rand() * n), cells = []; let ok = true; for (let k = 0; k < L; k++) { const X = (x + (hz ? k : 0)) % n, Y = (y + (hz ? 0 : k)) % n, o = Y * n + X; if (d.g[o] !== 0) { ok = false; break; } cells.push(o); }
   if (!ok) continue; let nb = false; for (const o of cells) { const X = o % n, Y = (o - X) / n; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (d.g[((Y + dy + n) % n) * n + (X + dx + n) % n] !== 0) nb = true; } if (nb) continue;
   for (const o of cells) d.g[o] = d.id; d.cl.set(d.id, cells); d.id++; placed += L; }
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, n = d.n, g = d.g, t0 = performance.now(), dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const ids = () => Array.from(d.cl.keys());
  let arr = ids();
  for (let blk = 0; blk < 6 && d.cl.size > 1; blk++) {
   for (let it = 0; it < 200; it++) {
    const id = arr[(S.rand() * arr.length) | 0]; if (!d.cl.has(id)) continue; const cells = d.cl.get(id); if (S.rand() > 1 / Math.sqrt(cells.length)) continue;
    const [dx, dy] = dirs[(S.rand() * 4) | 0]; let ok = true; const nc = new Array(cells.length);
    for (let k = 0; k < cells.length; k++) { const o = cells[k], X = o % n, Y = (o - X) / n, no = ((Y + dy + n) % n) * n + (X + dx + n) % n; nc[k] = no; const v = g[no]; if (v !== 0 && v !== id) { ok = false; break; } }
    if (!ok) continue; for (const o of cells) g[o] = 0; for (const o of nc) g[o] = id; d.cl.set(id, nc); d.moves++;
    let hit = -1; for (const o of nc) { const X = o % n, Y = (o - X) / n; for (const [ex, ey] of dirs) { const v = g[((Y + ey + n) % n) * n + (X + ex + n) % n]; if (v !== 0 && v !== id) { hit = v; break; } } if (hit >= 0) break; }
    if (hit >= 0) { const a = d.cl.get(id), b = d.cl.get(hit); const big = a.length >= b.length ? id : hit, small = big === id ? hit : id, bc = d.cl.get(big), sc = d.cl.get(small); for (const o of sc) g[o] = big; d.cl.set(big, bc.concat(sc)); d.cl.delete(small); arr = ids(); }
   }
  }
  d.age += S.dt; if (d.cl.size <= 1 || d.age > 90) { this.init(S); return; }
  if (S.n % 8 === 0 || !d.pts.length) {
   const xs = [], ys = [], pts = []; for (const [id, cells] of d.cl) { const N = cells.length; if (N < 4) continue; let mx = 0, my = 0; const r0 = cells[0] % n, c0 = (cells[0] - r0) / n; let sx = 0, sy = 0, sxx = 0, syy = 0; for (const o of cells) { const X = o % n, Y = (o - X) / n; let ux = X - r0, uy = Y - c0; ux -= n * Math.round(ux / n); uy -= n * Math.round(uy / n); sx += ux; sy += uy; sxx += ux * ux; syy += uy * uy; } const rg2 = (sxx + syy) / N - (sx * sx + sy * sy) / (N * N), rg = Math.sqrt(Math.max(0.25, rg2)); pts.push([Math.log10(rg), Math.log10(N)]); }
   d.pts = pts; if (pts.length >= 6) { d.D = U.slope(pts.map(p => p[0]), pts.map(p => p[1])); }
  }
  const data = d.buf.data; for (let o = 0; o < n * n; o++) { const q = o * 4, v = g[o]; if (v === 0) { data[q] = 18; data[q + 1] = 20; data[q + 2] = 28; } else { const c = U.cmap('viridis', Math.min(1, Math.log10(d.cl.get(v).length) / 2.5)); data[q] = c[0]; data[q + 1] = c[1]; data[q + 2] = c[2]; } data[q + 3] = 255; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const side = Math.min(H * 0.9, W * 0.52); ctx.save(); ctx.imageSmoothingEnabled = false; d.buf.put(); ctx.drawImage(d.buf.canvas, 16, 30, side, side); ctx.restore();
  U.text(ctx, 'top view of a surface: ' + d.cl.size + ' clusters (colour = size)', 16, 20, { size: 12 });
  const px = 16 + side + 40, pw = W - px - 20, ph = H * 0.42, Pl = U.plot(ctx, px, 40, pw, ph, [0, 1.6], [0.4, 3.2], { xl: 'log10 (radius of gyration, sites)', yl: 'log10 (grains in cluster)', title: 'cluster size against radius' });
  ctx.fillStyle = '#8fd3ff'; for (const p of d.pts) { ctx.beginPath(); ctx.arc(Pl.X(p[0]), Pl.Y(p[1]), 2.5, 0, 7); ctx.fill(); }
  ctx.setLineDash([4, 4]); ctx.strokeStyle = '#ff8fa3'; ctx.beginPath(); ctx.moveTo(Pl.X(0.1), Pl.Y(0.4)); ctx.lineTo(Pl.X(1.6), Pl.Y(0.4 + 1.4 * 1.5)); ctx.stroke(); ctx.strokeStyle = '#f2994a'; ctx.beginPath(); ctx.moveTo(Pl.X(0.1), Pl.Y(0.4)); ctx.lineTo(Pl.X(1.45), Pl.Y(0.4 + 2 * 1.35)); ctx.stroke(); ctx.setLineDash([]);
  const ty = 40 + ph + 34;
  U.text(ctx, 'fitted dimension ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + '  (grain length ' + S.p.len + ', density ' + S.p.phi.toFixed(2) + ')', px, ty, { color: '#fff' });
  U.text(ctx, 'pink: slope 1.4 (2D cluster aggregation model)  orange: slope 2 (compact)', px, ty + 20, { size: 11 });
  U.text(ctx, 'real dust bunnies: no published dimension found', px, ty + 38, { size: 11 });
  S.say('Lattice cluster aggregation, density ' + S.p.phi.toFixed(2) + ', grain length ' + S.p.len + ': fitted dimension ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + ' over ' + d.pts.length + ' clusters. Model value for 2D diffusion-limited cluster aggregation about 1.4 (Meakin 1983, secondhand). No published dimension of household dust bunnies was found.');
 }
}
});
