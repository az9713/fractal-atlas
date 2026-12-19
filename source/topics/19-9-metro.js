ATLAS.topic({
id: "19.9",
title: "Metro and rail maps",
hook: "Benguigui measured the stations of the Paris metro and found that the number of stations inside a circle grows more slowly than its area, a dimension near 1.8. He himself attributed this to the finite size of the network and concluded that the true value is 2, so the answer is a warning about reading a power law off a short range.",
verdict: { answer: "no", text: "A metro network that serves a city is not a fractal in the strict sense. A mass-radius exponent of about 1.8 over a decade of radius was reported for Paris, but Benguigui concluded it is a finite-size effect with an asymptotic dimension of 2 (a plane-filling network). Suburban rail lines gave about 1.5 in the same author's work. The plate shows how a dimension below 2 appears from a finite network whose station density falls off from the centre." },
status: "contested",
statusNote: "Reported mass-radius dimensions: about 1.8 for Paris, Moscow and Rhine-region towns (Benguigui 1992, J. Phys. I); for the Paris metro Benguigui later argued that the value is a finite-size effect and the true dimension is 2; Roth, Kang, Batty and Barthelemy (2012) describe a core with branches rather than a single dimension.",
dim: null,
tags: ["metro", "railway", "city", "mass-radius", "finite size"],
kin: ["19.4", "12.1", "9.1", "19.5"],
sections: {
plain: `<p>Draw the stations of a metro system as dots on a map and count how many lie within a given distance of the centre. In a plane-filling network, doubling the radius would quadruple the count. In a fractal network of dimension 1.8, it would multiply it by about 3.5. Lucien Benguigui measured this for several cities and published values near 1.8 for metro networks. That is the origin of the idea that a metro map is a fractal.</p>
<p>The same author then looked at the question more carefully. For the Paris metro he argued that the dimension below 2 comes from the finite size of the network. The stations are dense in the middle and thin toward the edge, so over a limited range of radius the count seems to grow more slowly than area, but the network is not self-similar over many scales, and for a large enough network the exponent would go to 2.</p>
<p>The animation grows a toy network in which station density falls off from the centre and measures the exponent live. It is not a map of a real city. It demonstrates that a value below 2, measured over a limited range, does not by itself tell whether the structure is fractal.</p>`,
claim: `<p>Benguigui (J. Phys. I France 2, 385, 1992; DOI 10.1051/jp1:1992151) reported fractal dimensions for urban rail networks, with values from about 1.7 to 1.8 for Paris, Moscow and some towns of the Rhine region, as I found them quoted; the primary text was not read in full. In Physica A 191, 75 (1992), "Some speculations on fractals and railway networks", and in Environment and Planning A 27, 1147 (1995), he discusses the interpretation; the quoted conclusion is that D near 1.8 for the Paris metro is a finite-size effect with a true dimension of 2, and about 1.5 for suburban rail. Roth, Kang, Batty and Barthelemy (J. R. Soc. Interface 2012; arXiv:1105.5294) describe metro networks as a core with branches, the number of branches growing roughly as the square root of the number of stations. von Ferber and Holovatch (arXiv:1209.2590) quote the Paris metro value 1.80 ± 0.05.</p>`,
math: `<h3>Mass-radius exponent</h3>
<p>Count the stations <span class="m">N(r)</span> inside radius <span class="m">r</span> around the centre. If <span class="m">N(r) ∼ r<sup>D</sup></span> over a range of radii, D is the mass-radius dimension. A homogeneous network gives D = 2.</p>
<h3>Why a finite network gives D &lt; 2</h3>
<p>Take a station density that decays as <span class="m">ρ(r) ∼ (1 + (r/r<sub>c</sub>)<sup>2</sup>)<sup>−β/2</sup></span>. Then <span class="m">N(r) ∼ r<sup>2−β</sup></span> for <span class="m">r ≫ r<sub>c</sub></span>, and the fitted exponent is 2 − β, while for β = 0 the exponent is 2. A power law fitted over a finite window of radius gives a number below 2 without any self-similarity of the network itself. In the animation β is a slider; the density law is a toy assumption, and I do not claim that real cities follow it.</p>
<h3>Growth by nearest neighbour</h3>
<p>Each new station is joined to the nearest existing station, giving a tree. This is a drawing device and does not enter the measurement.</p>`,
sim: `<p>Stations are added at random positions whose density falls off from the centre with the exponent <b>Density falloff β</b> (0 is uniform). Each is joined to its nearest existing station. The number of stations is the slider <b>Stations N</b>. Live, the program counts stations inside twelve radii from 0.04 to 1 and fits <span class="m">log N</span> against <span class="m">log r</span> over radii holding at least 8 stations and up to 0.6 of the map radius. It prints this slope next to the values 1.8 (Benguigui for Paris, reported) and 2. With β = 0 the exponent is 2 within noise; with β = 0.4 it falls to about 1.8 in this toy, a finite-size effect. After the network is complete it is held for a moment and a new one grows.</p>`,
caveats: `<p>This is a toy: station density in real cities follows population, lines and geography, none of which are modelled. The values quoted for real metros are from secondary reports of Benguigui and of Roth et al.; I did not verify the fitting ranges. Benguigui's own conclusion for Paris is a finite-size effect, so the metro does not have an established fractal dimension below 2.</p>`,
frontier: `<p>Network-science treatments (Roth et al. 2012 and later) emphasise core-and-branch growth rather than a dimension. I did not verify later measurements.</p>`,
build: `<p>Take the station coordinates of a metro from open data, count stations inside circles of growing radius around the centre, and plot on log-log axes. Then repeat with a different centre or with half of the stations removed: how stable is the slope?</p>`,
uses: `<p>No established practical use of a fractal dimension of a metro map. The mass-radius measurement is used in urban studies to describe how density falls off with distance from the centre, but I did not verify a specific application of the fractal reading.</p>`
},
sources: [
 { t: "L. Benguigui, The fractal dimension of some railway networks, J. Phys. I France 2 (1992) 385–388.", u: "https://doi.org/10.1051/jp1:1992151" },
 { t: "L. Benguigui, Some speculations on fractals and railway networks, Physica A 191 (1992) 75–78.", u: "https://doi.org/10.1016/0378-4371(92)90508-N" },
 { t: "C. Roth, S. M. Kang, M. Batty and M. Barthelemy, A long-time limit for world subway networks, J. R. Soc. Interface 9 (2012) 2540–2550, arXiv:1105.5294.", u: "https://arxiv.org/abs/1105.5294" },
 { t: "C. von Ferber and Yu. Holovatch, Fractal transit networks: self-avoiding walks and Lévy flights, arXiv:1209.2590 (2012).", u: "https://arxiv.org/abs/1209.2590" }
],
controls: [
 { k: "N", label: "Stations N", min: 200, max: 2400, step: 200, v: 1200 },
 { k: "beta", label: "Density falloff β", min: 0, max: 1, step: 0.1, v: 0.4 }
],
sim: {
 init(S) {
  const d = S.data; d.xs = []; d.ys = []; d.par = []; d.hold = 0; d.slope = NaN; d.R = 1;
  d.add = (x, y) => { let b = -1, bd = 1e9; for (let i = 0; i < d.xs.length; i++) { const q = (d.xs[i] - x) ** 2 + (d.ys[i] - y) ** 2; if (q < bd) { bd = q; b = i; } } d.xs.push(x); d.ys.push(y); d.par.push(b); };
  d.draw1 = () => { const rc = 0.03, B = S.p.beta; for (let k = 0; k < 400; k++) { const r = Math.sqrt(S.rand()), w = Math.pow(1 + (r / rc) ** 2, -B / 2); if (S.rand() < w) { const a = S.rand() * 6.2832; return [r * Math.cos(a), r * Math.sin(a)]; } } return [0, 0]; };
  d.add(0, 0);
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = S.p.N;
  if (d.xs.length >= N) { d.hold += S.dt; if (d.hold > 1.5) { d.xs = []; d.ys = []; d.par = []; d.hold = 0; d.add(0, 0); } }
  else for (let k = 0, kk = Math.max(8, Math.ceil(N / 90)); k < kk && d.xs.length < N; k++) { const q = d.draw1(); d.add(q[0], q[1]); }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const cx = W * 0.3, cy = H * 0.5, sc = Math.min(W * 0.27, H * 0.46);
  ctx.strokeStyle = '#33384a'; ctx.beginPath(); ctx.arc(cx, cy, sc, 0, 7); ctx.stroke();
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(S.t * 0.15);
  ctx.strokeStyle = 'rgba(143,211,255,0.55)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let i = 1; i < d.xs.length; i++) { const p = d.par[i]; ctx.moveTo(d.xs[p] * sc, d.ys[p] * sc); ctx.lineTo(d.xs[i] * sc, d.ys[i] * sc); }
  ctx.stroke(); ctx.fillStyle = '#f2994a';
  for (let i = 0; i < d.xs.length; i++) ctx.fillRect(d.xs[i] * sc - 1, d.ys[i] * sc - 1, 2.4, 2.4);
  ctx.restore();
  U.text(ctx, 'toy network: ' + d.xs.length + ' stations', 16, 24, { size: 12 });
  const nr = 12, rs = [], cnt = new Array(nr).fill(0);
  for (let j = 0; j < nr; j++) rs.push(0.04 * Math.pow(25, j / (nr - 1)));
  for (let i = 0; i < d.xs.length; i++) { const r = Math.hypot(d.xs[i], d.ys[i]); for (let j = 0; j < nr; j++) if (r < rs[j]) cnt[j]++; }
  const lx = [], ly = [], ax = [], ay = [];
  for (let j = 0; j < nr; j++) if (cnt[j] > 0) { ax.push(Math.log10(rs[j])); ay.push(Math.log10(cnt[j])); if (cnt[j] >= 8 && rs[j] <= 0.6) { lx.push(ax[ax.length - 1]); ly.push(ay[ay.length - 1]); } }
  d.slope = lx.length >= 3 ? U.slope(lx, ly) : NaN;
  const px = W * 0.62, pw = W * 0.35, ph = H * 0.5, Pl = U.plot(ctx, px, 36, pw, ph, [-1.5, 0.1], [0, Math.log10(Math.max(N, 10)) + 0.2], { xl: 'log10 r (map radius = 1)', yl: 'log10 stations inside r', title: 'mass-radius count' });
  ctx.fillStyle = '#f2994a'; for (let i = 0; i < ax.length; i++) { ctx.beginPath(); ctx.arc(Pl.X(ax[i]), Pl.Y(ay[i]), 3, 0, 7); ctx.fill(); }
  if (lx.length >= 3) { const m = d.slope, b = ly[0] - m * lx[0]; ctx.strokeStyle = '#ff8fa3'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(Pl.X(lx[0]), Pl.Y(m * lx[0] + b)); ctx.lineTo(Pl.X(lx[lx.length - 1]), Pl.Y(m * lx[lx.length - 1] + b)); ctx.stroke(); ctx.setLineDash([]); }
  const ty = 36 + ph + 40;
  U.text(ctx, 'fitted exponent ' + (isNaN(d.slope) ? '...' : d.slope.toFixed(2)) + '  (β = ' + S.p.beta.toFixed(1) + ')', px, ty, { color: '#fff' });
  U.text(ctx, 'reported: about 1.8 for Paris (Benguigui 1992); asymptotic 2', px, ty + 20, { size: 11 });
  U.text(ctx, 'a short range with falling density gives less than 2', px, ty + 38, { size: 11 });
  S.say('Toy metro with ' + d.xs.length + ' stations, density falloff ' + S.p.beta.toFixed(1) + ': mass-radius exponent ' + (isNaN(d.slope) ? '...' : d.slope.toFixed(2)) + '. Reported for Paris about 1.8 (Benguigui 1992), who attributed it to finite size with a true dimension of 2. A value below 2 over a short range is not proof of a fractal.');
 }
}
});
