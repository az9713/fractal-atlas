# Plan

## The brief, restated

Surface at least 100 fractal topics that are not popularly known, from every field and every dimension, and explore each in depth. Every topic must rest on rigorous mathematics or solid science and come with an animated simulation that helps the explanation; where that is impossible, the plate must say why. Each topic must be self-contained, and the whole project must be self-contained. Document the plan, the justifications and the development journey. The familiar staples (Mandelbrot set, Koch curve, Sierpinski gasket) do not count toward the 100, and the standard toolkit (IFS, Hausdorff and box dimension, Julia sets, fBm, multifractals, renormalization, SLE) is assumed and used, not re-taught.

## What "fractal project" means here

The atlas is itself a self-similar object, not as decoration but as its addressing scheme.

- **Navigation is an IFS.** The home page draws ten discs on a ring, one per domain; each disc contains ten smaller discs, one per plate, arranged the same way. Ten similitudes of ratio rho = sqrt(5) - 2 map the whole picture onto each domain disc (that ratio makes neighbouring discs tangent). The attractor of this IFS has dimension ln 10 / ln(2 + sqrt 5) = ln 10 / (3 ln phi), about 1.5950, and is printed on the home page.
- **A plate's address is its IFS address.** Plate 7.3 is the third image of the seventh image of the whole. The URL hash (#t7-3) is that address.
- **Self-containment holds at both levels.** The whole atlas is one HTML file with no network dependencies (fonts are optional and fall back to system fonts). Each plate is also exported as its own standalone HTML file containing the same runtime, so any plate can be read, run and shared alone. A part contains the structure of the whole, which is the defining property the brief asked for.

## Selection criteria for the 100 topics

A topic earned a place if it satisfied all of these:

1. **Not a staple.** It is not one of the standard textbook examples, or, if it uses one, it goes to a result that is not popularly known (for example, Pascal's triangle mod p is familiar; Kummer's carries and the Pascal simplex in d dimensions are not).
2. **A precise core.** There is a theorem, a well-defined model, or a robust measurement with a stated estimator. A claim that cannot be made precise (Elliott waves) is included only as a test case, labelled as such.
3. **Simulatable in a browser.** The central phenomenon can be computed live in under about 12 ms per frame, or an honest proxy exists and its limits can be stated.
4. **Coverage.** Across the 100, every major field appears: pure mathematics, dynamics, probability and statistical physics, quantum and condensed matter, chemistry and materials, life and medicine, Earth and cosmos, markets and societies, computation and AI, and made things including art, architecture and engineering. Dimensions range from Cantor-like sets below 1 to objects in 4, 8, 27 and arbitrary dimensions.
5. **Frontier pointer.** Each topic connects to something active after 2015 where possible, so the atlas is a door to current research rather than a museum.

## Ten domains

| Domain | Scope |
|---|---|
| 1 Analysis and geometry | nowhere-differentiable functions, self-affine tiles, limit sets, projections, Kakeya, complex dimensions |
| 2 Dynamics and hyperdimensional iteration | quaternion and bicomplex iteration, Henon, Lorenz-96 attractor dimension, Arnold tongues, Wada and riddled basins, chaotic scattering, Feigenbaum |
| 3 Probability and statistical mechanics | Brownian frontier, DLA, percolation, Liouville quantum gravity, SAW, KPZ, sandpiles, Ising clusters, Levy flights, analysis on fractals |
| 4 Quantum and condensed matter | Hofstadter butterfly, Talbot carpets, quasicrystal spectra, electrons on fractals, fractons, Anderson multifractality, fractal laser modes, turbulence cascades, dielectric breakdown, viscous fingering |
| 5 Chemistry and materials | colloid and soot aggregates, electrodeposition, fractal kinetics, surface dimensions and their critics, polymers, molecular Sierpinski triangles, gelation, snow, fractons |
| 6 Life and medicine | metabolic scaling, airway trees, heartbeat multifractality, DNA walks, chromatin, retinal vessels, Romanesco, cortex folding, bacterial colonies, species-area law |
| 7 Earth, sky and cosmos | river networks, earthquakes, clouds, the cosmic web, interstellar clouds, dust, terrain, three-body escape basins, strange nonchaotic stars, eternal inflation |
| 8 Markets, societies and signs | multifractal volatility, rough volatility, fBm arbitrage, the Hurst phenomenon, Elliott waves as a negative example, network traffic, complex networks, cities, literature, music |
| 9 Computation, information and AI | fractal trainability boundaries, heavy-tailed SGD, scaling laws and intrinsic dimension, the order-chaos boundary, fractal compression, Lucas/Kummer, space-filling curves as indexes, effective dimension, radix tiles, self-similarity of language |
| 10 Made things and hyperdimensions | Pollock, African fractals, Cosmati pavements, fractal antennas, constructal design, 4D sponges, bicomplex Tetrabrot, Bandt's set, fractal drums, zeta universality |

