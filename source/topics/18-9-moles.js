ATLAS.topic({
id: "18.9",
title: "Moles and melanoma borders",
hook: "A ragged, notched border is one of the classic warning signs of melanoma. Researchers have tried to quantify raggedness with a fractal dimension of the border; it has not become a clinical standard.",
verdict: { answer: "partly", text: "A mole border is a closed curve a few millimetres across, imaged at about a hundred pixels or more across, so any scaling range is at most one to two decades. Studies report that measures of border irregularity, including fractal dimension, tend to be higher for melanoma than for benign naevi (for example Manousaki et al., as reported by Gilmore et al. 2009), but one such study found no single fractal dimension value meaningful when its lacunarity plots were not linear. Dermatologists use the visual border criterion; no fractal threshold is established." },
status: "empirical",
statusNote: "Border irregularity is a real clinical sign (the B of ABCD), and fractal measures of it are published research tools; the claim that a fractal dimension separates melanoma from benign moles is partial and not adopted in routine practice.",
dim: null,
tags: ["melanoma", "ABCD rule", "border irregularity", "dermoscopy", "box counting"],
kin: ["1.6", "12.1", "13.4", "18.8"],
sections: {
plain: `<p>Doctors teach people to check moles by an ABCD rule: Asymmetry, Border, Colour, Diameter (and Evolution: change over time). The B stands for border. A benign mole usually has a smooth, even edge. Melanoma, the dangerous skin cancer, often has an edge that is notched, scalloped or blurred.</p>
<p>"Notched at all sizes" sounds like a fractal, so researchers have computed a fractal dimension of mole borders and of the whole lesion image. The idea is that a ragged border has a higher dimension than a smooth one: a circle has 1, and a very crinkly curve approaches 2. Some studies, including work discussed in a 2009 PLoS ONE paper on lacunarity (a related texture measure), report that the numbers differ between benign moles, atypical moles and melanoma. The same paper cautions that when the plot is not a straight line a single dimension may not mean much.</p>
<p>The honest summary is: yes, border irregularity is real and clinically relevant, and fractal measures are a way to put a number on it. No, a fractal dimension is not a diagnostic test that doctors use. A mole is a few millimetres across and a photograph has limited resolution, so the range of scales over which "the same raggedness at every scale" could be checked is small.</p>
<p>The animation draws a model mole whose border is a circle plus random wiggles with controllable roughness and strength. You can see how a measured dimension rises with roughness, and how it is limited by the range of wiggle sizes included.</p>`,
claim: `<p>Claridge, Hall, Keefe and Allen (1992) studied shape measures for classifying malignant melanoma (J. Biomed. Eng. 14, 229–234); I confirmed the paper exists but could not read its contents, so I do not report its numbers. A 2009 PLoS ONE study by Gilmore et al. applied lacunarity and fractal dimension analysis to images of naevi and melanoma and reported that the image fractal dimension is near 2 for benign naevi, lower for dysplastic naevi and lower again for melanoma, with significant differences (benign versus melanoma z = 8.8, p &lt; 0.0001), and noted earlier work by Manousaki et al. that boundary fractal dimension increases with lesion progression. The two findings use different objects (image texture versus boundary) and point in different directions in their dimension values, which is itself a sign of how measure-dependent the results are.</p>`,
math: `<h3>Dimension of a rough closed curve</h3>
<p>Take a closed curve in polar form <span class="m">r(θ) = r<sub>0</sub>(1 + Σ<sub>k=2</sub><sup>K</sup> A k<sup>−(H+1/2)</sup> cos(kθ + φ<sub>k</sub>))</span> with independent uniform random phases. For <span class="m">K → ∞</span> this is a fractional-Brownian-type radial profile with Hurst exponent <span class="m">H</span>, and the box and Hausdorff dimension of the curve is</p>
<div class="eq">D = 2 − H   (0 &lt; H &lt; 1).</div>
<p>With finite <span class="m">K</span>, the curve is smooth below the wavelength <span class="m">2π r<sub>0</sub>/K</span> and the apparent scaling holds only over the factor <span class="m">K/2</span>, which is 32 in the animation. The amplitude <span class="m">A</span> sets the size of the notches relative to the radius: a rough curve with small <span class="m">A</span> is a nearly circular curve with microscopic roughness, and box counting at coarse scales sees a circle (slope 1). Box counting therefore reports a smaller D than <span class="m">2 − H</span> unless <span class="m">A</span> is large enough that the roughness is resolved. This is the same <i>crossover</i> that limits measurements on real border images.</p>
<h3>Box counting a closed curve</h3>
<p>Let <span class="m">N(ε)</span> be the number of grid squares of side <span class="m">ε</span> (in units of the lesion diameter) that the border touches. If <span class="m">N ∼ ε<sup>−D</sup></span> over a range, <span class="m">D</span> is the slope of <span class="m">log N</span> against <span class="m">log(1/ε)</span>. A smooth convex curve has <span class="m">N ∝ 1/ε</span>, <span class="m">D = 1</span>. The animation fits over <span class="m">ε</span> from 1/4 to 1/48 of the diameter. In a real image the smallest box is limited by pixel size and the segmentation of the border; the dimension of a segmented border depends on the segmentation algorithm.</p>
<h3>Why a single number is limited</h3>
<p>A lesion with one deep notch and a lesion with many shallow ones can have the same dimension, and a smooth, large, asymmetric lesion can have D = 1. The ABCD criteria combine several independent features for this reason.</p>`,
sim: `<p>A model mole: radius 1 with the radial series above, 48 modes, random phases that drift slowly so the border breathes. <b>Roughness H</b> sets the spectral slope (small H: rough, large D = 2 − H), and <b>Notch strength A</b> sets the amplitude (A = 0.6 is a strongly notched border). The right panel box-counts the border (720 sample points) at box sizes from 1/4 to 1/48 of the lesion diameter and fits the slope. The caption prints the measured dimension against the nominal 2 − H of the model. No clinical data are shown and the model does not simulate a melanoma; it only shows what the measurement does to a border of known construction.</p>`,
caveats: `<p>I could not retrieve a numeric fractal dimension of mole borders from the sources I read, so none is claimed as a published value. The sources disagree in direction depending on whether the image texture or the border is measured. Fractal measures of borders depend on image resolution, lighting, hair, and on how the border is traced, and on the range of box sizes used. Fractal analysis of dermoscopy images has attracted many small studies and machine-learning papers; I did not review them and cannot state their accuracy. No fractal threshold is used by dermatologists, who rely on visual criteria and dermoscopy.</p>`,
frontier: `<p>Current work combines border irregularity, colour and texture features with machine-learning classifiers; some 2024 studies report using box-counting fractal dimension as one input to such classifiers. I did not verify performance claims. Whether fractal descriptors add information beyond simpler border measures such as compactness or the number of notches is, as far as I could tell, still an open question.</p>`,
build: `<p>Download a public dermoscopy data set with lesion masks (for example the ISIC archive), compute three border descriptors for each mask (box-counting dimension, solidity = area / convex hull area, and a notch count) and plot them against the benign/malignant label. Check how much the box-counting dimension changes when you down-sample the images by 2 and 4. If the number depends more on resolution than on the label, you have learned why it is not a clinical test.</p>`,
uses: `<p>No established practical use of a fractal dimension in melanoma diagnosis that I could verify: dermatologists use the visual ABCD(E) criteria and dermoscopy. Border irregularity itself is the established part. In research, fractal and lacunarity measures are tested as features for computer-aided classification of skin lesions (Gilmore et al. 2009).</p>`
},
sources: [
 { t: "E. Claridge, P. N. Hall, M. Keefe and J. P. Allen, Shape analysis for classification of malignant melanoma, J. Biomed. Eng. 14 (1992) 229–234.", u: "https://doi.org/10.1016/0141-5425(92)90057-R" },
 { t: "S. Gilmore, R. Hofmann-Wellenhof, J. Muir and H. P. Soyer, Lacunarity analysis: a promising method for the automated assessment of melanocytic naevi and melanoma, PLoS ONE 4 (2009) e7449.", u: "https://doi.org/10.1371/journal.pone.0007449" },
 { t: "B. B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982)." },
 { t: "K. Falconer, Fractal Geometry: Mathematical Foundations and Applications, 3rd ed., Wiley (2014)." }
],
controls: [
 { k: "H", label: "Roughness H (small = ragged)", min: 0.2, max: 0.9, step: 0.1, v: 0.5 },
 { k: "A", label: "Notch strength A", min: 0.1, max: 0.6, step: 0.1, v: 0.3 }
],
sim: {
 init(S) {
  const d = S.data, r = S.rand, K = 48; d.K = K; d.ph = []; d.om = []; for (let k = 0; k <= K; k++) { d.ph.push(r() * 6.2832); d.om.push((r() - 0.5) * 0.5); }
  d.amp = []; for (let k = 2; k <= K; k++) d.amp[k] = S.p.A * Math.pow(k, -(S.p.H + 0.5)) * 1.0; d.D = NaN; d.bx = []; d.by = [];
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, K = d.K, n = 720;
  for (let k = 2; k <= K; k++) d.ph[k] += d.om[k] * S.dt * 0.6;
  const pts = []; let mx = 0;
  for (let i = 0; i < n; i++) { const th = i / n * 6.2832; let rr = 1; for (let k = 2; k <= K; k++) rr += d.amp[k] * Math.cos(k * th + d.ph[k]); rr = Math.max(0.2, rr); pts.push([rr * Math.cos(th), rr * Math.sin(th)]); mx = Math.max(mx, rr); }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const side = Math.min(W * 0.52, H * 0.86), cx = 16 + side / 2, cy = 40 + side / 2, sc = side / 2 / (mx * 1.05);
  ctx.fillStyle = '#c9a28a'; ctx.fillRect(16, 40, side, side);
  ctx.beginPath(); pts.forEach((q, i) => { const x = cx + q[0] * sc, y = cy + q[1] * sc; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath();
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, side / 2); g.addColorStop(0, '#4a2c1a'); g.addColorStop(1, '#6b4128'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#2a1608'; ctx.lineWidth = 1.5; ctx.stroke();
  U.text(ctx, 'model mole, border = circle + random wiggles (not a real lesion)', 16, 30, { size: 12 });
  if (S.n % 6 === 0) {
   const xs = [], ys = []; for (const m of [4, 8, 12, 16, 24, 32, 48]) { const set = new Set(); for (const q of pts) set.add(Math.floor((q[0] / mx / 2 + 0.5) * m) * 256 + Math.floor((q[1] / mx / 2 + 0.5) * m)); xs.push(Math.log10(m)); ys.push(Math.log10(set.size)); }
   d.bx = xs; d.by = ys; d.D = U.slope(xs, ys);
  }
  const px = 16 + side + 60, qw = W - px - 20, qh = H * 0.45, Pl = U.plot(ctx, px, 40, qw, qh, [0.5, 1.8], [0.5, 3], { xl: 'log10 (boxes across the lesion)', yl: 'log10 (boxes touched by the border)', title: 'box count of the border' });
  ctx.fillStyle = '#8fd3ff'; for (let i = 0; i < d.bx.length; i++) { ctx.beginPath(); ctx.arc(Pl.X(d.bx[i]), Pl.Y(d.by[i]), 3.5, 0, 7); ctx.fill(); }
  ctx.setLineDash([4, 4]); ctx.strokeStyle = '#8be0c0'; if (d.bx.length) { ctx.beginPath(); ctx.moveTo(Pl.X(0.6), Pl.Y(d.by[0] + (0.6 - d.bx[0]))); ctx.lineTo(Pl.X(1.7), Pl.Y(d.by[0] + (1.7 - d.bx[0]))); ctx.stroke(); U.text(ctx, 'smooth curve: slope 1', Pl.X(0.8), Pl.Y(d.by[0] + (0.8 - d.bx[0])) + 18, { size: 11, color: '#8be0c0' }); } ctx.setLineDash([]);
  U.text(ctx, 'measured D = ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + '   model 2 − H = ' + (2 - p.H).toFixed(2), px, 40 + qh + 34, { color: '#fff' });
  U.text(ctx, 'no fractal threshold is used clinically', px, 40 + qh + 56, { size: 12 });
  S.say('Model border with H = ' + p.H.toFixed(1) + ', strength ' + p.A.toFixed(1) + ': box-count D = ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + ' against 2 − H = ' + (2 - p.H).toFixed(2) + ' (a smooth circle gives 1). Published: border and image fractal measures differ between benign naevi and melanoma in research studies (Gilmore et al. 2009), but I found no clinically adopted value, and no numeric border dimension from Claridge et al. 1992.');
 }
}
});
