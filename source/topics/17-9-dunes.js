ATLAS.topic({
id: "17.9",
title: "Dunes: ripples on ripples",
hook: "Dunes carry ripples and are carried by larger bedforms, so sand seas are often described as self-similar; the evidence points to preferred sizes instead.",
verdict: { answer: "no", text: "Dunes and ripples do form nested patterns, but the nesting is not scale-free. Ripples have a wavelength set by grain hop length, and the smallest barchan dunes have a minimum size of the order of the sand-flux saturation length (barchans below 1 m height are not observed). Field data show barchans are not scale invariant objects: dunes of different heights have different shapes. Dune spacing in large fields grows slowly with time (logarithmically in one model) instead of reaching a fractal scaling. No established fractal dimension." },
status: "empirical",
statusNote: "Observations and physical models point to characteristic length scales (hop length, saturation length) and non-self-similar shapes; the idea of fractal dune fields has no solid support in the sources checked.",
dim: null,
tags: ["dunes", "ripples", "bedforms", "coarsening", "saturation length"],
kin: ["17.8", "17.10", "14.1"],
sections: {
plain: `<p>Walk over a dune and the sand is rippled. Climb to the crest and the dune itself sits on a bigger bedform, in a field of many dunes. It is tempting to see ripples inside dunes inside megadunes as one pattern repeated at every scale, a fractal.</p>
<p>The physics says otherwise. Wind-blown grains hop a certain distance, and a pile of sand only survives if it is bigger than the length the wind needs to load itself with sand, which is of the order of ten metres. Small barchans (crescent dunes) are not just scaled-down large ones: their length, width and height are not in proportion, and none lower than about a metre is observed. So the pattern has built-in sizes. Nested, yes; scale-free, no.</p>
<p>The animation is a deliberately simple one-dimensional sand model. Grains are lifted from a sand bed and jump downwind a fixed distance. Crests shield the sand behind them, so it cannot be eroded. From almost flat sand, bumps appear, small ones are caught by larger ones, and the typical spacing grows. The plot tracks that spacing against time. The hop length you choose sets the size of the first bumps. This is a toy built from the standard idea of slab models, not a fit to real dunes.</p>`,
claim: `<p>Claim: dunes, like many natural patterns, are self-similar across scales, so they are fractal.</p>
<p>What was found. Andreotti, Claudin and Douady (2002) reviewed field data on barchans: the length, width and height are linearly related but not proportional, with offsets of about 10 m comparable to the smallest dunes, which means small and large dunes are not homothetic, in their words barchans are not scale invariant objects. No barchan lower than 1 m is observed, and the minimum size is tied to the saturation length of sand transport. Werner and Kocurek (1999) modelled bedform spacing as controlled by defects (crest ends) and found that spacing in large fields grows without limit but only with the logarithm of time, while in small fields such as flumes it approaches a fixed value.</p>`,
math: `<h3>The toy sand model</h3>
<p>Heights <span class="m">h<sub>i</sub></span> on a periodic line of 512 cells. Each sweep, 512 random cells are visited. If a visited cell holds sand and is not in a shadow, one grain is lifted and travels downwind in jumps of <span class="m">L<sub>0</sub></span> cells until it lands: it lands at each trial with probability 0.6 on open ground and 1 in a shadow. Landing grains are followed by avalanches that keep neighbouring heights within two grains. A cell is in shadow if some upwind cell within 16 cells stands higher by more than <span class="m">s·k</span> grains, with <span class="m">k</span> the distance and <span class="m">s</span> the shadow slope.</p>
<p>The dominant wavelength is read from the largest spectral peak of <span class="m">h</span>. This is my own simplified implementation of the usual idea of slab models (hop length, shadow zone, deposition probability); the rules and numbers are not taken from the cited papers.</p>`,
sim: `<p>Top: the sand profile; wind blows left to right. Bottom left: the dominant wavelength against the number of sweeps on log-log axes. <b>Hop length</b> L<sub>0</sub> is the distance a grain travels in one jump. <b>Shadow slope</b> s sets how steep the lee side of a crest must be before the sand behind it is sheltered; a larger s means weaker sheltering.</p>
<p>The model has two imposed length scales, the cell size and the hop length. What you see is a pattern with a preferred wavelength that drifts upward as small bumps merge into larger ones, not a pattern that looks the same at every scale.</p>`,
caveats: `<p>This is a one-dimensional toy. Real dunes are three-dimensional, are shaped by wind direction and sand supply, and their spacing depends on the whole field's history. I do not claim the toy's growth law is logarithmic or that it reproduces any real dune field; the measured wavelength is printed but compared with no published number because I did not find one that applies. Bagnold's classic work on dune physics is the starting point of the literature cited by the review above. No fractal dimension of dunes is reported here because none was verified.</p>`,
frontier: `<p>Open questions listed in the 2002 review include what sets the mean spacing between dunes in a field, what determines the sand supply behind a dune and why the sand flux saturates; the later literature builds on defect dynamics and continuum models of sand transport.</p>`,
build: `<p>Take an aerial photograph or elevation map of a dune field, mark the crest lines and measure the crest-to-crest spacing at several places. Plot the histogram. A fractal would give a broad power-law histogram; a preferred spacing gives a peak.</p>`,
uses: `<p>No established practical use of a fractal description of dunes. The dune sand-transport models mentioned in the review are used in research on dune migration and desertification, but they work with characteristic lengths, not a fractal dimension.</p>`
},
sources: [
 { t: "B. Andreotti, P. Claudin, S. Douady, Selection of dune shapes and velocities. Part 1: Dynamics of sand, wind and barchans, European Physical Journal B 28 (2002) 321–339.", u: "https://doi.org/10.1140/epjb/e2002-00236-4" },
 { t: "B. T. Werner, G. Kocurek, Bedform spacing from defect dynamics, Geology 27 (1999) 727–730.", u: "https://doi.org/10.1130/0091-7613(1999)027<0727:BSFDD>2.3.CO;2" }
],
controls: [
 { k: "L0", label: "Hop length L0", min: 3, max: 9, step: 1, v: 5 },
 { k: "sl", label: "Shadow slope s", min: 0.2, max: 0.6, step: 0.1, v: 0.3 }
],
sim: {
 init(S) {
  const d = S.data, N = 512; d.N = N; d.h = new Int32Array(N); d.sw = 0; d.hist = []; d.lam = 0;
  for (let i = 0; i < N; i++) d.h[i] = 6 + Math.floor(S.rand() * 4);
  d.re = new Float64Array(N); d.im = new Float64Array(N); d.acc = 0;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = d.N, h = d.h, rnd = S.rand, L0 = S.p.L0, sl = S.p.sl;
  const relax = (i) => { for (let k = 0; k < 80; k++) { let ch = false; for (const j of [(i + N - 1) % N, (i + 1) % N]) { if (h[i] - h[j] > 2) { h[i]--; h[j]++; ch = true; i = j; break; } } if (!ch) break; } };
  const shadow = (i) => { for (let k = 1; k <= 16; k++) if (h[(i - k + N) % N] - h[i] > sl * k) return true; return false; };
  d.acc += 1.5;
  while (d.acc >= 1) { d.acc--; d.sw++;
   for (let m = 0; m < N; m++) { const i = Math.floor(rnd() * N); if (h[i] < 1 || shadow(i)) continue; h[i]--; let j = i; for (let g = 0; g < 200; g++) { j = (j + L0) % N; if (rnd() < (shadow(j) ? 1 : 0.6)) break; } h[j]++; relax(j); relax(i); }
   if (d.sw % 8 === 0) { let mean = 0; for (let i = 0; i < N; i++) mean += h[i]; mean /= N; for (let i = 0; i < N; i++) { d.re[i] = h[i] - mean; d.im[i] = 0; } U.fft(d.re, d.im, false);
    let best = 0, bk = 2; for (let k = 2; k < N / 4; k++) { const p = d.re[k] * d.re[k] + d.im[k] * d.im[k]; if (p > best) { best = p; bk = k; } } d.lam = N / bk; d.hist.push([d.sw, d.lam]); }
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const ph = H * 0.42, x0 = 14, pw = W - 28, base = 30 + ph;
  ctx.fillStyle = '#1a2230'; ctx.fillRect(x0, 30, pw, ph);
  let hm = 0; for (let i = 0; i < N; i++) hm = Math.max(hm, h[i]); const sc = Math.min(ph * 0.9 / Math.max(hm, 12), 5);
  ctx.fillStyle = '#e0b66a'; ctx.beginPath(); ctx.moveTo(x0, base);
  for (let i = 0; i < N; i++) ctx.lineTo(x0 + i / N * pw, base - h[i] * sc); ctx.lineTo(x0 + pw, base); ctx.closePath(); ctx.fill();
  U.text(ctx, 'sand profile after ' + d.sw + ' sweeps, wind blows left to right, hop length ' + L0 + ' cells', x0, 22, { color: '#fff' });
  const px = 70, py = 30 + ph + 40, pH = H - py - 50, pw2 = Math.min(W * 0.45, 420);
  const P = U.plot(ctx, px, py, pw2, pH, [0.6, 3.2], [0.6, 2.6], { xl: 'log10 sweeps', yl: 'log10 wavelength (cells)', title: 'dominant wavelength' });
  ctx.fillStyle = '#f2994a'; for (const q of d.hist) if (q[0] > 3) ctx.fillRect(P.X(Math.log10(q[0])) - 1.5, P.Y(Math.log10(q[1])) - 1.5, 3, 3);
  const f = d.hist.length ? d.hist[0][1] : 0;
  const tx = px + pw2 + 24;
  U.text(ctx, 'wavelength now ' + d.lam.toFixed(0) + ' cells; first ' + f.toFixed(0) + ' cells', tx, py + 20, { color: '#fff' });
  U.text(ctx, 'sizes set by hop length and sheltering, so no scale-free pattern', tx, py + 42, { color: '#f2994a', size: 12 });
  U.text(ctx, 'field: barchans not scale invariant, none under 1 m (Andreotti et al. 2002)', tx, py + 62, { color: '#aab', size: 12 });
  U.text(ctx, 'large fields: spacing grows like log time (Werner and Kocurek 1999)', tx, py + 82, { color: '#aab', size: 12 });
  if (d.sw % 20 === 0) S.say('Toy sand model, hop length ' + L0 + ': dominant wavelength ' + d.lam.toFixed(0) + ' cells after ' + d.sw + ' sweeps (first estimate ' + f.toFixed(0) + '). Published: barchans are not scale invariant and none under about 1 m are seen (Andreotti, Claudin and Douady 2002); spacing in large bedform fields grows with the logarithm of time (Werner and Kocurek 1999). No published numeric value is compared with this toy.');
  if (d.sw > 900) return false;
 }
}
});
