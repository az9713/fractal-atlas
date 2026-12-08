ATLAS.topic({
id: "7.2",
title: "Earthquakes: Gutenberg–Richter and fractal clustering",
hook: "Earthquake sizes follow a power law (Gutenberg–Richter, b ≈ 1), aftershock rates decay as a power law in time (Omori–Utsu), and epicentres cluster on a fractal set. Ogata's ETAS model generates all three from one rule: every event, background or triggered, triggers further events with a power-law delay, a magnitude-dependent productivity and a heavy-tailed spatial kernel. Seismicity is then a branching process, and the branching ratio n measures how close to critical it is.",
status: "empirical",
statusNote: "Gutenberg–Richter and Omori–Utsu are well-established empirical laws with regional variation in b and p; ETAS is a statistical model that fits catalogs well but is not derived from physics, and the interpretation of its branching ratio, and the near-criticality of seismicity, is debated.",
dim: { value: 2.2, lo: 1.5, hi: 2.2, approx: true, text: "correlation dimension of earthquake hypocentres: about 2.2 for shallow events, 1.8–1.9 at intermediate depth, 1.5–1.6 for deep events (Kagan 2007); epicentre values from the animation are a property of a 2D model" },
tags: ["seismology", "Gutenberg–Richter", "Omori law", "ETAS", "branching process", "point process", "criticality"],
kin: ["3.7", "8.6", "5.9", "9.9"],
sections: {
claim: `<p>Three empirical statistics describe seismicity. (1) <b>Gutenberg–Richter</b> (1944): the number of events above magnitude <span class="m">m</span> is <span class="m">N(≥m) ∝ 10<sup>−bm</sup></span>, with <span class="m">b ≈ 1</span> in most regions; since seismic moment grows like <span class="m">10<sup>1.5m</sup></span> this is a power law in moment with exponent <span class="m">2b/3</span>. (2) <b>Omori–Utsu</b>: after a mainshock the rate of aftershocks decays as <span class="m">n(t) = K/(t + c)<sup>p</sup></span>, with <span class="m">p</span> usually between 0.8 and 1.3 (Omori 1894 for <span class="m">p = 1</span>; Utsu 1961 for general <span class="m">p</span>). (3) Epicentres and hypocentres are spatially clustered with a fractal correlation integral <span class="m">C(r) ∼ r<sup>D<sub>2</sub></sup></span> (Kagan and Knopoff 1980).</p>
<p>The ETAS (epidemic-type aftershock sequence) model of Ogata (1988) packages these as a self-exciting point process in which aftershocks themselves trigger aftershocks. It is the standard statistical baseline for earthquake forecasting.</p>`,
math: `<h3>ETAS intensity</h3>
<p>Let the catalog be <span class="m">{(t<sub>i</sub>, x<sub>i</sub>, m<sub>i</sub>)}</span>, magnitudes above a cutoff <span class="m">m<sub>0</sub></span> drawn independently from the Gutenberg–Richter density <span class="m">b ln10 · 10<sup>−b(m−m<sub>0</sub>)</sup></span>. The conditional intensity is</p>
<div class="eq">λ(t, x | H<sub>t</sub>) = μ(x) + Σ<sub>t<sub>i</sub>&lt;t</sub> K 10<sup>α(m<sub>i</sub>−m<sub>0</sub>)</sup> (t − t<sub>i</sub> + c)<sup>−p</sup> f(x − x<sub>i</sub>; m<sub>i</sub>),</div>
<p>with Omori exponent <span class="m">p &gt; 1</span>, productivity exponent <span class="m">α</span>, and a spatial kernel <span class="m">f</span> such as <span class="m">f(r) ∝ (r² + d²(m))<sup>−q</sup></span> with <span class="m">d(m) ∝ 10<sup>γm</sup></span>.</p>
<h3>Branching structure and the branching ratio</h3>
<p>The process is a Galton–Watson-type cascade (Hawkes process with marks). Each event independently produces a Poisson number of direct offspring with mean <span class="m">K 10<sup>α(m−m<sub>0</sub>)</sup> ∫(t + c)<sup>−p</sup>dt = K c<sup>1−p</sup>/(p−1) · 10<sup>α(m−m<sub>0</sub>)</sup></span>. Averaging over the Gutenberg–Richter magnitude law gives the branching ratio</p>
<div class="eq">n = K′ · b/(b − α) &nbsp; (α &lt; b), &nbsp; K′ = K c<sup>1−p</sup>/(p−1),</div>
<p>the mean number of direct offspring per event. For <span class="m">α ≥ b</span> the mean diverges (in practice it is cut by a maximum magnitude). The fraction of all events that are triggered rather than background equals <span class="m">n</span>, and with stationary background rate <span class="m">μ</span> the total rate is <span class="m">μ/(1 − n)</span>.</p>
<p class="thm"><b>Standard result (Hawkes–Oakes cluster representation).</b> For <span class="m">n &lt; 1</span> the cluster size is a.s. finite with mean <span class="m">1/(1 − n)</span> and the process is stationary; for <span class="m">n ≥ 1</span> clusters are infinite with positive probability and no stationary version with finite rate exists. Because the offspring number has tail exponent <span class="m">b/α</span> (heavy for <span class="m">α</span> close to <span class="m">b</span>), the cluster-size distribution at <span class="m">n → 1</span> is a power law, which is the sense in which ETAS is critical.</p>
<h3>Resulting scaling laws</h3>
<p>A large mainshock has <span class="m">10<sup>α(m−m<sub>0</sub>)</sup></span> direct aftershocks, whose times follow the Omori kernel, so the mainshock-stacked rate is <span class="m">∼ t<sup>−p</sup></span> for <span class="m">c ≪ t ≪</span> the cluster duration. Secondary triggering renormalizes the apparent decay near <span class="m">n → 1</span>: Helmstetter and Sornette (2002) showed that the aftershock rate has a different effective exponent and crossover times in the supercritical, critical and subcritical regimes. Båth's law (largest aftershock about 1.2 magnitude units below the mainshock) emerges from <span class="m">α</span> and <span class="m">b</span>. The spatial kernel plus the cascade produces a clustered epicentre set whose correlation integral scales with an effective <span class="m">D<sub>2</sub> &lt; 2</span> between <span class="m">d(m<sub>0</sub>)</span> and the system size.</p>
<p class="warn">Measured <span class="m">D<sub>2</sub></span> depends on location error, catalog depth range, boundary effects and temporal clustering; Kagan (2007) argues that almost any value can be produced if these are not controlled. The 2.2 for shallow events refers to 3D hypocentres.</p>`,
sim: `<p>The branching representation is simulated exactly on a periodic square of side 1000 km over 3000 days. Background events: 2500, uniform in space and time. Every event has magnitude <span class="m">m = 2 − log<sub>10</sub>(u)/b</span> (<span class="m">b = 1</span>, truncated at <span class="m">m = 7.5</span>) and produces a Poisson number of children with mean <span class="m">K′ 10<sup>α(m−2)</sup></span>, <span class="m">α = 0.8</span>, with <span class="m">K′ = n(b − α)/b</span> so that the nominal branching ratio is the slider value <span class="m">n</span>. Delays are drawn from the Omori kernel by inversion (<span class="m">p = 1.2</span>, <span class="m">c = 0.01</span> day); positions from <span class="m">(1 + r²/d²)<sup>−1.5</sup></span> with <span class="m">d = 0.3 · 10<sup>0.5(m−2)</sup></span> km (rupture-length scaling). Children after day 3000 are discarded and the total is capped at 40000. Events appear in time order on the map and the magnitude–time plot. The three lower panels are measured on the finished catalog, without using the branching tree: (i) cumulative magnitude distribution with the Aki–Utsu maximum-likelihood <span class="m">b</span>; (ii) the aftershock rate stacked over all <span class="m">m ≥ 5</span> events (events within 20 km after each, log-binned), with a fitted slope over 0.1–30 days; (iii) the pair-correlation integral on a random sample of up to 3000 epicentres with a fit of <span class="m">D<sub>2</sub></span> over 0.3–60 km, against slope 2 for uniform points. The true triggered fraction, known here from the tree but unobservable in real data, is printed in the caption beside the nominal <span class="m">n</span>; with offspring tail exponent <span class="m">b/α = 1.25</span> and a truncated, finite catalog, realized fractions typically fall below nominal <span class="m">n</span>.</p>`,
caveats: `<p>Gutenberg–Richter is input to this model, so the panel only verifies the estimator; the stacked Omori slope and <span class="m">D<sub>2</sub></span> are outputs, but they are outputs of an assumed kernel and not data. The catalog is complete and error-free, which real catalogs are not: short-term aftershock incompleteness (missed events in the coda of large shocks) biases <span class="m">c</span> and <span class="m">p</span>, and mixing of cascades makes the stacked exponent differ from the kernel exponent. The 2D epicentre model cannot reproduce the 3D value 2.2 of real hypocentres. <span class="m">b</span> varies regionally and with stress and depth, and whether Gutenberg–Richter holds exactly at the largest magnitudes or is tapered is argued over (Kagan). Whether the Earth's crust is actually near <span class="m">n = 1</span> is contested: estimates of <span class="m">n</span> from catalogs depend on the cutoff magnitude, the choice of <span class="m">α</span>, and the treatment of undetected small events, which bias both apparent background rate and apparent clustering (Sornette and Werner 2005).</p>`,
frontier: `<p>Active directions are space–time ETAS with anisotropic kernels aligned with fault structure and with 3D geometry; Bayesian and neural-network fits that avoid the usual binned likelihood; the role of aseismic slip and fluids in triggering (swarms with no Omori decay); nearest-neighbour cluster analysis in space–time–magnitude (Zaliapin and Ben-Zion) which finds a bimodal distribution of nearest-neighbour distances separating clustered from background events; and the retrospective and prospective testing infrastructure (CSEP) in which ETAS variants remain the benchmark that physics-based models must beat.</p>`,
build: `<p>Download a regional earthquake catalog (for example, ComCat for a region with a good magnitude of completeness), estimate <span class="m">(μ, K, α, c, p)</span> by maximum likelihood on events above the completeness magnitude, and then simulate synthetic catalogs from the fit. Compare the synthetic and real stacked Omori curves, b-values, nearest-neighbour distance distributions and correlation integrals. The mismatch pattern (usually in the short-time completeness and in spatial anisotropy) tells you which part of the point-process model is wrong.</p>`
},
sources: [
 { t: "B. Gutenberg, C. F. Richter, Frequency of earthquakes in California, Bull. Seismol. Soc. Am. 34 (1944) 185–188." },
 { t: "Y. Ogata, Statistical models for earthquake occurrences and residual analysis for point processes, J. Amer. Statist. Assoc. 83 (1988) 9–27." },
 { t: "Y. Y. Kagan, L. Knopoff, Spatial distribution of earthquakes: the two-point correlation function, Geophys. J. R. Astron. Soc. 62 (1980) 303–320." },
 { t: "D. Sornette, M. J. Werner, Apparent clustering and apparent background earthquakes biased by undetected seismicity, J. Geophys. Res. 110 (2005) B09303.", u: "https://arxiv.org/abs/physics/0501049" },
 { t: "Y. Y. Kagan, Earthquake spatial distribution: the correlation dimension, Geophys. J. Int. 168 (2007) 1175–1194." },
 { t: "A. Helmstetter, D. Sornette, Subcritical and supercritical regimes in epidemic models of earthquake aftershocks, J. Geophys. Res. 107 (2002) 2237.", u: "https://arxiv.org/abs/cond-mat/0109318" }
],
controls: [
 { k: "n", label: "branching ratio n", min: 0.3, max: 0.95, step: 0.05, v: 0.8 }
],
sim: {
 init(S) {
  const R = S.rand, n = S.p.n, b = 1, al = 0.8, p = 1.2, c = 0.01, q = 1.5, m0 = 2, mmax = 7.5, T = 3000, L = 1000, B = 2500, cap = 40000;
  const Kp = n * (b - al) / b, ex = 1 / (p - 1);
  const t = new Float32Array(cap), x = new Float32Array(cap), y = new Float32Array(cap), m = new Float32Array(cap), par = new Int32Array(cap).fill(-1);
  let N = 0;
  const mag = () => { let v; do { v = m0 - Math.log10(1 - R()) / b; } while (v > mmax); return v; };
  const pois = lam => { if (lam > 30) return Math.max(0, Math.round(lam + Math.sqrt(lam) * S.U.gauss(R))); const e = Math.exp(-lam); let k = 0, pr = 1; do { k++; pr *= R(); } while (pr > e); return k - 1; };
  for (let i = 0; i < B; i++) { t[N] = R() * T; x[N] = R() * L; y[N] = R() * L; m[N] = mag(); N++; }
  for (let i = 0; i < N && N < cap; i++) {
   const k = pois(Kp * Math.pow(10, al * (m[i] - m0))), d = 0.3 * Math.pow(10, 0.5 * (m[i] - m0));
   for (let j = 0; j < k && N < cap; j++) {
    const tt = t[i] + c * (Math.pow(1 - R(), -ex) - 1); if (tt > T) continue;
    const r = d * Math.sqrt(Math.pow(1 - R(), -1 / (q - 1)) - 1), th = 6.2832 * R();
    t[N] = tt; x[N] = ((x[i] + r * Math.cos(th)) % L + L) % L; y[N] = ((y[i] + r * Math.sin(th)) % L + L) % L; m[N] = mag(); par[N] = i; N++;
   }
  }
  const idx = Array.from({ length: N }, (_, i) => i).sort((a, z) => t[a] - t[z]);
  let trig = 0; for (let i = 0; i < N; i++) if (par[i] >= 0) trig++;
  // Aki-Utsu b
  let sm = 0; for (let i = 0; i < N; i++) sm += m[i]; const bhat = Math.LOG10E / (sm / N - m0);
  // magnitude counts
  const mc = []; for (let v = m0; v <= 7.01; v += 0.25) { let k = 0; for (let i = 0; i < N; i++) if (m[i] >= v) k++; mc.push([v, k]); }
  // Omori stack
  const edges = []; for (let e = -2; e <= 2.01; e += 0.25) edges.push(Math.pow(10, e));
  const cnt = new Float64Array(edges.length - 1); let nm = 0;
  for (let i = 0; i < N; i++) if (m[i] >= 5) { nm++; for (let j = 0; j < N; j++) { const dt = t[j] - t[i]; if (dt <= edges[0] || dt >= edges[edges.length - 1]) continue; let dx = Math.abs(x[j] - x[i]), dy = Math.abs(y[j] - y[i]); if (dx > L / 2) dx = L - dx; if (dy > L / 2) dy = L - dy; if (dx * dx + dy * dy > 400) continue; let k = 0; while (edges[k + 1] < dt) k++; cnt[k]++; } }
  const om = []; for (let k = 0; k < cnt.length; k++) if (cnt[k] > 0 && nm > 0) { const tm = Math.sqrt(edges[k] * edges[k + 1]); om.push([tm, cnt[k] / (nm * (edges[k + 1] - edges[k]))]); }
  const omf = om.filter(o => o[0] >= 0.1 && o[0] <= 30), pOm = omf.length > 2 ? -S.U.slope(omf.map(o => Math.log(o[0])), omf.map(o => Math.log(o[1]))) : NaN;
  // sample for pair correlation
  const ns = Math.min(N, 3000), sel = new Int32Array(ns); for (let i = 0; i < ns; i++) sel[i] = N <= 3000 ? i : Math.floor(R() * N);
  const nb = 40, rlo = 0.03, rhi = 500, lr0 = Math.log(rlo), lr1 = Math.log(rhi), pc = new Float64Array(nb);
  Object.assign(S.data, { N, t, x, y, m, par, idx, n, trig, bhat, mc, om, pOm, nm, ns, sel, pc, nb, lr0, lr1, ia: 0, ja: 1, pairs: 0, shown: 0, L, T, b, c, p, m0, al });
  const sz = Math.round(Math.min(S.H * 0.5, S.W * 0.4)); S.data.sz = sz;
  const mk = (w, h) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; };
  S.data.mapc = mk(sz, sz); S.data.timc = mk(Math.round(S.W - sz - 70), sz);
  for (const cv of [S.data.mapc, S.data.timc]) { const g = cv.getContext('2d'); g.fillStyle = '#0f1016'; g.fillRect(0, 0, cv.width, cv.height); }
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, N = d.N;
  const per = Math.max(20, Math.ceil(N / 300));
  const mg = d.mapc.getContext('2d'), tg = d.timc.getContext('2d'), sz = d.sz, tw = d.timc.width;
  for (let k = 0; k < per && d.shown < N; k++, d.shown++) {
   const i = d.idx[d.shown], mm = d.m[i], big = mm >= 5;
   mg.fillStyle = big ? '#ff7a59' : (mm >= 4 ? '#f2d16b' : 'rgba(143,211,255,.55)');
   const r = 0.5 + 0.55 * (mm - 2); mg.beginPath(); mg.arc(d.x[i] / d.L * sz, sz - d.y[i] / d.L * sz, r, 0, 7); mg.fill();
   const tx = d.t[i] / d.T * tw, h = (mm - 2) / 5.6 * (sz - 4); tg.fillStyle = big ? '#ff7a59' : (mm >= 4 ? '#f2d16b' : 'rgba(143,211,255,.7)'); tg.fillRect(tx, sz - h - 2, 1, Math.max(1, h));
  }
  // pair counts
  const t0 = performance.now(); const { sel, x, y, ns, pc, nb, lr0, lr1, L } = d; const kf = nb / (lr1 - lr0);
  while (d.ia < ns - 1 && performance.now() - t0 < 5) {
   const a = sel[d.ia], ax = x[a], ay = y[a];
   for (let j = d.ia + 1; j < ns; j++) { const bb = sel[j]; let dx = Math.abs(x[bb] - ax), dy = Math.abs(y[bb] - ay); if (dx > L / 2) dx = L - dx; if (dy > L / 2) dy = L - dy; const r2 = dx * dx + dy * dy; if (r2 <= 0) continue; const kk = Math.floor((0.5 * Math.log(r2) - lr0) * kf); if (kk >= nb) continue; pc[kk < 0 ? 0 : kk]++; }
   d.ia++;
  }
  const doneP = d.ia >= ns - 1;
  // C(r)
  const cum = []; let run = 0; for (let k = 0; k < nb; k++) { run += pc[k]; cum.push(run); }
  const pts = []; for (let k = 0; k < nb; k++) { const lr = lr0 + (k + 1) * (lr1 - lr0) / nb; if (cum[k] > 0) pts.push([lr, Math.log(cum[k])]); }
  const fit = pts.filter(q => q[0] >= Math.log(1) && q[0] <= Math.log(100));
  const D2 = fit.length > 3 ? U.slope(fit.map(q => q[0]), fit.map(q => q[1])) : NaN;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const ox = 16, oy = 14;
  ctx.drawImage(d.mapc, ox, oy); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.strokeRect(ox + .5, oy + .5, sz, sz);
  U.text(ctx, 'epicentres, 1000 km torus', ox + 4, oy + sz + 14, { size: 10, color: '#99a' });
  const tx0 = ox + sz + 50; ctx.drawImage(d.timc, tx0, oy); ctx.strokeRect(tx0 + .5, oy + .5, tw, sz);
  U.text(ctx, 'magnitude 2 to 7.6 against time (0 to 3000 days); orange M ≥ 5, yellow M ≥ 4', tx0 + 4, oy + sz + 14, { size: 10, color: '#99a' });
  U.text(ctx, `${d.shown} events, day ${(d.t[d.idx[Math.max(0, d.shown - 1)]]).toFixed(0)}`, tx0 + tw - 4, oy + 14, { size: 11, align: 'right', color: '#ccd' });
  const by = oy + sz + 52, bh = S.H - by - 56, pw = (S.W - 3 * 70) / 3;
  // GR
  const x1 = 56; const P1 = U.plot(ctx, x1, by, pw, bh, [2, 7.4], [0, Math.log10(N) + 0.2], { xl: 'magnitude m (2 to 7.4)', yl: 'log₁₀ N(≥ m)', title: 'Gutenberg–Richter' });
  ctx.fillStyle = '#8fd3ff'; for (const [v, k] of d.mc) if (k > 0) ctx.fillRect(P1.X(v) - 2, P1.Y(Math.log10(k)) - 2, 4, 4);
  ctx.save(); ctx.beginPath(); ctx.rect(x1, by, pw, bh); ctx.clip(); ctx.setLineDash([4, 4]); ctx.strokeStyle = '#ff7a59'; ctx.beginPath(); ctx.moveTo(P1.X(2), P1.Y(Math.log10(N))); ctx.lineTo(P1.X(7.4), P1.Y(Math.log10(N) - d.b * 5.4)); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  // Omori
  const x2 = x1 + pw + 70; const P2 = U.plot(ctx, x2, by, pw, bh, [-2, 2], [Math.log10(Math.max(1e-6, Math.min(...d.om.map(o => o[1])))) - 0.3, Math.log10(Math.max(...d.om.map(o => o[1]))) + 0.3], { xl: 'log₁₀ days after M ≥ 5 (−2 to 2)', yl: 'log₁₀ rate / day', title: 'stacked Omori decay' });
  ctx.fillStyle = '#b6f08a'; for (const [tm, r] of d.om) ctx.fillRect(P2.X(Math.log10(tm)) - 2, P2.Y(Math.log10(r)) - 2, 4, 4);
  const o1 = d.om.find(o => o[0] >= 0.1); if (o1) { ctx.save(); ctx.beginPath(); ctx.rect(x2, by, pw, bh); ctx.clip(); ctx.setLineDash([4, 4]); ctx.strokeStyle = '#ff7a59'; ctx.beginPath(); ctx.moveTo(P2.X(-1), P2.Y(Math.log10(o1[1]))); ctx.lineTo(P2.X(2), P2.Y(Math.log10(o1[1]) - d.p * 3)); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
  // C(r)
  const x3 = x2 + pw + 70; const ymin = pts.length ? pts[0][1] : 0, ymax = pts.length ? pts[pts.length - 1][1] : 1;
  const P3 = U.plot(ctx, x3, by, pw, bh, [lr0 / 2.3026, lr1 / 2.3026], [ymin / 2.3026 - 0.2, ymax / 2.3026 + 0.2], { xl: 'log₁₀ r, km (−1.5 to 2.7)', yl: 'log₁₀ pair count C(r)', title: 'correlation integral' });
  ctx.fillStyle = '#f2d16b'; for (const q of pts) ctx.fillRect(P3.X(q[0] / 2.3026) - 2, P3.Y(q[1] / 2.3026) - 2, 4, 4);
  if (pts.length) { ctx.save(); ctx.beginPath(); ctx.rect(x3, by, pw, bh); ctx.clip(); ctx.setLineDash([4, 4]); ctx.strokeStyle = '#999'; const qa = pts.find(q => q[0] >= Math.log(1)) || pts[0]; ctx.beginPath(); ctx.moveTo(P3.X(qa[0] / 2.3026), P3.Y(qa[1] / 2.3026)); ctx.lineTo(P3.X(Math.log(100) / 2.3026), P3.Y((qa[1] + 2 * (Math.log(100) - qa[0])) / 2.3026)); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
  const ty = S.H - 20;
  U.text(ctx, `b = ${d.bhat.toFixed(2)} (input 1)`, x1, ty, { size: 11, color: '#8fd3ff' });
  U.text(ctx, `stacked p = ${isNaN(d.pOm) ? '-' : d.pOm.toFixed(2)} (kernel 1.2; dashed)`, x2, ty, { size: 11, color: '#b6f08a' });
  U.text(ctx, `D₂ = ${isNaN(D2) ? '-' : D2.toFixed(2)} (uniform: 2; dashed)`, x3, ty, { size: 11, color: '#f2d16b' });
  S.say(`ETAS, nominal n = ${d.n}: ${d.N} events, triggered fraction ${(d.trig / d.N).toFixed(2)}; Aki b = ${d.bhat.toFixed(3)}; stacked aftershock slope p = ${isNaN(d.pOm) ? 'n/a' : d.pOm.toFixed(2)} (kernel 1.2); epicentre correlation exponent D2 = ${isNaN(D2) ? 'n/a' : D2.toFixed(2)} from ${(ns => ns * (ns - 1) / 2)(d.ns).toExponential(1)} pairs (${doneP ? 'complete' : 'counting'}).`);
  if (d.shown >= N && doneP) return false;
 }
}
});
