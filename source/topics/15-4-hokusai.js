ATLAS.topic({
id: "15.4",
title: "Hokusai's Great Wave: claws on claws",
hook: "The crest of the Great Wave breaks into fingers, and the fingers into smaller fingers. It is a few levels of repeated shape, drawn by hand, and real breaking waves also have scale-free bubble sizes.",
verdict: { answer: "partly", text: "The print shows a repeating, claw-like shape over about three levels of size, an artistic device and not a measurement. Real breaking waves do produce bubbles whose size distribution follows power laws (Deane and Stokes 2002), a separate scale-free effect. I know of no verified published fractal dimension for the print, so none is claimed." },
status: "mixed",
statusNote: "The image's self-similarity is a visual observation over few levels; the bubble-size power laws are measured in the sea and in a laboratory tank. The animation is my own recursive-claw model, not a tracing of the print.",
dim: null,
tags: ["art", "Hokusai", "breaking waves", "bubbles", "self-similarity", "box counting"],
kin: ["15.2", "12.1", "12.4"],
sections: {
plain: `<p>The Great Wave off Kanagawa, a woodblock print by the Japanese artist Katsushika Hokusai, was published around 1831. The towering wave has a crest that curls over and breaks into foam. Look closely at the foam: it does not fall as random spray. It reaches down in claw-like fingers, and on each finger you can see smaller claw-shaped fingers. The shape repeats at smaller sizes, which is what makes people call the print "fractal".</p>
<p>Is it? The repetition is real: you can count about three levels, a big claw, mid-sized claws on it, and small ones at their tips. Beyond that, the artist stopped, because the woodblock cannot carve unlimited detail. A fractal in the mathematical sense has endless levels, so the print is self-similar over a limited range. Hokusai painted it long before fractals were defined, and used the claw shape as a way to give the foam movement. I know of no verified published number for the fractal dimension of the print, and claims you may see online should be taken with care.</p>
<p>Real breaking waves, though, do have a scale-free property. When a wave breaks, it traps air that breaks up into bubbles of many sizes. Measurements by Grant Deane and Dale Stokes at sea and in a tank found that the number of bubbles falls off as a power of bubble size, with one exponent for tiny bubbles and a steeper one for those bigger than about a millimetre. The change between the two happens where turbulence stops being able to break the bubbles up.</p>
<p>The animation draws a curling wave claw that carries finger-shaped claws at its tips, each of which carries smaller ones. Choose how many generations and how much smaller each one is. The fingers sway. A box-counting graph measures how much detail the outline has at each scale.</p>`,
claim: `<p>Claims: (1) the print has claw-like crest fingers repeated over a few levels of size; (2) sea-surface and laboratory measurements show bubble-size spectra with two power-law ranges, exponents about −3/2 for radii below roughly 1 mm and about −10/3 above (Deane and Stokes 2002); (3) the print's fractal dimension is not established in the literature I could verify, and the print has a smallest scale set by the woodblock.</p>`,
math: `<h3>The claw model</h3>
<p>A claw is a curved band whose direction turns steadily by a total angle <span class="m">Θ</span> along its length <span class="m">ℓ</span> and whose width tapers to a point. On each claw, at three positions towards its tip, a child claw of length <span class="m">rℓ</span> is attached, pointing outward from the curl and curling in the same sense. Repeating this for <span class="m">L</span> generations gives <span class="m">3<sup>L</sup></span> small claws. If the construction continued forever with three children per claw and ratio <span class="m">r</span>, the number of smallest claws would grow as <span class="m">3<sup>L</sup></span> while their size shrinks as <span class="m">r<sup>L</sup></span>, which would give a similarity dimension <span class="m">log 3 / log(1/r)</span> for the set of claw tips; for <span class="m">r = 0.45</span> this is about 1.38. The outline of the full shape need not have this dimension because the claws overlap and the bands have width, so I do not claim it; I measure the outline instead.</p>
<h3>Box counting</h3>
<p>The filled silhouette of the claws is drawn on a 512 × 512 grid; its boundary pixels are counted in boxes of 4, 8, 16, 32 and 64 pixels, and the dimension estimate is the slope of <span class="m">log N</span> against <span class="m">log(1/s)</span> over the middle sizes. A smooth outline gives 1. The result depends on the number of generations, because detail exists only down to the size of the smallest claw.</p>
<h3>Bubbles under breaking waves</h3>
<p>Deane and Stokes (2002) measured bubble populations created by breaking waves, in the laboratory and at sea. They found that the bubble size spectrum (number of bubbles per unit radius) follows a power law <span class="m">a<sup>−3/2</sup></span> for bubble radius <span class="m">a</span> below about 1 mm, and a steeper <span class="m">a<sup>−10/3</sup></span> above, with the change near the Hinze scale, where turbulent stresses balance surface tension. They interpreted the small-bubble part as production by fragmentation of the air sheet during the wave's collapse and the large-bubble part as turbulent break-up. This is a physical scale-free effect, and it is independent of the artwork.</p>`,
sim: `<p>The picture shows a wave claw rising from the lower left and curling over to the right, drawn in white foam on a dark blue sea. Every claw carries three child claws near its tip, each smaller by the <b>Claw ratio r</b> (0.35 to 0.60), for <b>Generations</b> from 1 to 4. The fingers sway slowly. The graph on the right is the box count of the resting shape's outline, with a fitted line. A smooth outline would give a slope of 1. The claw ratio and the number of generations both change the picture and the measurement. Nothing here comes from the print itself.</p>`,
caveats: `<p>The model is not a tracing of Hokusai's print, which I did not measure. The slope measured here depends on the number of generations and on the range of box sizes. The similarity-dimension formula is quoted only as a reference, since the claws overlap. Statements that the Great Wave is a fractal of a given dimension should be checked against a method description. The bubble spectra are for real breaking waves and their link to the claws in the artwork is only an analogy.</p>`,
frontier: `<p>Wave breaking, spray and foam are active areas of fluid dynamics: how air is entrained, how bubble size spectra depend on wave energy, and how these determine gas exchange between the ocean and the atmosphere. Image analysis of whitecaps from satellites and cameras links foam cover to wind speed. Whether foam fingers on a real crest have scale-free shapes is a separate question from the bubble statistics.</p>`,
build: `<p>Scan or download a high-resolution image of the print, trace the foam outline by threshold and compute box counts. Report the range of box sizes where the log-log line is straight and the number of octaves it spans. Then compare with a photograph of a breaking wave processed the same way.</p>`,
uses: `<p>No established practical use for the print's dimension. For breaking waves, bubble size distributions are used in studies of gas transfer between air and sea and in acoustic models of the ocean surface layer, as described in the oceanographic literature (see Deane and Stokes 2002 for the physical background).</p>`
},
sources: [
 { t: "G. B. Deane, M. D. Stokes, Scale dependence of bubble creation mechanisms in breaking waves, Nature 418 (2002) 839–844.", u: "https://doi.org/10.1038/nature00967" },
 { t: "K. Hokusai, Under the Wave off Kanagawa (the Great Wave), woodblock print, c. 1831, Metropolitan Museum of Art and other collections." },
 { t: "B. B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982)." },
 { t: "K. Falconer, Fractal Geometry: Mathematical Foundations and Applications, Wiley (2014), chapter on box-counting dimension." }
],
controls: [
 { k: "L", label: "Generations of claws", min: 1, max: 4, step: 1, v: 3 },
 { k: "r", label: "Claw ratio r", min: 0.35, max: 0.6, step: 0.05, v: 0.45 }
],
sim: {
 init(S) {
  const d = S.data, p = S.p, L = p.L, r = p.r;
  // claw drawing in unit coordinates, y up. returns nothing; draws via callback
  d.claw = function (c, X, Y, x0, y0, th, len, k, ph, sway, mode, wscale) {
   const turn = (2.0 - 0.28 * k) + sway * 0.14 * Math.sin(ph + k * 1.3), n = 18, left = [], right = [], pts = [];
   let x = x0, y = y0, a = th; const w0 = len * 0.17 * wscale;
   for (let i = 0; i <= n; i++) { const t = i / n; pts.push([x, y, a]); const w = w0 * Math.pow(1 - t, 0.85) * (0.45 + 0.55 * Math.min(1, t * 6)); left.push([x - Math.sin(a) * w, y + Math.cos(a) * w]); right.push([x + Math.sin(a) * w, y - Math.cos(a) * w]); a -= turn / n; x += Math.cos(a) * len / n; y += Math.sin(a) * len / n; }
   c.beginPath(); c.moveTo(X(left[0][0]), Y(left[0][1])); for (let i = 1; i <= n; i++) c.lineTo(X(left[i][0]), Y(left[i][1])); for (let i = n; i >= 0; i--) c.lineTo(X(right[i][0]), Y(right[i][1])); c.closePath();
   if (mode === 0) { c.fillStyle = k === 0 ? '#e9f3fb' : '#f6fbff'; c.fill(); c.strokeStyle = 'rgba(12,35,80,.9)'; c.lineWidth = 1.2; c.stroke(); } else { c.fillStyle = '#000'; c.fill(); }
   if (k < L - 1) for (const t of [0.5, 0.72, 0.93]) { const q = pts[Math.round(t * n)]; d.claw(c, X, Y, q[0], q[1], q[2] + 0.95, len * r, k + 1, ph + t * 2, sway, mode, wscale * 1.0); }
  };
  const M = 512, cv = document.createElement('canvas'); cv.width = M; cv.height = M; const c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, M, M);
  const sc = M * 0.4; d.claw(c, x => M * 0.28 + x * sc, y => M * 0.9 - y * sc, 0, 0, 1.15, 1.9, 0, 0, 0, 1, 1);
  const id = c.getImageData(0, 0, M, M).data, fill = new Uint8Array(M * M); for (let i = 0; i < M * M; i++) fill[i] = id[i * 4] < 128 ? 1 : 0;
  const bd = new Uint8Array(M * M); for (let y = 1; y < M - 1; y++) for (let x = 1; x < M - 1; x++) { const i = y * M + x; if (fill[i] && (!fill[i - 1] || !fill[i + 1] || !fill[i - M] || !fill[i + M])) bd[i] = 1; }
  d.xs = []; d.ys = []; for (const s of [4, 8, 16, 32, 64]) { const nb = M / s, seen = new Uint8Array(nb * nb); let cnt = 0; for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) if (bd[y * M + x]) { const kk = ((y / s) | 0) * nb + ((x / s) | 0); if (!seen[kk]) { seen[kk] = 1; cnt++; } } d.xs.push(Math.log10(M / s)); d.ys.push(Math.log10(Math.max(1, cnt))); }
  d.sl = S.U.slope(d.xs.slice(1, 4), d.ys.slice(1, 4));
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const pw = W * 0.56, ph = H - 40, g = ctx.createLinearGradient(0, 28, 0, 28 + ph); g.addColorStop(0, '#2a4d86'); g.addColorStop(1, '#0d2147');
  ctx.fillStyle = g; ctx.fillRect(8, 28, pw, ph);
  ctx.save(); ctx.beginPath(); ctx.rect(8, 28, pw, ph); ctx.clip();
  const sc = ph * 0.36, bx = 8 + pw * 0.1, by = 28 + ph * 0.9;
  // sea body
  ctx.fillStyle = '#183868'; ctx.beginPath(); ctx.moveTo(8, 28 + ph); ctx.lineTo(8, by - 0.05 * sc); for (let i = 0; i <= 20; i++) { const x = 8 + pw * i / 20; ctx.lineTo(x, by - 0.05 * sc - 0.06 * sc * Math.sin(i * 0.9 + S.t * 1.3)); } ctx.lineTo(8 + pw, 28 + ph); ctx.closePath(); ctx.fill();
  d.claw(ctx, x => bx + x * sc, y => by - y * sc, 0, 0, 1.15, 1.9, 0, S.t * 1.4, 1, 0, 1);
  ctx.restore();
  U.text(ctx, 'wave crest breaking into claws (my own model, not a tracing of the print)', 10, 18, { color: '#fff', size: 12 });
  const rx = pw + 90, rw = W - rx - 16, ry = 36, rh = H * 0.5;
  const P = U.plot(ctx, rx, ry, rw, rh, [0.6, 2.2], [Math.min(...d.ys) - 0.2, Math.max(...d.ys) + 0.2], { xl: 'log10 of boxes across the picture (smaller boxes to the right)', yl: 'log10 boxes touching the outline', title: 'box counting of the outline at rest' });
  ctx.fillStyle = '#8fd3ff'; for (let i = 0; i < d.xs.length; i++) { ctx.beginPath(); ctx.arc(P.X(d.xs[i]), P.Y(d.ys[i]), 3.5, 0, 7); ctx.fill(); }
  const fx = d.xs.slice(1, 4), fy = d.ys.slice(1, 4), xm = (fx[0] + fx[1] + fx[2]) / 3, ym = (fy[0] + fy[1] + fy[2]) / 3;
  ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P.X(fx[0] - 0.1), P.Y(ym + d.sl * (fx[0] - 0.1 - xm))); ctx.lineTo(P.X(fx[2] + 0.1), P.Y(ym + d.sl * (fx[2] + 0.1 - xm))); ctx.stroke();
  U.text(ctx, 'fitted slope over the middle three sizes: ' + d.sl.toFixed(2), rx, ry + rh + 36, { color: '#fff', size: 12 });
  U.text(ctx, 'smooth outline = 1.00; no verified published value for the print', rx, ry + rh + 54, { color: 'rgba(255,255,255,.7)', size: 12 });
  S.say('Claw model, ' + p.L + ' generations, ratio ' + p.r + '. Box-count slope of the outline at rest ' + d.sl.toFixed(2) + ' (a smooth outline gives 1). No verified published dimension of the Great Wave exists; real breaking waves have bubble-size power laws with exponents about -3/2 and -10/3 (Deane and Stokes 2002).');
 }
}
});
