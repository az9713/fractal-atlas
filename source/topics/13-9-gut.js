ATLAS.topic({
id: "13.9",
title: "Gut folds, villi and microvilli: hierarchy, not fractal",
hook: "The lining of your small intestine multiplies its surface with folds, then finger-like villi on the folds, then microscopic microvilli on every cell. Three levels of folding make a huge area, but three levels are not a fractal. Zoom through them and watch the measured length climb in steps, not along a straight line.",
status: "empirical",
statusNote: "The textbook amplification factors (folds ~3x, villi ~10x, microvilli ~20x) are approximate, and recent estimates give a total absorptive area of order tens of square metres, not a tennis court. Whether the surface is 'fractal' is a definitional question: a few discrete scales is not a power law over a range of scales.",
verdict: { answer: "no", text: "The gut has about three well-separated levels of surface folding. Measuring its length with a shrinking ruler gives plateaus (where the ruler is bigger than a level and ignores it) and steps (where it begins to see the next level), not a straight line on log-log axes. Three levels spanning four or five decades but with large gaps are a hierarchy, not a fractal. No fractal dimension applies." },
dim: null,
tags: ["intestine", "villi", "microvilli", "surface area", "hierarchy"],
kin: ["6.2", "13.1", "14.8", "10.5"],
sections: {
plain: `<p>Digestion needs surface: the more of the gut wall that touches food, the more nutrients get through. The body gets a lot of surface into a tube about three to five metres long by folding the wall three times over. First come circular folds you can see by eye. On these are millions of villi, finger-like projections about a millimetre long. On the surface of every villus cell are microvilli, microscopic hair-like projections around a micrometre tall. Each level multiplies the surface by a modest factor.</p>
<p>Does this make the gut a fractal? A fractal in the strict sense repeats at every scale down, so that making your measuring ruler smaller always finds new detail in the same proportion. The gut does not. Below the folds there is nothing until you reach the scale of the villi; there is nothing finer until you reach the microvilli; below those the surface is smooth. You do not find a villus-sized structure on a microvillus, or a fold on a villus. It is a hierarchy with three tiers.</p>
<p>The animation shows this by measuring. A cut through a model wall with a chosen number of levels is zoomed continuously; at the same time the plot shows the wall's measured length against ruler size. With three well-separated levels you see plateaus and steps. If you add more and more levels with small gaps between them, the staircase blurs into a straight line, which is how a true fractal would behave. The gut is not that.</p>
<p>A fair point: a popular claim says the gut's area is the size of a tennis court. A 2014 re-estimate by Helander and Fändriks put the total at about 30 square metres. Even so, the folding is real and important; it just is not fractal.</p>`,
claim: `<p>Surface amplification by folds, villi and microvilli is a three-level hierarchy with large gaps in scale between levels. A ruler-length curve for such a profile is a staircase, so no power-law, and no fractal dimension, describes it. The claim is a negative one and is the point of the plate.</p>`,
math: `<h3>Ruler length of a hierarchy</h3>
<p>Let the wall profile be <span class="m">y(x) = ∑<sub>k=0</sub><sup>n−1</sup> h<sub>k</sub> g(x/λ<sub>k</sub>)</span> with wavelengths <span class="m">λ<sub>k</sub></span> and heights <span class="m">h<sub>k</sub> ∝ λ<sub>k</sub></span>. The length measured with a divider of opening <span class="m">s</span> is <span class="m">L(s)</span>. A level with wavelength <span class="m">λ</span> and height <span class="m">h</span> multiplies the apparent length when the ruler resolves it:</p>
<div class="eq">L(s) ≈ L<sub>0</sub> ∏<sub>k: λ<sub>k</sub> ≳ s</sub> f<sub>k</sub>,   f<sub>k</sub> = (arc length per period)/(period) = O(1 + (2h<sub>k</sub>/λ<sub>k</sub>)²)<sup>1/2</sup> (order of magnitude).</div>
<p>Between levels, <span class="m">L(s)</span> is constant: a plateau. If the level spacing is <span class="m">ρ = λ<sub>k</sub>/λ<sub>k+1</sub></span> and every level multiplies the length by the same <span class="m">f</span>, then at the geometric sample points <span class="m">s = λ<sub>k</sub></span> the log-log slope is <span class="m">−ln f/ln ρ</span>, a "dimension" <span class="m">D = 1 + ln f/ln ρ</span>, but the curve is only a staircase unless <span class="m">ρ</span> is close to 1 relative to the ruler spacing. For true self-similarity one needs infinitely many levels (or ρ → 1), giving a straight line for all <span class="m">s</span>.</p>
<p class="thm"><b>Counting the levels.</b> If the smallest level is at scale <span class="m">λ<sub>min</sub></span> and the largest at <span class="m">λ<sub>max</sub></span>, the staircase contains <span class="m">n</span> steps and spans <span class="m">log<sub>10</sub>(λ<sub>max</sub>/λ<sub>min</sub>)</span> decades. A power law with an exponent measurable to ±0.05 needs (conventionally) at least about two decades of straight-line behaviour; the gut offers three steps, each flat, and nothing in between.</p>
<h3>Numbers for the gut</h3>
<p>Textbooks quote amplification factors of about 3 (folds), 10 (villi) and 20 (microvilli), a product of about 600 over the smooth cylinder. Helander and Fändriks (Scand. J. Gastroenterol. 49, 2014, 681–689) re-estimated the mucosal surface area of the whole digestive tract at about 32 m² from morphological data, noting that earlier values of 200–300 m² are not supported. Whatever the figure, the amplification is multiplicative over a few levels: it is an engineering result, not a scaling law.</p>`,
sim: `<p>The wall profile is a sum of up to eight levels of rounded bumps, <span class="m">y(x) = ∑ 1.2 λ<sub>k</sub> |sin(πx/λ<sub>k</sub>)|<sup>0.7</sup></span>, with <span class="m">λ<sub>k</sub> = 0.25·ρ<sup>−k</sup></span> where <span class="m">ρ</span> is the "gap" control. Levels finer than <span class="m">1.2×10<sup>−4</sup></span> are omitted because the numerical profile (2<sup>17</sup> samples) cannot resolve them.</p>
<p>The upper panel zooms continuously (a slow log-sinusoid in magnification) into the profile with equal horizontal and vertical scales, so you see each level appear as you reach its scale. The lower panel plots the divider length <span class="m">L(s)</span> against ruler size <span class="m">s</span>, computed once at the start (30 ruler sizes, each stepping along all 2<sup>17</sup> samples). A vertical marker shows the ruler size comparable to the current zoom. A dashed line is the straight-line fit; the plot is a staircase for a few widely separated levels and a straight line for many closely spaced ones. This is a geometric model of a wall, not a histological measurement.</p>`,
caveats: `<p>The ratio and heights are illustrative; real villi are not periodic and vary in length and shape, and microvilli carry a glycocalyx that further changes the effective surface. The amplification factors quoted are textbook values and approximate. The animation does not claim to reproduce any measured gut profile.</p>`,
uses: `<p>Verifiable use of the hierarchy, though not of fractal theory: the multiplicative surface amplification explains why loss of villi (as in coeliac disease, where villi flatten, which is diagnosed by biopsy and antibody tests) reduces absorption; this is standard physiology. Engineered materials and bio-inspired devices have used hierarchical folding to increase surface area. No fractal measure of the gut is used in clinical practice.</p>`,
frontier: `<p>Current work studies how villi form (mechanical buckling of the gut wall during development, with folds and villi appearing as sequential mechanical instabilities), how organoids reproduce the hierarchy, and how surface area relates to absorption in health and disease.</p>`,
build: `<p>Generate staircase and straight-line (self-similar) profiles with the same total length multiplication, add measurement noise, and test how many levels and how much noise you need before an automated log-log fit fails to reject a power law. You will quantify exactly how many decades "fractal" needs.</p>`
},
sources: [
 { t: "H. F. Helander, L. Fändriks, Surface area of the digestive tract – revisited, Scand. J. Gastroenterol. 49 (2014) 681–689.", u: "https://doi.org/10.3109/00365521.2014.898326" },
 { t: "A. E. Shyer et al., Villification: how the gut gets its villi, Science 342 (2013) 212–218.", u: "https://doi.org/10.1126/science.1238842" },
 { t: "B. B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982), chapter on scale and the range of fractal behaviour." }
],
controls: [
 { k: "n", label: "Levels of folding (as many as the zoom can resolve)", min: 1, max: 8, step: 1, v: 3 },
 { k: "gap", label: "Scale gap between levels", min: 3, max: 40, step: 1, v: 20 }
],
sim: {
 init(S) {
  const d = S.data, N = 1 << 17, gap = S.p.gap, lam = [];
  for (let k = 0; k < S.p.n; k++) { const l = 0.25 * Math.pow(gap, -k); if (l >= 1.2e-4) lam.push(l); }
  d.lam = lam; d.prof = x => { let y = 0; for (let k = 0; k < lam.length; k++) y += 1.2 * lam[k] * Math.pow(Math.abs(Math.sin(Math.PI * x / lam[k])), 0.7); return y; };
  const ys = new Float64Array(N + 1); for (let i = 0; i <= N; i++) ys[i] = d.prof(i / N);
  const xs = [], Ls = [];
  for (let q = 0; q <= 30; q++) {
   const s = Math.pow(10, -0.2 - q * 3.6 / 30); let i = 0, tot = 0, steps = 0;
   while (true) { let j = i + 1; while (j <= N && Math.hypot((j - i) / N, ys[j] - ys[i]) < s) j++; if (j > N) break; tot += Math.hypot((j - i) / N, ys[j] - ys[i]); i = j; steps++; }
   tot += Math.hypot((N - i) / N, ys[N] - ys[i]); xs.push(Math.log10(s)); Ls.push(Math.log10(tot));
  }
  d.xs = xs; d.Ls = Ls; d.fit = S.U.slope(xs, Ls);
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gx = 24, gw = W - 48, gy = 40, gh = H * 0.42;
  const lw = Math.pow(10, -0.6 - 2.9 * (0.5 - 0.5 * Math.cos(S.t * 0.35)));
  const x0 = 0.3; const a = x0 - lw / 2, sc = gw / lw;
  const yc = d.prof(x0);
  ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
  ctx.fillStyle = 'rgba(210,150,120,.22)'; ctx.strokeStyle = '#ffb48a'; ctx.lineWidth = 1.6; ctx.beginPath();
  const pts = Math.min(1600, Math.floor(gw * 2)); for (let i = 0; i <= pts; i++) { const x = a + lw * i / pts, y = d.prof(x), X = gx + i / pts * gw, Y = gy + gh * 0.7 - (y - yc) * sc; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
  ctx.stroke(); ctx.lineTo(gx + gw, gy + gh); ctx.lineTo(gx, gy + gh); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.strokeRect(gx + .5, gy + .5, gw, gh);
  U.text(ctx, 'Zoomed cut through the wall (lumen above): window width = ' + (lw * 100 >= 1 ? (lw * 100).toFixed(1) + ' %' : (lw * 100).toExponential(1) + ' %') + ' of the full length; levels present: ' + d.lam.length + (d.lam.length < S.p.n ? ' of ' + S.p.n + ' requested (finer ones are below the resolution; lower the scale gap to see more)' : ''), gx, gy - 10);
  const py = gy + gh + 48, ph = H - py - 44, pw = Math.min(W * 0.6, 640), px = 64;
  const P = U.plot(ctx, px, py, pw, ph, [-4.0, 0], [Math.min(...d.Ls) - 0.05, Math.max(...d.Ls) + 0.05], { xl: 'log10(ruler size / full length)', yl: 'log10(length measured)', title: 'Length vs ruler size' });
  ctx.fillStyle = '#8fd3ff'; d.xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Ls = P.Y(d.Ls[i]), 3, 0, 7); ctx.fill(); });
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 1; ctx.beginPath(); d.xs.forEach((x, i) => { i ? ctx.lineTo(P.X(x), P.Y(d.Ls[i])) : ctx.moveTo(P.X(x), P.Y(d.Ls[i])); }); ctx.stroke();
  const mx = d.xs.reduce((s, v) => s + v) / d.xs.length, my = d.Ls.reduce((s, v) => s + v) / d.Ls.length;
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(P.X(-4), P.Y(my + d.fit * (-4 - mx))); ctx.lineTo(P.X(0), P.Y(my + d.fit * (0 - mx))); ctx.stroke(); ctx.setLineDash([]);
  const mk = Math.log10(lw / 12); ctx.strokeStyle = '#ffd36b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P.X(mk), py); ctx.lineTo(P.X(mk), py + ph); ctx.stroke();
  const Lmax = Math.max(...d.Ls), Lmin = Math.min(...d.Ls);
  U.text(ctx, 'length amplification over the plot: x' + Math.pow(10, Lmax - Lmin).toFixed(1), px + pw + 24, py + 30, { size: 14, color: '#fff' });
  U.text(ctx, 'dashed: best straight line (slope ' + d.fit.toFixed(2) + ')', px + pw + 24, py + 56);
  U.text(ctx, 'gold: ruler size matching the zoom', px + pw + 24, py + 80, { color: '#ffd36b' });
  S.say(d.lam.length + ' level' + (d.lam.length > 1 ? 's' : '') + ' of folding: the measured length climbs in steps with flat plateaus between levels when the gap is large, which is not a power law. Textbook gut amplification: about 3 (folds) x 10 (villi) x 20 (microvilli); total area about 30 square metres (Helander and Fandriks 2014). Geometric model.');
 }
}
});
