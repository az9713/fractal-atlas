// node make.cjs data.json out.html   Writes the page "How fractal is each world?" from the facts of each world (data.json, from get.cjs) and the comments in comments.cjs.
const fs = require('fs'), [, , dataPath, outPath] = process.argv, D = JSON.parse(fs.readFileSync(dataPath, 'utf8')), C = require('./comments.cjs');
const byId = Object.fromEntries(D.map(d => [d.id, d])), miss = D.filter(d => !C[d.id]).map(d => d.id), extra = Object.keys(C).filter(k => !byId[k]);
if (miss.length || extra.length) throw new Error('comments: missing ' + miss + ' extra ' + extra);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const TIER = {
  A1: ['Exact fractal, finite stage', 'The limit is a fractal, proved. The world draws an early stage of it.', 'a1'],
  A2: ['Exact rule, fractal not proved', 'The rule is exact, and the shape looks fractal, but no dimension is proved.', 'a2'],
  B: ['Random fractal model', 'A random model that is fractal on average, for an endless system. Most values come from simulations.', 'b'],
  C: ['Fractal-like over a limited range', 'A real thing, or a design, that repeats over a few levels or one to two decades of size, then stops.', 'c'],
  D: ['Not a fractal', 'The atlas says no. The world is in the gallery as a lookalike, or to explain a myth.', 'd']
};
const FLAG = { '2d': 'value for the plane, world in space', fill: 'the limit fills space', open: 'no proved dimension', few: 'a few levels only' };
const ORDER = ['A1', 'A2', 'B', 'C', 'D'], count = Object.fromEntries(ORDER.map(t => [t, D.filter(d => C[d.id][0] === t).length]));
const badge = t => `<span class="tag ${TIER[t][2]}">${TIER[t][0]}</span>`;
const site = 'https://az9713.github.io/fractal-atlas/';

/* figure 1: the five groups, one bar */
const fig1 = (() => { const W = 760, H = 64, n = D.length; let x = 0; const seg = ORDER.map(t => { const w = count[t] / n * W, s = `<rect x="${(x + 1).toFixed(1)}" y="8" width="${Math.max(0, w - 2).toFixed(1)}" height="30" rx="4" class="f${TIER[t][2]}"><title>${TIER[t][0]}: ${count[t]} worlds</title></rect><text x="${(x + w / 2).toFixed(1)}" y="28" text-anchor="middle" class="in">${count[t]}</text><text x="${(x + w / 2).toFixed(1)}" y="56" text-anchor="middle" class="lab">${t}</text>`; x += w; return s; }).join('');
  return `<svg class="d" viewBox="0 0 ${W} ${H}" role="img" aria-label="${ORDER.map(t => `${TIER[t][0]}: ${count[t]}`).join('; ')}">${seg}</svg>`; })();

/* figure 2: box counts of the 12-fold dragon of the world, measured */
const BOX = [[128, 1], [64, 2], [32, 6], [16, 20], [8, 66], [4, 225], [2, 773], [1, 2558], [0.5, 6654], [0.25, 14846], [0.125, 31230], [0.0625, 63998], [0.03125, 129534]];
const fit = P => { const n = P.length, mx = P.reduce((s, p) => s + p[0], 0) / n, my = P.reduce((s, p) => s + p[1], 0) / n; let a = 0, b = 0; for (const [x, y] of P) { a += (x - mx) * (y - my); b += (x - mx) ** 2; } const k = a / b; return [k, my - k * mx]; };
const fig2 = (() => {
  const P = BOX.map(([e, N]) => [Math.log10(6 * 95 / (6 * e)), Math.log10(N), e]), W = 760, H = 380, L = 64, R = 24, T = 20, B = 52, X = v => L + (v + .15) / (3.6 + .15) * (W - L - R), Y = v => H - B - v / 5.4 * (H - T - B);
  const up = P.filter(p => p[2] <= 16 && p[2] >= 1), lo = P.filter(p => p[2] <= .25), [k1, c1] = fit(up), [k2, c2] = fit(lo);
  let g = ''; for (let v = 0; v <= 5; v++) g += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" class="grid"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end" class="ax">10<tspan dy="-6" font-size="10">${v}</tspan></text>`;
  for (let v = 0; v <= 3.5; v += .5) g += `<text x="${X(v)}" y="${H - B + 20}" text-anchor="middle" class="ax">${v % 1 ? '' : '10'}${v % 1 ? '' : `<tspan dy="-6" font-size="10">${v}</tspan>`}</text>`;
  const ln = (k, c, a, b, cls) => `<line x1="${X(a)}" y1="${Y(k * a + c)}" x2="${X(b)}" y2="${Y(k * b + c)}" class="${cls}"/>`;
  const seg = X(Math.log10(95)); g += `<line x1="${seg}" x2="${seg}" y1="${T}" y2="${H - B}" class="mark"/><text x="${seg - 6}" y="${T + 14}" text-anchor="end" class="ax">box = one segment, 6 m</text>`;
  g += ln(k1, c1, .6, 2.15, 'fit1') + ln(k2, c2, 2.3, 3.6, 'fit2');
  g += P.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" class="pt"><title>box ${+(6 * p[2]).toFixed(3)} m: ${Math.round(10 ** p[1]).toLocaleString('en')} boxes</title></circle>`).join('');
  g += `<text x="${X(1.25)}" y="${Y(k1 * 1.25 + c1) - 14}" text-anchor="end" class="lab">slope ${k1.toFixed(2)} above one segment</text><text x="${X(3.0)}" y="${Y(k2 * 3.0 + c2) + 40}" text-anchor="middle" class="lab">slope ${k2.toFixed(2)}: straight lines</text>`;
  g += `<text x="${(L + W - R) / 2}" y="${H - 8}" text-anchor="middle" class="ax">size of the whole dragon ÷ size of the box (log scale)</text><text transform="translate(16 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle" class="ax">boxes that touch the strip</text>`;
  return { svg: `<svg class="d" viewBox="0 0 ${W} ${H}" role="img" aria-label="Box counts of the 12-fold dragon: slope ${k1.toFixed(2)} for boxes larger than one segment, ${k2.toFixed(2)} for smaller boxes">${g}</svg>`, k1, k2, P };
})();

