ATLAS.topic({
id: "15.6",
title: "Traffic jams that come from nowhere",
hook: "Every driver has met a jam with no accident and no roadworks at the end of it. Simple rules for drivers, with a little randomness, produce those jams by themselves. A measured spectrum of real motorway flow has been reported to follow 1/f. Does a simple model reproduce that? Only partly.",
status: "empirical",
statusNote: "Phantom jams in the Nagel–Schreckenberg model are well established; the 1/f spectrum of motorway traffic is a reported measurement (Musha and Higuchi 1976); its reproduction by the model is reported only near a critical density (Nagel and Paczuski 1995; Chen and Huang 2001), and this plate's own spectrum is flatter in most settings.",
verdict: { answer: "partly", text: "Jams do appear spontaneously from simple driver rules, move backward against the traffic, and near a critical density the model's jams are reported to have scale-free lifetimes and a 1/f spectrum. But 1/f is a statement about the spectrum of the flow, not about a fractal shape in space; and in this plate's model most settings give a flat or weakly sloped spectrum, and the real-road measurement is not a clean law across all roads." },
dim: null,
tags: ["traffic", "1/f noise", "phantom jam", "Nagel-Schreckenberg", "self-organised criticality"],
kin: ["15.5", "2.6", "13.8", "9.1"],
sections: {
plain: `<p>You are driving along a motorway at 100 km/h. Without warning, the car ahead brakes, you brake, and the car behind you brakes harder. Then you crawl for ten minutes, and then the road clears and nobody can say why. No accident, no roadworks. This is a phantom jam, and it can be explained with a very simple model of drivers: each car speeds up if it can, slows down if the car ahead is too close, and now and then a driver brakes for no reason at all. Add up many cars and the small random braking grows into a stop-and-go wave that moves backwards along the road, even while every car is moving forward.</p>
<p>The animation shows the model of Nagel and Schreckenberg from 1992. Cars live on a circular road made of cells. Each step, each car: (1) speeds up by one if below the speed limit, (2) slows to avoid hitting the car ahead, (3) with some small probability brakes by one for no reason, (4) moves. The picture is a space-time diagram: along each row is the road at one instant, and time runs downward. Cars show as bright dots; a jam is the red band where cars pile up. It slants to the left as time goes down, which means it moves backwards along the road, against the traffic.</p>
<p>Where does the fractal question come from? In 1976 Musha and Higuchi measured the number of cars passing a point on a Japanese motorway and reported that fluctuations in the flow had a 1/f power spectrum: the slow fluctuations are strong, with equal power in every octave. 1/f noise is common in nature and is often associated with systems that have structure at all scales. Later model studies found that the Nagel–Schreckenberg model has 1/f noise at a special critical density, where jams of all sizes appear (Nagel and Paczuski 1995; Chen and Huang 2001). It is a neat connection, and it is not a general law.</p>
<p>The right-hand plot shows the measured power spectrum of the flow past a detector, on log-log axes, in this model, with a dashed line of slope −1 for comparison. With the settings here the spectrum is usually flat or only mildly tilted. That is a finding: a simple model with a fixed road length produces a clear 1/f only in a narrow range of density, and noisy short runs do not show it cleanly. Try changing density and the braking probability; watch the jams, and watch the slope readout, and you will see how seldom a perfect 1/f turns up.</p>`,
claim: `<p>In the Nagel–Schreckenberg cellular automaton with maximum speed <span class="m">v<sub>max</sub> = 5</span> and braking probability <span class="m">p &gt; 0</span> there is a density-driven jamming transition; spontaneous jams are an established result of the model. A power spectrum of the flow with a 1/f signature has been reported at the critical density (Chen and Huang 2001); for the cruise-control limit model of Nagel and Paczuski (1995), jam lifetimes are reported to follow <span class="m">P(t) ∼ t<sup>−3/2</sup></span> with a 1/f spectrum.</p>`,
math: `<h3>The model</h3>
<p>Road of <span class="m">L</span> cells in a ring; <span class="m">N</span> cars; car <span class="m">i</span> has position <span class="m">x<sub>i</sub></span> and speed <span class="m">v<sub>i</sub> ∈ {0,…,v<sub>max</sub>}</span>. In parallel, each step: <span class="m">v<sub>i</sub> ← min(v<sub>i</sub>+1, v<sub>max</sub>)</span>; <span class="m">v<sub>i</sub> ← min(v<sub>i</sub>, d<sub>i</sub>)</span> with <span class="m">d<sub>i</sub></span> the empty cells to the car ahead; with probability <span class="m">p</span>, <span class="m">v<sub>i</sub> ← max(v<sub>i</sub>−1, 0)</span>; <span class="m">x<sub>i</sub> ← x<sub>i</sub> + v<sub>i</sub></span>. Density <span class="m">ρ = N/L</span>. For small <span class="m">p</span> the flow rises with density up to near <span class="m">ρ ≈ 1/(v<sub>max</sub>+1)</span> and then falls; jams are regions of near-zero speed that propagate backwards at a speed of roughly one cell per step per car length of gap.</p>
<h3>The measured spectrum</h3>
<p>The detector counts the cars <span class="m">c(t)</span> crossing a fixed cell per time step. The plate computes the periodogram of <span class="m">c(t) − ⟨c⟩</span> in four non-overlapping windows of 256 steps (Welch averaging), and fits <span class="m">log P(f) = a − β log f</span> over the lowest 64 frequencies. The fit slope <span class="m">β</span> is printed; <span class="m">β = 1</span> is 1/f. A single window of 1,024 steps limits the range to about two decades of frequency, so the fitted exponent has an error of several tenths.</p>
<h3>What was measured on real roads</h3>
<p>Musha and Higuchi (1976) recorded the traffic current on a Japanese expressway and reported a 1/f spectrum over a range of frequencies at low flow. That is a measurement on specific roads, not a universal law, and subsequent road-traffic studies disagree on the exponent depending on density and the frequency band.</p>`,
sim: `<p>The ring has 300 cells and speed limit 5. The left picture is the space-time diagram; the line at the middle marks the detector. The right plot is the Welch-averaged spectrum of the flow past the detector. Controls: density <span class="m">ρ</span> (the share of cells with a car) and braking probability <span class="m">p</span>. At low density the cars flow freely and the spectrum is flat. Past the critical density jams appear and persist.</p>
<p>Since the spectrum is measured from a short, finite run, with the Welch averaging and the fit window stated above, the slope readout is rough. It is a model simulation, not traffic data.</p>`,
caveats: `<p>This is a cellular-automaton model, not traffic data. The model has no overtaking, one lane, and identical drivers. The fit has a large error because of the short record. The claim of a 1/f spectrum is tied to special settings (critical density); other settings give other exponents. The real-motorway 1/f measurement is a single 1976 study and later work on road data reports varied exponents. No fractal dimension of any kind is measured here.</p>`,
uses: `<p>The Nagel–Schreckenberg model and its descendants are used in traffic simulation and research, to study how jams form and how rules like speed limits and driver reaction time affect flow. That use does not depend on the 1/f spectrum or on any fractal dimension. I do not know of a verified practical use of the 1/f property of traffic in road management, so none is claimed.</p>`,
frontier: `<p>Open questions include the status of the model's critical point (for p&gt;0 the jamming transition has been argued to be a crossover or a true transition in different studies), the relation between the model's 1/f noise and the real road data, and the metastable states observed near the transition in both models and measurements.</p>`,
build: `<p>Next time you are in a stop-and-go motorway queue, watch for the stop wave moving backwards past you. Or lay out 20 coins around a circle and move them by hand with the model's four rules, rolling a die for the random braking: you will see a jam form from nothing.</p>`
},
sources: [
 { t: "K. Nagel, M. Schreckenberg, A cellular automaton model for freeway traffic, J. Physique I 2 (1992) 2221–2229.", u: "https://doi.org/10.1051/jp1:1992277" },
 { t: "T. Musha, H. Higuchi, The 1/f fluctuation of a traffic current on an expressway, Jpn. J. Appl. Phys. 15 (1976) 1271–1275." },
 { t: "K. Nagel, M. Paczuski, Emergent traffic jams, Phys. Rev. E 51 (1995) 2909–2918.", u: "https://doi.org/10.1103/PhysRevE.51.2909" },
 { t: "S.-P. Chen, D.-W. Huang, Noise properties in the Nagel–Schreckenberg traffic model, Phys. Rev. E 63 (2001) 036110.", u: "https://doi.org/10.1103/PhysRevE.63.036110" }
],
controls: [
 { k: "rho", label: "Density (share of cells with a car)", min: 0.05, max: 0.4, step: 0.05, v: 0.15 },
 { k: "p", label: "Random braking probability", min: 0, max: 0.5, step: 0.05, v: 0.25 }
],
sim: {
 init(S) {
  const d = S.data, L = 300, N = Math.max(2, Math.round(S.p.rho * L)), rnd = S.rand;
  d.L = L; d.N = N; const idx = []; const all = [...Array(L).keys()]; for (let i = L - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  d.pos = all.slice(0, N).sort((a, b) => a - b); d.v = new Array(N).fill(0); d.rows = 230; d.buf = S.U.buffer(L, d.rows); d.grid = new Uint8Array(L * d.rows);
  d.flow = new Float32Array(1024); d.fi = 0; d.nf = 0; d.beta = NaN; d.spec = null; d.mean = 0; d.pk = 0;
  d.first = true; d.jam = 0;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, L = d.L, N = d.N, rnd = S.rand, vmax = 5, p = S.p.p;
  const nst = d.first ? 1100 : 2; d.first = false;
  for (let s = 0; s < nst; s++) {
   const pos = d.pos, v = d.v; let cnt = 0, jam = 0;
   for (let i = 0; i < N; i++) { const g = (pos[(i + 1) % N] - pos[i] - 1 + L) % L; let vi = Math.min(v[i] + 1, vmax); vi = Math.min(vi, g); if (vi > 0 && rnd() < p) vi--; v[i] = vi; }
   d.grid.copyWithin(0, L); const row = (d.rows - 1) * L; d.grid.fill(0, row, row + L);
   for (let i = 0; i < N; i++) { const o = pos[i]; pos[i] = (pos[i] + v[i]) % L; if (o < L / 2 && o + v[i] >= L / 2) cnt++; d.grid[row + pos[i]] = 1 + Math.min(v[i], 5); if (v[i] === 0) jam++; }
   d.flow[d.fi] = cnt; d.fi = (d.fi + 1) % 1024; d.nf = Math.min(1024, d.nf + 1); d.jam = jam;
  }
  // buffer
  for (let y = 0; y < d.rows; y++) for (let x = 0; x < L; x++) { const g = d.grid[y * L + x], i = y * L + x; if (!g) d.buf.set(i, 22, 22, 32); else { const v = g - 1; d.buf.set(i, 255 - v * 30, 90 + v * 28, 70 + v * 22); } }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sw = Math.min(W * 0.4, 460), sh = Math.min(H - 110, sw * d.rows / L * 1.2);
  ctx.imageSmoothingEnabled = false; d.buf.put(); ctx.drawImage(d.buf.canvas, 16, 60, sw, sh); ctx.imageSmoothingEnabled = true;
  ctx.strokeStyle = 'rgba(143,211,255,.8)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(16 + sw / 2, 60); ctx.lineTo(16 + sw / 2, 60 + sh); ctx.stroke(); ctx.setLineDash([]);
  U.text(ctx, 'Space-time diagram: road across, time downward (newest at the bottom)', 16, 40, { size: 13 });
  U.text(ctx, 'red = stopped, green = fast; dashed = detector', 16, 60 + sh + 20, { size: 12, color: 'rgba(255,255,255,.65)' });
  if (S.n % 8 === 0 && d.nf >= 1024) {
   const f = []; for (let i = 0; i < 1024; i++) f.push(d.flow[(d.fi + i) % 1024]);
   const P = new Float64Array(128); for (let sgm = 0; sgm < 4; sgm++) { const re = new Float64Array(256), im = new Float64Array(256); let m = 0; for (let i = 0; i < 256; i++) m += f[sgm * 256 + i]; m /= 256; for (let i = 0; i < 256; i++) re[i] = f[sgm * 256 + i] - m; U.fft(re, im, false); for (let k = 1; k < 128; k++) P[k] += (re[k] * re[k] + im[k] * im[k]) / 4; }
   const xs = [], ys = []; for (let k = 1; k <= 64; k++) if (P[k] > 0) { xs.push(Math.log(k)); ys.push(Math.log(P[k])); }
   d.spec = { xs, ys }; d.beta = xs.length > 8 ? -U.slope(xs, ys) : NaN;
  }
  const qx = 16 + sw + 60, qw = W - qx - 24, qh = H * 0.5;
  if (d.spec) {
   const ys = d.spec.ys, mn = Math.min(...ys) - 0.5, mx = Math.max(...ys) + 0.5;
   const Pl = U.plot(ctx, qx, 50, qw, qh, [0, Math.log(64) + 0.1], [mn, mx], { xl: 'log frequency', yl: 'log power', title: 'Power spectrum of the flow past the detector' });
   ctx.fillStyle = '#8fd3ff'; d.spec.xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(Pl.X(x), Pl.Y(ys[i]), 2.2, 0, 7); ctx.fill(); });
   const my = ys.reduce((a, b) => a + b) / ys.length, mxm = d.spec.xs.reduce((a, b) => a + b) / ys.length;
   ctx.save(); ctx.beginPath(); ctx.rect(qx, 50, qw, qh); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(Pl.X(0), Pl.Y(my + (mxm - 0))); ctx.lineTo(Pl.X(Math.log(64)), Pl.Y(my + (mxm - Math.log(64)))); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
   U.text(ctx, 'dashed: slope -1 (1/f)', qx + 8, 50 + qh - 8, { size: 11, color: 'rgba(255,255,255,.65)' });
  } else U.text(ctx, 'collecting 1,024 steps of flow', qx, 100, { size: 14 });
  U.text(ctx, 'Fitted spectral exponent beta = ' + (isFinite(d.beta) ? d.beta.toFixed(2) : 'collecting') + '   (1/f means 1)', qx, 50 + qh + 36, { size: 14, color: '#8fd3ff' });
  U.text(ctx, 'stopped cars now: ' + d.jam + ' of ' + N, qx, 50 + qh + 62, { size: 13 });
  S.say('Nagel–Schreckenberg ring, density ' + S.p.rho + ', braking ' + S.p.p + ': spectral exponent of the flow past the detector beta = ' + (isFinite(d.beta) ? d.beta.toFixed(2) : 'collecting') + ' (1/f is 1; fit error several tenths). 1/f is reported only near the critical density. Model, not traffic data.');
 }
}
});