## Anatomy of a plate

Every plate has the same eight parts, so any plate can be read alone:

1. **Hook**: why this is surprising, in two or three sentences.
2. **Status badge**: theorem, conjecture, empirical, contested, speculative or mixed, with a one-line note saying which parts are which.
3. **Dimension**: the relevant dimension with its range on the atlas-wide dimension ladder, or none when no single dimension applies.
4. **Claim**: what is asserted, by whom, with the scope.
5. **Mathematics**: definitions, the key theorem or derivation, the estimator.
6. **Simulation**: a live computation of the phenomenon with a caption that reports a measured number against the theoretical one, and a section explaining exactly what is computed and its fidelity limits.
7. **Caveats and status**, **frontier**, and **build it yourself** (a solo project that would take the reader further).
8. **Sources**: four to nine primary references.

## Simulation policy

- Simulations compute; they do not decorate. Each one measures something (a dimension, an exponent, a spectrum, a probability) and prints it beside the theoretical value, so the reader can see agreement and disagreement.
- Where a faithful simulation is impossible in a browser (full-wave electromagnetics for antennas, LLM inference for language surprisal, the Hele-Shaw free-boundary problem), the plate builds the closest honest proxy and states what it does not capture.
- Disagreement is reported, not tuned away. Several plates show estimators missing the theoretical value and explain why (finite size, slow convergence, estimator bias).

## Verification policy

- Every plate is built and run headless (Playwright) by `qa.mjs`: no runtime errors, required fields present, canvas not blank (contrast and level checks), frame rate measured.
- Long runs (`qa_one.cjs`) capture the final frame and caption for visual inspection; every plate was looked at.
- Citations were checked by web search where possible. Where a link could not be confirmed it was dropped rather than guessed; such sources are cited by title and venue only.

## Division of labour

The brief allowed at most two helper agents at a time on lighter models. The framework (runtime, navigation, build, QA) and domains 8, 9 and 10 were written directly. Helpers wrote domains 1 and 2, 3 and 4 (first wave), and 5, 6 and 7 (second wave) against a written plate specification (CONTRIBUTING.md), and every plate they produced went through the same QA and visual review. See the development journey for what changed along the way.

## Phase 2 (8 December 2026): the everyday wing, practical uses, and the player

The owner's second brief: the 100 research plates are highly mathematical and most readers cannot relate to them. Add as many fractal topics as can be honestly supported that are built on objects and phenomena an ordinary person knows (his example: is cauliflower a fractal?); add practical-application notes to existing pages, saying so where there is none and never inventing one; demystify fractals as more than a pure-mathematics object; and verify the visitor's experience end to end.

**Structure.** The research atlas's ring of ten discs leaves an empty centre. The everyday wing lives there: a ring of five rooms, each holding the same ring of ten plates (domains 11 to 15, addresses 11.1 to 15.10). The research atlas's dimension, ln 10 / ln(2+√5), is unchanged because the wing is not part of that IFS; the wing is a second, smaller necklace placed in the gap, so the whole is a graph-directed construction rather than a single self-similar set. The home page says this rather than claiming a dimension for the combined object.

