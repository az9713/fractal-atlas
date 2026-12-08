ATLAS.topic({
id: "8.5",
title: "Elliott waves: a self-similarity claim that fails",
hook: "Elliott wave theory says markets move in a fractal pattern: five waves with the trend, three against, each wave subdividing into the same pattern, with Fibonacci ratios between them. It is the most popular ‘fractal’ theory of markets and has never been shown to predict anything. This plate is a negative example, built as a test: the same rules find plenty of perfect wave patterns in pure coin tossing.",
status: "contested",
statusNote: "No peer-reviewed study has shown out-of-sample predictive power; the simulation shows that its patterns and Fibonacci ratios arise in random walks. Included to show how to test a fractal claim, not as accepted science.",
dim: null,
tags: ["finance", "pseudoscience test", "pattern detection", "look-ahead bias", "random walk"],
kin: ["8.1", "8.4", "10.1", "6.3"],
sections: {
claim: `<p>R. N. Elliott (1938) proposed that prices advance in five "waves" (1, 3, 5 with the trend; 2, 4 corrections) and retrace in three (A, B, C), that each wave is itself composed of waves of the same form at a smaller degree, and that wave lengths and retracements cluster at Fibonacci ratios such as 0.382, 0.618 and 1.618. The self-similarity claim is genuinely fractal in form. The scientific question is whether it carries information beyond what a random walk already produces, and the answer from every careful test is no.</p>`,
math: `<h3>Making the rules precise</h3>
<p>Detect turning points with a zigzag filter of threshold <span class="m">θ</span>: a peak is confirmed when the log-price falls <span class="m">θ</span> below the running maximum, and vice versa. For six consecutive pivots <span class="m">p<sub>0</sub> &lt; p<sub>1</sub> &gt; p<sub>2</sub> &lt; p<sub>3</sub> &gt; p<sub>4</sub> &lt; p<sub>5</sub></span>, the standard "inviolable" impulse rules are: (i) <span class="m">p<sub>2</sub> &gt; p<sub>0</sub></span> (wave 2 never retraces all of wave 1); (ii) wave 3 is not the shortest of waves 1, 3, 5; (iii) <span class="m">p<sub>4</sub> &gt; p<sub>1</sub></span> (wave 4 does not overlap wave 1). The "prediction" is that a corrective (downward) phase follows wave 5.</p>
<h3>What a random walk already does</h3>
<p class="thm"><b>Scale invariance of the random walk.</b> For Brownian motion the zigzag pivot sequence at threshold <span class="m">θ</span> has the same law, after rescaling time by <span class="m">θ<sup>2</sup></span> and price by <span class="m">θ</span>, at every <span class="m">θ</span>; leg lengths are i.i.d. (exceedances above <span class="m">θ</span> of an exponential, by the strong Markov property and the reflection principle). Hence any pattern frequency defined from pivots is <em>exactly</em> scale invariant for a random walk: "the same structure at every degree" is a property of noise, not evidence against it.</p>
<p>With i.i.d. leg excesses, the probability that six pivots satisfy rules (i)–(iii) is a fixed number (computed by the simulation), and the ratio of consecutive legs has a continuous density with nothing special at <span class="m">φ<sup>−1</sup> = 0.618</span>. Any apparent clustering in a human's labelling arises from the freedom to choose degree, start point and alternation rules after seeing the data.</p>
<h3>The test that matters</h3>
<p>The only scientifically meaningful claim is predictive: at the time the pattern is <em>known</em> (confirmation of the fifth pivot), is the next move biased? Under a martingale price, no strategy based on past prices has positive expected gain, so the hit rate is 1/2. Using pivot times instead of confirmation times builds the answer into the test (look-ahead bias), which produces the misleading near-100% "success" that appears in charts drawn after the fact.</p>`,
sim: `<p>A Gaussian random walk of 200,000 steps is scanned by zigzag filters at three thresholds (three "degrees"). Top: the walk with detected pivots, and every window of six pivots satisfying the three impulse rules highlighted (labelled 1–5). Bottom left: frequency of rule-compliant impulses at each degree (scale invariant, as the theorem predicts) and the hit rate of the prediction "price is lower 50 steps after confirmation" versus the hindsight hit rate measured from the pivot itself. Bottom right: histogram of retracement ratios (wave 2 / wave 1) with the Fibonacci levels marked. Note the honest surprise: the histogram's broad mode lies near 0.6. That is forced by the filter, since a retracement must exceed <span class="m">θ</span> and leg excesses are i.i.d., so the ratio <span class="m">(θ+E<sub>2</sub>)/(θ+E<sub>1</sub>)</span> has a smooth density with a mode below 1. A broad bump near 0.618 in real data is therefore what noise predicts, not evidence for Fibonacci structure.</p>`,
caveats: `<p>The simulation does not use market data; it shows that the patterns arise under the null hypothesis, which is the logically prior question. Real markets deviate from random walks (volatility clustering, heavy tails, momentum at some horizons), but those deviations are captured by models in plates 8.1 and 8.2 and are not Elliott patterns. Practitioners' rules are richer (extensions, diagonals, alternation), which increases flexibility and makes the theory harder, not easier, to test.</p>`,
frontier: `<p>The serious descendants of this question are the statistics of technical pattern detection under multiple testing (Lo, Mamaysky, Wang 2000 used kernel regression to define head-and-shoulders objectively and found only modest information), data-snooping corrections (White's reality check 2000; Hansen's SPA test; Harvey, Liu and Zhu 2016 on the factor zoo), and the genuinely multiscale market models of plates 8.1 and 8.2.</p>`,
build: `<p>Implement the zigzag and rule checker on 20 years of daily index data and on 1,000 bootstrap surrogates that preserve volatility clustering (block bootstrap of returns). Compare pattern frequencies and post-confirmation returns: you will have a reusable null-model harness for any "fractal pattern" trading claim.</p>`
},
sources: [
 { t: "R. N. Elliott, The Wave Principle (1938); reprinted in R. R. Prechter (ed.), R. N. Elliott’s Masterworks (1994).", u: "https://archive.org/search?query=elliott+wave+principle" },
 { t: "A. W. Lo, H. Mamaysky, J. Wang, Foundations of technical analysis, J. Finance 55 (2000) 1705–1765.", u: "https://doi.org/10.1111/0022-1082.00265" },
 { t: "H. White, A reality check for data snooping, Econometrica 68 (2000) 1097–1126.", u: "https://doi.org/10.1111/1468-0262.00152" },
 { t: "C. R. Harvey, Y. Liu, H. Zhu, ... and the cross-section of expected returns, Rev. Financial Studies 29 (2016) 5–68.", u: "https://doi.org/10.1093/rfs/hhv059" },
 { t: "R. Durrett, Probability: Theory and Examples, 5th ed., Cambridge (2019), ch. 8 (reflection principle, scaling of Brownian motion).", u: "https://services.math.duke.edu/~rtd/PTE/pte.html" }
],
controls: [],
sim: {
 init(S) {
  const N = 200000, R = S.rand, x = new Float64Array(N); for (let i = 1; i < N; i++) x[i] = x[i - 1] + 0.01 * S.U.gauss(R);
  const zig = th => { const piv = []; let dir = 1, ei = 0; for (let i = 1; i < N; i++) { if (dir === 1) { if (x[i] > x[ei]) ei = i; else if (x[ei] - x[i] >= th) { piv.push({ i: ei, v: x[ei], c: i, t: 'P' }); dir = -1; ei = i; } } else { if (x[i] < x[ei]) ei = i; else if (x[i] - x[ei] >= th) { piv.push({ i: ei, v: x[ei], c: i, t: 'T' }); dir = 1; ei = i; } } } return piv; };
  const degrees = [0.05, 0.1, 0.2].map(th => {
   const piv = zig(th), hits = []; let windows = 0, fwdDown = 0, fwdN = 0, hindDown = 0; const ratios = [];
   for (let k = 0; k + 5 < piv.length; k++) { const p = piv.slice(k, k + 6); if (p[0].t !== 'T') continue; windows++;
    const w1 = p[1].v - p[0].v, w3 = p[3].v - p[2].v, w5 = p[5].v - p[4].v; ratios.push((p[1].v - p[2].v) / w1);
    const ok = p[2].v > p[0].v && !(w3 < w1 && w3 < w5) && p[4].v > p[1].v;
    if (ok) { hits.push(p); const c = p[5].c; if (c + 50 < N) { fwdN++; if (x[c + 50] < x[c]) fwdDown++; if (x[Math.min(N - 1, p[5].i + 50)] < x[p[5].i]) hindDown++; } } }
   return { th, piv, hits, windows, fwdDown, fwdN, hindDown, ratios };
  });
  Object.assign(S.data, { N, x, degrees, view: 0 });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, N = d.N;
  d.view = (d.view + 25) % (N - 8000);
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const x0 = 50, w = S.W - 70, th = S.H * 0.45, ty = 18, a = d.view, b = a + 8000;
  let lo = Infinity, hi = -Infinity; for (let i = a; i < b; i++) { lo = Math.min(lo, d.x[i]); hi = Math.max(hi, d.x[i]); }
  const X = i => x0 + (i - a) / 8000 * w, Y = v => ty + th - (v - lo) / (hi - lo) * th;
  ctx.strokeStyle = '#556a8a'; ctx.beginPath(); for (let i = a; i < b; i += 4) { i === a ? ctx.moveTo(X(i), Y(d.x[i])) : ctx.lineTo(X(i), Y(d.x[i])); } ctx.stroke();
  const cols = ['#8fd3ff', '#f2d16b', '#ff7a59'];
  d.degrees.forEach((dg, di) => { for (const p of dg.hits) { if (p[0].i < a || p[5].i > b) continue; ctx.strokeStyle = cols[di]; ctx.lineWidth = 1 + di; ctx.beginPath(); p.forEach((q, j) => { j ? ctx.lineTo(X(q.i), Y(q.v)) : ctx.moveTo(X(q.i), Y(q.v)); }); ctx.stroke(); ctx.lineWidth = 1;
    if (di > 0) p.slice(1).forEach((q, j) => U.text(ctx, String(j + 1), X(q.i) - 3, Y(q.v) + (j % 2 ? 14 : -5), { size: 10 + 2 * di, color: cols[di] })); } });
  U.text(ctx, 'random walk with every rule-compliant five-wave impulse found at three degrees (θ = 0.05, 0.1, 0.2)', x0 + 4, ty + 12, { size: 11 });
  const by = ty + th + 30, bh = S.H - by - 30, half = (S.W - 120) / 2;
  let ly = by + 14; U.text(ctx, 'degree   impulses/windows   hit rate (at confirmation)   hindsight', x0, ly, { size: 11, color: '#aab' }); ly += 18;
  d.degrees.forEach((dg, di) => { U.text(ctx, `θ=${dg.th}     ${dg.hits.length}/${dg.windows} = ${(dg.hits.length / Math.max(1, dg.windows)).toFixed(3)}       ${(dg.fwdDown / Math.max(1, dg.fwdN)).toFixed(2)} (n=${dg.fwdN})          ${(dg.hindDown / Math.max(1, dg.fwdN)).toFixed(2)}`, x0, ly, { size: 12, color: cols[di] }); ly += 18; });
  U.text(ctx, 'Pattern frequency is about the same at every degree (exactly equal in the Brownian limit; differences are sampling error and step size).', x0, ly + 8, { size: 11 });
  U.text(ctx, 'Hit rate at confirmation ≈ 1/2; "hindsight" uses the pivot itself and is biased.', x0, ly + 24, { size: 11 });
  const all = d.degrees.flatMap(dg => dg.ratios).filter(r => r > 0 && r < 1.5); const bins = new Array(30).fill(0); all.forEach(r => bins[Math.min(29, Math.floor(r / 1.5 * 30))]++);
  const P = U.plot(ctx, x0 + half + 60, by, half, bh, [0, 1.5], [0, Math.max(...bins) * 1.1], { xl: 'wave 2 retracement / wave 1', yl: 'count' });
  ctx.fillStyle = 'rgba(143,211,255,.7)'; bins.forEach((c, i) => { const x1 = P.X(i * 0.05), x2 = P.X((i + 1) * 0.05); ctx.fillRect(x1, P.Y(c), x2 - x1 - 1, P.Y(0) - P.Y(c)); });
  for (const f of [0.382, 0.5, 0.618, 1.0]) { ctx.strokeStyle = '#f2d16b'; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(P.X(f), P.Y(0)); ctx.lineTo(P.X(f), by + 4); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, String(f), P.X(f) + 2, by + 14, { size: 10, color: '#f2d16b' }); }
  const tot = d.degrees.reduce((s, dg) => s + dg.fwdN, 0), dn = d.degrees.reduce((s, dg) => s + dg.fwdDown, 0);
  S.say(`Pure random walk: ${d.degrees.reduce((s, dg) => s + dg.hits.length, 0)} rule-compliant impulses found. Prediction "down after wave 5", tested at confirmation time: ${(100 * dn / Math.max(1, tot)).toFixed(1)}% correct over ${tot} cases (chance 50%). Retracement ratios form a broad smooth hump whose mode (near 0.6) is set by the zigzag geometry, not by Fibonacci: exactly the kind of shape that invites seeing 0.618.`);
 }
}
});
