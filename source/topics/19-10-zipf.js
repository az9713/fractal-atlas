ATLAS.topic({
id: "19.10",
title: "Zipf's law of word frequencies",
hook: "In almost any text, the most common word is about twice as frequent as the second, three times the third, and so on. Random typing by a monkey, with no language at all, produces the same law.",
verdict: { answer: "no", text: "Zipf's law is a power law in a rank-frequency table. A table is not a geometric object and has no fractal dimension. The law is also produced by a monkey pressing keys at random, including a space key, so it does not by itself say anything about language structure (Miller 1957; Li 1992; Piantadosi 2014)." },
status: "empirical",
statusNote: "The rank-frequency exponent near 1 in natural-language texts is long established; that random typing gives the same form is shown by Li (1992) and discussed by Piantadosi (2014), who also notes that random typing fails other tests that real language passes.",
dim: null,
tags: ["Zipf", "word frequency", "random typing", "power law", "language"],
kin: ["19.5", "19.6", "19.7", "19.8"],
sections: {
plain: `<p>Count every word in a long text and list them from most to least frequent. The count falls off roughly as one over the rank: the tenth word appears about a tenth as often as the first. This is Zipf's law and it appears in books in many languages.</p>
<p>It is tempting to read this as a deep, scale-free property of language. But a monkey that hits random keys, among them a space bar, produces strings separated by spaces, and the frequency of those "words" follows the same shape. The reason is plain counting: short words are few and each is frequent, long words are many and each rare, and the numbers balance so that frequency falls close to one over rank.</p>
<p>So a power law in this table does not show a fractal, and not even that a language is present. The animation runs the monkey and measures the exponent live, with the keyboard size and the chance of a space as controls.</p>`,
claim: `<p>Miller (1957) and Li (IEEE Trans. Inf. Theory 38, 1842–1845, 1992, "Random texts exhibit Zipf's-law-like word frequency distribution") showed that random texts with a space character have rank-frequency distributions of Zipf form. Piantadosi (Psychon. Bull. Rev. 21, 1112–1130, 2014) reviews the evidence: the exponent in real texts is near 1; random typing is a null model that fails other tests, and other simple mechanisms also give near-Zipf shapes.</p>`,
math: `<h3>Random typing</h3>
<p>Let each keystroke be a space with probability <span class="m">q</span> and otherwise one of <span class="m">M</span> letters with equal probability <span class="m">(1−q)/M</span>. A given word of length <span class="m">L</span> has probability <span class="m">q((1−q)/M)<sup>L</sup></span> (up to the leading and trailing space), and there are <span class="m">M<sup>L</sup></span> such words, so the rank of a word of length <span class="m">L</span> is about <span class="m">r ≈ M<sup>L</sup></span>. Eliminating <span class="m">L = ln r / ln M</span> gives</p>
<p><span class="m">f(r) ∼ r<sup>−α</sup>,  α = 1 − ln(1−q)/ln M.</span></p>
<p>For <span class="m">M = 26</span> and <span class="m">q = 1/27</span> this is <span class="m">α ≈ 1.012</span>. The curve is a staircase, since all words of the same length are equally frequent in this model; the fit goes through the centres of the steps.</p>
<h3>Not a dimension</h3>
<p>The exponent describes a table of counts. The word lengths scale as the logarithm of rank, which is why the exponent comes out near 1, but this scaling is not a geometric self-similarity.</p>`,
sim: `<p>A monkey types about 4000 keys per frame. Words are the strings between spaces. The animation counts them, ranks them, and plots log frequency against log rank, with the staircase of equal-length words visible. Controls: <b>Letters M</b> (the keyboard size, 2 to 26) and <b>Space probability q</b>. The fitted slope is taken through the centre of each plateau of equal-length words (total count of words of that length divided by the number of possible such words, for lengths with at least 300 occurrences), and printed against the theory value above. Approximation: finite counting, and words of small M saturate their set of possible words when the key set is small.</p>`,
caveats: `<p>Natural-language exponents are close to 1 but vary with text and fitting method; I quote no specific value for a particular book because I did not verify one. Random typing reproduces the shape of the rank-frequency curve only; it does not reproduce other properties of real text (Piantadosi 2014). Fitting straight lines to a rank-frequency plot is known to be biased.</p>`,
frontier: `<p>Explanations of Zipf's law in language remain debated; see Piantadosi (2014) for a review of proposed mechanisms. I did not verify later literature.</p>`,
build: `<p>Take any plain-text book, split into words, count and rank. Plot log frequency against log rank and fit a line. Then shuffle the letters of the book, keeping spaces, and repeat: how much of the law survives?</p>`,
uses: `<p>No established practical use of a fractal reading of Zipf's law. Word-frequency tables are used in text processing, for example to design compression and search indexes, but I did not verify a specific application, so none is claimed.</p>`
},
sources: [
 { t: "W. Li, Random texts exhibit Zipf's-law-like word frequency distribution, IEEE Trans. Inf. Theory 38 (1992) 1842–1845.", u: "https://doi.org/10.1109/18.165464" },
 { t: "S. T. Piantadosi, Zipf's word frequency law in natural language: A critical review and future directions, Psychon. Bull. Rev. 21 (2014) 1112–1130.", u: "https://doi.org/10.3758/s13423-014-0585-6" }
],
controls: [
 { k: "M", label: "Letters M", min: 2, max: 26, step: 2, v: 26 },
 { k: "q", label: "Space probability q", min: 0.05, max: 0.5, step: 0.05, v: 0.2 }
],
sim: {
 init(S) {
  const d = S.data; d.map = new Map(); d.cur = ''; d.nw = 0; d.fr = 0; d.rank = []; d.slope = NaN; d.line = ''; d.text = '';
  d.th = 1 - Math.log(1 - S.p.q) / Math.log(S.p.M);
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, M = S.p.M, q = S.p.q;
  for (let i = 0; i < 4000; i++) {
   if (S.rand() < q) { if (d.cur.length) { d.map.set(d.cur, (d.map.get(d.cur) || 0) + 1); d.nw++; d.cur = ''; } d.text += ' '; }
   else { const c = String.fromCharCode(97 + Math.floor(S.rand() * M)); d.cur += c; if (d.cur.length > 12) d.cur = d.cur.slice(0, 12); d.text += c; }
  }
  d.text = d.text.slice(-160);
  d.fr++;
  if (d.fr % 8 === 1) {
   const a = Array.from(d.map.values()).sort((x, y) => y - x); d.rank = a.slice(0, 4000);
   const tl = []; for (const [w, c] of d.map) tl[w.length] = (tl[w.length] || 0) + c;
   const xs = [], ys = []; let cum = 0; for (let L = 1; L < tl.length && L <= 11; L++) { const n = Math.pow(M, L); if (tl[L] >= 300 && n <= 3e6) { xs.push(Math.log10(cum + n / 2)); ys.push(Math.log10(tl[L] / n / d.nw)); } cum += n; }
   d.slope = xs.length >= 3 ? U.slope(xs, ys) : NaN;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  U.text(ctx, 'the monkey types (space = word break):', 16, 24, { size: 12 });
  U.text(ctx, d.text.slice(-70), 16, 46, { size: 14, color: '#f2994a' });
  U.text(ctx, d.text.slice(-140, -70), 16, 66, { size: 14, color: '#f2994a' });
  const px = 16, py = 90, pw = W * 0.6, ph = H - 120;
  const maxr = Math.log10(Math.max(100, d.rank.length)), minf = Math.log10(1 / Math.max(d.nw, 1000));
  const P = U.plot(ctx, px, py, pw, ph, [0, maxr + 0.1], [minf, 0], { xl: 'log10 rank', yl: 'log10 frequency', title: 'rank-frequency of random words (' + d.nw + ' words)' });
  ctx.fillStyle = '#f2994a';
  for (let i = 0; i < d.rank.length; i++) { const r = i + 1, fy = Math.log10(d.rank[i] / d.nw); if (i > 60 && (i % Math.ceil(r / 60)) !== 0) continue; ctx.beginPath(); ctx.arc(P.X(Math.log10(r)), P.Y(Math.max(minf, fy)), 2, 0, 7); ctx.fill(); }
  if (d.rank.length > 5) { const y0 = Math.log10(d.rank[0] / d.nw); ctx.strokeStyle = '#8fd3ff'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(y0)); ctx.lineTo(P.X(maxr), P.Y(y0 - d.th * maxr)); ctx.stroke(); ctx.setLineDash([]); }
  const tx = W * 0.66, ty = 130;
  U.text(ctx, 'fitted slope  ' + (isNaN(d.slope) ? '...' : d.slope.toFixed(2)), tx, ty, { color: '#fff' });
  U.text(ctx, 'theory  1 − ln(1−q)/ln M = ' + d.th.toFixed(2), tx, ty + 22, { size: 12, color: '#8fd3ff' });
  U.text(ctx, 'real texts: exponent near 1 (Piantadosi 2014)', tx, ty + 44, { size: 12 });
  U.text(ctx, 'distinct words seen: ' + d.map.size, tx, ty + 66, { size: 12 });
  U.text(ctx, 'a table of counts, not a shape: no dimension', tx, ty + 96, { size: 12, color: '#ff8fa3' });
  S.say('Monkey typing, M = ' + M + ' letters, space probability ' + q.toFixed(2) + ': measured rank-frequency slope ' + (isNaN(d.slope) ? '...' : d.slope.toFixed(2)) + ' against the theory value ' + d.th.toFixed(2) + ' (Li 1992). Real texts have an exponent near 1. This is a power law in a table, and says nothing about a fractal shape.');
 }
}
});
