ATLAS.topic({
id: "12.5",
title: "Lakes and islands: Korcak's law",
hook: "There are a few giant lakes, more medium ones, and a vast number of tiny ponds. Counting them by size follows a power law over a range of sizes, and then stops following it. What does that tell us?",
verdict: { answer: "partly", text: "For lakes of 8.5 km² or more the global size distribution follows a power law (density exponent about 1.97) and shorelines have a dimension of about 1.38 (Cael and Seekell 2016), which spans about two decades in area. Smaller lakes are fewer than that law predicts, so the power law holds only over part of the size range." },
status: "empirical",
statusNote: "A power law for large lakes is statistically supported (Cael and Seekell 2016); the abundance of small lakes is not well described by it, and the theoretical explanation (percolation versus Mandelbrot's relation to coast dimension) is not settled.",
dim: { value: 1.38, approx: true, text: "Shoreline (perimeter) fractal dimension of large lakes: about 1.38 (Cael and Seekell 2016, global data for lakes of 8.5 km² or larger); about 1.34 for a Swedish regional census." },
tags: ["Korcak law", "lakes", "islands", "percolation", "power law"],
kin: ["12.1", "12.6", "12.7"],
sections: {
plain: `<p>If you counted every lake on Earth and sorted them by size you would find a very uneven list: Lake Superior at the top, a few dozen huge lakes, thousands of medium ones, and an enormous number of ponds. In 1940 the Czech scientist Jaroslav Korčák noticed that for islands the number bigger than a given area follows a simple rule: make the area ten times bigger and the number of islands falls by a fixed factor. Mandelbrot later called this Korčák's law and tied it to fractal coastlines.</p>
<p>The same pattern is found for lakes. A 2016 study by B. B. Cael and David Seekell fitted data on lakes across the globe and found a power law for lakes larger than 8.5 square kilometres, with a shoreline dimension of about 1.38, close to the 4/3 expected from a simple theory of random landscapes. For smaller lakes the law fails: there are fewer small lakes than the power law predicts, and the authors suggest small lakes come and go more easily and that landscapes are not self-similar at scales below a kilometre or so. An earlier global estimate by John Downing and colleagues (2006) put the number of natural lakes at about 304 million, most of them smaller than one square kilometre.</p>
<p>What does a power law of lake sizes tell us? That the landscape has features at many scales, and that no particular lake size is "typical". It does not by itself prove the lakes are fractals; a power law in sizes and a fractal shoreline are two different things that happen to go together in some models.</p>
<p>The animation shows the model that links them. It makes a random landscape with a roughness you choose, then slowly raises the water level. Lakes appear in the low places, merge as the level rises, and the plot counts them by size. You can switch to islands, which appear as the water falls.</p>`,
claim: `<p>Claims: (1) the number of lakes (or islands) with area greater than <span class="m">A</span> follows a power law <span class="m">N(&gt;A) ∝ A<sup>−B</sup></span> over a range of <span class="m">A</span> (Korčák 1938/1940); (2) for a random fractional-Brownian landscape with Hurst exponent <span class="m">H</span> cut at a fixed level, Mandelbrot's argument gives <span class="m">B = D/2</span> with shoreline dimension <span class="m">D = 2 − H</span>; (3) real lake data for large lakes show a power law with exponent and shoreline dimension that do not satisfy relation (2) exactly, and small lakes are not power-law distributed.</p>`,
math: `<h3>Korčák's law and Mandelbrot's argument</h3>
<p>If lakes are statistically similar shapes with perimeter dimension <span class="m">D</span>, then <span class="m">P ∝ A<sup>D/2</sup></span>. A self-similar random landscape, scaled by <span class="m">λ</span>, maps lakes of area <span class="m">A</span> to lakes of area <span class="m">λ²A</span>. Mandelbrot (1975, 1982) used the dimension of the coastline <span class="m">D</span> to argue that the number of islands (or lakes) with area above <span class="m">A</span> is</p>
<div class="eq">N(&gt;A) ∝ A<sup>−D/2</sup>,</div>
<p>so that the Korčák exponent is <span class="m">B = D/2</span>. For the level sets of a fractional Brownian surface with Hurst exponent <span class="m">H</span> the shoreline dimension is <span class="m">D = 2 − H</span> (Mandelbrot 1982), hence <span class="m">B = 1 − H/2</span>. The argument assumes that the largest lake is not constrained by the size of the map and that lakes of all sizes are independent, which is not true near the percolation threshold.</p>
<h3>Percolation</h3>
<p>At the level where the lakes just begin to connect across the map, the set of lake cells is a critical percolation cluster of a correlated field. For uncorrelated site percolation in the plane, the number of clusters of size <span class="m">s</span> per site decays as <span class="m">s<sup>−τ</sup></span> with <span class="m">τ = 187/91 ≈ 2.05</span>, and the hull (shoreline) has dimension <span class="m">7/4</span>. Cael and Seekell (2016) find <span class="m">τ = 1.97</span> for large lakes, close to 2.05, but a shoreline dimension of 1.38, which is not 7/4. A density exponent <span class="m">τ</span> corresponds to a cumulative exponent <span class="m">B = τ − 1 ≈ 0.97</span>, not the value <span class="m">D/2 ≈ 0.69</span> from Mandelbrot's argument with <span class="m">D = 1.38</span> (my arithmetic from their numbers). So the real data do not satisfy <span class="m">B = D/2</span>; the percolation picture is closer for the size exponent.</p>
<h3>Lake counts</h3>
<p>Downing et al. (2006) extrapolated the Pareto size distribution to estimate 304 million natural lakes with a total area of 4.2 million km², dominated in number and in area by water bodies smaller than 1 km². Cael and Seekell (2016) argue the power law is not valid for small lakes, which affects such extrapolations.</p>`,
sim: `<p>The landscape is a <b>model</b>: a periodic Gaussian random surface on a 256 × 256 grid with power spectrum <span class="m">∝ k<sup>−(2H+2)</sup></span> (spectral synthesis with random phases via a 2-D FFT), a stand-in for terrain of Hurst exponent <span class="m">H</span>. The water level sweeps slowly up and down (between the 21% and 45% height quantiles for lakes, 55% to 79% for islands; one cycle in about 20 seconds), staying below the level where one region percolates across the whole map. At each frame, connected regions (4-neighbour) of cells below the level are labelled as lakes (or, in "Islands" mode, regions above it); the right panel plots the number of regions larger than <span class="m">A</span> (log-log), and the fitted slope (for sizes from 8 cells to 20% of the largest region) is printed as <span class="m">B</span>. For comparison the caption gives Mandelbrot's <span class="m">1 − H/2</span> and the global lake value of Cael and Seekell. The domain is periodic, so no lake is cut by the map edge.</p>`,
caveats: `<p>The model's exponent changes with the water level: close to the median level the largest lake spans the map and the count is dominated by it; away from it the distribution is dominated by a finite typical size. The numbers printed are properties of this model landscape, not predictions for Earth. Real lake data come from different surveys with different minimum mapped sizes, and glaciation, tectonics, human dams and climate make lakes far from a snapshot of a random surface. The global statistics reported by Cael and Seekell (2016) hold for lakes of 8.5 km² and above; there is no agreement on a theory for the exponent that fits all data.</p>`,
frontier: `<p>Current work asks which of three explanations fits lake size statistics (random topography and percolation, glacial and tectonic history, or growth/merger processes), how shorelines change with warming and drought, and how to count small water bodies, which have large effects on global carbon cycling, with high-resolution remote sensing rather than extrapolation of a power law.</p>`,
build: `<p>Download a global lake data set (for example HydroLAKES) and compute the size distribution with the maximum-likelihood power-law fit of Clauset, Shalizi and Newman for different lower cutoffs. Plot the fitted exponent against the cutoff and find where it stabilises (if it does). Compare with the same analysis on a simulated fractional-Brownian landscape flooded at several levels.</p>`,
uses: `<p>Verifiable use: <b>global water and carbon budgets</b>. Estimates of the number and area of small lakes and ponds, derived by extrapolating size distributions (Downing et al. 2006), feed into estimates of freshwater carbon emission and storage, and the validity of the power-law extrapolation matters there (Cael and Seekell 2016). The fractal dimension of shorelines itself has no established application that I can verify.</p>`
},
sources: [
 { t: "J. A. Downing et al., The global abundance and size distribution of lakes, ponds, and impoundments, Limnol. Oceanogr. 51 (2006) 2388–2397." },
 { t: "B. B. Cael, D. A. Seekell, The size-distribution of Earth's lakes, Sci. Rep. 6 (2016) 29633.", u: "https://doi.org/10.1038/srep29633" },
 { t: "B. B. Mandelbrot, Stochastic models for the Earth's relief, the shape and the fractal dimension of the coastlines, and the number-area rule for islands, Proc. Natl. Acad. Sci. USA 72 (1975) 3825–3828." },
 { t: "B. B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982)." },
 { t: "D. Stauffer, A. Aharony, Introduction to Percolation Theory, 2nd ed., Taylor & Francis (1994)." },
 { t: "A. Clauset, C. R. Shalizi, M. E. J. Newman, Power-law distributions in empirical data, SIAM Rev. 51 (2009) 661–703.", u: "https://doi.org/10.1137/070710111" }
],
controls: [
 { k: "H", label: "Roughness exponent H", min: 0.1, max: 0.9, step: 0.1, v: 0.5 },
 { k: "mode", label: "Count", options: ["Lakes", "Islands"], v: "Lakes" }
],
sim: {
 init(S) {
  const d = S.data, N = 256, U = S.U, rnd = S.rand, H = S.p.H;
  const re = new Float64Array(N * N), im = new Float64Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const kx = x < N / 2 ? x : x - N, ky = y < N / 2 ? y : y - N, k = Math.hypot(kx, ky); if (k === 0) continue; const a = Math.pow(k, -(H + 1)), ph = rnd() * 6.2832; re[y * N + x] = a * Math.cos(ph); im[y * N + x] = a * Math.sin(ph); }
  const r1 = new Float64Array(N), i1 = new Float64Array(N);
  for (let y = 0; y < N; y++) { for (let x = 0; x < N; x++) { r1[x] = re[y * N + x]; i1[x] = im[y * N + x]; } U.fft(r1, i1, true); for (let x = 0; x < N; x++) { re[y * N + x] = r1[x]; im[y * N + x] = i1[x]; } }
  for (let x = 0; x < N; x++) { for (let y = 0; y < N; y++) { r1[y] = re[y * N + x]; i1[y] = im[y * N + x]; } U.fft(r1, i1, true); for (let y = 0; y < N; y++) { re[y * N + x] = r1[y]; im[y * N + x] = i1[y]; } }
  d.h = Float32Array.from(re); d.sorted = Float32Array.from(re).sort(); d.N = N; d.lab = new Int32Array(N * N); d.stack = new Int32Array(N * N); d.buf = U.buffer(N, N);
  let lo = Infinity, hi = -Infinity; for (const v of d.h) { if (v < lo) lo = v; if (v > hi) hi = v; } d.lo = lo; d.hi = hi;
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, N = d.N, h = d.h, lab = d.lab, st = d.stack, lakes = p.mode === 'Lakes';
  const q = (lakes ? 0.33 : 0.67) + 0.12 * Math.sin(S.t * 0.31), level = d.sorted[Math.floor(q * (N * N - 1))];
  lab.fill(0); const sizes = []; let id = 0;
  for (let s = 0; s < N * N; s++) { if (lab[s] || (lakes ? h[s] >= level : h[s] < level)) continue; id++; let sp = 0, cnt = 0; st[sp++] = s; lab[s] = id; while (sp) { const c = st[--sp]; cnt++; const x = c % N, y = (c / N) | 0; const nb = [((x + 1) % N) + y * N, ((x + N - 1) % N) + y * N, x + ((y + 1) % N) * N, x + ((y + N - 1) % N) * N]; for (let k = 0; k < 4; k++) { const m = nb[k]; if (!lab[m] && (lakes ? h[m] < level : h[m] >= level)) { lab[m] = id; st[sp++] = m; } } } sizes.push(cnt); }
  sizes.sort((a, b) => b - a);
  const B = d.buf.data;
  for (let i = 0; i < N * N; i++) { const k = i * 4; const wet = lab[i] > 0; const t = (h[i] - d.lo) / (d.hi - d.lo); if (wet) { if (lakes) { B[k] = 40; B[k + 1] = 110 + 60 * (1 - t); B[k + 2] = 220; } else { const c = U.cmap('fire', 0.2 + 0.7 * t); B[k] = c[0]; B[k + 1] = c[1]; B[k + 2] = c[2]; } } else { if (lakes) { const c = U.cmap('viridis', 0.2 + 0.6 * t); B[k] = c[0] * 0.8; B[k + 1] = c[1] * 0.8; B[k + 2] = c[2] * 0.8; } else { B[k] = 30; B[k + 1] = 70; B[k + 2] = 150; } } B[k + 3] = 255; }
  d.buf.put(); ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sz = Math.min(H - 8, W * 0.55); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, 4, 4, sz, sz); ctx.imageSmoothingEnabled = true;
  U.text(ctx, (lakes ? 'lakes (blue) at water level ' : 'islands (orange) at sea level ') + Math.round(q * 100) + '% height quantile', 10, 20, { color: '#fff', size: 12 });
  const rx = sz + 50, rw = W - rx - 16, ry = 34, rh = H * 0.62;
  const n = sizes.length, xs = [], ys = [];
  const amax = sizes[0] || 1;
  const P = U.plot(ctx, rx, ry, rw, rh, [0, Math.log10(N * N)], [0, Math.log10(Math.max(100, n))], { xl: 'log10 area A (cells)', yl: 'log10 number of regions larger than A', title: 'number larger than A' });
  ctx.fillStyle = '#8fd3ff'; const stp = Math.max(1, Math.floor(n / 200));
  for (let i = 0; i < n; i += stp) { ctx.beginPath(); ctx.arc(P.X(Math.log10(sizes[i])), P.Y(Math.log10(i + 1)), 2.2, 0, 7); ctx.fill(); }
  for (let i = 0; i < n; i++) { if (sizes[i] >= 8 && sizes[i] <= 0.2 * amax) { xs.push(Math.log10(sizes[i])); ys.push(Math.log10(i + 1)); } }
  let sl = NaN; if (xs.length > 12) { sl = U.slope(xs, ys); const x0 = Math.min(...xs), x1 = Math.max(...xs), xm = xs.reduce((a, b) => a + b) / xs.length, ym = ys.reduce((a, b) => a + b) / ys.length; ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P.X(x0), P.Y(ym + sl * (x0 - xm))); ctx.lineTo(P.X(x1), P.Y(ym + sl * (x1 - xm))); ctx.stroke(); }
  U.text(ctx, 'fitted exponent B = ' + (isNaN(sl) ? '...' : (-sl).toFixed(2)) + '   Mandelbrot 1 − H/2 = ' + (1 - p.H / 2).toFixed(2), rx, ry + rh + 36, { color: '#fff', size: 12 });
  U.text(ctx, 'regions: ' + n + ', largest ' + amax + ' cells', rx, ry + rh + 54, { color: 'rgba(255,255,255,.7)', size: 12 });
  S.say('Random landscape, Hurst H = ' + p.H.toFixed(1) + '. Measured Korcak exponent B = ' + (isNaN(sl) ? '...' : (-sl).toFixed(2)) + ' (Mandelbrot: 1 − H/2 = ' + (1 - p.H / 2).toFixed(2) + '). Real lakes of 8.5 km² or more: density exponent about 1.97 (B ≈ 0.97) and shoreline dimension 1.38 (Cael and Seekell 2016); smaller lakes fall below the power law. The exponent here changes with the water level.');
 }
}
});