/* figure 3: how many decades of size each world, or each real object, shows */
const DEC = [['Menger sponge world, 6 levels', 243 / .333, 'w'], ['Quantum carpet world, 511 waves', 256, 'w'], ['Fractal island world, waves to 5.5 m', 1400 / 5.5, 'w'], ['Dragon world, 12 folds', 570 / 6, 'w'], ['Random-walker cluster world, 9,000 walkers', 10 ** (Math.log10(9000) / 2.5), 'w'], ['Hilbert curve world, 4 levels', 16, 'w'], ['Real cauliflower, 10 cm to 1 mm', 100, 'r'], ['Real crop roots, 21 mm to 0.28 mm', 75, 'r'], ['Real crumpled paper', 10, 'r'], ['Real trabecular bone', 10, 'r']];
const fig3 = (() => { const W = 760, row = 30, L = 300, R = 60, H = DEC.length * row + 40, X = v => L + v / 3.2 * (W - L - R); let g = ''; for (let v = 0; v <= 3; v++) g += `<line x1="${X(v)}" x2="${X(v)}" y1="8" y2="${H - 30}" class="grid"/><text x="${X(v)}" y="${H - 12}" text-anchor="middle" class="ax">${v}</text>`;
  DEC.forEach(([n, r, k], i) => { const y = 12 + i * row, v = Math.log10(r); g += `<text x="${L - 10}" y="${y + 15}" text-anchor="end" class="lab">${n}</text><rect x="${L}" y="${y + 3}" width="${Math.max(2, X(v) - L - 2).toFixed(1)}" height="18" rx="4" class="${k === 'w' ? 'fa1' : 'fc'}"><title>${n}: ${v.toFixed(1)} decades</title></rect><text x="${X(v) + 6}" y="${y + 16}" class="ax">${v.toFixed(1)}</text>`; });
  return `<svg class="d" viewBox="0 0 ${W} ${H}" role="img" aria-label="Decades of size shown: ${DEC.map(d => `${d[0]} ${Math.log10(d[1]).toFixed(1)}`).join('; ')}">${g}</svg>`; })();

