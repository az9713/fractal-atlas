ATLAS.topic({
id: "6.7",
tour: { k: "ang", values: [1375, 1300, 1340, 1410, 1450] },
title: "Romanesco: a cone of cones",
hook: "A Romanesco cauliflower is a spiral of buds, each bud a smaller spiral of buds, each of those smaller again. The self-similarity is real over three or four generations and then stops, because the plant is finite. The 2021 explanation is a gene-network one: the buds fail to become flowers and keep re-initiating shoots.",
status: "mixed",
statusNote: "Mixed. The golden-angle spiral arrangement is a geometric theorem about packings; the claim that the Romanesco form arises from perturbed floral-identity gene networks is an experimental and modelling result (Azpeitia et al. 2021); the 'fractal dimension' of the head is not a measured quantity here.",
dim: null,
tags: ["phyllotaxis", "golden angle", "Fibonacci", "Romanesco", "meristem", "self-similarity"],
kin: ["6.2", "2.1", "6.9"],
sections: {
claim: `<p>The Romanesco head (a Brassica oleracea cultivar) shows conical buds arranged on Fibonacci spirals, with each bud bearing the same pattern at a smaller scale. Azpeitia and coworkers (Science 2021) report that cauliflower-type curds, including Romanesco, arise because the floral meristem fails to complete its transition to flower identity: meristems repeatedly re-enter a shoot-like state, and a model of the underlying gene network with a delayed floral transition reproduces curd shapes, including the self-similar cone-of-cones form, when the timing parameters are changed. Mathematically, the spiral arrangement follows from placing successive primordia at a divergence angle near the golden angle, 360°(1 − 1/φ) ≈ 137.5°.</p>
<p>This is a statement about mechanism in a particular plant. The self-similarity is a finite-depth cascade of a few generations, not an infinite fractal; assigning a single dimension to the head requires choosing a scaling range, as in plate 5.5.</p>`,
math: `<h3>Vogel spiral</h3>
<p>Place bud <i>n</i> at radius <span class="m">r<sub>n</sub> = c√n</span> and azimuth <span class="m">θ<sub>n</sub> = nα</span> (Vogel 1979). Equal area per bud follows from the √n law. With α = 2π(1 − 1/φ) the nearest neighbours of a bud differ from it in index by consecutive Fibonacci numbers, and the visible spiral families (parastichies) number two consecutive Fibonacci numbers. Because 1/φ has the slowest-converging continued fraction (all partial quotients equal to 1), no rational approximation produces radial gaps; any α near a simple rational produces visible rays instead of a packed disc.</p>
<h3>Cone of cones</h3>
<p>If each of N buds carries a copy of the whole pattern reduced by a linear factor s, the similarity dimension is <span class="m">D = ln N / ln(1/s)</span>, valid only across the generations that exist. The simulation draws a three-level version with N = 21 buds per level and measures nearest-neighbour index offsets, which should be Fibonacci numbers at the golden angle.</p>
<h3>Biology (qualitative)</h3>
<p>Azpeitia et al. link the extra shoot-like iterations to altered expression of floral-identity genes and to developmental timing, and model the effect with a network whose delayed flowering produces meristems that keep budding. I do not reproduce that network here.</p>`,
sim: `<p>The sim places 21 buds on a Vogel spiral with a divergence angle set by the control (in tenths of a degree), and then gives each bud a reduced copy of the same spiral (scale 0.2), and each of those a smaller copy (scale 0.2 again), drawn from above with depth shading. It computes, for a bud near the middle of the base spiral, the index differences to its nearest neighbours in the plane and reports them. At 137.5° they are Fibonacci numbers (typically 5, 8 and 13 for 21 buds); away from it the differences are not and the pattern shows visible rays. The similarity dimension of the three-level model is ln 21/ln 5 ≈ 1.89; it is a property of the construction, not a measurement of the plant.</p>`,
caveats: `<p>Status: mixed. The model is a geometric drawing, not a developmental simulation, and it does not reproduce the gene network of Azpeitia et al. Real Romanesco has a finite number of generations, bud counts that vary, and a cone-shaped three-dimensional surface; the drawing is a top view. I did not verify any published count of generations or spiral numbers for the plant and make no such claim.</p>`,
frontier: `<p>Open questions are how the shoot-versus-flower decision is regulated quantitatively in time, how much the self-similarity is constrained by tissue mechanics, and whether comparable cascades in other plants share the mechanism.</p>`,
build: `<p>Photograph twenty heads from above, mark the buds at two generations, and measure divergence angles and spiral counts; then test whether the ratio of bud sizes between generations is constant.</p>`
},
sources: [
 { t: "E. Azpeitia et al., Cauliflower fractal forms arise from perturbations of floral gene networks, Science 373 (2021) 192–197.", u: "https://hal.archives-ouvertes.fr/hal-03291136" },
 { t: "H. Vogel, A better way to construct the sunflower head, Math. Biosci. 44 (1979) 179–189.", u: "https://scilit.net/publications/1ebc3552fc558e614d07555c96839b9d" },
 { t: "P. Prusinkiewicz, A. Lindenmayer, The Algorithmic Beauty of Plants, Springer (1990)." },
 { t: "R. O. Erickson, The geometry of phyllotaxis, in The Growth and Functioning of Leaves, Cambridge University Press (1983)." }
],
controls: [
 { k: "ang", label: "divergence angle (tenths of degree)", min: 1300, max: 1450, step: 1, v: 1375 },
 { k: "lv", label: "levels", min: 1, max: 3, step: 1, v: 3 }
],
sim: {
 init(S) { S.data.done = false; },
 frame(S) {
  const d = S.data, ctx = S.ctx, W = S.W, H = S.H, al = S.p.ang / 10 * Math.PI / 180, L = S.p.lv, N = 21, s = 0.2;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const side = Math.min(H - 20, W * 0.55), cx = 10 + side / 2, cy = H / 2, R0 = side / 2 * 0.72;
  const pts = []; const rec = (x, y, R, lv) => { for (let n = 1; n <= N; n++) { const r = R * Math.sqrt(n / N), t = n * al, px = x + r * Math.cos(t), py = y + r * Math.sin(t); if (lv === L - 1) { pts.push([px, py, lv]); } else rec(px, py, R * s, lv + 1); } };
  rec(cx, cy, R0, 0);
  const cols = ['#ffd07a', '#9be37a', '#7ad0ff'];
  const ps = L === 1 ? 4 : L === 2 ? 2 : 1.2;
  ctx.fillStyle = cols[Math.min(L - 1, 2)]; for (const p of pts) { ctx.beginPath(); ctx.arc(p[0], p[1], ps, 0, 6.2832); ctx.fill(); }
  // base-level neighbour offsets
  const base = []; for (let n = 1; n <= N; n++) { const r = Math.sqrt(n / N), t = n * al; base.push([r * Math.cos(t), r * Math.sin(t)]); }
  const m = 11, dist = []; for (let n = 1; n <= N; n++) if (n !== m) dist.push([Math.hypot(base[n - 1][0] - base[m - 1][0], base[n - 1][1] - base[m - 1][1]), Math.abs(n - m)]);
  dist.sort((a, b) => a[0] - b[0]); const offs = dist.slice(0, 3).map(a => a[1]).sort((a, b) => a - b);
  const fib = new Set([1, 2, 3, 5, 8, 13, 21, 34, 55]); const isF = offs.every(v => fib.has(v));
  const px = side + 40, ty = 60; const T = (t, y, c) => S.U.text(ctx, t, px, y, { size: 13, color: c || '#fff' });
  T(`divergence angle ${(S.p.ang / 10).toFixed(1)} deg (golden angle 137.5)`, ty);
  T(`three nearest neighbours of bud 11 differ in index by ${offs.join(', ')}`, ty + 22);
  T(isF ? 'all three are Fibonacci numbers' : 'not all Fibonacci numbers: radial rays appear', ty + 44, isF ? '#9be37a' : '#ffb070');
  T(`levels ${L}, buds drawn ${pts.length}`, ty + 66);
  T(`similarity dimension ln${N}/ln(1/${s}) = ${(Math.log(N) / Math.log(1 / s)).toFixed(2)} (formula, not a measurement)`, ty + 88, '#99a');
  S.say(`Divergence angle ${(S.p.ang / 10).toFixed(1)} deg: nearest-neighbour index differences ${offs.join(', ')}${isF ? ' (Fibonacci, as theory predicts at the golden angle)' : ' (not Fibonacci; the golden-angle packing is lost)'}. Drawing with ${pts.length} buds over ${L} level(s).`);
  return false;
 }
}
});