**Rooms.** Kitchen and garden; Sky, land and water; Your body; Around the house; Made by people. Topics were chosen for familiarity first, then for the existence of a measurement or a model that can be checked. Topics already covered in the research atlas (clouds, snow, rivers, earthquakes, lungs, heartbeat, retina, cortex, Romanesco, Cosmati, antennas, Pollock) were not duplicated; the everyday plates link to them instead.

**The verdict.** Every everyday plate opens with "Is it fractal?" answered Yes, Partly, No or Only as a model, with the range of scales and the measurement behind the answer. Several plates were chosen because the answer is no: sunflower spirals, fingerprints, A4 paper, soap foam, gut villi. Self-similarity, spirals and finite hierarchies are not fractals, and showing why is part of demystifying the subject.

**New sections.** "In plain words" opens every everyday plate (no equations). "Practical uses" appears on all 150 plates: on the research plates it comes from `src/uses.js`, a single reviewable file. Each note separates use in a product or routine practice from use as a model or research tool, names who uses it, and says "No practical use known" where that is the truth (about 30 research plates).

**The player.** The owner found that Play did nothing on many pages. Cause: 59 simulations compute a result and stop, and about 20 more kept redrawing a finished picture. Fixes in the runtime, applied to every plate: a finished run shows its result for 8 seconds with a countdown and then starts a new run with a fresh random seed; a picture that stops changing is detected and treated as finished; Pause cancels the pending frame and the countdown; Replay and Restart always resume; deterministic plates declare a `tour` so each new run moves one control to its next value. A headless motion audit (`qa_motion.cjs`) now checks, for every plate, the longest still stretch over 22 seconds, that Pause freezes the canvas, and that Play makes it move again.

**Division of labour.** Two helper agents (Sonnet) wrote 25 everyday plates each from `CONTRIBUTING-EVERYDAY.md`; I wrote the runtime changes, the practical-uses notes, the Newton-basin dive and the documents, and reviewed every helper plate.

## Phase 3 (8 December 2026): a second everyday wing of 50, and 200 plates

The owner asked for another 50 everyday fractal patterns, with one rule added while the list was being drawn up: "Don't make up patterns. Must be found in nature or in human daily encounters." Candidates that were purely mathematical (the Koch snowflake, Mandelbrot zoom videos, fractal-flame art, the Tower of Hanoi, chip H-trees, the logistic map, central-place theory) were dropped before any writing. After the first drafts, two plates whose topic had no published measurement at all (tree-bark cracks, Chinese landscape painting) were replaced by a jam sandwich pulled apart (lifted Hele-Shaw fingering) and mountain skylines.

**Structure.** The wing grows from five rooms to ten: Living things; Earth, ice and weather; Health and mind; Society and money; Looking closely (domains 16 to 20). Ten rooms on a ring use the same ratio √5 − 2 as the research atlas, so the everyday wing is now an exact scaled copy of the atlas's own ring, sitting in its centre. The runtime derives the number of rooms, plates and the room geometry from the roster, so nothing else is hard-coded to 150.

**Power laws are not fractals.** Room 19 was chosen to teach one distinction that most popular accounts blur: a scale-free distribution of sizes or waiting times (wars, wealth, blackouts, email bursts, word frequencies, viral cascades) is not a geometric object and has no fractal dimension. Each of those plates says which object is scale-free and whether any shape is fractal.

**Verdicts.** 1 yes (manganese "fossil fern" dendrites), 29 partly, 19 no, 1 only as a model (dust bunnies). Across the 100 everyday plates: 4 yes, 64 partly, 29 no, 3 model.

**Division of labour.** Two helper agents (Sonnet) wrote 24 and 26 plates from `CONTRIBUTING-EVERYDAY.md` and a per-topic brief listing the literature to verify. I chose the topics, changed the runtime, reviewed every verdict and practical-use note, ran the control and motion audits and sent back the defects found.
