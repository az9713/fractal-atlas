ATLAS.topic({
id: "9.10",
title: "Self-similarity of language as seen by a predictor",
hook: "Turn a text into a time series of surprisals, the bits a language model spends on each token, and the series is long-range dependent and statistically self-similar: Hurst exponent about 0.7, with structure from words to whole documents. A 2024 study measured this with large language models and argued that this fractal structure is part of why next-token prediction learns so much.",
status: "empirical",
statusNote: "The Hurst and self-similarity measurements are empirical (with careful estimators and many corpora); the claim that fractality explains the success of next-token prediction is an interpretation, not a theorem.",
dim: { value: 1.3, lo: 1, hi: 2, approx: true, text: "graph dimension 2 − H ≈ 1.3 for the integrated surprisal process if H ≈ 0.7 (heuristic relation valid for self-affine Gaussian-like processes)" },
tags: ["language models", "information theory", "long-range dependence", "Hurst exponent", "DFA", "self-similarity"],
kin: ["8.4", "9.3", "9.8", "8.10"],
sections: {
claim: `<p>Alabdulmohsin, Tran and Dehghani (NeurIPS 2024) took large corpora (web text, books, code, math, scientific papers), computed the per-token log-loss of a pretrained LLM, normalized it into increments, and studied the integrated process. They report self-similarity (a scaling law for the distribution of increments over windows of size <span class="m">τ</span>) with exponent near 0.59 and long-range dependence with Hurst exponent near 0.70, fairly stable across domains and model sizes, and that combining these fractal parameters with perplexity predicts downstream performance better than perplexity alone.</p>`,
math: `<h3>Hurst exponent and the estimators</h3>
<p>Let <span class="m">x<sub>t</sub></span> be a stationary series with partial sums <span class="m">Y(n) = Σ<sub>t≤n</sub>(x<sub>t</sub> − x̅)</span>. Long-range dependence with Hurst exponent <span class="m">H ∈ (1/2, 1)</span> means <span class="m">Var Y(n) ∼ c n<sup>2H</sup></span>, equivalently autocovariance <span class="m">γ(k) ∼ c' k<sup>2H−2</sup></span>, non-summable. <span class="m">H = 1/2</span> for short memory (any finite-order Markov source whose correlations decay exponentially).</p>
<p><b>Detrended fluctuation analysis</b> (Peng et al. 1994): cut the profile <span class="m">Y</span> into windows of length <span class="m">n</span>, subtract a least-squares line in each, and let <span class="m">F(n)</span> be the RMS residual. For fractional Gaussian noise <span class="m">F(n) ∝ n<sup>H</sup></span>, and DFA is insensitive to slow linear trends. Shuffling the series destroys order and must return <span class="m">H = 1/2</span>, which is the control.</p>
<h3>Why a hierarchy produces H &gt; 1/2</h3>
<p class="thm"><b>Proposition (aggregation of scales).</b> Let <span class="m">x<sub>t</sub> = ε<sub>t</sub> + Σ<sub>ℓ</sub> a<sub>ℓ</sub> s<sub>ℓ</sub>(t)</span> where <span class="m">s<sub>ℓ</sub></span> is an independent random ±1 level held constant on blocks of length <span class="m">b<sub>ℓ</sub> = 2<sup>ℓ</sup></span>. For <span class="m">1 ≪ n</span>, <span class="m">Var Y(n) ≈ nσ<sub>ε</sub><sup>2</sup> + Σ<sub>b<sub>ℓ</sub> ≥ n</sub> a<sub>ℓ</sub><sup>2</sup>n<sup>2</sup> + Σ<sub>b<sub>ℓ</sub>&lt; n</sub> a<sub>ℓ</sub><sup>2</sup> b<sub>ℓ</sub> n</span>. With <span class="m">a<sub>ℓ</sub><sup>2</sup> ∝ b<sub>ℓ</sub><sup>2H−2</sup></span> the middle sum is <span class="m">∼ n<sup>2H</sup></span> and dominates the others for <span class="m">H &gt; 1/2</span> over the range of scales present, so <span class="m">F(n) ∝ n<sup>H</sup></span> between the smallest and largest block sizes and crosses over to <span class="m">n<sup>1/2</sup></span> beyond the deepest level.</p>
<p>This is the mechanism the simulation demonstrates: nested topical structure (word, phrase, paragraph, section, document) modulates how predictable text is, and a predictor's surprisal inherits those modulations at every scale.</p>`,
sim: `<p>Running an LLM is impossible in a self-contained browser page, so the plate uses a synthetic "language" with the same logical structure. A vocabulary of 512 words has Zipf distributions of two temperatures. A hierarchy of hidden binary "registers" (focused vs diffuse) lives on dyadic blocks of 8 to <span class="m">2<sup>D</sup></span> tokens; each token picks a level of the hierarchy (deeper levels with smaller weight, set for a target <span class="m">H = 0.7</span>) and is drawn from the Zipf law selected by that level's register. A unigram predictor trained on the whole corpus then assigns surprisal <span class="m">−log<sub>2</sub> p(w)</span> to each of <span class="m">2<sup>17</sup></span> tokens. Top: the surprisal series smoothed at three scales. Bottom: DFA of the series and of a shuffled copy, with fitted slopes over the scaling range. Change the depth <span class="m">D</span> to watch the crossover to <span class="m">H = 1/2</span> move.</p>`,
caveats: `<p>The simulation demonstrates the mechanism and the estimator, not the empirical finding about real text, which requires LLM log-losses on real corpora. Hurst estimates are notoriously biased by nonstationarity, finite size and choice of fitting range; the paper used several estimators and reports spreads. Earlier work found long-range correlations in language by other routes (Ebeling and Pöschel 1994 on character correlations; Altmann, Pierrehumbert, Motter 2009 on word burstiness; Lin and Tegmark 2017 on mutual information decaying as a power law, impossible for Markov chains and natural for hierarchical grammars). Whether fractal structure <em>explains</em> the success of next-token prediction remains an interpretation.</p>`,
frontier: `<p>Open questions: does LRD in surprisal persist for models with very long contexts (where the predictor itself absorbs more of the hierarchy and the residual becomes whiter)? Can the fractal parameters serve as a training signal or a data-quality filter? Is there a link between the Hurst exponent of a corpus and data-scaling exponents (plate 9.3)? Multifractal analysis of surprisal, and comparison across languages and across code vs prose, are natural next steps.</p>`,
build: `<p>With a small open-weights model on your laptop, compute per-token log-loss on a few long books, run DFA and the rescaled-range estimator, and compare with shuffled-sentence and shuffled-paragraph controls: the scale at which each control collapses to <span class="m">H = 1/2</span> measures how far up the hierarchy structure the model still finds surprising. Then repeat after fine-tuning the model on half of each book.</p>`
},
sources: [
 { t: "I. Alabdulmohsin, V. Q. Tran, M. Dehghani, Fractal patterns may illuminate the success of next-token prediction, NeurIPS (2024).", u: "https://arxiv.org/abs/2402.01825" },
 { t: "C.-K. Peng et al., Mosaic organization of DNA nucleotides, Phys. Rev. E 49 (1994) 1685 (introduces DFA).", u: "https://doi.org/10.1103/PhysRevE.49.1685" },
 { t: "H. W. Lin, M. Tegmark, Critical behavior in physics and probabilistic formal languages, Entropy 19 (2017) 299.", u: "https://doi.org/10.3390/e19070299" },
 { t: "E. G. Altmann, J. B. Pierrehumbert, A. E. Motter, Beyond word frequency: bursts, lulls, and scaling in the temporal distributions of words, PLoS ONE 4 (2009) e7678.", u: "https://doi.org/10.1371/journal.pone.0007678" },
 { t: "W. Ebeling, T. Pöschel, Entropy and long-range correlations in literary English, Europhys. Lett. 26 (1994) 241.", u: "https://doi.org/10.1209/0295-5075/26/4/001" }
],
controls: [
 { k: "D", label: "hierarchy depth D (largest block 2^D)", type: "select", options: [["3", "8 tokens only (short memory)"], ["8", "2^8 tokens"], ["12", "2^12 tokens"], ["17", "2^17 tokens"]], v: "17" }
],
sim: {
 init(S) {
  const N = 1 << 17, V = 512, Dd = +S.p.D, R = S.rand, H = 0.7;
  const cdf = s => { const w = []; let z = 0; for (let i = 1; i <= V; i++) { z += i ** -s; w.push(z); } return w.map(x => x / z); };
  const C = [cdf(0.8), cdf(1.6)];
  const levels = []; for (let l = 3; l <= Dd; l++) levels.push(l);
  const wts = levels.map(l => (2 ** l) ** (H - 1)); const wsum = wts.reduce((a, b) => a + b, 0) || 1;
  const pIid = 0.0; // fraction of tokens from a neutral, structure-free source
  const regs = levels.map(l => new Uint8Array((N >> l) + 1).map(() => R() < .5 ? 1 : 0));
  const words = new Uint16Array(N);
  const pick = c => { const u = R(); let lo = 0, hi = V - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (c[m] < u) lo = m + 1; else hi = m; } return lo; };
  for (let t = 0; t < N; t++) {
   if (!levels.length || R() < pIid) { words[t] = pick(R() < .5 ? C[0] : C[1]); continue; }
   let u = R() * wsum, j = 0; while (j < levels.length - 1 && u > wts[j]) { u -= wts[j]; j++; }
   words[t] = pick(C[regs[j][t >> levels[j]]]);
  }
  const cnt = new Float64Array(V); for (let t = 0; t < N; t++) cnt[words[t]]++;
  const x = new Float32Array(N); for (let t = 0; t < N; t++) x[t] = -Math.log2(cnt[words[t]] / N);
  const sh = Float32Array.from(x); for (let i = N - 1; i > 0; i--) { const j = (R() * (i + 1)) | 0; const tmp = sh[i]; sh[i] = sh[j]; sh[j] = tmp; }
  const scales = []; for (let n = 16; n <= N / 8; n = Math.round(n * 1.6)) scales.push(n);
  Object.assign(S.data, { N, x, sh, shown: 0, scales, F: [], Fs: [], si: 0 });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, N = d.N;
  if (d.shown < N) d.shown = Math.min(N, d.shown + 4096);
  else if (d.si < d.scales.length) { const n = d.scales[d.si++]; d.F.push([n, dfa(d.x, n)]); d.Fs.push([n, dfa(d.sh, n)]); }
  function dfa(x, n) { let m = 0; for (let i = 0; i < N; i++) m += x[i]; m /= N; let Y = 0, tot = 0, cntw = 0; const seg = Math.floor(N / n); const sx = (n - 1) * n / 2, sxx = (n - 1) * n * (2 * n - 1) / 6;
   let k = 0; const ys = new Float64Array(n);
   for (let s = 0; s < seg; s++) { let sy = 0, sxy = 0; for (let i = 0; i < n; i++) { Y += x[k++] - m; ys[i] = Y; sy += Y; sxy += i * Y; } const b = (n * sxy - sx * sy) / (n * sxx - sx * sx), a = (sy - b * sx) / n; let r = 0; for (let i = 0; i < n; i++) { const e = ys[i] - a - b * i; r += e * e; } tot += r; cntw += n; }
   return Math.sqrt(tot / cntw); }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  // top: smoothed series
  const tx = 60, tw = S.W - 80, th = S.H * 0.36, ty = 20; ctx.strokeStyle = '#333'; ctx.strokeRect(tx, ty, tw, th);
  const wins = [[64, '#556a8a'], [1024, '#8fd3ff'], [8192, '#f2d16b']];
  for (const [w, col] of wins) { ctx.strokeStyle = col; ctx.lineWidth = w > 1000 ? 2 : 1; ctx.beginPath(); let st = false;
   for (let px = 0; px < tw; px++) { const t = Math.floor(px / tw * N); if (t + w > d.shown) break; let s = 0; const step = Math.max(1, w >> 6); let c = 0; for (let i = t; i < t + w; i += step) { s += d.x[i]; c++; } const v = s / c; const Y = ty + th / 2 - (v - 6.2) * th * 0.45; st ? ctx.lineTo(tx + px, Y) : ctx.moveTo(tx + px, Y); st = true; } ctx.stroke(); }
  ctx.lineWidth = 1; U.text(ctx, 'surprisal (bits), moving averages over 64 / 1024 / 8192 tokens', tx + 6, ty + 14, { size: 11 });
  // bottom: DFA
  const by = ty + th + 30, bh = S.H - by - 40;
  const P = U.plot(ctx, tx, by, S.W * 0.6, bh, [1.1, 4.3], [-0.4, 2.9], { xl: 'log₁₀ window n', yl: 'log₁₀ F(n)' });
  const fit = arr => { if (arr.length < 3) return NaN; const xs = arr.map(a => Math.log10(a[0])), ys = arr.map(a => Math.log10(a[1])); return U.slope(xs, ys); };
  const draw = (arr, col) => { ctx.fillStyle = col; arr.forEach(([n, f]) => ctx.fillRect(P.X(Math.log10(n)) - 3, P.Y(Math.log10(f)) - 3, 6, 6)); };
  draw(d.F, '#f2d16b'); draw(d.Fs, '#8fd3ff');
  const D = +S.p.D, inRange = d.F.filter(([n]) => n >= 256 && n <= 2 ** D / 4), Hm = fit(inRange.length >= 3 ? inRange : d.F), Hs = fit(d.Fs);
  if (d.F.length) { ctx.setLineDash([4, 4]); ctx.strokeStyle = '#777'; const [n0, f0] = d.Fs[0]; ctx.beginPath(); ctx.moveTo(P.X(Math.log10(n0)), P.Y(Math.log10(f0))); ctx.lineTo(P.X(4.3), P.Y(Math.log10(f0) + 0.5 * (4.3 - Math.log10(n0)))); ctx.stroke(); ctx.setLineDash([]); }
  const lx = S.W * 0.6 + 90; let ly = by + 20;
  U.text(ctx, 'surprisal series', lx, ly, { size: 12, color: '#f2d16b' }); U.text(ctx, isNaN(Hm) ? '' : `DFA slope H ≈ ${Hm.toFixed(2)}`, lx, ly + 16, { size: 12 }); ly += 44;
  U.text(ctx, 'shuffled control', lx, ly, { size: 12, color: '#8fd3ff' }); U.text(ctx, isNaN(Hs) ? '' : `DFA slope H ≈ ${Hs.toFixed(2)}`, lx, ly + 16, { size: 12 }); ly += 44;
  U.text(ctx, 'dashed: H = 1/2', lx, ly, { size: 11, color: '#999' }); ly += 30;
  U.text(ctx, 'LLM measurement (paper):', lx, ly, { size: 11, color: '#aab' }); U.text(ctx, 'H ≈ 0.70 on real corpora', lx, ly + 15, { size: 11, color: '#aab' });
  S.say(d.shown < N ? `Generating ${d.shown.toLocaleString()} / ${N.toLocaleString()} tokens of hierarchical synthetic text…` : `DFA over ${d.F.length}/${d.scales.length} window sizes. Hierarchy depth 2^${D}: fitted H = ${isNaN(Hm) ? '…' : Hm.toFixed(3)} (fit over n \u2265 256; designed 0.7, pulled down by per-token noise and the few top-level blocks, a finite-size bias real data share); shuffled control H = ${isNaN(Hs) ? '…' : Hs.toFixed(3)} (theory 0.5).`);
  if (d.si >= d.scales.length && d.shown >= N) return false;
 }
}
});
