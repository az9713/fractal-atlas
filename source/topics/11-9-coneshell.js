ATLAS.topic({
id: "11.9",
title: "Cone-shell patterns: a cellular automaton you can hold",
hook: "The shell of the sea snail Conus textile is covered in triangles of pigment of different sizes, laid down one thin line at a time as the shell grows. It looks like a computer simulation of a one-dimensional cellular automaton, and the resemblance is real, if not exact.",
verdict: { answer: "partly", text: "The shell carries triangles of pigment-free and pigmented regions at several sizes, from the width of a few pigment cells up to a good part of the shell width (a few cm). The triangles are irregular, not the exact Sierpinski gasket (dimension log 3 / log 2 = 1.585) of the cellular automaton Rule 90, and I know of no measured dimension for the shells. The scaling range is a few triangle sizes at most." },
status: "speculative",
statusNote: "The cellular-automaton resemblance is a visual analogy (popularised by Wolfram 2002); mechanistic models of shell pigmentation (Meinhardt and Klingler 1987; Boettiger, Ermentrout and Oster 2009) are published but not decisive.",
dim: { value: 1.585, text: "Box dimension of the Rule 90 pattern from a single seed: log 3 / log 2 = 1.585 (Sierpinski gasket). This is the model value; the shell's own dimension has not, to my knowledge, been measured." },
tags: ["cellular automaton", "Sierpinski", "pigment pattern", "reaction-diffusion", "Conus"],
kin: ["5.1", "11.4", "14.10"],
sections: {
plain: `<p>Some sea snails, such as the cone shell <i>Conus textile</i>, are covered in a pattern of triangles. Look closely: there are small triangles, bigger ones, and big white ones with smaller triangles inside them. This looks like the Sierpinski triangle, a famous fractal made of triangles inside triangles.</p>
<p>How does a snail make a pattern like that? The shell is built at its rim, the lip, one very thin line at a time, by a strip of cells in the snail's mantle. Each cell can lay down pigment or not, and the choice depends on what its neighbours did in the previous line. The pattern you see on the shell is therefore a record of a one-dimensional process over time: the horizontal direction is position along the lip, the direction of growth is time.</p>
<p>A one-dimensional cellular automaton is exactly such a process. A row of cells, each black or white; the next row is computed from the previous one by a fixed rule on each cell and its two neighbours. One rule, known as Rule 90 (new cell is black if exactly one of its two neighbours was black), turns a single black cell into the Sierpinski triangle. Other rules, like Rule 30, give irregular triangle-like patterns that look like the shell.</p>
<p>So is the shell a fractal? The resemblance is genuine: triangles of many sizes created by a local rule over time. But the shell's triangles are irregular and span only a few sizes, from the pigment-cell width to the shell width, and nobody has shown a power-law scaling for them. And the shell may not run a cellular automaton at all: reaction-diffusion and neural models also make such patterns. The animation runs the cellular automaton for you with rule, randomness and starting condition under your control.</p>`,
claim: `<p>Claim: the pigment pattern of <i>Conus textile</i> can be reproduced qualitatively by a one-dimensional local rule iterated in the growth direction, and Rule 90 gives the exact Sierpinski gasket with box dimension <span class="m">log 3 / log 2</span>. The real shell is a finite, noisy version over a few triangle sizes. The precise biological mechanism is unsettled.</p>`,
math: `<h3>Elementary cellular automata</h3>
<p>A state <span class="m">x<sup>t</sup> ∈ {0,1}<sup>Z</sup></span> evolves by <span class="m">x<sup>t+1</sup><sub>i</sub> = f(x<sup>t</sup><sub>i−1</sub>, x<sup>t</sup><sub>i</sub>, x<sup>t</sup><sub>i+1</sub>)</span>. Wolfram's rule number <span class="m">r</span> encodes <span class="m">f</span>: the new state is bit number <span class="m">4a + 2b + c</span> of <span class="m">r</span> (binary expansion) for neighbourhood <span class="m">(a,b,c)</span>.</p>
<h3>Rule 90 and the Sierpinski gasket</h3>
<p>Rule 90 is <span class="m">x<sup>t+1</sup><sub>i</sub> = x<sup>t</sup><sub>i−1</sub> ⊕ x<sup>t</sup><sub>i+1</sub></span> (XOR). It is linear over <span class="m">GF(2)</span>. From a single black cell, <span class="m">x<sup>t</sup><sub>i</sub> = C(t, (t+i)/2) mod 2</span> (Pascal's triangle mod 2). By Lucas' theorem, <span class="m">C(n,k)</span> is odd iff the binary digits of <span class="m">k</span> are a subset of those of <span class="m">n</span>. For <span class="m">t = 2<sup>m</sup> − 1</span> the number of black cells in the first <span class="m">2<sup>m</sup></span> rows is <span class="m">3<sup>m</sup></span>, and the pattern is the Sierpinski gasket's prelimit: <span class="m">x<sup>t+2<sup>m</sup></sup> = x<sup>t</sup>(·−2<sup>m</sup>) ⊕ x<sup>t</sup>(·+2<sup>m</sup>)</span> yields self-similarity under doubling. Hence</p>
<div class="eq">N(2<sup>−m</sup>) = 3<sup>m</sup> ⟹ D = log 3 / log 2 ≈ 1.585.</div>
<h3>Other rules</h3>
<p>Rule 30 produces a triangle with an irregular, aperiodic interior; its central column passes statistical tests of randomness. Rule 110 is Turing-universal (Cook 2004, proof announced by Wolfram 2002). Wolfram (2002) noted that the pigment patterns of cone shells resemble such rules. These are structural analogies and do not show that the snail implements a rule.</p>
<h3>A mechanism-based model</h3>
<p>Meinhardt and Klingler (1987) modelled pigmentation along the shell lip with activator-inhibitor reaction-diffusion equations (Gierer and Meinhardt 1972), and showed that varying parameters yields stripes, travelling waves and triangle patterns similar to those seen. Boettiger, Ermentrout and Oster (2009) proposed that shell patterns reflect neural activity of the mantle and that the pigment pattern reads out a sensory-motor process in time.</p>`,
sim: `<p>The animation computes the actual cellular automaton: a ring of 251 cells (not a power of two, so Rule 90 does not collapse to empty), one new row per frame appended at the bottom with the older rows scrolling upward, so you see the growing lip of a shell. <b>Rule</b> selects 90, 30 or 110. <b>Pigment errors</b> is the probability, per cell per row, that a cell is flipped at random after the rule is applied, a crude stand-in for biological noise. <b>Start</b> chooses a single black cell or a sparse random row (about 3% black), the latter giving many overlapping triangles, like the shell.</p>
<p>The inset box-counts the black cells in the most recent 128 rows (box sizes 2 to 32 cells) and prints the slope. For Rule 90 from a single cell without errors the slope is close to 1.58 while the first 128 rows are in view; once the pattern scrolls and wraps around the ring, the value drifts. This is a numerical measurement on a finite window, not a theorem.</p>`,
caveats: `<p>The match between the shell and the cellular automaton is qualitative. The real pigment pattern is two-dimensional on a curved surface, the pigment cells are not binary switches, and noise and growth rate vary along the lip. I am not aware of a published box-counting dimension for cone-shell patterns. Several shell species make triangles, and different cone shells show stripes, spots and triangles. A fractal scaling claim would require showing the triangle sizes follow a power law over a decade or more, which has not been done as far as I could verify.</p>`,
frontier: `<p>Modern work asks how pigment-pattern-forming tissue in molluscs is wired (Boettiger et al. 2009), whether the shell patterns allow one to read out the dynamics of the underlying neural or chemical system, and how to infer a rule from an observed pattern (an inverse problem for cellular automata and reaction-diffusion systems, now attempted with machine learning).</p>`,
build: `<p>Photograph a cone shell (or use museum images), unroll the pattern into a space-time diagram along the growth lip, and fit the rule: infer the local update function from the image by a search over elementary rules with noise. If the best fit has a large error, you have measured how un-automaton-like the shell is.</p>`,
uses: `<p>No established practical use. The shells are a standard case study in biological pattern formation, and the cellular-automaton and reaction-diffusion models developed for them are used in research on morphogenesis. I know of no application that depends on the dimension of the shell pattern.</p>`
},
sources: [
 { t: "H. Meinhardt, M. Klingler, A model for pattern formation on the shells of molluscs, J. Theor. Biol. 126 (1987) 63–89." },
 { t: "A. Gierer, H. Meinhardt, A theory of biological pattern formation, Kybernetik 12 (1972) 30–39." },
 { t: "A. Boettiger, B. Ermentrout, G. Oster, The neural origins of shell structure and pattern in aquatic mollusks, Proc. Natl. Acad. Sci. USA 106 (2009) 6837–6842." },
 { t: "S. Wolfram, A New Kind of Science, Wolfram Media (2002)." },
 { t: "M. Cook, Universality in elementary cellular automata, Complex Systems 15 (2004) 1–40." },
 { t: "H. Meinhardt, The Algorithmic Beauty of Sea Shells, Springer (1995)." }
],
controls: [
 { k: "rule", label: "Rule", options: ["90", "30", "110"], v: "90" },
 { k: "err", label: "Pigment errors", min: 0, max: 0.05, step: 0.005, v: 0 },
 { k: "start", label: "Start", options: ["Single cell", "Sparse random"], v: "Single cell" }
],
tour: { k: "rule" },
sim: {
 init(S) {
  const d = S.data, Wc = 251, Hc = 200; d.Wc = Wc; d.Hc = Hc; d.buf = S.U.buffer(Wc, Hc);
  d.rows = []; let row = new Uint8Array(Wc);
  if (S.p.start === 'Single cell') row[Wc >> 1] = 1; else for (let i = 0; i < Wc; i++) row[i] = S.rand() < 0.03 ? 1 : 0;
  d.cur = row; d.rows.push(row); d.rule = +S.p.rule; d.slope = NaN; d.bc = null;
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, Wc = d.Wc, Hc = d.Hc, r = d.rule;
  for (let st = 0; st < 1; st++) {
   const c = d.cur, n = new Uint8Array(Wc);
   for (let i = 0; i < Wc; i++) { const a = c[(i + Wc - 1) % Wc], b = c[i], e = c[(i + 1) % Wc]; let v = (r >> (4 * a + 2 * b + e)) & 1; if (p.err > 0 && S.rand() < p.err) v ^= 1; n[i] = v; }
   d.cur = n; d.rows.push(n); if (d.rows.length > Hc) d.rows.shift();
  }
  const buf = d.buf, D = buf.data, rows = d.rows, off = Hc - rows.length;
  for (let y = 0; y < Hc; y++) for (let x = 0; x < Wc; x++) { const v = y >= off ? rows[y - off][x] : 0, k = (y * Wc + x) * 4; if (v) { const t = y / Hc; D[k] = 235 - 60 * (1 - t); D[k + 1] = 215 - 50 * (1 - t); D[k + 2] = 170 - 40 * (1 - t); } else { D[k] = 38; D[k + 1] = 26; D[k + 2] = 18; } D[k + 3] = 255; }
  buf.put(); ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const iw = Math.min(W * 0.6, H * Wc / Hc * 0.98), ih = iw * Hc / Wc; ctx.imageSmoothingEnabled = false; ctx.drawImage(buf.canvas, 10, (H - ih) / 2, iw, ih); ctx.imageSmoothingEnabled = true;
  if (S.n % 6 === 0) {
   const xs = [], ys = []; const top = Math.max(0, rows.length - 128);
   for (let k = 1; k <= 5; k++) { const b = 1 << k, set = new Set(); for (let y = top; y < rows.length; y++) { const rw = rows[y]; for (let x = 0; x < Wc; x++) if (rw[x]) set.add(Math.floor(x / b) * 512 + Math.floor((y - top) / b)); } xs.push((6 - k) * Math.LN2); ys.push(Math.log(set.size)); }
   d.slope = U.slope(xs, ys); d.bc = { xs, ys };
  }
  U.text(ctx, 'shell lip growing downward (each line = one time step); Rule ' + p.rule, 14, 20, { color: '#fff' });
  const bc = d.bc, px0 = W * 0.72, py0 = H * 0.15, pw = W * 0.24, ph = H * 0.42;
  if (bc) { const P = U.plot(ctx, px0, py0, pw, ph, [0, 3.8], [Math.min(...bc.ys) - 0.5, Math.max(...bc.ys) + 0.3], { xl: 'log (32 / box size in cells)', yl: 'log (boxes occupied)', title: 'box count, last 128 rows' });
   bc.xs.forEach((x, i) => { ctx.fillStyle = '#8fd3ff'; ctx.beginPath(); ctx.arc(P.X(x), P.Y(bc.ys[i]), 3, 0, 7); ctx.fill(); });
   U.text(ctx, 'slope ' + d.slope.toFixed(2), px0 + 6, py0 + ph - 8, { color: '#fff' });
   U.text(ctx, 'Sierpinski (Rule 90): 1.585', px0 + 6, py0 + ph + 36, { color: 'rgba(255,255,255,.7)' }); }
  S.say('Rule ' + p.rule + ', errors ' + (p.err * 100).toFixed(1) + '% per cell per row, ' + p.start.toLowerCase() + ' start. Box dimension of the last 128 rows: ' + (isNaN(d.slope) ? '...' : d.slope.toFixed(2)) + ' (Rule 90 from one cell, no errors: log 3 / log 2 = 1.585). The real shell is an irregular, noisy version over a few triangle sizes.');
 }
}
});
