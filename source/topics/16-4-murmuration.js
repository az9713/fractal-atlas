ATLAS.topic({
id: "16.4",
title: "Starling murmurations",
hook: "In a flock of starlings, a bird's change of direction is correlated with birds far across the flock, and the reach of the correlation grows in proportion to the size of the flock. That is a scaling law, but it is a law about behaviour, not about shape.",
verdict: { answer: "no", text: "The scale-free result of Cavagna et al. (2010) is about correlations of velocity fluctuations: in flocks of 122 to 4,268 starlings, 9 to 86 m across, the correlation length grew in proportion to flock size (ξ ≈ 0.35 L in their fit). That is real scaling over about one decade of flock size, but it gives no fractal dimension. The flock itself is a dense cloud of roughly uniform density, not a fractal shape." },
status: "empirical",
statusNote: "Scale-free velocity correlations in starling flocks are measured (Cavagna et al. 2010) and reproduced by maximum-entropy models (Bialek et al. 2012, 2014) that place the flocks near a critical point; whether real flocks are truly critical is still discussed.",
dim: null,
tags: ["flocking", "scale-free correlations", "criticality", "collective motion", "starlings"],
kin: ["3.7", "16.5", "3.9"],
sections: {
plain: `<p>At dusk, starlings gather in flocks of thousands that twist, thin and swell as if one animal. A bird at the edge turns, and within a second the turn has run across the flock. How can a bird that looks only at its few nearest neighbours be in step with birds 50 metres away?</p>
<p>A team in Rome used cameras at three positions to reconstruct the three-dimensional position and velocity of every bird in flocks of up to more than four thousand starlings. They looked at how birds' deviations from the flock's average direction are related: if one bird veers a little to the left of the average, do birds at some distance veer left too? The answer was yes, and the distance over which it stays true was not a fixed number of metres or of birds. It was about a third of the flock's size, whatever that size was. This kind of relation, with no fixed length, is called scale-free. Physicists know it from systems at a critical point, like a magnet at its Curie temperature.</p>
<p>It is easy to hear "scale-free" and think "fractal". They are not the same thing. A fractal is a shape with detail at every scale. Scale-free correlation says that a certain statistical relationship has no built-in length. A flock does not look like a fractal and nobody has measured a fractal dimension for it. So the honest answer to "is it fractal?" is no, but the finding shares with fractals the idea that no single scale is special, which is why it belongs in this atlas.</p>
<p>The animation is a toy flock (each bird copies the heading of its nearest neighbours and stays close to them) and measures the same quantity the researchers did.</p>`,
claim: `<p>Claim (Cavagna, Cimarelli, Giardina, Parisi, Santagati, Stefanini and Viale, 2010): in flocks of starlings (<i>Sturnus vulgaris</i>) of 122 to 4,268 birds and linear size <span class="m">L</span> from 9.1 to 85.7 m, the spatial range of correlations of velocity fluctuations (the correlation length ξ, defined where the correlation function first crosses zero) is proportional to the linear size of the flock: ξ = aL with a ≈ 0.35 for orientation and 0.36 for speed. The group concluded that the correlations are scale free, which suggests that flocks behave as critical systems.</p>
<p>The statement is about correlations of fluctuations, defined relative to the flock's mean velocity. It does not say that the flock's shape has non-integer dimension.</p>`,
math: `<h3>The correlation function</h3>
<p>Let bird <span class="m">i</span> have position <span class="m">r<sub>i</sub></span> and velocity <span class="m">v<sub>i</sub></span>. Subtract the flock mean to get the fluctuation <span class="m">δv<sub>i</sub> = v<sub>i</sub> − (1/N) ∑<sub>j</sub> v<sub>j</sub></span>. The connected correlation function is</p>
<div class="eq">C(r) = ∑<sub>i≠j</sub> δv<sub>i</sub>·δv<sub>j</sub> δ(r − r<sub>ij</sub>) / ∑<sub>i≠j</sub> δ(r − r<sub>ij</sub>), normalised so that C(0) = 1,</div>
<p>and the correlation length ξ is the first zero of <span class="m">C</span>. A correlation is <i>scale-free</i> if <span class="m">ξ ∝ L</span> where <span class="m">L</span> is the size of the system: the largest scale available sets the correlation length instead of a microscopic length. In equilibrium statistical mechanics this happens at a critical point (<span class="m">ξ → ∞</span> in the infinite system); in a finite system <span class="m">ξ</span> is then limited by <span class="m">L</span> (finite-size scaling).</p>
<h3>Local interactions produce long-range correlation</h3>
<p>Bialek, Cavagna, Giardina, Mora, Silvestri, Viale and Walczak (2012) built the least-structured (maximum-entropy) model consistent with the measured local correlation. It is mathematically a Heisenberg-like model, <span class="m">P ∝ exp(½ J ∑<sub>ij</sub> n<sub>ij</sub> s<sub>i</sub>·s<sub>j</sub>)</span>, in which each bird interacts with the same strength <span class="m">J</span> with <span class="m">n<sub>c</sub></span> neighbours; they found interactions that are local and topological, with <span class="m">n<sub>c</sub> ≈ 20</span> for flocks of up to thousands of birds, independent of density, and the model predicted the observed scale invariance of correlations with no free parameters. The 2014 follow-up showed that for speed, the fitted parameters lie in the critical regime. Scale-free correlations arise because the effective interaction is close to a critical point where the ordering susceptibility diverges.</p>
<h3>Why this is not a fractal</h3>
<p>A set has fractal dimension through <span class="m">N(ε) ∝ ε<sup>−D</sup></span>. The flock's bird positions have a roughly constant density; counting boxes gives dimension close to 3 inside the flock. What scales is a dynamical correlation length, not a geometry.</p>`,
sim: `<p>A toy flock in a plane, not a model of starlings. Each of <b>Birds</b> moves at constant speed. At every step a bird finds its <b>Interacting neighbours</b> nearest birds (a topological rule, as in the data), turns toward the average heading of those neighbours, is pulled gently toward their centre when far from it and pushed away when closer than a minimum distance, and receives a small random kick. A weak pull toward the flock centre keeps the flock together. The view follows the flock; birds are coloured by the angle between their heading and the flock's mean heading.</p>
<p>Every 15 frames the correlation function of the heading fluctuations is computed over all pairs, averaged over recent snapshots, and ξ is read at its first zero. The plot shows C against distance in units of the flock's linear size L (the largest distance between two birds). The caption compares ξ/L with the published value 0.35. The model has no reason to produce 0.35 and is not tuned to: that comparison is the point.</p>`,
caveats: `<p>The published correlation lengths rest on a limited number of flocking events recorded in one place (Rome, in winter), each measured for a few seconds. The "critical" interpretation is one of two discussed in the paper itself: very low noise could also give long-range correlation of the weakly-constrained orientation, but scale-free correlation of the stiff mode (speed) is harder to explain without criticality. Flocks are thin and irregular, so L, defined as a linear size, is somewhat arbitrary. The toy model is two-dimensional and its correlation numbers do not test the paper. I do not give a fractal dimension for flock shape because I know of none; the flock's shape changes continually.</p>`,
frontier: `<p>Current work infers interactions directly from tracking data (maximum entropy, inverse statistical mechanics), studies information transfer through the flock (turns propagate with a measured speed), and asks how evolution could tune a flock near criticality. A 2017 review by Cavagna, Giardina and Grigera discusses the relation between correlation and interaction. Three-dimensional tracking of flocks and of fish schools in the field is expanding.</p>`,
build: `<p>Simulate 500 birds with topological alignment on a sphere (or a periodic plane) for varying noise and varying neighbour number. For each run measure ξ and L and find the noise at which ξ/L stops depending on L. The best check of your code is to reproduce the transition from disordered to ordered motion before looking for criticality.</p>`,
uses: `<p>No established practical use. Starling flocking is a model system for collective behaviour, and the maximum-entropy method developed for it is used for inference in other systems (neurons, proteins), which is a methodological spin-off, not an application of fractal geometry. Models of flocking are used in robotics research on swarms, but I have not verified a deployed system based on these starling results.</p>`
},
sources: [
 { t: "A. Cavagna, A. Cimarelli, I. Giardina, G. Parisi, R. Santagati, F. Stefanini, M. Viale, Scale-free correlations in starling flocks, Proc. Natl. Acad. Sci. USA 107 (2010) 11865–11870.", u: "https://doi.org/10.1073/pnas.1005766107" },
 { t: "W. Bialek, A. Cavagna, I. Giardina, T. Mora, E. Silvestri, M. Viale, A. M. Walczak, Statistical mechanics for natural flocks of birds, Proc. Natl. Acad. Sci. USA 109 (2012) 4786–4791.", u: "https://doi.org/10.1073/pnas.1118633109" },
 { t: "W. Bialek, A. Cavagna, I. Giardina, T. Mora, O. Pohl, E. Silvestri, M. Viale, A. M. Walczak, Social interactions dominate speed control in poising natural flocks near criticality, Proc. Natl. Acad. Sci. USA 111 (2014) 7212–7217.", u: "https://doi.org/10.1073/pnas.1324045111" },
 { t: "A. Cavagna, I. Giardina, T. S. Grigera, The physics of flocking: correlation as a compass from experiments to theory, Phys. Rep. 728 (2018) 1–62.", u: "https://doi.org/10.1016/j.physrep.2017.11.003" }
],
controls: [
 { k: "N", label: "Birds", min: 100, max: 320, step: 20, v: 240 },
 { k: "nc", label: "Interacting neighbours", min: 3, max: 20, step: 1, v: 10 },
 { k: "noise", label: "Noise", min: 0.02, max: 0.6, step: 0.02, v: 0.18 }
],
sim: {
 init(S) {
  const d = S.data, N = S.p.N, rnd = S.rand, R = Math.sqrt(N) * 0.32;
  d.x = new Float32Array(N); d.y = new Float32Array(N); d.a = new Float32Array(N); d.nn = []; d.C = null; d.xi = NaN; d.L = 1; d.acc = null; d.cnt = 0;
  for (let i = 0; i < N; i++) { const r = R * Math.sqrt(rnd()), t = rnd() * 6.283; d.x[i] = r * Math.cos(t); d.y[i] = r * Math.sin(t); d.a[i] = 0.3 + (rnd() - 0.5) * 1.2; }
  d.nn = new Int32Array(N * 20); d.hist = []; d.mean = 0;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = S.p.N, k = S.p.nc, x = d.x, y = d.y, a = d.a, rnd = S.rand;
  const dist = new Float32Array(k), idx = new Int32Array(k), nn = d.nn;
  // knn
  for (let i = 0; i < N; i++) {
   dist.fill(1e9); idx.fill(-1);
   for (let j = 0; j < N; j++) { if (j === i) continue; const dx = x[j] - x[i], dy = y[j] - y[i], q = dx * dx + dy * dy; if (q < dist[k - 1]) { let m = k - 1; while (m > 0 && dist[m - 1] > q) { dist[m] = dist[m - 1]; idx[m] = idx[m - 1]; m--; } dist[m] = q; idx[m] = j; } }
   for (let m = 0; m < k; m++) nn[i * 20 + m] = idx[m];
  }
  let cx = 0, cy = 0; for (let i = 0; i < N; i++) { cx += x[i]; cy += y[i]; } cx /= N; cy /= N;
  const na = new Float32Array(N), sep = 0.34, v0 = 0.05;
  for (let i = 0; i < N; i++) {
   let sx = Math.cos(a[i]), sy = Math.sin(a[i]), mx = 0, my = 0, rx = 0, ry = 0;
   for (let m = 0; m < k; m++) { const j = nn[i * 20 + m]; sx += Math.cos(a[j]); sy += Math.sin(a[j]); mx += x[j]; my += y[j]; const dx = x[i] - x[j], dy = y[i] - y[j], q = Math.hypot(dx, dy); if (q < sep) { rx += dx / (q + 1e-3) * (sep - q); ry += dy / (q + 1e-3) * (sep - q); } }
   mx = mx / k - x[i]; my = my / k - y[i]; const mq = Math.hypot(mx, my);
   let ux = sx / (k + 1) * 1.0 + 0.5 * rx + (mq > 0.5 ? 0.25 * mx / mq : 0) + 0.015 * (cx - x[i]), uy = sy / (k + 1) * 1.0 + 0.5 * ry + (mq > 0.5 ? 0.25 * my / mq : 0) + 0.015 * (cy - y[i]);
   let ang = Math.atan2(uy, ux) + (rnd() - 0.5) * S.p.noise * 2;
   na[i] = ang;
  }
  for (let i = 0; i < N; i++) { a[i] = na[i]; x[i] += v0 * Math.cos(a[i]); y[i] += v0 * Math.sin(a[i]); }
  // measurement
  if (S.n % 15 === 0) {
   let mx = 0, my = 0; for (let i = 0; i < N; i++) { mx += Math.cos(a[i]); my += Math.sin(a[i]); } mx /= N; my /= N;
   const fx = new Float32Array(N), fy = new Float32Array(N); for (let i = 0; i < N; i++) { fx[i] = Math.cos(a[i]) - mx; fy[i] = Math.sin(a[i]) - my; }
   let Lm = 0; const sub = 3; for (let i = 0; i < N; i += sub) for (let j = i + 1; j < N; j += sub) { const q = Math.hypot(x[i] - x[j], y[i] - y[j]); if (q > Lm) Lm = q; }
   d.L = Lm; const nb = 14, sum = new Float64Array(nb), cn = new Float64Array(nb);
   for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const q = Math.hypot(x[i] - x[j], y[i] - y[j]); const b = Math.floor(q / Lm * nb); if (b < nb) { sum[b] += fx[i] * fx[j] + fy[i] * fy[j]; cn[b]++; } }
   const C = []; for (let b = 0; b < nb; b++) C.push(cn[b] ? sum[b] / cn[b] : 0);
   const c0 = (() => { let s = 0; for (let i = 0; i < N; i++) s += fx[i] * fx[i] + fy[i] * fy[i]; return s / N; })();
   const cc = C.map(v => v / (c0 + 1e-9));
   if (!d.acc) d.acc = cc.slice(); else for (let b = 0; b < nb; b++) d.acc[b] = 0.8 * d.acc[b] + 0.2 * cc[b];
   d.C = d.acc.slice(); d.nb = nb;
   let xi = NaN; for (let b = 0; b < nb - 1; b++) { if (d.C[b] > 0 && d.C[b + 1] <= 0) { xi = (b + 0.5 + d.C[b] / (d.C[b] - d.C[b + 1])) / nb; break; } }
   d.xi = xi;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  // view
  let r2 = 0; for (let i = 0; i < N; i++) r2 = Math.max(r2, Math.hypot(x[i] - cx, y[i] - cy));
  const vw = W * 0.58, vh = H - 70, sc = Math.min(vw, vh) * 0.46 / (r2 + 0.5), ox = 14 + vw / 2, oy = 34 + vh / 2;
  ctx.fillStyle = '#121a2a'; ctx.fillRect(14, 34, vw, vh);
  let ma = 0, mb = 0; for (let i = 0; i < N; i++) { ma += Math.cos(a[i]); mb += Math.sin(a[i]); } const mang = Math.atan2(mb, ma);
  ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < N; i++) { let dv = a[i] - mang; dv = Math.atan2(Math.sin(dv), Math.cos(dv)); const c = U.cmap('div', 0.5 + Math.max(-1, Math.min(1, dv / 0.9)) * 0.5); ctx.strokeStyle = U.css(c, 0.95); const px = ox + (x[i] - cx) * sc, py = oy + (y[i] - cy) * sc; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a[i]) * 7, py + Math.sin(a[i]) * 7); ctx.stroke(); }
  U.text(ctx, 'toy flock (centred on the flock): colour = turning left or right of the mean heading', 14, 22, { color: '#fff' });
  U.text(ctx, 'flock size L = ' + d.L.toFixed(1) + ' (bird spacing about 0.5)', 14, H - 12, { color: 'rgba(255,255,255,.7)' });
  const px0 = W * 0.68, py0 = 60, pw = W * 0.29, ph = H * 0.4;
  const P = U.plot(ctx, px0, py0, pw, ph, [0, 1], [-0.5, 1], { xl: 'distance between two birds / flock size L', yl: 'correlation of fluctuations C', title: 'velocity correlation function' });
  ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(0)); ctx.lineTo(P.X(1), P.Y(0)); ctx.stroke();
  if (d.C) {
   ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 2; ctx.beginPath(); d.C.forEach((v, b) => { const X = P.X((b + 0.5) / d.nb), Y = P.Y(Math.max(-0.5, Math.min(1, v))); b ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
   ctx.setLineDash([5, 4]); ctx.strokeStyle = '#f2994a'; ctx.beginPath(); ctx.moveTo(P.X(0.35), P.Y(-0.5)); ctx.lineTo(P.X(0.35), P.Y(1)); ctx.stroke(); ctx.setLineDash([]);
   U.text(ctx, 'orange: starlings, ξ = 0.35 L (Cavagna 2010)', px0 + 6, py0 + ph - 8, { color: '#f2994a', size: 12 });
   U.text(ctx, isNaN(d.xi) ? 'toy flock: no zero crossing yet' : 'toy flock: ξ = ' + d.xi.toFixed(2) + ' L', px0, py0 + ph + 40, { color: '#fff' });
   S.say('Toy flock of ' + N + ' birds, each tracking ' + k + ' nearest neighbours: correlation length ' + (isNaN(d.xi) ? 'not yet defined' : (d.xi).toFixed(2) + ' L') + '. Real starling flocks (122 to 4,268 birds): ξ = 0.35 L, scale-free, i.e. proportional to flock size (Cavagna et al. 2010). A scale-free correlation is not a fractal shape.');
  }
 }
}
});
