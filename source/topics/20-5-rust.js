ATLAS.topic({
id: "20.5",
title: "Rust and corrosion fronts",
hook: "Corrosion eats into metal along rough, branching fronts. A laboratory study of pitting corrosion in thin aluminium films measured a fractal dimension of about 1.33 for the boundary of the corroded region, the value that percolation theory predicts for the accessible edge of a critical cluster.",
verdict: { answer: "partly", text: "For one carefully prepared case, pitting of thin aluminium films, the boundary of the corroded cluster was measured as fractal with dimension 1.33 ± 0.01 (Balázs 1996), matching the percolation value 4/3 for the external perimeter. That does not extend to rust on a household nail: I found no verified measurement for it." },
status: "empirical",
statusNote: "Balázs (1996) measured D = 1.33 ± 0.01 for pitted aluminium thin films, consistent with the percolation prediction 4/3 for the external perimeter (Aizenman, Duplantier and Aharony 1999); general rusting of bulk iron or steel is not covered by a verified fractal measurement.",
dim: { value: 1.33, approx: true, text: "Box dimension of the boundary of the corroded cluster in thin aluminium films, 1.33 ± 0.01 (Balázs 1996); equal to the percolation external perimeter dimension 4/3." },
tags: ["corrosion", "percolation", "pitting", "thin film", "front"],
kin: ["20.4", "20.9", "9.3", "13.4"],
sections: {
plain: `<p>Metal does not rust evenly. Under a thin protective film some spots are weaker than others, and the corrosion creeps through the weak spots and stops where it meets strong ones. If weak spots are scattered at random and corrosion spreads from weak spot to touching weak spot, then the corroded region is a cluster in the sense of percolation theory. When the fraction of weak spots is close to a critical value, that cluster is a rough, branching object with a boundary that is fractal.</p>
<p>Balázs (Physical Review E, 1996) studied the pitting of thin aluminium films in an etching solution and measured the dimension of the boundary of the corroded region as 1.33 ± 0.01. Percolation theory says that the external perimeter of a critical cluster in the plane has dimension 4/3, which is 1.333. The two values agree.</p>
<p>The result is for a thin film that is effectively two-dimensional. The animation shows the percolation picture: a lattice with a fraction p of weak sites, corrosion spreading from the left edge, and a live box count of the front.</p>`,
claim: `<p>Balázs (Phys. Rev. E 54, 1183–1189, 1996) reports a fractal dimension D<sub>f</sub> = 1.33 ± 0.01 for pitting in aluminium thin films. Aizenman, Duplantier and Aharony (arXiv:cond-mat/9901018, 1999) show that the external perimeter of two-dimensional critical percolation has dimension 4/3. Saleur and Duplantier (Phys. Rev. Lett. 58, 2325, 1987) give the dimension of the hull (the full boundary including fjords) of a critical cluster, 7/4, as I recall it; I did not re-verify this number.</p>`,
math: `<h3>Site percolation</h3>
<p>Each lattice site is weak with probability <span class="m">p</span>. Corrosion spreads between neighbouring weak sites from a starting pit. In the square lattice the critical value for site percolation is <span class="m">p<sub>c</sub> ≈ 0.5927</span>. Below it the corroded region is finite; above it, it percolates and its boundary is smooth on large scales.</p>
<h3>Perimeters</h3>
<p>At <span class="m">p = p<sub>c</sub></span> the boundary of the cluster has several definitions. The hull includes all deep fjords; the external perimeter (what a large ball could touch from outside) is simpler. The external perimeter has dimension <span class="m">4/3</span> (Aizenman et al.), which is the value Balázs found.</p>
<h3>The measurement here</h3>
<p>The animation takes the sites outside the corroded cluster that can be reached from the border of the lattice through unetched sites that have at most two corroded sites in their 3 by 3 neighbourhood (so narrow necks are closed) and counts as the front all corroded sites touching one of them. It then box-counts the front at sizes from 2 to 16 sites. This is an approximation of the external perimeter, not the exact definition.</p>`,
sim: `<p>A 200 by 200 lattice. A fraction <b>p</b> of sites is weak; corrosion starts at one pit in the middle (the program draws up to 400 random lattices and keeps one whose cluster is large and does not touch the border) and spreads through touching weak sites, a breadth-first spread drawn in orange (older sites darker). The <b>Speed</b> control sets sites corroded per frame. When the corroded cluster has stopped growing, a new random lattice is drawn. The front (see above) is drawn in white and its box-count slope is printed against the published 1.33 ± 0.01 and the percolation value 4/3. Because the lattice is only 200 sites wide, the range of scales is short, so the number is only a rough estimate; away from <span class="m">p<sub>c</sub></span> the slope tends toward 1.</p>`,
caveats: `<p>The model is percolation on a square lattice, a standard idealisation; it does not include electrochemistry, a time-dependent dissolution rate or three-dimensional pit growth. The finite lattice limits the measured range of scales to about one decade, and my front definition is an approximation of the external perimeter. The Balázs result applies to thin films of aluminium under specific conditions. I did not verify any measurement of roughness exponents or fractal dimension of corrosion of bulk steel or of ordinary rust.</p>`,
frontier: `<p>Pitting and corrosion fronts are an active field of materials science; I did not verify specific recent papers on fractal descriptions for this plate.</p>`,
build: `<p>Write the percolation model yourself: random weak sites, breadth-first spread from one edge, and a box counting of the boundary. Scan p across 0.5927 and plot the front length as a function of p.</p>`,
uses: `<p>No established practical use of the fractal dimension of corrosion fronts that I could verify. Corrosion engineering uses pit depth and density statistics to assess damage, but I did not verify a use of the fractal dimension itself.</p>`
},
sources: [
 { t: "Balázs, Phys. Rev. E 54 (1996) 1183–1189 (pitting of aluminium thin films, D = 1.33 ± 0.01; I verified the value from the abstract, not the author's initials).", u: "https://doi.org/10.1103/PhysRevE.54.1183" },
 { t: "M. Aizenman, B. Duplantier and A. Aharony, Path-crossing exponents and the external perimeter in 2D percolation, Phys. Rev. Lett. 83 (1999) 1359–1362, arXiv:cond-mat/9901018.", u: "https://arxiv.org/abs/cond-mat/9901018" },
 { t: "H. Saleur and B. Duplantier, Exact determination of the percolation hull exponent in two dimensions, Phys. Rev. Lett. 58 (1987) 2325–2328.", u: "https://doi.org/10.1103/PhysRevLett.58.2325" }
],
controls: [
 { k: "pw", label: "Weak-site fraction p", min: 0.45, max: 0.75, step: 0.05, v: 0.6 },
 { k: "spd", label: "Speed (sites per frame)", min: 200, max: 3000, step: 200, v: 800 }
],
sim: {
 init(S) {
  const d = S.data, n = 200; d.n = n; d.buf = S.U.buffer(n, n); d.hold = 0; d.D = NaN; d.xs = []; d.ys = []; d.fr = []; d.fin = false;
  const grow = () => { const weak = new Uint8Array(n * n), et = new Int32Array(n * n).fill(-1), q = [], pr = S.p.pw; for (let i = 0; i < n * n; i++) weak[i] = S.rand() < pr ? 1 : 0; const c = (n >> 1) * n + (n >> 1); weak[c] = 1; et[c] = 0; q.push(c); let h = 0, edge = false;
   while (h < q.length) { const o = q[h++], x = o % n, y = (o - x) / n; if (x < 2 || y < 2 || x > n - 3 || y > n - 3) { edge = true; continue; } for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const p = (y + dy) * n + x + dx; if (weak[p] && et[p] < 0) { et[p] = et[o] + 1; q.push(p); } } } return { weak, et, q, edge }; };
  let best = null; for (let k = 0; k < 400; k++) { const g = grow(); if (!best || (!g.edge && g.q.length > best.q.length) || (best.edge && !g.edge)) best = g; if (!g.edge && g.q.length > 1500) { best = g; break; } }
  d.weak = best.weak; d.et = best.et; d.q = best.q; d.shown = 1; d.mx = Math.max(1, d.et[d.q[d.q.length - 1]]); { let x0 = n, x1 = 0, y0 = n, y1 = 0; for (const o of d.q) { const x = o % n, y = (o - x) / n; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } const s = Math.min(n, Math.max(x1 - x0, y1 - y0) + 16); d.sx = Math.max(0, Math.min(n - s, Math.round((x0 + x1) / 2 - s / 2))); d.sy = Math.max(0, Math.min(n - s, Math.round((y0 + y1) / 2 - s / 2))); d.ss = s; }
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, n = d.n, et = d.et;
  d.shown = Math.min(d.q.length, d.shown + S.p.spd * 0.005); d.fin = d.shown >= d.q.length; const cnt = Math.floor(d.shown);
  if (d.fin) { d.hold += S.dt; if (d.hold > 1.6) { d.hold = 0; this.init(S); return; } }
  const shownT = new Uint8Array(0);
  if (S.n % 10 === 0 || (d.fin && !d.fr.length)) {
   const cl = new Uint8Array(n * n); for (let i = 0; i < cnt; i++) cl[d.q[i]] = 1;
   const C = (x, y) => x >= 0 && y >= 0 && x < n && y < n && cl[y * n + x] === 1;
   const out = new Uint8Array(n * n), st = [];
   const clear = (x, y) => { if (C(x, y)) return false; let c = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (C(x + i, y + j)) c++; return c <= 2; };
   for (let k = 0; k < n; k++) for (const o of [k, (n - 1) * n + k, k * n, k * n + n - 1]) if (!out[o] && clear(o % n, (o - o % n) / n)) { out[o] = 1; st.push(o); }
   while (st.length) { const o = st.pop(), x = o % n, y = (o - x) / n; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= n || Y >= n) continue; const p = Y * n + X; if (!out[p] && clear(X, Y)) { out[p] = 1; st.push(p); } } }
   d.fr = []; for (let i = 0; i < cnt; i++) { const o = d.q[i], x = o % n, y = (o - x) / n; let t = false; for (let j = -1; j <= 1 && !t; j++) for (let k = -1; k <= 1; k++) { const X = x + k, Y = y + j; if (X >= 0 && Y >= 0 && X < n && Y < n && out[Y * n + X]) { t = true; break; } } if (t) d.fr.push(o); }
   d.xs = []; d.ys = []; if (d.fr.length > 60) for (const e of [2, 3, 4, 6, 8, 12, 16]) { const set = new Set(); for (const o of d.fr) { const x = o % n, y = (o - x) / n; set.add(Math.floor(y / e) * 1000 + Math.floor(x / e)); } d.xs.push(Math.log10(1 / e)); d.ys.push(Math.log10(set.size)); }
   d.D = d.xs.length >= 4 ? U.slope(d.xs, d.ys) : NaN;
  }
  const data = d.buf.data; for (let o = 0; o < n * n; o++) { const q = o * 4; if (d.weak[o]) { data[q] = 58; data[q + 1] = 62; data[q + 2] = 78; } else { data[q] = 96; data[q + 1] = 104; data[q + 2] = 120; } data[q + 3] = 255; }
  for (let i = 0; i < cnt; i++) { const o = d.q[i], q = o * 4, k = 1 - 0.7 * et[o] / d.mx; data[q] = 230 * k + 20; data[q + 1] = 110 * k + 10; data[q + 2] = 40 * k; }
  for (const o of d.fr) { const q = o * 4; data[q] = 255; data[q + 1] = 255; data[q + 2] = 255; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const side = Math.min(H * 0.9, W * 0.52); ctx.save(); ctx.imageSmoothingEnabled = false; d.buf.put(); ctx.drawImage(d.buf.canvas, d.sx, d.sy, d.ss, d.ss, 16, 30, side, side); ctx.restore();
  U.text(ctx, 'one pit spreading: grey = sound, dark = weak, orange = corroded, white = front', 16, 20, { size: 12 });
  const px = 16 + side + 40, pw = W - px - 20, ph = H * 0.42, Pl = U.plot(ctx, px, 40, pw, ph, [-1.2, 0.1], [0, 3.5], { xl: 'log10 (1/ε)', yl: 'log10 N(ε) of the front', title: 'box counting of the corrosion front' });
  ctx.fillStyle = '#8fd3ff'; for (let i = 0; i < d.xs.length; i++) { ctx.beginPath(); ctx.arc(Pl.X(d.xs[i]), Pl.Y(d.ys[i]), 3, 0, 7); ctx.fill(); }
  const ty = 40 + ph + 34;
  U.text(ctx, 'measured front dimension ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + '   (p = ' + S.p.pw.toFixed(2) + ', ' + cnt + ' sites)', px, ty, { color: '#fff' });
  U.text(ctx, 'published: 1.33 ± 0.01 (Balázs 1996), percolation 4/3', px, ty + 20, { size: 11 });
  U.text(ctx, 'critical p for this lattice: 0.593; far from it the cluster is small or compact', px, ty + 38, { size: 11 });
  S.say('Percolation corrosion model from one pit, p = ' + S.p.pw.toFixed(2) + ': measured front dimension ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + '. Published: 1.33 plus or minus 0.01 for pitting of aluminium thin films (Balazs 1996), equal to the percolation external perimeter 4/3. Short range of scales; not a measurement of ordinary rust.');
 }
}
});
