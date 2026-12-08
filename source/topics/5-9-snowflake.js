ATLAS.topic({
id: "5.9",
title: "Snow crystals and the limits of 'fractal'",
hook: "A stellar dendrite looks like a fractal: a six-armed star with side branches, and side branches on those. It is not self-similar. Arm widths and branch spacings are set by physical lengths (the diffusion length, the surface-attachment kinetics, anisotropy) and do not scale with the crystal. Reiter (2005) and Gravner and Griffeath (2008, 2009) reproduce real morphologies with local cellular rules that contain no scale-free mechanism.",
status: "empirical",
statusNote: "Cellular models reproduce observed morphologies qualitatively and Gravner–Griffeath show quantitative agreement with some laboratory crystals; dendritic growth theory (Ivantsov, solvability) is established for the isolated tip but there is no theorem that a snowflake is a fractal of any dimension, and the evidence is against it.",
dim: null,
tags: ["snow crystals", "dendrites", "cellular automata", "Reiter model", "anisotropy", "Mullins–Sekerka"],
kin: ["3.2", "5.3", "1.4", "6.9"],
sections: {
claim: `<p>Snow crystals grow from supersaturated water vapour; Nakaya (1938) mapped their habit as a function of temperature and supersaturation: plates near −2 °C, needles near −5 °C, plates again near −15 °C and thin dendrites at high supersaturation, columns near −8 °C. The branched shapes are produced by the Mullins–Sekerka instability of a diffusion-limited growth front together with crystalline anisotropy (faceting) and surface-attachment kinetics that depend on the facet. The reader should resist the temptation to apply the DLA picture (plate 3.2) literally. In DLA, noise at the smallest scale and the absence of any length scale produce a fractal. In a snowflake, anisotropy selects a stable tip with a definite radius and velocity (<span class="m">ρ<sup>2</sup>v</span> fixed for given supersaturation), so arm widths are not scale-free, and the side-branches are periodic in time, not hierarchical.</p>`,
math: `<h3>Free-boundary problem</h3>
<p>Let u be the vapour density. In the quasi-static limit <span class="m">∇²u = 0</span> outside the crystal; at the surface the Gibbs–Thomson and kinetic conditions give <span class="m">u<sub>s</sub> = u<sub>sat</sub>(1 + d<sub>0</sub>(θ)κ) + (v<sub>n</sub>/v<sub>kin</sub>(θ))</span> with κ the curvature and the growth law <span class="m">v<sub>n</sub> ∝ ∂<sub>n</sub>u</span>. Without surface tension the problem is ill-posed (Laplacian growth, plate 4.10); with it and without anisotropy the pattern is a tip-splitting 'seaweed', with anisotropy a steady needle crystal.</p>
<p class="thm"><b>Ivantsov (1947).</b> A parabolic (paraboloidal in 3D) tip of radius ρ advancing at constant speed v in a supersaturated medium is an exact steady solution of the diffusion problem with Péclet number <span class="m">P = vρ/(2D)</span> and the Ivantsov relation <span class="m">Δ = P e<sup>P</sup> E<sub>1</sub>(P)</span> (2D) between supersaturation Δ and P. It fixes the product vρ but not each separately.</p>
<p class="conj"><b>Solvability (Langer; Kessler, Koplik, Levine; Ben-Jacob et al., 1983–86).</b> Capillary anisotropy selects a unique steady tip: <span class="m">ρ<sup>2</sup>v = 2Dd<sub>0</sub>/σ*(ε)</span>, with σ* depending on the anisotropy strength. The result is established by matched asymptotics in the small-anisotropy limit (and treated as proven in the physics literature); the full nonlinear existence of the selected tip is supported numerically (e.g., phase-field simulations).</p>
<h3>Cellular models on the hexagonal lattice</h3>
<p>Reiter's (2005) model uses three constants: a background vapour level β, a diffusion weight α, and a vapour source γ. Let <span class="m">s<sub>t</sub>(x) ≥ 0</span> be the water content of cell x on the triangular lattice. A cell is <i>frozen</i> if <span class="m">s ≥ 1</span> and <i>receptive</i> if it is frozen or has a frozen neighbour. Split <span class="m">s = u + v</span> with <span class="m">u = 0, v = s + γ</span> in receptive cells and <span class="m">u = s, v = 0</span> elsewhere; then</p>
<div class="eq">s<sub>t+1</sub>(x) = v(x) + u(x) + (α/2)[ ū(x) − u(x) ], &nbsp; ū(x) = (1/6) Σ<sub>y∼x</sub> u(y),</div>
<p>with s ≡ β at the outer boundary and initially s = β except <span class="m">s = 1</span> at the seed. The receptive/non-receptive split is the discrete analogue of 'boundary-layer water does not diffuse'. In the Gravner–Griffeath models the cell holds four variables (frozen mass, quasi-liquid layer, boundary mass, vapour) and the rules incorporate attachment, melting, and facet-dependent kinetics; they use a three-dimensional hexagonal prism lattice and reproduce plates, columns with hollows, and branched dendrites, parametrised from temperature and supersaturation.</p>
<h3>What is measured on a snowflake</h3>
<p>If the structure were a mass fractal, then N(&lt;r) would be a power law with a constant local slope. In a dendritic snow crystal the arms have a thickness fixed by the growth conditions and the central part is a solid plate (local slope 2), so the local slope decreases from 2 toward 1 along an arm and the dimension is scale dependent. Some authors have reported box-counting dimensions from photographs (values near 1.7–2); these depend on the range chosen, as in plate 5.5.</p>`,
sim: `<p>The simulation implements the Reiter model (not the Gravner–Griffeath model, which has substantially more state per cell and would not fit the frame budget at useful size). Cells (i, j) are on a 261×261 axial-coordinate array of the triangular lattice (six neighbours (±1,0), (0,±1), (1,−1), (−1,1)). α = 1 is fixed; β and γ are controlled. Each frame advances a few steps over the square window around the crystal enlarged by 15 cells, holding s = β outside it. Pixels are drawn at the true hexagonal positions (2 pixels per lattice unit) and coloured by freezing time. The right panel plots log N(&lt;r) (frozen cells within hexagonal distance r of the seed) against log r with reference slopes 2 and 1.71, and the local slope over successive octaves is printed: if the crystal were a scale-free fractal the three slopes would agree; for plates they are 2 and for dendrites they decrease outward without converging. The run stops when the crystal reaches the 120-cell radius. The model has no temperature, no facets (anisotropy comes from the hexagonal lattice only) and no three-dimensionality; mapping (β, γ) to atmospheric conditions is not attempted.</p>`,
caveats: `<p>Status: empirical. The cellular models are phenomenological: Reiter's parameters are not derived from measured attachment coefficients, and Gravner and Griffeath fit theirs to the morphology diagram. Libbrecht's work shows that crystal growth depends on surface physics (the attachment coefficients and their temperature dependence) that is not fully understood, so the cellular models are tests of mechanism, not first-principles predictions. The 'fractal dimension of a snowflake' appears in the literature (typically for photographs of dendrites, 1.7–2.0) but has no stable meaning given the finite number of branching levels (2–3) and the physical length scales; I did not verify any specific published value.</p>`,
frontier: `<p>Open questions are the surface physics (a quasi-liquid layer on ice facets; the temperature dependence of the attachment kinetics that makes the morphology diagram have its 'sawtooth' dependence on temperature), the origin of the hollow columns and the branching transitions, and the symmetry of real crystals (why six arms look alike when growth is controlled by local conditions that are nearly the same across the crystal). Phase-field models with anisotropic kinetics are used for the quantitative comparison with the Libbrecht laboratory data.</p>`,
build: `<p>Add temperature and supersaturation dependence to the attachment coefficient (a different coefficient for basal and prismatic facets) using a phase-field or a Reiter-type model with two α-values, and map out the (β, γ) plane. Count arms, arm widths and side-branch spacing against the distance from the seed to show quantitatively which of them scale with the crystal and which do not.</p>`
},
sources: [
 { t: "C. Reiter, A local cellular model for snow crystal growth, Chaos Solitons Fractals 23 (2005) 1111–1119." },
 { t: "J. Gravner, D. Griffeath, Modeling snow-crystal growth II: a mesoscopic lattice map with plausible dynamics, Physica D 237 (2008) 385–404." },
 { t: "J. Gravner, D. Griffeath, Modeling snow crystal growth: a three-dimensional mesoscopic approach, Phys. Rev. E 79 (2009) 011601.", u: "https://doi.org/10.1103/PhysRevE.79.011601" },
 { t: "J. Gravner, D. Griffeath, Modeling snow crystal growth III: three-dimensional snowfakes (preprint), arXiv:0711.4020.", u: "https://arxiv.org/abs/0711.4020" },
 { t: "K. G. Libbrecht, The physics of snow crystals, Rep. Prog. Phys. 68 (2005) 855–895.", u: "https://doi.org/10.1088/0034-4885/68/4/R03" },
 { t: "U. Nakaya, Snow Crystals: Natural and Artificial, Harvard University Press (1954)." }
],
controls: [
 { k: "b", label: "background vapour β", min: 0.3, max: 0.9, step: 0.05, v: 0.4 },
 { k: "g", label: "vapour source γ", options: ["0", "0.0001", "0.001", "0.003"], v: "0.001" }
],
sim: {
 init(S) {
  const W = 261, c = 130, beta = S.p.b, gam = +S.p.g, s = new Float32Array(W * W).fill(beta), s2 = new Float32Array(W * W), fz = new Uint8Array(W * W), u = new Float32Array(W * W), v = new Float32Array(W * W);
  const BW = 640, BH = 520, buf = S.U.buffer(BW, BH); for (let i = 0; i < BW * BH; i++) buf.set(i, 15, 16, 22);
  const k0 = c + W * c; s[k0] = 1; fz[k0] = 1;
  Object.assign(S.data, { W, c, beta, gam, s, s2, fz, u, v, buf, BW, BH, rad: new Int32Array(200), rr: 3, t: 0, N: 1, rmax: 0, done: false });
  S.data.paint = (i, j, col) => { const x = Math.round(BW / 2 + 2 * ((i - c) + (j - c) / 2)), y = Math.round(BH / 2 + 1.732 * (j - c)); for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { const X = x + a, Y = y + b; if (X >= 0 && X < BW && Y >= 0 && Y < BH) buf.set(Y * BW + X, col[0], col[1], col[2]); } };
  S.data.paint(c, c, [255, 255, 255]); S.data.rad[0] = 1;
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, W = d.W, c = d.c, s = d.s, fz = d.fz, u = d.u, v = d.v, s2 = d.s2, al = 1, g = d.gam, beta = d.beta;
  const t0 = performance.now();
  while (!d.done && performance.now() - t0 < 8) {
   const lo = Math.max(1, c - d.rr - 15), hi = Math.min(W - 2, c + d.rr + 15);
   for (let j = lo - 1; j <= hi + 1; j++) for (let i = lo - 1; i <= hi + 1; i++) { const k = i + W * j; const rec = fz[k] || fz[k + 1] || fz[k - 1] || fz[k + W] || fz[k - W] || fz[k + 1 - W] || fz[k - 1 + W]; if (rec) { u[k] = 0; v[k] = s[k] + g; } else { u[k] = s[k]; v[k] = 0; } }
   for (let j = lo; j <= hi; j++) for (let i = lo; i <= hi; i++) { const k = i + W * j; const ub = (u[k + 1] + u[k - 1] + u[k + W] + u[k - W] + u[k + 1 - W] + u[k - 1 + W]) / 6; const n = v[k] + u[k] + 0.5 * al * (ub - u[k]); s2[k] = n; }
   let rm = d.rmax;
   for (let j = lo; j <= hi; j++) for (let i = lo; i <= hi; i++) { const k = i + W * j; s[k] = s2[k]; if (!fz[k] && s[k] >= 1) { fz[k] = 1; d.N++; const di = i - c, dj = j - c, r = Math.max(Math.abs(di), Math.abs(dj), Math.abs(di + dj)); d.rad[Math.min(199, r)]++; if (r > rm) rm = r; d.paint(i, j, U.cmap('ice', 0.25 + 0.75 * Math.min(1, d.t / 3000))); } }
   d.rmax = rm; d.rr = rm; d.t++;
   // boundary of window held at beta
   for (let q = lo - 1; q <= hi + 1; q++) { s[q + W * (lo - 1)] = beta; s[q + W * (hi + 1)] = beta; s[lo - 1 + W * q] = beta; s[hi + 1 + W * q] = beta; }
   if (rm >= 110) d.done = true;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const bw = Math.min(S.W * 0.55, (S.H - 16) * d.BW / d.BH), bh = bw * d.BH / d.BW; d.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, 0, 0, d.BW, d.BH, 8, 8, bw, bh); ctx.imageSmoothingEnabled = true;
  const px = bw + 70, pw = S.W - px - 14, ph = Math.min(S.H * 0.55, 330);
  const P = U.plot(ctx, px, 26, pw, ph, [0, 2.2], [0, 4.4], { xl: 'log₁₀ r (hex distance)', yl: 'log₁₀ N(<r)', title: 'mass inside radius r' });
  const cum = []; let a = 0; for (let r = 0; r < 200; r++) { a += d.rad[r]; cum.push(a); }
  const xs = [], ys = []; for (let r = 1; r <= Math.max(1, d.rmax); r++) { xs.push(Math.log10(r)); ys.push(Math.log10(cum[r])); }
  ctx.strokeStyle = '#fff'; ctx.beginPath(); xs.forEach((x, i) => { i ? ctx.lineTo(P.X(x), P.Y(ys[i])) : ctx.moveTo(P.X(x), P.Y(ys[i])); }); ctx.stroke();
  for (const [dd, col] of [[2, '#8fd3ff'], [1.71, '#ffb070']]) { ctx.setLineDash([4, 4]); ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(0)); ctx.lineTo(P.X(2.2), P.Y(dd * 2.2)); ctx.stroke(); ctx.setLineDash([]); }
  U.text(ctx, 'slope 2', P.X(1.5), P.Y(3.0) - 8, { size: 10, color: '#8fd3ff' }); U.text(ctx, 'slope 1.71', P.X(1.6), P.Y(1.71 * 1.6) + 14, { size: 10, color: '#ffb070' });
  const loc = (r0, r1) => { if (d.rmax < r1) return null; const x = [], y = []; for (let r = r0; r <= r1; r++) { x.push(Math.log10(r)); y.push(Math.log10(cum[r])); } return U.slope(x, y); };
  const L1 = loc(4, 8), L2 = loc(8, 16), L3 = loc(16, 32), L4 = loc(32, 64);
  const f = v => v === null ? '…' : v.toFixed(2);
  U.text(ctx, `local slope r 4–8: ${f(L1)}   8–16: ${f(L2)}`, px, 26 + ph + 36, { size: 12, color: '#fff' });
  U.text(ctx, `16–32: ${f(L3)}   32–64: ${f(L4)}`, px, 26 + ph + 53, { size: 12, color: '#fff' });
  U.text(ctx, `β = ${d.beta}, γ = ${d.gam}, step ${d.t}, radius ${d.rmax}`, px, 26 + ph + 74, { size: 11, color: '#99a' });
  S.say(`Reiter model, β = ${d.beta}, γ = ${d.gam}: step ${d.t}, radius ${d.rmax}, ${d.N} frozen cells. Local mass-radius slopes by octave: ${f(L1)}, ${f(L2)}, ${f(L3)}, ${f(L4)} (a scale-free fractal would show one constant value).`);
  if (d.done) return false;
 }
}
});
