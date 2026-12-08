ATLAS.topic({
id: "20.1",
title: "Four shiny Christmas baubles",
hook: "Four mirror-polished balls pressed together in a pyramid trap light in the middle. A ray that enters through a gap bounces among the spheres and leaves through one of four openings, and which opening it picks depends in a fractal way on where it entered (Sweet, Ott and Yorke, 1999).",
verdict: { answer: "partly", text: "Light bouncing between four touching mirror spheres is a chaotic scattering system, and the set of entry directions that lead to each exit has a fractal boundary with the Wada property (any boundary point touches all the exit basins). Sweet, Ott and Yorke showed this with a model and an experiment. The picture you see in a photograph of real baubles is a rough version of it, limited by how many bounces the photograph resolves." },
status: "empirical",
statusNote: "The fractal, Wada-type basin structure of light scattering among four mirror spheres is published (Sweet, Ott and Yorke, Nature 399, 315–316, 1999; Sweet and Ott, arXiv:nlin/0003014); I found no verified numerical dimension for the photographed case, so none is quoted.",
dim: null,
tags: ["mirrors", "chaotic scattering", "Wada basins", "ray tracing", "baubles"],
kin: ["20.2", "20.3", "11.7", "13.4"],
sections: {
plain: `<p>Hang four shiny balls so that they touch each other in a pyramid, three below and one on top. Look from the side and you see reflections of the room, and in the narrow gaps between the balls reflections of reflections. A ray of light that finds its way into the gaps in the middle can bounce several times from sphere to sphere before it escapes through one of four openings, one between each three spheres.</p>
<p>Which opening it leaves through depends sharply on the exact entry point. Two rays that enter very close together can leave through different openings. If you colour the picture by the opening that each ray leaves through, you get four coloured regions whose boundary is not a smooth curve but an infinitely folded one. At any boundary point all four colours are found arbitrarily nearby; this is called the Wada property.</p>
<p>The animation ray-traces the four spheres from a camera looking into one opening and paints each pixel by the exit it leads to. A slider sets the number of bounces followed, and another opens gaps by shrinking the spheres. It also measures, from the picture, how the fraction of pixels near a boundary shrinks with the distance.</p>`,
claim: `<p>Sweet, Ott and Yorke ("Topology in chaotic scattering", Nature 399, 315–316, 1999) analysed light scattering from mirror spheres as a chaotic scatterer with a Wada basin structure; in a related paper, Sweet and Ott (arXiv:nlin/0003014) say that they used a chaotic scatterer of four mirrored spheres experimentally. I confirmed only the abstracts; I did not verify any numerical dimension of the boundary.</p>`,
math: `<h3>Ray tracing</h3>
<p>A ray with origin <span class="m">o</span> and unit direction <span class="m">d</span> meets a sphere of centre <span class="m">c</span> and radius <span class="m">ρ</span> at <span class="m">t = −b − √(b² − e)</span> with <span class="m">b = (o−c)·d</span> and <span class="m">e = |o−c|² − ρ²</span>, if the root is real and positive. The reflected direction is <span class="m">d − 2(d·n)n</span> with <span class="m">n</span> the unit normal at the hit point. The centres are the vertices of a regular tetrahedron of edge 2, so that spheres of radius 1 touch.</p>
<h3>Exit basins</h3>
<p>A ray that no longer hits any sphere escapes. The animation labels it by the face of the tetrahedron whose outward normal is closest to its direction, so each pixel has one of four labels (basins). Rays still bouncing after the chosen limit are painted black.</p>
<h3>Uncertainty exponent</h3>
<p>For a pair of pixels at distance <span class="m">ε</span>, count the fraction <span class="m">f(ε)</span> with different labels, only for pixels whose ray bounced at least twice. For a boundary of box dimension <span class="m">D</span> in a plane, <span class="m">f(ε) ∼ ε<sup>α</sup></span> with <span class="m">α = 2 − D</span>. A smooth boundary gives <span class="m">α = 1</span>; a fractal one gives <span class="m">α &lt; 1</span>. The pixel grid limits ε to a factor of 8.</p>`,
sim: `<p>A 150 by 150 ray-traced view into the opening between three of the four spheres (the camera sits on the axis through that opening and wobbles around it). Each pixel is coloured by exit opening (four hues) and darkened by the number of bounces. Controls: <b>Max bounces</b> (1 to 24) and <b>Sphere radius</b> (1.0 touching; smaller opens gaps). The right panel plots log f against log ε for ε = 1 to 8 pixels over pixels with at least three bounces, with the fitted exponent α and the implied boundary dimension 2 − α. For one bounce there are no such pixels, and the plot is empty. Approximation: the resolution of the picture; the numbers are for this picture only and do not match a published value.</p>`,
caveats: `<p>I could not find a verified numerical dimension for the photograph-type setup, so none is quoted; the measured exponent is a finite-resolution estimate from one rendered view and varies with the view and the bounce limit. In real baubles, imperfect mirrors, dust, finite size of the light source and the camera lens limit the number of visible bounces to a handful, so the fractal structure is seen only at a few scales. From the abstract of the Nature paper I could confirm a laboratory model and the Wada property; photographs of real baubles show the effect only roughly.</p>`,
frontier: `<p>Chaotic scattering with Wada basins is studied in several settings (optics, Hamiltonian scattering). I did not verify specific recent papers for this plate.</p>`,
build: `<p>Write the ray tracer yourself: four spheres, a camera, and a rule that paints each pixel by exit face. Then zoom into a boundary point by tracing a smaller window around it with more bounces and see whether the same pattern of folds appears.</p>`,
uses: `<p>No established practical use of the fractal boundary of light among four mirrored spheres. The ray-tracing and basin-boundary analysis are used in research on chaotic scattering to quantify sensitivity to initial conditions (the uncertainty exponent).</p>`
},
sources: [
 { t: "D. Sweet, E. Ott and J. A. Yorke, Topology in chaotic scattering, Nature 399 (1999) 315–316.", u: "https://doi.org/10.1038/20573" },
 { t: "D. Sweet and E. Ott, Fractal dimension of higher-dimensional chaotic repellors, arXiv:nlin/0003014, DOI 10.1016/S0167-2789(99)00222-5.", u: "https://arxiv.org/abs/nlin/0003014" }
],
controls: [
 { k: "B", label: "Max bounces", min: 1, max: 24, step: 1, v: 5 },
 { k: "rad", label: "Sphere radius (1 = touching)", min: 0.7, max: 1, step: 0.05, v: 1 }
],
sim: {
 init(S) {
  const d = S.data, s = 1 / Math.SQRT2; d.n = 150; d.buf = S.U.buffer(d.n, d.n);
  d.c = [[s, s, s], [s, -s, -s], [-s, s, -s], [-s, -s, s]]; d.lab = new Int8Array(d.n * d.n); d.bn = new Uint8Array(d.n * d.n);
  d.hue = [[255, 110, 110], [110, 220, 130], [110, 160, 255], [250, 210, 90]]; d.a = 0.6; d.al = NaN; d.mr = [];
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, n = d.n, rho = S.p.rad, B = S.p.B, c = d.c, r2 = rho * rho;
  d.a += S.dt * 0.3; const R = 7.5, e1 = [0.70710678, -0.70710678, 0], bx = -1 / Math.sqrt(3), e2 = [0.40824829, 0.40824829, -0.81649658];
  // camera sits on the axis through one opening (opposite sphere 0) and wobbles around it
  let ox = -c[0][0] * 1.7320508 + 0.28 * (Math.cos(d.a) * e1[0] + Math.sin(d.a) * e2[0]), oy = -c[0][1] * 1.7320508 + 0.28 * (Math.cos(d.a) * e1[1] + Math.sin(d.a) * e2[1]), oz = -c[0][2] * 1.7320508 + 0.28 * (Math.cos(d.a) * e1[2] + Math.sin(d.a) * e2[2]);
  const ol = Math.hypot(ox, oy, oz); ox *= R / ol; oy *= R / ol; oz *= R / ol;
  const fx = -ox / R, fy = -oy / R, fz = -oz / R;
  let rx = fy * e1[2] - fz * e1[1], ry = fz * e1[0] - fx * e1[2], rz = fx * e1[1] - fy * e1[0];
  const rl = Math.hypot(rx, ry, rz); rx /= rl; ry /= rl; rz /= rl;
  const ux = ry * fz - rz * fy, uy = rz * fx - rx * fz, uz = rx * fy - ry * fx;
  const fov = 0.2, data = d.buf.data;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
   let dx = fx + ((i + 0.5) / n * 2 - 1) * fov * rx + (1 - (j + 0.5) / n * 2) * fov * ux, dy = fy + ((i + 0.5) / n * 2 - 1) * fov * ry + (1 - (j + 0.5) / n * 2) * fov * uy, dz = fz + ((i + 0.5) / n * 2 - 1) * fov * rz + (1 - (j + 0.5) / n * 2) * fov * uz;
   const l = Math.hypot(dx, dy, dz); dx /= l; dy /= l; dz /= l;
   let px = ox, py = oy, pz = oz, k = 0, lab = -2, hit0 = false;
   for (; k <= B; k++) {
    let bt = 1e9, bi = -1;
    for (let m = 0; m < 4; m++) { const qx = px - c[m][0], qy = py - c[m][1], qz = pz - c[m][2], b = qx * dx + qy * dy + qz * dz, e = qx * qx + qy * qy + qz * qz - r2, di = b * b - e; if (di > 0) { const t = -b - Math.sqrt(di); if (t > 1e-6 && t < bt) { bt = t; bi = m; } } }
    if (bi < 0) { let best = -9, bl = 0; for (let m = 0; m < 4; m++) { const v = -(dx * c[m][0] + dy * c[m][1] + dz * c[m][2]); if (v > best) { best = v; bl = m; } } lab = bl; break; }
    if (k === 0) hit0 = true;
    if (k === B) break;
    px += bt * dx; py += bt * dy; pz += bt * dz;
    const nx = (px - c[bi][0]) / rho, ny = (py - c[bi][1]) / rho, nz = (pz - c[bi][2]) / rho, dd = dx * nx + dy * ny + dz * nz;
    dx -= 2 * dd * nx; dy -= 2 * dd * ny; dz -= 2 * dd * nz;
   }
   const o = j * n + i, q = o * 4; d.bn[o] = hit0 ? k : 0; d.lab[o] = hit0 ? lab : -3;
   if (!hit0) { data[q] = 18; data[q + 1] = 20; data[q + 2] = 28; }
   else if (lab < 0) { data[q] = 0; data[q + 1] = 0; data[q + 2] = 0; }
   else { const sh = 0.45 + 0.55 / (1 + 0.35 * k), h = d.hue[lab]; data[q] = h[0] * sh; data[q + 1] = h[1] * sh; data[q + 2] = h[2] * sh; }
   data[q + 3] = 255;
  }
  const eps = [1, 2, 3, 5, 8], xs = [], ys = [];
  for (const e of eps) { let diff = 0, tot = 0; for (let j = 0; j < n - e; j++) for (let i = 0; i < n - e; i++) { const o = j * n + i; if (d.bn[o] < 3) continue; for (const o2 of [o + e, o + e * n]) { if (d.bn[o2] < 3) continue; tot++; if (d.lab[o2] !== d.lab[o]) diff++; } } if (tot > 50 && diff > 3) { xs.push(Math.log10(e)); ys.push(Math.log10(diff / tot)); } }
  d.al = xs.length >= 3 ? U.slope(xs, ys) : NaN; d.mr = [xs, ys];
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const side = Math.min(H * 0.9, W * 0.52); ctx.save(); ctx.imageSmoothingEnabled = false; d.buf.put(); ctx.drawImage(d.buf.canvas, 16, 30, side, side); ctx.restore();
  U.text(ctx, 'four mirror spheres, colour = exit opening, dark = more bounces', 16, 20, { size: 12 });
  const px0 = 16 + side + 50, pw = W - px0 - 20, ph = H * 0.42, Pl = U.plot(ctx, px0, 40, pw, ph, [-0.1, 1.1], [-2, 0], { xl: 'log10 ε (pixels)', yl: 'log10 fraction differing', title: 'uncertainty exponent from this picture' });
  ctx.fillStyle = '#8fd3ff'; for (let i = 0; i < xs.length; i++) { ctx.beginPath(); ctx.arc(Pl.X(xs[i]), Pl.Y(ys[i]), 3, 0, 7); ctx.fill(); }
  if (xs.length >= 3) { ctx.strokeStyle = '#ff8fa3'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(Pl.X(xs[0]), Pl.Y(ys[0])); ctx.lineTo(Pl.X(xs[xs.length - 1]), Pl.Y(ys[0] + d.al * (xs[xs.length - 1] - xs[0]))); ctx.stroke(); ctx.setLineDash([]); }
  const ty = 40 + ph + 34;
  U.text(ctx, 'exponent α ' + (isNaN(d.al) ? '...' : d.al.toFixed(2)) + '  boundary dimension 2 − α ' + (isNaN(d.al) ? '...' : (2 - d.al).toFixed(2)), px0, ty, { color: '#fff' });
  U.text(ctx, 'smooth boundary: α = 1, D = 1', px0, ty + 20, { size: 11 });
  U.text(ctx, 'published numerical value: none verified', px0, ty + 38, { size: 11 });
  S.say('Four mirror spheres, up to ' + B + ' bounces, radius ' + rho.toFixed(2) + ': measured uncertainty exponent ' + (isNaN(d.al) ? '...' : d.al.toFixed(2)) + ' (boundary dimension ' + (isNaN(d.al) ? '...' : (2 - d.al).toFixed(2)) + ') from this picture only. A smooth boundary would give 1. I found no verified published dimension for this setup (Sweet, Ott and Yorke 1999 show the Wada structure).');
 }
}
});
