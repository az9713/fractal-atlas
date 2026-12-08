ATLAS.topic({
id: "15.3",
title: "Gaudí's tree columns",
hook: "In the Sagrada Família the columns branch like trees to carry the roof. Branching gives a rule you can check with simple statics: how thick must each branch be so that no part is more strained than another?",
verdict: { answer: "no", text: "The nave columns of the Sagrada Família branch like trees over a few levels, and Gaudí designed them as structural equilibrium forms (Huerta 2006). That is branching and natural form, not a fractal: there are only a handful of levels and I know of no evidence that self-similarity was a design principle. The simple branching rule shown here is real mechanics, and the same kind of rule appears in the tree-branching plates." },
status: "mixed",
statusNote: "The tree-like structure and its structural purpose are documented by the basilica and by Huerta; claims that it is 'fractal architecture' are loose. The model here is my own idealised branching column, not a drawing of the building.",
dim: null,
tags: ["architecture", "Gaudí", "branching", "tree", "statics"],
kin: ["11.2", "15.2", "11.4"],
sections: {
plain: `<p>Inside the Sagrada Família in Barcelona, the columns of the nave do not stand like straight pillars. Each column splits into branches higher up, and the branches split again, until the tips meet the vaults of the roof. Antoni Gaudí called them structural trees. The idea was to make the interior feel like a forest, but also to carry the weight in a smart way: the load of the roof is collected by many branch tips and passed down, through thicker and thicker pieces, to the foundation.</p>
<p>There is a simple question behind this. Suppose each branch splits into several thinner ones. How thin can they be? If they are too thin, the material in them is squeezed harder than the trunk and may fail. If they are thicker than needed, material is wasted. The balanced choice is that the total cross-section of the branches at each level equals that of the trunk. Then each bit of stone carries the same push per unit area. For a split into two equal branches, each branch has a radius of about seven tenths of the trunk's.</p>
<p>It is a lovely idea, but let us be careful about the word "fractal". A fractal repeats a pattern at endless smaller scales. The columns of the church have a few levels of branching, they are made of different stones in different places, and they twist into circles at the top. Gaudí's own approach was to find the shapes that carry loads in pure compression, using hanging models of chains and weights. Branching trees resemble fractals; Gaudí's trees are real structures.</p>
<p>The animation turns a column that you design: choose how many branches each piece splits into and how thick they are relative to the parent. The graph measures how much more or less strained each level is than the trunk. At the balanced thickness, the line is flat.</p>`,
claim: `<p>Claims: (1) the nave columns of the Sagrada Família are branched "structural trees"; (2) Gaudí designed tree-shaped supports as equilibrium forms for the vaults (Huerta 2006); (3) in a simple axial-load model, equal stress at every level requires that the total cross-sectional area is the same at each level, which for <span class="m">n</span> equal branches means radius ratio <span class="m">1/√n</span>; (4) this is not evidence that the building is a fractal.</p>`,
math: `<h3>Equal-stress branching</h3>
<p>Let a column of radius <span class="m">r<sub>0</sub></span> carry a vertical load <span class="m">W</span> and split into <span class="m">n</span> branches, each of radius <span class="m">ρ r<sub>0</sub></span>, which split in turn, and so on. At level <span class="m">k</span> there are <span class="m">n<sup>k</sup></span> branches with total cross-section <span class="m">A<sub>k</sub> = n<sup>k</sup> π (ρ<sup>k</sup> r<sub>0</sub>)<sup>2</sup> = (n ρ<sup>2</sup>)<sup>k</sup> A<sub>0</sub></span>. If the whole load <span class="m">W</span> is carried at every level, the average axial stress is <span class="m">σ<sub>k</sub> = W / A<sub>k</sub> = σ<sub>0</sub> (n ρ<sup>2</sup>)<sup>−k</sup></span>. It is constant if <span class="m">n ρ<sup>2</sup> = 1</span>, that is <span class="m">ρ = 1/√n</span>: 0.71 for two branches, 0.58 for three, 0.50 for four.</p>
<p>This is the same area-preserving rule that Leonardo da Vinci noticed for tree branches and is discussed in plate 11.2. It ignores bending, wind, self-weight and buckling, all of which matter in a real column, and which Gaudí's equilibrium (funicular) approach handles in a different way.</p>
<h3>What the building does</h3>
<p>The basilica's own information describes the nave columns as tree-like, with inclined columns branching at different heights to carry vaults and windows, built from different stones by position (sandstone in the side naves, granite in the central nave, basalt and porphyry at the crossing), and with a polygonal or star-shaped base that twists into a circle higher up, described as the intersection of two helicoidal twists. The capital is described as like the knot of a tree from which the branches spring. Huerta (2006) states that Gaudí designed tree-forms of equilibrium for the supports of the vaults and studies them with limit analysis. I did not verify any dimensions or measurements of the real columns, so none are used here.</p>`,
sim: `<p>The picture is a branching column rotating in front of you, drawn with thickness proportional to radius. The column is built by the rule above with <b>Branches per split</b> (2 to 4) and <b>Radius ratio</b> (0.4 to 0.9, child radius divided by parent radius) over 4 levels; the angle between branches and their lengths are fixed at random-looking but reproducible values. The graph measures, from the drawn geometry, the total cross-sectional area of each level and plots the stress relative to the trunk, <span class="m">σ<sub>k</sub> / σ<sub>0</sub></span>, on a log scale, with the formula above as a dashed line. When the radius ratio is near <span class="m">1/√n</span> the dots lie on a flat line at zero (equal stress). Thinner branches give stress rising with height; thicker branches give lower stress at the top and use more material.</p>`,
caveats: `<p>This is an idealised model of the axial load only. A real column also carries bending, wind and self-weight, and fails by buckling as well as crushing. The branches here all have the same angles and lengths and carry equal shares of the load. The Sagrada Família columns have different numbers of branches, different stones and a twisting cross-section, and I did not model any of those. The picture does not claim that the church is a fractal.</p>`,
frontier: `<p>Engineers study "tree columns" and branching supports as a way of covering large spans with fewer, slimmer supports, and use computer optimisation (topology optimisation) to find branching shapes that carry given loads with minimum material. Whether optimal supports resemble branching trees at several scales is an active question in structural design.</p>`,
build: `<p>Build a three-level branching tree in a drawing program with a radius ratio of 1/√2 and check, with a ruler, that the sum of the squares of the radii is the same at each level. Then build a small version from cardboard tubes and test whether it holds a book. Compare it with a version where the branches are too thin.</p>`,
uses: `<p>The Sagrada Família's tree-shaped columns are a real built use of branching supports (Gaudí; Huerta 2006). The equal-area branching rule is a standard simple statement of how a branching support or pipe system can keep stress or flow balanced. I do not know of an established practical use of fractal geometry as such in structural design, so none is claimed.</p>`
},
sources: [
 { t: "S. Huerta, Structural design in the work of Gaudí, Architectural Science Review (2006).", u: "https://oa.upm.es/703/" },
 { t: "Sagrada Família, Information booklet 9: Interior of the basilica, Junta Constructora de la Sagrada Família.", u: "https://sagradafamilia.org/documents/20142/1000561/Booklet_09.pdf/283a74b1-9c07-cedb-6211-cf3cb4db7aad" },
 { t: "C. Eloy, Leonardo's rule, self-similarity, and wind-induced stresses in trees, Phys. Rev. Lett. 107 (2011) 258101.", u: "https://doi.org/10.1103/PhysRevLett.107.258101" },
 { t: "B. B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982)." }
],
controls: [
 { k: "n", label: "Branches per split", min: 2, max: 4, step: 1, v: 2 },
 { k: "rho", label: "Radius ratio (child / parent)", min: 0.4, max: 0.9, step: 0.05, v: 0.7 }
],
sim: {
 init(S) {
  const d = S.data, p = S.p, n = p.n, rho = p.rho, LV = 4, rnd = S.rand; d.segs = []; d.A = new Array(LV + 1).fill(0);
  const rec = (x, y, z, dx, dy, dz, len, r, k, az0) => {
   const x1 = x + dx * len, y1 = y + dy * len, z1 = z + dz * len; d.segs.push([x, y, z, x1, y1, z1, r, k]); d.A[k] += Math.PI * r * r;
   if (k >= LV) return;
   for (let j = 0; j < n; j++) {
    const az = az0 + j * 2 * Math.PI / n + (rnd() - 0.5) * 0.4, tilt = 0.5 + (rnd() - 0.5) * 0.12;
    // child direction: tilt away from parent direction
    let ax = -dy, ay = dx, az2 = 0; let al = Math.hypot(ax, ay); if (al < 1e-6) { ax = 1; ay = 0; al = 1; } ax /= al; ay /= al;
    const bx = dy * az2 - dz * ay, by = dz * ax - dx * az2, bz = dx * ay - dy * ax;
    const ca = Math.cos(az), sa = Math.sin(az), ux = ax * ca + bx * sa, uy = ay * ca + by * sa, uz = az2 * ca + bz * sa;
    let ndx = dx * Math.cos(tilt) + ux * Math.sin(tilt), ndy = dy * Math.cos(tilt) + uy * Math.sin(tilt), ndz = dz * Math.cos(tilt) + uz * Math.sin(tilt); const nl = Math.hypot(ndx, ndy, ndz);
    rec(x1, y1, z1, ndx / nl, ndy / nl, ndz / nl, len * 0.74, r * rho, k + 1, az + 0.7);
   }
  };
  rec(0, 0, 0, 0, 0, 1, 1.4, 0.11, 0, 0);
  d.th = []; d.me = []; for (let k = 0; k <= LV; k++) { d.me.push(Math.log10(d.A[k] / d.A[0])); d.th.push(-k * Math.log10(n * rho * rho)); }
  // measured stress relative: sigma_k/sigma_0 = A0/Ak
  d.me = d.A.map(a => Math.log10(d.A[0] / a)); d.LV = LV;
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, a = S.t * 0.5, ca = Math.cos(a), sa = Math.sin(a), tl = 0.25, ct = Math.cos(tl), st = Math.sin(tl);
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const pw = W * 0.5, sc = (H - 70) / 4.2, cx = 8 + pw / 2, by = H - 30;
  const pr = d.segs.map(s => { const f = (x, y, z) => { const X = x * ca - y * sa, Y = x * sa + y * ca; return [X, z * ct + Y * st, Y * ct - z * st]; }; const A = f(s[0], s[1], s[2]), B = f(s[3], s[4], s[5]); return { A, B, r: s[6], k: s[7], d: (A[2] + B[2]) / 2 }; });
  pr.sort((u, v) => u.d - v.d);
  const cols = ['#c9a27a', '#d9b48a', '#e6c8a0', '#f0dab8', '#f7e8cf'];
  ctx.lineCap = 'round';
  for (const s of pr) { ctx.strokeStyle = cols[s.k]; ctx.lineWidth = Math.max(1, s.r * sc * 2); ctx.beginPath(); ctx.moveTo(cx + s.A[0] * sc, by - s.A[1] * sc * 1); ctx.lineTo(cx + s.B[0] * sc, by - s.B[1] * sc * 1); ctx.stroke(); }
  ctx.fillStyle = '#6b7380'; ctx.fillRect(cx - 1.6 * sc, by + 2, 3.2 * sc, 6);
  U.text(ctx, 'branching column model (my own sketch), turning', 10, 18, { color: '#fff', size: 12 });
  const rx = pw + 80, rw = W - rx - 16, ry = 36, rh = H * 0.5;
  const ys = d.me.concat(d.th), lo = Math.min(-0.5, ...ys) - 0.2, hi = Math.max(0.5, ...ys) + 0.2;
  const P = U.plot(ctx, rx, ry, rw, rh, [-0.2, d.LV + 0.2], [lo, hi], { xl: 'branching level (0 = trunk, 4 = finest twigs)', yl: 'log10 of stress relative to the trunk', title: 'is every level equally strained?' });
  ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.moveTo(P.X(-0.2), P.Y(0)); ctx.lineTo(P.X(d.LV + 0.2), P.Y(0)); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.setLineDash([5, 4]); ctx.beginPath(); d.th.forEach((v, k) => { if (k) ctx.lineTo(P.X(k), P.Y(v)); else ctx.moveTo(P.X(k), P.Y(v)); }); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#8fd3ff'; d.me.forEach((v, k) => { ctx.beginPath(); ctx.arc(P.X(k), P.Y(v), 4, 0, 7); ctx.fill(); });
  const eq = 1 / Math.sqrt(p.n);
  U.text(ctx, 'stress at finest level vs trunk: x' + Math.pow(10, d.me[d.LV]).toFixed(2) + '   (formula: x' + Math.pow(p.n * p.rho * p.rho, -d.LV).toFixed(2) + ')', rx, ry + rh + 36, { color: '#fff', size: 12 });
  U.text(ctx, 'equal stress needs ratio ' + eq.toFixed(2) + ' for ' + p.n + ' branches; you chose ' + p.rho.toFixed(2), rx, ry + rh + 54, { color: 'rgba(255,255,255,.7)', size: 12 });
  S.say('Branching column, ' + p.n + ' branches, radius ratio ' + p.rho + '. Measured stress at the finest level is x' + Math.pow(10, d.me[d.LV]).toFixed(2) + ' the trunk value, formula (n rho^2)^-4 gives x' + Math.pow(p.n * p.rho * p.rho, -d.LV).toFixed(2) + '. Equal stress needs ratio 1/sqrt(n) = ' + eq.toFixed(2) + '. Axial-load model only; the building is not claimed to be a fractal.');
 }
}
});
