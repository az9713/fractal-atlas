ATLAS.topic({
id: "14.4",
title: "A coffee spill on a paper towel",
hook: "Let a drop of coffee soak into a paper towel and the wet edge is not a smooth line but a rough, tide-marked front. Its roughness has a scaling exponent that experiments and a pinning model both put near 0.6 to 0.8.",
status: "mixed",
statusNote: "Self-affine roughening of imbibition fronts in paper and other porous media is well established experimentally; the exponent depends on the system and flow regime, and the main theoretical candidates (directed-percolation depinning, KPZ with quenched noise) give different values.",
verdict: { answer: "partly", text: "The wet front is a self-affine line over about one to two decades of length (millimetres to centimetres in paper), with a roughness exponent reported around 0.6–0.8; the local dimension of such a front is 2 minus the exponent, about 1.2–1.4. It is a rough front with a power law over a limited range, not a fractal in the sense of having one dimension at all scales." },
dim: { value: 1.37, lo: 1.2, hi: 1.4, approx: true, text: "Local box dimension 2 − α of the wet front for roughness exponent α ≈ 0.6–0.8; applies only inside the scaling window, and equals 1 at large scale." },
tags: ["imbibition", "capillary", "rough front", "depinning", "directed percolation"],
kin: ["14.2", "14.3", "3.3", "3.6"],
sections: {
plain: `<p>When coffee soaks into a paper towel, the wet boundary advances. Look at the edge closely and it is not smooth: it has bumps and hollows of all sizes, because paper is a random mesh of fibres and the liquid advances faster through open pores and is held back where fibres are dense. If you let the stain keep spreading, the edge leaves tide-marks like a series of contour lines.</p>
<p>Physicists model such an edge as a line moving through a random medium. Two forces compete: the surface tension of the liquid tries to straighten the front, and the random pinning by the fibres bends it. The result, over a finite range of lengths, is a front whose sideways wandering grows as a power of the length, with a roughness exponent between about 0.6 and 0.8 in experiments on paper. The larger the exponent, the rougher the edge.</p>
<p>The animation lets you compare two models. In "paper", each spot of the front has random thresholds and the front always advances at the easiest allowed place: this "extremal pinning" model has a roughness exponent near 0.63 (a number derived from the theory of directed percolation). In "smooth medium", the front advances by random ballistic deposition, which has no quenched disorder and a different exponent, ½. Switch between them and watch both the picture and the measured number change.</p>
<p>What makes this more than a curiosity is that the same family of models describes cracks, domain walls in magnets and flux lines in superconductors. As for being fractal: the edge is a self-affine curve with a limited scaling range, a different thing from an object with a single dimension at all scales.</p>`,
claim: `<p>Imbibition fronts in paper and other disordered porous media are self-affine, with roughness exponent <span class="m">α</span> in the range of about 0.6–0.8 depending on the system and the flow regime. Models with quenched pinning (directed-percolation depinning, <span class="m">α = ν<sub>⊥</sub>/ν<sub>∥</sub> ≈ 0.63</span>) and with thermal-type noise (KPZ, <span class="m">α = 1/2</span>) give different predictions; which one applies depends on the regime.</p>`,
math: `<h3>Washburn law and front roughness</h3>
<p>In a capillary of radius <span class="m">r</span>, fluid with surface tension <span class="m">γ</span>, viscosity <span class="m">μ</span> and contact angle <span class="m">θ</span> penetrates to a depth <span class="m">z(t)</span> with <span class="m">z² = (γ r cos θ/(2μ)) t</span> (Lucas–Washburn): the mean front advances as <span class="m">√t</span>. This describes the average motion. The roughness describes the fluctuations about it.</p>
<p>Define the front <span class="m">h(x,t)</span> and its roughness exponent by</p>
<div class="eq">w(ℓ) = ⟨(h(x+ℓ) − h(x))²⟩<sup>1/2</sup> ∝ ℓ<sup>α</sup>   (ℓ below the correlation length),   W(L,t) ∼ t<sup>β</sup> before saturation.</div>
<h3>Directed percolation depinning (Tang–Leschhorn)</h3>
<p>In the Tang–Leschhorn model the front is a height profile <span class="m">h<sub>i</sub></span>, each cell <span class="m">(i, h)</span> carries a quenched random number <span class="m">η(i,h)</span>, the constraint <span class="m">|h<sub>i</sub> − h<sub>i±1</sub>| ≤ 1</span> encodes surface tension, and at each step the site with the lowest <span class="m">η</span> advances (Sneppen's version of the rule; neighbours left more than one unit behind are dragged forward). At the pinning threshold the interface is bounded by a directed percolation cluster, and its roughness exponent is a ratio of DP correlation exponents:</p>
<div class="eq">α = ν<sub>⊥</sub>/ν<sub>∥</sub> ≈ 1.097/1.734 ≈ 0.633  (1+1 dimensions).</div>
<p>Because the dynamics depends only on the <i>ranking</i> of the random numbers, the strength of the disorder does not matter; only the structure of the medium does.</p>
<h3>KPZ</h3>
<p>If the medium is effectively uncorrelated noise with a nonlinear growth law, the 1D front is in the KPZ class with <span class="m">α = 1/2</span> (plate 14.3 and plate 3.6). Ballistic deposition, where a particle sticks at the highest of its neighbours' heights, belongs to this class.</p>
<p class="emp"><b>Empirical status.</b> Buldyrev et al. (Phys. Rev. A 45, 1992) studied the roughening of interfaces in porous media experimentally and with a pinning model, reporting anomalous roughening. Horváth, Family and Vicsek (J. Phys. A 24, 1991) studied interfaces in two-phase flow in porous media. The review by Alava, Dubé and Rost (Adv. Phys. 53, 2004) collects the experiments and models and shows that the measured roughness exponents of imbibition fronts range from about 0.5 to 0.8, with the value depending on the experiment and on the flow rate.</p>`,
sim: `<p>The front lives on a periodic lattice of <span class="m">L</span> columns with integer heights. <b>Paper (pinned)</b> mode implements the Tang–Leschhorn extremal rule above: the random number of cell <span class="m">(i,h)</span> is a hash of <span class="m">(i, h, seed)</span>, at each step the site with the smallest current random number advances by one, and any neighbour left more than one unit behind is dragged forward (with a fresh random number), recursively. <b>Smooth medium (KPZ)</b> mode uses ballistic deposition: pick a random column, set its height to the maximum of its height plus one and its neighbours' heights.</p>
<p>The wet region is the brown area below the front, dry paper above. Faint contour lines show older positions of the front, like coffee tide-marks. Each frame performs 3 sweeps' worth of steps; every few frames the structure function <span class="m">w(ℓ)</span> is computed over lengths 4 to 64 and its log-log slope printed against the theory value. Lattice units; no capillary physics (Washburn law) is simulated, only the front roughness.</p>`,
caveats: `<p>The models reproduce the roughness exponent only qualitatively for any real paper, whose fibre network, absorption, evaporation and gravity add further effects (and a crossover from a rough to a smooth front at long times in some experiments). The measured exponent of the model fluctuates with the finite lattice and short window. Both extremal and ballistic models are idealisations; real imbibition is driven, not at threshold.</p>`,
uses: `<p>Wicking in paper is used in paper chromatography, lateral-flow tests (such as pregnancy tests) and paper-based microfluidic diagnostics (Martinez et al. 2007), designed using the Lucas–Washburn law. The fractal-like roughness of the front is not used in these designs. The roughness exponent itself has no established practical application beyond testing theories of disordered growth.</p>`,
frontier: `<p>Recent work revisits imbibition in paper with high-speed imaging, studies the transition between pinned and viscous regimes, and compares the roughness with quenched KPZ and its generalisations; paper-based microfluidics motivates better models of the wetting front.</p>`,
build: `<p>Drop dyed water on a roll of paper towel from a pipette, photograph the stain with a ruler every five seconds, extract the front, and compute its structure function. Do the same on cardboard and on filter paper, and compare exponents. You will quickly see that the measured number is not a constant of nature.</p>`
},
sources: [
 { t: "K. Sneppen, Self-organized pinning and interface growth in a random medium, Phys. Rev. Lett. 69 (1992) 3539–3542.", u: "https://doi.org/10.1103/PhysRevLett.69.3539" },
 { t: "L.-H. Tang, H. Leschhorn, Pinning by directed percolation, Phys. Rev. A 45 (1992) R8309–R8312.", u: "https://doi.org/10.1103/PhysRevA.45.R8309" },
 { t: "S. V. Buldyrev, A.-L. Barabási, F. Caserta, S. Havlin, H. E. Stanley, T. Vicsek, Anomalous interface roughening in porous media: experiment and model, Phys. Rev. A 45 (1992) R8313–R8316.", u: "https://doi.org/10.1103/PhysRevA.45.R8313" },
 { t: "V. K. Horváth, F. Family, T. Vicsek, Dynamic scaling of the interface in two-phase viscous flows in porous media, J. Phys. A 24 (1991) L25–L29." },
 { t: "M. Alava, M. Dubé, M. Rost, Imbibition in disordered media, Adv. Phys. 53 (2004) 83–175.", u: "https://doi.org/10.1080/00018730410001687363" },
 { t: "E. W. Washburn, The dynamics of capillary flow, Phys. Rev. 17 (1921) 273–283.", u: "https://doi.org/10.1103/PhysRev.17.273" },
 { t: "A. W. Martinez, S. T. Phillips, M. J. Butte, G. M. Whitesides, Patterned paper as a platform for inexpensive, low-volume, portable bioassays, Angew. Chem. Int. Ed. 46 (2007) 1318–1320.", u: "https://doi.org/10.1002/anie.200603817" }
],
controls: [
 { k: "model", label: "Medium", options: ["Paper (pinned)", "Smooth medium (KPZ)"], v: "Paper (pinned)" },
 { k: "L", label: "Lattice width", min: 128, max: 512, step: 128, v: 256 }
],
sim: {
 init(S) {
  const L = S.p.L, d = S.data; d.L = L; d.h = new Int32Array(L); d.seed = (S.rand() * 1e9) | 0; d.snap = []; d.lastSnap = 0; d.fit = null; d.mean = 0; d.pinned = S.p.model.startsWith('Paper');
  d.eta = (i, h) => { let x = (Math.imul(i + 1, 73856093) ^ Math.imul(h + 7, 19349663) ^ d.seed) | 0; x = Math.imul(x ^ (x >>> 15), 0x85ebca6b); x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35); x ^= x >>> 16; return (x >>> 0) / 4294967296; };
  d.cur = new Float64Array(L); for (let i = 0; i < L; i++) d.cur[i] = d.eta(i, 0);
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, L = d.L, h = d.h, steps = d.pinned ? 120 : 400;
  if (d.pinned) {
   for (let s = 0; s < steps; s++) {
    let bi = 0, bv = 2;
    for (let i = 0; i < L; i++) if (d.cur[i] < bv) { bv = d.cur[i]; bi = i; }
    const st = [bi]; h[bi]++; d.cur[bi] = d.eta(bi, h[bi]);
    while (st.length) { const i = st.pop(); for (const j of [(i - 1 + L) % L, (i + 1) % L]) if (h[i] - h[j] > 1) { h[j]++; d.cur[j] = d.eta(j, h[j]); st.push(j); } }
   }
  } else {
   for (let s = 0; s < steps; s++) { const i = (S.rand() * L) | 0; h[i] = Math.max(h[i] + 1, h[(i - 1 + L) % L], h[(i + 1) % L]); }
  }
  let m = 0; for (let i = 0; i < L; i++) m += h[i]; m /= L; d.mean = m;
  if (m - d.lastSnap >= 8 || d.snap.length === 0) { d.snap.push(Int32Array.from(h)); d.lastSnap = m; if (d.snap.length > 40) d.snap.shift(); }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gx = 20, gw = W - 40, gy = 38, gh = H * 0.5, yb = gy + gh * 0.55, sc = Math.min(5, 3 * 28 / Math.max(10, 28));
  ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
  ctx.fillStyle = '#e8dfc9'; ctx.fillRect(gx, gy, gw, gh);
  ctx.beginPath(); ctx.moveTo(gx, gy + gh); for (let i = 0; i <= L; i++) ctx.lineTo(gx + i / L * gw, yb - (h[i % L] - m) * sc); ctx.lineTo(gx + gw, gy + gh); ctx.closePath(); ctx.fillStyle = '#7a4a24'; ctx.fill();
  ctx.lineWidth = 1; for (const sn of d.snap) { ctx.beginPath(); for (let i = 0; i <= L; i++) ctx.lineTo(gx + i / L * gw, yb - (sn[i % L] - m) * sc); ctx.strokeStyle = 'rgba(40,20,5,.45)'; ctx.stroke(); }
  ctx.beginPath(); for (let i = 0; i <= L; i++) i ? ctx.lineTo(gx + i / L * gw, yb - (h[i % L] - m) * sc) : ctx.moveTo(gx, yb - (h[0] - m) * sc); ctx.strokeStyle = '#2a1405'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.strokeRect(gx + .5, gy + .5, gw, gh);
  U.text(ctx, 'Wet front (brown below) in a random medium; faint lines are earlier positions of the front', gx, gy - 10);
  if (S.n % 5 === 0 || !d.fit) {
   const sx = [], sy = []; for (const l of [4, 6, 8, 12, 16, 24, 32, 48, 64]) { let tot = 0; for (let i = 0; i < L; i++) tot += (h[(i + l) % L] - h[i]) ** 2; sx.push(Math.log(l)); sy.push(Math.log(Math.sqrt(tot / L) + 1e-9)); }
   let w2 = 0; for (let i = 0; i < L; i++) w2 += (h[i] - m) ** 2;
   d.fit = { sx, sy, a: U.slope(sx, sy), W: Math.sqrt(w2 / L) };
  }
  const f = d.fit, py = gy + gh + 52, ph = H - py - 46, pw = Math.min(W * 0.42, 460);
  const P = U.plot(ctx, 70, py, pw, ph, [Math.log(3), Math.log(80)], [Math.min(...f.sy) - 0.2, Math.max(...f.sy) + 0.2], { xl: 'log(length along the front)', yl: 'log(height difference)', title: 'Roughness of the wet front' });
  ctx.fillStyle = '#ffd36b'; f.sx.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(f.sy[i]), 3.5, 0, 7); ctx.fill(); });
  const mx = f.sx.reduce((s, v) => s + v) / f.sx.length, my = f.sy.reduce((s, v) => s + v) / f.sy.length; ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(P.X(f.sx[0]), P.Y(my + f.a * (f.sx[0] - mx))); ctx.lineTo(P.X(f.sx[8]), P.Y(my + f.a * (f.sx[8] - mx))); ctx.stroke();
  const th = d.pinned ? 0.63 : 0.5;
  U.text(ctx, 'measured roughness exponent  α = ' + f.a.toFixed(2), 70 + pw + 30, py + 36, { size: 17, color: '#8fd3ff' });
  U.text(ctx, 'model theory: ' + th.toFixed(2) + (d.pinned ? '  (directed-percolation depinning)' : '  (KPZ class)'), 70 + pw + 30, py + 64);
  U.text(ctx, 'experiments in paper: about 0.6 to 0.8', 70 + pw + 30, py + 90, { color: 'rgba(255,255,255,.65)', size: 12 });
  U.text(ctx, 'front width ' + f.W.toFixed(1) + ' sites,  mean height ' + m.toFixed(0), 70 + pw + 30, py + 116, { color: 'rgba(255,255,255,.65)', size: 12 });
  S.say('Measured roughness exponent ' + f.a.toFixed(2) + ' (model theory ' + th.toFixed(2) + '; reported for paper imbibition about 0.6 to 0.8). Local dimension 2 minus exponent = ' + (2 - f.a).toFixed(2) + ' within the scaling window only. Pinning model, no capillary physics.');
 }
}
});
