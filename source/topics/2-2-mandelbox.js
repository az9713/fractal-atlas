ATLAS.topic({
id: "2.2",
title: "The Mandelbox",
hook: "A 3D escape-time fractal built from reflections and spherical inversions, invented in 2010 on an online forum. It is included here as an honest specimen: spectacular, easy to compute, and almost devoid of theorems.",
status: "empirical",
statusNote: "The Mandelbox is defined by an algorithm (box fold, sphere fold, scale, translate) and known mainly through renderings; I could verify only elementary facts (escape radius, bounded orbits) and I am not aware of established results on its dimension or topology.",
dim: null,
tags: ["Mandelbox", "escape time", "folding maps", "distance estimator", "computer graphics", "iterated folds"],
kin: ["2.1", "2.3", "2.10"],
sections: {
claim: `<p>Tom Lowe (forum name <i>Tglad</i>) posted the Mandelbox in 2010 on fractalforums.com. For a real <span class="m">scale s</span> and a point <span class="m">c ∈ ℝ³</span> iterate <span class="m">v ↦ F<sub>s,c</sub>(v) = s·g(v) + c</span> starting from <span class="m">v<sub>0</sub> = c</span>, where <span class="m">g</span> is the composition of two folds:</p>
<div class="eq">box fold: v<sub>i</sub> ↦ 2 − v<sub>i</sub> if v<sub>i</sub> &gt; 1, −2 − v<sub>i</sub> if v<sub>i</sub> &lt; −1 (identity otherwise);<br>sphere fold: v ↦ 4v if |v| &lt; ½, v/|v|² if ½ ≤ |v| &lt; 1, v otherwise.</div>
<p>The Mandelbox <span class="m">M<sub>s</sub></span> is the set of <span class="m">c</span> whose orbit stays bounded. For <span class="m">s = 2</span> it looks like a stack of cubes carved with spherical cavities; for negative <span class="m">s</span> (e.g. <span class="m">−1.5</span>) it is more foam-like. The claim of this plate is deliberately modest: the object exists, it is computable at a glance, and the mathematical theory is, as far as I could verify, minimal.</p>`,
math: `<h3>What can be proved cheaply</h3>
<p>The box fold is a piecewise isometry (reflection in the planes <span class="m">v<sub>i</sub> = ±1</span>) and the sphere fold is an inversion on the shell <span class="m">½ ≤ |v| &lt; 1</span> and a dilation by 4 on the ball <span class="m">|v| &lt; ½</span>; the combination is continuous (the sphere fold matches at <span class="m">|v| = ½</span>, where <span class="m">4v</span> and <span class="m">v/|v|² = 4v</span> agree, and at <span class="m">|v| = 1</span>) and piecewise smooth. Outside the unit ball the sphere fold is the identity, and for <span class="m">|v<sub>i</sub>| ≥ 1</span> the box fold gives <span class="m">|v<sub>i</sub>| ↦ |v<sub>i</sub>| − 2</span> up to reflection, so <span class="m">|g(v)<sub>i</sub>| ≥ |v<sub>i</sub>| − 2</span> coordinatewise.</p>
<p class="thm"><b>Proposition (escape).</b> If <span class="m">|s| &gt; 1</span> there is <span class="m">R(s, |c|)</span> such that any orbit with <span class="m">|v<sub>n</sub>| &gt; R</span> at some time escapes to infinity (indeed <span class="m">|v<sub>n+1</sub>| ≥ |s|(|v<sub>n</sub>| − 2√3) − |c| &gt; |v<sub>n</sub>|</span> once <span class="m">|v<sub>n</sub>|</span> is large). Hence <span class="m">M<sub>s</sub></span> is bounded and the usual escape-time rendering terminates. Lowe's forum posts quote <span class="m">R = 2(s+1)/(s−1)</span> for <span class="m">s &gt; 1</span> as a bounding radius of the set; I have not verified a proof.</p>
<h3>Distance estimator</h3>
<p>Track the scalar <span class="m">dr</span> with <span class="m">dr<sub>0</sub> = 1</span>, <span class="m">dr ↦ dr·|s|·m + 1</span>, where <span class="m">m</span> is the local scaling factor of the sphere fold (4, <span class="m">1/|v|²</span> or 1; the box fold is an isometry); after <span class="m">n</span> iterations set <span class="m">DE(c) = |v<sub>n</sub>|/|dr<sub>n</sub>|</span>. This is the same scheme as for Julia sets (<span class="m">|dr|</span> approximates the norm of the derivative of <span class="m">c ↦ v<sub>n</sub></span> treating it as conformal), used as a sphere-tracing step (Hart 1996). Because the map is piecewise and non-conformal there is no Koebe-type guarantee: <span class="m">DE</span> is a heuristic that can over- or under-shoot, so renderers use a safety factor and extra steps.</p>
<h3>What is not known (to me)</h3>
<p class="warn">Hausdorff or box dimension of the boundary of <span class="m">M<sub>s</sub></span>, its topology (connectedness for which <span class="m">s</span>), the structure of the interior cavities and the dependence on <span class="m">s</span> are, to the best of my knowledge, not the subject of established theorems; statements circulating in online communities (e.g. that the boundary dimension is near 2.5) are renderings plus box counts, not proofs. In contrast to the Mandelbrot set there is no external-ray theory, no Böttcher coordinate and no hyperbolicity argument.</p>`,
sim: `<p><b>3D</b> view: sphere-trace the set along rays from an orbiting camera with the distance estimate above (12 iterations, up to 90 steps, hit when <span class="m">DE &lt; 0.0015 t</span>, with a 0.85 safety factor), shading by a gradient normal, an occlusion-like term from step count and depth fog, in a rolling 128×80 refresh (9 ms of pixels per frame). <b>Slice</b> view: the escape-time map (iterations to <span class="m">|v| &gt; 100</span>, cap 50) on the plane <span class="m">z = z₀</span> slider-controlled, drawn at 240×150 in 3 frames. The bounded region is exactly what is coloured black; colours encode the escape time and so show the fold lines.</p>
<p>Nothing is measured here beyond the rendering itself; the caption prints the parameters. The only quantitative check: the fraction of slice pixels that stay bounded (a crude area, resolution dependent).</p>`,
caveats: `<p>The DE heuristic fails near thin features, so the 3D picture can show spurious holes or miss slivers; the iteration cap 12 truncates detail near the boundary. The elementary escape bound in the math section is mine (an easy consequence of the folds), not quoted from a paper. Be wary of any dimension number attached to the Mandelbox without a stated estimator.</p>`,
frontier: `<p>The family of 'fold-and-scale' fractals (Mandelbox, Mandelbulb, Menger-sponge variants, kaleidoscopic IFS) lives mostly in the computer-graphics literature (Hart's sphere tracing; Dang–Kauffman–Sandin on hypercomplex distance estimation; online communities such as fractalforums and the Fragmentarium/Mandelbulber projects). A rigorous program would study these as piecewise-expanding non-conformal maps: Hausdorff dimension of attractors of such systems needs transversality-type arguments, and even the dimension of the boundary is open here. Whether a topology and dimension theory like that of polynomial Julia sets exists for them is unclear.</p>`,
build: `<p>Estimate the box-counting dimension of the boundary of <span class="m">M<sub>s</sub></span> as a function of <span class="m">s</span> using a voxel grid of the exact bounded-orbit indicator (not the DE), over three decades, and report the scaling plateau and its confidence interval. If you can show a stable plateau, you have measured something the literature largely lacks; if you cannot, you have learned why the folklore numbers are unreliable.</p>`
},
sources: [
 { t: "T. Lowe (Tglad), Mandelbox, fractalforums.com discussion thread (2010) [forum post, no DOI]." },
 { t: "J. C. Hart, Sphere tracing: a geometric method for the antialiased ray tracing of implicit surfaces, The Visual Computer 12 (1996) 527–545.", u: "https://doi.org/10.1007/s003710050084" },
 { t: "J. C. Hart, L. H. Kauffman, D. J. Sandin, Ray tracing deterministic 3-D fractals, Computer Graphics (SIGGRAPH '89) 23 (1989) 289–296." },
 { t: "Y. Dang, L. H. Kauffman, D. J. Sandin, Hypercomplex Iterations: Distance Estimation and Higher Dimensional Fractals, World Scientific (2002)." },
 { t: "M. Hvidtfeldt Christensen, Distance Estimated 3D Fractals (blog series), Syntopia (2011), blog.hvidtfeldts.net [explanation of folding fractals and DE]." }
],
controls: [
 { k: "s", label: "Scale s", options: ["2", "-1.5", "2.8", "-2.5", "3.5"], v: "2" },
 { k: "view", label: "View", options: ["3D", "Slice z0"], v: "3D" },
 { k: "z0", label: "Slice z₀", min: -3, max: 3, step: 0.05, v: 0.3, live: true }
],
sim: {
 init(S) {
  const s = +S.p.s;
  S.data = { s, buf: S.U.buffer(S.p.view === '3D' ? 128 : 240, S.p.view === '3D' ? 80 : 150), pix: 0, row: 0 };
  const d = S.data.buf.data; for (let i = 0; i < d.length; i += 4) { d[i] = 15; d[i + 1] = 16; d[i + 2] = 22; d[i + 3] = 255; }
 },
 frame(S) {
  const D = S.data, s = D.s, buf = D.buf, bw = buf.w, bh = buf.h, d = buf.data, as = Math.abs(s);
  const R = s > 1 ? 2 * (s + 1) / (s - 1) : 2 * (as + 1) / (as - 1);
  if (S.p.view !== '3D') {
   const z0 = S.p.z0, span = Math.max(4, R * 1.1), esc = 100; let cnt = 0, bounded = 0;
   const rows = 50;
   for (let r = 0; r < rows; r++) {
    const py = D.row; D.row = (D.row + 1) % bh;
    for (let px = 0; px < bw; px++) {
     const cx = (px / bw - 0.5) * 2 * span * 1.6, cy = (0.5 - py / bh) * 2 * span;
     let x = cx, y = cy, z = z0, it = 0;
     for (; it < 50; it++) {
      if (x > 1) x = 2 - x; else if (x < -1) x = -2 - x; if (y > 1) y = 2 - y; else if (y < -1) y = -2 - y; if (z > 1) z = 2 - z; else if (z < -1) z = -2 - z;
      const r2 = x * x + y * y + z * z, m = r2 < 0.25 ? 4 : r2 < 1 ? 1 / r2 : 1; x = x * m * s + cx; y = y * m * s + cy; z = z * m * s + z0;
      if (x * x + y * y + z * z > esc * esc) break;
     }
     const k = (py * bw + px) * 4;
     if (it >= 50) { d[k] = 8; d[k + 1] = 8; d[k + 2] = 14; } else { const c = S.U.cmap('magma', 0.15 + 0.85 * Math.min(1, it / 22)); d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; }
    }
   }
   buf.draw(S); let bnd = 0, tot = 0; for (let k = 0; k < bw * bh; k++) { tot++; if (d[k * 4] === 8 && d[k * 4 + 1] === 8) bnd++; }
   S.say(`Escape-time slice z = ${z0.toFixed(2)} of the Mandelbox, scale s = ${s}; fraction of pixels bounded (black, view window ±${(Math.max(4, R * 1.1)).toFixed(1)}): ${(100 * bnd / tot).toFixed(1)}% (resolution dependent). Colours = escape time.`);
   return;
  }
  const de = (px, py, pz) => {
   let x = px, y = py, z = pz, dr = 1;
   for (let i = 0; i < 12; i++) {
    if (x > 1) x = 2 - x; else if (x < -1) x = -2 - x; if (y > 1) y = 2 - y; else if (y < -1) y = -2 - y; if (z > 1) z = 2 - z; else if (z < -1) z = -2 - z;
    const r2 = x * x + y * y + z * z; let m = 1; if (r2 < 0.25) m = 4; else if (r2 < 1) m = 1 / r2;
    x *= m; y *= m; z *= m; dr = dr * m * as + 1; x = x * s + px; y = y * s + py; z = z * s + pz;
    if (x * x + y * y + z * z > 1e4) break;
   }
   return Math.sqrt(x * x + y * y + z * z) / Math.abs(dr);
  };
  const dist = Math.min(90, 3.6 * R), th = 0.2 * S.t + 0.8, el = 0.5;
  const ex = dist * Math.cos(th) * Math.cos(el), ey = dist * Math.sin(th) * Math.cos(el), ez = dist * Math.sin(el);
  let fx = -ex, fy = -ey, fz = -ez; const fl = Math.hypot(fx, fy, fz); fx /= fl; fy /= fl; fz /= fl;
  let rx = fy, ry = -fx, rz = 0; const rl = Math.hypot(rx, ry) || 1; rx /= rl; ry /= rl;
  const ux = ry * fz - rz * fy, uy = rz * fx - rx * fz, uz = rx * fy - ry * fx;
  const t0 = performance.now(); let count = 0;
  const fov = (R * 1.7) / dist;
  while (performance.now() - t0 < 9) {
   for (let q = 0; q < 16; q++) {
    const p = D.pix; D.pix = (D.pix + 1) % (bw * bh); count++;
    const px = p % bw, py = (p / bw) | 0;
    const sx = (px / bw - 0.5) * 2 * fov * 1.6, sy = (0.5 - py / bh) * 2 * fov;
    let dx = fx + sx * rx + sy * ux, dy = fy + sx * ry + sy * uy, dz = fz + sx * rz + sy * uz; const dl = Math.hypot(dx, dy, dz); dx /= dl; dy /= dl; dz /= dl;
    let t = dist - R * 1.3, hit = false, steps = 0;
    for (; steps < 110; steps++) { const x = ex + dx * t, y = ey + dy * t, z = ez + dz * t; const dd = de(x, y, z) * 0.85; if (dd < 0.0015 * t) { hit = true; break; } t += dd; if (t > dist + R * 1.4) break; }
    const k = p * 4;
    if (!hit) { const g = 15 + 8 * (1 - py / bh); d[k] = g; d[k + 1] = g + 1; d[k + 2] = g + 7; continue; }
    const x = ex + dx * t, y = ey + dy * t, z = ez + dz * t, e = 0.006 * t;
    let nx = de(x + e, y, z) - de(x - e, y, z), ny = de(x, y + e, z) - de(x, y - e, z), nz = de(x, y, z + e) - de(x, y, z - e);
    const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
    const diff = Math.max(0, nx * 0.5 + ny * 0.4 + nz * 0.75) * 0.8 + 0.2, ao = 1 - steps / 100;
    const v = Math.min(1, diff * (0.3 + 0.7 * ao));
    const col = S.U.cmap("fire", 0.06 + 0.94 * v);
    d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2];
   }
  }
  buf.draw(S);
  S.U.text(S.ctx, `Mandelbox, scale s = ${s}, bounding radius ≈ ${R.toFixed(1)}`, 12, S.H - 10, { color: 'rgba(255,255,255,.75)' });
  S.say(`Sphere-traced Mandelbox, s = ${s}, rolling refresh (~${count} px this frame). The distance estimate |v|/|dr| is a heuristic here; no dimension or topology is claimed.`);
 }
}
});
