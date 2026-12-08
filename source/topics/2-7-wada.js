ATLAS.topic({
id: "2.7",
title: "Newton basins and the Wada property",
hook: "Newton's method for z³ − 1 splits the plane into three basins of attraction that share one boundary: every point on the border of one basin is on the border of both others. No three-colour map has this property; this one has it everywhere.",
status: "theorem",
statusNote: "That the Julia set of a rational map is the boundary of every immediate basin (hence Wada for Newton's method on a polynomial with three or more roots) is classical; the numerical dimension and the Wada fractions shown by the sim are measurements.",
dim: { value: 1.45, approx: true, text: "box dimension of the Newton fractal for z³ − 1 ≈ 1.45 (uncertainty exponent α ≈ 0.55 measured live, D = 2 − α)" },
tags: ["Newton's method", "Wada basins", "Julia set", "uncertainty exponent", "basin boundary", "fractal boundary"],
kin: ["2.8", "2.9", "2.3"],
sections: {
claim: `<p>Newton's method for <span class="m">p(z) = z<sup>n</sup> − 1</span> is the rational map <span class="m">N(z) = z − p(z)/p′(z)</span>. For <span class="m">n = 3</span> the three roots are attracting fixed points whose basins <span class="m">B<sub>0</sub>, B<sub>1</sub>, B<sub>2</sub></span> fill the plane up to a set of measure zero, the Julia set <span class="m">J</span>. The picture has two strange properties:</p>
<ul><li><b>Wada property.</b> Every point of <span class="m">J</span> is a boundary point of all three basins at once: <span class="m">∂B<sub>0</sub> = ∂B<sub>1</sub> = ∂B<sub>2</sub> = J</span>. Near any point of the boundary of one basin, however small the disk, all three colours appear. (Named after the Japanese mathematician Takeo Wada; the three "lakes of Wada" are a standard example in topology.)</li>
<li><b>Fractal boundary.</b> <span class="m">J</span> is a fractal of dimension between 1 and 2. Practical consequence: the fraction of starting points whose basin changes under a perturbation of size ε scales as <span class="m">f(ε) ∼ ε<sup>α</sup></span> with <span class="m">α = 2 − D &lt; 1</span> (the <i>uncertainty exponent</i>), so improving the initial precision 10-fold reduces the prediction uncertainty by only <span class="m">10<sup>α</sup></span>.</li></ul>`,
math: `<h3>Why Newton basins are Wada</h3>
<p>For a rational map <span class="m">R</span> of degree at least 2 with an attracting fixed point <span class="m">a</span> whose immediate basin is <span class="m">A*(a)</span>, the boundary <span class="m">∂A*(a)</span> equals the Julia set <span class="m">J(R)</span> (this is a standard theorem, see Milnor, <i>Dynamics in One Complex Variable</i>, for the case of an immediate basin of an attracting or parabolic cycle). For <span class="m">N</span>, the three roots have immediate basins <span class="m">A*<sub>k</sub></span>, which here are the whole basins up to preimages; each of the three basins has <span class="m">J</span> as its boundary. So <span class="m">∂B<sub>0</sub> = ∂B<sub>1</sub> = ∂B<sub>2</sub> = J</span>.</p>
<h3>Wada basins in other systems</h3><p>Kennedy and Yorke (1991) introduced the Wada property for basins of dissipative dynamical systems and gave a criterion for it in terms of the stable manifolds of saddle orbits on the boundary (their example is the forced damped pendulum). I have not re-derived that criterion here; for rational maps the Julia-set argument above is the simplest route.</p>
<h3>Uncertainty exponent</h3>
<p>Let <span class="m">f(ε)</span> be the probability that two points at distance ε (one random, one at random angle) lie in different basins. If the boundary has box dimension <span class="m">D</span> in the plane, then <span class="m">f(ε) ∼ ε<sup>2−D</sup></span> (Grebogi–McDonald–Ott–Yorke 1983). That relation between a measured exponent α and the box dimension is the standard one used throughout this plate; it needs the boundary to look like a uniform fractal at all scales and uses the box dimension, not Hausdorff.</p>
<p class="conj"><b>Dimension.</b> I know no closed form for the dimension of the Newton Julia set of <span class="m">z<sup>3</sup> − 1</span>; the number in the header is the output of the live box-count (uncertainty) estimate, not a theorem.</p>`,
sim: `<p>Left: basins of Newton's method for <span class="m">z<sup>n</sup> − 1</span> (n = 3, 4, 5), colour by root and brightness by number of steps to convergence (<span class="m">|z − root| &lt; 10<sup>−6</sup></span>), computed row by row; the zoom control magnifies around <span class="m">z = 0</span>, which is a point of <span class="m">J</span> (it maps to ∞, which is repelling).</p>
<p>Top right: the uncertainty exponent. For 40 000 random points in the square <span class="m">[−1, 1]<sup>2</sup></span> and ε = 2<sup>−4</sup>, …, 2<sup>−11</sup>, the sim tests whether <span class="m">z</span> and <span class="m">z + ε e<sup>iφ</sup></span> (random φ) converge to the same root. The fraction that does not is plotted as <span class="m">log<sub>2</sub> f</span> against <span class="m">log<sub>2</sub> ε</span>; the fitted slope is α and <span class="m">D = 2 − α</span>.</p>
<p>Bottom right: a Wada test. Up to 300 of those points that were found uncertain at ε = 2<sup>−10</sup> are used as boundary samples. For each one, 24 equally spaced points on a circle of radius <span class="m">r</span> (and the point itself) are iterated, and we record the fraction of samples for which all <span class="m">n</span> basins appear. This is only a sampled check: a failure to see the n-th colour at a given radius is not evidence against Wada (colours can be missed between the 24 samples), and for <span class="m">r</span> below the detection scale ε the disk may genuinely lie in one basin because the sample point was only within ε of the boundary.</p>
<p>Bottom left, once these measurements finish: a continuous dive into the boundary. One uncertain pair from the ε = 2<sup>−10</sup> test (two points 2<sup>−10</sup> apart that go to different roots) is bisected 60 times along the segment joining them, which locates a point of the boundary to the limit of double precision (about 10<sup>−16</sup>). The view then magnifies around that point by about 1.1 octaves per second down to a width of about 2<sup>−33</sup>, re-rendered progressively (iteration cap 240) and scaled smoothly between renders. The dashed circle has radius 0.3 of the half-height of the view; 72 points on it are iterated each frame and the label reports how many basins they reach. On a Wada boundary the answer should stay n at every depth, which is what the panel shows. At the end of a dive the next boundary sample is chosen. The white ring on the main image marks the current dive point.</p>`,
caveats: `<p>The sim measures at finite scales and with a finite sample, so the Wada fractions show about 0.9 rather than 1 because of the sparse 24-point circle sampling and the resolution at which boundary points were detected. The exponent depends on the range of scales fitted (here ε from 2<sup>−4</sup> to 2<sup>−11</sup>); at the larger scales the boundary is not yet self-similar, which biases α. The Wada property is proved for Newton's method here (above); a check by sampling is only illustrative.</p>`,
frontier: `<p>The Wada property has been tested in several dynamical systems: the forced damped pendulum (Kennedy–Yorke) and chaotic scattering problems such as Hénon–Heiles exit basins (plate 2.9). Daza, Wagemakers, Sanjuán and Yorke (2015) gave a grid-based algorithm to test the property numerically and applied it to several examples.</p>`,
build: `<p>Raise the zoom to 8 and confirm by eye that all three colours are still present around z = 0, then pick a boundary point by hand and compute the fraction of a circle of radius r around it that lies in each basin, as a function of r.</p>`
},
sources: [
 { t: "J. Kennedy, J. A. Yorke, Basins of Wada, Physica D 51 (1991) 213–225." },
 { t: "C. Grebogi, S. W. McDonald, E. Ott, J. A. Yorke, Final state sensitivity: an obstruction to predictability, Phys. Lett. A 99 (1983) 415–418." },
 { t: "H. E. Nusse, J. A. Yorke, Wada basin boundaries and basin cells, Physica D 90 (1996) 242–261." },
 { t: "J. Milnor, Dynamics in One Complex Variable, 3rd ed., Annals of Mathematics Studies 160, Princeton University Press (2006)." },
 { t: "A. Daza, A. Wagemakers, M. A. F. Sanjuán, J. A. Yorke, Testing for basins of Wada, Scientific Reports 5 (2015) 16579." }
],
controls: [
 { k: "n", label: "Degree n (z^n − 1)", min: 3, max: 5, step: 1, v: 3 },
 { k: "zoom", label: "Zoom around 0 (×2^k)", min: 0, max: 8, step: 1, v: 0 }
],
sim: {
 init(S) {
  const n = S.p.n, roots = []; for (let k = 0; k < n; k++) roots.push([Math.cos(2 * Math.PI * k / n), Math.sin(2 * Math.PI * k / n)]);
  const nx = 320, ny = 220;
  S.data = { n, roots, nx, ny, row: 0, buf: S.U.buffer(nx, ny), pts: [], pi: 0, js: [4, 5, 6, 7, 8, 9, 10, 11], ji: 0, cnt: 0, res: [], bp: [], ba: [], fit: null, wada: null, wi: 0, wc: null };
  const U = S.U; for (let i = 0; i < 40000; i++) D_push(S.data.pts, 2 * S.rand() - 1, 2 * S.rand() - 1);
  function D_push(a, x, y) { a.push(x, y); }
 },
 frame(S) {
  const D = S.data, { ctx, W, H, U } = S, { n, roots, nx, ny } = D;
  const t0 = performance.now();
  // returns basin index; D.it holds iterations
  let itc = 0;
  const basin = (x, y, mi = 80) => {
   for (let it = 0; it < mi; it++) {
    if (x * x + y * y < 1e-30) { itc = it; return -1; }
    let px = 1, py = 0; for (let i = 0; i < n - 1; i++) { const t = px * x - py * y; py = px * y + py * x; px = t; }
    const zx = px * x - py * y, zy = px * y + py * x, ax = zx - 1, ay = zy, dx = n * px, dy = n * py, dd = dx * dx + dy * dy;
    x -= (ax * dx + ay * dy) / dd; y -= (ay * dx - ax * dy) / dd;
    for (let k = 0; k < n; k++) { const ex = x - roots[k][0], ey = y - roots[k][1]; if (ex * ex + ey * ey < 1e-12) { itc = it; return k; } }
   }
   itc = mi; return -1;
  };
  const hw = 1.6 / Math.pow(2, S.p.zoom), ar = ny / nx;
  const pal = [[230, 80, 80], [80, 200, 120], [90, 130, 240], [240, 200, 70], [200, 100, 220]];
  let flip = 0;
  while (performance.now() - t0 < 9) {
   if (D.row < ny) {
    const d = D.buf.data, y = (0.5 - (D.row + 0.5) / ny) * 2 * hw * ar;
    for (let x = 0; x < nx; x++) {
     const b = basin(((x + 0.5) / nx - 0.5) * 2 * hw, y), o = (D.row * nx + x) * 4;
     if (b < 0) { d[o] = d[o + 1] = d[o + 2] = 20; } else { const f = 1.15 - Math.min(1, itc / 22) * 0.85, c = pal[b]; d[o] = c[0] * f; d[o + 1] = c[1] * f; d[o + 2] = c[2] * f; }
     d[o + 3] = 255;
    }
    D.row++;
   } else if (D.ji < D.js.length) {
    const j = D.js[D.ji], e = Math.pow(2, -j);
    for (let k = 0; k < 400 && D.pi < D.pts.length; k += 2) {
     const x = D.pts[D.pi], y = D.pts[D.pi + 1], a = S.rand() * 6.2832;
     if (basin(x, y) !== basin(x + e * Math.cos(a), y + e * Math.sin(a))) { D.cnt++; if (j === 10 && D.bp.length < 600) { D.bp.push(x, y); D.ba.push(a); } }
     D.pi += 2;
    }
    if (D.pi >= D.pts.length) { D.res.push([j, D.cnt / (D.pts.length / 2)]); D.ji++; D.pi = 0; D.cnt = 0; if (D.ji === D.js.length) { const xs = D.res.map(r => -r[0]), ys = D.res.map(r => Math.log2(Math.max(r[1], 1e-9))); D.fit = U.slope(xs, ys); D.wc = []; D.wi = 0; D.wr = [6, 7, 8, 9, 10]; D.wk = new Array(D.wr.length).fill(0); } }
   } else if (D.wi < D.bp.length / 2) {
    const x = D.bp[2 * D.wi], y = D.bp[2 * D.wi + 1];
    D.wr.forEach((j, q) => { const r = Math.pow(2, -j), s = new Set([basin(x, y)]); for (let k = 0; k < 24; k++) { const a = k / 24 * 6.2832; s.add(basin(x + r * Math.cos(a), y + r * Math.sin(a))); } s.delete(-1); if (s.size === n) D.wk[q]++; });
    D.wi++;
   } else break;
  }
  const computed = D.wk && D.wi >= D.bp.length / 2 && D.fit !== null && D.bp.length > 0;
  // live dive: zoom continuously into a point of the basin boundary located by bisection
  if (computed) {
   if (!D.z || D.z.k > 34) {
    const m = D.bp.length / 2, idx = D.z ? (D.z.idx + 37) % m : 0, e = Math.pow(2, -10);
    let ax = D.bp[2 * idx], ay = D.bp[2 * idx + 1], bx = ax + e * Math.cos(D.ba[idx]), by = ay + e * Math.sin(D.ba[idx]);
    const b0 = basin(ax, ay, 200);
    for (let i = 0; i < 60; i++) { const mx = (ax + bx) / 2, my = (ay + by) / 2; if (basin(mx, my, 200) === b0) { ax = mx; ay = my; } else { bx = mx; by = my; } }
    const zr = 200, zc = Math.max(40, Math.round(zr * D.zasp || zr * 0.5));
    D.z = { idx, cx: (ax + bx) / 2, cy: (ay + by) / 2, k: 1, row: 0, kImg: 1, img: null, kShown: 1, bw: zr, bh: zc, work: U.buffer(zr, zc), show: U.buffer(zr, zc), hold: 0, cols: 0 };
   }
   const Z = D.z;
   if (S.dt > 0) Z.k += S.dt * 1.1;  // about 1.1 octaves of magnification per second
   while (performance.now() - t0 < 7) {
    if (Z.row === 0) Z.kImg = Z.k;
    const hz = Math.pow(2, -Z.kImg), d = Z.work.data, y = Z.cy + (0.5 - (Z.row + 0.5) / Z.bh) * 2 * hz * Z.bh / Z.bw;
    for (let x = 0; x < Z.bw; x++) {
     const b = basin(Z.cx + ((x + 0.5) / Z.bw - 0.5) * 2 * hz, y, 240), o = (Z.row * Z.bw + x) * 4;
     if (b < 0) { d[o] = d[o + 1] = d[o + 2] = 20; } else { const f = 1.15 - Math.min(1, Math.max(0, itc - 2.2 * Z.kImg) / 22) * 0.85, c = pal[b]; d[o] = c[0] * f; d[o + 1] = c[1] * f; d[o + 2] = c[2] * f; }
     d[o + 3] = 255;
    }
    if (++Z.row === Z.bh) { Z.row = 0; const t = Z.show; Z.show = Z.work; Z.work = t; Z.kShown = Z.kImg; Z.show.put(); Z.ready = true; }
   }
   // circle test at the current scale: 72 points on a circle of radius 0.3 x half-height of the view
   const hz = Math.pow(2, -Z.k), rr = 0.3 * hz * Z.bh / Z.bw, seen = new Set();
   for (let q = 0; q < 72; q++) { const a = q / 72 * 6.2832; seen.add(basin(Z.cx + rr * Math.cos(a), Z.cy + rr * Math.sin(a), 240)); }
   seen.delete(-1); Z.cols = seen.size; Z.rr = rr;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const pad = 20, pw = Math.floor(W * 0.5) - pad - 8, ph = Math.min(H - 40, Math.floor(pw * ny / nx));
  D.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(D.buf.canvas, pad, 22, pw, ph); ctx.imageSmoothingEnabled = true;
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.strokeRect(pad + .5, 22.5, pw, ph);
  U.text(ctx, `Newton basins of z^${n} − 1, |Re z| < ${hw.toFixed(hw < .1 ? 3 : 2)}`, pad + 6, 16, { size: 12 });
  const zy0 = 22 + ph + 34, zh = H - zy0 - 14; D.zasp = zh / pw;
  if (D.z && zh > 50) {
   const Z = D.z;
   // marker on the main image
   const mx = pad + (Z.cx / (2 * hw) + 0.5) * pw, my = 22 + (0.5 - Z.cy / (2 * hw * ar)) * ph;
   if (mx > pad && mx < pad + pw && my > 22 && my < 22 + ph) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(mx, my, 7, 0, 7); ctx.stroke(); ctx.lineWidth = 1; }
   ctx.save(); ctx.beginPath(); ctx.rect(pad, zy0, pw, zh); ctx.clip();
   if (Z.ready) { const sc = Math.pow(2, Z.k - Z.kShown), w = pw * sc, h = zh * sc; ctx.imageSmoothingEnabled = false; ctx.drawImage(Z.show.canvas, pad + pw / 2 - w / 2, zy0 + zh / 2 - h / 2, w, h); ctx.imageSmoothingEnabled = true; }
   ctx.strokeStyle = Z.cols === n ? '#fff' : '#ffb347'; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(pad + pw / 2, zy0 + zh / 2, 0.3 * zh / 2, 0, 7); ctx.stroke(); ctx.setLineDash([]);
   ctx.restore();
   ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.strokeRect(pad + .5, zy0 + .5, pw, zh);
   U.text(ctx, `Live dive into a boundary point: view width 2^−${(Z.k - 1).toFixed(1)} · basins on dashed circle: ${Z.cols} of ${n}`, pad + 6, zy0 - 8, { size: 12 });
  }
  const rx = pad + pw + 56, rw = W - rx - 14, h1 = Math.floor((H - 100) * 0.5);
  const P = U.plot(ctx, rx, 22, rw, h1, [-11.5, -3.5], [-8, 0], { xl: 'log₂ ε', yl: 'log₂ f(ε)', title: 'uncertain fraction f(ε) ∼ ε^α' });
  ctx.fillStyle = '#f2d16b'; D.res.forEach(r => { ctx.beginPath(); ctx.arc(P.X(-r[0]), P.Y(Math.log2(r[1])), 3.5, 0, 7); ctx.fill(); });
  let alpha = NaN;
  if (D.fit !== null) { alpha = D.fit; const m = D.res.length, mx = D.res.reduce((a, r) => a - r[0], 0) / m, my = D.res.reduce((a, r) => a + Math.log2(r[1]), 0) / m;
   ctx.strokeStyle = '#ff7a8a'; ctx.beginPath(); ctx.moveTo(P.X(-11.5), P.Y(my + alpha * (-11.5 - mx))); ctx.lineTo(P.X(-3.5), P.Y(my + alpha * (-3.5 - mx))); ctx.stroke();
   U.text(ctx, `α = ${alpha.toFixed(3)},  D = 2 − α = ${(2 - alpha).toFixed(3)}`, rx + rw - 8, 22 + h1 - 10, { align: 'right', color: '#ff7a8a' }); }
  const by = 22 + h1 + 50, bh = H - by - 46;
  U.plot(ctx, rx, by, rw, bh, [0, 5], [0, 1], { yl: 'fraction, all colours', title: 'Wada test at boundary samples' });
  if (D.wk && D.bp.length) { const nb = D.wi || 1; D.wr.forEach((j, q) => { const v = D.wk[q] / nb, bx = rx + (q + 0.15) / 5 * rw, bw = rw / 5 * 0.7; ctx.fillStyle = 'rgba(120,200,150,.85)'; ctx.fillRect(bx, by + bh * (1 - 0.85 * v), bw, bh * 0.85 * v); U.text(ctx, '2^−' + j, bx + bw / 2, by + bh + 13, { size: 10, align: 'center' }); U.text(ctx, v.toFixed(2), bx + bw / 2, by + bh * (1 - 0.85 * v) - 4, { size: 10, align: 'center' }); }); }
  U.text(ctx, 'disk radius r', rx + rw / 2, by + bh + 30, { size: 12, align: 'center', color: 'rgba(255,255,255,.75)' });
  const done = D.wk && D.wi >= D.bp.length / 2 && D.fit !== null;
  S.say(done ? `Newton z^${n} − 1: uncertainty exponent α = ${alpha.toFixed(3)} → box dimension of the boundary ≈ ${(2 - alpha).toFixed(3)}. Of ${D.wi} boundary samples, ${(100 * D.wk[0] / D.wi).toFixed(0)}% show all ${n} basins within r = 2^−6 and ${(100 * D.wk[4] / D.wi).toFixed(0)}% within r = 2^−10 (24-point circle test).` : `Computing: image rows ${D.row}/${ny}; uncertainty scales ${D.ji}/${D.js.length}.`);
  if (done && D.z) S.say(S.cap0 = `α = ${alpha.toFixed(3)}, D ≈ ${(2 - alpha).toFixed(3)}; Wada fractions ${(100 * D.wk[0] / D.wi).toFixed(0)}% (r = 2^−6) and ${(100 * D.wk[4] / D.wi).toFixed(0)}% (r = 2^−10). Live dive: point ${D.z.cx.toFixed(6)} ${D.z.cy >= 0 ? '+' : '−'} ${Math.abs(D.z.cy).toFixed(6)}i, magnification 2^${(D.z.k - 1).toFixed(1)}; the dashed circle meets ${D.z.cols} of ${n} basins.`);
 }
}
});
