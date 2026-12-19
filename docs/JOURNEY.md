# Development journey

A log of how the atlas was built overnight, the decisions taken without the requester present, and the things that went wrong and were fixed. Decisions that change what a reader sees are recorded here so they can be reversed.

## 1. Framing the problem

The brief combined three requirements that pull against each other: breadth (100 topics across all fields), depth (rigorous mathematics or solid science per topic), and a working animated simulation for each. A slide deck or document could give breadth and depth but not simulations; a set of independent demos could give simulations but not a coherent whole. The chosen form is a single self-contained web atlas whose pages ("plates") share one runtime, one visual language and one plate anatomy.

The request that the project be "itself fractal" was taken literally: the navigation is the attractor of an iterated function system of ten similitudes (ten domains, each with ten plates), and every plate also ships as a standalone file. The ratio sqrt(5) - 2 was chosen because it makes ten discs on a ring exactly tangent; the resulting dimension ln 10 / ln(2 + sqrt 5) is about 1.595 and is shown on the home page.

## 2. Choosing the 100

A long list of about 160 candidates was cut to 100 by the criteria in the plan: not a staple, a precise core, simulatable, field coverage, and a link to current research. Two kinds of topic were included deliberately against the grain:

- **Negative and contested examples.** Elliott waves (8.5) are included as a test of a fractal claim that fails; surface fractal dimensions (5.5) are paired with the critique that most empirical fractal claims span less than two decades; metabolic scaling (6.1) and rough volatility (8.2) are marked contested. An atlas that only reported successes would teach the wrong lesson about how fractal claims are made.
- **Speculative physics.** Eternal inflation (7.10) is included and labelled speculative, because the mathematics of the fractal it predicts is well defined even if the physics is not established.

One roster change: plate 9.9 was first planned as the 2023 aperiodic "hat" monotile. On reflection the hat's tilings are not fractal in any defensible sense, so the slot went to radix number systems and the twindragon tile (base -1 + i), whose boundary dimension is an exact algebraic number; the hat is mentioned in that plate's frontier section.

## 3. Building the frame first

Before writing any plate, the runtime, build script, QA harness and a plate specification (CONTRIBUTING.md) were written and tested on an exemplar plate (1.1, the Takagi function). This was the key decision for working with helpers: every plate is one JavaScript file calling `ATLAS.topic({...})`, each plate is isolated in its own script tag at build time (a syntax error in one plate cannot break the others), and `qa.mjs` loads each plate headless, checks fields, measures frame rate and checks that the canvas is not blank.

## 4. Writing the plates

