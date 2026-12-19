ATLAS.topic({
id: "11.1",
title: "Is cauliflower a fractal?",
hook: "Break a floret off a cauliflower and it looks like a small cauliflower. Break a piece off that and it happens again. How many times, and what does a measurement say?",
verdict: { answer: "partly", text: "A cauliflower head repeats its own pattern over a few levels, from the whole head (about 10 cm) down to buds of about a millimetre, so at most two decades of scale. Box counting on cross-sections gave a dimension of 1.88 ± 0.02, from which the author inferred about 2.8 for the whole head (S.-H. Kim, 2004). It is a real scaling range, but a short one." },
status: "empirical",
statusNote: "Box-counting dimensions of cauliflower and broccoli cross-sections are published (Kim 2004, preprint); the gene-network explanation is a 2021 peer-reviewed study in Arabidopsis plus modelling. Neither makes a cauliflower a mathematical fractal.",
dim: { value: 1.88, lo: 1.78, hi: 1.88, approx: true, text: "Box (capacity) dimension of a <i>cross-section</i>: 1.88 ± 0.02 for white cauliflower, 1.78 ± 0.02 for green broccoli (Kim 2004). The whole-head value of about 2.8 (cauliflower) is an extrapolation by the author, not a direct measurement." },
tags: ["cauliflower", "phyllotaxis", "meristem", "box counting", "self-similarity"],
kin: ["6.7", "11.8", "13.1"],
sections: {
plain: `<p>Look closely at a cauliflower. The head is made of florets, each floret is made of smaller bumps, and those bumps are made of still smaller ones. Each piece resembles the whole. Mathematicians call a shape like that <i>self-similar</i>, and if the resemblance continues at every scale the shape is a fractal.</p>
<p>A real vegetable cannot go on forever. It is about 10 cm across, and the smallest buds are about a millimetre. That is a factor of at most a hundred, and in practice you can count only a few distinct levels. Within that range, though, the pattern is not just a visual impression. Sang-Hoon Kim cut cauliflowers and broccoli, photographed the cut faces and counted how many small squares are needed to cover the outline at different square sizes. The count rose as a clean power law, with exponent 1.88 for cauliflower. A smooth line would give 1 and a filled area 2, so the outline is nearly space-filling.</p>
<p>Why does a cauliflower do this when a cabbage does not? A 2021 study from a group of plant biologists and modellers found that the growing tips of a cauliflower never finish becoming flowers. They keep starting to flower, fail, and produce more growing tips instead, which spiral out on the surface. Repeat that, and you get buds on buds on buds.</p>
<p>So the honest answer is: yes, over a short range, and for a clear biological reason. No, it is not an endless fractal like the textbook pictures. The animation uses an idealised bud-on-bud model that you can set to 2 to 5 levels, so you can see what happens when the levels run out.</p>`,
claim: `<p>The claim tested here is that a cauliflower head is a <i>statistically self-similar</i> object over a finite range of scales, with a measurable non-integer box dimension. Kim (2004) box-counted vertical cross-sections of white cauliflower and green broccoli and found capacity dimensions of 1.88 ± 0.02 and 1.78 ± 0.02, independent of the direction of the cut. Assuming the head is an isotropic fractal, a section of dimension <span class="m">D<sub>s</sub></span> corresponds to a bulk dimension <span class="m">D = D<sub>s</sub> + 1</span>, which gives about 2.8 and 2.7. That extrapolation is Kim's inference; no one has measured the 3-D dimension of a head directly in the sources I could verify.</p>
<p>The biological explanation (Azpeitia et al., Science 2021) is that the self-similar form is a developmental consequence of perturbed floral gene networks, not a design for packing.</p>`,
math: `<h3>Box dimension of a finite hierarchy</h3>
<p>Let each bud contain <span class="m">m</span> sub-buds, each smaller by a linear factor <span class="m">r</span>. If the construction continued forever and the sub-buds did not overlap (open set condition), the Moran equation <span class="m">m r<sup>D</sup> = 1</span> gives</p>
<div class="eq">D = log m / log(1/r).</div>
<p>For a real head there are only <span class="m">L</span> levels, with smallest bud size <span class="m">r<sup>L</sup></span> (as a fraction of the head). Covering by boxes of side <span class="m">ε</span> gives</p>
<div class="eq">N(ε) ≈ m<sup>k</sup> for ε ≈ r<sup>k</sup>, k ≤ L, and N(ε) ≈ m<sup>L</sup> (ε / r<sup>L</sup>)<sup>0</sup> for ε &lt; r<sup>L</sup>.</div>
<p>So <span class="m">log N</span> against <span class="m">log(1/ε)</span> is a straight line of slope <span class="m">D</span> only between <span class="m">ε = 1</span> and <span class="m">ε = r<sup>L</sup></span>, then flattens (the boxes resolve single points of the finest buds, or, for a smooth bud surface, the slope jumps to the topological value). With <span class="m">r ≈ 0.3–0.4</span> and <span class="m">L = 3–5</span> the scaling range is <span class="m">(1/r)<sup>L</sup> ≈ 30–100</span>, consistent with 1 mm to 10 cm. Any fitted dimension on such a range carries real uncertainty; Kim's quoted ± 0.02 is a regression error, not a bound on systematic error.</p>
<h3>From section to bulk</h3>
<p>For a random isotropic set <span class="m">F ⊂ R<sup>3</sup></span> and a generic plane <span class="m">P</span>, the intersection satisfies <span class="m">dim(F ∩ P) = dim F − 1</span> (Marstrand's slicing theorem holds for Hausdorff dimension in the almost-every-plane sense; for box dimension it is an assumption). That is the step from 1.88 to 2.8.</p>
<h3>Why spirals</h3>
<p>Buds on a normal shoot are initiated at the divergence angle of about 137.5° (golden angle), giving Fibonacci spiral counts (plate 11.8). In a cauliflower mutant, meristems that fail to take floral identity are repeatedly re-initiated on each other, which yields spirals nested within spirals. Azpeitia et al. model this as a gene regulatory network in which meristems pass through a transient floral state and carry a memory of it, coupled to a growth rule; changing the growth dynamics gives cone-shaped, Romanesco-like forms (plate 6.7).</p>`,
sim: `<p>The animation is an <b>idealised model</b>, not data from a vegetable. A bud is a disc. It holds <span class="m">m</span> child discs of radius <span class="m">r</span> times its own, placed on a Vogel (golden-angle) spiral inside it, and this repeats to <span class="m">L</span> levels. The camera zooms in on a path of children, then out again, so you pass through the levels. Below the finest level the bud is a plain disc, which is what a real head shows when you go beyond the millimetre scale.</p>
<p>The inset is a real box count of the centres of the finest buds, on grid sizes <span class="m">2<sup>−1</sup>…2<sup>−8</sup></span> of the head width. It is not comparable with Kim's 1.88: scattered centres fill less space than the solid cut face that Kim photographed. Its slope is fitted over the range where boxes are larger than the finest buds and compared with the similarity value <span class="m">log m / log(1/r)</span>. Because spiral placement makes discs overlap when <span class="m">m r<sup>2</sup></span> is large, the measured value is lower than the similarity value there; the open set condition fails.</p>`,
caveats: `<p>Kim's paper is a preprint on arXiv (cond-mat/0411597 and cond-mat/0409763); I could not find a journal version in the sources I could verify, and the two preprints give the same cauliflower figure. The bulk dimension of 2.8 is not a measurement. Box counting of a single image of a cut face is sensitive to image resolution, threshold and the range of box sizes. No one has shown scaling across more than about two decades because the head is not that large relative to its smallest bud.</p>
<p>The Azpeitia et al. study was done mostly in <i>Arabidopsis</i> mutants with computational modelling, and it explains self-similar curd formation qualitatively; it does not predict a dimension. Whether the cauliflower itself is a fractal in the strict mathematical sense is not even well posed for a 10 cm object.</p>`,
frontier: `<p>Current work asks which gene-network and growth parameters give each form (cauliflower, Romanesco, broccoli) and whether those parameter changes happened during domestication of <i>Brassica oleracea</i>. Quantitative 3-D scanning of heads to measure the true volume dimension and the number of levels, rather than extrapolating from sections, appears not to have been done in the literature I could verify, and would settle the 2.8 figure.</p>`,
build: `<p>Photograph the cut faces of ten different vegetables (cauliflower, broccoli, Romanesco, cabbage, cut mushroom, cut apple), segment them, and box-count each over the same range of box sizes. Plot local slope against box size instead of a single fit. You will see which have a plateau (a real scaling range) and which curve, and you will learn how much the fitted dimension depends on where you choose to fit.</p>`,
uses: `<p>No established practical use. In research, the fractal dimension and level count are used as quantitative descriptors of curd form when comparing mutants and cultivars (Azpeitia et al. 2021 rely on modelling and imaging rather than a single dimension). Nothing in food production or breeding is known to depend on the dimension value.</p>`
},
sources: [
 { t: "S.-H. Kim, Fractal structure of a white cauliflower, arXiv preprint cond-mat/0409763 (2004).", u: "https://arxiv.org/abs/cond-mat/0409763" },
 { t: "S.-H. Kim, Fractal dimensions of a green broccoli and a white cauliflower, arXiv preprint cond-mat/0411597 (2004).", u: "https://arxiv.org/abs/cond-mat/0411597" },
 { t: "E. Azpeitia et al., Cauliflower fractal forms arise from perturbations of floral gene networks, Science 373 (2021) 192–197." },
 { t: "H. Vogel, A better way to construct the sunflower head, Math. Biosci. 44 (1979) 179–189." },
 { t: "B. B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982)." }
],
controls: [
 { k: "L", label: "Levels of buds", min: 2, max: 5, step: 1, v: 4 },
 { k: "m", label: "Buds per bud", min: 3, max: 7, step: 1, v: 5 },
 { k: "r", label: "Shrink factor", min: 0.25, max: 0.5, step: 0.01, v: 0.4 }
],
sim: {
 init(S) {
  const { L, m, r } = S.p, ga = Math.PI * (3 - Math.sqrt(5));
  const off = [];
  for (let j = 0; j < m; j++) { const rho = (1 - r) * Math.sqrt((j + 0.5) / m), a = j * ga; off.push([rho * Math.cos(a), rho * Math.sin(a)]); }
  S.data.off = off; S.data.path = [[0, 0]]; const J = 2 % m;
  let x = 0, y = 0, sc = 1;
  for (let k = 0; k < L + 1; k++) { x += off[J][0] * sc; y += off[J][1] * sc; sc *= r; S.data.path.push([x, y]); }
  // leaf centres
  let pts = [[0, 0, 1]];
  for (let k = 0; k < L; k++) { const nx = []; for (const q of pts) for (const o of off) nx.push([q[0] + o[0] * q[2], q[1] + o[1] * q[2], q[2] * r]); pts = nx; }
  const xs = [], ys = [], kmax = 8;
  for (let k = 1; k <= kmax; k++) { const g = Math.pow(2, k), set = new Set(); for (const q of pts) set.add(Math.floor((q[0] + 1) * g / 2) * 4096 + Math.floor((q[1] + 1) * g / 2)); xs.push(k * Math.LN2); ys.push(Math.log(set.size)); }
  const fitTo = Math.max(3, Math.min(kmax, Math.floor(Math.log(1 / (1.5 * Math.pow(r, L))) / Math.LN2)));
  S.data.bc = { xs, ys, fitTo, slope: S.U.slope(xs.slice(0, fitTo), ys.slice(0, fitTo)) };
  S.data.sim = Math.log(m) / Math.log(1 / r);
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, { L, m, r } = p, off = d.off;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const u = (L + 0.6) * (0.5 - 0.5 * Math.cos(S.t * 0.22));
  const k0 = Math.min(L, Math.floor(u)), f = u - k0, a = d.path[k0], b = d.path[k0 + 1];
  const px = a[0] + (b[0] - a[0]) * f, py = a[1] + (b[1] - a[1]) * f;
  const R0 = Math.min(W, H) * 0.42, z = R0 * Math.pow(1 / r, u), cx = W * 0.4, cy = H * 0.5;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  const draw = (x, y, rad, lev) => {
   const sx = cx + (x - px) * z, sy = cy + (y - py) * z, sr = rad * z;
   if (sx + sr < 0 || sx - sr > W || sy + sr < 0 || sy - sr > H) return;
   if (sr < 1.2) return;
   const t = lev / L;
   const g = U.cmap('viridis', 0.15 + 0.75 * (1 - t));
   ctx.fillStyle = U.css([g[0] * 0.75 + 30, g[1] * 0.75 + 30, g[2] * 0.75 + 20], 0.95); ctx.beginPath(); ctx.arc(sx, sy, sr, 0, 6.2832); ctx.fill();
   ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 0.8; ctx.stroke();
   if (lev < L) for (let j = 0; j < m; j++) draw(x + off[j][0] * rad, y + off[j][1] * rad, rad * r, lev + 1);
  };
  draw(0, 0, 1, 0);
  ctx.restore();
  U.text(ctx, 'zoom level: ' + u.toFixed(2) + ' of ' + L + ' bud generations', 16, 22, { color: '#fff' });
  if (u > L) U.text(ctx, 'below the finest bud: smooth surface, nothing more to see', 16, 42, { color: '#f2d16b' });
  // inset
  const bc = d.bc, iw = Math.max(W * 0.19, 124), ih = H * 0.32, ix = W - iw - 14, iy = 40;
  ctx.fillStyle = 'rgba(15,16,22,.9)'; ctx.fillRect(ix - 38, iy - 22, iw + 48, ih + 62);
  const P = U.plot(ctx, ix, iy, iw, ih, [0, bc.xs[bc.xs.length - 1] * 1.02], [0, Math.max(...bc.ys) * 1.05], { xl: 'log (1/box size)', yl: 'log (box count)', title: 'model: bud centres' });
  bc.xs.forEach((x, i) => { ctx.fillStyle = i < bc.fitTo ? '#8fd3ff' : 'rgba(143,211,255,.35)'; ctx.beginPath(); ctx.arc(P.X(x), P.Y(bc.ys[i]), 3, 0, 7); ctx.fill(); });
  U.text(ctx, 'model slope ' + bc.slope.toFixed(2), ix + 6, iy + ih - 8, { color: '#fff' });
  ctx.fillStyle = 'rgba(15,16,22,.85)'; ctx.fillRect(8, H - 50, 280, 42); U.text(ctx, 'The chart counts bud centres in this model.', 16, H - 34, { color: '#fff', size: 12 }); U.text(ctx, 'The 1.88 above is a cut face of a real cauliflower.', 16, H - 16, { color: '#fff', size: 12 });
  S.say('Model with ' + m + ' buds per bud, shrink ' + r.toFixed(2) + ', ' + L + ' levels. Measured box dimension ' + bc.slope.toFixed(2) + ' (similarity value ' + d.sim.toFixed(2) + '; discs overlap when this is close to 2). Real cauliflower sections: 1.88 ± 0.02 (Kim 2004). The line is straight only between head size and the finest bud.');
 }
}
});
