ATLAS.topic({
id: "4.10",
title: "Viscous fingering in a Hele-Shaw cell",
hook: "Push a less viscous fluid into a more viscous one between two close plates and the interface breaks into fingers that compete and shield each other. In a channel one finger survives, and as surface tension goes to zero its width tends to half the channel; in a radial cell the pattern looks like diffusion-limited aggregation with a dimension near 1.7.",
status: "mixed",
statusNote: "The Saffman–Taylor instability and the exact family of finger solutions at zero surface tension are theorems/derivations; the selection of the width 1/2 as surface tension tends to zero has been established by analytic (WKB/solvability) theory and numerics, with rigorous parts; the fractal dimension of radial patterns is empirical and the DLA analogy is an approximation.",
dim: { value: 1.7, lo: 1.6, hi: 1.8, approx: true, text: "empirical: radial viscous fingers in a Hele-Shaw cell have D ≈ 1.6–1.7 at high capillary number (Måløy–Feder–Jøssang 1985; Nittmann–Daccord–Stanley 1985), close to the DLA value 1.71; no analytic value" },
tags: ["viscous fingering", "Saffman–Taylor", "Hele-Shaw", "Laplacian growth", "selection problem"],
kin: ["4.9", "3.2", "3.6", "3.7"],
sections: {
claim: `<p>In a Hele-Shaw cell (two glass plates separated by a thin gap <span class="m">b</span>) the depth-averaged velocity of a viscous fluid obeys Darcy's law, <span class="m">u = −(b²/12μ) ∇p</span>, and incompressibility gives <span class="m">∇²p = 0</span>: the pressure is harmonic, exactly like the potential in dielectric breakdown (plate 4.9). The interface between two fluids moves with the normal fluid velocity, and the pressure jump across it is given by the surface tension times the curvature (Laplace's law). When the less viscous fluid (air, say) displaces the more viscous one, a flat interface is unstable (Saffman and Taylor 1958): small bumps move faster than the rest because the pressure gradient is stronger near the tips.</p>
<p>In a <b>channel</b> of width <span class="m">w</span> the nonlinear evolution selects a single steady finger that advances at speed <span class="m">V = U/λ</span> (<span class="m">U</span> the mean flow speed, <span class="m">λ</span> the width of the finger divided by <span class="m">w</span>). Saffman and Taylor found an exact one-parameter family of finger shapes at zero surface tension, <span class="m">λ ∈ (0, 1)</span>; experiments gave <span class="m">λ ≈ 1/2</span> at high speed. The question of which <span class="m">λ</span> is selected, answered in the 1980s (McLean–Saffman 1981 numerically; Combescot et al., Hong–Langer and Shraiman 1986 analytically), is that surface tension selects a discrete set of fingers whose widths tend to <span class="m">λ = 1/2</span> as the surface tension tends to zero. In a <b>radial</b> cell (injection at a point) the interface develops tip splitting and the pattern is a random fractal (Paterson 1981; Måløy, Feder and Jøssang 1985; Nittmann, Daccord and Stanley 1985).</p>`,
math: `<h3>The Saffman–Taylor instability</h3>
<p>Linearise about a flat front moving at speed <span class="m">V</span> with viscosities <span class="m">μ<sub>1</sub></span> (invading) and <span class="m">μ<sub>2</sub></span> (displaced), surface tension <span class="m">T</span>. A perturbation of wavenumber <span class="m">k</span> grows at the rate</p>
<div class="eq">s(k) = [ (μ<sub>2</sub> − μ<sub>1</sub>) V k − (b²/12) T k³ ] / (μ<sub>1</sub> + μ<sub>2</sub>)</div>
<p>(up to conventions for the units), positive for <span class="m">μ<sub>2</sub> &gt; μ<sub>1</sub></span> and <span class="m">k</span> below a cutoff; the fastest mode has <span class="m">k<sub>max</sub> = (4(μ<sub>2</sub> − μ<sub>1</sub>)V/(T b²))<sup>1/2</sup></span> and sets the initial finger spacing. At zero surface tension all modes grow, with <span class="m">s ∝ k</span>: the problem is ill-posed, which is why selection is subtle.</p>
<h3>The exact Saffman–Taylor finger</h3>
<p>With channel width 1 and <span class="m">T = 0</span>, a steady finger with tip at the origin advancing in the <span class="m">x</span> direction has the exact shape (Saffman and Taylor 1958)</p>
<div class="eq">x(y) = ((1 − λ)/(2π)) · ln [ ½ (1 + cos(2π y/λ)) ], &nbsp; |y| &lt; λ/2,</div>
<p>(<span class="m">x</span> measured backwards from the tip is negative) for every <span class="m">λ ∈ (0,1)</span>; the sides tend to the lines <span class="m">y = ±λ/2</span>. By conservation of volume a steady finger carries all the injected fluid, so that its speed is <span class="m">V = U/λ</span>. A finger with <span class="m">λ &lt; 1/2</span> is therefore faster, and the observed fingers at high capillary number have <span class="m">λ</span> close to 1/2.</p>
<h3>Selection</h3>
<p>For <span class="m">T &gt; 0</span> the analysis of the Bensimon–Kadanoff–Liang–Shraiman–Tang review shows that the existence of a smooth steady finger requires a solvability condition, which for small surface tension gives a discrete family of widths <span class="m">λ<sub>n</sub>(ν)</span>, where <span class="m">ν = π²b²T/(12 μ V w²)</span> is the dimensionless surface-tension parameter; the stable branch has <span class="m">λ → 1/2</span> as <span class="m">ν → 0</span>.</p>`,
sim: `<p>The page simulates a <b>lattice model</b> of a channel (not the continuum Hele-Shaw problem): an invading cluster fills the left end of a channel of width <span class="m">w</span> sites; the pressure is the harmonic function that vanishes on the cluster, equals 1 at the right end and has reflecting walls (successive over-relaxation with warm start, three sweeps per batch of three added sites); each growth event adds an empty site next to the cluster chosen with probability proportional to <span class="m">p</span> (harmonic measure, i.e. diffusion-limited aggregation in a channel). Surface tension is represented only by a curvature-like bias: the probability of choosing a perimeter site is multiplied by <span class="m">1 + g (n − 1)²</span>, where <span class="m">n ∈ {1,2,3}</span> is the number of its neighbours already filled, so that concave places (large <span class="m">n</span>) fill first and the front is smoothed; <span class="m">g</span> is the surface-tension proxy of the slider (<span class="m">g = 0</span>: pure harmonic measure). The window follows the tip.</p>
<p>The right panels show (top) the front profile near the leading finger compared with the exact Saffman–Taylor shape for the measured finger width and for <span class="m">λ = 1/2</span>, and (bottom) the measured effective width <span class="m">λ</span> obtained from volume conservation, <span class="m">λ = ΔN/(w Δx<sub>tip</sub>)</span> (sites added divided by channel width times the advance of the tip), as a function of time. The caption states the measured value and the Saffman–Taylor value 1/2.</p>`,
caveats: `<p>The lattice model has no true surface tension: the bias <span class="m">1 + g(n−1)²</span> is an ad hoc smoothing, and the finger selection is controlled by it and by the lattice anisotropy, so the measured <span class="m">λ</span> is a function of the proxy <span class="m">g</span> and of the channel width and has no direct relation to the capillary number; it need not tend to 1/2 and it is not a test of selection theory. At <span class="m">g = 0</span> (pure harmonic measure) the fingers are thin and ramified and non-steady. What the page shows is the qualitative effect (more smoothing, wider fingers) and the volume-balance identity. The estimate <span class="m">λ = ΔN/(wΔx)</span> is an exact volume-balance identity only when the pattern is steady and the other fingers are screened, which is only roughly the case here (the caption gives the average over the last four measurement windows). The linear stability formula is quoted up to conventions of units. Radial fingering is not simulated here: plate 4.9 and plate 3.2 treat the closely related radial DLA-like growth.</p>`,
frontier: `<p>The theory of viscous fingering with small surface tension (exponentially small terms, selection and stability of the Saffman–Taylor fingers), the role of anisotropy and of kinetic undercooling, the relation with the Hastings–Levitov models and with DLA (whether the harmonic measure of the aggregate and the viscous finger pattern share the same fractal dimension), and non-Newtonian and elastic fluids are active topics.</p>`,
build: `<p>Solve the Hele-Shaw problem with a boundary-integral method with surface tension, find the steady finger widths as functions of the surface-tension parameter, and compare with the Saffman–Taylor family and with the solvability branches.</p>`
},
sources: [
 { t: "P. G. Saffman, G. I. Taylor, The penetration of a fluid into a porous medium or Hele-Shaw cell containing a more viscous liquid, Proc. R. Soc. Lond. A 245 (1958) 312–329.", u: "https://doi.org/10.1098/rspa.1958.0085" },
 { t: "J. W. McLean, P. G. Saffman, The effect of surface tension on the shape of fingers in a Hele Shaw cell, J. Fluid Mech. 102 (1981) 455–469.", u: "https://doi.org/10.1017/S0022112081002735" },
 { t: "L. Paterson, Radial fingering in a Hele Shaw cell, J. Fluid Mech. 113 (1981) 513–529.", u: "https://doi.org/10.1017/S0022112081003613" },
 { t: "K. J. Måløy, J. Feder, T. Jøssang, Viscous fingering fractals in porous media, Phys. Rev. Lett. 55 (1985) 2688–2691.", u: "https://doi.org/10.1103/PhysRevLett.55.2688" },
 { t: "J. Nittmann, G. Daccord, H. E. Stanley, Fractal growth of viscous fingers: quantitative characterization of a fluid instability phenomenon, Nature 314 (1985) 141–144.", u: "https://doi.org/10.1038/314141a0" },
 { t: "R. Combescot, T. Dombre, V. Hakim, Y. Pomeau, A. Pumir, Shape selection of Saffman–Taylor fingers, Phys. Rev. Lett. 56 (1986) 2036–2039.", u: "https://doi.org/10.1103/PhysRevLett.56.2036" },
 { t: "D. C. Hong, J. S. Langer, Analytic theory of the selection mechanism in the Saffman–Taylor problem, Phys. Rev. Lett. 56 (1986) 2032–2035.", u: "https://doi.org/10.1103/PhysRevLett.56.2032" },
 { t: "B. I. Shraiman, On velocity selection and the Saffman–Taylor problem, Phys. Rev. Lett. 56 (1986) 2028–2031.", u: "https://doi.org/10.1103/PhysRevLett.56.2028" },
 { t: "D. Bensimon, L. P. Kadanoff, S. Liang, B. I. Shraiman, C. Tang, Viscous flows in two dimensions, Rev. Mod. Phys. 58 (1986) 977–999.", u: "https://doi.org/10.1103/RevModPhys.58.977" }
],
controls: [
 { k: "g", label: "Surface-tension proxy g", min: 0, max: 60, step: 2, v: 20 },
 { k: "w", label: "Channel width (sites)", min: 32, max: 64, step: 16, v: 48 }
],
sim: {
 init(S) {
  const d = S.data, Wc = Math.round(S.p.w), Lc = 220, m = 1, g = S.p.g; Object.assign(d, { Wc, Lc, m, g });
  const n = Wc * Lc; d.type = new Uint8Array(n); d.phi = new Float64Array(n); d.hits = new Uint16Array(n); d.inPer = new Uint8Array(n); d.per = [];
  for (let y = 0; y < Wc; y++) for (let x = 0; x < Lc; x++) { const i = y * Lc + x; if (x <= 3) { d.type[i] = 1; d.phi[i] = 0; } else if (x === Lc - 1) { d.type[i] = 2; d.phi[i] = 1; } else d.phi[i] = (x - 3) / (Lc - 4); }
  d.rebuild = () => { d.per.length = 0; d.inPer.fill(0); for (let y = 0; y < Wc; y++) for (let x = 0; x < Lc; x++) { const i = y * Lc + x; if (d.type[i] !== 0) continue; if (x > 0 && d.type[i - 1] === 1 || x < Lc - 1 && d.type[i + 1] === 1 || y > 0 && d.type[i - Lc] === 1 || y < Wc - 1 && d.type[i + Lc] === 1) { d.inPer[i] = 1; d.per.push(i); } } };
  d.rebuild(); d.tip = 3; d.shift = 0; d.added = 0; d.hist = []; d.lastN = 0; d.lastTip = 3; d.sinceRec = 0;
  d.relax = (sw) => { const w = 1.85, ph = d.phi, ty = d.type; for (let s = 0; s < sw; s++) for (let y = 0; y < Wc; y++) { const y0 = y === 0 ? 1 : y - 1, y1 = y === Wc - 1 ? Wc - 2 : y + 1; for (let x = 1; x < Lc - 1; x++) { const i = y * Lc + x; if (ty[i] !== 0) continue; const g = 0.25 * (ph[i - 1] + ph[i + 1] + ph[y0 * Lc + x] + ph[y1 * Lc + x]); ph[i] += w * (g - ph[i]); } } };
  d.fill = (i) => { d.type[i] = 1; d.phi[i] = 0; d.added++; const x = i % Lc, y = (i / Lc) | 0; if (x > d.tip) d.tip = x; if (d.inPer[i]) { d.inPer[i] = 0; const k = d.per.indexOf(i); d.per[k] = d.per[d.per.length - 1]; d.per.pop(); }
   const nb = []; if (x > 0) nb.push(i - 1); if (x < Lc - 1) nb.push(i + 1); if (y > 0) nb.push(i - Lc); if (y < Wc - 1) nb.push(i + Lc);
   for (const j of nb) if (d.type[j] === 0 && !d.inPer[j]) { d.inPer[j] = 1; d.per.push(j); } };
  d.wt = (i) => { const x = i % Lc, y = (i / Lc) | 0; let nc = 0; if (x > 0 && d.type[i - 1] === 1) nc++; if (x < Lc - 1 && d.type[i + 1] === 1) nc++; if (y > 0 && d.type[i - Lc] === 1) nc++; if (y < Wc - 1 && d.type[i + Lc] === 1) nc++; return d.phi[i] * (1 + d.g * Math.max(0, nc - 1) * Math.max(0, nc - 1)); };
  d.grow = (nb) => { const per = d.per, wt = d.wb || (d.wb = new Float64Array(16384)); for (let b = 0; b < nb; b++) { let tot = 0; for (let k = 0; k < per.length; k++) { wt[k] = d.wt(per[k]); tot += wt[k]; } let r = S.rand() * tot, k = 0; while (k < per.length - 1 && r > wt[k]) { r -= wt[k]; k++; } const i = per[k]; if (++d.hits[i] >= d.m) d.fill(i); } };
  d.scroll = (s) => { for (let y = 0; y < Wc; y++) { for (let x = 0; x < Lc - s; x++) { const a = y * Lc + x, b = a + s; if (d.type[b] === 2) { d.type[a] = 0; d.phi[a] = 1; d.hits[a] = 0; } else { d.type[a] = d.type[b]; d.phi[a] = d.phi[b]; d.hits[a] = d.hits[b]; } } for (let x = Lc - s; x < Lc; x++) { const a = y * Lc + x; d.type[a] = x === Lc - 1 ? 2 : 0; d.phi[a] = 1; d.hits[a] = 0; } } d.tip -= s; d.shift += s; d.rebuild(); d.relax(40); };
  d.relax(300); d.img = S.U.buffer(Lc, Wc);
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, Wc = d.Wc, Lc = d.Lc, t0 = performance.now();
  while (performance.now() - t0 < 3) { d.relax(3); d.grow(3); if (d.tip > Lc * 0.72) d.scroll(80);
   // record effective width every ~ 2 channel widths of added sites
   const tipAbs = d.refTip === undefined ? d.tip + d.shift : d.refTip + d.shift; if (d.added - d.lastN >= 6 * Wc && tipAbs > d.lastTip) { const lam = (d.added - d.lastN) / (Wc * (tipAbs - d.lastTip)); d.hist.push([d.added / Wc, lam]); d.lastN = d.added; d.lastTip = tipAbs; } else if (d.added - d.lastN >= 6 * Wc) { d.lastN = d.added; } }
  const bd = d.img.data;
  for (let y = 0; y < Wc; y++) for (let x = 0; x < Lc; x++) { const i = y * Lc + x, k = i * 4, v = d.phi[i]; if (d.type[i] === 1) { bd[k] = 255; bd[k + 1] = 200; bd[k + 2] = 80; } else { bd[k] = 12 + 30 * v; bd[k + 1] = 18 + 70 * v; bd[k + 2] = 34 + 110 * v; } bd[k + 3] = 255; }
  d.img.put(); ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gx = 24, gw = W - 48, gh = Math.min(gw * Wc / Lc, H * 0.36), gy = 40; ctx.imageSmoothingEnabled = false; ctx.drawImage(d.img.canvas, gx, gy, gw, gh); ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.strokeRect(gx + .5, gy + .5, gw, gh);
  U.text(ctx, 'channel of width ' + Wc + ' sites, invading fluid (yellow) from the left, surface-tension proxy g = ' + d.g + ', ' + d.added + ' sites added', gx, gy - 10, { size: 12, color: '#ffc846' });
  // front profile
  const py = gy + gh + 50, ph = H - py - 60, pw = (W - 80) / 2;
  const front = new Int16Array(Wc); for (let y = 0; y < Wc; y++) { front[y] = -1; for (let x = Lc - 2; x >= 0; x--) if (d.type[y * Lc + x] === 1) { front[y] = x; break; } }
  const sf = new Float64Array(Wc); for (let y = 0; y < Wc; y++) { let s2 = 0, c2 = 0; for (let k = -3; k <= 3; k++) { const yy = y + k; if (yy >= 0 && yy < Wc && front[yy] >= 0) { s2 += front[yy]; c2++; } } sf[y] = c2 ? s2 / c2 : -1; }
  let tipY = 0, tipX = -1; for (let y = 0; y < Wc; y++) if (sf[y] > tipX) { tipX = sf[y]; tipY = y; } d.refTip = tipX;
  // width of leading finger at distance Wc behind the tip: contiguous occupied interval (cluster column) around tipY
  const xc = Math.max(0, tipX - Wc); let lo = tipY, hi = tipY; const occ = y => { for (let x = xc; x <= Math.min(Lc - 2, xc + 2); x++) if (d.type[y * Lc + x] === 1) return true; return false; };
  // leading finger: rows whose front is within 2 w of the tip
  let a = tipY; while (a > 0 && front[a - 1] > tipX - Wc) a--; let b = tipY; while (b < Wc - 1 && front[b + 1] > tipX - Wc) b++;
  const lamGeo = (b - a + 1) / Wc; void lamGeo;
  const Pa = U.plot(ctx, gx + 10, py, pw, ph, [-0.5, 0.5], [-1.6, 0.15], { xl: 'y / w', yl: 'x(front) − x(tip), in units of w', title: 'front profile vs Saffman–Taylor' });
  ctx.save(); ctx.beginPath(); ctx.rect(gx + 10, py, pw, ph); ctx.clip(); ctx.fillStyle = '#ffc846'; for (let y = 0; y < Wc; y++) if (front[y] >= 0) { const yy = (y - tipY) / Wc, xx = (front[y] - tipX) / Wc; if (xx > -1.6) { ctx.beginPath(); ctx.arc(Pa.X(yy), Pa.Y(xx), 2.2, 0, 7); ctx.fill(); } }
  const st = (lam, col, dash) => { ctx.strokeStyle = col; ctx.setLineDash(dash); ctx.beginPath(); let f = true; for (let i = -100; i <= 100; i++) { const yv = i / 100 * lam / 2 * 0.999, xv = (1 - lam) / (2 * Math.PI) * Math.log(0.5 * (1 + Math.cos(2 * Math.PI * yv / lam))); if (xv < -1.6) continue; if (f) { ctx.moveTo(Pa.X(yv), Pa.Y(xv)); f = false; } else ctx.lineTo(Pa.X(yv), Pa.Y(xv)); } ctx.stroke(); ctx.setLineDash([]); };
  ctx.restore();
  st(0.5, 'rgba(126,224,168,.9)', [5, 4]);
  const lamF = d.hist.length ? d.hist.slice(-4).reduce((s, q) => s + q[1], 0) / Math.min(4, d.hist.length) : NaN;
  if (isFinite(lamF) && lamF > 0.1 && lamF < 0.95) st(lamF, 'rgba(143,176,255,.95)', []);
  U.text(ctx, 'green dashed: λ = 1/2;  blue: Saffman–Taylor with the measured λ', gx + 16, py + ph - 8, { size: 11 });
  const Pb = U.plot(ctx, gx + 10 + pw + 50, py, pw - 30, ph, [0, Math.max(40, d.added / Wc * 1.05)], [0, 1.1], { xl: 'time  (sites added / w)', yl: 'effective width λ', title: 'λ = ΔN / (w Δx_tip)' });
  ctx.strokeStyle = 'rgba(126,224,168,.9)'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(Pb.X(0), Pb.Y(0.5)); ctx.lineTo(Pb.X(Math.max(40, d.added / Wc * 1.05)), Pb.Y(0.5)); ctx.stroke(); ctx.setLineDash([]);
  ctx.save(); ctx.beginPath(); ctx.rect(gx + 10 + pw + 50, py, pw - 30, ph); ctx.clip(); ctx.fillStyle = '#ffc846'; d.hist.forEach(q => { ctx.beginPath(); ctx.arc(Pb.X(q[0]), Pb.Y(Math.min(1.1, q[1])), 3, 0, 7); ctx.fill(); }); ctx.restore();
  S.say('Channel width ' + Wc + ', g = ' + d.g + ': after ' + (d.added / Wc).toFixed(0) + ' channel widths of injected volume the effective finger width from volume conservation is λ = ' + (isFinite(lamF) ? lamF.toFixed(2) : '…') + '; the Saffman–Taylor value for vanishing surface tension is 1/2 (this lattice model has only the proxy g, which moves λ from about 0.2 at g = 0 to about 0.5 near g = 20 and beyond).');
 }
}
});
