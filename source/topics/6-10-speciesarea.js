ATLAS.topic({
id: "6.10",
title: "Species-area law from self-similarity",
hook: "The number of species found grows as a power of area, S proportional to A^z, with z often between 0.1 and 0.4 in field data. Harte and coworkers showed that if the occupancy pattern is self-similar under halving the area, a power law follows exactly, with z set by one parameter. The plate simulates the bisection and recovers z.",
status: "mixed",
statusNote: "Mixed. The implication from self-similarity to a power law is a theorem (given the assumption); that real communities satisfy the assumption, with a scale-independent parameter, is an empirical question, and observed species-area curves are often not clean power laws.",
dim: null,
tags: ["species-area", "biodiversity", "self-similarity", "power law", "scale invariance", "ecology"],
kin: ["6.1", "6.9", "5.5"],
sections: {
claim: `<p>Arrhenius (1921) described the species-area relation <span class="m">S = c A<sup>z</sup></span>. Harte, Kinzig and Green (Science 1999) showed that if the probability that a species present in a region of area A is also present in a given half is the same number a at every scale (self-similarity), then the species-area relation is a power law with exponent <span class="m">z = −log<sub>2</sub> a</span> in my convention below, and that related distributions of abundance follow from the same assumption.</p>
<p>The derivation is a consequence of an assumption. Whether the assumption holds, over what range, and whether the empirical species-area curve is a power law rather than a curve with an upper and lower break, is a separate question the field has argued over.</p>`,
math: `<h3>Bisection</h3>
<p>Let a be the probability that a species present in a cell of area A is present in a particular one of its two halves, and suppose a does not depend on the scale. Then the expected richness satisfies <span class="m">S(A/2) = a S(A)</span>. Iterating k times, <span class="m">S(A<sub>0</sub>2<sup>−k</sup>) = S<sub>0</sub> a<sup>k</sup> = S<sub>0</sub> (A/A<sub>0</sub>)<sup>z</sup></span> with <span class="m">2<sup>−z</sup> = a</span>, that is <span class="m">z = −log<sub>2</sub> a</span>. The bounds 1/2 ≤ a ≤ 1 hold because each present species must be in at least one half, giving z between 0 and 1.</p>
<p>A joint rule consistent with this marginal is: a species in a cell is in both halves with probability 2a − 1, and in the left or the right half alone with probability 1 − a each. The sim uses it.</p>
<p class="warn"><b>Convention.</b> Here a is the probability that a species present in an area is also present in a given half of it, so S(A/2) = a S(A) and z = −log<sub>2</sub> a. Some later papers parametrize the bisection rule differently; check the definition before comparing numbers.</p>`,
sim: `<p>S<sub>0</sub> species start in the whole area. At each of up to 11 bisections, every species in a cell is assigned to the two halves by the rule above. The sim records the mean richness over all cells at each level, fits log<sub>2</sub> S against log<sub>2</sub>(A/A<sub>0</sub>), and reports the slope z against −log<sub>2</sub> a. The map shows cell richness on the 2^k grid at level 8 (alternating x and y splits). When the mean richness falls below about 10 species per cell the finite-S<sub>0</sub> sampling noise bends the curve, which the fit window avoids by using levels with mean richness above 10.</p>`,
caveats: `<p>Status: mixed. The simulation implements the model's assumption, so recovering z confirms the algebra and the sampler, not the ecology. Empirical z values depend on the sampling design (nested, contiguous or island) and on the range of area; I do not quote field values beyond saying exponents are often between about 0.1 and 0.4, which I have not verified and treat as indicative. The independence between species is an assumption; real species are spatially clustered and correlated.</p>`,
frontier: `<p>Current work asks which of the possible scale-dependent a(A) are consistent with data, how the species-abundance distribution follows from the same bisection, and how well the approach predicts species loss under habitat reduction.</p>`,
build: `<p>Take a fully mapped plot (such as a forest census), count richness in nested quadrats of 2^k cells, estimate a at each scale as the ratio of richness at successive halvings, and test whether a is constant.</p>`
},
sources: [
 { t: "J. Harte, A. Kinzig, J. Green, Self-similarity in the distribution and abundance of species, Science 284 (1999) 334–336.", u: "https://pubmed.ncbi.nlm.nih.gov/10195901/" },
 { t: "O. Arrhenius, Species and area, J. Ecol. 9 (1921) 95–99." },
 { t: "J. Harte et al., Self-similarity and clustering in the spatial distribution of species (Smithsonian repository record).", u: "https://repository.si.edu/items/3bc5e306-1d5a-44e4-9fec-008e33e09357" },
 { t: "J. Harte, Maximum Entropy and Ecology, Oxford University Press (2011)." }
],
controls: [
 { k: "a", label: "a (percent)", min: 55, max: 95, step: 1, v: 78 },
 { k: "s0", label: "initial species", min: 500, max: 8000, step: 250, v: 4000 }
],
sim: {
 init(S) {
  const s0 = S.p.s0, L0 = new Uint32Array(s0); for (let i = 0; i < s0; i++) L0[i] = i;
  Object.assign(S.data, { levels: [[L0]], mean: [s0], k: 0, ci: 0, cur: [], tot: 0, done: false, maxk: 11, res: null });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, a = S.p.a / 100, R = S.rand, t0 = performance.now();
  while (!d.done && performance.now() - t0 < 6) {
   const prev = d.levels[d.k];
   if (d.ci < prev.length) {
    const L = prev[d.ci++], left = [], right = [];
    for (let i = 0; i < L.length; i++) { const u = R(); if (u < 2 * a - 1) { left.push(L[i]); right.push(L[i]); } else if (u < a) left.push(L[i]); else right.push(L[i]); }
    d.cur.push(Uint32Array.from(left), Uint32Array.from(right));
   } else {
    d.k++; d.levels.push(d.cur); let s = 0; for (const c of d.cur) s += c.length; d.mean.push(s / d.cur.length); d.cur = []; d.ci = 0;
    if (d.k >= d.maxk || d.mean[d.k] < 1) d.done = true;
   }
  }
  if (d.done && !d.res) { const xs = [], ys = []; for (let k = 0; k < d.mean.length; k++) if (d.mean[k] >= 10) { xs.push(-k); ys.push(Math.log2(d.mean[k])); } d.res = { z: U.slope(xs, ys), n: xs.length, xs: d.mean.map((m, k) => -k), ys: d.mean.map(m => Math.log2(Math.max(m, 0.5))) }; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const m = d.mean, K = m.length, zt = -Math.log2(a);
  const pw = Math.min(S.W * 0.48, 460);
  const P = U.plot(ctx, 60, 24, pw, S.H - 90, [-11.5, 0.5], [0, Math.log2(S.p.s0) + 1], { xl: 'log₂ (A/A₀)', yl: 'log₂ mean richness', title: 'species-area from bisection' });
  ctx.strokeStyle = '#9be37a'; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(Math.log2(S.p.s0))); ctx.lineTo(P.X(-11), P.Y(Math.log2(S.p.s0) - 11 * zt)); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#7ad0ff'; for (let k = 0; k < K; k++) { ctx.beginPath(); ctx.arc(P.X(-k), P.Y(Math.log2(Math.max(m[k], 0.5))), 3.5, 0, 6.2832); ctx.fill(); }
  // map at level 8
  const lv = Math.min(8, d.levels.length - 1), cells = d.levels[lv], gx = 1 << Math.ceil(lv / 2), gy = 1 << Math.floor(lv / 2), mx0 = 60 + pw + 40, cs = Math.min(16, (S.W - mx0 - 20) / gx);
  if (d.levels.length > 1 && cs > 3) { let mx = 1; for (const c of cells) mx = Math.max(mx, c.length);
   cells.forEach((c, idx) => { let x = 0, y = 0; for (let j = 0; j < lv; j++) { const bit = (idx >> (lv - 1 - j)) & 1; if (j % 2 === 0) x = x * 2 + bit; else y = y * 2 + bit; } const t = c.length / mx; ctx.fillStyle = `rgb(${30 + 200 * t | 0},${40 + 150 * t | 0},${70 + 60 * (1 - t) | 0})`; ctx.fillRect(mx0 + x * cs, 40 + y * cs, cs - 1, cs - 1); });
   U.text(ctx, `richness map, level ${lv}`, mx0, 30, { size: 12, color: '#99a' }); }
  const ty = 60 + (cs > 3 ? 40 + gy * cs : 0);
  const T = (t, y, c) => U.text(ctx, t, mx0, y, { size: 12, color: c || '#fff' });
  T(`a = ${a.toFixed(2)}: theory z = -log2 a = ${zt.toFixed(3)}`, ty);
  if (d.res) T(`fitted z = ${d.res.z.toFixed(3)} (${d.res.n} levels with richness >= 10)`, ty + 20, '#ffb070');
  S.say(d.res ? `Bisection with a = ${a.toFixed(2)}: fitted z = ${d.res.z.toFixed(3)} against theory -log2 a = ${zt.toFixed(3)} (${d.res.n} levels with mean richness >= 10; S0 = ${S.p.s0}).` : `Bisecting: level ${d.k} of ${d.maxk}.`);
  if (d.res) return false;
 }
}
});
