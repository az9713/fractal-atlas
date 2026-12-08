ATLAS.topic({
id: "12.8",
title: "Sandpiles and avalanches",
hook: "Drop grains one at a time on a pile and most avalanches are tiny, a few are huge. A simple grid model keeps itself at the edge of this behaviour, but real sand piles mostly do not.",
verdict: { answer: "partly", text: "The Bak–Tang–Wiesenfeld sandpile model organises itself into a state with avalanches of all sizes, and its statistics are close to a power law over a limited range. Real granular piles usually do not behave this way: in the best-known experiment, a pile of elongated rice grains showed scale-free avalanches and less elongated grains did not (Frette et al. 1996). The model is a real mathematical object; as a description of sand it is only sometimes right." },
status: "empirical",
statusNote: "Model results are numerical, with a few exact results (the Abelian property, the mean height). Experiments on real piles are mixed, so 'self-organised criticality in sand' is not an established general fact.",
dim: null,
tags: ["sandpile", "self-organized criticality", "avalanche", "power law", "cellular automaton"],
kin: ["12.7", "12.9", "3.1"],
sections: {
plain: `<p>Pour sand slowly onto a table. A cone grows. Now and then a little slide runs down its flank; rarely, a big one does. In 1987 Per Bak, Chao Tang and Kurt Wiesenfeld asked whether a pile could tune itself, with nobody adjusting anything, to a state where slides of every size occur. They made a toy model to find out.</p>
<p>The model is a grid of cells, each holding a number of grains. Add one grain to a cell. If a cell has four or more grains, it "topples": it gives one grain to each of its four neighbours. That may push a neighbour over the limit, which topples in turn, and so on. Grains that fall off the edge of the grid are lost. One added grain can do nothing, or set off a chain reaction that sweeps across the whole grid.</p>
<p>Run it long enough and the pile reaches a steady state in which the number of grains added balances those lost at the edge. In that state the sizes of avalanches are spread over many scales: counted on a log-log plot, small avalanches are common and big ones rarer along a roughly straight line. That is what "self-organised criticality" means: the system drives itself to a critical point.</p>
<p>The honest part: real sand piles are not like this. Experiments with ordinary sand mostly show a typical avalanche size. Only in some set-ups, such as a pile of long rice grains, were scale-free avalanches seen. The sandpile is a beautiful model of how scale-free events <i>can</i> arise, not a proof that nature works this way.</p>
<p>In the animation, grains are dropped on a 64 by 64 grid. Orange flashes mark cells that just toppled. The graph shows how often avalanches of each size occur. With the loss slider you can make toppling "leaky", which cuts off the big avalanches.</p>`,
claim: `<p>Claims: (1) the BTW sandpile reaches a steady state whose avalanche sizes are spread over many scales, close to a power law over a limited range; (2) the final state does not depend on the order of topplings (the model is Abelian); (3) if grains are lost at each toppling, large avalanches are cut off at a size set by the loss rate; (4) real granular piles show scale-free avalanches only in some experiments.</p>`,
math: `<h3>The model</h3>
<p>Each site <span class="m">i</span> of an <span class="m">L × L</span> grid holds an integer height <span class="m">h<sub>i</sub></span>. A grain is added at a chosen site. Any site with <span class="m">h ≥ 4</span> topples: <span class="m">h<sub>i</sub> → h<sub>i</sub> − 4</span> and each of the four neighbours gains 1. Grains stepping off the grid are lost (open boundary). Topplings repeat until all sites are below 4. The <b>size</b> of the avalanche is the number of topplings. Dhar (1990) showed that the final configuration does not depend on the order in which unstable sites are toppled, and that the number of times each site topples is also order-independent, so the model can be analysed exactly.</p>
<h3>Exact and numerical results</h3>
<p>For the infinite square lattice, the mean height in the steady state (heights 0 to 3) is <span class="m">17/8 = 2.125</span> (Priezzhev 1994, after a conjecture based on numerics). This is an exact result about the mean, not about the avalanche exponent. For the avalanche-size exponent no simple exact value is established. Numerical studies of the 2-D model disagree in detail on whether a single scaling exponent describes all moments of the size distribution; Kadanoff and co-workers (1989) argued for more complicated "multiscaling". I therefore print only what the simulation measures and quote no exponent as the truth.</p>
<h3>Dissipation</h3>
<p>In the simulation, each grain handed to a neighbour is lost with probability <span class="m">ε</span>. Then a chain of topplings dies out after a typical number of steps that diverges as <span class="m">ε → 0</span>, so the largest avalanches shrink as <span class="m">ε</span> grows. This is the same idea as a cut-off by finite size.</p>
<h3>Real piles</h3>
<p>Frette and co-workers (1996) dropped rice grains between narrow glass plates and measured the energy released per avalanche. For a pile of grains with a large aspect ratio they found scale-free behaviour; for less elongated grains they did not. They concluded that self-organised criticality is not universal in granular matter and depends on how energy is dissipated. Held and co-workers (1990) studied small sand piles and saw behaviour that changes with pile size, not simple power laws. I did not verify numerical exponents for these experiments and quote none.</p>`,
sim: `<p>The model is the BTW sandpile on a 64 × 64 grid with open edges, threshold 4. It is first run for tens of thousands of grain drops so that it is in its steady state. Every frame, a batch of grains is dropped, either at random sites or always at the centre (<b>Drop site</b>), and each avalanche is relaxed fully. Grain heights 0 to 3 are shown in shades of blue; cells that toppled glow orange and fade. The right panel is a log-log histogram of avalanche sizes (number of topplings), with bins that double in width, so that each count is divided by the bin width. A line is fitted over the straight part and its slope is printed, together with the mean grain height, which is compared with the exact infinite-lattice value 2.125 (the finite grid with open edges gives a somewhat different value). <b>Loss per grain</b> is the probability that each grain handed to a neighbour vanishes. Changing it restarts the histogram.</p>`,
caveats: `<p>The fitted slope from this small grid is rough: finite size bends the distribution at large avalanches, and the fit window is a choice. The slope shown is a measurement, not an established exponent. Dropping at the centre only gives a different distribution because avalanches there have to travel far to reach the edge. The model has no inertia, friction, grain shape or fall time; these matter in real piles, which is likely why most experiments with sand do not show power laws. Whether real systems such as earthquakes, forest fires or neural avalanches are really self-organised critical is a separate and contested question.</p>`,
frontier: `<p>Current work asks which real systems truly show self-organised criticality, how to test power-law claims properly with statistics, and which modified sandpile rules (for example with stochastic toppling, or driving that depends on the state) give clean scaling. Neural recordings in which "avalanches" of activity have been analysed with these tools are a related and debated topic.</p>`,
build: `<p>Write the 40-line sandpile yourself on a 50 × 50 grid. Record avalanche sizes over a million drops after a warm-up, then fit the size distribution by maximum likelihood on a chosen window and see how the exponent changes with window and grid size. Then add loss at each toppling and plot how the largest avalanche depends on the loss.</p>`,
uses: `<p>No established practical use. The sandpile is used as a teaching and research model of how scale-free events can arise without tuning, and the exact analysis of its Abelian structure is a topic in mathematical physics and combinatorics. I know of no engineering application of the avalanche statistics themselves.</p>`
},
sources: [
 { t: "P. Bak, C. Tang, K. Wiesenfeld, Self-organized criticality: an explanation of the 1/f noise, Phys. Rev. Lett. 59 (1987) 381–384.", u: "https://doi.org/10.1103/PhysRevLett.59.381" },
 { t: "D. Dhar, Self-organized critical state of sandpile automaton models, Phys. Rev. Lett. 64 (1990) 1613–1616.", u: "https://doi.org/10.1103/PhysRevLett.64.1613" },
 { t: "V. B. Priezzhev, Structure of two-dimensional sandpile. I. Height probabilities, J. Stat. Phys. 74 (1994) 955–979." },
 { t: "V. Frette, K. Christensen, A. Malthe-Sørenssen, J. Feder, T. Jøssang, P. Meakin, Avalanche dynamics in a pile of rice, Nature 379 (1996) 49–52.", u: "https://www.nature.com/articles/379049a0" },
 { t: "G. A. Held et al., Experimental study of critical-mass fluctuations in an evolving sandpile, Phys. Rev. Lett. 65 (1990) 1120–1123.", u: "https://doi.org/10.1103/PhysRevLett.65.1120" },
 { t: "L. P. Kadanoff, S. R. Nagel, L. Wu, S. Zhou, Scaling and universality in avalanches, Phys. Rev. A 39 (1989) 6524–6537." }
],
controls: [
 { k: "eps", label: "Loss per grain", min: 0, max: 0.1, step: 0.005, v: 0 },
 { k: "site", label: "Drop site", options: ["Random", "Centre"], v: "Random" }
],
sim: {
 init(S) {
  const d = S.data, G = 64; d.G = G; d.h = new Int16Array(G * G); d.heat = new Float32Array(G * G); d.st = [];
  d.hist = new Array(16).fill(0); d.n = 0; d.drops = 0; d.key = ''; d.last = 0; d.slope = NaN; d.buf = S.U.buffer(G, G);
  const rnd = S.rand; for (let i = 0; i < G * G; i++) d.h[i] = (rnd() * 4) | 0;
  d.drop = function (i, eps) {
   const h = d.h, st = d.st; let s = 0; h[i]++; if (h[i] >= 4) st.push(i);
   while (st.length) {
    const j = st.pop(); if (h[j] < 4) continue; const k = (h[j] / 4) | 0; h[j] -= 4 * k; s += k; d.heat[j] = 1;
    const x = j % G, y = (j / G) | 0;
    for (let q = 0; q < k * 4; q++) {
     if (eps > 0 && rnd() < eps) continue; const dir = q & 3;
     let m = -1; if (dir === 0) { if (x < G - 1) m = j + 1; } else if (dir === 1) { if (x > 0) m = j - 1; } else if (dir === 2) { if (y < G - 1) m = j + G; } else if (y > 0) m = j - G;
     if (m >= 0) { h[m]++; if (h[m] >= 4) st.push(m); }
    }
   }
   return s;
  };
  for (let t = 0; t < 40000; t++) d.drop((rnd() * G * G) | 0, 0);
  d.heat.fill(0);
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, G = d.G, rnd = S.rand, h = d.h;
  const key = p.eps + '|' + p.site; if (key !== d.key) { d.key = key; d.hist.fill(0); d.n = 0; }
  const t0 = performance.now(); let nb = 0;
  while (nb < 30 && performance.now() - t0 < 6) {
   const i = p.site === 'Centre' ? (G / 2) * G + G / 2 : (rnd() * G * G) | 0;
   const s = d.drop(i, p.eps); d.drops++; nb++;
   if (s > 0) { const b = Math.min(15, Math.floor(Math.log2(s))); d.hist[b]++; d.n++; }
  }
  const B = d.buf.data; let tot = 0;
  for (let i = 0; i < G * G; i++) {
   const v = h[i], k = i * 4, f = d.heat[i]; tot += v; d.heat[i] = f > 0.04 ? f * 0.82 : 0;
   const r = 20 + v * 18, g = 40 + v * 32, b = 90 + v * 40;
   B[k] = r + (255 - r) * f; B[k + 1] = g + (150 - g) * f; B[k + 2] = b + (30 - b) * f; B[k + 3] = 255;
  }
  d.buf.put(); ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sz = Math.min(H - 40, W * 0.44); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, 6, 30, sz, sz); ctx.imageSmoothingEnabled = true;
  U.text(ctx, 'sandpile 64 x 64; grains dropped: ' + d.drops, 10, 18, { color: '#fff', size: 12 });
  const mean = tot / (G * G);
  const rx = sz + 70, rw = W - rx - 16, ry = 36, rh = H * 0.55;
  const P = U.plot(ctx, rx, ry, rw, rh, [0, 4.5], [-9, 0], { xl: 'log10 avalanche size (topplings)', yl: 'log10 share of avalanches per unit size', title: 'how often avalanches of each size occur' });
  const xs = [], ys = []; ctx.fillStyle = '#8fd3ff';
  for (let b = 0; b < 15; b++) {
   const c = d.hist[b]; if (c < 1 || d.n < 1) continue; const w = Math.pow(2, b), xc = Math.log10(w * 1.5), yv = Math.log10(c / d.n / w);
   ctx.beginPath(); ctx.arc(P.X(xc), P.Y(Math.max(-9, yv)), 3, 0, 7); ctx.fill();
   if (b >= 2 && c >= 8) { xs.push(xc); ys.push(yv); }
  }
  let sl = NaN;
  if (xs.length >= 3) { sl = U.slope(xs, ys); const xm = xs.reduce((a, b) => a + b) / xs.length, ym = ys.reduce((a, b) => a + b) / ys.length, x0 = xs[0], x1 = xs[xs.length - 1]; ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P.X(x0), P.Y(ym + sl * (x0 - xm))); ctx.lineTo(P.X(x1), P.Y(ym + sl * (x1 - xm))); ctx.stroke(); }
  d.slope = sl;
  U.text(ctx, 'fitted slope ' + (isNaN(sl) ? '...' : sl.toFixed(2)) + '   (measurement only)', rx, ry + rh + 36, { color: '#fff', size: 12 });
  U.text(ctx, 'mean grain height ' + mean.toFixed(3) + '   exact infinite grid: 2.125', rx, ry + rh + 54, { color: 'rgba(255,255,255,.7)', size: 12 });
  if (d.drops > 400000) return false;
  S.say('BTW sandpile, loss ' + p.eps + ', drop at ' + p.site.toLowerCase() + '. Fitted log-log slope of avalanche sizes ' + (isNaN(sl) ? '...' : sl.toFixed(2)) + ' (no single established exponent; finite grid). Mean height ' + mean.toFixed(2) + ' (infinite lattice exact value 2.125, Priezzhev 1994). Real sand piles mostly do not show this scale-free behaviour (Frette et al. 1996 saw it only for elongated rice).');
 }
}
});
