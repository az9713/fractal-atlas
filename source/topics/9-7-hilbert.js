ATLAS.topic({
id: "9.7",
title: "Space-filling curves as database indexes",
hook: "A continuous surjection from the interval onto the square, which Peano and Hilbert built as a pathological curiosity, is how many databases, GPU texture caches and geospatial systems lay out multidimensional data. The fractal's Hölder-1/2 continuity is exactly the locality that makes range queries cheap.",
status: "theorem",
statusNote: "Continuity, Hölder exponents and the dilation constant 6 are theorems; the clustering comparisons for range queries are exact counts in the simulation and asymptotic theorems in Moon et al. (2001).",
dim: { value: 2, lo: 1, hi: 2.2, approx: false, text: "the image of the Hilbert curve is the square (dimension 2); its graph in [0,1] × [0,1]^2 has dimension 2 as well, and in d dimensions the curve is Hölder 1/d" },
tags: ["Hilbert curve", "Morton order", "databases", "locality", "Hölder continuity", "high dimension"],
kin: ["9.5", "9.8", "1.1", "10.6"],
sections: {
claim: `<p>Order the cells of a <span class="m">2<sup>k</sup> × 2<sup>k</sup></span> grid along the <span class="m">k</span>-th Hilbert approximant and store records in that order. A rectangular query then touches a set of cells that falls into few contiguous runs on disk ("clusters"), and nearby keys map to nearby points. As <span class="m">k → ∞</span> the approximants converge uniformly to a continuous surjection <span class="m">H: [0,1] → [0,1]<sup>2</sup></span> that preserves Lebesgue measure, and its locality is quantified by Hölder continuity with exponent <span class="m">1/2</span>, the best possible for any square-filling curve.</p>`,
math: `<h3>Construction</h3>
<p>Split <span class="m">[0,1]</span> into 4 equal intervals and the square into 4 quadrants visited in the order of a "U"; recursively place in each quadrant a scaled copy rotated or reflected so the exit of one copy is adjacent to the entry of the next. <span class="m">H(t)</span> is the intersection of the nested quadrants addressed by the base-4 digits of <span class="m">t</span>; well-definedness at dyadic <span class="m">t</span> follows from the adjacency.</p>
<p class="thm"><b>Hölder continuity.</b> If <span class="m">|t − s| ≤ 4<sup>−k</sup></span> then <span class="m">H(t), H(s)</span> lie in at most two adjacent cells of side <span class="m">2<sup>−k</sup></span>, so <span class="m">|H(t) − H(s)| ≤ C|t − s|<sup>1/2</sup></span>. The exponent cannot be improved for any measure-preserving surjection: an interval of length <span class="m">ε</span> must cover area <span class="m">ε</span>, so its image has diameter at least <span class="m">∼ε<sup>1/2</sup></span>. The sharp constant: <span class="m">sup |H(t) − H(s)|<sup>2</sup>/|t − s| = 6</span> (Bauman 2006).</p>
<p class="thm"><b>Measure preservation.</b> <span class="m">H</span> pushes Lebesgue measure on <span class="m">[0,1]</span> to Lebesgue measure on the square (each base-4 interval maps to a quadrant of equal area). So <span class="m">H</span> is a continuous surjection, never injective (Netto's theorem forbids a homeomorphism), with every point of the square having 1 to 4 preimages.</p>
<p><b>d dimensions.</b> The same construction with <span class="m">2<sup>d</sup></span> subcubes gives <span class="m">H<sub>d</sub>: [0,1] → [0,1]<sup>d</sup></span>, Hölder with exponent <span class="m">1/d</span>, the optimum for measure preservation by the same area argument.</p>
<h3>Morton (Z-order) and clustering</h3>
<p>Interleaving the bits of <span class="m">(x, y)</span> gives the Lebesgue/Morton order, trivial to compute but with jumps: it is the image of the Cantor-set map, continuous only after interpolating across gaps, and its dilation <span class="m">|Δx|<sup>2</sup>/|Δt|</span> is unbounded as resolution grows. Moon, Jagadish, Faloutsos and Saltz (2001) proved that for the Hilbert order the expected number of clusters of a large query is asymptotically the query's surface area divided by <span class="m">2d</span>, about <span class="m">s</span> for an <span class="m">s × s</span> square, and that this beats Z-order.</p>`,
sim: `<p>Top left: the three orders drawn on a 64×64 grid (the Hilbert approximant grows through orders 1–6 first). Right: random <span class="m">s × s</span> queries are dropped on the grid; for each order the number of maximal contiguous index runs inside the query is counted exactly (a cell starts a run if its predecessor is outside the query). The averages are plotted against <span class="m">s</span> with the Moon et al. asymptote <span class="m">s</span>. The caption reports the measured dilation <span class="m">max |Δx|<sup>2</sup>/|Δt|</span> over all cell pairs (normalized to the unit square) for Hilbert and Morton.</p>`,
caveats: `<p>Exact results throughout; the cluster count is an exact count, its comparison with the asymptote is for finite grids. Real database performance depends on page size, caching and query shapes; R-trees and learned indexes compete. Note what the simulation shows honestly: for axis-aligned squares, row-major order also gives exactly <span class="m">s</span> runs, so Hilbert merely ties it there. Hilbert's real advantages over row-major are shape robustness (row-major costs <span class="m">h</span> runs for an <span class="m">h × w</span> box whatever <span class="m">w</span>, so tall boxes are expensive and the cost depends on orientation) and bounded dilation, i.e. nearby keys are nearby points, which matters for caches and nearest-neighbour scans; over Z-order it wins on cluster counts and worst-case locality; Z-order's bit interleaving is faster to compute, which is why both are used (e.g. Hilbert in Google's S2 geometry library, Morton in GPU texture swizzling and many spatial key designs).</p>`,
frontier: `<p>Current directions: learned multidimensional indexes (Flood, 2020; and the "LISA" and "Tsunami" designs) that adapt the curve or partition to data and query distributions; space-filling curves for load balancing in adaptive mesh refinement and N-body codes; locality-sensitive orderings for vector databases and nearest-neighbour search in high dimension, where the Hölder exponent <span class="m">1/d</span> makes every curve weak and the curse of dimensionality appears in its cleanest form.</p>`,
build: `<p>Implement a 3-dimensional Hilbert index (Skilling's transpose algorithm, 2004) and use it to sort a million points from a real dataset into a key–value store; benchmark box queries against row-major and Morton keys. Then measure cluster counts in dimensions 2–8 and watch the advantage of any curve over a random order shrink, quantitatively illustrating the <span class="m">1/d</span> exponent.</p>`
},
sources: [
 { t: "D. Hilbert, Über die stetige Abbildung einer Linie auf ein Flächenstück, Math. Ann. 38 (1891) 459–460.", u: "https://doi.org/10.1007/BF01199431" },
 { t: "K. E. Bauman, The dilation factor of the Peano–Hilbert curve, Math. Notes 80 (2006) 609–620.", u: "https://doi.org/10.1007/s11006-006-0182-8" },
 { t: "B. Moon, H. V. Jagadish, C. Faloutsos, J. H. Saltz, Analysis of the clustering properties of the Hilbert space-filling curve, IEEE TKDE 13 (2001) 124–141.", u: "https://doi.org/10.1109/69.908985" },
 { t: "H. Sagan, Space-Filling Curves, Springer (1994).", u: "https://doi.org/10.1007/978-1-4612-0871-6" },
 { t: "J. Skilling, Programming the Hilbert curve, AIP Conf. Proc. 707 (2004) 381.", u: "https://doi.org/10.1063/1.1751381" }
],
controls: [],
sim: {
 init(S) {
  const k = 6, N = 1 << k;
  const d2xy = (n, d) => { let x = 0, y = 0, t = d; for (let s = 1; s < n; s *= 2) { const rx = 1 & (t / 2), ry = 1 & (t ^ rx); if (ry === 0) { if (rx === 1) { x = s - 1 - x; y = s - 1 - y; } [x, y] = [y, x]; } x += s * rx; y += s * ry; t = Math.floor(t / 4); } return [x, y]; };
  const orders = { hilbert: [], morton: [], row: [] };
  for (let i = 0; i < N * N; i++) { orders.hilbert.push(d2xy(N, i)); let x = 0, y = 0; for (let b = 0; b < k; b++) { x |= ((i >> (2 * b)) & 1) << b; y |= ((i >> (2 * b + 1)) & 1) << b; } orders.morton.push([x, y]); orders.row.push([i % N, (i / N) | 0]); }
  const idx = {}; for (const key in orders) { const a = new Int32Array(N * N); orders[key].forEach(([x, y], i) => a[y * N + x] = i); idx[key] = a; }
  const dil = {}; for (const key of ['hilbert', 'morton']) { let mx = 0; const o = orders[key]; for (let i = 0; i < N * N; i++) for (let j = i + 1; j < N * N; j += 1) { const dx = (o[i][0] - o[j][0]) / N, dy = (o[i][1] - o[j][1]) / N; const r = (dx * dx + dy * dy) / ((j - i) / (N * N)); if (r > mx) mx = r; if (j - i > 600) j += 7; } dil[key] = mx; }
  const sizes = [2, 3, 4, 6, 8, 11, 16, 22, 32], acc = {}; for (const key in orders) acc[key] = sizes.map(() => [0, 0]);
  Object.assign(S.data, { k, N, orders, idx, dil, sizes, acc, grow: 1, d2xy, q: null });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, N = d.N;
  if (S.n % 30 === 0 && d.grow < d.k) d.grow++;
  for (let rep = 0; rep < 60; rep++) { const si = (S.rand() * d.sizes.length) | 0, s = d.sizes[si], x0 = (S.rand() * (N - s + 1)) | 0, y0 = (S.rand() * (N - s + 1)) | 0; d.q = [x0, y0, s];
   for (const key in d.idx) { const ix = d.idx[key], o = d.orders[key]; let c = 0; for (let y = y0; y < y0 + s; y++) for (let x = x0; x < x0 + s; x++) { const i = ix[y * N + x]; if (i === 0) { c++; continue; } const [px, py] = o[i - 1]; if (px < x0 || px >= x0 + s || py < y0 || py >= y0 + s) c++; } d.acc[key][si][0] += c; d.acc[key][si][1]++; } }
  if (!d.show || S.n % 45 === 0) { const w = 6 + ((S.rand() * 22) | 0), h = 6 + ((S.rand() * 22) | 0); d.show = [(S.rand() * (N - w)) | 0, (S.rand() * (N - h)) | 0, w, h]; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const cols = { hilbert: '#f2d16b', morton: '#8fd3ff', row: '#ff7a59' }, names = { hilbert: 'Hilbert', morton: 'Morton (Z)', row: 'row-major' };
  const sz = Math.min((S.W * 0.55 - 40) / 3, S.H * 0.55), y0 = 30; let xi = 16;
  for (const key of ['hilbert', 'morton', 'row']) {
   ctx.strokeStyle = cols[key]; ctx.lineWidth = 1; ctx.beginPath();
   if (key === 'hilbert') { const n = 1 << d.grow, c = sz / n; for (let i = 0; i < n * n; i++) { const [x, y] = d.d2xy(n, i); const X = xi + (x + .5) * c, Y = y0 + (y + .5) * c; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } }
   else { const n = 16, c = sz / n, o = key === 'row' ? null : null; for (let i = 0; i < n * n; i++) { let x, y; if (key === 'row') { x = i % n; y = (i / n) | 0; } else { x = 0; y = 0; for (let b = 0; b < 4; b++) { x |= ((i >> (2 * b)) & 1) << b; y |= ((i >> (2 * b + 1)) & 1) << b; } } const X = xi + (x + .5) * c, Y = y0 + (y + .5) * c; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } }
   ctx.stroke(); U.text(ctx, key === 'hilbert' ? `Hilbert, order ${d.grow}` : names[key] + ', 16×16', xi, y0 - 8, { size: 12, color: cols[key] }); xi += sz + 14; }
  // query illustration on Hilbert 64 grid, coloured by run
  { const [qx, qy, w, h] = d.show, bx = 16, by = y0 + sz + 30, ix = d.idx.hilbert; const sc = Math.min(sz * 1.6, S.H - by - 20) / N;
   ctx.fillStyle = '#1b1d27'; ctx.fillRect(bx, by, N * sc, N * sc); let run = -1, last = -2; const cells = [];
   for (let y = qy; y < qy + h; y++) for (let x = qx; x < qx + w; x++) cells.push([ix[y * N + x], x, y]); cells.sort((a, b) => a[0] - b[0]);
   for (const [i, x, y] of cells) { if (i !== last + 1) run++; last = i; ctx.fillStyle = U.css(U.cmap('viridis', 0.15 + (run * 0.37) % 0.85)); ctx.fillRect(bx + x * sc, by + y * sc, sc, sc); }
   U.text(ctx, `a ${w}\u00D7${h} box (w\u00D7h): ${run + 1} Hilbert runs (colours)`, bx + N * sc + 10, by + 14, { size: 12 });
   U.text(ctx, `row-major would need exactly h = ${h} runs`, bx + N * sc + 10, by + 32, { size: 12, color: '#ff7a59' }); }
  const px = S.W * 0.58, pw = S.W - px - 16, ph = S.H - 90;
  const P = U.plot(ctx, px, y0, pw, ph, [0, 34], [0, 34], { xl: 'query side s', yl: 'mean clusters' });
  ctx.setLineDash([4, 4]); ctx.strokeStyle = '#888'; ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(0)); ctx.lineTo(P.X(34), P.Y(34)); ctx.stroke(); ctx.setLineDash([]);
  for (const key in d.acc) { ctx.strokeStyle = cols[key]; ctx.fillStyle = cols[key]; ctx.beginPath(); let st = false; d.sizes.forEach((s, i) => { const [a, b] = d.acc[key][i]; if (!b) return; const v = a / b; if (v > 34) return; st ? ctx.lineTo(P.X(s), P.Y(v)) : ctx.moveTo(P.X(s), P.Y(v)); st = true; ctx.fillRect(P.X(s) - 2, P.Y(v) - 2, 4, 4); }); ctx.stroke(); }
  let ly = y0 + 12; for (const key in names) { U.text(ctx, names[key], px + 50, ly, { size: 12, color: cols[key] }); ly += 15; } U.text(ctx, 'dashed: s (Moon et al.)', px + 50, ly, { size: 11, color: '#999' });
  const tot = d.acc.hilbert.reduce((a, b) => a + b[1], 0);
  S.say(`${tot} random square queries on a 64×64 grid. Max dilation |Δx|²/|Δt| (sampled pairs): Hilbert ${d.dil.hilbert.toFixed(2)} (theorem: ≤ 6), Morton ${d.dil.morton.toFixed(0)} (grows with resolution). At s = 16: Hilbert ${(d.acc.hilbert[6][0] / Math.max(1, d.acc.hilbert[6][1])).toFixed(1)}, Morton ${(d.acc.morton[6][0] / Math.max(1, d.acc.morton[6][1])).toFixed(1)}, row-major ${(d.acc.row[6][0] / Math.max(1, d.acc.row[6][1])).toFixed(1)} clusters.`);
  if (tot > 30000) return false;
 }
}
});
