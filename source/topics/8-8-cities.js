ATLAS.topic({
id: "8.8",
title: "Fractal cities and Zipf's law",
hook: "Seen from above, a city's built-up area is a ragged, fingered cluster whose mass–radius scaling gives a dimension near 1.7–1.9 rather than 2. Across a country, city sizes follow Zipf's law: the k-th largest city has population roughly proportional to 1/k. One is spatial self-similarity, the other statistical self-similarity, and both have simple stochastic mechanisms whose assumptions are the real subject.",
status: "contested",
statusNote: "Gabaix's derivation (Gibrat growth plus a reflecting barrier gives exponent 1) is a theorem; how exactly real city-size distributions follow Zipf, and how meaningful urban fractal dimensions are, are contested empirical questions.",
dim: { value: 1.8, lo: 1, hi: 2, approx: true, text: "reported urban footprint dimensions mostly 1.6–1.9 (Batty–Longley 1994; Shen 2002); model value measured in the simulation" },
tags: ["urban science", "Zipf's law", "Gibrat", "correlated percolation", "power laws"],
kin: ["8.7", "3.3", "3.2", "6.10"],
sections: {
claim: `<p>Batty and Longley (<i>Fractal Cities</i>, 1994) and others measured built-up areas from maps and imagery and found mass–radius and box-counting dimensions mostly between 1.6 and 1.9 over one to two decades of scale. Makse, Havlin and Stanley (1995) reproduced urban morphology with <em>correlated percolation</em> in a density gradient. Separately, Zipf (1949) observed the rank–size rule <span class="m">S<sub>(k)</sub> ∝ k<sup>−1</sup></span>, equivalently <span class="m">P(S &gt; s) ∝ s<sup>−ζ</sup></span> with <span class="m">ζ ≈ 1</span> for the upper tail. Gabaix (1999) showed that random proportional growth with the same distribution for every city (Gibrat's law), plus any mechanism preventing collapse to zero, forces <span class="m">ζ = 1</span> exactly.</p>`,
math: `<h3>Zipf from Gibrat (Gabaix 1999)</h3>
<p>Let <span class="m">S<sub>i,t</sub></span> be sizes normalized by the total, so that <span class="m">Σ<sub>i</sub> S<sub>i,t</sub></span> is constant. Gibrat: <span class="m">S<sub>i,t+1</sub> = γ<sub>i,t+1</sub>S<sub>i,t</sub></span> with i.i.d. growth factors, and since normalized sizes cannot drift, <span class="m">E γ = 1</span>. Add a reflecting barrier at a small <span class="m">s<sub>min</sub></span>. A stationary density with Pareto tail <span class="m">P(S &gt; s) ∼ c s<sup>−ζ</sup></span> must satisfy</p>
<div class="eq">c s<sup>−ζ</sup> = P(γS &gt; s) = E[ c (s/γ)<sup>−ζ</sup> ] ⇒ E[γ<sup>ζ</sup>] = 1.</div>
<p class="thm"><b>Proposition.</b> <span class="m">ζ ↦ Eγ<sup>ζ</sup></span> is convex with value 1 at <span class="m">ζ = 0</span>; if <span class="m">E γ = 1</span> and <span class="m">γ</span> is non-degenerate, the unique positive root is <span class="m">ζ = 1</span>. (This is the Kesten–Champernowne mechanism; with a small additive or barrier term the tail is exactly Pareto in the limit.)</p>
<p>The barrier matters quantitatively: Zipf's exponent 1 is the limit of a barrier that is small relative to the mean size; a barrier at a sizeable fraction of the mean yields a steeper tail. Deviations then measure violations of the assumptions: size-dependent growth variance, entry of new cities, or a sample that includes small places (Eeckhout 2004 found the full distribution of US places to be closer to log-normal, with Zipf only in the upper tail; Soo 2005 found country exponents significantly different from 1 in many countries).</p>
<h3>Correlated percolation in a gradient</h3>
<p>Let <span class="m">u(x)</span> be a Gaussian field with long-range correlations <span class="m">⟨u(x)u(y)⟩ ∼ |x−y|<sup>−α</sup></span> (power spectrum <span class="m">∝ k<sup>α−2</sup></span> in 2D). Occupy site <span class="m">x</span> if <span class="m">u(x)</span> exceeds a threshold chosen so that the occupation probability decays with distance from the centre, <span class="m">p(r) = p<sub>0</sub>e<sup>−r/r<sub>0</sub></sup></span>. Near the centre the cluster is compact; the frontier where <span class="m">p(r)</span> crosses the percolation threshold is a fractal (its hull has dimension 7/4 for uncorrelated percolation in a gradient; Sapoval, Rosso, Gouyet 1985), and the whole built-up set has an effective dimension below 2 over the range of radii where density decays.</p>`,
sim: `<p>Left: a 256×256 correlated Gaussian field is synthesized by FFT filtering of white noise (correlation exponent α from the control; α = 2 is uncorrelated), thresholded with an exponential density gradient; the cluster connected to the centre is the "city" (bright) and other occupied clusters are satellite towns (dim). The caption reports the box-counting dimension of the city cluster and its cumulative mass–radius exponent. Right: 3,000 cities grow by Gibrat's law with log-normal factors normalized to <span class="m">Eγ = 1</span> and a reflecting floor, starting from equal sizes; the rank–size plot is redrawn every frame and its upper-tail slope converges to −1.</p>`,
caveats: `<p>Urban dimensions depend on the data threshold that defines "built-up", the extraction of the cluster and the fitted range, rarely more than 1.5 decades; they summarize morphology rather than reveal an underlying law. The correlated percolation model reproduces shapes, not urban economics. The Gabaix argument explains <span class="m">ζ = 1</span> given Gibrat; whether Gibrat holds (it fails for small towns and in fast-urbanizing countries) is the empirical crux.</p>`,
frontier: `<p>Urban scaling theory (Bettencourt, Lobo, Helbing, Kühnert, West 2007; Bettencourt 2013) relates infrastructure and socioeconomic outputs to population with exponents near 5/6 and 7/6, derived from a fractal-like network argument; it is itself debated (sensitivity to city definitions, Arcaute et al. 2015). Satellite-derived global settlement layers now allow dimension and rank–size analyses for every city on Earth, and economic geography seeks models that generate both the spatial fractal and the Zipf tail from the same microfoundations.</p>`,
build: `<p>Download a global settlement raster for a region you know, extract urban clusters by threshold, compute their sizes and box dimensions, and test Zipf with the maximum-likelihood estimator and a log-normal alternative (Clauset–Shalizi–Newman 2009 methods). Then vary the threshold and record how both conclusions move.</p>`
},
sources: [
 { t: "M. Batty, P. A. Longley, Fractal Cities: A Geometry of Form and Function, Academic Press (1994).", u: "https://discovery.ucl.ac.uk/id/eprint/1370661/" },
 { t: "H. A. Makse, S. Havlin, H. E. Stanley, Modelling urban growth patterns, Nature 377 (1995) 608–612.", u: "https://doi.org/10.1038/377608a0" },
 { t: "X. Gabaix, Zipf’s law for cities: an explanation, Quarterly J. Economics 114 (1999) 739–767.", u: "https://doi.org/10.1162/003355399556133" },
 { t: "J. Eeckhout, Gibrat’s law for (all) cities, American Economic Review 94 (2004) 1429–1451.", u: "https://doi.org/10.1257/0002828043052303" },
 { t: "K. T. Soo, Zipf’s law for cities: a cross-country investigation, Regional Science and Urban Economics 35 (2005) 239–263.", u: "https://doi.org/10.1016/j.regsciurbeco.2004.04.004" },
 { t: "L. M. A. Bettencourt, J. Lobo, D. Helbing, C. Kühnert, G. B. West, Growth, innovation, scaling, and the pace of life in cities, PNAS 104 (2007) 7301–7306.", u: "https://doi.org/10.1073/pnas.0610172104" }
],
controls: [
 { k: "alpha", label: "correlation exponent α (2 = uncorrelated)", min: 0.4, max: 2, step: 0.2, v: 0.8 }
],
sim: {
 init(S) {
  const L = 256, R = S.rand, U = S.U, al = S.p.alpha;
  const re = new Float64Array(L * L), im = new Float64Array(L * L); for (let k = 0; k < L * L; k++) re[k] = U.gauss(R);
  const fft2 = inv => { const r = new Float64Array(L), i = new Float64Array(L);
   for (let y = 0; y < L; y++) { for (let x = 0; x < L; x++) { r[x] = re[y * L + x]; i[x] = im[y * L + x]; } U.fft(r, i, inv); for (let x = 0; x < L; x++) { re[y * L + x] = r[x]; im[y * L + x] = i[x]; } }
   for (let x = 0; x < L; x++) { for (let y = 0; y < L; y++) { r[y] = re[y * L + x]; i[y] = im[y * L + x]; } U.fft(r, i, inv); for (let y = 0; y < L; y++) { re[y * L + x] = r[y]; im[y * L + x] = i[y]; } } };
  fft2(false);
  for (let ky = 0; ky < L; ky++) for (let kx = 0; kx < L; kx++) { const fx = kx <= L / 2 ? kx : kx - L, fy = ky <= L / 2 ? ky : ky - L, k = Math.hypot(fx, fy) || 1; const amp = Math.pow(k, (al - 2) / 2); re[ky * L + kx] *= amp; im[ky * L + kx] *= amp; }
  fft2(true);
  let m = 0, v = 0; for (let k = 0; k < L * L; k++) m += re[k]; m /= L * L; for (let k = 0; k < L * L; k++) v += (re[k] - m) ** 2; v = Math.sqrt(v / (L * L));
  const occ = new Uint8Array(L * L), c = L / 2, r0 = L * 0.28;
  const erfinv = p => { const a = 0.147, ln = Math.log(1 - p * p), t = 2 / (Math.PI * a) + ln / 2; return Math.sign(p) * Math.sqrt(Math.sqrt(t * t - ln / a) - t); };
  for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) { const r = Math.hypot(x - c, y - c), p = Math.min(0.999, Math.exp(-r / r0)); const thr = Math.SQRT2 * erfinv(1 - 2 * p); if ((re[y * L + x] - m) / v > thr) occ[y * L + x] = 1; }
  const city = new Uint8Array(L * L); if (occ[c * L + c]) { const q = [c * L + c]; city[c * L + c] = 1; for (let h = 0; h < q.length; h++) { const k = q[h], x = k % L, y = (k / L) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= L || Y >= L) continue; const kk = Y * L + X; if (occ[kk] && !city[kk]) { city[kk] = 1; q.push(kk); } } } }
  const sizes = [], counts = []; for (let s = 2; s <= 64; s *= 2) { let n = 0; for (let by = 0; by < L; by += s) for (let bx = 0; bx < L; bx += s) { let f = 0; for (let y = by; y < by + s && !f; y++) for (let x = bx; x < bx + s; x++) if (city[y * L + x]) { f = 1; break; } n += f; } sizes.push(Math.log(s)); counts.push(Math.log(n)); }
  const Db = -U.slope(sizes, counts);
  const rr = [], mm = []; for (let rad = 8; rad <= 96; rad *= 1.4) { let n = 0; for (let y = Math.max(0, c - rad | 0); y < Math.min(L, c + rad + 1); y++) for (let x = Math.max(0, c - rad | 0); x < Math.min(L, c + rad + 1); x++) if (city[y * L + x] && (x - c) ** 2 + (y - c) ** 2 <= rad * rad) n++; rr.push(Math.log(rad)); mm.push(Math.log(Math.max(1, n))); }
  const Dm = U.slope(rr, mm);
  const buf = U.buffer(L, L); for (let k = 0; k < L * L; k++) { if (city[k]) buf.set(k, 242, 209, 107); else if (occ[k]) buf.set(k, 90, 110, 150); else buf.set(k, 18, 20, 30); } buf.put();
  const Nc = 3000, sz = new Float64Array(Nc).fill(1);
  Object.assign(S.data, { L, buf, Db, Dm, Nc, sz, t: 0, cityN: city.reduce((a, b) => a + b, 0) });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, R = S.rand;
  for (let rep = 0; rep < 40; rep++) { const sg = 0.25; let tot = 0; for (let i = 0; i < d.Nc; i++) { d.sz[i] *= Math.exp(sg * U.gauss(R) - sg * sg / 2); } for (let i = 0; i < d.Nc; i++) tot += d.sz[i]; const norm = d.Nc / tot; for (let i = 0; i < d.Nc; i++) { d.sz[i] *= norm; if (d.sz[i] < 0.1) d.sz[i] = 0.1; } d.t++; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const side = Math.min(S.H - 50, S.W * 0.5); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, 16, 20, side, side);
  U.text(ctx, `city cluster: box dim ${d.Db.toFixed(2)}, mass–radius ${d.Dm.toFixed(2)}`, 16, side + 38, { size: 12, color: '#f2d16b' });
  const srt = Array.from(d.sz).sort((a, b) => b - a), px = side + 70, pw = S.W - px - 16, ph = S.H - 80;
  const P = U.plot(ctx, px, 24, pw, ph, [0, Math.log10(d.Nc)], [Math.log10(srt[d.Nc - 1]) - 0.1, Math.log10(srt[0]) + 0.3], { xl: 'log₁₀ rank', yl: 'log₁₀ size' });
  ctx.fillStyle = '#8fd3ff'; for (let k = 0; k < d.Nc; k += (k < 50 ? 1 : 7)) ctx.fillRect(P.X(Math.log10(k + 1)) - 1.5, P.Y(Math.log10(srt[k])) - 1.5, 3, 3);
  const xs = [], ys = []; for (let k = 0; k < 300; k++) { xs.push(Math.log10(k + 1)); ys.push(Math.log10(srt[k])); } const sl = U.slope(xs, ys);
  ctx.setLineDash([4, 4]); ctx.strokeStyle = '#f2d16b'; ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(ys[0])); ctx.lineTo(P.X(2.5), P.Y(ys[0] - 2.5)); ctx.stroke(); ctx.setLineDash([]);
  U.text(ctx, `Gibrat growth, step ${d.t}: top-300 slope ${sl.toFixed(2)} (dashed: Zipf \u22121)`, px + 40, 44, { size: 12 });
  S.say(`Correlated percolation city (α = ${S.p.alpha}): ${d.cityN} cells, box-counting dimension ${d.Db.toFixed(3)}, mass–radius exponent ${d.Dm.toFixed(3)}. Gibrat growth after ${d.t} steps: rank–size slope ${sl.toFixed(3)} (Gabaix limit −1).`);
  if (d.t > 16000) return false;
 }
}
});
