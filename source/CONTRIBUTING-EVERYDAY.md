# Writing a plate for the everyday wing (domains 11–15)

Read `CONTRIBUTING.md` first: every rule there still applies (file naming, fields, simulation rules, citation honesty, QA). This file lists what is different for the everyday wing.

## Who reads it

A curious adult with no mathematics beyond school, AND a mathematically trained reader who wants the rigour still present. So: the first screen must be understandable by anyone; the `math` section keeps full rigour for those who scroll. No fluff, no emojis, no hype, no "mind-blowing".

The owner's explicit goal: demystify fractals, make them more than a pure-math object, and **never invent an application or a fractal claim**. If something is only self-similar, or only fractal over a factor of 3 in scale, say so plainly. A plate whose honest answer is "no" is a success, not a failure.

## Extra fields

- `verdict: { answer: "yes" | "partly" | "no" | "model", text: "<one or two plain sentences, may include inline HTML>" }`
  Shown in a coloured box under the title as "Is it fractal? Yes/Partly/No/Only as a model." The text must say over what range of scales (e.g. "from about 1 mm to 10 cm, a factor of 100") and what was measured (dimension value, exponent) and by whom, or why not.
  - yes: a scaling law with a non-integer exponent holds over at least ~1.5 decades and the evidence is solid.
  - partly: a few levels of self-similarity, or a power law over a short range, or the evidence is mixed.
  - no: looks self-similar or intricate but has no fractal scaling (spirals, A4 paper, a finite hierarchy, a single wavelength).
  - model: the fractal is a model idealisation that is useful but not a measured property of the real thing.
- `sections.plain` (required, first section, "In plain words"): 150–300 words for a general reader. What you are looking at, what "fractal" would mean for this object, what measuring it shows, and why it matters. Use an everyday analogy where it helps. No equations here (a single simple formula in words is fine).
- `sections.uses` (required, "Practical uses"): real, verifiable applications, each with who uses it and a source (cite it in `sources`). If there is no established practical use, write exactly that, e.g. "No established practical use. ..." and say what fractal analysis of this object is used for in research, if anything. Never invent, never inflate ("could be used" is speculation and must be labelled as such).
- The other six sections (`claim, math, sim, caveats, frontier, build`) are required as before. `math` can be shorter (200–500 words) but must be real mathematics: the scaling law, how the dimension is defined and measured, a derivation or model, exact numbers with authors and year.
- `status` and `statusNote` as before. `dim` as before (number required if a dimension is meaningful; null if the answer is "no" and no dimension applies).
- `kin`: link to related research plates in domains 1–10 where they exist (look at `src/roster.js`), e.g. clouds → 7.3, snow → 5.9, Romanesco → 6.7, lungs → 6.2, heartbeat → 6.3.

## Simulation rules specific to this wing (the owner checked these by hand and found failures before)

- The animation must **keep visibly moving** while it is running: a visitor pressing Play must see something change within a second. Prefer sims that build up progressively and then continue (e.g. keep growing, keep zooming, keep resampling, slowly sweep a parameter). If your sim has a natural end, return `false` from `frame`; the player then shows the result for 8 s and starts a new run with a new random seed. If a new run would draw an identical picture (deterministic sim), add `tour: { k: "<control key>", values?: [...] }` to the plate so each automatic new run moves that control to its next value.
- **Every control must visibly change the picture** when moved. A control that changes nothing visible is a bug.
- Show the measurement live (box count, ruler length vs ruler size, power spectrum slope, fragment-size histogram), and print the measured exponent against the published value in `S.say(...)`, in plain language ("measured dimension 2.31; published 2.33 (Kim 2004)").
- Label axes and panels in plain words on the canvas.

## QA (run before you finish)

```
node build.mjs && node qa.mjs <ids...>          # must print OK, fps >= 30, no errors
node qa_motion.cjs <ids...>                      # per plate: maxStill (longest still stretch, seconds, should be <= 9), pause must be "still", play must "moves"
```

Look at `qa/shots/<id>.png` with the Read tool for every plate you write and fix anything empty, cramped, unreadable or wrong. Do not edit `src/`, `build.mjs`, `qa*.cjs/mjs`, or plates you were not assigned.
