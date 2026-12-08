ATLAS.topic({
id: "13.1",
title: "Neurons: trees that fill the brain",
hook: "A nerve cell reaches out with a branching tree of fibres, dendrites, that must touch thousands of other cells using as little wire as possible. Grow one here and measure how much of the plane its branches fill.",
status: "empirical",
statusNote: "Box-counting dimensions of 2D-projected dendritic arbors are routinely reported (typically between about 1.3 and 1.8, depending on cell type and method); the optimal-wiring explanation is a well-tested model, but the 'fractal' range of scales is short.",
verdict: { answer: "partly", text: "A dendritic arbor looks self-similar, and box counts of its 2D outline give non-integer slopes (values of roughly 1.3–1.8 are reported). But the cell spans only about two decades of size at best (a micrometre-thick twig to a ~1 mm arbor), the box-count slope changes with scale, and the number you get depends on the method. Fractal-like over a limited range, not an exact fractal." },
dim: { value: 1.5, lo: 1.3, hi: 1.8, approx: true, text: "Box-counting dimension of the 2D projection of dendritic arbors, as reported across studies (about 1.3–1.8); it is a descriptive number over a limited range of scales, not a sharp property." },
tags: ["dendrites", "optimal wiring", "box counting", "branching", "neuroscience"],
kin: ["6.2", "13.2", "3.2", "10.5"],
sections: {
plain: `<p>A neuron collects signals through dendrites, thin fibres that branch again and again like a tree seen in winter. The cell has a problem every gardener would recognise: it must reach as many neighbouring cells as possible, but every millimetre of fibre costs materials, energy and signalling time. The compromise looks like a tree whose twigs fill a patch of space without much overlap.</p>
<p>"Fractal" here would mean that if you zoom in on a branch, the pattern of forks looks like the whole tree, and that the amount of space the tree touches grows in a non-whole-number way as you look at finer detail. If you cover a drawing of a neuron with a grid of squares and count how many squares contain some fibre, then shrink the squares, a plain line would give counts that double when the squares halve (dimension 1), a solid blob four times (dimension 2). Dendrites give something in between, and the animation below measures that on a tree it grows in front of you.</p>
<p>Be careful with the word, though. A real neuron has a smallest scale (fibre thickness, about a micrometre) and a largest (the size of the cell), so the "in between" behaviour can hold only over a stretch of roughly one to two factors of ten. The animation shows the typical pattern honestly: at fine scales the count behaves like a line, at coarse scales like a filled disc, and the fractal-looking part is the transition between them. Why it matters: the same simple wiring-cost rule that grows this tree also predicts real measured relations between dendrite length and the number of synapses, which is a more useful test of the idea than any single dimension number.</p>`,
claim: `<p>Dendritic arbors are reported to have box-counting dimensions between about 1.3 and 1.8 when their 2D projections are analysed, and the geometry is well described by trees that balance total wire length against conduction path length. The claim made here is limited: the measured dimension is a descriptive statistic over about one to two decades of scale, and the better-supported quantitative result is a scaling law for wire length, not a fractal dimension.</p>`,
math: `<h3>Box counting</h3>
<p>Cover the projected arbor by squares of side <span class="m">ε</span>; let <span class="m">N(ε)</span> be the number of squares touched. The box dimension is <span class="m">−lim log N(ε)/log ε</span>. In practice the limit is replaced by the slope of <span class="m">log N</span> against <span class="m">log(1/ε)</span> over a finite window. For a finite tree of total length <span class="m">ℓ</span> made of fibres of width <span class="m">w</span>, and extent <span class="m">L</span>:</p>
<div class="eq">N(ε) ≈ ℓ/ε  for  w ≲ ε ≪ (mean spacing between branches),   N(ε) ≈ (L/ε)<sup>2</sup>  for  ε ≫ spacing.</div>
<p>So the slope runs from 1 at fine scales to 2 at coarse scales, and any intermediate "dimension" is the slope in the crossover. This is a theorem-level statement about finite trees, not a measurement, and it is the main reason numerical values from different laboratories differ.</p>
<h3>Optimal wiring</h3>
<p>Cuntz and colleagues (2010) showed that a simple greedy rule reproduces dendrite shapes of many cell types: add target points one at a time, each connected to the existing tree node <span class="m">j</span> that minimises</p>
<div class="eq">cost(i, j) = |x<sub>i</sub> − x<sub>j</sub>| + b · pathlength(root → j),</div>
<p>where the balancing factor <span class="m">b</span> trades total wire (<span class="m">b = 0</span> gives a minimum spanning tree) against short conduction paths (large <span class="m">b</span> gives a star). Real cells have <span class="m">b</span> roughly between 0.2 and 0.6 in their fits.</p>
<p class="thm"><b>Result (Cuntz, Mathy, Häusser, PNAS 2012).</b> Optimal wiring predicts a 2/3 power law between total dendritic length and the number of branch points (and, in the plane, a 1/2 exponent for the length-to-area relation); the exponent fitted to about 6,500 reconstructed neurons was about 0.70. The authors state that dendrites do not follow the 4/3 law of space-filling vascular models.</p>
<p>This is the stronger scaling statement than a fractal dimension: it is a relation between two measured quantities that can be falsified cell by cell.</p>`,
sim: `<p>The animation grows a tree with exactly the Cuntz greedy rule above. Tip positions are drawn uniformly in a disc; a new tip is attached at every step to the node minimising distance plus <span class="m">b</span> times root path length. Line width is proportional to the cube root of the number of tips downstream (a Murray-like rule, drawn for legibility, not fitted). The colour encodes distance travelled from the cell body.</p>
<p>Every 20 frames the drawn tree is rasterised on a 256×256 grid, and box counts are taken at box sizes 2, 4, 8, 16, 32 and 64 pixels. The inset plots <span class="m">log N</span> against <span class="m">log(1/ε)</span> with guide slopes 1 and 2; the fitted slope over 2–32 pixels is printed. Raising <span class="m">b</span> makes the tree straighter and sparser, lowering the number of tips thins the cloud: both visibly change the measured slope. This is a computer model of a wiring rule, not a reconstructed cell.</p>`,
caveats: `<p>Reported dimensions vary with cell class, projection, resolution and fitting window, so comparing 1.4 with 1.6 across papers is usually meaningless. Dendrites are three-dimensional but are mostly analysed in 2D projections. A single line of slope 1.5 through a curve that bends from 1 to 2 can be fitted to almost any tree. The wire-length scaling laws, not the dimension, are the more reliable quantities. The simulated tree here is a model; its measured slope is not a published value for any real neuron.</p>`,
uses: `<p>Verifiable uses are in research, not in medicine. Fractal dimension and related morphometrics are used as descriptors when classifying neuron types and comparing morphologies in databases such as NeuroMorpho.Org, and the optimal-wiring growth rule is used to generate synthetic dendrites for computer models of neurons (Cuntz et al. 2010). There is no established clinical use of dendritic fractal dimension.</p>`,
frontier: `<p>Current work asks which developmental growth rules produce optimal wiring (activity-dependent branching, stretch-and-fill processes), whether the 2/3 law extends to axons and glia, and whether the same cost-benefit logic explains the shapes of other biological trees. The relation between wiring-cost optimisation and fractal descriptors of the whole brain is an open topic.</p>`,
build: `<p>Download a few dozen reconstructed dendrites from a public morphology archive and measure box dimension in a sweep of fitting windows. Plot the dimension against window position and against cell class. You will see for yourself how much of the published spread is the fitting window and not biology, then compare with the 2/3 length-branch point law fitted on the same cells.</p>`
},
sources: [
 { t: "H. Cuntz, F. Forstner, A. Borst, M. Häusser, One rule to grow them all: a general theory of neuronal branching and its practical application, PLoS Comput. Biol. 6 (2010) e1000877.", u: "https://doi.org/10.1371/journal.pcbi.1000877" },
 { t: "H. Cuntz, A. Mathy, M. Häusser, A scaling law derived from optimal dendritic wiring, PNAS 109 (2012) 11014–11018.", u: "https://doi.org/10.1073/pnas.1200430109" },
 { t: "F. Caserta et al., Determination of fractal dimension of physiologically characterized neurons in two and three dimensions, J. Neurosci. Methods 56 (1995) 133–144." },
 { t: "NeuroMorpho.Org, an archive of digitally reconstructed neurons.", u: "https://neuromorpho.org" }
],
controls: [
 { k: "b", label: "Balancing factor b", min: 0, max: 1.2, step: 0.05, v: 0.4 },
 { k: "n", label: "Number of tips", min: 200, max: 1600, step: 100, v: 900 }
],
sim: {
 init(S) {
  const { W, H } = S, n = S.p.n, b = S.p.b, R = Math.min(W * 0.3, H * 0.46), rnd = S.rand;
  const px = new Float32Array(n + 1), py = new Float32Array(n + 1);
  for (let i = 1; i <= n; i++) { const r = R * Math.sqrt(rnd()), a = 6.2832 * rnd(); px[i] = r * Math.cos(a); py[i] = r * Math.sin(a); }
  const d = S.data; d.n = n; d.px = px; d.py = py; d.R = R;
  d.par = new Int32Array(n + 1).fill(-1); d.path = new Float32Array(n + 1); d.cnt = new Float32Array(n + 1);
  d.best = new Int32Array(n + 1); d.cost = new Float32Array(n + 1).fill(1e9); d.inT = new Uint8Array(n + 1);
  d.inT[0] = 1; d.m = 1; d.G = 256; d.grid = new Uint8Array(256 * 256); d.bc = null; d.left = n;
  for (let i = 1; i <= n; i++) { d.best[i] = 0; d.cost[i] = Math.hypot(px[i], py[i]); }
  d.sc = 120 / R;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, b = S.p.b, n = d.n, G = d.G, px = d.px, py = d.py;
  // grow
  const per = 3;
  for (let s = 0; s < per && d.left > 0; s++) {
   let bi = -1, bc = 1e18;
   for (let i = 1; i <= n; i++) if (!d.inT[i] && d.cost[i] < bc) { bc = d.cost[i]; bi = i; }
   const j = d.best[bi]; d.par[bi] = j; d.inT[bi] = 1; d.left--;
   const L = Math.hypot(px[bi] - px[j], py[bi] - py[j]); d.path[bi] = d.path[j] + L;
   for (let a = bi; a >= 0; a = d.par[a]) d.cnt[a]++;
   // raster segment
   const sc = (G / 2 - 1) / d.R, steps = Math.ceil(L * sc * 1.5) + 1;
   for (let q = 0; q <= steps; q++) { const t = q / steps, gx = Math.floor(G / 2 + (px[j] + (px[bi] - px[j]) * t) * sc), gy = Math.floor(G / 2 + (py[j] + (py[bi] - py[j]) * t) * sc); d.grid[gy * G + gx] = 1; }
   for (let i = 1; i <= n; i++) if (!d.inT[i]) { const c = Math.hypot(px[i] - px[bi], py[i] - py[bi]) + b * d.path[bi]; if (c < d.cost[i]) { d.cost[i] = c; d.best[i] = bi; } }
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const cx = W * 0.36, cy = H * 0.5, maxp = d.path.reduce((a, c) => Math.max(a, c), 1);
  ctx.lineCap = 'round';
  for (let i = 1; i <= n; i++) if (d.inT[i]) {
   const j = d.par[i], c = U.cmap('viridis', 0.15 + 0.8 * d.path[i] / maxp);
   ctx.strokeStyle = U.css(c); ctx.lineWidth = 0.5 + 0.55 * Math.cbrt(d.cnt[i]);
   ctx.beginPath(); ctx.moveTo(cx + px[j], cy + py[j]); ctx.lineTo(cx + px[i], cy + py[i]); ctx.stroke();
  }
  ctx.fillStyle = '#ffd36b'; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 7); ctx.fill();
  U.text(ctx, 'Dendritic tree grown by the optimal-wiring rule (colour: distance from cell body)', 14, 22, { size: 13 });
  U.text(ctx, d.left > 0 ? 'tips connected: ' + (n - d.left) + ' / ' + n : 'finished: all ' + n + ' tips connected', 14, H - 12, { color: 'rgba(255,255,255,.7)' });
  // box counting
  if (S.n % 20 === 0 || d.left === 0) {
   const sizes = [2, 4, 8, 16, 32, 64], xs = [], ys = [];
   let g = d.grid, gs = G;
   // count at 1px then reduce by 2 repeatedly
   let cur = g, cs = G; const counts = {};
   for (let s = 1; cs >= 4; s *= 2) {
    if (s >= 2) { const ns = cs / 2, nx = new Uint8Array(ns * ns); for (let y = 0; y < ns; y++) for (let x = 0; x < ns; x++) nx[y * ns + x] = cur[2 * y * cs + 2 * x] | cur[2 * y * cs + 2 * x + 1] | cur[(2 * y + 1) * cs + 2 * x] | cur[(2 * y + 1) * cs + 2 * x + 1]; cur = nx; cs = ns; }
    let c = 0; for (let i = 0; i < cur.length; i++) c += cur[i]; counts[s] = c;
   }
   for (const s of sizes) if (counts[s] > 0) { xs.push(Math.log(1 / s)); ys.push(Math.log(counts[s])); }
   const k = xs.length; d.bc = { xs, ys, slope: k > 3 ? U.slope(xs.slice(0, 5), ys.slice(0, 5)) : 0, all: xs.length };
  }
  const bcx = d.bc;
  if (bcx && bcx.xs.length > 3) {
   const iw = Math.min(250, W * 0.3), ih = Math.min(190, H * 0.38), ix = W - iw - 24, iy = 60;
   ctx.fillStyle = 'rgba(15,16,22,.9)'; ctx.fillRect(ix - 40, iy - 12, iw + 56, ih + 50);
   const xr = [bcx.xs[bcx.xs.length - 1] - 0.2, bcx.xs[0] + 0.2], yr = [Math.min(...bcx.ys) - 0.3, Math.max(...bcx.ys) + 0.3];
   const P = U.plot(ctx, ix, iy, iw, ih, xr, yr, { xl: 'log(1/box size)', yl: 'log(boxes touched)' });
   ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.setLineDash([4, 4]);
   for (const sl of [1, 2]) { ctx.beginPath(); ctx.moveTo(P.X(xr[0]), P.Y(bcx.ys[bcx.ys.length - 1] + (xr[0] - bcx.xs[bcx.xs.length - 1]) * sl)); ctx.lineTo(P.X(xr[1]), P.Y(bcx.ys[bcx.ys.length - 1] + (xr[1] - bcx.xs[bcx.xs.length - 1]) * sl)); ctx.stroke(); }
   ctx.setLineDash([]); ctx.fillStyle = '#8fd3ff'; bcx.xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(bcx.ys[i]), 3, 0, 7); ctx.fill(); });
   U.text(ctx, 'dashed: slope 1 (line) and 2 (filled)', ix + 6, iy + 14, { size: 11, color: 'rgba(255,255,255,.6)' });
   S.say('Measured box slope (2-32 px): ' + bcx.slope.toFixed(2) + '. Published 2D dendrite values: about 1.3 to 1.8 (method-dependent). The slope drifts from 1 at fine scales toward 2 at coarse scales, so no single number describes the tree.');
  }
  if (d.left === 0) return false;
 }
}
});
