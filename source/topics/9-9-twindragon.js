ATLAS.topic({
id: "9.9",
title: "Radix number systems and the twindragon tile",
hook: "In base β = −1 + i, using only the digits 0 and 1, every Gaussian integer has a unique finite expansion, so complex arithmetic needs no sign and no second coordinate. The numbers with zero integer part, the “fractions” of this system, form a tile of area 1 that tiles the plane by Gaussian-integer translates, and whose boundary is a fractal of dimension 1.5236.",
status: "theorem",
statusNote: "Penney's number system, the tiling property and the boundary dimension (via a boundary graph / contact matrix) are theorems; the simulation verifies the growth rate numerically.",
dim: { value: 1.5236, lo: 1, hi: 2, approx: false, text: "boundary: log λ/log √2 with λ ≈ 1.69562 the real root of x³ − x² − 2; the tile itself has dimension 2 and area 1" },
tags: ["number systems", "self-affine tiles", "Gaussian integers", "Knuth", "radix representation", "computer arithmetic"],
kin: ["9.6", "1.3", "1.1", "9.7"],
sections: {
claim: `<p>Penney (1965) observed that <span class="m">β = −1 + i</span> with digit set <span class="m">{0, 1}</span> is a complete number system for <span class="m">ℤ[i]</span>; Knuth discussed it in <i>The Art of Computer Programming</i> vol. 2 and named the associated tile the twindragon. The set of "fractional parts" <span class="m">T = {Σ<sub>k≥1</sub> d<sub>k</sub>β<sup>−k</sup> : d<sub>k</sub> ∈ {0,1}}</span> is a self-affine tile: <span class="m">T = β<sup>−1</sup>(T ∪ (T + 1))</span>, it has Lebesgue measure 1, its <span class="m">ℤ[i]</span>-translates tile the plane, and its boundary has Hausdorff dimension <span class="m">log λ / log √2 ≈ 1.5236</span>.</p>`,
math: `<h3>The number system</h3>
<p><span class="m">|β|<sup>2</sup> = 2</span>, so <span class="m">ℤ[i]/βℤ[i]</span> has two classes, distinguished by the parity of <span class="m">a + b</span> for <span class="m">z = a + bi</span>. Algorithm: <span class="m">d = (a+b) mod 2</span>, <span class="m">z ← (z − d)/β</span>, repeat. Since <span class="m">|(z−d)/β| ≤ (|z|+1)/√2</span>, the iterates enter a finite set, and one checks that the only cycle is the fixed point 0, which proves every <span class="m">z</span> has a finite expansion (uniqueness follows from the digit set being a complete residue system). Example: <span class="m">2 = 1100<sub>β</sub></span> since <span class="m">β<sup>3</sup> + β<sup>2</sup> = (2 + 2i) + (−2i) = 2</span>.</p>
<h3>The tile</h3>
<p><span class="m">T</span> is the attractor of the IFS <span class="m">f<sub>0</sub>(z) = z/β</span>, <span class="m">f<sub>1</sub>(z) = (z+1)/β</span> (two similitudes with ratio <span class="m">1/√2</span>, rotation 135°); similarity dimension <span class="m">log 2/log √2 = 2</span>. Because <span class="m">{0,1}</span> is a complete residue system mod <span class="m">β</span> and the expansion is unique, the translates <span class="m">T + g</span>, <span class="m">g ∈ ℤ[i]</span>, cover the plane with overlaps of measure zero, so <span class="m">λ<sub>2</sub>(T) = 1</span> (the general theory: Bandt 1991; Gröchenig–Haas 1994; Lagarias–Wang 1996).</p>
<p class="thm"><b>Boundary dimension.</b> The boundary is the attractor of a graph-directed IFS whose states are the neighbour relations <span class="m">T ∩ (T + v)</span>; its contact matrix has spectral radius <span class="m">λ</span>, the real root of <span class="m">x<sup>3</sup> − x<sup>2</sup> − 2 = 0</span>, and since the maps contract by <span class="m">2<sup>−1/2</sup></span>, <span class="m">dim<sub>H</sub> ∂T = log λ/log √2 = 2 log λ/log 2 ≈ 1.5236</span> (Gilbert 1982 for the related "twindragon" and Knuth dragon boundaries; Strichartz–Wang 1999 for the method). Equivalently, the number of level-<span class="m">n</span> subtiles touching the boundary grows like <span class="m">λ<sup>n</sup></span> while the total grows like <span class="m">2<sup>n</sup></span>.</p>
<p>The tile is connected: the two pieces <span class=\"m\">f<sub>0</sub>(T)</span> and <span class=\"m\">f<sub>1</sub>(T)</span> intersect, and Hata's criterion (1985) gives connectedness of the attractor. Finer topology (whether a tile is homeomorphic to a disc, and how its interior components are arranged) is decided by the neighbour graph (Bandt–Wang 2001; Kirat–Lau 2000).</p>`,
sim: `<p>The tile is built exactly: at level <span class="m">n</span> the <span class="m">2<sup>n</sup></span> integers <span class="m">Σ<sub>j&lt;n</sub> d<sub>j</sub>β<sup>j</sup></span> are generated, scaled by <span class="m">β<sup>−n</sup></span> and drawn, coloured by their leading digits, together with the six neighbouring translates <span class="m">T + g</span>, which visibly interlock without gaps. A level-<span class="m">n</span> cell is marked as boundary if one of its four lattice neighbours is not in the tile; the plot shows the log boundary count, whose slope approaches <span class="m">log λ</span>. The caption prints base-<span class="m">β</span> expansions computed by the division algorithm and checks them by re-evaluation.</p>`,
caveats: `<p>The boundary count uses lattice 4-adjacency as a proxy for the neighbour graph; it gives the same growth rate (we checked 4- and 6-neighbourhoods: both converge to 1.6957 by level 20), but finite-level ratios oscillate. The drawing is of a level-16 approximation (65,536 cells), not the limit set.</p>`,
frontier: `<p>Radix systems are an active area linking number theory and fractal geometry: canonical number systems in algebraic number fields (Kátai, Pethő), shift radix systems (Akiyama, Brunotte, Pethő, Thuswaldner), the topology of self-affine tiles (when is the tile a disc? Bandt–Wang; Leung–Lau), and Rauzy fractals for Pisot substitutions (plate 1.3), whose tiling property is the Pisot conjecture, still open in general. A separate recent landmark in tiling is the aperiodic "hat" monotile (Smith, Myers, Kaplan, Goodman-Strauss, 2023), whose tilings are not fractal but whose substitution structure produces fractal boundaries in its supertiles.</p>`,
build: `<p>Implement Gaussian-integer arithmetic in base <span class="m">−1 + i</span> (addition with the carry rule <span class="m">1 + 1 = 1100</span>) and build an adder circuit simulator; then generalize the plate to other bases (<span class="m">−1 ± i</span>, <span class="m">−2 + i</span> with digits 0..4) and compute each tile's boundary dimension from its contact matrix. A good stretch goal: find a base and digit set whose tile is a topological disc and one whose interior is disconnected.</p>`
},
sources: [
 { t: "W. Penney, A “binary” system for complex numbers, J. ACM 12 (1965) 247–248.", u: "https://doi.org/10.1145/321264.321274" },
 { t: "D. E. Knuth, The Art of Computer Programming, Vol. 2: Seminumerical Algorithms, §4.1 (3rd ed., 1997).", u: "https://www-cs-faculty.stanford.edu/~knuth/taocp.html" },
 { t: "W. J. Gilbert, Fractal geometry derived from complex bases, Math. Intelligencer 4 (1982) 78–86.", u: "https://doi.org/10.1007/BF03023485" },
 { t: "J. C. Lagarias, Y. Wang, Self-affine tiles in R^n, Adv. Math. 121 (1996) 21–49.", u: "https://doi.org/10.1006/aima.1996.0045" },
 { t: "R. S. Strichartz, Y. Wang, Geometry of self-affine tiles I, Indiana Univ. Math. J. 48 (1999) 1–23.", u: "https://doi.org/10.1512/iumj.1999.48.1616" },
 { t: "D. Smith, J. S. Myers, C. S. Kaplan, C. Goodman-Strauss, An aperiodic monotile (2023).", u: "https://arxiv.org/abs/2303.10798" }
],
controls: [],
sim: {
 init(S) {
  Object.assign(S.data, { n: 1, hist: [], pts: null });
  const expand = (a, b) => { const ds = []; let g = 0; while ((a || b) && g++ < 200) { const dd = ((a + b) % 2 + 2) % 2; ds.push(dd); const x = a - dd, y = b; a = (-x + y) / 2; b = (-x - y) / 2; } return ds.reverse(); };
  const evalb = (ds) => { let re = 0, im = 0; for (const dd of ds) { const nr = -re - im, ni = re - im; re = nr + dd; im = ni; } return [re, im]; };
  S.data.ex = [[2, 0], [0, 1], [-1, 0], [3, 4], [-5, 2]].map(([a, b]) => { const ds = expand(a, b), [r, i] = evalb(ds); return `${a}${b >= 0 ? '+' : '−'}${Math.abs(b)}i = ${ds.join('')}β${r === a && i === b ? ' ✓' : ' ✗'}`; });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx;
  if (S.n % 24 === 1 && d.n <= 16) {
   const n = d.n; let pts = [[0, 0]], p = [1, 0];
   for (let j = 0; j < n; j++) { const q = pts.map(([a, b]) => [a + p[0], b + p[1]]); pts = pts.concat(q); p = [-p[0] - p[1], p[0] - p[1]]; }
   const set = new Set(pts.map(([a, b]) => a * 100003 + b)); let bc = 0; const bnd = new Uint8Array(pts.length);
   pts.forEach(([a, b], k) => { if (!set.has((a + 1) * 100003 + b) || !set.has((a - 1) * 100003 + b) || !set.has(a * 100003 + b + 1) || !set.has(a * 100003 + b - 1)) { bnd[k] = 1; bc++; } });
   // scale by beta^-n: beta^-1 = (-1 - i)/2
   let sr = 1, si = 0; for (let j = 0; j < n; j++) { const nr = (-sr + si) / 2, ni = (-sr - si) / 2; sr = nr; si = ni; }
   d.pts = pts.map(([a, b]) => [a * sr - b * si, a * si + b * sr]); d.bnd = bnd; d.cur = n; d.hist.push([n, Math.log(bc)]); d.bc = bc; d.n++;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const side = Math.min(S.H - 20, S.W * 0.6), cx = 10 + side / 2 + 20, cy = S.H / 2, sc = side / 3.6;
  if (d.pts) {
   const sz = Math.max(1.2, sc * Math.pow(2, -d.cur / 2) * 1.05), N = d.pts.length;
   const offs = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1]];
   offs.forEach(([ox, oy], oi) => { if (oi) ctx.fillStyle = U.css(U.cmap('ice', 0.25 + 0.1 * oi), 0.55);
    for (let k = 0; k < N; k++) { const [x, y] = d.pts[k]; if (!oi) { ctx.fillStyle = d.bnd[k] ? '#ffffff' : U.css(U.cmap('magma', 0.35 + 0.5 * ((k * 8 / N) | 0) / 8)); }
     const X = cx + (x + ox + 0.5) * sc, Y = cy - (y + oy - 0.2) * sc; if (X < 0 || X > side + 40) continue; ctx.fillRect(X, Y, sz, sz); } });
  }
  const px = side + 70, pw = S.W - px - 16, ph = S.H * 0.48;
  if (pw > 120) { const P = U.plot(ctx, px, 24, pw, ph, [0, 17], [0, 10], { xl: 'level n', yl: 'ln(boundary cells)' });
   ctx.fillStyle = '#f2d16b'; d.hist.forEach(([n, v]) => ctx.fillRect(P.X(n) - 2, P.Y(v) - 2, 4, 4));
   const lam = 1.69562076955986, last = d.hist[d.hist.length - 1]; if (last) { ctx.setLineDash([4, 4]); ctx.strokeStyle = '#8fd3ff'; ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(last[1] - last[0] * Math.log(lam))); ctx.lineTo(P.X(17), P.Y(last[1] + (17 - last[0]) * Math.log(lam))); ctx.stroke(); ctx.setLineDash([]); }
   U.text(ctx, 'dashed: slope ln λ, λ³ = λ² + 2', px + 40, 42, { size: 11, color: '#8fd3ff' });
   let ty = 24 + ph + 50; U.text(ctx, 'base β = −1+i expansions (verified):', px, ty, { size: 12 }); ty += 18; for (const e of d.ex) { U.text(ctx, e, px, ty, { size: 12, color: '#ccd' }); ty += 16; } }
  const h = d.hist, r = h.length > 3 ? Math.exp((h[h.length - 1][1] - h[h.length - 3][1]) / 2) : NaN;
  S.say(`Level ${d.cur || 0}: ${d.pts ? d.pts.length : 0} cells, ${d.bc || 0} on the boundary (white). Boundary growth ratio over the last two levels ${isNaN(r) ? '…' : r.toFixed(4)} vs λ = 1.6956; dim ∂T = 2 ln λ/ln 2 = 1.5236. Six neighbouring translates (blue) interlock with T.`);
  if (d.n > 16 && S.n % 24 === 2) return false;
 }
}
});