/* the table of all worlds */
const rows = D.slice().sort((a, b) => ORDER.indexOf(C[a.id][0]) - ORDER.indexOf(C[b.id][0]) || a.title.localeCompare(b.title)).map(d => {
  const [t, f, txt] = C[d.id], plate = `<a href="${site}#t${d.plate.replace('.', '-')}">plate ${d.plate}</a>`, v = d.ans ? `<br><span class="mut">Atlas verdict: ${esc(d.ans)}${d.status ? ', ' + esc(d.status) : ''}</span>` : d.status ? `<br><span class="mut">Atlas status: ${esc(d.status)}</span>` : '';
  return `<tr data-t="${t}"><td><a href="../worlds/#${d.id}">${esc(d.title)}</a><br>${plate}</td><td>${badge(t)}${f.map(x => `<br><span class="flag">${FLAG[x]}</span>`).join('')}${v}</td><td>${txt}</td></tr>`;
}).join('\n');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="description" content="How fractal is each of the ${D.length} 3D worlds of the fractal atlas? Exact fractals at a finite stage, random models, things that are fractal-like over a limited range, and things that are not fractals at all, with the mathematics.">
<title>How fractal is each world? An honest guide to the ${D.length} 3D worlds</title>
<script>
window.MathJax = { tex: { inlineMath: [['$','$']], displayMath: [['$$','$$']], tags: 'ams' }, svg: { fontCache: 'global' } };
</script>
<script src="https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-mml-svg.js" integrity="sha384-msWocAZtTDh+149KSxjbRTGVfGbDjiff/j0JX1iu/A/GxxTWSu6ozNemlfkag/8d" crossorigin="anonymous" async></script>
<style>
:root{--bg:#0f172a;--card:#1e293b;--ink:#e2e8f0;--ink2:#cbd5e1;--mut:#94a3b8;--a:#fb923c;--b:#2dd4bf;--line:#334155;--A1:#2dd4bf;--A2:#5eead4;--B:#60a5fa;--C:#fbbf24;--D:#fb7185}
*{box-sizing:border-box}
body{max-width:58rem;margin:0 auto;padding:2.5rem 1.25rem 5rem;background:var(--bg);color:var(--ink2);font:17px/1.65 system-ui,"Segoe UI",sans-serif;counter-reset:fig}
h1,h2,h3{color:var(--ink);line-height:1.2}
h1{font-size:clamp(2rem,5vw,2.8rem);letter-spacing:-.02em;margin:0 0 .6rem}
h2{font-size:1.6rem;margin:3.2rem 0 .8rem;padding-top:1.2rem;border-top:1px solid var(--line)}
h3{font-size:1.15rem;margin:1.8rem 0 .4rem}
a{color:var(--b)}:focus-visible{outline:3px solid var(--b);outline-offset:2px}
.lead{font-size:1.15rem;color:var(--ink)}
.warn{background:#3b1d24;border-left:4px solid var(--D);border-radius:8px;padding:.9rem 1.1rem;margin:1.4rem 0;color:var(--ink)}
.go{display:inline-block;margin:.4rem .8rem .4rem 0;padding:.6rem 1.1rem;border-radius:8px;background:var(--b);color:#06231f;font-weight:600;text-decoration:none}
.toc{columns:2;column-gap:2rem;padding:1rem 1.2rem 1rem 2.4rem;background:var(--card);border-radius:12px;margin:1.5rem 0}
@media(max-width:600px){.toc{columns:1}}
.def,.thm,.prop{background:var(--card);border-radius:10px;padding:.9rem 1.1rem;margin:1.2rem 0}
.def>b:first-child,.thm>b:first-child,.prop>b:first-child{color:var(--a)}
.proof{margin:.8rem 0 1.4rem;padding-left:1.1rem}.proof::before{content:"Proof. ";font-style:italic;color:var(--ink)}
.tbl{overflow-x:auto;margin:1.2rem 0}
table{border-collapse:collapse;width:100%;font-size:.92rem}
th,td{text-align:left;vertical-align:top;padding:.55rem .7rem;border-bottom:1px solid var(--line)}
th{color:var(--ink)}td:first-child{min-width:10rem}td:nth-child(2){min-width:11rem}
.tag{display:inline-block;padding:.05rem .5rem;border-radius:99px;font-size:.82rem;font-weight:600;color:#0b1222;white-space:nowrap}
.tag.a1{background:var(--A1)}.tag.a2{background:var(--A2)}.tag.b{background:var(--B)}.tag.c{background:var(--C)}.tag.d{background:var(--D)}
@media(max-width:640px){#worlds thead{display:none}#worlds tr{display:block;padding:.7rem 0;border-bottom:1px solid var(--line)}#worlds td{display:block;border:0;padding:.2rem 0;min-width:0}}
.flag{font-size:.8rem;color:var(--a)}.mut{font-size:.8rem;color:var(--mut)}
.keys{display:grid;grid-template-columns:auto 1fr;gap:.5rem 1rem;align-items:baseline;margin:1rem 0}
figure{margin:1.6rem 0;counter-increment:fig}
figcaption{color:var(--mut);font-size:.92rem;margin-top:.5rem}
figcaption::before{content:"Fig. " counter(fig) ". ";color:var(--a);font-weight:600}
svg.d{width:100%;height:auto;background:var(--card);border-radius:10px;display:block}
svg.d text{font:13px system-ui,"Segoe UI",sans-serif;fill:var(--ink)}svg.d .ax{fill:var(--mut);font-size:12px}svg.d .in{fill:#0b1222;font-weight:700}svg.d .lab{fill:var(--ink)}
svg.d .grid{stroke:#334155;stroke-width:1}svg.d .mark{stroke:#94a3b8;stroke-dasharray:4 4;stroke-width:1.5}
svg.d .pt{fill:#e2e8f0;stroke:#1e293b;stroke-width:2}svg.d .fit1{stroke:var(--A1);stroke-width:2.5}svg.d .fit2{stroke:var(--a);stroke-width:2.5}
svg.d .fa1{fill:var(--A1)}svg.d .fa2{fill:var(--A2)}svg.d .fb{fill:var(--B)}svg.d .fc{fill:var(--C)}svg.d .fd{fill:var(--D)}
.filt{display:flex;flex-wrap:wrap;gap:.4rem;margin:.6rem 0}.filt button{font:inherit;font-size:.85rem;padding:.3rem .7rem;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}.filt button[aria-pressed=true]{border-color:var(--b);color:var(--b)}
mjx-container{color:var(--ink)}
mjx-container[display="true"]{max-width:100%;min-width:0!important;overflow-x:auto;overflow-y:hidden;padding:.2rem 0}
mjx-container:not([display="true"]){display:inline-block;max-width:100%;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;vertical-align:middle}
</style>
</head>
<body>
<main>
<h1>How fractal is each world?</h1>
<p class="lead">The gallery has ${D.length} worlds in 3D. They are not all fractals, and none of them is a perfect fractal. This page says, for each world, how close it comes, and what the mathematics proves.</p>
<p><a class="go" href="../worlds/">Open the 3D gallery</a> <a href="fractal-worlds.html">How the worlds were made</a> &nbsp; <a href="${site}">Fractal atlas</a></p>

<div class="warn"><b>Read this first.</b> A fractal is a limit: it has new detail at every scale, without end. A computer can draw only a finite stage. So every world in the gallery stops somewhere: at 12 folds, at 6 levels, at 9,000 grains, at waves no shorter than 5.5 m. Below that size the world is smooth. The honest question for each world is: <i>is the thing that it approximates a fractal, and over how many scales does the world show it?</i> The answer differs a lot from world to world.</div>

<figure>${fig1}<figcaption>The ${D.length} worlds in five groups. A1: ${count.A1} exact fractals with a proved dimension, shown at a finite stage. A2: ${count.A2} exact rules whose shape looks fractal but has no proved dimension. B: ${count.B} random models that are fractal on average. C: ${count.C} real things or designs that are fractal-like over a limited range. D: ${count.D} that are not fractals.</figcaption></figure>

<ol class="toc">
<li><a href="#what">What "fractal" means</a></li>
<li><a href="#finite">Why no world is a fractal</a></li>
<li><a href="#groups">The five groups</a></li>
<li><a href="#exact">Group A: exact fractals</a></li>
<li><a href="#random">Group B: random fractals</a></li>
<li><a href="#limited">Group C: a limited range</a></li>
<li><a href="#not">Group D: not fractals</a></li>
<li><a href="#all">All ${D.length} worlds</a></li>
<li><a href="#read">How to read a world</a></li>
<li><a href="#sources">Sources</a></li>
</ol>

<h2 id="what">1. What "fractal" means</h2>
<p>There is no single definition. Mathematicians use dimensions, and a set is called fractal when its dimension tells you more than its topology does. Three dimensions matter on this page.</p>
<div class="def"><b>Definition 1 (box-counting dimension).</b> Cover a bounded set $F$ with a grid of cubes of side $\\varepsilon$, and let $N(\\varepsilon)$ be the number of cubes that touch $F$. If the limit exists,
$$\\dim_B F=\\lim_{\\varepsilon\\to0}\\frac{\\log N(\\varepsilon)}{\\log(1/\\varepsilon)}.\\tag{1}$$
So $N(\\varepsilon)\\approx c\\,\\varepsilon^{-D}$: on a log-log plot of $N$ against $1/\\varepsilon$, the points lie on a line of slope $D$.</div>
<div class="def"><b>Definition 2 (Hausdorff dimension).</b> For $s\\ge0$ let
$$\\mathcal H^s(F)=\\lim_{\\delta\\to0}\\,\\inf\\Big\\{\\sum_i(\\operatorname{diam}U_i)^s:\\ F\\subset\\bigcup_i U_i,\\ \\operatorname{diam}U_i\\le\\delta\\Big\\}.\\tag{2}$$
There is one number $\\dim_H F$ such that $\\mathcal H^s(F)=\\infty$ for $s<\\dim_H F$ and $\\mathcal H^s(F)=0$ for $s>\\dim_H F$. Always $\\dim_H F\\le\\dim_B F$ when both exist.</div>
<div class="def"><b>Definition 3 (similarity dimension).</b> If $F$ is made of $m$ copies of itself, scaled by $r_1,\\dots,r_m$, and the copies do not overlap too much (the open set condition), then $\\dim_H F=\\dim_B F=s$, where
$$\\sum_{i=1}^m r_i^{\\,s}=1.\\tag{3}$$
For $m$ equal copies at scale $r$ this gives $s=\\log m/\\log(1/r)$ (Moran 1946, Hutchinson 1981).</div>
<p>Mandelbrot (1982) called a set fractal when its Hausdorff dimension is larger than its topological dimension. Two cases on this page show why the definition needs care:</p>
<ul>
<li><b>A whole number can still be fractal.</b> The Sierpinski tetrahedron in the <a href="../worlds/#kigami">heat world</a> has $4$ copies at scale $\\tfrac12$, so $s=\\log4/\\log2=2$. But it is a web of points and edges, with topological dimension 1. It is a fractal.</li>
<li><b>A fraction is not needed, and self-similarity is not enough.</b> The logarithmic spiral of the <a href="../worlds/#nautilus">nautilus</a> is exactly self-similar, but it is a smooth curve of dimension 1. It is not a fractal.</li>
</ul>
<p><b>Random sets.</b> Many worlds are random. A random set is called statistically self-similar when a part, enlarged, has the same probability law as the whole. For a cluster, the usual measure is the mass inside a radius $R$:
$$M(R)\\propto R^{D}\\qquad(a\\ll R\\ll L),\\tag{4}$$
where $a$ is the size of one grain and $L$ the size of the cluster. For a random surface $h(x)$, the condition is $h(\\lambda x)\\overset{d}{=}\\lambda^{H}h(x)$; the graph of such a surface has dimension $3-H$.</p>
<p><b>Multifractals.</b> Some worlds show a measure, not a set: energy in turbulence, or where an electron is likely to be. Then one number is not enough. Split space into boxes of side $\\varepsilon$ with shares $\\mu_i$ of the measure; the exponents $\\tau(q)$ in $\\sum_i\\mu_i^{\\,q}\\propto\\varepsilon^{\\tau(q)}$ give a whole spectrum of dimensions. For the binomial cascade of the <a href="../worlds/#cascade">turbulence world</a>, which gives the share $p$ to one half and $1-p$ to the other at each cut, $\\tau(q)=-\\log_2\\big(p^q+(1-p)^q\\big)$.</p>

<h2 id="finite">2. Why no world is a fractal</h2>
<p>Every world is a finite union of simple pieces: cubes, segments, triangles, balls or the cells of a grid. Such a set always has a whole-number dimension.</p>
<div class="prop"><b>Proposition 1.</b> Let $F=P_1\\cup\\dots\\cup P_n$ be a finite union of pieces, each a smooth $k$-dimensional piece of curve, surface or solid. Then $\\dim_H F=\\dim_B F=k$.</div>
<p class="proof">Hausdorff and box dimension of a finite union is the largest dimension of its parts, and each smooth $k$-dimensional piece has dimension $k$. $\\square$</p>
<p>So the fractal is never in the world itself. It is in the law that the world follows over a window of sizes. For the Menger sponge the window can be written exactly.</p>
<div class="prop"><b>Proposition 2 (the Menger sponge with $L$ levels).</b> Let $M_L$ be the sponge of side $\\ell$ after $L$ levels, and count it with half-open boxes of side $\\varepsilon_k=\\ell\\,3^{-k}$ that are aligned with its grid (a box that only touches a face of the solid does not count). Then
$$N(\\varepsilon_k)=\\begin{cases}20^{\\,k}, & k\\le L,\\\\ 20^{L}\\,27^{\\,k-L}, & k>L.\\end{cases}\\tag{5}$$
The log-log slope is $\\log20/\\log3\\approx2.727$ for boxes larger than the smallest hole, and exactly 3 for smaller boxes: $\\dim_B M_L=3$.</div>
<p class="proof">For $k\\le L$, each of the $20^k$ cubes of level $k$ is a box of the grid and contains solid, and every other box of that size is a hole. For $k>L$, each of the $20^L$ solid cubes of level $L$ is full, so it contains $27^{k-L}$ boxes of side $\\varepsilon_k$. $\\square$</p>
<p>The same thing happens in every world: the slope is the fractal value over a window, and a whole number below the smallest piece. Figure 2 shows it, measured on the dragon world itself.</p>
<figure>${fig2.svg}<figcaption>Box counts of the strip in the <a href="../worlds/#dragon">dragon world</a> at 12 folds, 4,096 segments. For boxes larger than one segment the slope is ${fig2.k1.toFixed(2)}: the strip is starting to fill the plane. The limit has slope 2, but 12 folds are not enough to reach it. For boxes smaller than one segment the slope is ${fig2.k2.toFixed(2)}: there the world is only straight lines. Each point is a measurement; hover for the numbers.</figcaption></figure>
<p><b>Decades of scale.</b> The width of the window is the useful number. If the smallest piece has size $\\delta$ and the whole has size $L$, the world shows
$$\\Delta=\\log_{10}(L/\\delta)\\ \\text{decades}.\\tag{6}$$
For a random cluster of $N$ grains with dimension $D$, equation (4) gives $L/a\\approx N^{1/D}$, so $\\Delta\\approx\\tfrac1D\\log_{10}N$: 9,000 grains with $D\\approx2.5$ give only about 1.6 decades. Real objects are no better. A survey of experimental reports of fractals in physics found that most of them spanned between about half a decade and two decades, around 1.3 on average (Avnir, Biham, Lidar and Malcai 1998).</p>
<figure>${fig3}<figcaption>Decades of size, $\\log_{10}(L/\\delta)$, in some worlds (teal) and in some real objects (amber), from the figures on their plates. A true fractal would need an endless bar. The worlds show about as many decades as real objects do, some a little more; none comes near an endless range.</figcaption></figure>

<h2 id="groups">3. The five groups</h2>
<p>Each world is put in one group, from the verdict and the status on its atlas plate. A few short flags add the most common warnings.</p>
<div class="keys">${ORDER.map(t => `${badge(t)}<span>${TIER[t][1]} <b>${count[t]} worlds.</b></span>`).join('')}</div>
<div class="keys"><span class="flag">value for the plane, world in space</span><span>The number quoted on the plate was measured or proved for a flat version. The world is in space, where the value is different and often unknown.</span><span class="flag">the limit fills space</span><span>The limit has a whole-number dimension equal to that of the space it fills. Only its edge, or its way of filling, is fractal.</span><span class="flag">no proved dimension</span><span>No dimension of the shape is proved; values are numerical, measured or absent.</span><span class="flag">a few levels only</span><span>The real thing repeats only a few times.</span></div>

<h2 id="exact">4. Group A: exact fractals at a finite stage</h2>
<p>These worlds are as close to true fractals as a computer can come. Their rules are exact, and the world is a faithful early stage of the limit. There are two kinds.</p>
<h3>A1: the limit is a proved fractal (${count.A1} worlds)</h3>
<p><b>Menger sponge.</b> 20 copies at scale $\\tfrac13$ give $\\dim=\\log20/\\log3\\approx2.7268$. The volume left after $L$ levels is $(20/27)^L\\to0$, and the surface area grows without bound. The world draws at most 6 levels in a 243 m cube, and up to 10 for a small visitor, so the window is about 2.9 decades (Proposition 2).</p>
<p><b>Sponge from four dimensions.</b> The 4D sponge has 48 copies at scale $\\tfrac13$: $\\log48/\\log3\\approx3.5237$. The world is a 3D slice. By the slicing theorems of Marstrand (1954) and Mattila (1975), slices of a set of dimension $D$ have dimension at most $D-1$ for almost every slice, and exactly $D-1$ for many. That is a statement about typical slices, so the number $\\approx2.52$ for the slice you see is likely, not proved.</p>
<p><b>Dragon.</b> The strip folded $n$ times has $2^n-1$ creases. The turn at crease $k=2^j m$ ($m$ odd) is left if $m\\equiv1\\pmod 4$ and right if $m\\equiv3$. In the complex plane the limit is the attractor of
$$f_1(z)=\\tfrac{1+i}{2}\\,z,\\qquad f_2(z)=1-\\tfrac{1-i}{2}\\,z,\\tag{7}$$
two similarities of ratio $1/\\sqrt2$, so $2\\,(1/\\sqrt2)^s=1$ gives $s=2$. The limit is a tile with an area: as a set it is not fractal, because it fills a patch of the plane. Its edge is the fractal: $\\dim=2\\log\\lambda/\\log2\\approx1.5236$, where $\\lambda$ is the real root of $\\lambda^3-\\lambda^2-2=0$. The world shows 12 folds, and figure 2 shows that even its window is still far from slope 2.</p>
<p><b>Hilbert curve.</b> A continuous curve whose image is the whole cube. The image has dimension 3, a whole number, so the image is not a fractal set. What is fractal is the curve as a map: it is Hölder continuous with exponent $1/3$ and no better. The world draws 4 levels, $8^4$ cells, about 1.2 decades.</p>
<p><b>Sierpinski tetrahedron.</b> 4 copies at scale $\\tfrac12$: dimension exactly 2, a whole number, but fractal, because its topological dimension is 1. A random walker on it spreads as $\\langle r^2\\rangle\\propto t^{2/d_w}$ with $d_w=\\log6/\\log2$, so $2/d_w\\approx0.774$, slower than the 1 of ordinary diffusion. That is a proved property of the limit, and the world's 500 walkers show it over a few levels.</p>
<p><b>Apollonian balls and the Kleinian group.</b> In the packing, the curvatures $b_i=1/r_i$ of five touching balls satisfy Soddy's rule
$$\\Big(\\sum_{i=1}^5 b_i\\Big)^2=3\\sum_{i=1}^5 b_i^{\\,2},\\qquad b'=b_1+b_2+b_3+b_4-b_5.\\tag{8}$$
The set left after all the balls is a fractal. The value $1.30568$ (McMullen 1998) is proved for circles in the plane; for balls in space only numerical values near 2.47 are known. The Kleinian world draws the balls of a group of Möbius maps up to a fixed word length; its limit set is a proved fractal, with a dimension that depends on the parameter.</p>
<p><b>Quantum carpet.</b> A particle in a box of width 1 has $\\psi(x,t)=\\sum_n c_n\\sqrt2\\sin(n\\pi x)\\,e^{-in^2t}$. At rational times $t=2\\pi p/q$ the wave is a finite sum of copies of the start; at irrational times Berry (1996) showed that the graph of $\\operatorname{Re}\\psi$ in $x$ has dimension $3/2$ for almost every time. The world sums 511 waves, so the roughness stops at about 1 m in a well 256 m wide, and its height is $|\\psi|$, whose dimension is not proved.</p>
<p><b>Fracton.</b> Lucas's theorem makes Pascal's triangle modulo 2 an exact Sierpinski pattern: $\\binom{n}{k}$ is odd exactly when the binary digits of $k$ are a subset of those of $n$. In space the same rule gives a Sierpinski tetrahedron. <b>Tetrabrot.</b> A 3D slice of a 4D set; its boundary has dimension 4, from Shishikura's theorem (1998) that the boundary of the Mandelbrot set has dimension 2.</p>
<h3>A2: the rule is exact, the fractal is not proved (${count.A2} worlds)</h3>
<p>The quaternion Julia set, the Mandelbox and the cubic set are drawn with a distance estimate. For the orbit $z_{n+1}=z_n^2+c$ with derivative $z_n'$, the estimate is
$$d\\approx\\frac{|z_n|\\,\\ln|z_n|}{2\\,|z_n'|}.\\tag{9}$$
In the plane it is within a factor of 4 of the true distance to the set, by the Koebe quarter theorem. In four dimensions the maps are not conformal, the theorem does not apply, and the estimate is not proved: the notes report 17 failures in 20,000 tests for the Julia set. No dimension is known for these shapes, and the atlas claims none. The sandpile identity and the mirror balls are exact computations whose fractal structure is known from theory and experiment, but whose dimension is not proved.</p>

<h2 id="random">5. Group B: random fractals (${count.B} worlds)</h2>
<p>These worlds come from random models: walkers that stick, clusters that join, grids with random bonds, random waves. A model of this kind is fractal in the statistical sense of equation (4), and only in the limit of an endless system. Three warnings apply to almost all of them.</p>
<ol>
<li><b>Most values are numerical.</b> For diffusion-limited aggregation in the plane, the value 1.71 comes from simulations; the only proof is Kesten's bound $R_n\\le Cn^{2/3}$, which gives $D\\ge3/2$. For cluster-cluster aggregation (soot, colloids, dust) no derivation exists.</li>
<li><b>Many proved values are for the plane.</b> Percolation has the cluster dimension $91/48$ and the hull dimension $7/4$, proved for the triangular grid in the plane (Smirnov 2001; Lawler, Schramm and Werner). The Ising model has $187/96$ in the plane. The flat walk that does not cross itself has $4/3$, which is still a conjecture. The worlds are in space, where these numbers do not hold: percolation in space has $D\\approx2.52$ from simulations, and the Ising model in space has no exact values at all.</li>
<li><b>The window is small.</b> By $\\Delta\\approx\\tfrac1D\\log_{10}N$, the clusters of 1,000 to 9,000 grains in these worlds span about 1.5 to 1.8 decades. A grid of 32 cells gives 1.5 decades.</li>
</ol>
<p>Some worlds of this group are fractal by construction. The island is a fractional Brownian surface, $h(\\lambda x)\\overset{d}{=}\\lambda^Hh(x)$, with graph dimension $3-H$, drawn with waves down to 5.5 m on a 1,400 m map (2.4 decades). The cosmic web is a Soneira–Peebles hierarchy, in which each point makes 4 points at a distance shrunk by $\\lambda=4^{1/D}$; the real galaxy distribution has $D\\approx1.2$ only below about 10 Mpc/h and becomes smooth above 70 to 100 Mpc/h. The Lévy flight has landing sites of dimension $\\mu-1$, proved, but only for an endless flight; the world cuts jumps at 90 units. Two worlds are worth a special warning: the <a href="../worlds/#globule">fractal globule</a> fills its cube and has dimension 3, and the <a href="../worlds/#sandpile">sandpile</a> follows a power law for avalanche sizes, which is a law for numbers, not a fractal shape.</p>

<h2 id="limited">6. Group C: fractal-like over a limited range (${count.C} worlds)</h2>
<p>These worlds show real things: coral, trees, ferns, roots, lungs, blood vessels, neurons, cauliflower, crumpled paper, broken glass, caves, and some buildings and designs. The world grows each one with a fractal rule. Real ones are different in three ways.</p>
<ul>
<li><b>They stop.</b> A fern frond repeats 2 to 4 times, a tree 4 to 8, a cauliflower about 3. A real airway tree splits about 23 times. Measured scaling ranges are about one to two decades: 0.28 to 21 mm for crop roots, 1 mm to 10 cm for a cauliflower, a factor of ten for crumpled paper and about one decade for bone.</li>
<li><b>Many measured values are flat.</b> The dimensions of roots, neurons, lightning, ammonite seams and biofilms were measured on pictures, which are flat. The world is in space.</li>
<li><b>Many values belong to the model.</b> For coral, mycelium, biofilm and dust, the number on the plate comes from a growth model, not from a measurement of the real thing. The plate says so in each case.</li>
</ul>
<p>A model drawn with more levels than the real thing has is a caricature. It is useful, because it shows the rule, but it exaggerates how fractal the real thing is. The worlds of designs (the pipe distributor, the temple, the acoustic diffuser) are finite on purpose: their builders chose a few levels.</p>

<h2 id="not">7. Group D: not fractals (${count.D} worlds)</h2>
<p>The atlas says no for these, and the worlds keep that verdict. They are in the gallery because they are often called fractal, or because they look like one. Each fails for a definite reason:</p>
<ul>
<li><b>One typical size.</b> Foam bubbles, basalt columns and the arms of a model snowflake each have a main size, so $N(\\varepsilon)$ has no long straight part.</li>
<li><b>Smooth self-similarity.</b> The nautilus spiral $r=r_0W^{\\theta/2\\pi}$ is self-similar, but smooth: dimension 1.</li>
<li><b>Even filling.</b> The sunflower seeds at angle $137.5^\\circ\\,i$ and radius $c\\sqrt i$ fill the disc evenly: dimension 2.</li>
<li><b>No similarity ratio.</b> In two parallel mirrors the images have sizes like $1,\\tfrac12,\\tfrac13,\\dots$, not $q^n$.</li>
<li><b>A few levels with gaps.</b> The gut has three levels of folds, and Gaudí's columns branch a handful of times. Ink rings divide a few times, then stop.</li>
<li><b>Scale-free, but not in shape.</b> In a flock of starlings the correlation of velocities grows with the flock; the flock has no fractal shape. Bread has pores over two decades, with no evidence of a power law.</li>
<li><b>A wrong answer.</b> A fractal universe with $D<2$ would make the night sky dark, but the universe is smooth on large scales. The sky is dark because the universe has a finite age and expands.</li>
</ul>
<p>The Menger sponge world is a special case: its plate says that a kitchen sponge is not a fractal, but the world builds the true Menger sponge of group A1.</p>

<h2 id="all">8. All ${D.length} worlds</h2>
<p>One row for each world: its group and flags, the verdict or status on its plate, and a comment on how fractal it is. Choose a group to show only its worlds.</p>
<div class="filt" role="group" aria-label="Show a group"><button type="button" data-f="" aria-pressed="true">All ${D.length}</button>${ORDER.map(t => `<button type="button" data-f="${t}" aria-pressed="false">${t}: ${TIER[t][0]} (${count[t]})</button>`).join('')}</div>
<div class="tbl"><table id="worlds"><thead><tr><th>World</th><th>How fractal</th><th>Comment</th></tr></thead><tbody>
${rows}
</tbody></table></div>

<h2 id="read">9. How to read a world</h2>
<p>When you visit a world, ask four questions. The text of each world and its plate give the answers.</p>
<ol>
<li><b>What is the limit?</b> An exact set (group A), a random model (group B), or a real thing (groups C and D)?</li>
<li><b>Is its dimension proved, measured or only simulated?</b> And is the number for the plane or for space?</li>
<li><b>Where does the world stop?</b> Find the smallest piece and the whole, and take $\\log_{10}$ of their ratio. Two decades is a lot for a real object.</li>
<li><b>Is "self-similar" being used for "fractal"?</b> A spiral, a tree of 4 levels or a power law for sizes is not enough.</li>
</ol>
<p>The colours, the sky, the ground and the light of every world are design choices. They are not part of the mathematics. The tool "Count boxes" in each world measures the finite world, not the limit, so it shows the window of figure 2, not a proof.</p>

<h2 id="sources">Sources</h2>
<ul>
<li>K. Falconer, <i>Fractal Geometry: Mathematical Foundations and Applications</i>, 3rd ed., Wiley (2014): definitions 1 to 3, slicing, the open set condition.</li>
<li>B. B. Mandelbrot, <i>The Fractal Geometry of Nature</i>, W. H. Freeman (1982).</li>
<li>P. A. P. Moran, Additive functions of intervals and Hausdorff measure, Proc. Cambridge Philos. Soc. 42 (1946) 15–23. J. E. Hutchinson, Fractals and self-similarity, Indiana Univ. Math. J. 30 (1981) 713–747.</li>
<li>D. Avnir, O. Biham, D. Lidar, O. Malcai, Is the geometry of nature fractal?, Science 279 (1998) 39–40.</li>
<li>J. M. Marstrand, Some fundamental geometrical properties of plane sets of fractional dimensions, Proc. London Math. Soc. 4 (1954) 257–302. P. Mattila, Hausdorff dimension, orthogonal projections and intersections with planes, Ann. Acad. Sci. Fenn. Ser. A I Math. 1 (1975) 227–244.</li>
<li>S.-M. Ngai, N. Nguyen, The Heighway dragon revisited, Discrete Comput. Geom. 29 (2003) 603–623.</li>
<li>C. T. McMullen, Hausdorff dimension and conformal dynamics III: computation of dimension, Amer. J. Math. 120 (1998) 691–721.</li>
<li>M. Shishikura, The Hausdorff dimension of the boundary of the Mandelbrot set and Julia sets, Ann. of Math. 147 (1998) 225–267.</li>
<li>M. V. Berry, Quantum fractals in boxes, J. Phys. A 29 (1996) 6617–6629.</li>
<li>S. Smirnov, Critical percolation in the plane, C. R. Acad. Sci. Paris 333 (2001) 239–244. H. Kesten, How long are the arms in DLA?, J. Phys. A 20 (1987) L29–L33.</li>
<li>The verdict, status and sources of each world are on its atlas plate, and the formulas of each world are in <a href="fractal-worlds.html">How the worlds were made</a>.</li>
</ul>
</main>
<script>
const B = document.querySelectorAll('.filt button'), R = document.querySelectorAll('#worlds tbody tr');
B.forEach(b => b.addEventListener('click', () => { B.forEach(c => c.setAttribute('aria-pressed', c === b)); R.forEach(r => { r.hidden = !!b.dataset.f && r.dataset.t !== b.dataset.f; }); }));
</script>
</body>
</html>
`;
fs.writeFileSync(outPath, html); console.log('worlds', D.length, JSON.stringify(count), 'slopes', fig2.k1.toFixed(3), fig2.k2.toFixed(3), 'bytes', html.length);
