ATLAS.topic({
id: "3.9",
title: "Lévy flights and the foraging controversy",
hook: "Heavy-tailed random walks trace a fractal set of dimension μ − 1. The claim that animals evolved to search with exponent μ ≈ 2 was launched by albatross data in 1996 and then undercut by a re-analysis in 2007; the simulation shows that the optimal exponent depends on the environment rather than on a universal law.",
status: "contested",
statusNote: "The mathematics of Lévy flights (stable laws, dimension of the range) is classical and rigorous; whether real foragers use Lévy walks, and whether μ ≈ 2 is optimal, is disputed: the first albatross data were later shown to be flawed and the optimality theorem depends on model assumptions.",
dim: { value: 1, lo: 1, hi: 2, text: "Hausdorff dimension μ − 1 of the set of landing sites of a Lévy flight with step density ℓ<sup>−μ</sup>, for 1 &lt; μ &lt; 3 (so 1 at μ = 2); 2 for μ ≥ 3 (Brownian)" },
tags: ["Lévy flight", "stable laws", "foraging", "random search", "superdiffusion"],
kin: ["3.1", "3.2", "6.9", "8.4"],
sections: {
claim: `<p>A <b>Lévy flight</b> is a random walk whose step lengths have a power-law density <span class="m">p(ℓ) ∝ ℓ<sup>−μ</sup></span> for <span class="m">ℓ ≥ ℓ<sub>min</sub></span>, with isotropic directions. For <span class="m">1 &lt; μ &lt; 3</span> the variance of the step is infinite, the sum of steps converges (after scaling) to a symmetric α-stable law with <span class="m">α = μ − 1</span>, displacement grows like <span class="m">n<sup>1/α</sup></span> rather than <span class="m">n<sup>1/2</sup></span>, and the set of landing sites is a random fractal of dimension <span class="m">min(α, d)</span>. For <span class="m">μ ≥ 3</span> the walk is Brownian.</p>
<p>The <b>Lévy foraging hypothesis</b> says that animals searching for sparse, randomly placed resources should use <span class="m">μ ≈ 2</span>, since this maximises the rate of target encounters (Viswanathan et al. 1999). Early empirical support came from albatross flights (Viswanathan et al. 1996), which Edwards et al. (2007) showed to be an artefact. The hypothesis remains one of the most-cited and most-disputed claims in movement ecology.</p>`,
math: `<h3>Stable laws and the range</h3>
<p>If the i.i.d. steps <span class="m">X<sub>i</sub></span> have <span class="m">P(|X|&gt;r) ∼ c r<sup>−α</sup></span> with <span class="m">α = μ − 1 ∈ (0,2)</span> then <span class="m">n<sup>−1/α</sup>∑<sub>i≤n</sub>X<sub>i</sub></span> converges in law to a symmetric α-stable vector (Lévy 1937; generalised CLT of Gnedenko–Kolmogorov). The mean squared displacement is infinite; typical displacement scales as <span class="m">n<sup>1/α</sup></span>, so the walk is superdiffusive: <span class="m">1/α = 1/(μ−1) &gt; 1/2</span>.</p>
<p class="thm"><b>Theorem (Blumenthal–Getoor 1960; Taylor 1967).</b> The range of a symmetric α-stable Lévy process in <span class="m">ℝ<sup>d</sup></span> has Hausdorff dimension <span class="m">min(α, d)</span> almost surely. By discretisation the set of landing sites of a Lévy flight in the plane has the same scaling dimension <span class="m">μ − 1</span> for <span class="m">1 &lt; μ &lt; 3</span> in the regime between the minimum step and the extent of the walk; for <span class="m">μ ≥ 3</span> the dimension is 2.</p>
<h3>Lévy walks and search</h3>
<p>The <i>Lévy walk</i> traverses each step at constant speed, so path length equals time; it is the version relevant to foraging. Let targets have radius <span class="m">r<sub>v</sub></span>, mean free path <span class="m">λ</span> (distance between targets, <span class="m">λ ≫ r<sub>v</sub></span>), and let the searcher use <span class="m">ℓ<sub>min</sub> = r<sub>v</sub></span>. Search efficiency is <span class="m">η = (targets found)/(distance travelled)</span>.</p>
<p class="emp"><b>Viswanathan et al. (1999).</b> If targets are <i>revisitable</i> (non-destructive) and the searcher starts from a target (so the next target is at distance <span class="m">∼λ</span>), the efficiency has a maximum at <span class="m">μ<sub>opt</sub> ≈ 2</span>, with only a weak dependence on <span class="m">λ/r<sub>v</sub></span>. The 1D argument: efficiency is the ratio of the mean number of targets found per flight to the mean flight length, <span class="m">⟨N⟩/⟨ℓ⟩</span>, and with truncation at <span class="m">λ</span> this is maximised near 2.</p>
<p class="warn"><b>The assumptions matter.</b> For <i>destructive</i> targets (found once) the optimal exponent moves to <span class="m">μ → 1</span> (ballistic) when the searcher begins far from targets; for non-destructive targets the optimum depends on where the search starts relative to the nearest target (Palyulin–Chechkin–Metzler 2014); and in landscapes with patchy resources the optimum depends on patch size and spacing. Nothing in the mathematics singles out 2 as a universal exponent.</p>
<h3>The empirical debate</h3>
<p>Viswanathan et al. (1996, <i>Nature</i> 381, 413) reported that the durations of flights between landings of wandering albatrosses, recorded with wet/dry loggers, follow a power law with <span class="m">μ ≈ 2</span>. Edwards et al. (2007, <i>Nature</i> 449, 1044) re-examined that data set together with bumblebee and deer data: the original analysis used binned histograms rather than maximum-likelihood fitting of truncated power laws against alternatives, and with the improved methods the albatross, bumblebee and deer data do not support Lévy flight patterns. Edwards (2011) extended the critique to fishing-boat data. Defenders (e.g. Reynolds 2015) argue that Lévy-type walks can arise as emergent properties of foraging in scale-free environments or of composite behaviour, while critics (Benhamou 2007, Pyke 2015) argue that many apparent power laws are mixtures of exponentials. The strongest current statement is that Lévy-like behaviour appears in some taxa and datasets, that single-μ optimality does not hold in general, and that many early claims do not survive proper statistics.</p>`,
sim: `<p>Two experiments. <b>(1) Foraging.</b> Eight searchers with <span class="m">μ = 1.1, 1.4, 1.7, 2.0, 2.3, 2.6, 3.0, 3.5</span> forage on a periodic <span class="m">300 × 300</span> square with 450 circular targets of radius <span class="m">r<sub>v</sub> = 1</span> (mean free path ≈ 100). Each step has length drawn from <span class="m">p(ℓ) ∝ ℓ<sup>−μ</sup></span> truncated to <span class="m">[1, 150]</span> and a uniform random direction; a step ends at the first target it enters (a target the searcher starts inside is ignored until it has left it once). Efficiency is <span class="m">η = found/distance</span> and the error bars are the standard error over 5000-step blocks. Three environments (control): <i>Poisson, non-destructive</i> (targets stay; the searcher restarts at the target it found), <i>Poisson, destructive</i> (a found target is moved to a random new place, so density stays constant), and <i>Patchy, non-destructive</i> (targets drawn from 30 Gaussian patches of width 5). The slider picks which searcher is drawn in the arena panel.</p>
<p><b>(2) Fractal visit set.</b> An independent unconstrained flight with <span class="m">2×10<sup>4</sup></span> steps and the slider's <span class="m">μ</span> (steps <span class="m">ℓ ≥ 1</span>, no upper truncation) is drawn as the cloud of landing sites. Box counts at scales <span class="m">2<sup>k</sup></span> are computed one scale per frame; the slope of <span class="m">log N(δ)</span> against <span class="m">log(1/δ)</span> over the unsaturated window (<span class="m">δ ≥ 2</span>, <span class="m">N(δ)</span> between 12 and <span class="m">N/3</span>) is compared with <span class="m">μ − 1</span>.</p>`,
caveats: `<p>The simulation is a model, not data. The efficiencies depend on the parameters chosen (<span class="m">λ/r<sub>v</sub> ≈ 100</span>, truncation 150, the restart rule), and the animation shows exactly that dependence: in the Poisson non-destructive environment the curve is nearly flat; in the destructive environment efficiency falls as μ grows; only in the patchy environment is there a modest interior maximum, near μ ≈ 2–2.5 in the tests used here. None of this tests whether any real animal moves this way; the empirical question needs maximum-likelihood fitting of truncated power laws against exponentials and composite Brownian alternatives (Edwards 2011), with data of sufficient range (at least 2–3 decades in step length, which many published data sets lack). The box-counting slope of the landing set is a finite-N estimate, with a systematic bias near μ ≈ 3 where logarithmic corrections matter.</p>`,
frontier: `<p>The field has moved from asking whether Lévy walks are optimal to asking which mechanisms generate heavy-tailed movement: scale-free resource landscapes, memory and learning, intermittent search, behavioural switching, and the statistics of human mobility. Mathematically, first-passage problems for stable processes in bounded domains and with initial distance to the target (Palyulin–Chechkin–Metzler), Lévy walks with rests, resetting and in random environments are active. The empirical standard has risen: maximum-likelihood fitting with explicit alternatives (exponential mixtures, truncated power laws) and adequate dynamic range is now expected, and a number of earlier claims have not survived it.</p>`,
build: `<p>Take an open animal-movement dataset (for instance published Movebank tracks), fit step-length distributions by maximum likelihood to pure and truncated power laws, exponentials and mixtures of exponentials, and rank them by AIC with a bootstrapped goodness-of-fit test, as in Edwards et al. Then try to reproduce the fitted behaviour with a simple model whose only heavy tail is in the resource map. You will see how often the apparent μ comes from the environment.</p>`
},
sources: [
 { t: "G. M. Viswanathan et al., Lévy flight search patterns of wandering albatrosses, Nature 381 (1996) 413–415.", u: "https://doi.org/10.1038/381413a0" },
 { t: "A. M. Edwards et al., Revisiting Lévy flight search patterns of wandering albatrosses, bumblebees and deer, Nature 449 (2007) 1044–1048.", u: "https://doi.org/10.1038/nature06199" },
 { t: "G. M. Viswanathan et al., Optimizing the success of random searches, Nature 401 (1999) 911–914.", u: "https://doi.org/10.1038/44831" },
 { t: "V. V. Palyulin, A. V. Chechkin, R. Metzler, Lévy flights do not always optimize random blind search for sparse targets, Proc. Natl. Acad. Sci. USA 111 (2014) 2931–2936.", u: "https://doi.org/10.1073/pnas.1320424111" },
 { t: "S. Benhamou, How many animals really do the Lévy walk?, Ecology 88 (2007) 1962–1969.", u: "https://doi.org/10.1890/06-1769.1" },
 { t: "G. H. Pyke, Understanding movements of organisms: it's time to abandon the Lévy foraging hypothesis, Methods Ecol. Evol. 6 (2015) 1–16.", u: "https://doi.org/10.1111/2041-210X.12298" },
 { t: "A. M. Reynolds, Liberating Lévy walk research from the shackles of optimal foraging, Phys. Life Rev. 14 (2015) 59–83.", u: "https://doi.org/10.1016/j.plrev.2015.03.002" },
 { t: "R. M. Blumenthal, R. K. Getoor, Some theorems on stable processes, Trans. Amer. Math. Soc. 95 (1960) 263–273.", u: "https://doi.org/10.1090/S0002-9947-1960-0119247-6" }
],
controls: [
 { k: "env", label: "Environment", options: ["Poisson, non-destructive", "Poisson, destructive", "Patchy, non-destructive"], v: "Patchy, non-destructive" },
 { k: "mu", label: "μ shown", min: 1.1, max: 3.5, step: 0.1, v: 2.0, live: true }
],
sim: {
 init(S) {
  const d = S.data, rnd = S.rand, U = S.U; d.Lw = 300; d.N = 450; d.cs = 10; d.nc = 30; d.Lmax = 150;
  d.mus = [1.1, 1.4, 1.7, 2.0, 2.3, 2.6, 3.0, 3.5];
  d.patchy = S.p.env.startsWith('Patchy'); d.destr = S.p.env.includes('destructive') && !S.p.env.includes('non');
  const cen = Array.from({ length: 30 }, () => [rnd() * d.Lw, rnd() * d.Lw]);
  d.place = (w, k) => { let x, y; if (d.patchy) { const c = cen[(rnd() * 30) | 0]; x = c[0] + U.gauss(rnd) * 5; y = c[1] + U.gauss(rnd) * 5; } else { x = rnd() * d.Lw; y = rnd() * d.Lw; } x = (x % d.Lw + d.Lw) % d.Lw; y = (y % d.Lw + d.Lw) % d.Lw; w.tx[k] = x; w.ty[k] = y; w.cells[((y / d.cs) | 0) * d.nc + ((x / d.cs) | 0)].push(k); };
  const lx = [], ly = []; const tmp = { tx: new Float64Array(d.N), ty: new Float64Array(d.N), cells: Array.from({ length: 900 }, () => []) }; for (let k = 0; k < d.N; k++) d.place(tmp, k);
  d.worlds = d.mus.map(mu => { const w = { mu, tx: Float64Array.from(tmp.tx), ty: Float64Array.from(tmp.ty), cells: Array.from({ length: 900 }, () => []), x: rnd() * d.Lw, y: rnd() * d.Lw, found: 0, path: 0, steps: 0, bf: 0, bp: 0, blocks: [], trail: [], stamp: new Int32Array(900), sc: 0 };
   for (let k = 0; k < d.N; k++) w.cells[((w.ty[k] / d.cs) | 0) * d.nc + ((w.tx[k] / d.cs) | 0)].push(k); return w; });
  d.regen = true; d.fl = null;
 },
 live(S, key) { S.data.regen = true; },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, rnd = S.rand, Lw = d.Lw, cs = d.cs, nc = d.nc, t0 = performance.now();
  const stepW = (w) => {
   const mu = w.mu, u = rnd(); const l = Math.pow(1 - u * (1 - Math.pow(d.Lmax, 1 - mu)), 1 / (1 - mu));
   const a = rnd() * 2 * Math.PI, dx = Math.cos(a), dy = Math.sin(a), x = w.x, y = w.y; let best = l, bk = -1; w.sc++;
   const n = Math.ceil(l / (cs * 0.5));
   for (let i = 0; i <= n; i++) {
    const tt = Math.min(l, i * cs * 0.5), px = x + dx * tt, py = y + dy * tt;
    const cx = Math.floor(((px % Lw) + Lw) % Lw / cs), cy = Math.floor(((py % Lw) + Lw) % Lw / cs);
    for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) { const c = ((cy + oy + nc) % nc) * nc + ((cx + ox + nc) % nc); if (w.stamp[c] === w.sc) continue; w.stamp[c] = w.sc;
     const arr = w.cells[c]; for (let q = 0; q < arr.length; q++) { const k = arr[q]; let rx = w.tx[k] - x, ry = w.ty[k] - y; rx -= Lw * Math.round(rx / Lw); ry -= Lw * Math.round(ry / Lw);
      const d2 = rx * rx + ry * ry; if (d2 <= 1) continue; const proj = rx * dx + ry * dy; if (proj < 0) continue; const perp2 = d2 - proj * proj; if (perp2 > 1) continue; const tin = proj - Math.sqrt(1 - perp2); if (tin < best && tin >= 0) { best = tin; bk = k; } } }
   }
   w.path += best; w.bp += best; w.steps++; w.x = x + dx * best; w.y = y + dy * best; w.trail.push(w.x, w.y); if (w.trail.length > 400) w.trail.splice(0, 2);
   if (bk >= 0) { w.found++; w.bf++; w.hit = bk; w.flash = 20;
    if (d.destr) { const c = ((w.ty[bk] / cs) | 0) * nc + ((w.tx[bk] / cs) | 0), arr = w.cells[c]; arr.splice(arr.indexOf(bk), 1); w.x = w.tx[bk]; w.y = w.ty[bk]; d.place(w, bk); } else { w.x = w.tx[bk]; w.y = w.ty[bk]; } }
   w.x = (w.x % Lw + Lw) % Lw; w.y = (w.y % Lw + Lw) % Lw;
   if (w.steps % 5000 === 0) { w.blocks.push(w.bf / w.bp); w.bf = 0; w.bp = 0; }
  };
  let rounds = 0; while (performance.now() - t0 < 4 && rounds < 400) { for (const w of d.worlds) for (let k = 0; k < 6; k++) stepW(w); rounds++; }
  // flight regeneration and box counts
  if (d.regen) { d.regen = false; const mu = S.p.mu, n = 20000, xs = new Float64Array(n), ys = new Float64Array(n); let x = 0, y = 0;
   for (let i = 0; i < n; i++) { const l = Math.pow(1 - rnd(), 1 / (1 - mu)), a = rnd() * 2 * Math.PI; x += l * Math.cos(a); y += l * Math.sin(a); xs[i] = x; ys[i] = y; }
   d.fl = { mu, xs, ys, n, bc: [], k: 0, img: U.buffer(300, 300) }; let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity; for (let i = 0; i < n; i++) { a0 = Math.min(a0, xs[i]); a1 = Math.max(a1, xs[i]); b0 = Math.min(b0, ys[i]); b1 = Math.max(b1, ys[i]); } d.fl.box = [a0, a1, b0, b1];
   const sx = Float64Array.from(xs).sort(), sy = Float64Array.from(ys).sort(); d.fl.q = [sx[Math.floor(n * 0.03)], sx[Math.floor(n * 0.97)], sy[Math.floor(n * 0.03)], sy[Math.floor(n * 0.97)]]; d.fl.kmax = Math.min(36, Math.ceil(Math.log2(Math.max(a1 - a0, b1 - b0, 2))));
   { const im = d.fl.img, q = d.fl.q, span = Math.max(q[1] - q[0], q[3] - q[2], 1) * 1.05, mx = (q[0] + q[1]) / 2, my = (q[2] + q[3]) / 2; for (let i = 0; i < 300 * 300; i++) im.set(i, 18, 19, 26); for (let i = 0; i < n; i++) { const X = Math.floor(150 + (xs[i] - mx) / span * 300), Y = Math.floor(150 + (ys[i] - my) / span * 300); if (X >= 0 && X < 300 && Y >= 0 && Y < 300) im.set(Y * 300 + X, 255, 200, 70); } im.put(); } }
  const f = d.fl; if (f.k <= f.kmax) { const dl = Math.pow(2, f.k), A = new Set(); for (let i = 0; i < f.n; i++) A.add(Math.floor((f.xs[i] - f.box[0]) / dl) * 1e7 + Math.floor((f.ys[i] - f.box[2]) / dl)); f.bc.push([f.k, A.size]); f.k++; }
  // ---- draw
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sz = Math.min(H * 0.44, W * 0.28), ox = 14, oy = 28;
  const wi = d.mus.reduce((b, m, i) => Math.abs(m - S.p.mu) < Math.abs(d.mus[b] - S.p.mu) ? i : b, 0), w = d.worlds[wi];
  ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.strokeRect(ox + .5, oy + .5, sz, sz);
  ctx.save(); ctx.beginPath(); ctx.rect(ox, oy, sz, sz); ctx.clip();
  const sc = sz / Lw; ctx.fillStyle = 'rgba(120,200,255,.8)'; for (let k = 0; k < d.N; k++) { ctx.fillRect(ox + w.tx[k] * sc - 1, oy + w.ty[k] * sc - 1, 2.5, 2.5); }
  ctx.beginPath(); for (let i = 0; i < w.trail.length; i += 2) { const X = ox + w.trail[i] * sc, Y = oy + w.trail[i + 1] * sc; if (i > 0 && (Math.abs(w.trail[i] - w.trail[i - 2]) > Lw / 2 || Math.abs(w.trail[i + 1] - w.trail[i - 1]) > Lw / 2)) ctx.moveTo(X, Y); else i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.strokeStyle = '#ffc846'; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
  U.text(ctx, 'forager, μ = ' + w.mu.toFixed(1) + ': last 200 steps; found ' + w.found, ox, oy - 8, { color: '#fff', size: 12 });
  // cloud
  const cx0 = ox + sz + 24; ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.strokeRect(cx0 + .5, oy + .5, sz, sz);
  { const m = 4000; let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity; for (let i = 0; i < m; i++) { a0 = Math.min(a0, f.xs[i]); a1 = Math.max(a1, f.xs[i]); b0 = Math.min(b0, f.ys[i]); b1 = Math.max(b1, f.ys[i]); }
   const span = Math.max(a1 - a0, b1 - b0, 1) * 1.05, mx = (a0 + a1) / 2, my = (b0 + b1) / 2, X = i => cx0 + sz / 2 + (f.xs[i] - mx) / span * sz, Y = i => oy + sz / 2 + (f.ys[i] - my) / span * sz;
   ctx.beginPath(); for (let i = 0; i < m; i++) i ? ctx.lineTo(X(i), Y(i)) : ctx.moveTo(X(i), Y(i)); ctx.strokeStyle = 'rgba(255,200,70,.25)'; ctx.lineWidth = 0.7; ctx.stroke();
   ctx.fillStyle = '#ffc846'; for (let i = 0; i < m; i++) ctx.fillRect(X(i) - 0.7, Y(i) - 0.7, 1.6, 1.6); }
  U.text(ctx, 'first 4000 of 2×10⁴ flight steps, μ = ' + f.mu.toFixed(1), cx0, oy - 8, { color: '#fff', size: 12 });
  { const tx = cx0 + sz + 26; let ty = oy + 20; for (const L of ['Blue: targets (r = 1). Gold: forager path.', 'Step density ℓ^(−μ), 1 ≤ ℓ ≤ 150.', 'η = targets found / distance travelled.', 'Right: the landing sites of a pure flight', 'have box dimension μ − 1 (μ < 3).', 'Compare environments with the selector:', 'the best μ is not universal.']) { U.text(ctx, L, tx, ty, { size: 12, color: 'rgba(255,255,255,.7)' }); ty += 17; } }
  // eta plot
  const ex = ox + 28, ey = oy + sz + 64, ew = 2 * sz + 24 - 28, eh = H - ey - 44;
  const pts = d.worlds.map(v => { const b = v.blocks; if (b.length < 2) return null; const m = b.reduce((s, x) => s + x, 0) / b.length, sd = Math.sqrt(b.reduce((s, x) => s + (x - m) * (x - m), 0) / (b.length - 1)); return { mu: v.mu, m, se: sd / Math.sqrt(b.length), n: b.length }; });
  const ok = pts.filter(Boolean), ymax = ok.length ? Math.max(...ok.map(p => p.m + p.se)) * 1.15 : 0.02, ymin = ok.length ? Math.max(0, Math.min(...ok.map(p => p.m - p.se)) * 0.6) : 0;
  const P = U.plot(ctx, ex, ey, ew, eh, [1, 3.6], [ymin, Math.max(ymax, ymin + 0.001)], { xl: 'μ', yl: 'η = found / distance', title: 'search efficiency (' + S.p.env + ')' });
  ok.forEach(p => { ctx.strokeStyle = '#7ee0a8'; ctx.beginPath(); ctx.moveTo(P.X(p.mu), P.Y(p.m - p.se)); ctx.lineTo(P.X(p.mu), P.Y(p.m + p.se)); ctx.stroke(); ctx.fillStyle = '#7ee0a8'; ctx.beginPath(); ctx.arc(P.X(p.mu), P.Y(p.m), 3.5, 0, 7); ctx.fill(); });
  ctx.beginPath(); ok.forEach((p, i) => i ? ctx.lineTo(P.X(p.mu), P.Y(p.m)) : ctx.moveTo(P.X(p.mu), P.Y(p.m))); ctx.strokeStyle = 'rgba(126,224,168,.5)'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(P.X(2), ey); ctx.lineTo(P.X(2), ey + eh); ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.setLineDash([3, 4]); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, 'μ = 2', P.X(2) + 3, ey + eh - 5, { size: 11, color: 'rgba(255,255,255,.5)' });
  let best = null; ok.forEach(p => { if (!best || p.m > best.m) best = p; });
  // box count
  const bx = ox + 2 * sz + 24 + 70, bw = W - bx - 24, by = ey, bh = eh;
  const use = f.bc.filter(b => b[0] >= 1 && b[1] >= 12 && b[1] <= f.n / 3);
  let slope = null; const xs = use.map(b => b[0] * Math.LN2), ys = use.map(b => Math.log(b[1]));
  const P2 = U.plot(ctx, bx, by, bw, bh, [0, Math.max(10, f.kmax + 1) * Math.LN2], [0, Math.log(f.n) + 0.3], { xl: 'log(box side)', yl: 'log N(δ)', title: 'box count of landing set' });
  f.bc.forEach(b => { ctx.fillStyle = use.includes(b) ? '#ffc846' : 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.arc(P2.X(b[0] * Math.LN2), P2.Y(Math.log(b[1])), 2.6, 0, 7); ctx.fill(); });
  if (use.length >= 3) { slope = -U.slope(xs, ys); }
  U.text(ctx, slope != null ? 'dim = ' + Math.min(slope, 2.0).toFixed(2) + (slope > 2 ? '*' : '') + '   theory min(μ−1,2) = ' + Math.min(f.mu - 1, 2).toFixed(2) : 'counting boxes…', bx, by + bh + 36, { color: '#ffc846', size: 13 });
  S.say('Landing-set box dimension ' + (slope != null ? slope.toFixed(2) : '…') + ' vs μ − 1 = ' + (f.mu - 1).toFixed(2) + '. Foraging (' + S.p.env + '): ' + (best ? 'highest measured efficiency at μ = ' + best.mu.toFixed(1) + ' (±' + (best.se * 1000).toFixed(1) + '×10⁻³; η = ' + (best.m * 1000).toFixed(1) + '×10⁻³)' : 'collecting statistics') + ' — environment-dependent, not a universal μ = 2.');
 }
}
});
