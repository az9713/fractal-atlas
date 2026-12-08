ATLAS.topic({
id: "10.3",
title: "Cosmati pavements: Sierpinski triangles in medieval stone",
hook: "Seven centuries before Sierpiński, Roman marble workers of the Cosmati families laid floors in which triangles are divided into four, the middle one is set in a different stone, and the process repeats, typically to three or four levels. The finite depth is not a failure of nerve; it is arithmetic on the size of a stone chip.",
status: "empirical",
statusNote: "The presence of Sierpinski-type subdivision to several levels in 12th–13th century Roman pavements is a documented observation; any claim about the artisans' conceptual intent is interpretation.",
dim: { value: 1.585, text: "ideal limit: log 3 / log 2 ≈ 1.585; real pavements stop after 3–5 levels" },
tags: ["art history", "Sierpinski", "pavement", "prefractal", "material cutoff"],
kin: ["9.6", "10.2", "4.4", "5.7"],
sections: {
claim: `<p>Cosmatesque (opus sectile) pavements in Rome and central Italy, roughly 1100–1300, were made by a few families of marmorarii (the Cosmati and others) from recycled ancient porphyry, serpentine and white marble. Among their recurrent motifs are equilateral triangles subdivided by joining edge midpoints, with the central inverted triangle in a contrasting stone, and the three corner triangles subdivided again. Surveys (notably Conversano and Tedeschini Lalli) document instances with three and four levels in floors such as those of Santa Maria in Cosmedin, San Clemente, and the cloister of the Lateran, and triangle patterns whose counts match the Sierpinski construction.</p>`,
math: `<h3>The construction and its counts</h3>
<p>Let <span class="m">T<sub>0</sub></span> be a solid equilateral triangle of side <span class="m">L</span>. At step <span class="m">k</span> each remaining triangle is split by its midlines into four and the middle one is "removed" (laid in a contrasting stone). After <span class="m">n</span> steps there are</p>
<div class="eq">3<sup>n</sup> outer triangles of side L 2<sup>−n</sup>, &nbsp; ∑<sub>k&lt;n</sub> 3<sup>k</sup> = (3<sup>n</sup> − 1)/2 contrasting triangles, &nbsp; area fraction (3/4)<sup>n</sup>.</div>
<p>The limit is the Sierpinski gasket, the attractor of three similitudes of ratio 1/2 satisfying the open set condition, so <span class="m">dim<sub>H</sub> = log 3/log 2 ≈ 1.585</span>. A pavement is a prefractal: its box-count curve has slope near 1.585 only for box sizes between <span class="m">L 2<sup>−n</sup></span> and <span class="m">L</span>, and slope 2 below the smallest tessera.</p>
<h3>Why it stops: the tessera cutoff</h3>
<p>A cut stone chip has a practical minimum side <span class="m">s<sub>min</sub></span> of roughly 1 cm (porphyry is very hard and fractures; smaller pieces are not reliably cut or set), and triangle panels in these floors have sides <span class="m">L</span> of order 0.3–1.5 m. The number of feasible levels is</p>
<div class="eq">n<sub>max</sub> = ⌊log<sub>2</sub>(L / s<sub>min</sub>)⌋,</div>
<p>about 5 to 7 for these sizes, while the number of pieces grows as <span class="m">3<sup>n</sup></span> (243 corner tiles at <span class="m">n = 5</span>, 729 at 6) and labour grows with the total piece count. The observed 3–4 levels sit where geometry still reads clearly at walking distance (the smallest triangles about 2–5 cm). Every physical fractal has such inner and outer cutoffs; here both are visible to the naked eye, which makes this the clearest pedagogical example of a finite scaling range (compare plates 5.5 and 10.1).</p>
<p>A second rigorous connection: colouring the tiles of a triangular grid by parity of binomial coefficients produces the same pattern (Lucas's theorem, plate 9.6). The masons' rule (subdivide corners, fill the middle) and the Pascal-mod-2 rule generate identical finite stages.</p>`,
sim: `<p>The plate lays a triangular panel tile by tile in porphyry red, serpentine green and white marble, level by level (the animation's order is the construction order, not the historical laying order, which is unknown). The caption gives the number of pieces and the smallest tessera size for a panel side chosen with the slider, and flags the level where tesserae fall below 1 cm.</p>
<p>When a level is complete, a box count of the rendered image (box sizes 2 to 256 pixels) is shown: the local slopes scatter around 1.585 over the scales spanned by the levels laid. Below the smallest tile a solid tile would push the slope toward 2; at this rendering resolution the dark joints between tiles keep it lower, a reminder that measured slopes also depend on how the image is thresholded.</p>`,
caveats: `<p>The documented facts are the patterns in specific floors, many restored in the 19th and 20th centuries; attributing any given panel's level count to the original workshop requires archaeological judgement. The tessera-size cutoff is a physical estimate, not a measured quantity from guild records. Nothing here implies the artisans had the concept of a limit set; what can be said is that they used an explicitly recursive rule.</p>`,
frontier: `<p>Systematic photogrammetric surveys of Cosmatesque floors (rather than sampling famous examples) would allow statistics on recursion depth versus panel size, a direct test of the cutoff argument. A related open historical question is the transmission of these motifs from Byzantine opus sectile and Islamic geometric practice, where recursive subdivision also appears.</p>`,
build: `<p>Write a detector for recursive triangle subdivision in photographs: segment tiles by colour, build the adjacency graph, and search for the four-way split motif at multiple scales. Run it on public-domain photographs of Roman floors and record the depth reached in each panel against its side length; you will have produced the dataset needed to test the tessera-cutoff hypothesis.</p>`
},
sources: [
 { t: "E. Conversano, L. Tedeschini Lalli, Sierpinski triangles in stone, on medieval floors in Rome, APLIMAT – Journal of Applied Mathematics 4 (2011).", u: "https://iris.uniroma3.it/handle/11590/145871" },
 { t: "D. F. Glass, Studies on Cosmatesque Pavements, BAR International Series 82, Oxford (1980)." },
 { t: "W. Sierpiński, Sur une courbe dont tout point est un point de ramification, C. R. Acad. Sci. Paris 160 (1915) 302–305." },
 { t: "K. Falconer, Fractal Geometry: Mathematical Foundations and Applications, 3rd ed., Wiley (2014), ch. 9 (self-similar sets)." },
 { t: "D. Avnir, O. Biham, D. Lidar, O. Malcai, Is the geometry of nature fractal?, Science 279 (1998) 39–40.", u: "https://doi.org/10.1126/science.279.5347.39" }
],
controls: [
 { k: "levels", label: "Levels", min: 1, max: 7, step: 1, v: 5 },
 { k: "L", label: "Panel side (cm)", min: 30, max: 150, step: 10, v: 90 }
],
sim: {
 init(S) {
  // queue of tiles in construction order
  const tiles = []; const n = S.p.levels;
  const rec = (a, b, c, k) => { // a,b,c vertices
   if (k === n) { tiles.push({ t: [a, b, c], col: 0, k }); return; }
   const ab = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], bc = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2], ca = [(c[0] + a[0]) / 2, (c[1] + a[1]) / 2];
   tiles.push({ t: [ab, bc, ca], col: 1 + (k % 2), k });
   rec(a, ab, ca, k + 1); rec(ab, b, bc, k + 1); rec(ca, bc, c, k + 1);
  };
  const h = Math.sqrt(3) / 2; rec([0, h], [1, h], [0.5, 0], 0);
  tiles.sort((p, q) => p.k - q.k);
  Object.assign(S.data, { tiles, i: 0, fit: null });
  const c = document.createElement('canvas'); c.width = c.height = 512; S.data.c = c; S.data.x = c.getContext('2d');
  S.data.x.fillStyle = '#0f1016'; S.data.x.fillRect(0, 0, 512, 512);
 },
 frame(S) {
  const d = S.data, U = S.U, x = d.x; const cols = ['#d9d2c2', '#8c2a22', '#2f5a3c'];
  const draw = tl => { const pad = 16, w = 480; x.fillStyle = cols[tl.col]; x.strokeStyle = '#1a1410'; x.lineWidth = Math.max(0.3, 1.2 - tl.k * 0.15);
   x.beginPath(); tl.t.forEach(([a, b], j) => { const X = pad + a * w, Y = pad + 40 + b * w; j ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.closePath(); x.fill(); if (tl.k < 6) x.stroke(); };
  if (d.i === 0) { draw({ t: [[0, Math.sqrt(3) / 2], [1, Math.sqrt(3) / 2], [0.5, 0]], col: 0, k: 0 }); }
  const per = Math.max(2, Math.ceil(d.tiles.length / 240));
  for (let q = 0; q < per && d.i < d.tiles.length; q++) draw(d.tiles[d.i++]);
  const done = d.i >= d.tiles.length;
  if (done && !d.fit) {
   const img = x.getImageData(0, 0, 512, 512).data; const occ = new Uint8Array(512 * 512);
   for (let i = 0; i < occ.length; i++) { const r = img[4 * i], g = img[4 * i + 1]; occ[i] = (r > 200 && g > 190) ? 1 : 0; } // white marble = the gasket
   const xs = [], ys = [];
   for (let e = 2; e <= 256; e *= 2) { let nn = 0; for (let by = 0; by < 512; by += e) for (let bx = 0; bx < 512; bx += e) { let hit = 0; for (let yy = by; yy < by + e && !hit; yy++) for (let xx = bx; xx < bx + e; xx++) if (occ[yy * 512 + xx]) { hit = 1; break; } nn += hit; } xs.push(Math.log(512 / e)); ys.push(Math.log(Math.max(1, nn))); }
   const loc = []; for (let i = 1; i < xs.length; i++) loc.push((ys[i] - ys[i - 1]) / (xs[i] - xs[i - 1]));
   d.fit = loc;
  }
  const ctx = S.ctx; ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const side = Math.min(S.H - 10, S.W * 0.6); ctx.drawImage(d.c, 6, (S.H - side) / 2, side, side);
  const lev = d.i ? d.tiles[d.i - 1].k + 1 : 0, L = S.p.L, smin = L / Math.pow(2, S.p.levels);
  const ix = side + 40, iw = S.W - ix - 20;
  U.text(ctx, `Level ${Math.min(lev, S.p.levels)} of ${S.p.levels}`, ix, 40, { size: 18, color: '#fff' });
  U.text(ctx, `pieces laid: ${d.i + 1}   (corner tiles 3^n = ${Math.pow(3, S.p.levels)})`, ix, 66);
  U.text(ctx, `smallest tessera side: ${smin.toFixed(1)} cm for a ${L} cm panel`, ix, 88, { color: smin < 1 ? '#ff8a7a' : 'rgba(255,255,255,.85)' });
  U.text(ctx, smin < 1 ? 'below ~1 cm: not cuttable in porphyry' : `feasible levels for this panel: about ${Math.floor(Math.log2(L))}`, ix, 110, { color: 'rgba(255,255,255,.6)' });
  if (d.fit) {
   const by = 150, bh = Math.min(220, S.H - by - 50), bw = iw / d.fit.length;
   U.text(ctx, 'local box-count slope, fine (left) to coarse (right)', ix, by - 10, { color: 'rgba(255,255,255,.7)', size: 12 });
   const yl = by + bh - (Math.log(3) / Math.log(2)) / 2 * bh; ctx.strokeStyle = '#f2d16b'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(ix, yl); ctx.lineTo(ix + iw, yl); ctx.stroke(); ctx.setLineDash([]);
   d.fit.forEach((v, i) => { const hh = U.clamp(v / 2, 0, 1) * bh; ctx.fillStyle = U.css(U.cmap('fire', 0.3 + v / 3)); ctx.fillRect(ix + i * bw + 3, by + bh - hh, bw - 6, hh); U.text(ctx, v.toFixed(2), ix + i * bw + bw / 2, by + bh + 14, { align: 'center', size: 11 }); });
   U.text(ctx, 'dashed: log 3 / log 2', ix, yl - 6, { color: '#f2d16b', size: 11 });
  }
  S.say(done ? `Panel complete: ${S.p.levels} levels, ${(Math.pow(3, S.p.levels) * 1 + (Math.pow(3, S.p.levels) - 1) / 2).toFixed(0)} pieces in total. White-marble area fraction (3/4)^${S.p.levels} = ${Math.pow(.75, S.p.levels).toFixed(3)}.` : `Laying level ${lev}...`);
  if (done && d.fit) return false;
 }
}
});
