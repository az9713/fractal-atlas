ATLAS.topic({
id: "15.2",
title: "Temple towers made of smaller temple towers",
hook: "The stone towers of many North Indian temples carry smaller copies of themselves on their sides, and those carry still smaller ones. It is self-similar by design, but only for a few levels, so it is a fractal in spirit and not in the strict sense.",
verdict: { answer: "partly", text: "Towers of the Nagara temple tradition do carry repeated miniature versions of the tower, giving self-similarity over a few levels of size. A real building has a smallest stone, so it is not a fractal in the mathematical sense, and the claims that it encodes cosmology are interpretation. Researchers have applied box counting to such temples (for instance Rian et al. 2007 on Kandariya Mahadev at Khajuraho); I could not verify their numbers, so none are quoted." },
status: "mixed",
statusNote: "The repetition of tower forms is an observable feature of the architecture; any single fractal dimension depends on the drawing and the scale range chosen, and the symbolic readings are interpretation. The simulation is my own simplified model, not a drawing of a specific temple.",
dim: null,
tags: ["architecture", "temple", "self-similarity", "box counting", "Nagara"],
kin: ["15.3", "11.1", "1.1"],
sections: {
plain: `<p>Look at a North Indian temple of the Nagara style, such as those at Khajuraho (built around a thousand years ago). Above the shrine rises a curved stone tower. Attached to its flanks are smaller towers that look like copies of the big one, and smaller ones are fixed on those. A visitor standing near it sees the same shape at several sizes.</p>
<p>That is self-similarity, the first ingredient of a fractal. Some researchers have used a standard tool, box counting, on temple photographs and plans to put a number on how much detail the building has at each scale, and have argued that the pattern expresses ideas from Hindu cosmology. The first part, that the outline has detail at many scales, is plain to see. The second part, the meaning, is a matter of interpretation, not measurement.</p>
<p>It is important to be honest about what such a building is. A temple has a smallest feature, perhaps a carved ornament a few centimetres wide, and only a handful of levels between that and the whole tower. A true mathematical fractal has endless levels. So a temple is self-similar over perhaps one or two orders of magnitude, which is enough to look fractal and not enough to be one. Any "fractal dimension" you compute for a building depends on the picture and on which scales you include.</p>
<p>The animation is a simple model, drawn by me and not copied from any real temple: a curved tower with three smaller copies attached to each side, each with its own copies, down to a number of levels you choose. The picture zooms smoothly into one of the copies; after zooming by the copy ratio, the view looks like the start. A box-counting graph measures the outline.</p>`,
claim: `<p>Claims: (1) Nagara temple towers repeat the form of the tower in miniature, attached to the main tower, over a few levels; (2) box counting has been applied to such temples (Rian et al. 2007) and to architecture in general (Bovill 1996; Ostwald and Vaughan 2016); (3) a building has a finite range of scales, so any dimension is only an estimate over that range, and its relation to symbolism is interpretation.</p>`,
math: `<h3>Self-similar construction</h3>
<p>Let a tower be a curved body with <span class="m">m</span> attached copies of itself, each scaled by a ratio <span class="m">r</span> and fixed to the body at given heights. If the copies are repeated forever and do not overlap much, the outline has a similarity dimension solving <span class="m">m r<sup>D</sup> = 1</span>, but because the attached copies overlap the body and each other, this formula does not apply directly. For the finite versions drawn here I give no theoretical value: I measure instead.</p>
<h3>Zooming</h3>
<p>The map <span class="m">f(p) = a + r p</span> sends the whole tower to the first attached copy (anchor point <span class="m">a</span>). Its fixed point is <span class="m">p* = a / (1 − r)</span>. Zooming about <span class="m">p*</span> by a factor <span class="m">1/r</span> turns the copy back into a full-sized tower, which is why the zoom in the animation has the same look after each step, up to the number of levels that were built.</p>
<h3>Box counting</h3>
<p>The silhouette is drawn on a 512 × 512 grid; its boundary pixels are covered by boxes of side <span class="m">s</span> = 4, 8, 16, 32, 64 pixels. The number <span class="m">N(s)</span> of boxes containing boundary behaves as <span class="m">N(s) ∝ s<sup>−D</sup></span> over a range of <span class="m">s</span>. The slope of <span class="m">log N</span> against <span class="m">log(1/s)</span> is the estimated dimension. A smooth outline gives 1; extra detail raises it above 1 over the scales where the detail exists. At the finest boxes the pixel grid itself stops the count.</p>
<h3>On real temples</h3>
<p>Rian, Park, Ahn and Chang (2007) applied box counting to the Kandariya Mahadev temple and argued that its fractal features reflect Hindu cosmology. I read their abstract and not the full paper and cannot quote their numerical results. Bovill (1996) and Ostwald and Vaughan (2016) discuss fractal analysis of architecture in general, including the dependence of the result on the choice of image and range.</p>`,
sim: `<p>The tower is a curved convex body. At three heights on each side a copy at scale <b>Copy ratio r</b> (0.30 to 0.50) is attached, and each copy gets its own three-per-side copies, down to <b>Levels of copies</b> (1 means a plain tower; 4 means three generations of copies). Colours get lighter with each generation. The camera zooms into one attached copy by repeated factors of 1/r and back, so you can see that the shape repeats. The graph on the right shows the box count of the filled silhouette outline: log of the number of boxes against log of the number of boxes across the picture, with a fitted line over the middle scales. Changing a control rebuilds the picture and the measurement.</p>`,
caveats: `<p>This is my own idealised tower; real temples are not made by a single rule and their copies differ in size and position. The measured slope depends on the number of levels, the ratio and the range of box sizes; with few levels it is close to 1 at coarse scales and the fitted slope is a mixture. It is not a published value for any building. Measuring buildings from photographs also depends on the viewpoint, on lighting and on resolution.</p>`,
frontier: `<p>Researchers in architecture continue to measure fractal dimensions of facades and plans with box counting and related methods, and psychologists study whether people prefer a certain amount of detail at many scales. Some of this work has been criticised for using small scale ranges and unstated image processing. Careful comparisons need the same method across buildings, which is rarely available.</p>`,
build: `<p>Take a photograph of a building or a drawing of its elevation, trace its silhouette, and compute N(s) for several box sizes. Plot log N against log(1/s). Over how many octaves of box size is it straight? Compare two images of the same building taken from different distances, and see how much the slope changes.</p>`,
uses: `<p>No established practical use for the dimension of a temple. In design, fractal analysis is sometimes used to characterise visual complexity of facades (Bovill 1996; Ostwald and Vaughan 2016), and Joye (2007) discusses possible effects on viewers. I know of no engineering or construction application, and the evidence on viewers is limited.</p>`
},
sources: [
 { t: "I. M. Rian, J.-H. Park, H. U. Ahn, D. Chang, Fractal geometry as the synthesis of Hindu cosmology in Kandariya Mahadev temple, Khajuraho, Building and Environment 42 (2007) 4093–4107.", u: "https://doi.org/10.1016/j.buildenv.2007.01.028" },
 { t: "C. Bovill, Fractal Geometry in Architecture and Design, Birkhäuser, Boston (1996)." },
 { t: "M. J. Ostwald, J. Vaughan, The Fractal Dimension of Architecture, Springer (2016)." },
 { t: "Y. Joye, Fractal architectures could be good for you, Nexus Network Journal 9 (2007)." },
 { t: "B. B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982)." }
],
controls: [
 { k: "L", label: "Levels of copies", min: 1, max: 4, step: 1, v: 3 },
 { k: "r", label: "Copy ratio r", min: 0.3, max: 0.5, step: 0.05, v: 0.4 }
],
sim: {
 init(S) {
  const d = S.data, p = S.p, r = p.r, L = p.L, hh = 3.1, fr = [0.15, 0.38, 0.6]; d.hh = hh; d.fr = fr;
  const half = y => 0.5 * (1 - 0.8 * Math.pow(Math.max(0, y) / hh, 1.4));
  d.half = half;
  d.tower = function (c, ox, oy, sc, lev, mode, ppu, bx, by) {
   // mode: 0 coloured, 1 solid
   const X = x => bx + (ox + x * sc) * ppu, Y = y => by - (oy + y * sc) * ppu;
   if (lev > 0) { /* children drawn after body */ }
   c.beginPath(); const n = 14; c.moveTo(X(-half(0)), Y(0));
   for (let i = 1; i <= n; i++) { const y = hh * i / n; c.lineTo(X(-half(y)), Y(y)); }
   c.lineTo(X(0), Y(hh + 0.18));
   for (let i = n; i >= 0; i--) { const y = hh * i / n; c.lineTo(X(half(y)), Y(y)); }
   c.closePath();
   if (mode === 0) { const g = [200, 150, 100], k = lev * 0.4, col = 'rgb(' + Math.min(255, g[0] + 40 * k) + ',' + Math.min(255, g[1] + 55 * k) + ',' + Math.min(255, g[2] + 70 * k) + ')'; c.fillStyle = col; c.fill(); c.strokeStyle = 'rgba(40,25,10,.75)'; c.lineWidth = 1; c.stroke(); } else { c.fillStyle = '#000'; c.fill(); }
   if (lev < L - 1) for (const f of fr) for (const sd of [-1, 1]) { const y = f * hh; d.tower(c, ox + sd * half(y) * sc, oy + y * sc, sc * r, lev + 1, mode, ppu, bx, by); }
  };
  // measurement
  const M = 512, cv = document.createElement('canvas'); cv.width = M; cv.height = M; const c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, M, M);
  const ppu = M * 0.9 / (hh + 0.25); d.tower(c, 0, 0, 1, 0, 1, ppu, M / 2, M * 0.97);
  const id = c.getImageData(0, 0, M, M).data, fill = new Uint8Array(M * M); for (let i = 0; i < M * M; i++) fill[i] = id[i * 4] < 128 ? 1 : 0;
  const bd = new Uint8Array(M * M); for (let y = 1; y < M - 1; y++) for (let x = 1; x < M - 1; x++) { const i = y * M + x; if (fill[i] && (!fill[i - 1] || !fill[i + 1] || !fill[i - M] || !fill[i + M])) bd[i] = 1; }
  d.xs = []; d.ys = []; for (const s of [4, 8, 16, 32, 64]) { const nb = M / s, seen = new Uint8Array(nb * nb); let cnt = 0; for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) if (bd[y * M + x]) { const k = ((y / s) | 0) * nb + ((x / s) | 0); if (!seen[k]) { seen[k] = 1; cnt++; } } d.xs.push(Math.log10(M / s)); d.ys.push(Math.log10(cnt)); }
  d.sl = S.U.slope(d.xs.slice(1, 4), d.ys.slice(1, 4)); d.sl2 = S.U.slope(d.xs, d.ys);
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, L = p.L, r = p.r;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const pw = W * 0.5, ph = H - 60, ppu0 = ph / (d.hh + 0.4), bx0 = 8 + pw / 2, by0 = H - 22;
  const a = [-d.half(d.fr[0] * d.hh), d.fr[0] * d.hh], px = a[0] / (1 - r), py = a[1] / (1 - r);
  const per = 22, ph0 = (S.t % per) / per, tri = ph0 < 0.5 ? ph0 * 2 : 2 - ph0 * 2, u = (L > 1 ? (L - 1) : 0.6) * (0.5 - 0.5 * Math.cos(Math.PI * tri)), Z = Math.pow(r, -u); /* u=0 at t=0 */
  ctx.save(); ctx.beginPath(); ctx.rect(8, 28, pw, H - 30); ctx.clip();
  const ppu = ppu0 * Z, bx = bx0 - (px * ppu0) * (Z - 1) * 1, by = by0 + py * ppu0 * (Z - 1);
  // zoom about fixed point (px,py): screen pos of point q = c0 + (q - p*) * ppu + p*screen
  const sx = bx0 + px * ppu0, sy = by0 - py * ppu0;
  d.tower(ctx, 0, 0, 1, 0, 0, ppu, sx - px * ppu, sy + py * ppu);
  ctx.restore();
  U.text(ctx, 'model temple tower (my own sketch), zoom x ' + Z.toFixed(1), 10, 18, { color: '#fff', size: 12 });
  const rx = pw + 80, rw = W - rx - 16, ry = 36, rh = H * 0.5;
  const P = U.plot(ctx, rx, ry, rw, rh, [0.6, 2.2], [Math.min(...d.ys) - 0.2, Math.max(...d.ys) + 0.2], { xl: 'log10 of boxes across the picture (smaller boxes to the right)', yl: 'log10 boxes touching the outline', title: 'box counting of the outline' });
  ctx.fillStyle = '#8fd3ff'; for (let i = 0; i < d.xs.length; i++) { ctx.beginPath(); ctx.arc(P.X(d.xs[i]), P.Y(d.ys[i]), 3.5, 0, 7); ctx.fill(); }
  const fx = d.xs.slice(1, 4), fy = d.ys.slice(1, 4), xm = (fx[0] + fx[1] + fx[2]) / 3, ym = (fy[0] + fy[1] + fy[2]) / 3;
  ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P.X(fx[0] - 0.1), P.Y(ym + d.sl * (fx[0] - 0.1 - xm))); ctx.lineTo(P.X(fx[2] + 0.1), P.Y(ym + d.sl * (fx[2] + 0.1 - xm))); ctx.stroke();
  U.text(ctx, 'fitted slope over the middle three sizes: ' + d.sl.toFixed(2) + '  (all five: ' + d.sl2.toFixed(2) + ')', rx, ry + rh + 36, { color: '#fff', size: 12 });
  U.text(ctx, 'a smooth outline gives 1.00; no published value for this model', rx, ry + rh + 54, { color: 'rgba(255,255,255,.7)', size: 12 });
  S.say('Model temple tower, ' + L + ' levels, copy ratio ' + r + '. Box-count slope of the outline ' + d.sl.toFixed(2) + ' (a smooth outline gives 1). The slope depends on the levels and the box range; it is a measurement of my model and not of a real temple, and no published value is claimed.');
 }
}
});