Domain 10 (made things and hyperdimensions) was written first because it contained the hardest simulations and would expose runtime gaps. Domains 9 and 8 followed. Helpers wrote domains 1 to 7 in two waves of two (the brief's limit), using lighter models.

Notable problems and fixes:

- **Fractal antennas (10.4).** A two-dimensional FDTD electromagnetic simulation was built first. It produced closed cavities and no clean resonances, so it did not show the log-periodic multiband behaviour honestly. It was replaced by a transmission-line network model of the Sierpinski wire graph solved exactly in the frequency domain, which does show resonances with ratio alternating around sqrt(5)-related values, and the plate explains why a full-wave solver is not used.
- **Fractal drums (10.9).** The first eigen-solver was missing helper functions and the domain was clipped; the Koch-island boundary was invisible against the eigenmode colouring. Fixed with block inverse iteration, a wider extent and a gold outline.
- **Trainability boundary (9.1).** Training thousands of tiny networks per frame ran at 6 fps; per-pixel time budgeting fixed it and the full 512x zoom renders in about a minute.
- **4D sponge and Tetrabrot (10.6, 10.7).** First renders were unreadable blobs and too slow; a slice mode, projected splat sizes and a cheaper raymarch fixed them.
- **Runtime bug.** Live controls (sliders that should not restart the simulation) were calling the wrong function; fixed in the runtime once for all plates.
- **Honest disagreements kept.** Several simulations do not hit the theoretical number and say so: the LZ78 estimate of a point's effective dimension (9.8) converges like 1/log n; the language-surprisal Hurst exponent (9.10) is pulled down by per-token noise; a Gibrat city simulation with a finite floor (8.8) converges slowly to Zipf. Where a first draft contained a claim that could not be supported (for example a formula for a finite floor in 8.8, or the interior topology of the twindragon in 9.9), the claim was removed rather than kept.
- **Look-ahead bias demonstrated.** In 8.5 the first test of Elliott-wave prediction used pivot times, which builds the answer in; the plate now shows both the biased hindsight hit rate and the honest one at confirmation time, which is the point of the plate.
- **A surprise kept in.** The Elliott-wave retracement histogram on a pure random walk has a broad mode near 0.6. Rather than hide it, the plate explains why the zigzag filter forces that shape and why it invites people to see 0.618.

## 5a. Second wave and integration fixes

- **Helpers' reports were treated as claims to check, not facts.** Each helper returned a list of citations it could not verify and of simulations whose fidelity is limited; those lists were read against the plates, and the plates state the limits in their caveats.
- **Bacterial colonies (6.9) rewritten.** The helper's two-field reaction-diffusion model grew a four-lobed blob on its small lattice, and its DLA-like exponent was a coincidence (the helper said so). The simulation was replaced by multiparticle diffusion-limited aggregation with a finite nutrient density (Voss 1984), which grows genuinely branched colonies, reports a mass-radius slope near 1.7, and exhibits the crossover to compact growth at high nutrient with the scaling length derived in the plate.
- **A runtime bug found by a helper.** Select controls that use value/label pairs were rendered as "value,label" strings. The runtime now supports both plain options and pairs; every select in the atlas was re-tested.
- **Finite-size honesty in networks (8.7).** Greedy box covering of the generation-4 (2,3)-flower gives a slope about 25% below the exact d_B = ln 5 / ln 2; the plate now says so instead of implying uniform agreement.
- **A notational trap in species-area (6.10).** The bisection parameter a is defined so that S(A/2) = a S(A), hence z = -log2 a; the plate states the convention explicitly.
- **Known weaker plates.** The strange nonchaotic attractor plate (7.9) shows the negative Lyapunov exponent and spectral scaling, but its zoom panel does not visibly resolve the fractal structure; the fingering plate (4.10) uses a lattice proxy that does not reproduce Saffman-Taylor selection; the Romanesco plate (6.7) models the geometry of the cone of cones, not the gene network. Each says so on the page.

## 5b. Final verification

All 100 plates pass the headless check in the integrated build (98 at 59-62 fps; 6.5 and 10.7 at about 46 fps), all 100 standalone files load without errors, and contact sheets of every domain were reviewed.

## 5. Verification

Every plate passed the automated headless check (no errors, all fields, non-blank canvas, about 60 fps) and every final frame was inspected visually on contact sheets of ten plates. Citation checking relied on web search; a helper found the Crossref API unreachable from the sandbox, so where a DOI or link could not be confirmed, the source is given by title and venue only. Specific uncertain items flagged by helpers were either confirmed, hedged in the text or removed.

**Recheck, 19 December 2026.** Every DOI and arXiv link on every plate was compared with the publisher records (Crossref, doi.org, arXiv). Some links opened a different paper, some did not exist, and a few sources had wrong or missing authors or titles. All of these were corrected. The check compares title, authors and year; it does not show that a paper supports the sentence that cites it. Sources without a link were not part of it.

## 7. Phase 2 (8 December 2026): the owner's review, the player and the everyday wing

**What the owner found.** Two messages after delivery: Play and Pause seemed to do nothing on Newton basins and the Wada property (2.7), then on many pages. The earlier headless check had passed because it tested that a canvas was drawn and frames were fast, not that a visitor could see the buttons act. That was the most important lesson of the project: a check has to test what a visitor perceives.

**Diagnosis.** On 2.7 the whole computation finished in under a second and the simulation returned false, so the picture froze and the buttons had nothing to pause. A timed audit of all 100 plates found 59 with the same design, and about 20 more that kept redrawing an unchanged picture, so the visitor could not tell running from finished.

**Fixes.** All of these were made in the runtime, so they apply to every plate.
- A finished run shows its result for 8 seconds with a visible countdown, then a new run starts with a new random seed.
- A detector samples a thumbnail of the canvas every 15 frames. It treats a picture that has not changed for about a second as finished.
- Pause cancels the frame already scheduled. Before this, one more frame could draw after Pause.
- Replay and Restart always resume.
- Plates whose result is deterministic declare a `tour`. Each new run then advances one control, so the picture changes and the visitor sees the effect of that control.

Plate 2.7 also gained ongoing content. After the measurements finish, it dives continuously into a boundary point, which it finds by bisecting an uncertain pair. A dashed circle reports how many basins it meets at each depth.

**New audits.** `qa_motion.cjs` measures, for each plate, the longest still stretch over 22 seconds, and checks that Pause freezes the canvas and Play makes it move. `qa_ctrl.cjs` fixes the random seed and compares the picture with a control moved against two baseline runs, which give the noise level. Every control it flagged was then compared by eye on before/after contact sheets (`qa_pair.cjs`, `qa_sheet.py`). All controls had a visible effect. Three needed clearer labels:
- two controls on 4.5 act only in one mode;
- the level count on 13.9 is capped by screen resolution.

**The everyday wing.** The owner's second request was material an ordinary reader can relate to, practical uses where they exist, and no invented ones. Fifty topics in five rooms were chosen for familiarity first and checkability second. Topics already in the research atlas were linked rather than duplicated. Every plate opens with "Is it fractal?" and answers Yes, Partly, No or Only as a model, together with the range of scales and the measurement behind the answer. The final tally:
- 3 yes;
- 35 partly;
- 10 no;
- 2 only as a model.

That distribution is itself the main finding for a general reader: most everyday "fractals" are fractal-like over one or two decades of scale. Ten are not fractal at all, among them sunflower spirals, A4 paper, foam, the gut, fingerprints, bread crumb, kitchen sponges and Gaudí's columns.

**Practical uses.** A "Practical uses" section now appears on all 150 plates. For the research plates the notes live in one file, `src/uses.js`, so they can be reviewed together. Each note separates three kinds of use: in products or routine practice (seismic hazard codes, percolation-designed composites, Hilbert-curve indexing, Talbot X-ray imaging, fractal antennas, Colas's fractal noise barrier, fractal fluid distributors, neural scaling laws for compute planning), as a model or research tool, or none known. About a third say plainly that there is no practical use.

**Review of the helpers' work.** Two helpers wrote 25 everyday plates each and reported every claim they could not verify. I then read every verdict, status note and practical-use note. Changes made after that reading:
- Five statuses were adjusted. The fern and girih plates mix a theorem with a contested or visual claim. The dripping tap and the bread plate had been labelled speculative where the underlying experiment or finding is established.
- One verdict changed from Partly to No: the Penrose and girih tilings are self-similar but have dimension 2.
- Verdict texts that repeated the answer word were cleaned.
- The runtime now clamps a negative first frame interval, which a helper traced as the cause of a NaN and a crash.

## 8. Phase 3 (8 December 2026): 50 more everyday plates

**Choosing.** I drafted 50 candidates in five new rooms. While I was doing so the owner added a rule: only patterns found in nature or met in daily life. Seven candidates were dropped before writing, because they were mathematical objects or models rather than things people encounter: the Koch snowflake, Mandelbrot zoom videos, fractal flames, the Tower of Hanoi, chip H-trees, the logistic map and central-place theory. They were replaced by ink drops in water, rust, coffee rings, dust bunnies, mineral dendrites, lichens and viral reshare cascades.

**Writing and the evidence.** The helpers were told that a verdict follows the evidence, not the topic list. Their reports flagged where my one-line hooks overstated the literature. I rewrote those hooks from the plates, and the evidence changed several answers:
- the Paris metro's dimension of 1.8 was attributed by its own author to finite size;
- starling flocks have scale-free correlations but no fractal shape;
- lake-ice stars have a fixed handful of arms.

Two topics had no published measurement at all (tree-bark cracks and Chinese landscape painting). A plate built only on a toy model would break the owner's rule, so I replaced both: with a jam sandwich pulled apart, and with mountain skylines.

**Review findings, all fixed before publishing.**
- One plate (the nautilus) drew no spiral for its first seconds.
- Two live measurements were far from their own targets: the root model at about 1.0 against the published 1.5, and the delta tree at 1.0 against its ideal 1.27.
- 21 sliders changed the picture too little to see at a fixed seed (`qa_ctrl.cjs`).
- The breathing trace was a plain sine wave.
- The ferning crystal did not look like a fern.
- Several plate texts referred to "the roster", the internal topic list, which readers never see. Those sentences were removed.

**Tally.** The 50 new plates: 1 yes, 29 partly, 19 no, 1 only as a model. More "no" verdicts than in the first wing. This is mostly room 19, which exists to show that a power law in sizes or times is not a fractal shape.

## 6. What I would do next

- Audio for the music plate (8.10) and for a sonification lens across plates.
- A "compare" lens that puts any two plates' measured exponents on one chart.
- Real-data cartridges for plates that currently use synthetic data for licensing or size reasons (Nile minima, novels, realized volatility), loaded on demand.
- An independent review pass of the helper-written plates by a domain expert for each field.
