ATLAS.topic({
id: "14.8",
title: "Kitchen sponges and the Menger sponge",
hook: "The Menger sponge is a mathematical object with zero volume, infinite surface and dimension 2.7268. A kitchen sponge also has a lot of surface and a lot of holes. Measure both the same way and they behave very differently.",
status: "theorem",
statusNote: "The Menger sponge's dimension (log 20/log 3), vanishing volume and divergent surface are exact; the kitchen sponge as a non-fractal random porous solid with a typical pore size is a modelling statement, supported by its narrow pore-size distribution rather than by a theorem.",
verdict: { answer: "no", text: "A real kitchen sponge has pores of roughly one characteristic size and its solid is an ordinary three-dimensional material at all scales larger than the pores; its true surface is smooth below the pore size and fills space above it, so it has no long stretch of constant non-integer slope; the demo here covers too short a range to show that cleanly. The Menger sponge is an exact fractal of dimension 2.7268 but is a mathematical construction, not a model of any sponge. Some natural rocks have been reported fractal over limited ranges, but that is a different claim." },
dim: { value: 2.7268, text: "Hausdorff = box dimension of the Menger sponge, log 20 / log 3 ≈ 2.7268 (exact). A kitchen sponge has no such dimension." },
tags: ["Menger sponge", "porous media", "surface area", "porosity", "box counting"],
kin: ["1.4", "6.5", "13.9", "10.6"],
sections: {
plain: `<p>Take a cube. Cut each face into a three-by-three grid, giving 27 small cubes, and remove the cube in the middle of each face and the one at the very centre: 7 removed, 20 left. Do the same to each of the 20, and again, forever. What remains is the Menger sponge, described by Karl Menger in the 1920s. At every stage the volume shrinks to 20/27 of what it was, so in the limit the volume is zero. Yet at every stage the surface area grows, so in the limit the surface is infinite. The sponge is a ghostly object that is all surface and no substance. Its "fractal dimension" is about 2.73: between a surface (2) and a solid (3).</p>
<p>A kitchen sponge is also full of holes and has an enormous surface compared with its weight. Is it a Menger sponge in disguise? No. A kitchen sponge, made of cellulose or polyurethane foam, has holes of about the same size, a millimetre or so, and between the holes there is just solid material. If you look at it with finer and finer rulers, you find at first a rough surface of holes, then smooth solid. It does not keep finding new holes in the same proportion at every finer scale, which is what a fractal does.</p>
<p>The animation makes this comparison by measuring. It builds a Menger sponge of your chosen number of levels and a "kitchen sponge" model with the same fraction of solid and the pore size you set. A slice moves through each one. Then it covers the surface of each with cubes of shrinking size, counts the cubes that touch the surface, and plots the count against the cube size. In theory the Menger line keeps a constant slope of about 2.7 over every scale where it has holes, while a random sponge goes from slope 2 (smooth surface) to 3 (surface fills everything). On this small grid the two plots are hard to tell apart, and the page says so.</p>
<p>The point: a lot of surface and many holes does not make a fractal. Fractal means the same pattern of holes at every scale, over many scales.</p>`,
claim: `<p>The Menger sponge <span class="m">M</span> has box and Hausdorff dimension <span class="m">log 20/log 3 ≈ 2.7268</span>, Lebesgue measure zero and, at stage <span class="m">n</span>, surface area <span class="m">2(20/9)<sup>n</sup> + 4(8/9)<sup>n</sup> → ∞</span>. Random porous solids with a typical pore size, such as kitchen sponges, have a box-count of their surface whose local slope crosses from 2 to 3 around the pore size, not a plateau at a non-integer value.</p>`,
math: `<h3>The Menger sponge</h3>
<p>Let <span class="m">M<sub>0</sub> = [0,1]³</span> and let <span class="m">M<sub>n+1</sub></span> be the union of the 20 images of <span class="m">M<sub>n</sub></span> under the similarities of ratio 1/3 that map the cube onto the 20 sub-cubes of the 3×3×3 subdivision that remain (the 8 corners and 12 edge-centres). <span class="m">M = ∩ M<sub>n</sub></span> is the attractor of this iterated function system. The open set condition holds, so by Hutchinson's theorem and Moran's equation</p>
<div class="eq">20 · (1/3)<sup>s</sup> = 1   ⟹   s = log 20/log 3 = 2.72683…,</div>
<p>which is both the Hausdorff and the box dimension. Volume: <span class="m">vol(M<sub>n</sub>) = (20/27)<sup>n</sup> → 0</span>. Surface area of <span class="m">M<sub>n</sub></span>: each iteration replaces each remaining cube by 20 cubes of ratio 1/3, which multiplies the surface of the kept faces by 20/9 and adds tunnel walls; the closed form is <span class="m">S<sub>n</sub> = 2(20/9)<sup>n</sup> + 4(8/9)<sup>n</sup></span> (check: <span class="m">S<sub>0</sub> = 6</span>), which grows without bound. Menger proved in 1926 that <span class="m">M</span> is a universal curve: it contains a homeomorphic copy of every compact one-dimensional metric space, which is a topological, not a metric, property.</p>
<h3>Box counting of a finite sponge</h3>
<p>Counting boxes of side <span class="m">ε = 3<sup>−k</sup></span> that meet <span class="m">M<sub>n</sub></span> gives <span class="m">20<sup>k</sup></span> for <span class="m">k ≤ n</span>, so the slope of <span class="m">log N</span> against <span class="m">log(1/ε)</span> is exactly <span class="m">log 20/log 3</span> down to the finest level <span class="m">ε = 3<sup>−n</sup></span>; at <span class="m">ε &lt; 3<sup>−n</sup></span> the surface is smooth and the count for the surface grows like <span class="m">ε<sup>−2</sup></span>.</p>
<h3>A random porous solid</h3>
<p>For a random solid with a typical pore size <span class="m">ℓ</span> (for instance, a thresholded Gaussian random field with a band-limited spectrum around wavelength <span class="m">ℓ</span>), the surface is smooth below <span class="m">ℓ</span> (local slope 2), and above <span class="m">ℓ</span> every box of size <span class="m">ε ≫ ℓ</span> contains surface, so the count equals <span class="m">(L/ε)³</span> (slope 3). The crossover is centred on the pore size. A pore-size distribution that spans several decades (as in some rocks) produces a longer intermediate slope, which is how fractal pore structure is detected in rocks: Katz and Thompson (1985) reported sandstone pore spaces that look fractal over about one to three decades of length, a finding that has been debated since.</p>`,
sim: `<p>Both objects are 81×81×81 voxel grids. The Menger sponge of level <span class="m">n</span> (your control) is built by the base-3 digit test: a voxel is solid if, in each of the first <span class="m">n</span> ternary digits, at most one of its three coordinates has the digit 1. The "kitchen sponge" is a thresholded sum of 14 random plane waves of wavelength near your pore size (in voxels), with the threshold chosen to match the Menger solid fraction <span class="m">(20/27)<sup>n</sup></span> so the comparison is at equal porosity.</p>
<p>The two panels show the same horizontal slice, whose height sweeps slowly up and down. The right panel plots the 3D box count of the surface voxels (solid voxels with an empty face-neighbour) for box sizes 1 to 81 voxels, on log-log axes. Slopes are fitted over box sizes 3 to 27 voxels. Be careful reading the result: over this short range (under 1 decade) both curves are close to straight lines of similar slope, and the Menger fit comes out below 2.727 because the grid is coarse. That is the honest lesson of the plate: a box-count slope measured over under a decade cannot tell a fractal from a random porous solid. What separates them is the range of scales, which only the exact construction guarantees. Voxelisation limits the Menger sponge to 4 levels.</p>`,
caveats: `<p>The random model has a single typical pore size by construction; real sponges have a pore-size distribution of finite width, and polyurethane and cellulose sponges differ. The resolution limit (81 voxels) means the "fractal range" of the level-4 Menger sponge is only 1.6 decades. Nothing here is a measurement of a real sponge. The claim that kitchen sponges are not fractal rests on their having a narrow pore-size range, which is standard but approximate.</p>`,
uses: `<p>No established practical use of the Menger sponge itself beyond mathematics and teaching, and no practical use of fractal dimension for kitchen sponges. Real engineering questions about porous materials (surface area per volume, permeability, pore-size distribution) are answered with measured pore-size distributions, gas adsorption and imaging; fractal pore-structure models of rocks (Katz and Thompson 1985) are used as research tools in petrophysics.</p>`,
frontier: `<p>Recent work studies the geometry of random fractal sponges, spectral properties of the Menger sponge (heat kernel and Laplacian), hierarchical and fractal-inspired porous materials made by additive manufacturing, and the 3D analogue of the Sierpinski carpet's Brownian motion.</p>`,
build: `<p>3D-print a level-2 Menger sponge and a random-foam block of equal mass, weigh them wet after soaking, and see how much water each holds and how fast it drains. Then compute the box counts of CT scans or voxel models of both. You will see the difference between holes at every scale and holes at one scale.</p>`
},
sources: [
 { t: "K. Menger, Allgemeine Räume und Cartesische Räume, Proc. Akad. Amsterdam 29 (1926) 476–482." },
 { t: "J. E. Hutchinson, Fractals and self-similarity, Indiana Univ. Math. J. 30 (1981) 713–747.", u: "https://doi.org/10.1512/iumj.1981.30.30055" },
 { t: "A. J. Katz, A. H. Thompson, Fractal sandstone pores: implications for conductivity and pore formation, Phys. Rev. Lett. 54 (1985) 1325–1328.", u: "https://doi.org/10.1103/PhysRevLett.54.1325" },
 { t: "B. B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982)." }
],
controls: [
 { k: "n", label: "Menger levels n", min: 1, max: 4, step: 1, v: 3 },
 { k: "pore", label: "Kitchen-sponge pore size (voxels)", min: 6, max: 30, step: 4, v: 14 }
],
sim: {
 init(S) {
  const G = 81, d = S.data, n = S.p.n, rnd = S.rand, U = S.U; d.G = G;
  const N = G * G * G, men = new Uint8Array(N), dig = new Int8Array(G * 4);
  for (let v = 0; v < G; v++) { let r = v; for (let k = 3; k >= 0; k--) { dig[v * 4 + k] = r % 3; r = (r - r % 3) / 3; } }
  for (let z = 0; z < G; z++) for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) { let ok = 1; for (let k = 0; k < n; k++) { const c = (dig[x * 4 + k] === 1) + (dig[y * 4 + k] === 1) + (dig[z * 4 + k] === 1); if (c >= 2) { ok = 0; break; } } men[(z * G + y) * G + x] = ok; }
  d.men = men; const phi = Math.pow(20 / 27, n);
  // kitchen model
  const M = 14, kk = 6.2832 / S.p.pore, waves = []; for (let m = 0; m < M; m++) { let a = U.gauss(rnd), b = U.gauss(rnd), c = U.gauss(rnd); const l = Math.hypot(a, b, c); const k = kk * (0.8 + 0.4 * rnd()); waves.push([a / l * k, b / l * k, c / l * k, 6.2832 * rnd()]); }
  const f = new Float32Array(N); const cx = new Float32Array(G * M), sx = new Float32Array(G * M);
  for (let z = 0; z < G; z++) for (let y = 0; y < G; y++) { for (let x = 0; x < G; x++) { let s = 0; for (let m = 0; m < M; m++) { const w = waves[m]; s += Math.cos(w[0] * x + w[1] * y + w[2] * z + w[3]); } f[(z * G + y) * G + x] = s; } }
  const sorted = Float32Array.from(f).sort(); const thr = sorted[Math.min(N - 1, Math.floor(phi * N))];
  const kit = new Uint8Array(N); for (let i = 0; i < N; i++) kit[i] = f[i] <= thr ? 1 : 0; d.kit = kit; d.phi = phi;
  const sizes = [1, 2, 3, 4, 6, 9, 13, 20, 27, 40, 54, 81];
  const bcount = arr => {
   const pts = []; for (let z = 0; z < G; z++) for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) { const i = (z * G + y) * G + x; if (!arr[i]) continue; if (x === 0 || y === 0 || z === 0 || x === G - 1 || y === G - 1 || z === G - 1 || !arr[i - 1] || !arr[i + 1] || !arr[i - G] || !arr[i + G] || !arr[i - G * G] || !arr[i + G * G]) pts.push(x, y, z); }
   const xs = [], ys = []; for (const s of sizes) { const m = Math.ceil(G / s) + 1, bm = new Uint8Array(m * m * m); let c = 0; for (let i = 0; i < pts.length; i += 3) { const id = ((Math.floor(pts[i + 2] / s)) * m + Math.floor(pts[i + 1] / s)) * m + Math.floor(pts[i] / s); if (!bm[id]) { bm[id] = 1; c++; } } xs.push(Math.log(1 / s)); ys.push(Math.log(c)); }
   const sel = sizes.map((s, i) => s >= 3 && s <= 27 ? i : -1).filter(i => i >= 0); return { xs, ys, slope: U.slope(sel.map(i => xs[i]), sel.map(i => ys[i])), nsurf: pts.length / 3 };
  };
  d.bm = bcount(men); d.bk = bcount(kit); d.buf1 = U.buffer(G, G); d.buf2 = U.buffer(G, G);
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, G = d.G, z = Math.floor(40 + 39 * Math.sin(S.t * 0.45));
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) { const i = (z * G + y) * G + x, j = y * G + x; if (d.men[i]) d.buf1.set(j, 232, 214, 168); else d.buf1.set(j, 24, 22, 32); if (d.kit[i]) d.buf2.set(j, 240, 214, 90); else d.buf2.set(j, 24, 22, 32); }
  const ps = Math.min(W * 0.27, H * 0.5), px = 16, py = 60;
  ctx.imageSmoothingEnabled = false; d.buf1.put(); ctx.drawImage(d.buf1.canvas, px, py, ps, ps); d.buf2.put(); ctx.drawImage(d.buf2.canvas, px + ps + 16, py, ps, ps); ctx.imageSmoothingEnabled = true;
  U.text(ctx, 'Menger sponge, level ' + S.p.n, px, py - 10); U.text(ctx, 'Random "kitchen" sponge', px + ps + 16, py - 10);
  U.text(ctx, 'horizontal slice at height ' + z + ' / 80 (solid = light)', px, py + ps + 20, { size: 12, color: 'rgba(255,255,255,.65)' });
  U.text(ctx, 'solid fraction of both: ' + (d.phi * 100).toFixed(0) + '%  (Menger: (20/27)^n)', px, py + ps + 40, { size: 12, color: 'rgba(255,255,255,.65)' });
  const qx = px + 2 * ps + 80, qw = W - qx - 24, qy = 50, qh = H * 0.55;
  const all = d.bm.ys.concat(d.bk.ys); const P = U.plot(ctx, qx, qy, qw, qh, [-Math.log(81) - 0.1, 0.1], [Math.min(...all) - 0.4, Math.max(...all) + 0.4], { xl: 'log(1 / box size)', yl: 'log(boxes touching the surface)', title: '3D box count of the surface' });
  const draw = (r, col) => { ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.beginPath(); r.xs.forEach((x, i) => i ? ctx.lineTo(P.X(x), P.Y(r.ys[i])) : ctx.moveTo(P.X(x), P.Y(r.ys[i]))); ctx.stroke(); r.xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(r.ys[i]), 3, 0, 7); ctx.fill(); }); };
  draw(d.bk, '#ffb347'); draw(d.bm, '#8fd3ff');
  const x0 = -Math.log(27), y0 = d.bm.ys[8]; ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.setLineDash([4, 4]); for (const sl of [2, 3]) { ctx.beginPath(); ctx.moveTo(P.X(-Math.log(81)), P.Y(y0 + sl * (-Math.log(81) - x0))); ctx.lineTo(P.X(0), P.Y(y0 + sl * (0 - x0))); ctx.stroke(); } ctx.setLineDash([]);
  U.text(ctx, 'dashed: slope 2 and slope 3', qx + 8, qy + qh - 8, { size: 11, color: 'rgba(255,255,255,.6)' });
  U.text(ctx, 'Menger (blue): fitted slope ' + d.bm.slope.toFixed(2) + '   exact value 2.727', qx, qy + qh + 40, { size: 14, color: '#8fd3ff' });
  U.text(ctx, 'random sponge (orange): fitted slope ' + d.bk.slope.toFixed(2), qx, qy + qh + 64, { size: 14, color: '#ffb347' });
  S.say('Surface box-count slope over boxes 3 to 27 voxels: Menger sponge ' + d.bm.slope.toFixed(2) + ' (exact value log 20 / log 3 = 2.727; the coarse grid biases the fit), random porous solid ' + d.bk.slope.toFixed(2) + '. Over so short a range the two look alike: a slope alone does not prove a fractal. Voxel models, not data.');
 }
}
});
