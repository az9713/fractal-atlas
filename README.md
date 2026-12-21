# Fractal atlas

**Step inside a fractal: 76 worlds in 3D to walk, fly and explore. [Start the grand tour →](https://az9713.github.io/fractal-atlas/worlds/#trail-grand)**

**200 fractals and lookalikes you can play with: 100 research topics and 100 everyday ones, each with a live simulation, the real mathematics, an honest verdict, and what (if anything) it is used for.**

[**Open the atlas →**](https://az9713.github.io/fractal-atlas/) &nbsp;·&nbsp; [Everyday wing](https://az9713.github.io/fractal-atlas/#everyday) &nbsp;·&nbsp; [All 200 plates](https://az9713.github.io/fractal-atlas/#index) &nbsp;·&nbsp; [Dimension ladder](https://az9713.github.io/fractal-atlas/#ladder) &nbsp;·&nbsp; [**3D fractal worlds**](https://az9713.github.io/fractal-atlas/worlds/)

[![The home page: inside a Menger sponge, with the words Step inside a fractal](assets/screens/home.jpg)](https://az9713.github.io/fractal-atlas/)

Is cauliflower a fractal? Is a coastline? Your heartbeat, a crumpled paper ball, a coffee spill, a stock chart, lightning, a drop of ink in water? The atlas answers each question with a measurement you can run in your browser, and says plainly when the answer is "only partly" or "no".

The map on the home page is part of the idea. It is a fractal: ten discs in a ring, each holding ten smaller discs, each smaller disc a plate. Mathematically it is the attractor of ten similitudes of ratio √5 − 2, with Hausdorff dimension ln 10 / ln(2 + √5) ≈ 1.5950. Click a disc to zoom in. The everyday wing in the centre is a ring of ten rooms with the same ratio, so the atlas repeats itself in its own middle.

## Fractal worlds: walk inside 76 plates in 3D

[**Open the 3D gallery →**](https://az9713.github.io/fractal-atlas/worlds/) &nbsp;·&nbsp; [**How the 3D worlds were made, with the mathematics →**](https://az9713.github.io/fractal-atlas/docs/fractal-worlds.html) &nbsp;·&nbsp; [**How fractal is each world? →**](https://az9713.github.io/fractal-atlas/docs/how-fractal.html)

Click a picture to enter that world in your browser. You need WebGL 2; there is nothing to install. Each world shows one plate. Some of them are not fractals, and the text in the world says so.

**Tours from world to world:** [The grand tour](https://az9713.github.io/fractal-atlas/worlds/#trail-grand) (10 worlds, 7 minutes) · [Inside your body](https://az9713.github.io/fractal-atlas/worlds/#trail-body) · [From the sea to the stars](https://az9713.github.io/fractal-atlas/worlds/#trail-stars) · [Impossible buildings](https://az9713.github.io/fractal-atlas/worlds/#trail-buildings) · [As small as an ant](https://az9713.github.io/fractal-atlas/worlds/#trail-garden) · [Looks fractal. Is it?](https://az9713.github.io/fractal-atlas/worlds/#trail-myths) Sit back and watch: the camera goes from world to world by itself. Choose “Step inside” at any point to explore, then go on. Or [go somewhere at random](https://az9713.github.io/fractal-atlas/worlds/#surprise).

**A guided tour of every world:** [take one, 40 seconds in a loaf of bread](https://az9713.github.io/fractal-atlas/worlds/#tour-bread). Each tour is a short animation of five scenes with captions, and it plays by itself. In the gallery, use the Guided Tour button on a picture; in a world, press T or the Guided Tour button. Pause with Space or a click on the picture, change the speed from 0.5× to 3× with Slower and Faster (or the up and down arrows), and go to another scene with the line below the caption (or the left and right arrows). W A S D or Step inside takes you into the world. The tours come from `source/films/films.txt`; `node source/films/make-films.mjs` finds the cameras and writes `worlds/films.js`.

**Walk on the fractal itself:** in almost every world you can walk on the shape, with nothing added to it, for example [along the branches of a coral](https://az9713.github.io/fractal-atlas/worlds/#coral), [along a nerve thread](https://az9713.github.io/fractal-atlas/worlds/#neurons) or [up the walk that never returns](https://az9713.github.io/fractal-atlas/worlds/#walk-stairs). The walker has the size that suits the shape: 40 cm on the coral, 12 cm on the nerve, a person on the stairs. The buttons − and + (keys [ and ]) make the walker shorter or taller. Press Walk, then hold W. "Down" is always the surface, so you cannot fall. Walk for me (R) does it for you, and F takes off. Clouds, stars and other worlds without a surface have a glide instead. If you change a world, it gets a new way.

**Controls:** move with W A S D, look with the mouse, hold Shift to go faster, and press F to fly. Press G to hop on the shape: you then walk over every side of it, also upside down, and G lets go. Turn the mouse wheel, or press + and −, to zoom in and out. Press 1 to 6, or use the Speed slider, to change the speed of all movement. Press M to open or close the menu. Press L to copy a link to the place where you are, B to count boxes, P for a clean picture with a caption, and N for sound. In the Menger sponge, press Z to become 3 times smaller and X to become larger again. On a touch screen, drag on the left half to move and on the right half to look.

### New: step inside, share, and measure

<table>
<tr>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t14-8"><img src="assets/screens/plate-to-world.jpg" alt="A plate with a button that opens its 3D world"></a><br><b>From a plate into its world.</b> The 73 plates that have a 3D world now have a button that opens it.<br><a href="https://az9713.github.io/fractal-atlas/#t14-8"><b>▶ Open plate 14.8 and walk in</b></a></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#menger-sponge?at=60,12,0,1.45,-0.08,1&amp;level=5"><img src="assets/screens/share-link.jpg" alt="Inside the Menger sponge, with the message: Link copied"></a><br><b>Links that keep your view.</b> Copy link (or L in a world) saves your place, your view and the settings. On a plate it saves the sliders and the random start.<br><a href="https://az9713.github.io/fractal-atlas/worlds/#menger-sponge?at=60,12,0,1.45,-0.08,1&amp;level=5"><b>▶ Stand in this tunnel</b></a> · <a href="https://az9713.github.io/fractal-atlas/#t3-3?p=0.5&amp;run=1"><b>▶ Open a plate with saved settings</b></a></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#menger-sponge?at=175,95,230,0.65,-0.3,1&amp;level=5&amp;measure=whole"><img src="assets/screens/measure.jpg" alt="The Menger sponge cut into 400 boxes, with a measured box dimension of 2.73"></a><br><b>Measure it yourself.</b> Press B or Measure to count boxes on the whole shape, or in a cube around you, and compare the slope with the expected dimension.<br><a href="https://az9713.github.io/fractal-atlas/worlds/#menger-sponge?at=175,95,230,0.65,-0.3,1&amp;level=5&amp;measure=whole"><b>▶ Measure the Menger sponge</b></a> · <a href="https://az9713.github.io/fractal-atlas/worlds/#dla?measure=whole"><b>▶ Measure a grown cluster</b></a></td>
</tr>
</table>

**What the measurement can tell you.** On the Menger sponge the counts are exact: 20, 400, 8,000 and 160,000 boxes, so the slope is ln 20 / ln 3 ≈ 2.73. Other shapes cover only one or two decades of size, and the slope can be wrong by about 0.1 (four plain balls give 2.11, not 2). The panel therefore says "fractal-like", never "fractal". Worlds made of fog or birds have no surface to count, so they have no Measure button.

<table>
<tr>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#menger-sponge"><img src="worlds/posters/menger-sponge.jpg" alt="Menger sponge: Walk through a cube full of square tunnels, 243 metres wide."></a><br><sub><b>Menger sponge</b>: walk through a cube full of square tunnels, 243 metres wide (<a href="https://az9713.github.io/fractal-atlas/#t14-8">plate 14.8</a>)</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#mandelbox"><img src="worlds/posters/mandelbox.jpg" alt="Mandelbox: Fly into a shape that shows new detail each time you get closer."></a><br><sub><b>Mandelbox</b>: fly into a shape that shows new detail each time you get closer (<a href="https://az9713.github.io/fractal-atlas/#t2-2">plate 2.2</a>)</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#coral"><img src="worlds/posters/coral.jpg" alt="Coral garden: Dive between corals that compete for floating food."></a><br><sub><b>Coral garden</b>: dive between corals that compete for floating food (<a href="https://az9713.github.io/fractal-atlas/#t16-1">plate 16.1</a>)</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#lightning"><img src="worlds/posters/lightning.jpg" alt="Lightning: Stand in the rain at night under one stopped bolt."></a><br><sub><b>Lightning</b>: stand in the rain at night under one stopped bolt (<a href="https://az9713.github.io/fractal-atlas/#t17-1">plate 17.1</a>)</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#gaudi"><img src="worlds/posters/gaudi.jpg" alt="Stone trees that hold a roof: Walk through a hall where the columns branch like trees."></a><br><sub><b>Stone trees that hold a roof</b>: walk through a hall where the columns branch like trees (<a href="https://az9713.github.io/fractal-atlas/#t15-3">plate 15.3</a>)</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#romanesco"><img src="worlds/posters/romanesco.jpg" alt="Spiral of spirals: Fly around a green cone that is covered with green cones."></a><br><sub><b>Spiral of spirals</b>: fly around a green cone that is covered with green cones (<a href="https://az9713.github.io/fractal-atlas/#t6-7">plate 6.7</a>)</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#baubles"><img src="worlds/posters/baubles.jpg" alt="Four mirror balls: Look into the gap between four mirrors that touch."></a><br><sub><b>Four mirror balls</b>: look into the gap between four mirrors that touch (<a href="https://az9713.github.io/fractal-atlas/#t20-1">plate 20.1</a>)</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#nebula"><img src="worlds/posters/nebula.jpg" alt="Where stars begin: Fly through a cold cloud between the stars."></a><br><sub><b>Where stars begin</b>: fly through a cold cloud between the stars (<a href="https://az9713.github.io/fractal-atlas/#t7-5">plate 7.5</a>)</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#trees"><img src="worlds/posters/trees.jpg" alt="Leonardo's wood: Walk in a wood that follows a rule from a notebook of Leonardo."></a><br><sub><b>Leonardo's wood</b>: walk in a wood that follows a rule from a notebook of Leonardo (<a href="https://az9713.github.io/fractal-atlas/#t11-2">plate 11.2</a>)</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#fractal-island"><img src="worlds/posters/fractal-island.jpg" alt="Fractal island: Walk from a green shore to mountains made of random waves."></a><br><sub><b>Fractal island</b>: walk from a green shore to mountains made of random waves (<a href="https://az9713.github.io/fractal-atlas/#t15-1">plate 15.1</a>)</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#ammonite"><img src="worlds/posters/ammonite.jpg" alt="Frills of an ammonite: Follow the folded seams on an old shell."></a><br><sub><b>Frills of an ammonite</b>: follow the folded seams on an old shell (<a href="https://az9713.github.io/fractal-atlas/#t16-7">plate 16.7</a>)</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#basalt"><img src="worlds/posters/basalt.jpg" alt="Columns by the sea: Step down stone columns that cooled from lava."></a><br><sub><b>Columns by the sea</b>: step down stone columns that cooled from lava (<a href="https://az9713.github.io/fractal-atlas/#t17-10">plate 17.10</a>)</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#cosmic-web"><img src="worlds/posters/cosmic-web.jpg" alt="Map of the galaxies: Fly through 37,000 model galaxies."></a><br><sub><b>Map of the galaxies</b>: fly through 37,000 model galaxies (<a href="https://az9713.github.io/fractal-atlas/#t7-4">plate 7.4</a>)</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#vessels"><img src="worlds/posters/vessels.jpg" alt="Inside an artery: Follow an artery from the inside while it splits."></a><br><sub><b>Inside an artery</b>: follow an artery from the inside while it splits (<a href="https://az9713.github.io/fractal-atlas/#t13-2">plate 13.2</a>)</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/worlds/#quaternion-julia"><img src="worlds/posters/quaternion-julia.jpg" alt="Quaternion Julia set: Circle a floating shape cut out of four-dimensional space."></a><br><sub><b>Quaternion Julia set</b>: circle a floating shape cut out of four-dimensional space (<a href="https://az9713.github.io/fractal-atlas/#t2-1">plate 2.1</a>)</sub></td>
</tr>
</table>

<details><summary><b>All 76 worlds</b></summary>

- **Earth and sky:** [Fractal island](https://az9713.github.io/fractal-atlas/worlds/#fractal-island) · [Dust that makes planets](https://az9713.github.io/fractal-atlas/worlds/#space-dust) · [Under an earthquake zone](https://az9713.github.io/fractal-atlas/worlds/#earthquakes) · [Map of the galaxies](https://az9713.github.io/fractal-atlas/worlds/#cosmic-web) · [Why the night is dark](https://az9713.github.io/fractal-atlas/worlds/#night-sky) · [Lightning](https://az9713.github.io/fractal-atlas/worlds/#lightning) · [Frost on a window](https://az9713.github.io/fractal-atlas/worlds/#frost) · [Snow crystal](https://az9713.github.io/fractal-atlas/worlds/#snowflake) · [Water in soil](https://az9713.github.io/fractal-atlas/worlds/#soil) · [Columns by the sea](https://az9713.github.io/fractal-atlas/worlds/#basalt) · [Cave with a lamp](https://az9713.github.io/fractal-atlas/worlds/#cave) · [Fly through a cloud](https://az9713.github.io/fractal-atlas/worlds/#cloud) · [Where stars begin](https://az9713.github.io/fractal-atlas/worlds/#nebula)
- **Formulas:** [Fold a strip of paper](https://az9713.github.io/fractal-atlas/worlds/#dragon) · [Menger sponge](https://az9713.github.io/fractal-atlas/worlds/#menger-sponge) · [Sponge from four dimensions](https://az9713.github.io/fractal-atlas/worlds/#hypersponge) · [Mandelbox](https://az9713.github.io/fractal-atlas/worlds/#mandelbox) · [Quaternion Julia set](https://az9713.github.io/fractal-atlas/worlds/#quaternion-julia) · [Tetrabrot](https://az9713.github.io/fractal-atlas/worlds/#tetrabrot) · [One road through every room](https://az9713.github.io/fractal-atlas/worlds/#hilbert) · [Balls in every gap](https://az9713.github.io/fractal-atlas/worlds/#sphere-packing) · [Balls on a plane of symmetry](https://az9713.github.io/fractal-atlas/worlds/#kleinian) · [City of the sandpile](https://az9713.github.io/fractal-atlas/worlds/#identity) · [Heat on a fractal](https://az9713.github.io/fractal-atlas/worlds/#kigami) · [Two critical points](https://az9713.github.io/fractal-atlas/worlds/#cubic)
- **Grown by chance:** [Colloid clusters](https://az9713.github.io/fractal-atlas/worlds/#colloids) · [Grown by random walkers](https://az9713.github.io/fractal-atlas/worlds/#dla) · [The walk that never returns](https://az9713.github.io/fractal-atlas/worlds/#walk-stairs) · [Flight with rare long jumps](https://az9713.github.io/fractal-atlas/worlds/#levy) · [The moment it connects](https://az9713.github.io/fractal-atlas/worlds/#percolation)
- **Physics and matter:** [A quantum carpet](https://az9713.github.io/fractal-atlas/worlds/#quantum-carpet) · [Soot](https://az9713.github.io/fractal-atlas/worlds/#soot) · [Forest of metal](https://az9713.github.io/fractal-atlas/worlds/#metal-trees) · [The moment of a gel](https://az9713.github.io/fractal-atlas/worlds/#gel) · [One long molecule](https://az9713.github.io/fractal-atlas/worlds/#polymer) · [An electron that cannot decide](https://az9713.github.io/fractal-atlas/worlds/#anderson) · [Storm of energy](https://az9713.github.io/fractal-atlas/worlds/#cascade) · [Spark frozen in plastic](https://az9713.github.io/fractal-atlas/worlds/#lichtenberg) · [Magnet at its critical point](https://az9713.github.io/fractal-atlas/worlds/#ising) · [Error with four corners](https://az9713.github.io/fractal-atlas/worlds/#fracton) · [Sand that falls by itself](https://az9713.github.io/fractal-atlas/worlds/#sandpile) · [Four mirror balls](https://az9713.github.io/fractal-atlas/worlds/#baubles) · [Between two mirrors](https://az9713.github.io/fractal-atlas/worlds/#mirror-room)
- **Made by people:** [Under the bed](https://az9713.github.io/fractal-atlas/worlds/#dust-bunny) · [Stone trees that hold a roof](https://az9713.github.io/fractal-atlas/worlds/#gaudi) · [Pipes that reach everywhere](https://az9713.github.io/fractal-atlas/worlds/#distributor) · [A drop of ink](https://az9713.github.io/fractal-atlas/worlds/#ink) · [Crumpled paper](https://az9713.github.io/fractal-atlas/worlds/#crumpled) · [One second after the crash](https://az9713.github.io/fractal-atlas/worlds/#shatter) · [Soap foam](https://az9713.github.io/fractal-atlas/worlds/#foam) · [Tower of towers](https://az9713.github.io/fractal-atlas/worlds/#temple) · [Wall that scatters sound](https://az9713.github.io/fractal-atlas/worlds/#diffusers) · [Inside a loaf](https://az9713.github.io/fractal-atlas/worlds/#bread)
- **Living things:** [City of bacteria](https://az9713.github.io/fractal-atlas/worlds/#biofilm) · [How DNA could fold](https://az9713.github.io/fractal-atlas/worlds/#globule) · [Coral garden](https://az9713.github.io/fractal-atlas/worlds/#coral) · [Below a plant](https://az9713.github.io/fractal-atlas/worlds/#roots) · [Tree of air](https://az9713.github.io/fractal-atlas/worlds/#lung) · [Leonardo's wood](https://az9713.github.io/fractal-atlas/worlds/#trees) · [Under a fern](https://az9713.github.io/fractal-atlas/worlds/#fern) · [The web under a mushroom](https://az9713.github.io/fractal-atlas/worlds/#mycelium) · [Three nerve cells](https://az9713.github.io/fractal-atlas/worlds/#neurons) · [Cauliflower mountain](https://az9713.github.io/fractal-atlas/worlds/#cauliflower) · [Spiral of spirals](https://az9713.github.io/fractal-atlas/worlds/#romanesco) · [Waves on waves](https://az9713.github.io/fractal-atlas/worlds/#lettuce) · [Order that is not a fractal](https://az9713.github.io/fractal-atlas/worlds/#sunflower) · [Shell that computes](https://az9713.github.io/fractal-atlas/worlds/#coneshell) · [Frills of an ammonite](https://az9713.github.io/fractal-atlas/worlds/#ammonite) · [Rooms of a nautilus](https://az9713.github.io/fractal-atlas/worlds/#nautilus) · [Folds of a brain](https://az9713.github.io/fractal-atlas/worlds/#brain) · [Inside a bone](https://az9713.github.io/fractal-atlas/worlds/#bone) · [Smooth or ragged](https://az9713.github.io/fractal-atlas/worlds/#tumour) · [Canyon with fingers](https://az9713.github.io/fractal-atlas/worlds/#gut) · [Inside an artery](https://az9713.github.io/fractal-atlas/worlds/#vessels) · [Gaps in the forest](https://az9713.github.io/fractal-atlas/worlds/#canopy) · [Inside a flock](https://az9713.github.io/fractal-atlas/worlds/#murmuration)

</details>

## What is inside

| | |
|---|---|
| **100 everyday plates** in ten rooms: kitchen and garden; sky, land and water; your body; around the house; made by people; living things; Earth, ice and weather; health and mind; society and money; looking closely | Each one opens with a verdict, *Is it fractal?* **yes / partly / no / only a model**, then a plain-words explanation, then the rigour. Of the 100: 4 yes, 64 partly, 29 no, 3 model only. Every topic is something found in nature or met in daily life. |
| **100 research plates** in ten domains, from pure analysis to cosmology, finance and machine learning | Each carries the claim, the mathematics, a live simulation, the status of the evidence (theorem, conjecture, empirical, contested, speculative), caveats, the open frontier, a project to build, and sources. |
| **A practical-uses section on every page** | 49 plates name a documented real-world use (listed below). Where no use is known, the page says so; none is invented. |
| **Every simulation runs live** | Play, Pause, Restart, Step and sliders on every plate. Finished runs replay automatically with a new seed or the next parameter value. |

Each of the 200 plates also works as a standalone file in [`topics/`](topics/), for example [`topics/11-1-cauliflower.html`](https://az9713.github.io/fractal-atlas/topics/11-1-cauliflower.html).

## Gallery

Click any picture to open that plate and watch it run.

<table>
<tr>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t11-1"><img src="assets/screens/plate-11-1.jpg" alt="Is cauliflower a fractal? Zoom through bud generations with a live box count"></a><br><sub><b>11.1</b> Is cauliflower a fractal? Zoom through bud generations with a live box count</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t2-7"><img src="assets/screens/plate-2-7.jpg" alt="Newton basins: the Wada property, with a live dive into a boundary point"></a><br><sub><b>2.7</b> Newton basins: the Wada property, with a live dive into a boundary point</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t12-1"><img src="assets/screens/plate-12-1.jpg" alt="How long is the coast of Britain? The ruler shrinks and the length grows"></a><br><sub><b>12.1</b> How long is the coast of Britain? The ruler shrinks and the length grows</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t3-2"><img src="assets/screens/plate-3-2.jpg" alt="Diffusion-limited aggregation grows a dendrite of dimension about 1.71"></a><br><sub><b>3.2</b> Diffusion-limited aggregation grows a dendrite of dimension about 1.71</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t4-1"><img src="assets/screens/plate-4-1.jpg" alt="The Hofstadter butterfly"></a><br><sub><b>4.1</b> The Hofstadter butterfly</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t1-4"><img src="assets/screens/plate-1-4.jpg" alt="Integral Apollonian packing and its curvature residues"></a><br><sub><b>1.4</b> Integral Apollonian packing and its curvature residues</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t15-1"><img src="assets/screens/plate-15-1.jpg" alt="Fractal terrain, the technique behind film and game landscapes"></a><br><sub><b>15.1</b> Fractal terrain, the technique behind film and game landscapes</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t6-2"><img src="assets/screens/plate-6-2.jpg" alt="The airway tree and why it branches the way it does"></a><br><sub><b>6.2</b> The airway tree and why it branches the way it does</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t14-9"><img src="assets/screens/plate-14-9.jpg" alt="Fold a paper strip ten times: the dragon curve"></a><br><sub><b>14.9</b> Fold a paper strip ten times: the dragon curve</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t4-2"><img src="assets/screens/plate-4-2.jpg" alt="Quantum carpets: fractals in time from the Talbot effect"></a><br><sub><b>4.2</b> Quantum carpets: fractals in time from the Talbot effect</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t7-2"><img src="assets/screens/plate-7-2.jpg" alt="Earthquakes: Gutenberg–Richter, Omori decay, fractal epicentres"></a><br><sub><b>7.2</b> Earthquakes: Gutenberg–Richter, Omori decay, fractal epicentres</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t9-7"><img src="assets/screens/plate-9-7.jpg" alt="Hilbert curves keep nearby data close in memory"></a><br><sub><b>9.7</b> Hilbert curves keep nearby data close in memory</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t4-10"><img src="assets/screens/plate-4-10.jpg" alt="Viscous fingering in a Hele-Shaw channel"></a><br><sub><b>4.10</b> Viscous fingering in a Hele-Shaw channel</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t13-2"><img src="assets/screens/plate-13-2.jpg" alt="Blood vessels and Murray's cube law"></a><br><sub><b>13.2</b> Blood vessels and Murray's cube law</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t10-4"><img src="assets/screens/plate-10-4.jpg" alt="A Sierpinski fractal antenna and its multiband response"></a><br><sub><b>10.4</b> A Sierpinski fractal antenna and its multiband response</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t20-1"><img src="assets/screens/plate-20-1.jpg" alt="Four shiny Christmas baubles: light escapes through fractal Wada basins"></a><br><sub><b>20.1</b> Four shiny Christmas baubles: light escapes through fractal Wada basins</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t17-1"><img src="assets/screens/plate-17-1.jpg" alt="Lightning grown by the dielectric-breakdown model, measured against photographs"></a><br><sub><b>17.1</b> Lightning grown by the dielectric-breakdown model, measured against photographs</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t16-1"><img src="assets/screens/plate-16-1.jpg" alt="Branching coral grown toward food drifting down from above"></a><br><sub><b>16.1</b> Branching coral grown toward food drifting down from above</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t20-9"><img src="assets/screens/plate-20-9.jpg" alt="Mineral 'fossil ferns': manganese dendrites on stone"></a><br><sub><b>20.9</b> Mineral 'fossil ferns': manganese dendrites on stone</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t20-3"><img src="assets/screens/plate-20-3.jpg" alt="The Droste effect and Escher's Print Gallery spiral"></a><br><sub><b>20.3</b> The Droste effect and Escher's Print Gallery spiral</sub></td>
<td width="33%" valign="top"><a href="https://az9713.github.io/fractal-atlas/#t16-8"><img src="assets/screens/plate-16-8.jpg" alt="Leopard spots and zebra stripes: one wavelength, so not fractal"></a><br><sub><b>16.8</b> Leopard spots and zebra stripes: one wavelength, so not fractal</sub></td>
</tr>
</table>

<table><tr>
<td width="50%"><a href="https://az9713.github.io/fractal-atlas/#everyday"><img src="assets/screens/everyday.jpg" alt="The everyday wing"></a><br><sub>The everyday wing: 50 plates, each with a verdict chip</sub></td>
<td width="50%"><a href="https://az9713.github.io/fractal-atlas/#t11-1"><img src="assets/screens/plate-page-cauliflower.jpg" alt="A plate page"></a><br><sub>A plate page: verdict, plain words, then the mathematics and the live simulation</sub></td>
</tr></table>

## Real-world applications

Fractals are often presented as pure mathematics or pretty pictures. These 49 plates have a documented use outside research, each with a source on the plate. Where the use comes from the underlying physics rather than from fractal geometry itself, the plate says so.


### Engineering and industry

| Plate | Use |
|---|---|
| [10.9 Fractal drums](https://az9713.github.io/fractal-atlas/#t10-9) | A road noise barrier with a fractal profile, developed from Sapoval's fractal-drum acoustics and patented by Colas (US 7,308,965). |
| [10.4 Fractal antennas](https://az9713.github.io/fractal-atlas/#t10-4) | Compact multiband antennas (Cohen; Puente and colleagues), used in some devices and test equipment. |
| [10.5 Fractal fluid distributors](https://az9713.github.io/fractal-atlas/#t10-5) | Branching distributors that spread liquid evenly across large ion-exchange and chromatography columns (Amalgamated Research). |
| [15.10 Concert-hall diffusers](https://az9713.github.io/fractal-atlas/#t15-10) | Schroeder-type diffusers, installed in concert halls and studios; nested (fractal) versions are a published design. |
| [4.9 Lichtenberg figures](https://az9713.github.io/fractal-atlas/#t4-9) | Electrical treeing, a branching breakdown that grows inside high-voltage cable insulation, is a major failure mode studied with fractal measures. |
| [4.10 Viscous fingering](https://az9713.github.io/fractal-atlas/#t4-10) | Fingering bypasses oil during water flooding, which is why oil fields thicken the injected water (polymer flooding). |
| [5.3 Electrodeposition fractals](https://az9713.github.io/fractal-atlas/#t5-3) | Dendrites short-circuit lithium-metal batteries, so charging protocols and additives are designed to suppress them. |
| [3.3 Percolation](https://az9713.github.io/fractal-atlas/#t3-3) | Antistatic and EMI-shielding plastics are formulated around the percolation threshold of their conductive filler. |
| [5.1 Colloidal aggregation](https://az9713.github.io/fractal-atlas/#t5-1) | Aggregate fractal dimension is measured to characterise carbon black and fumed silica, and to model settling flocs in water treatment. |
| [5.8 Gelation as percolation](https://az9713.github.io/fractal-atlas/#t5-8) | Predicting the gel point in sol–gel processing, aerogels, coatings and food gels. |
| [12.2 Frost ferns](https://az9713.github.io/fractal-atlas/#t12-2) | Dendritic-growth theory and phase-field simulation predict the microstructure of cast and welded metals. |
| [11.10 Cream in coffee](https://az9713.github.io/fractal-atlas/#t11-10) | Turbulent premixed flames are modelled with a fractal flame surface to estimate how turbulence raises burning rate. |
| [13.2 Blood vessels and Murray's law](https://az9713.github.io/fractal-atlas/#t13-2) | Murray's law is used as a design rule for engineered branching channels. |

### Earth, climate and space

| Plate | Use |
|---|---|
| [7.2 Earthquakes](https://az9713.github.io/fractal-atlas/#t7-2) | The Gutenberg–Richter law is a core input to seismic hazard maps, which set building-code design levels. |
| [8.4 The Nile and the Hurst phenomenon](https://az9713.github.io/fractal-atlas/#t8-4) | Hurst's analysis of Nile flows was used to size reservoir storage for the Aswan High Dam. |
| [7.1 River networks](https://az9713.github.io/fractal-atlas/#t7-1) | Horton–Strahler branching ratios feed the geomorphological unit hydrograph, used to estimate floods in ungauged basins. |
| [4.8 Multifractal turbulence](https://az9713.github.io/fractal-atlas/#t4-8) | Cascade models downscale coarse rainfall to the fine scales needed for flood and drainage design (see also 12.3). |
| [5.2 Soot aggregates](https://az9713.github.io/fractal-atlas/#t5-2) | Climate models treat black carbon as fractal aggregates (dimension about 1.8) to get its sunlight absorption right. |
| [12.6 Craters on the Moon](https://az9713.github.io/fractal-atlas/#t12-6) | Crater size statistics date the surfaces of the Moon, Mars and asteroids. |
| [12.7 Wildfire sizes](https://az9713.github.io/fractal-atlas/#t12-7) | Heavy-tailed fire-size statistics estimate the odds of fires larger than any on record. |
| [12.5 Lakes and islands](https://az9713.github.io/fractal-atlas/#t12-5) | Size-distribution extrapolations count small lakes and ponds for global carbon budgets. |
| [17.8 Sea-ice floes](https://az9713.github.io/fractal-atlas/#t17-8) | Floe-size distributions now enter sea-ice models, because floe size controls how fast the ice melts from its edges. |
| [6.10 The species–area law](https://az9713.github.io/fractal-atlas/#t6-10) | Estimating extinctions from habitat loss and comparing reserve designs (with known biases). |
| [7.8 Fractal escape basins](https://az9713.github.io/fractal-atlas/#t7-8) | Low-energy spacecraft transfers, like the one that rescued Japan's Hiten probe in 1991, ride the same sensitive three-body dynamics. |
| [2.5 Lorenz-96](https://az9713.github.io/fractal-atlas/#t2-5) | A standard testbed for the data-assimilation methods used in weather forecasting research. |
| [12.1 The coastline of Britain](https://az9713.github.io/fractal-atlas/#t12-1) | Why a coastline length means nothing without its map scale; used in cartographic line simplification. |

### Medicine and biology

| Plate | Use |
|---|---|
| [6.1 Metabolic scaling](https://az9713.github.io/fractal-atlas/#t6-1) | Allometric scaling converts animal doses to first-in-human doses in FDA guidance (exponent about 0.67, not Kleiber's 3/4). |
| [6.2 The airway tree](https://az9713.github.io/fractal-atlas/#t6-2) | Branching airway models predict where inhaled particles land: inhaled-drug design and the ICRP radiation-dose model. |
| [18.8 Ferning tests](https://az9713.github.io/fractal-atlas/#t18-8) | Dried amniotic fluid crystallises into a fern pattern: a bedside test for ruptured membranes; tear ferning is a dry-eye test. |
| [18.1 Variable breathing](https://az9713.github.io/fractal-atlas/#t18-1) | Ventilators that add natural breath-to-breath variability, tested in animals and small patient pilots (not yet routine). |
| [3.5 Self-avoiding walks](https://az9713.github.io/fractal-atlas/#t3-5) | The exponent ν ≈ 0.588 predicts how polymer size grows with molecular weight (see also 5.6). |

### Computing, data and AI

| Plate | Use |
|---|---|
| [9.7 Space-filling curves](https://az9713.github.io/fractal-atlas/#t9-7) | Google's S2 library numbers cells on the globe along a Hilbert curve; spatial databases and GPU memory use Hilbert and Morton order. |
| [2.1 Quaternion Julia sets](https://az9713.github.io/fractal-atlas/#t2-1) | Rendering them gave birth to sphere tracing, now a standard way to render signed-distance scenes and shaders. |
| [7.7 Self-affine topography](https://az9713.github.io/fractal-atlas/#t7-7) | Fractal terrain is the standard way to synthesise landscapes in films and games (see also 15.1). |
| [15.1 Movie and game landscapes](https://az9713.github.io/fractal-atlas/#t15-1) | From Star Trek II's Genesis planet to Perlin noise, which won an Academy Award for Technical Achievement. |
| [8.6 Self-similar network traffic](https://az9713.github.io/fractal-atlas/#t8-6) | Self-similar traffic models changed how internet buffers and links are sized. |
| [3.8 Critical Ising clusters](https://az9713.github.io/fractal-atlas/#t3-8) | Swendsen–Wang and Wolff cluster algorithms, standard practice in Monte Carlo simulation. |
| [9.3 Neural scaling laws](https://az9713.github.io/fractal-atlas/#t9-3) | AI labs use scaling laws to choose model size and data for a compute budget. |
| [9.4 The edge of chaos in deep networks](https://az9713.github.io/fractal-atlas/#t9-4) | Initialisation at the order–chaos boundary; Xiao et al. trained a 10,000-layer network this way. |
| [9.6 Pascal's triangle mod primes](https://az9713.github.io/fractal-atlas/#t9-6) | Lucas's theorem computes binomial coefficients modulo a prime quickly. |
| [2.7 Newton basins](https://az9713.github.io/fractal-atlas/#t2-7) | An explicit, guaranteed set of starting points for finding every root of a polynomial (Hubbard, Schleicher and Sutherland 2001). |
| [3.9 Lévy flights](https://az9713.github.io/fractal-atlas/#t3-9) | Heavy-tailed steps in optimisation metaheuristics such as cuckoo search. |
| [9.5 Fractal image compression](https://az9713.github.io/fractal-atlas/#t9-5) | Sold commercially in the 1990s (Iterated Systems); now obsolete. |

### Physics labs, sound and everyday life

| Plate | Use |
|---|---|
| [4.2 Quantum carpets](https://az9713.github.io/fractal-atlas/#t4-2) | The Talbot effect drives X-ray grating interferometry and displacement Talbot lithography for nanopatterning. |
| [15.5 Pink noise](https://az9713.github.io/fractal-atlas/#t15-5) | The standard test and calibration signal in audio engineering, because it has equal power per octave (see also 8.10). |
| [2.6 Arnold tongues](https://az9713.github.io/fractal-atlas/#t2-6) | Phase locking runs radio and clock PLLs and the Josephson voltage standard (the fractal staircase itself is not used). |
| [2.10 Feigenbaum constants](https://az9713.github.io/fractal-atlas/#t2-10) | Used to identify the period-doubling route to chaos in convection, circuit and laser experiments. |
| [15.7 Camouflage](https://az9713.github.io/fractal-atlas/#t15-7) | Matching a background's statistics at several scales is used in modern camouflage patterns. |
| [10.2 African fractals](https://az9713.github.io/fractal-atlas/#t10-2) | Culturally situated design tools that teach mathematics and computing in classrooms. |

Just as useful are the honest negatives. A power law is not a fractal: wars, wealth, blackouts, email bursts and word counts follow scale-free distributions, but there is no fractal shape in them, and their plates say so. Many famous "fractals in nature" claims (Elliott waves in markets, fractal Pollock authentication, fractal dimension as a clinical test) are presented on their plates with the evidence against them. Sunflowers, fingerprints, A4 paper and girih tiles get their own plates because they are *not* fractal, even though they are often said to be.

## All 200 plates

The status of each everyday plate is its verdict; the status of each research plate is the kind of claim it makes.

<details><summary><b>Domain 1. Analysis and geometry</b></summary>

| Plate | Title | Status |
|---|---|---|
| 1.1 | [Takagi–Landsberg functions](https://az9713.github.io/fractal-atlas/#t1-1) | mixed |
| 1.2 | [The Weierstrass graph and Shen's theorem](https://az9713.github.io/fractal-atlas/#t1-2) | theorem |
| 1.3 | [Rauzy fractals and Pisot substitutions](https://az9713.github.io/fractal-atlas/#t1-3) | mixed |
| 1.4 | [Integral Apollonian packings and the local–global surprise](https://az9713.github.io/fractal-atlas/#t1-4) | mixed |
| 1.5 | [Kleinian limit sets and the Riley slice](https://az9713.github.io/fractal-atlas/#t1-5) | mixed |
| 1.6 | [Minkowski's question-mark function](https://az9713.github.io/fractal-atlas/#t1-6) | theorem |
| 1.7 | [Bernoulli convolutions](https://az9713.github.io/fractal-atlas/#t1-7) | mixed |
| 1.8 | [Furstenberg's x2,x3 and the projection theorems](https://az9713.github.io/fractal-atlas/#t1-8) | mixed |
| 1.9 | [Kakeya sets: a needle turned in no area](https://az9713.github.io/fractal-atlas/#t1-9) | mixed |
| 1.10 | [Fractal strings and complex dimensions](https://az9713.github.io/fractal-atlas/#t1-10) | theorem |

</details>

<details><summary><b>Domain 2. Dynamics and hyperdimensional iteration</b></summary>

| Plate | Title | Status |
|---|---|---|
| 2.1 | [Quaternion Julia sets in four dimensions](https://az9713.github.io/fractal-atlas/#t2-1) | mixed |
| 2.2 | [The Mandelbox](https://az9713.github.io/fractal-atlas/#t2-2) | empirical |
| 2.3 | [The cubic connectedness locus in C^2](https://az9713.github.io/fractal-atlas/#t2-3) | theorem |
| 2.4 | [The Hénon attractor](https://az9713.github.io/fractal-atlas/#t2-4) | mixed |
| 2.5 | [Lorenz-96 and extensive chaos](https://az9713.github.io/fractal-atlas/#t2-5) | empirical |
| 2.6 | [Arnold tongues and the devil's staircase](https://az9713.github.io/fractal-atlas/#t2-6) | empirical |
| 2.7 | [Newton basins and the Wada property](https://az9713.github.io/fractal-atlas/#t2-7) | theorem |
| 2.8 | [Riddled and intermingled basins](https://az9713.github.io/fractal-atlas/#t2-8) | mixed |
| 2.9 | [Chaotic scattering and fractal exit basins](https://az9713.github.io/fractal-atlas/#t2-9) | empirical |
| 2.10 | [The Feigenbaum attractor and renormalization](https://az9713.github.io/fractal-atlas/#t2-10) | mixed |

</details>

<details><summary><b>Domain 3. Probability and statistical mechanics</b></summary>

| Plate | Title | Status |
|---|---|---|
| 3.1 | [The Brownian frontier has dimension 4/3](https://az9713.github.io/fractal-atlas/#t3-1) | theorem |
| 3.2 | [Diffusion-limited aggregation](https://az9713.github.io/fractal-atlas/#t3-2) | empirical |
| 3.3 | [Critical percolation clusters](https://az9713.github.io/fractal-atlas/#t3-3) | theorem |
| 3.4 | [Gaussian free field and Liouville quantum gravity](https://az9713.github.io/fractal-atlas/#t3-4) | theorem |
| 3.5 | [Self-avoiding walks](https://az9713.github.io/fractal-atlas/#t3-5) | conjecture |
| 3.6 | [KPZ interfaces](https://az9713.github.io/fractal-atlas/#t3-6) | mixed |
| 3.7 | [The abelian sandpile identity](https://az9713.github.io/fractal-atlas/#t3-7) | mixed |
| 3.8 | [Critical Ising clusters](https://az9713.github.io/fractal-atlas/#t3-8) | mixed |
| 3.9 | [Lévy flights and the foraging controversy](https://az9713.github.io/fractal-atlas/#t3-9) | contested |
| 3.10 | [Analysis on fractals: the Sierpinski Laplacian](https://az9713.github.io/fractal-atlas/#t3-10) | theorem |

</details>

<details><summary><b>Domain 4. Quantum and condensed matter</b></summary>

| Plate | Title | Status |
|---|---|---|
| 4.1 | [The Hofstadter butterfly and the Ten Martini problem](https://az9713.github.io/fractal-atlas/#t4-1) | theorem |
| 4.2 | [Quantum carpets: fractals in time](https://az9713.github.io/fractal-atlas/#t4-2) | mixed |
| 4.3 | [The Fibonacci Hamiltonian](https://az9713.github.io/fractal-atlas/#t4-3) | theorem |
| 4.4 | [Electrons confined to a Sierpinski gasket](https://az9713.github.io/fractal-atlas/#t4-4) | theorem |
| 4.5 | [Fractal symmetries and fracton codes](https://az9713.github.io/fractal-atlas/#t4-5) | mixed |
| 4.6 | [Multifractal wavefunctions at the Anderson transition](https://az9713.github.io/fractal-atlas/#t4-6) | mixed |
| 4.7 | [Fractal modes of unstable laser resonators](https://az9713.github.io/fractal-atlas/#t4-7) | mixed |
| 4.8 | [Multifractal turbulence](https://az9713.github.io/fractal-atlas/#t4-8) | empirical |
| 4.9 | [Dielectric breakdown and Lichtenberg figures](https://az9713.github.io/fractal-atlas/#t4-9) | empirical |
| 4.10 | [Viscous fingering in a Hele-Shaw cell](https://az9713.github.io/fractal-atlas/#t4-10) | mixed |

</details>

<details><summary><b>Domain 5. Chemistry and materials</b></summary>

| Plate | Title | Status |
|---|---|---|
| 5.1 | [Colloidal aggregation: DLCA and RLCA](https://az9713.github.io/fractal-atlas/#t5-1) | empirical |
| 5.2 | [Soot aggregates](https://az9713.github.io/fractal-atlas/#t5-2) | empirical |
| 5.3 | [Electrodeposition fractals](https://az9713.github.io/fractal-atlas/#t5-3) | empirical |
| 5.4 | [Fractal reaction kinetics](https://az9713.github.io/fractal-atlas/#t5-4) | mixed |
| 5.5 | [Surface fractal dimension and its critics](https://az9713.github.io/fractal-atlas/#t5-5) | contested |
| 5.6 | [Polymers as fractals](https://az9713.github.io/fractal-atlas/#t5-6) | mixed |
| 5.7 | [Molecular Sierpinski triangles](https://az9713.github.io/fractal-atlas/#t5-7) | mixed |
| 5.8 | [Gelation as percolation](https://az9713.github.io/fractal-atlas/#t5-8) | mixed |
| 5.9 | [Snow crystals and the limits of 'fractal'](https://az9713.github.io/fractal-atlas/#t5-9) | empirical |
| 5.10 | [Vibrational fractons and the Alexander–Orbach conjecture](https://az9713.github.io/fractal-atlas/#t5-10) | mixed |

</details>

<details><summary><b>Domain 6. Life and medicine</b></summary>

| Plate | Title | Status |
|---|---|---|
| 6.1 | [Metabolic scaling and the 3/4 law](https://az9713.github.io/fractal-atlas/#t6-1) | contested |
| 6.2 | [The airway tree](https://az9713.github.io/fractal-atlas/#t6-2) | mixed |
| 6.3 | [Multifractal heartbeat dynamics](https://az9713.github.io/fractal-atlas/#t6-3) | contested |
| 6.4 | [DNA walks and long-range correlations](https://az9713.github.io/fractal-atlas/#t6-4) | contested |
| 6.5 | [The fractal globule and chromatin](https://az9713.github.io/fractal-atlas/#t6-5) | contested |
| 6.6 | [Retinal vascular fractal dimension](https://az9713.github.io/fractal-atlas/#t6-6) | empirical |
| 6.7 | [Romanesco and the gene network of self-similarity](https://az9713.github.io/fractal-atlas/#t6-7) | mixed |
| 6.8 | [Cortical folding as a universal scaling law](https://az9713.github.io/fractal-atlas/#t6-8) | empirical |
| 6.9 | [Branching bacterial colonies](https://az9713.github.io/fractal-atlas/#t6-9) | mixed |
| 6.10 | [The species–area law and self-similar habitats](https://az9713.github.io/fractal-atlas/#t6-10) | mixed |

</details>

<details><summary><b>Domain 7. Earth, sky and cosmos</b></summary>

| Plate | Title | Status |
|---|---|---|
| 7.1 | [River networks and optimal channel networks](https://az9713.github.io/fractal-atlas/#t7-1) | mixed |
| 7.2 | [Earthquakes: Gutenberg–Richter and fractal clustering](https://az9713.github.io/fractal-atlas/#t7-2) | empirical |
| 7.3 | [The area–perimeter law of clouds](https://az9713.github.io/fractal-atlas/#t7-3) | mixed |
| 7.4 | [The cosmic web and the homogeneity scale](https://az9713.github.io/fractal-atlas/#t7-4) | mixed |
| 7.5 | [Fractal interstellar clouds](https://az9713.github.io/fractal-atlas/#t7-5) | contested |
| 7.6 | [Dust aggregates and planet formation](https://az9713.github.io/fractal-atlas/#t7-6) | mixed |
| 7.7 | [Self-affine topography](https://az9713.github.io/fractal-atlas/#t7-7) | mixed |
| 7.8 | [Fractal escape basins in celestial mechanics](https://az9713.github.io/fractal-atlas/#t7-8) | mixed |
| 7.9 | [Strange nonchaotic attractors in pulsating stars](https://az9713.github.io/fractal-atlas/#t7-9) | mixed |
| 7.10 | [Eternal inflation and a fractal multiverse](https://az9713.github.io/fractal-atlas/#t7-10) | speculative |

</details>

<details><summary><b>Domain 8. Markets, societies and signs</b></summary>

| Plate | Title | Status |
|---|---|---|
| 8.1 | [Markov-switching multifractal volatility](https://az9713.github.io/fractal-atlas/#t8-1) | mixed |
| 8.2 | [Rough volatility](https://az9713.github.io/fractal-atlas/#t8-2) | contested |
| 8.3 | [Fractional Brownian motion and arbitrage](https://az9713.github.io/fractal-atlas/#t8-3) | theorem |
| 8.4 | [The Nile and the Hurst phenomenon](https://az9713.github.io/fractal-atlas/#t8-4) | mixed |
| 8.5 | [Elliott waves: a self-similarity claim that fails](https://az9713.github.io/fractal-atlas/#t8-5) | contested |
| 8.6 | [Self-similar network traffic](https://az9713.github.io/fractal-atlas/#t8-6) | theorem |
| 8.7 | [Self-similarity of complex networks](https://az9713.github.io/fractal-atlas/#t8-7) | mixed |
| 8.8 | [Fractal cities and Zipf's law](https://az9713.github.io/fractal-atlas/#t8-8) | contested |
| 8.9 | [Multifractal sentence structure in literature](https://az9713.github.io/fractal-atlas/#t8-9) | empirical |
| 8.10 | [1/f noise and fractal rhythm in music](https://az9713.github.io/fractal-atlas/#t8-10) | empirical |

</details>

<details><summary><b>Domain 9. Computation, information and AI</b></summary>

| Plate | Title | Status |
|---|---|---|
| 9.1 | [The fractal boundary of neural network trainability](https://az9713.github.io/fractal-atlas/#t9-1) | empirical |
| 9.2 | [Fractal dimension of SGD trajectories](https://az9713.github.io/fractal-atlas/#t9-2) | contested |
| 9.3 | [Intrinsic dimension and neural scaling laws](https://az9713.github.io/fractal-atlas/#t9-3) | mixed |
| 9.4 | [The order-to-chaos boundary in deep networks](https://az9713.github.io/fractal-atlas/#t9-4) | mixed |
| 9.5 | [Fractal image compression and the collage theorem](https://az9713.github.io/fractal-atlas/#t9-5) | theorem |
| 9.6 | [Pascal's triangle modulo prime powers](https://az9713.github.io/fractal-atlas/#t9-6) | theorem |
| 9.7 | [Space-filling curves and data locality](https://az9713.github.io/fractal-atlas/#t9-7) | theorem |
| 9.8 | [Effective dimension and the point-to-set principle](https://az9713.github.io/fractal-atlas/#t9-8) | theorem |
| 9.9 | [Radix number systems and the twindragon tile](https://az9713.github.io/fractal-atlas/#t9-9) | theorem |
| 9.10 | [Self-similarity of language for next-token prediction](https://az9713.github.io/fractal-atlas/#t9-10) | empirical |

</details>

<details><summary><b>Domain 10. Made things and hyperdimensions</b></summary>

| Plate | Title | Status |
|---|---|---|
| 10.1 | [Pollock's drip paintings](https://az9713.github.io/fractal-atlas/#t10-1) | contested |
| 10.2 | [African fractals](https://az9713.github.io/fractal-atlas/#t10-2) | mixed |
| 10.3 | [Cosmati pavements](https://az9713.github.io/fractal-atlas/#t10-3) | empirical |
| 10.4 | [Fractal antennas](https://az9713.github.io/fractal-atlas/#t10-4) | mixed |
| 10.5 | [Fractal fluid distributors and constructal design](https://az9713.github.io/fractal-atlas/#t10-5) | mixed |
| 10.6 | [Four-dimensional Sierpinski and Menger sets](https://az9713.github.io/fractal-atlas/#t10-6) | theorem |
| 10.7 | [The bicomplex Mandelbrot set (Tetrabrot)](https://az9713.github.io/fractal-atlas/#t10-7) | theorem |
| 10.8 | [The Mandelbrot set for a pair of linear maps](https://az9713.github.io/fractal-atlas/#t10-8) | mixed |
| 10.9 | [Fractal drums and localized modes](https://az9713.github.io/fractal-atlas/#t10-9) | mixed |
| 10.10 | [Voronin universality: the zeta function contains everything](https://az9713.github.io/fractal-atlas/#t10-10) | theorem |

</details>

<details open><summary><b>Room 1. Kitchen and garden</b></summary>

| Plate | Title | Is it fractal? |
|---|---|---|
| 11.1 | [Is cauliflower a fractal?](https://az9713.github.io/fractal-atlas/#t11-1) | partly |
| 11.2 | [Trees: branching, Leonardo's rule and wind](https://az9713.github.io/fractal-atlas/#t11-2) | partly |
| 11.3 | [Real ferns and the Barnsley fern](https://az9713.github.io/fractal-atlas/#t11-3) | partly |
| 11.4 | [Leaf veins: loops within loops](https://az9713.github.io/fractal-atlas/#t11-4) | partly |
| 11.5 | [Ruffled lettuce and kale: wrinkles on wrinkles](https://az9713.github.io/fractal-atlas/#t11-5) | partly |
| 11.6 | [Holes in bread and cake](https://az9713.github.io/fractal-atlas/#t11-6) | no |
| 11.7 | [Mould and mushroom mycelium](https://az9713.github.io/fractal-atlas/#t11-7) | partly |
| 11.8 | [Sunflowers and pineapples: spirals that are not fractal](https://az9713.github.io/fractal-atlas/#t11-8) | no |
| 11.9 | [Cone-shell patterns: a cellular automaton you can hold](https://az9713.github.io/fractal-atlas/#t11-9) | partly |
| 11.10 | [Cream stirred into coffee](https://az9713.github.io/fractal-atlas/#t11-10) | partly |

</details>

<details><summary><b>Room 2. Sky, land and water</b></summary>

| Plate | Title | Is it fractal? |
|---|---|---|
| 12.1 | [How long is the coast of Britain?](https://az9713.github.io/fractal-atlas/#t12-1) | yes |
| 12.2 | [Frost ferns on a window](https://az9713.github.io/fractal-atlas/#t12-2) | model |
| 12.3 | [Rain: showers within storms](https://az9713.github.io/fractal-atlas/#t12-3) | partly |
| 12.4 | [Gusts within gusts](https://az9713.github.io/fractal-atlas/#t12-4) | partly |
| 12.5 | [Lakes and islands: Korcak's law](https://az9713.github.io/fractal-atlas/#t12-5) | partly |
| 12.6 | [Craters on the Moon](https://az9713.github.io/fractal-atlas/#t12-6) | partly |
| 12.7 | [Wildfire sizes and burned perimeters](https://az9713.github.io/fractal-atlas/#t12-7) | partly |
| 12.8 | [Rice piles and avalanches](https://az9713.github.io/fractal-atlas/#t12-8) | partly |
| 12.9 | [The dripping tap: chaos in your sink](https://az9713.github.io/fractal-atlas/#t12-9) | model |
| 12.10 | [Why the night sky is dark: Charlier's fractal universe](https://az9713.github.io/fractal-atlas/#t12-10) | no |

</details>

<details><summary><b>Room 3. Your body</b></summary>

| Plate | Title | Is it fractal? |
|---|---|---|
| 13.1 | [Neurons: trees that fill the brain](https://az9713.github.io/fractal-atlas/#t13-1) | partly |
| 13.2 | [Blood vessels and Murray's cube law](https://az9713.github.io/fractal-atlas/#t13-2) | partly |
| 13.3 | [Spongy bone](https://az9713.github.io/fractal-atlas/#t13-3) | partly |
| 13.4 | [Tumour borders](https://az9713.github.io/fractal-atlas/#t13-4) | partly |
| 13.5 | [Brain waves and 1/f](https://az9713.github.io/fractal-atlas/#t13-5) | partly |
| 13.6 | [Walking: memory in your stride](https://az9713.github.io/fractal-atlas/#t13-6) | partly |
| 13.7 | [Sleep and waking bouts](https://az9713.github.io/fractal-atlas/#t13-7) | partly |
| 13.8 | [Reaction times and 1/f noise](https://az9713.github.io/fractal-atlas/#t13-8) | partly |
| 13.9 | [Gut folds, villi and microvilli: hierarchy, not fractal](https://az9713.github.io/fractal-atlas/#t13-9) | no |
| 13.10 | [Fingerprints: patterns that are not fractal](https://az9713.github.io/fractal-atlas/#t13-10) | no |

</details>

<details><summary><b>Room 4. Around the house</b></summary>

| Plate | Title | Is it fractal? |
|---|---|---|
| 14.1 | [A crumpled paper ball](https://az9713.github.io/fractal-atlas/#t14-1) | partly |
| 14.2 | [The edge of torn paper](https://az9713.github.io/fractal-atlas/#t14-2) | partly |
| 14.3 | [A burning paper front](https://az9713.github.io/fractal-atlas/#t14-3) | partly |
| 14.4 | [A coffee spill on a paper towel](https://az9713.github.io/fractal-atlas/#t14-4) | partly |
| 14.5 | [A shattered plate](https://az9713.github.io/fractal-atlas/#t14-5) | partly |
| 14.6 | [Cracks in drying mud and old paint](https://az9713.github.io/fractal-atlas/#t14-6) | partly |
| 14.7 | [Soap foam and coarsening](https://az9713.github.io/fractal-atlas/#t14-7) | no |
| 14.8 | [Kitchen sponges and the Menger sponge](https://az9713.github.io/fractal-atlas/#t14-8) | no |
| 14.9 | [Fold a strip of paper: the dragon curve](https://az9713.github.io/fractal-atlas/#t14-9) | yes |
| 14.10 | [Camera pointed at its own screen](https://az9713.github.io/fractal-atlas/#t14-10) | partly |

</details>

<details><summary><b>Room 5. Made by people</b></summary>

| Plate | Title | Is it fractal? |
|---|---|---|
| 15.1 | [Movie and game landscapes](https://az9713.github.io/fractal-atlas/#t15-1) | yes |
| 15.2 | [Temples and cathedrals](https://az9713.github.io/fractal-atlas/#t15-2) | partly |
| 15.3 | [Gaudí's tree-like columns](https://az9713.github.io/fractal-atlas/#t15-3) | no |
| 15.4 | [Hokusai's Great Wave](https://az9713.github.io/fractal-atlas/#t15-4) | partly |
| 15.5 | [Pink noise: in music, sleep apps and audio testing](https://az9713.github.io/fractal-atlas/#t15-5) | partly |
| 15.6 | [Traffic flow and 1/f noise](https://az9713.github.io/fractal-atlas/#t15-6) | partly |
| 15.7 | [Fractal and digital camouflage](https://az9713.github.io/fractal-atlas/#t15-7) | partly |
| 15.8 | [A4 paper: self-similar but not fractal](https://az9713.github.io/fractal-atlas/#t15-8) | no |
| 15.9 | [Islamic girih tiles](https://az9713.github.io/fractal-atlas/#t15-9) | no |
| 15.10 | [Concert-hall diffusers](https://az9713.github.io/fractal-atlas/#t15-10) | partly |

</details>

<details><summary><b>Room 6. Living things</b></summary>

| Plate | Title | Is it fractal? |
|---|---|---|
| 16.1 | [Branching corals](https://az9713.github.io/fractal-atlas/#t16-1) | partly |
| 16.2 | [Plant roots underground](https://az9713.github.io/fractal-atlas/#t16-2) | partly |
| 16.3 | [Slime mould networks](https://az9713.github.io/fractal-atlas/#t16-3) | no |
| 16.4 | [Starling murmurations](https://az9713.github.io/fractal-atlas/#t16-4) | no |
| 16.5 | [Plankton patches in the ocean](https://az9713.github.io/fractal-atlas/#t16-5) | partly |
| 16.6 | [Gaps in a forest canopy](https://az9713.github.io/fractal-atlas/#t16-6) | partly |
| 16.7 | [Ammonite suture lines](https://az9713.github.io/fractal-atlas/#t16-7) | partly |
| 16.8 | [Leopard spots and zebra stripes: patterns that are not fractal](https://az9713.github.io/fractal-atlas/#t16-8) | no |
| 16.9 | [The nautilus shell and the golden-ratio myth](https://az9713.github.io/fractal-atlas/#t16-9) | no |
| 16.10 | [Lichens on rocks and trees](https://az9713.github.io/fractal-atlas/#t16-10) | partly |

</details>

<details><summary><b>Room 7. Earth, ice and weather</b></summary>

| Plate | Title | Is it fractal? |
|---|---|---|
| 17.1 | [Lightning bolts](https://az9713.github.io/fractal-atlas/#t17-1) | partly |
| 17.2 | [Fog on a bathroom mirror](https://az9713.github.io/fractal-atlas/#t17-2) | no |
| 17.3 | [River deltas](https://az9713.github.io/fractal-atlas/#t17-3) | partly |
| 17.4 | [River meanders](https://az9713.github.io/fractal-atlas/#t17-4) | partly |
| 17.5 | [Cave systems](https://az9713.github.io/fractal-atlas/#t17-5) | partly |
| 17.6 | [Soil: pores within crumbs](https://az9713.github.io/fractal-atlas/#t17-6) | partly |
| 17.7 | [Star patterns on lake ice](https://az9713.github.io/fractal-atlas/#t17-7) | no |
| 17.8 | [Sea ice: floes of every size](https://az9713.github.io/fractal-atlas/#t17-8) | partly |
| 17.9 | [Dunes: ripples on ripples](https://az9713.github.io/fractal-atlas/#t17-9) | no |
| 17.10 | [Basalt columns: cracks with one length](https://az9713.github.io/fractal-atlas/#t17-10) | no |

</details>

<details><summary><b>Room 8. Health and mind</b></summary>

| Plate | Title | Is it fractal? |
|---|---|---|
| 18.1 | [Breathing: not a metronome](https://az9713.github.io/fractal-atlas/#t18-1) | partly |
| 18.2 | [Posture: the sway of standing](https://az9713.github.io/fractal-atlas/#t18-2) | partly |
| 18.3 | [Ageing: the heartbeat loses its memory](https://az9713.github.io/fractal-atlas/#t18-3) | partly |
| 18.4 | [Glucose: a signal that corrects itself](https://az9713.github.io/fractal-atlas/#t18-4) | partly |
| 18.5 | [Neuronal avalanches](https://az9713.github.io/fractal-atlas/#t18-5) | partly |
| 18.6 | [Where your eyes go](https://az9713.github.io/fractal-atlas/#t18-6) | partly |
| 18.7 | [Do fractal patterns calm us?](https://az9713.github.io/fractal-atlas/#t18-7) | partly |
| 18.8 | [Ferning tests: fern patterns in dried fluids](https://az9713.github.io/fractal-atlas/#t18-8) | partly |
| 18.9 | [Moles and melanoma borders](https://az9713.github.io/fractal-atlas/#t18-9) | partly |
| 18.10 | [Dental plaque and biofilms](https://az9713.github.io/fractal-atlas/#t18-10) | partly |

</details>

<details><summary><b>Room 9. Society and money</b></summary>

| Plate | Title | Is it fractal? |
|---|---|---|
| 19.1 | [Is a stock chart fractal?](https://az9713.github.io/fractal-atlas/#t19-1) | partly |
| 19.2 | [Power blackouts](https://az9713.github.io/fractal-atlas/#t19-2) | partly |
| 19.3 | [Epidemics and superspreaders](https://az9713.github.io/fractal-atlas/#t19-3) | no |
| 19.4 | [Six degrees: small worlds are not fractal](https://az9713.github.io/fractal-atlas/#t19-4) | partly |
| 19.5 | [Pareto's law of wealth: a power law is not a fractal](https://az9713.github.io/fractal-atlas/#t19-5) | no |
| 19.6 | [Viral posts and information cascades](https://az9713.github.io/fractal-atlas/#t19-6) | no |
| 19.7 | [Richardson's law of deadly quarrels](https://az9713.github.io/fractal-atlas/#t19-7) | no |
| 19.8 | [Bursts of email and messages](https://az9713.github.io/fractal-atlas/#t19-8) | no |
| 19.9 | [Metro and rail maps](https://az9713.github.io/fractal-atlas/#t19-9) | no |
| 19.10 | [Zipf's law of word frequencies](https://az9713.github.io/fractal-atlas/#t19-10) | no |

</details>

<details><summary><b>Room 10. Looking closely</b></summary>

| Plate | Title | Is it fractal? |
|---|---|---|
| 20.1 | [Four shiny Christmas baubles](https://az9713.github.io/fractal-atlas/#t20-1) | partly |
| 20.2 | [Two mirrors facing each other](https://az9713.github.io/fractal-atlas/#t20-2) | no |
| 20.3 | [The Droste cocoa tin and Escher's Print Gallery](https://az9713.github.io/fractal-atlas/#t20-3) | partly |
| 20.4 | [A drop of ink in water](https://az9713.github.io/fractal-atlas/#t20-4) | no |
| 20.5 | [Rust and corrosion fronts](https://az9713.github.io/fractal-atlas/#t20-5) | partly |
| 20.6 | [Pulling apart a jam sandwich](https://az9713.github.io/fractal-atlas/#t20-6) | no |
| 20.7 | [The coffee ring: a stain that is not fractal](https://az9713.github.io/fractal-atlas/#t20-7) | no |
| 20.8 | [Dust bunnies under the bed](https://az9713.github.io/fractal-atlas/#t20-8) | model |
| 20.9 | [Mineral 'fossil ferns' on stone](https://az9713.github.io/fractal-atlas/#t20-9) | yes |
| 20.10 | [Mountains on the horizon](https://az9713.github.io/fractal-atlas/#t20-10) | partly |

</details>

## How it is built

- One self-contained HTML file ([`index.html`](index.html); no libraries, only web fonts from Google Fonts) plus 200 standalone plate files in [`topics/`](topics/). Everything runs in the browser on a canvas.
- The source is in [`source/`](source/): a small runtime (`source/src/runtime.js`), the roster, one JavaScript file per plate (`source/topics/`), and `build.mjs`, which assembles `index.html` and the standalone files. Run `node build.mjs` inside `source/`; output goes to `source/dist/`.
- QA scripts (Playwright) check every plate for errors and frame rate, check that Play, Pause and every slider visibly change the picture, and walk the site the way a visitor would.
- The planning, the case for each topic and the development log are in [`docs/`](docs/): [PLAN.md](docs/PLAN.md), [TOPICS.md](docs/TOPICS.md) and [JOURNEY.md](docs/JOURNEY.md).

- `node source/artifact.mjs <new folder> [public address]` collects the 93 files that a Claude artifact needs: the atlas and the 3D worlds, without the standalone plates.
- Shared links keep their settings as letters, digits and hyphens (see [`worlds/link.js`](worlds/link.js)), because claude.ai passes on only those. Older links with `?` still open.

## Reading the plates

Every plate states what kind of claim it makes. A *theorem* is proved; *empirical* means measured over a limited range of scales (often one or two decades, which the plate reports); *contested* means published work disagrees; *speculative* means there is no test yet.

## Mistakes and licence

Found a mistake? Please [open an issue](https://github.com/az9713/fractal-atlas/issues) with the plate number. The [About page](https://az9713.github.io/fractal-atlas/#about) says who made the atlas, how AI was used, and what was and was not checked.

Code, text and pictures are free to use under the [MIT licence](LICENSE).
