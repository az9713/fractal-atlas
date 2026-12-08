ATLAS.topic({
id: "16.9",
title: "The nautilus shell and the golden-ratio myth",
hook: "A logarithmic spiral is self-similar at every scale yet has dimension 1, and the nautilus is not a golden spiral.",
verdict: { answer: "no", text: "The nautilus shell is close to a logarithmic spiral (Moseley 1838), which is self-similar but has fractal dimension exactly 1, so it is not a fractal. And measured nautilus shells do not follow the golden ratio: each full turn multiplies the radius by about 3, not by φ⁴ ≈ 6.85 (a golden spiral)." },
status: "mixed",
statusNote: "Dimension 1 of a logarithmic spiral is a theorem; the measured growth factor of nautilus shells (about 3 per turn, i.e. 1.31 per quarter turn) comes from a handful of studies of museum shells.",
dim: { value: 1, lo: 1, hi: 1, approx: false, text: "A logarithmic spiral is a rectifiable curve of finite length, so its box-counting dimension is 1." },
tags: ["logarithmic spiral", "golden ratio", "self-similarity", "nautilus", "growth form"],
kin: ["16.7", "2.1", "1.1"],
sections: {
plain: `<p>The nautilus shell is the picture everyone uses for a spiral, and it is often said to follow the golden ratio and to be a fractal. Neither is true, and the second is more subtle than the first.</p>
<p>The shell is close to a logarithmic spiral, which is the curve you get when each turn is the previous turn scaled up by the same factor. That makes it self-similar in an unusual way: scale the whole spiral by the growth factor and it lands on itself, turned by one revolution. A growing animal that keeps its shape needs exactly such a curve. But a fractal needs more detail as you zoom in, and a spiral has none: look closely at any piece and it is a smooth arc. Its dimension is 1, like a line, and its length from the outside to the centre is finite.</p>
<p>The golden ratio claim is easy to test. A golden spiral grows by the factor 1.618 every quarter turn, i.e. by about 6.85 per full turn. Moseley measured the nautilus in 1838 and found the whorls spaced about three times apart. Modern measurements agree: a typical nautilus grows by about 3 per turn. In the animation the blue spiral has the growth factor you set (start at the nautilus value) and the orange dashed spiral is the golden one, so you can see how much more tightly the nautilus is wound.</p>`,
claim: `<p>Claim 1 (self-similarity without fractality): the logarithmic spiral <span class="m">r = a e<sup>bθ</sup></span> is invariant under scaling combined with rotation and has box-counting dimension 1.</p>
<p>Claim 2 (nautilus): Moseley (1838), as quoted by D'Arcy Thompson, found by measurement that the distance between two whorls of <i>Nautilus pompilius</i> along a radius is about one third of that between the next two, so the shell is an equiangular spiral with growth factor about 3 per turn. Falbo (2005) reported ratios from 1.24 to 1.43 (mean 1.33, "around 4 to 3") for shells he measured, against 1.618 for the golden ratio. Sharp (2002) measured one section and found per-turn ratios of 2.83 to 3.02 (mean 2.94). Bartlett (2018) measured 80 shells at the Smithsonian and found a mean aspect ratio per quarter turn of 1.310 (for <i>N. pompilius</i>, 46 shells, range 1.261 to 1.348). A golden spiral would have 1.618 per quarter turn and 6.85 per full turn.</p>`,
math: `<h3>The logarithmic spiral</h3>
<p>In polar coordinates <span class="m">r(θ) = a e<sup>bθ</sup></span>. After one turn the radius is multiplied by <span class="m">g = e<sup>2πb</sup></span>, the growth factor per turn. The angle between the tangent and the radius is constant, <span class="m">arctan(1/b)</span>, which is why it is also called equiangular. A factor 3 per turn gives <span class="m">b = ln 3/(2π) ≈ 0.175</span> and a tangent angle of about 80°; the golden spiral has <span class="m">g = φ<sup>4</sup> ≈ 6.85</span>.</p>
<p>Scaling by <span class="m">λ</span> equals rotating by <span class="m">ln λ / b</span>: <span class="m">λ r(θ) = r(θ + ln λ / b)</span>. That is the self-similarity.</p>
<h3>Why the dimension is 1</h3>
<p>The arc length from <span class="m">θ = −∞</span> to <span class="m">θ</span> is <span class="m">∫ √(r² + r′²) dθ = a√(1+b²) e<sup>bθ</sup> / b</span>, finite. A curve of finite length can be covered by <span class="m">N(ε) ≈ length/ε</span> boxes of side <span class="m">ε</span>, so <span class="m">D = 1</span>. The infinitely many turns near the centre shrink geometrically fast, so they add no complexity of the kind that raises dimension.</p>`,
sim: `<p>A spiral grows outward from the centre; its turns are marked. <b>Growth per turn</b> is the factor by which the radius multiplies per revolution (the nautilus value is about 3; the golden spiral is 6.85, drawn dashed in orange for comparison). <b>Turns shown</b> sets how many revolutions are drawn.</p>
<p>The right panel box-counts the curve itself with squares of 1.5 to 48 pixels and fits the slope on log-log axes. It should come out at about 1.0. The picture changes as you change the growth, but the dimension does not move away from 1: that is the lesson.</p>`,
caveats: `<p>Real shells are only approximately logarithmic spirals; growth varies between individuals and over a shell's life, and the published measurements differ in method. Bartlett (2018) reports that the museum holding the shells Falbo measured could find no record of how many were measured, so I treat that study as one of several consistent estimates, not as the main evidence. A suggestion that the nautilus expands by the golden ratio every half turn (a ratio of 1.272 per quarter turn) would be within the sampled range of one shell but not the mean. The curve has no scaling range because there is nothing to scale: counting boxes just measures length.</p>`,
frontier: `<p>Current work asks which developmental rules produce logarithmic spiral growth in shells and how much real shells deviate; the "golden ratio in nature" claim is routinely checked and found wanting, as in the papers cited here.</p>`,
build: `<p>Photograph a nautilus shell section (or find a museum image), mark the shell edge at four points along one ray from the centre one turn apart, and compute the ratios. Compare with 3 and 6.85. Then box-count your traced edge and check that it gives a slope near 1.</p>`,
uses: `<p>No established practical use of fractal dimension here, because the spiral is not fractal. Logarithmic spirals are used in engineering where a constant angle matters (for example in some antenna and cam designs); I did not verify specific deployments for this plate.</p>`
},
sources: [
 { t: "C. Falbo, The golden ratio: a contrary viewpoint, College Mathematics Journal 36(2) (2005) 123–134.", u: "https://eric.ed.gov/?id=EJ938137" },
 { t: "J. Sharp, Spirals and the golden section, Nexus Network Journal 4 (2002).", u: "https://doi.org/10.1007/s00004-001-0005-x" },
 { t: "C. Bartlett, Nautilus spirals and the meta-golden ratio chi, Nexus Network Journal (2018).", u: "https://doi.org/10.1007/s00004-018-0419-3" },
 { t: "D. W. Thompson, On Growth and Form (1945 edition), chapter on the equiangular spiral, quoting H. Moseley, Phil. Trans. R. Soc. (1838) 351–370.", u: "https://www.math.stonybrook.edu/~tdrivas/Courses/MAT307/SPIRALS%20-%20On%20Growth%20and%20Form%20(1945).pdf" }
],
controls: [
 { k: "g", label: "Growth per turn", min: 1.6, max: 8, step: 0.2, v: 3 },
 { k: "turns", label: "Turns shown", min: 3, max: 8, step: 1, v: 5 }
],
sim: {
 init(S) { const d = S.data; d.box = null; },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, g = S.p.g, T = S.p.turns, b = Math.log(g) / (2 * Math.PI), phi4 = Math.pow((1 + Math.sqrt(5)) / 2, 4), bg = Math.log(phi4) / (2 * Math.PI);
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const cx = Math.min(W * 0.32, 300), cy = H * 0.5, R = Math.min(W * 0.3, H * 0.44);
  const th1 = T * 2 * Math.PI, grow = Math.min(1, 0.3 + S.t / 2.5), th = th1 * grow, rot = S.t * 0.25;
  const Rt = R * (0.35 + 0.65 * T / 8); const rmax = Rt / Math.exp(b * th); const rmaxg = Rt / Math.exp(bg * th1 * grow);
  const curve = (bb, rm, thmax, col, dash, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash); ctx.beginPath(); const n = 900; for (let i = 0; i <= n; i++) { const t = thmax * i / n, r = rm * Math.exp(bb * t); const X = cx + r * Math.cos(t + rot), Y = cy + r * Math.sin(t + rot); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); ctx.setLineDash([]); };
  curve(bg, rmaxg, th1 * grow, '#f2994a', [6, 5], 1.4);
  for (let k = 0; k < T; k++) { const t0 = k * 2 * Math.PI, t1 = Math.min(th, (k + 1) * 2 * Math.PI); if (t0 >= th) break; ctx.strokeStyle = 'hsl(' + (200 + k * 28) + ',80%,68%)'; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 200; i++) { const t = t0 + (t1 - t0) * i / 200, r = rmax * Math.exp(b * t); const X = cx + r * Math.cos(t + rot), Y = cy + r * Math.sin(t + rot); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); }
  // rays marking each turn on the ray theta=0
  ctx.fillStyle = '#fff'; for (let k = 0; k <= T; k++) { const t = k * 2 * Math.PI; if (t > th) break; const r = rmax * Math.exp(b * t); ctx.beginPath(); ctx.arc(cx + r * Math.cos(t + rot), cy + r * Math.sin(t + rot), 7, 0, 6.283); ctx.fill(); U.text(ctx, '' + (k + 1), cx + r * Math.cos(t + rot) + 10, cy + r * Math.sin(t + rot) - 10, { color: '#fff', size: 14 }); }
  { const re = rmax * Math.exp(b * th); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + re * Math.cos(rot), cy + re * Math.sin(rot)); ctx.stroke(); }
  U.text(ctx, 'spiral (colour changes each turn): growth ×' + g.toFixed(2) + ' per turn;  orange dashed: golden spiral, ×6.85 per turn', 14, 22, { color: '#fff' });
  U.text(ctx, 'white dots: one full turn apart on the same ray (each is ×' + g.toFixed(2) + ' the last)', 14, H - 12, { color: 'rgba(255,255,255,.7)', size: 12 });
  if (!d.box || d.key !== g + '_' + T) {
   d.key = g + '_' + T; const S0 = 400, pts = []; let len = 0, px = 0, py = 0;
   for (let i = 0; i <= 60000; i++) { const t = th1 * i / 60000, r = S0 / 2 * 0.95 * Math.exp(b * (t - th1)); const x = r * Math.cos(t), y = r * Math.sin(t); if (i) len += Math.hypot(x - px, y - py); px = x; py = y; pts.push([x, y]); }
   const sizes = [1.5, 3, 6, 12, 24, 48], xs = [], ys = [];
   for (const e of sizes) { const set = new Set(); for (const p of pts) set.add(Math.floor((p[0] + 300) / e) * 10007 + Math.floor((p[1] + 300) / e)); xs.push(Math.log10(1 / e)); ys.push(Math.log10(set.size)); }
   d.box = { xs, ys, D: U.slope(xs, ys), len };
  }
  const px2 = W * 0.62, pw = W - px2 - 16, py2 = 60, ph = H * 0.42;
  const P = U.plot(ctx, px2, py2, pw, ph, [-1.8, 0.3], [0, 3.6], { xl: 'log10 (1 / box size)', yl: 'log10 boxes needed N', title: 'box counting the spiral line' });
  ctx.fillStyle = '#8fd3ff'; d.box.xs.forEach((x, i) => ctx.fillRect(P.X(x) - 2.5, P.Y(d.box.ys[i]) - 2.5, 5, 5));
  const sl = d.box.D, b0 = d.box.ys[0] - sl * d.box.xs[0]; ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P.X(-1.8), P.Y(b0 + sl * -1.8)); ctx.lineTo(P.X(0.3), P.Y(b0 + sl * 0.3)); ctx.stroke();
  U.text(ctx, 'box-counting dimension of the spiral = ' + sl.toFixed(2), px2, py2 + ph + 40, { color: '#fff' });
  U.text(ctx, 'theory: exactly 1 (finite length)', px2, py2 + ph + 60, { color: '#f2994a', size: 12 });
  U.text(ctx, 'nautilus: about ×3 per turn (Moseley 1838;', px2, py2 + ph + 82, { color: 'rgba(255,255,255,.7)', size: 12 });
  U.text(ctx, 'Sharp 2002: 2.94; Bartlett 2018: ×1.31 per quarter turn)', px2, py2 + ph + 98, { color: 'rgba(255,255,255,.7)', size: 12 });
  S.say('Logarithmic spiral with growth ×' + g.toFixed(2) + ' per turn: box-counting dimension ' + sl.toFixed(2) + ' (theory: 1). Nautilus shells grow about ×3 per turn (1.31 per quarter turn, Bartlett 2018; 2.94 per turn, Sharp 2002), a golden spiral would grow ×6.85 per turn.');
 }
}
});
