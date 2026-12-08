# How to write a plate for the Fractal atlas

You are writing plates (topic pages) for an interactive atlas of 100 lesser-known fractal topics. The reader is mathematically trained, knows the standard material (IFS/Hutchinson, Hausdorff and box dimension, Moran equation, Julia and Mandelbrot sets, fBm, multifractal spectrum, RG and SLE basics) and wants rigorous, bleeding-edge, verified content. No fluff, no emojis, no hype.

Project root: this `source/` folder. Read these first:
- `topics/1-1-takagi.js` — the reference plate. Match its depth, tone and structure.
- `src/roster.js` — the roster. Your plate's title and its one-line justification come from here. Use the same id and file slug.
- `src/runtime.js` — the `ATLAS.U` helpers (rng, gauss, cmap, buffer, slope, fft, plot, text, rot4) and the sim engine.

## File

One file per plate: `topics/<d>-<t>-<slug>.js`, e.g. `topics/3-7-sandpile.js`, slug exactly as in the roster. It calls `ATLAS.topic({...})` once. Plain ES2020, no imports, no external resources (no fetch, no images by URL, no libraries). Do not touch any other file.

## Fields

- `id`: "d.t". `title`: may refine the roster title slightly.
- `hook`: one or two sentences, may contain inline HTML.
- `status`: one of `theorem | conjecture | empirical | contested | speculative | mixed`. Be honest: if the headline claim is a proved theorem say so; if it is a fit to data, `empirical`; if serious published work disputes it, `contested`.
- `statusNote`: one sentence stating precisely what is proved, what is open, what is disputed.
- `dim`: `{ value: <number>, lo?, hi?, approx?, text: "<html, says which dimension: Hausdorff/box/mass/spectral/correlation/Kaplan–Yorke...>" }`, or `null` if no single meaningful dimension. `value` must be a number (it is plotted on the dimension ladder). Use `lo/hi` for parameter ranges.
- `tags`: 3–6 strings. `kin`: 2–4 ids of related plates anywhere in the atlas (cross-domain links are best).
- `sections` (HTML strings, all six required):
  - `claim`: the phenomenon and the precise claim, 1–3 paragraphs.
  - `math`: the rigorous core. Definitions, the key theorem(s) with authors and year, a proof sketch or derivation where feasible, exact constants. Use `<div class="eq">…</div>` for display equations, `<span class="m">…</span>` for inline math, `<p class="thm"><b>Theorem (Author year).</b> …</p>` for theorems, `<p class="conj">` for conjectures, `<p class="emp">` for empirical laws, `<p class="warn">` for warnings. Unicode math (∑ ∫ ≈ ≤ φ λ ∂ ∞ ‖·‖), `<sub>`, `<sup>`. Aim 350–700 words here.
  - `sim`: exactly what the animation computes, which equation it implements, every approximation made (lattice size, time step, truncation), and how the viewer should read it against the math.
  - `caveats`: status of evidence; what is contested and by whom; range of scales over which a power law actually holds. If a faithful simulation is impossible (e.g. cosmological, clinical data, proprietary measurements), say exactly why and what the animation shows instead (a model, synthetic data with stated parameters) — never fake data as real.
  - `frontier`: open problems and the newest results (2015–2026 where they exist).
  - `build`: one concrete solo project suggestion that would teach the reader something non-obvious (ideally AI/computation-flavoured), 2–5 sentences.
- `sources`: 4–8 items `{ t: "Authors, Title, Journal vol (year) pages.", u: "https://doi.org/..." }`. Prefer DOIs or arXiv abs links. **Only cite works you are confident exist with those details.** For anything after 2010, or any number you are not sure of, verify with WebSearch (standard mode) before writing it. Omit `u` rather than guess a URL. Never invent a citation.
- `controls`: 1–3 controls: sliders `{k, label, min, max, step, v}` or selects `{k, label, options:[...], v}`. Changing a control restarts the sim (re-runs init) unless you add `live: true` and implement `sim.live(S, key)`.
- `sim: { init(S), frame(S) }` (optionally `gl: true` for WebGL; prefer 2D canvas).

## Simulation rules (these are checked automatically)

- `S.ctx` is a 2D context already scaled so you draw in CSS pixels `S.W × S.H` (stage is 16:10, ~1100×690 on desktop, square on phones; handle any size). `S.PW, S.PH` are device pixels. `S.p` holds control values. `S.t` seconds, `S.dt`, `S.n` frame count. `S.rand()` seeded RNG; `S.data` is your scratch object (reset on restart). `S.say(text)` sets a live caption under the canvas: use it to print measured quantities (estimated exponents vs theory, step counts).
- `frame` is called every animation frame; **each call must finish in under ~12 ms** on a laptop. Spread heavy work across frames (progressive rendering, a fixed number of particles/iterations per frame). Return `false` from `frame` to stop animating when finished (the Restart button resumes).
- Pixel-heavy plates: use `S.U.buffer(w,h)` at modest resolution (e.g. 320×200 or smaller) and `buf.draw(S)` to scale it up.
- Background is dark (`#0f1016`); draw light content. Draw your own labels with `S.U.text` / `S.U.plot`. Fonts: `Archivo, Arial, sans-serif`.
- The sim must actually illustrate the mathematical claim, preferably measuring something live (box count, slope fit, exponent, spectrum) and comparing with theory in the caption. Decoration is not acceptable.
- It must run without errors and must not be blank: a visible picture within the first second.
- No `alert`, no DOM changes outside the canvas, no global variables (keep everything inside the object).

## Verify before you finish

Run `node build.mjs && node qa.mjs <ids...>` from this `source/` folder (e.g. `node qa.mjs 3.1 3.2`). Every plate must print `OK`, with fps near 60 (≥ 30 acceptable) and no errors. Look at the screenshot `qa/shots/<id>.png` with the Read tool for at least every plate whose picture you are unsure of, and fix anything that looks wrong or empty. Do not edit `build.mjs`, `qa.mjs` or `src/`; if you believe the runtime has a bug, describe it in your final report.

## Final report

Reply with: the list of plates written, each with status and dim; any claim you could not verify (and what you did about it); any plate where a faithful simulation was impossible and what you did instead; and any runtime issue. Keep it under 400 words.
