// The guided tours: one short film for each world. Made by source/films/make-films.mjs from source/films/films.txt; change the text there.
// [caption, camera, extra]: engine.js explains them at "film".
const FILMS = {
  'fractal-island': [
    ["Nobody drew this island. Every bay and every ridge grew from random numbers and one rule.",{"f":[[60,60,520],[-20,70,380],[-120,85,260],[-190,110,140]],"at":[-40,70,-120]}],
    ["Fly low, and the rule shows itself: big hills carry small hills, and those carry rocks.",{"f":[[-475.87,59.24,10.54],[-336.09,83.16,-27.43],[-196.3,114.56,-65.41],[-56.52,149.72,-103.39],[83.26,184.87,-141.36],[223.05,184.87,-179.34],[362.83,184.87,-217.32]],"dip":-53.11}],
    ["Long waves make the mountains, short waves make the rocks. Each size gets its height from the same law.",{"f":[[-357.71,157.88,-480.96],[-270.8,158.05,-365.08],[-183.9,158.05,-249.19],[-96.99,147.54,-133.31],[-10.08,114.42,-17.43],[76.83,86.79,98.45],[163.73,59.15,214.33]],"dip":-53.11}],
    ["Film makers used this recipe in 1982 to build a whole planet. An ideal surface of this kind has dimension 3 minus H.",{"o":[[0,20,-40,200,32,520],[0,20,-40,245,26,430]]}],
    ["There is a path to the snow, and one button makes a new island that nobody has seen before. Go and walk on it.",{"f":[[-330,60,330],[-260,45,200],[-190,70,70],[-120,120,-60]],"at":[40,90,-160]}]
  ],
  'menger-sponge': [
    ["Start with a solid cube. Cut holes through it, then cut smaller holes around them, and never stop.",{"o":[[0,10,0,-32,10,400],[0,0,0,-14,6,300]]},{"wide":1,"k":"level","v":[1,5]}],
    ["This is the main tunnel, 81 metres wide. The tunnels beside it are 27, then 9, then 3 metres wide.",{"f":[[-6,4,210],[-3,2,130],[0,0,60],[6,-4,0]],"at":[-34,16,-60]}],
    ["Come closer to one wall. The same pattern waits there, 3 times smaller, and then 3 times smaller again.",{"o":[[31.77,58.09,91.25,-12.73,42.57,149.04],[42.36,77.45,121.66,13.27,36.57,24.22]]}],
    ["Each step removes 7 of 27 blocks. Go on for ever, and the volume is zero while the surface is endless.",{"o":[[40,50,40,40,42,230],[40,60,40,75,55,120]]}],
    ["Inside, you can shrink yourself 3 times and find the same building again. And again. Go in and try it.",{"f":[[64,-30,205],[40,-31,150],[18,-30,100],[10,-26,56]],"at":[-58,4,-30]}]
  ],
  'hypersponge': [
    ["You are looking at something that lives in four dimensions. This building is only one slice of it.",{"o":[[0,0,0,10,6,270],[0,0,0,-28,16,225]]},{"wide":1}],
    ["Watch it change. Nothing is moving here. We slide through the fourth dimension, and each slice is another building.",{"o":[[0,0,0,270,5,187.7],[0,0,0,222,10,139.04]]},{"wide":1,"k":"w","v":[0.58,-0.2]}],
    ["The rule is simple: cut a 4D cube into 81 small ones, keep 48, and repeat inside each of them.",{"f":[[-10.05,18.75,36.76],[12.83,31.3,12.96],[18.9,45.61,-15.92]]}],
    ["So every wall is full of windows, and every window frame is full of smaller windows.",{"o":[[-32.13,25.19,67.54,-24.31,0.96,111.23],[-42.84,33.58,90.05,1.69,-5.04,18.08]]}],
    ["One slider moves you through the fourth dimension. Find a slice where the roof opens above you.",{"o":[[-35.75,90.12,25.81,319.79,53.75,16.68],[-17.87,45.06,12.9,343.79,53.75,69.52],[0,0,0,365.79,30,159.9]]}]
  ],
  'mandelbox': [
    ["This city has no architect. One short rule made it: fold space like a box, fold it like a ball, repeat.",{"o":[[0,0,0,0,14,148.57],[0,0,0,48,19,110.05]]},{"wide":1}],
    ["Come closer, and towers grow out of the walls. Closer still, and the towers have towers.",{"o":[[7.7,38.03,51.45,2.37,21.66,88.04],[10.26,50.7,68.6,28.37,15.66,14.31]]}],
    ["Nobody drew these halls. Each corner is a place where the rule folded space one more time.",{"f":[[-30.09,9.05,33.77],[-31.51,-7.61,2.37],[-30.17,-26.13,-5.93]]}],
    ["The colours show how near each point came to the centre on its way through the folds.",{"o":[[52.58,17.52,8.74,79.22,16.87,26.41],[70.11,23.37,11.66,105.22,10.87,5.5]]}],
    ["After 15 rounds of folding there are more rooms than anyone can visit. Pick one. Nobody may have stood there before.",{"o":[[-7.58,70.15,13.64,30.95,50.92,13.21],[-3.79,35.07,6.82,54.95,50.92,55.03],[0,0,0,76.95,30,126.56]]}]
  ],
  'quaternion-julia': [
    ["Square a number, add a constant, repeat. Here the numbers have four parts, and this is what stays.",{"o":[[0,0,0,60,5,160.31],[0,0,0,12,10,118.75]]},{"wide":1}],
    ["Its layers look like turned wood. The reason is a symmetry: the whole shape turns around one axis.",{"o":[[2.41,9.73,-22.53,271.9,14.9,95],[3.21,12.97,-30.04,245.9,8.9,15.44]]}],
    ["The real object has four dimensions. Slide the cut through it, and the shape opens, splits and closes.",{"o":[[0,0,0,15,12,125],[0,0,0,58,18,108]]},{"wide":1,"k":"w","v":[0,0.55]}],
    ["Go near, and each ribbon is made of thinner ribbons. The formula never runs out of detail.",{"o":[[-5.6,-9.16,32.59,306.39,6.97,28.5],[-7.46,-12.21,43.45,332.39,0.97,5.94]]}],
    ["Four constants give four worlds: some solid, some in pieces. Fly between the rings and choose yours.",{"o":[[32.25,26.61,-2.25,32.53,29.94,14.25],[16.12,13.31,-1.12,56.53,29.94,59.38],[0,0,0,78.53,29.94,136.56]]}]
  ],
  'tetrabrot': [
    ["This temple was never built. It is the Mandelbrot set, the most famous fractal, taken into three dimensions.",{"o":[[0,57.37,0,120,26,197.52],[0,57.37,0,168,31,146.31]]},{"wide":1}],
    ["Each small knob is a small copy of the whole, changed a little. No two are the same.",{"o":[[25.52,28.66,-24.43,141.95,23.42,80.47],[34.02,19.08,-32.57,167.95,17.42,17.56]]}],
    ["Look at the ornaments. A point is solid only when two partner points are both in the Mandelbrot set.",{"o":[[0,92,0,40,12,78],[0,94,0,78,5,44]]}],
    ["The thin needle is a straight line of numbers. Along it stand endless small copies of the temple.",{"o":[[0,120,0,30,-8,130],[0,135,0,80,6,60]]}],
    ["Cut it through the middle and you get the exact Mandelbrot outline. Fly up the needle and look for the copies.",{"o":[[47,20.9,10.01,65.05,49.55,17.56],[23.5,39.14,5.01,89.05,49.55,73.16],[0,57.37,0,111.05,30,168.26]]}]
  ],
  'colloids': [
    ["Each ball is a tiny grain in water. They drift, they meet, they stick. This is all it takes.",{"o":[[0,0,0,120,26,197.78],[0,0,0,168,31,146.5]]},{"wide":1,"grow":[0.12,1]}],
    ["New grains reach the outer arms first, so the middle stays empty. That is why the cluster is so open.",{"o":[[-20.88,39.43,20.02,-11.01,44.77,117.2],[-27.84,52.58,26.69,14.99,38.77,19.05]]}],
    ["Two open clusters meet and become one larger cluster, which is even more open.",{"f":[[-57.87,-78.36,31.7],[-28.41,-77.76,24.57],[12.88,-78.12,22.85]]}],
    ["Look at one arm: it has side arms, and these have side arms. Chance alone made this order.",{"o":[[-10.71,42.7,-17.06,253.69,56.82,35.16],[-14.28,56.94,-22.74,227.69,50.82,7.33]]}],
    ["Change one number, the chance to stick, and these lace trees become dense lumps. Go in and try it.",{"o":[[21.34,47.33,5.87,79.28,20.85,17.58],[10.67,23.66,2.93,103.28,20.85,73.25],[0,0,0,125.28,20.85,168.47]]}]
  ],
  'soot': [
    ["One speck of soot from a candle. More than a thousand of them fit side by side on one millimetre.",{"o":[[0,0,0,150,5,238.28],[0,0,0,102,10,176.5]]},{"wide":1}],
    ["It is made of nearly equal balls. Each one was born in the flame, then they met and stuck.",{"o":[[0.28,9.87,-17.59,-23.6,-3.23,141.2],[0.38,13.16,-23.45,2.4,-9.23,22.95]]}],
    ["Its arms are so thin that sunlight reaches almost every ball. This is why soot warms the air so well.",{"o":[[0,0,0,330,14,238.28],[0,0,0,282,19,176.5]]},{"wide":1,"grow":[0.25,1]}],
    ["Twice the width does not mean eight times the balls, only about three and a half times: 2 to the power 1.8.",{"o":[[3.27,54.19,4.69,306.8,-2.32,42.36],[4.36,72.25,6.25,332.8,-8.32,8.83]]}],
    ["Fly between the arms. From the inside, a speck of dirt looks like a forest.",{"o":[[19.05,-17.46,20.14,78.24,28.96,21.18],[9.53,-8.73,10.07,102.24,28.96,88.25],[0,0,0,124.24,28.96,202.97]]}]
  ],
  'space-dust': [
    ["This is how a planet begins: grains finer than smoke meet near a young star and stay together.",{"o":[[0,0,0,240,5,238.28],[0,0,0,288,10,176.5]]},{"wide":1,"grow":[0.1,1]}],
    ["They touch only at points. Almost everything inside this cluster is empty space.",{"o":[[-3.23,28.68,-22.56,133.43,21.31,141.2],[-4.3,38.25,-30.09,159.43,15.31,22.95]]}],
    ["Because it is so open, gas carries it along gently. Two clusters then meet slowly, and stick again.",{"f":[[-40.29,-26.91,40.03],[-21.28,-8.75,-8.87],[-23.23,18.97,-27.1]]}],
    ["Add grains one by one and you get a compact ball instead. The way of growing decides the shape.",{"o":[[24.88,5.54,21.68,56.37,44.92,42.36],[33.18,7.38,28.91,30.37,38.92,8.83]]}],
    ["The Earth may have started like this. Go in and stand on the first metre of a planet.",{"o":[[-31.37,-42.02,69.21,353.56,-0.75,21.18],[-15.69,-21.01,34.6,377.56,6,88.25],[0,0,0,399.56,8,202.97]]}]
  ],
  'dla': [
    ["One grain in the middle. Then nine thousand walkers wander in at random, and each one freezes where it touches.",{"o":[[0,0,0,20,14,250],[0,0,0,75,20,215]]},{"wide":1,"grow":[0.03,1]}],
    ["Pale grains came first, blue ones last. The late ones sit at the tips, because the tips catch them first.",{"o":[[29.82,38.8,-24.88,160.43,35.51,116.39],[39.76,51.73,-33.17,186.43,29.51,18.91]]}],
    ["Deep inside it is empty. A walker always meets a branch before it gets this far.",{"f":[[11.85,4.72,-65.81],[23.7,-3.02,-33.56],[38.76,-1.18,10.38]]}],
    ["A branch carries branches, and those carry branches. Nobody planned it. Chance did it.",{"o":[[28.81,-15.44,-5.06,58.63,5.21,34.92],[38.41,-20.58,-6.75,84.63,-0.79,7.27]]}],
    ["Sparks, frost-like metal and mineral stains grow by the same law. Fly in and look for the first grain.",{"o":[[-5.84,43.83,-51.43,200.99,3.85,17.46],[-2.92,21.92,-25.72,224.99,6,72.75],[0,0,0,246.99,8,167.32]]}]
  ],
  'metal-trees': [
    ["A forest of metal. Every tree here was dissolved in salt water before it grew.",{"f":[[-64.12,44.41,-46.49],[-41.04,46.33,-28.82],[-17.97,49.21,-11.15],[5.11,52.1,6.52],[28.19,52.1,24.19],[51.26,52.1,41.87],[74.34,32.05,59.54]],"dip":-9.13},{"grow":[0.15,1]}],
    ["An ion drifts in and sticks to the first metal that it meets. High tips meet the most ions, so they win.",{"o":[[20.22,27.54,30.66,375.24,53.94,132.87],[26.96,27.08,40.87,349.24,47.94,21.59]]}],
    ["The tall trees leave the small ones in an electric shadow. That is why the forest has gaps of all sizes.",{"f":[[19.96,39.12,-115.33],[16.68,39.12,-86.45],[13.4,40.46,-57.57],[10.12,42.47,-28.69],[6.85,44.48,0.19],[3.57,44.48,29.07],[0.29,44.48,57.95]],"dip":-9.13}],
    ["From above you see who won. A few large crowns took most of the metal.",{"o":[[0,28.95,0,0,60,224.22],[0,28.95,0,-48,68,166.09]]},{"wide":1}],
    ["Walk between the trunks and look up. Then raise the voltage and watch a thicker forest grow.",{"o":[[-69.97,30.01,21.44,281.08,47.26,132.87],[-93.29,30.37,28.59,255.08,41.26,21.59]]}]
  ],
  'dust-bunny': [
    ["Under your bed, a monster is growing. It is made of hair, dust and nothing else.",{"o":[[0,33.38,0,300,5,169.51],[0,33.38,0,348,10,125.56]]},{"wide":1}],
    ["No glue holds it. The fibres are bent, so they hook into each other when they touch.",{"o":[[5.03,21.84,21.41,39.7,19.75,69.06],[6.71,18,28.54,13.7,13.75,15.07]]}],
    ["Small balls of fluff meet and join. The holes between them stay, so it gets looser as it grows.",{"o":[[5.59,46.18,19.54,330.33,21.45,42.69],[8.12,44.65,15.03,354.33,21.45,33.9],[8,43.15,10.28,378.33,21.45,25.11]]}],
    ["Grains in a flame make soot in the same way, and dust near a young star makes planets.",{"o":[[3,27.26,15.04,79.55,57.03,30.14],[4,25.22,20.06,53.55,51.03,6.28]]}],
    ["Here you are as small as a grain of dust. The dark towers are the legs of the bed. Come and look up.",{"o":[[0,33.38,0,30,5,169.51],[0,33.38,0,-18,10,125.56]]}]
  ],
  'biofilm': [
    ["Three bacteria were put on a jelly with little food. Watch what their children build.",{"o":[[0,3.47,0,270,60,299.96],[0,3.47,0,222,68,222.19]]},{"wide":1,"grow":[0.06,1]}],
    ["Each capsule is one living cell. It divides, and pushes its neighbours out of the way.",{"o":[[55.1,4.55,-39.98,63.76,44.86,177.76],[73.47,4.91,-53.31,37.76,38.86,28.89]]}],
    ["A finger that reaches new food grows faster and takes the food from the fingers beside it.",{"f":[[-94.43,11.11,78.82],[-60.88,15.76,59.16],[-27.33,16.55,39.5],[6.22,17.33,19.84],[39.76,17.33,0.19],[73.31,16.58,-19.47],[106.86,15.84,-39.13]],"dip":-12.22}],
    ["So the colony branches like a river delta, although no cell knows the plan.",{"o":[[-58.64,5.38,-76.75,195.81,61.85,177.76],[-78.18,6.01,-102.33,169.81,55.85,28.89]]}],
    ["Give them more food and the branches close into a smooth disc. One slider decides. Try it from inside the city.",{"o":[[0,3.47,0,180,60,299.96],[0,3.47,0,132,68,222.19]]},{"wide":1}]
  ],
  'gel': [
    ["When does a liquid become a jelly? At one exact moment. This is that moment, frozen.",{"o":[[0,0,0,0,26,207.12],[0,0,0,48,31,153.42]]},{"wide":1,"grow":[0.6,1]}],
    ["All the orange parts belong to one piece. You could climb from any orange rod to any other.",{"o":[[3.59,74.03,2.52,50.76,59.84,122.74],[4.79,98.7,3.36,24.76,53.84,19.94]]}],
    ["One bond less, and the pieces would be islands. One bond more, and a bridge crosses the whole room.",{"f":[[63.33,3.49,-37.7],[37.89,4.14,-19.64],[-4.9,-4.09,5.66]]}],
    ["The great piece has holes of every size, and most of its paths are dead ends.",{"o":[[74.36,15.05,-16.16,60.03,7.33,36.82],[99.15,20.07,-21.54,86.03,1.33,7.67]]}],
    ["The slider adds bonds. Move it slowly past 25, and watch the orange piece take the room.",{"o":[[98.25,4.66,57.58,65.99,37.56,18.41],[49.13,2.33,28.79,89.99,37.56,76.71],[0,0,0,111.99,30,176.43]]}]
  ],
  'polymer': [
    ["One molecule. One single chain of 1,200 links, from red to violet. Follow it with your eyes.",{"o":[[0,0,0,120,26,201.87],[0,0,0,168,31,149.54]]},{"wide":1,"grow":[0.06,1]}],
    ["Each step goes in a random direction. But the chain must never touch itself.",{"o":[[1.65,52.46,0.78,37.39,41.61,119.63],[2.19,69.95,1.04,11.39,35.61,19.44]]}],
    ["This one rule pushes it apart, so it fills more room than a free random walk.",{"f":[[-79.08,-8.95,60.41],[-62.43,7.79,23.93],[-29.89,25.06,2.65]]}],
    ["Plastic, rubber and egg white are made of threads like this, all tangled up.",{"o":[[0,0,0,30,26,201.87],[0,0,0,78,31,149.54]]},{"wide":1}],
    ["Two white balls mark the ends. Can you fly from one to the other along the chain?",{"o":[[-83.47,18.82,-20.43,127.61,34.74,17.94],[-41.74,9.41,-10.22,151.61,34.74,74.77],[0,0,0,173.61,30,171.97]]}]
  ],
  'globule': [
    ["Two metres of DNA fit into one cell nucleus without a knot. This may be the trick.",{"o":[[0,0,0,0,26,157.28],[0,0,0,48,31,116.5]]},{"wide":1,"grow":[0.02,1]}],
    ["One thread visits every point of the block once. Each colour keeps its own place.",{"o":[[-25.58,55.76,31.23,299.93,61.19,93.2],[-34.11,74.34,41.64,273.93,55.19,15.15]]}],
    ["So any part can open without pulling a knot tight. A normal tangle cannot do that.",{"f":[[-77.89,86.66,-7.6],[-58.09,86.66,-12.45],[-38.29,86.66,-17.3],[-18.48,86.66,-22.14],[1.32,86.66,-26.99],[21.12,86.66,-31.84],[40.92,86.66,-36.69]],"dip":-6.41}],
    ["Follow the thread: small loops make larger loops, and these make larger ones again.",{"o":[[-5.91,56.35,32.74,310.77,63.67,27.96],[-7.88,75.14,43.65,284.77,57.67,5.83]]}],
    ["Real DNA may or may not do this. The question is open. Pull the thread out yourself and see how it folds.",{"o":[[-63.69,74.75,-35.09,299.1,54.96,13.98],[-31.84,37.37,-17.55,323.1,54.96,58.25],[0,0,0,345.1,30,133.97]]}]
  ],
  'hilbert': [
    ["One road goes through all 512 rooms of this cube. It never crosses itself and misses none.",{"o":[[0,0,0,90,5,147.15],[0,0,0,42,10,109]]},{"wide":1,"grow":[0.05,1]}],
    ["The road is made of eight small copies of itself, turned so that their ends meet.",{"f":[[31.7,-9.63,-57.42],[13.05,-7.79,-55.67],[-7.88,10.52,-55.79]]}],
    ["Stay on the road and you stay in the same part of the cube for a long time. Colours show it.",{"o":[[-49.4,-17.88,-5.58,233.76,-1.04,87.2],[-65.86,-23.84,-7.44,259.76,-7.04,14.17]]}],
    ["Databases use this. The bright cells are one search, and the road enters that box only a few times.",{"o":[[23.08,-34.37,51.55,-0.1,-4.76,26.16],[30.78,-45.83,68.74,25.9,-10.76,5.45]]}],
    ["Set the order higher and the road gets finer. In the limit it fills the whole cube. Take a ride on it.",{"o":[[67.75,-7.85,68.53,41.37,4.39,13.08],[33.87,-3.93,34.26,65.37,6,54.5],[0,0,0,87.37,8,125.35]]}]
  ],
  'walk-stairs': [
    ["Take one step, choose a direction, and never go where you have been. This stair is such a walk.",{"f":[[262,9,86],[225,11,62],[185,14,50],[140,20,30],[95,30,10]],"at":[40,30,0]},{"grow":[0.15,1]}],
    ["400 steps, and it never meets itself. The height only shows the time, so you can see the whole history.",{"o":[[30.65,71.13,17.33,210,5,342.8],[30.65,71.13,17.33,258,10,253.93]]},{"wide":1}],
    ["Here it nearly trapped itself. Most walks with this rule run into a dead end.",{"f":[[144.53622005592084,37.4,83.1271064762337],[115.82106854076929,43.519999999999996,73.92710647623366],[72.05137157107232,49.64,69.74528829441547],[51.14228066198143,55.760000000000005,43.818015567142744],[42.778644298345064,61.88,8.969530718657902],[46.96046248016324,68,-8.594105644978459]],"dip":-11}],
    ["Its size grows with the length to the power 3/4. Every computer agrees, but nobody has proved it.",{"o":[[30.65,71.13,17.33,150,50,342.8],[30.65,71.13,17.33,198,58,253.93]]},{"wide":1}],
    ["You can walk all 400 steps, high above the sea, from the first to the last. Do you dare?",{"f":[[-7.960749641048881,95.19999999999999,-50.13349958437239],[-35.56074964104887,102.34,-53.89713594800878],[-73.89408297438223,109.48,-61.703196554069365],[-116.6880223683216,116.62,-61.70319655406939],[-147.0759011562004,123.76000000000002,-53.75774200861481],[-166.0334769137762,130.9,-42.18804503891785]],"dip":-11}]
  ],
  'levy': [
    ["An animal looks for food. It searches one small place, then suddenly travels far away.",{"o":[[0,0,0,30,14,270.27],[0,0,0,-18,19,200.2]]},{"wide":1,"grow":[0.7,1]}],
    ["Inside an island the steps are short. The walker looks under every stone.",{"o":[[-69.99,53.16,9.78,316.2,10.38,160.16],[-93.31,70.88,13.04,290.2,4.38,26.03]]}],
    ["Then comes one long jump. There is no typical length: longer jumps are only more rare.",{"f":[[35.52,63.05,2.9],[-0.08,64.57,1.51],[-57.69,73.76,-5.4]]}],
    ["So there are islands of islands of islands. Come closer to any one, and it looks like the whole map.",{"o":[[12.07,-26.16,0.54,43.67,2.95,160.16],[16.09,-34.88,0.72,17.67,-3.05,26.03]]}],
    ["Albatrosses were said to fly like this. Scientists still argue. Follow the thread and look for the longest jump.",{"o":[[76.94,-43.03,20.12,39.54,-0.81,24.02],[38.47,-21.51,10.06,63.54,6,100.1],[0,0,0,85.54,8,230.23]]}]
  ],
  'sphere-packing': [
    ["Put balls in a ball. Fill every gap with the largest ball that fits. Then fill the new gaps.",{"o":[[0,2.57,0,0,26,222.07],[0,2.57,0,-48,31,164.49]]},{"wide":1,"grow":[0.12,1]}],
    ["Each ball touches its neighbours and never cuts them. In every gap there is exactly one that fits.",{"o":[[-29.74,4.34,75.37,354.65,11.37,131.6],[-39.65,4.93,100.5,328.65,5.37,21.38]]}],
    ["Go deeper into a gap. There is always a smaller ball. And around it, smaller gaps.",{"o":[[-14.42,73.62,77.32,339.16,55.65,55.93],[1.34,75.5,78.48,363.16,55.65,44.41],[17.23,77.43,75.15,387.16,55.65,32.9]]}],
    ["Now a surprise: in the right unit, 1 divided by the radius is a whole number for every ball.",{"o":[[0,2.57,0,120,26,222.07],[0,2.57,0,72,31,164.49]]},{"wide":1}],
    ["Between the balls there are dark paths to the inside. They get narrower for ever. How deep can you go?",{"o":[[99.86,-34.31,-30.77,92.97,19.48,19.74],[49.93,-15.87,-15.38,116.97,19.48,82.25],[0,2.57,0,138.97,19.48,189.17]]}]
  ],
  'kleinian': [
    ["Two short rules decide where every one of these balls stands, and how large it is.",{"o":[[0,23,0,300,26,299.84],[0,23,0,348,31,222.11]]},{"wide":1,"grow":[0.25,1]}],
    ["They touch, but they never cut each other. The rules leave exactly enough room.",{"o":[[36.66,31.78,-81.7,152.55,60.37,177.68],[48.88,34.71,-108.93,126.55,54.37,28.87]]}],
    ["Between large balls stand smaller ones, and between those, smaller ones again.",{"f":[[-123.84,57.05,-51.09],[-91.72,57.05,-29.2],[-59.6,56.12,-7.3],[-27.49,52.93,14.59],[4.63,50.06,36.49],[36.74,47.19,58.38],[68.86,31.17,80.27]],"dip":-12.22}],
    ["From above you see the secret: the balls stand on the points of a fractal.",{"o":[[0,23,0,0,60,299.84],[0,23,0,48,68,222.11]]},{"wide":1}],
    ["Change one number and the balls form a thin line, or cover the whole plane. Walk among the giants and try it.",{"o":[[16.48,39.32,-35.99,79.02,54.02,26.65],[8.24,31.16,-18,103.02,54.02,111.05],[0,23,0,125.02,30,255.42]]}]
  ],
  'anderson': [
    ["An electron is somewhere in this crystal. A large ball means: it is probably here.",{"o":[[0,0,0,90,26,173.71],[0,0,0,42,31,128.67]]},{"wide":1,"grow":[0.35,1]}],
    ["It cannot decide. Strong places stand next to empty ones, and this is true at every scale.",{"o":[[59.52,-17.44,17.36,69.14,-3.36,102.94],[79.37,-23.26,23.14,43.14,-9.36,16.73]]}],
    ["A little less disorder, and it would run free: a metal. A little more, and it would be trapped.",{"o":[[78.79,-32.26,-6.06,93.65,18.01,43.75],[80.17,-31.16,3.66,69.65,18.01,34.74],[78.82,-29.83,15.04,45.65,18.01,25.73]]}],
    ["Right at the border, one fractal dimension is not enough. Scientists need a whole family of them.",{"o":[[9.1,53.24,31.7,362.11,36.21,30.88],[12.13,70.98,42.27,336.11,30.21,6.43]]}],
    ["The slider changes the disorder. Set it to 5, then to 40, and watch a metal stop conducting.",{"o":[[79.02,-15.01,80,39.93,-2.81,15.44],[39.51,-7.51,40,63.93,6,64.34],[0,0,0,85.93,8,147.97]]}]
  ],
  'cascade': [
    ["This is the inside of a storm. Bright cubes are places where the air loses the most energy.",{"o":[[0,0,0,90,26,176.9],[0,0,0,138,31,131.04]]},{"wide":1}],
    ["A strong place has strong and weak parts inside. And each of these has strong and weak parts.",{"o":[[-34.28,62.16,30.82,-15.36,59.54,104.83],[-45.7,82.88,41.09,10.64,53.54,17.03]]}],
    ["Most of the space is nearly quiet. A few small cells do most of the work.",{"f":[[-3.68,71.37,-55.27],[19.65,70.35,-35.63],[24.54,65.4,-24.13],[29.6,55.66,-9.41]]}],
    ["Wind is like this too: calm for a long time, and then a sudden hard gust.",{"o":[[50.52,14.36,-30.31,103.35,46.6,31.45],[67.35,19.15,-40.42,129.35,40.6,6.55]]}],
    ["In 1941 people thought that storms were even. Set p to 0.5 to see their idea, then come back to the real one.",{"o":[[19.41,82.32,35.53,55.97,57.61,15.72],[9.7,41.16,17.77,79.97,57.61,65.52],[0,0,0,101.97,30,150.69]]}]
  ],
  'earthquakes': [
    ["You are under the ground. Each ball is the start of an earthquake, and large balls were strong.",{"o":[[0,-35,-5,60,26,172.11],[0,-35,-5,12,31,127.49]]},{"wide":1,"grow":[0.1,1]}],
    ["Small balls crowd around a large one. These are its aftershocks.",{"o":[[45.77,-6.26,15.21,0,45.21,101.99],[61.03,3.33,21.95,26,39.21,16.57]]}],
    ["And each aftershock can have aftershocks of its own. So there are clusters inside clusters.",{"o":[[-90.89,-16.12,-2.74,51.72,3.1,43.35],[-87.25,-16.13,-4.37,27.72,3.1,34.42],[-83.3,-16.15,-3.89,3.72,3.1,25.5]]}],
    ["Blue came first, red came last. The colour lets you read the story of the fault.",{"o":[[16.71,-6.3,35.9,-20.44,41.17,101.99],[22.28,3.27,49.54,5.56,35.17,16.57]]}],
    ["Turn the aftershocks off and only a few lonely quakes stay. Go in and find the strongest one.",{"o":[[8.86,-56.22,29.83,27.93,-9.03,15.3],[4.43,-45.61,12.42,51.93,6,63.75],[0,-35,-5,73.93,8,146.61]]}]
  ],
  'cosmic-web': [
    ["Each point of light is a galaxy with billions of stars. And you are flying between them.",{"f":[[160,60,330],[110,40,230],[60,15,130],[20,0,40]],"at":[-40,-10,-120]}],
    ["They are not spread evenly. They sit in clusters, and the clusters sit in larger clusters.",{"f":[[60,30,120],[20,10,60],[-20,0,0],[-60,-10,-70]],"at":[-120,-30,-190]}],
    ["Between them are great empty regions. Light needs millions of years to cross one.",{"o":[[40,20,30,200,10,150],[40,20,30,245,18,70]]}],
    ["From very far away it becomes smooth. So the universe is fractal up to a size, and then it is not.",{"o":[[0,0,0,30,30,260],[0,0,0,70,42,560]]}],
    ["Somewhere in a map like this, one point of light is our home. Choose a cluster and fly to it.",{"f":[[-200,60,180],[-120,40,90],[-50,10,20],[10,0,-50]],"at":[90,-10,-170]}]
  ],
  'night-sky': [
    ["Why is the night dark? If there were stars in every direction without end, the sky should shine.",{"f":[[8,4,14],[2,2,4],[-6,0,-8],[-16,-4,-22]],"at":[-90,-30,-120]}],
    ["One old answer: put the stars in groups, the groups in larger groups, and so on.",{"o":[[-40,-20,-50,60,10,120],[-40,-20,-50,100,18,60]]}],
    ["Then near stars hide little, and between the groups there are always dark gaps.",{"f":[[30,20,30],[-20,-5,-20],[-70,-30,-70],[-120,-50,-120]],"at":[-200,-90,-190]}],
    ["It is a clever idea, and wrong. The night is dark because the universe has a beginning.",{"o":[[-128,-60,-130,30,20,240],[-128,-60,-130,75,28,420]]}],
    ["A universe that could have been. Float in it, and look for a piece of sky that is completely black.",{"o":[[-40,-20,-50,200,-8,150],[-40,-20,-50,235,6,60]]}]
  ],
  'gaudi': [
    ["Gaudí wanted a church that feels like a forest. So he made the columns grow like trees.",{"f":[[10,3,84],[7,3.4,60],[3,4.5,34],[-2,6,8]],"at":[0,20,-40]}],
    ["Look up. Each trunk splits, and each branch splits again, until hundreds of twigs hold the roof.",{"o":[[0,34,0,20,-56,26],[0,34,0,65,-60,24]]}],
    ["Where a trunk divides, the load divides too. So the branches can be thinner, and no stone is wasted.",{"o":[[35.24,21.64,-3.07,78.36,-3.94,62.55],[46.76,21.54,-4.03,104.36,-9.94,13.65]]}],
    ["Four levels are enough for a building. An endless version would be a fractal.",{"o":[[0,22,0,50,10,132],[0,22,0,100,18,112]]},{"wide":1}],
    ["Stand in the middle and look straight up. That view is the reason why he built it this way.",{"f":[[-60,4,-70],[-40,5,-46],[-18,7,-20],[4,9,4]],"at":[40,26,30]}]
  ],
  'lichtenberg': [
    ["Lightning was caught in a block of plastic. It took less than a millionth of a second.",{"o":[[0,0,0,210,5,164.49],[0,0,0,258,10,121.84]]},{"wide":1,"grow":[0.05,1]}],
    ["A spark grows at its tips, because the electric field is strongest there.",{"o":[[-20.42,-13.45,36.39,331.56,14.98,97.48],[-27.23,-17.93,48.53,357.56,8.98,15.84]]}],
    ["Thick branches carried the charge of all the thin ones behind them, as a river carries its streams.",{"f":[[-30.22,-27.49,58.6],[-26.66,-25.02,39.63],[-36.19,-6.51,9.97]]}],
    ["Each tip tried many ways. Where it won, it split, and split again.",{"o":[[-17.58,17.79,-24.44,271.81,3.73,29.24],[-23.44,23.72,-32.59,245.81,-2.27,6.09]]}],
    ["One number decides how greedy the tips are. At 0 you get a lump, at 5 a thin thread. Make your own spark.",{"o":[[-54.16,-20.88,23.97,281.99,-10.79,14.62],[-27.08,-10.44,11.99,305.99,6,60.92],[0,0,0,327.99,8,140.12]]}]
  ],
  'lightning': [
    ["Time has stopped. This bolt is about to reach the ground.",{"o":[[0,42.22,0,180,26,171.14],[0,42.22,0,132,31,126.77]]},{"wide":1,"grow":[0.05,1]}],
    ["It did not know the way. It grew in steps, and at each step it tried several directions.",{"o":[[-42.5,46.77,-4.89,333.79,42.2,101.42],[-56.67,48.29,-6.52,307.79,36.2,16.48]]}],
    ["Nearly all branches end in the air. Only one finds the ground, and through it flows almost all the current.",{"o":[[15.02,58.36,-29,203.14,20.91,43.1],[15.94,58,-27.86,179.14,20.91,34.23],[16.59,57.95,-27.52,155.14,20.91,25.35]]}],
    ["From inside the cloud you see what nobody can see in life: the tree spreads to all sides.",{"o":[[0,42.22,0,300,60,171.14],[0,42.22,0,348,68,126.77]]},{"wide":1}],
    ["You can climb this bolt from the ground to the cloud. No one has ever done that. Be the first.",{"o":[[-63.82,54.43,-34.72,253.81,8.69,15.21],[-31.91,48.33,-17.36,277.81,8.69,63.38],[0,42.22,0,299.81,8.69,145.78]]}]
  ],
  'coral': [
    ["Each colour is one colony, and each colony began as a single point. Watch the reef grow.",{"o":[[0,66.15,0,90,5,201.79],[0,66.15,0,42,10,149.47]]},{"wide":1,"grow":[0.06,1]}],
    ["New skeleton forms at the tips. They reach into the open water and catch the food first.",{"o":[[-19.58,82.59,-38.1,279.99,56.88,119.58],[-26.1,88.07,-50.8,253.99,50.88,19.43]]}],
    ["Between the branches little food arrives, so the space stays open. Fish hide here.",{"f":[[56.43,71.55,-52.23],[15.01,66.51,-51.99],[-15.99,46.7,-57.11]]}],
    ["Every arm splits like the arm that carries it. This gives the coral a huge surface in a small place.",{"o":[[51.49,65.31,-76.9,181.2,53.21,50.82],[52.07,65.58,-76.92,157.2,53.21,40.36],[52.66,65.81,-76.73,133.2,53.21,29.89]]}],
    ["You can swim through all of it. Lower the food, and the thin arms turn into heavy round heads.",{"o":[[7.64,63.35,-19.43,254.7,42.79,17.94],[3.82,64.75,-9.72,278.7,42.79,74.74],[0,66.15,0,300.7,30,171.89]]}]
  ],
  'roots': [
    ["The soil is gone, and you see the hidden half of a plant.",{"o":[[0,-62.5,0,270,5,148.59],[0,-62.5,0,318,10,110.07]]},{"wide":1,"grow":[0.4,1]}],
    ["Each root sends out thinner roots, and these send out thinner ones. The thinnest do the drinking.",{"o":[[0,-50,0,110,-6,88],[3,-44,3,140,-3,32]]}],
    ["Climb up beside the main root. Every branch here searched for water in the dark.",{"f":[[34,-110,40],[26,-84,30],[18,-56,22],[12,-30,14]],"at":[0,-12,0]}],
    ["After about four levels the branching stops. Nature repeats an idea only as often as it helps.",{"o":[[6.49,-33.85,17.13,8.29,45.51,26.42],[8.66,-24.3,22.85,34.29,39.51,5.5]]}],
    ["Some plants go deep, others go wide. Build both with one slider, then look up at the ground above you.",{"o":[[0,-26,0,30,-12,46],[0,-58,0,75,0,120]]}]
  ],
  'lung': [
    ["This is how you breathe. One tube splits into two, again and again, until it reaches everywhere.",{"o":[[0,0,0,90,5,171.88],[0,0,0,42,10,127.32]]},{"wide":1,"grow":[0.12,1]}],
    ["Each split makes the tubes narrower by about a fifth. This is nearly the best ratio that mathematics can find.",{"o":[[0,40,0,20,10,80],[0,10,0,55,4,52]]}],
    ["The ends are what counts. In a real lung their surface is many times larger than your skin, folded into your chest.",{"f":[[19.92,-16.15,4.35],[-9.88,-18.06,0.62],[-36.34,-16.63,-16.04]]}],
    ["After about 23 splits the pattern stops. So the lung is a tree with limits, not an endless fractal.",{"o":[[-44.51,24.78,38.48,348.06,61.24,30.56],[-59.35,33.04,51.3,322.06,55.24,6.37]]}],
    ["Take a breath. Then fly down the windpipe and choose: left or right, twelve times.",{"o":[[72.44,17.5,56.51,39.33,9.43,15.28],[36.22,8.75,28.26,63.33,9.43,63.66],[0,0,0,85.33,9.43,146.42]]}]
  ],
  'distributor': [
    ["One pipe becomes 4,096 pipes. And every drop travels exactly the same distance.",{"o":[[0,0,0,180,26,177.53],[0,0,0,132,31,131.5]]},{"wide":1,"grow":[0.15,1]}],
    ["Each split is perfectly equal. So all ends get the same share at the same moment.",{"f":[[36.76,-34.05,3.05],[18.96,-44.36,4.37],[-4.34,-44.78,6.97],[-34.37,-22.07,8.01]]}],
    ["Engineers build such parts for chemical plants. An even flow needs no stirring.",{"o":[[43.88,46.33,-0.55,87.12,29.53,105.2],[58.51,61.78,-0.73,61.12,23.53,17.09]]}],
    ["Your blood vessels follow nearly the same rule for their widths. Evolution found it first.",{"o":[[50.53,-4.27,-1.24,78.45,26.91,31.56],[67.37,-5.7,-1.65,104.45,20.91,6.58]]}],
    ["Pick one blue end and trace its way back to the wide pipe. It is always the same length.",{"o":[[67.4,62.12,-33.11,89.48,9.02,15.78],[33.7,31.06,-16.56,113.48,9.02,65.75],[0,0,0,135.48,9.02,151.22]]}]
  ],
  'trees': [
    ["Every tree in this wood follows one sentence that Leonardo da Vinci wrote 500 years ago.",{"f":[[34,4,112],[24,5,84],[12,7,58],[0,9,36]],"at":[-20,16,-10]}],
    ["Put all the branches at one height together, and you get the trunk again.",{"o":[[10.69,22.58,-77.96,196.07,24.92,95.23],[14.17,23.26,-103.93,170.07,18.92,20.78]]}],
    ["No tree was drawn by hand. They only share the rule, and each looks different.",{"o":[[-6.33,15.52,-10.53,163.7,56.71,58.87],[-6.24,15.5,-10.44,139.7,56.71,46.75],[-6.24,15.39,-10.3,115.7,56.71,34.63]]},{"wide":1}],
    ["The rule spreads the push of the wind, so no branch is much weaker than the others.",{"o":[[62.07,16.68,-56.01,128.07,24.98,95.23],[82.68,15.4,-74.66,154.07,18.98,20.78]]}],
    ["Break the rule with one slider: the twigs become clubs or threads. Then walk under the crowns.",{"f":[[-102.61,32.77,-11.96],[-72.78,34.17,-17.3],[-42.96,36.67,-22.65],[-13.14,39.72,-28],[16.69,42.77,-33.34],[46.51,42.77,-38.69],[76.34,30.56,-44.04]],"dip":-9.52}]
  ],
  'fern': [
    ["You are as small as an ant, and this fern is your jungle.",{"f":[[20,3,100],[16,4,78],[12,6,58],[7,8,40]],"at":[0,22,0]}],
    ["A leaf is made of small leaves with the same shape. And those are made of smaller ones.",{"o":[[-32.15,17.83,33.37,296.2,4.56,92.51],[-42.55,17.47,44.1,322.2,-1.44,20.18]]}],
    ["Glide along it. Big shape, small shape, smaller shape: the plant uses one plan three times.",{"o":[[-11.79,15.59,-2.99,58.2,57.58,57.19],[-11.88,15.78,-1.68,82.2,57.58,45.41],[-12.05,15.34,-0.32,106.2,57.58,33.64]]}],
    ["A computer can draw this fern with four short rules, and repeat them without end. The real plant stops.",{"o":[[0,15,0,30,48,150],[0,15,0,75,56,108]]},{"wide":1}],
    ["So it is a fractal for three steps, then a smooth blade. Walk below the leaves and see the light come through.",{"o":[[-18.79,23.63,-16.41,108.24,25.25,92.51],[-24.73,25.2,-22.27,134.24,19.25,20.18]]}]
  ],
  'mycelium': [
    ["The soil is gone. This is one living being: the threads under a mushroom.",{"o":[[0.39,16.05,0.22,300,60,285.78],[0.39,16.05,0.22,348,68,211.69]]},{"wide":1,"grow":[0.12,1]}],
    ["The mushrooms are only its fruit. The real body is this net, and it can be older than a tree.",{"f":[[61.88,10.58,-108.07],[38.86,15.99,-79.04],[15.84,23.76,-50.02],[-7.18,31.54,-20.99],[-30.2,31.54,8.03],[-53.22,31.54,37.06],[-76.24,10.58,66.08]],"dip":-11.64}],
    ["Each thread grows only at its tip. Tips spread apart, and so they search a large area with little material.",{"o":[[-20.68,5.87,40.54,330.23,54.53,169.35],[-27.71,2.47,53.98,356.23,48.53,27.52]]}],
    ["Where two ways are possible, it takes both. Branch by branch, the net covers the ground.",{"o":[[-62.67,7.32,17.24,255.73,61.82,169.35],[-83.69,4.41,22.92,281.73,55.82,27.52]]}],
    ["Give it more food, and the open net becomes a thick carpet. Walk under the mushrooms and see.",{"o":[[60.12,5.94,29.15,350.72,56,25.4],[30.26,11,14.68,374.72,56,105.84],[0.39,16.05,0.22,396.72,30,243.44]]}]
  ],
  'neurons': [
    ["Three nerve cells. You have about 86 billion of them, and you use them to read this.",{"o":[[1,-4,1,60,14,188.93],[1,-4,1,108,19,139.95]]},{"wide":1,"grow":[0.5,1]}],
    ["The bright dots are contacts. A real cell can have thousands, and each one brings a message.",{"o":[[24.47,21.3,13.83,52.62,62.54,111.96],[32.29,29.74,18.11,26.62,56.54,18.19]]}],
    ["The cells grow through each other without getting mixed up, like wires in one wall.",{"o":[[25.5,-19.9,59.09,53.3,14.53,76.97],[33.67,-25.2,78.45,27.3,8.53,16.79]]}],
    ["Each tree is a deal: use little wire, but let no signal travel too far.",{"o":[[-37.49,15.05,-34.09,228.32,27.89,111.96],[-50.33,21.4,-45.79,202.32,21.89,18.19]]}],
    ["The slider changes the deal. At 0 the cell saves wire, at 1 it saves time. Which would you build?",{"o":[[-43.35,-9.24,45.71,356.25,-8.22,16.79],[-21.17,-6.62,23.35,380.25,6,69.97],[1,-4,1,402.25,8,160.94]]}]
  ],
  'ink': [
    ["One drop of ink falls into water. It opens into a ring, and then it does something strange.",{"o":[[0,0,0,240,5,197.78],[0,0,0,288,10,146.5]]},{"wide":1,"grow":[0.3,1]}],
    ["The ring breaks into drops, and each drop opens into a smaller ring.",{"o":[[-27.04,-55.22,29.22,-20.78,38.09,117.2],[-36.06,-73.62,38.96,5.22,32.09,19.05]]}],
    ["And the smaller rings break into drops again. Fall down with them.",{"f":[[60,60,70],[44,20,50],[28,-20,34],[14,-55,20]],"at":[0,-80,0]}],
    ["After a few rounds the rings are so small that the ink just spreads out. A short cascade, not an endless one.",{"o":[[0,0,0,270,50,197.78],[0,0,0,318,58,146.5]]},{"wide":1}],
    ["You can see this in a glass of water at home. Here it waits for you, frozen, as high as a tower.",{"o":[[-6.96,34.09,-0.18,326.75,38.66,17.58],[-3.48,17.05,-0.09,350.75,38.66,73.25],[0,0,0,372.75,30,168.47]]}]
  ],
  'cauliflower': [
    ["A mountain? It is a cauliflower, and you are smaller than its smallest bud.",{"o":[[0,83.32,0,0,26,178.17],[0,83.32,0,-48,31,131.98]]},{"wide":1,"grow":[0.2,1]}],
    ["Every round part carries smaller round parts. And those carry smaller ones.",{"o":[[-17.07,115.76,36.7,346.02,24.72,105.58],[-22.76,126.57,48.93,320.02,18.72,17.16]]}],
    ["Break off one piece, and you hold a small cauliflower. This is what self-similar means.",{"o":[[18.03,142.64,48,17.34,50.37,44.87],[-9.07,137.37,40.8,-6.66,50.37,35.63],[-34.06,136.98,30.98,-30.66,50.37,26.4]]}],
    ["After a few levels the real plant stops. So the rule is true for some sizes, not for all.",{"o":[[-38.08,113.63,20.45,287.91,-3.2,31.67],[-50.78,123.73,27.27,313.91,-9.2,6.6]]}],
    ["The next time you cook one, look twice. But first, climb this one to the top.",{"o":[[-22.67,152.13,26.92,314.95,54.01,15.84],[-11.34,117.72,13.46,338.95,54.01,65.99],[0,83.32,0,360.95,30,151.77]]}]
  ],
  'romanesco': [
    ["Mathematics that you can eat. Every point on this Romanesco is a small Romanesco.",{"o":[[0,67.22,0,240,26,180.29],[0,67.22,0,288,31,133.55]]},{"wide":1,"grow":[0.12,1]}],
    ["Come closer. The small one has points too, and each of them is a complete Romanesco.",{"o":[[-45.29,76.53,4.2,302.31,38.04,106.84],[-60.39,79.64,5.61,276.31,32.04,17.36]]}],
    ["The points stand in spirals, and the spirals are made of spirals.",{"o":[[-41.19,79.42,28.68,324.11,53.3,45.41],[-45.14,81.51,25.74,300.11,53.3,36.06],[-43.84,78.41,20.72,276.11,53.3,26.71]]}],
    ["Count them from above: the numbers in the two directions are neighbours in the Fibonacci series.",{"o":[[0,67.22,0,270,50,180.29],[0,67.22,0,318,58,133.55]]},{"wide":1}],
    ["Change the angle by half a degree, and all this order falls apart. It is worth seeing. Try it.",{"o":[[-35.48,69.95,67.64,317.82,50.91,16.03],[-17.74,68.58,33.82,341.82,50.91,66.78],[0,67.22,0,363.82,30,153.58]]}]
  ],
  'lettuce': [
    ["Why does a lettuce leaf curl? Stand below one and look at its edge.",{"f":[[26,6,96],[20,8,74],[12,10,54],[2,12,42]],"at":[0,34,0]}],
    ["A large wave carries smaller waves, and those carry smaller ones.",{"o":[[42.75,25.91,23.3,106.19,17.64,54.95],[57.15,25.57,30.77,80.19,11.64,11.99]]}],
    ["No gene draws these waves. The edge only grows faster than the middle, and has to go somewhere.",{"o":[[-0.46,26.92,0.9,120,60,134.87],[-0.46,26.92,0.9,72,68,99.91]]},{"wide":1}],
    ["Tear a plastic bag and look at the edge. You will find the same waves, for the same reason.",{"o":[[9.86,39.73,20.05,43.25,32.84,23.98],[13.3,44,26.43,17.25,26.84,5]]}],
    ["Take the waves away, one size after another, with a slider. Then walk around under the leaves.",{"o":[[-11.65,36.33,-44.63,163.47,57.13,11.99],[-6.05,31.63,-21.86,187.47,57.13,49.95],[-0.46,26.92,0.9,209.47,30,114.89]]}]
  ],
  'sunflower': [
    ["Each seed only turns by the same angle, 137.5 degrees. Nobody planned the spirals.",{"o":[[0.98,25.69,0.13,300,26,216.49],[0.98,25.69,0.13,252,31,160.36]]},{"wide":1}],
    ["Yet here they are: 34 one way and 55 the other, marked blue and yellow.",{"o":[[0.98,25.69,0.13,240,60,216.49],[0.98,25.69,0.13,288,68,160.36]]},{"wide":1}],
    ["Come closer, and there are only seeds. You find no smaller sunflower inside.",{"o":[[33.7,50.42,-27.33,138.04,61.35,54.52],[37.61,50.59,-19.57,114.04,61.35,43.3],[40.1,52.1,-11.03,90.04,61.35,32.07]]}],
    ["So this is order without a fractal. It looks like one, and that is why it is here.",{"o":[[22.07,45.07,37.81,52.75,42,38.49],[29.1,51.52,50.37,26.75,36,8.02]]}],
    ["Change the angle by one degree, and the perfect disc breaks into arms. Stand in the middle when you do it.",{"o":[[0,48,0,30,48,26],[0,44,0,75,42,80],[0,30,0,110,24,185]]}]
  ],
  'coneshell': [
    ["A sea shell, as large as a house. And its pattern is a computer program.",{"o":[[0,61.93,0,330,5,153.91],[0,61.93,0,378,10,114.01]]},{"wide":1}],
    ["Each line looks only at the line before it. One small rule, and triangles of all sizes appear.",{"o":[[-16.95,43.15,61.48,354.39,2.67,91.21],[-22.6,36.89,81.97,328.39,-3.33,14.82]]}],
    ["Nobody can say what line 1,000 looks like without drawing the 999 before it.",{"o":[[0.16,95.63,65.7,344.56,32.99,38.76],[17.66,95.53,63.51,368.56,32.99,30.78],[35.17,96.89,58.86,392.56,32.99,22.8]]}],
    ["The snail does something similar: cells at the edge switch colour on and off as the shell grows.",{"o":[[25.31,57.66,-20.89,114.7,53.9,27.36],[33.75,56.23,-27.85,140.7,47.9,5.7]]}],
    ["Change one digit of the rule and you get another animal. Walk around the shell and choose.",{"o":[[-5.18,20.07,84.85,345.31,0.82,13.68],[-2.59,41,42.43,369.31,6,57],[0,61.93,0,391.31,8,131.11]]}]
  ],
  'ammonite': [
    ["This animal swam in the sea with the dinosaurs, and it died out with them.",{"o":[[0,60.57,0,0,5,136.15],[0,60.57,0,48,10,100.85]]},{"wide":1}],
    ["The dark lines are seams where inner walls meet the shell. Each wave has smaller waves on it.",{"o":[[7.07,46.92,2.36,34.94,14.57,80.68],[9.43,42.37,3.15,8.94,8.57,13.11]]}],
    ["Over millions of years the waves got finer and finer. The oldest relatives had almost none.",{"o":[[19.25,65.46,2.79,368.77,-7.68,34.29],[20.54,65.47,3.02,344.77,-7.68,27.23],[21.47,65.4,3.94,320.77,-7.68,20.17]]}],
    ["Why? Perhaps for strength, perhaps for something else. Nobody knows for sure.",{"o":[[34.15,68.67,9.48,310.07,37.99,24.2],[45.53,71.37,12.64,336.07,31.99,5.04]]}],
    ["Build your own species: choose how often the seams fold. Then look into the mouth of the shell.",{"o":[[-20.22,41.26,8.41,5.97,32.61,12.1],[-10.11,50.91,4.21,29.97,32.61,50.42],[0,60.57,0,51.97,30,115.98]]}]
  ],
  'nautilus': [
    ["People say that this shell is a golden spiral. It is not.",{"o":[[0,0,0,30,5,197.78],[0,0,0,-18,10,146.5]]},{"wide":1}],
    ["The animal grows, moves forward and closes a wall behind it. Each room is a larger copy of the last.",{"o":[[21.94,26.7,14.9,316.98,16.01,117.2],[29.26,35.59,19.87,342.98,10.01,19.05]]}],
    ["Turn and zoom, and the picture repeats itself. That part of the story is true.",{"o":[[0,0,0,0,10,120],[-5,12,0,-18,14,34]]}],
    ["A thin tube runs through all the walls. With it the animal empties its rooms, and floats.",{"o":[[5.97,28.95,17.97,330.02,5.16,49.81],[8.71,28.91,15.97,354.02,5.16,39.55],[12.32,29.02,21.03,378.02,5.16,29.3]]}],
    ["Set the growth to 6.85 and see the golden spiral beside the real one. Then you can end the next argument.",{"o":[[-4.79,1.7,18.27,348.6,59.92,17.58],[-2.4,0.85,9.14,372.6,59.92,73.25],[0,0,0,394.6,30,168.47]]}]
  ],
  'brain': [
    ["The part that thinks is a thin sheet, only a few millimetres thick. It is larger than your skull allows.",{"o":[[0,-2,0,60,26,144.18],[0,-2,0,108,31,106.8]]},{"wide":1}],
    ["So it folds. About two thirds of it is hidden in valleys like this one.",{"o":[[19.39,30.76,-28.3,138.3,34.18,85.44],[25.85,41.68,-37.73,164.3,28.18,13.88]]}],
    ["Fly along the valleys. A mouse brain is smooth. A large brain must fold.",{"o":[[3.46,39.44,-34.91,198.78,57.77,36.31],[-4.18,48.38,-36.88,222.78,57.77,28.84],[-7.7,49.2,-32.6,246.78,57.77,21.36]]}],
    ["Crumpled paper balls follow a very similar law: size and thickness decide how much it folds.",{"o":[[32.17,26,20.32,100.74,60.42,25.63],[42.9,35.33,27.09,126.74,54.42,5.34]]}],
    ["Take the folds away and read how much surface is lost. Then walk along a thought.",{"o":[[-27.17,49.4,5.69,233.58,40.47,12.82],[-13.59,23.7,2.85,257.58,40.47,53.4],[0,-2,0,279.58,30,122.82]]}]
  ],
  'bone': [
    ["Your bones are not solid. Inside, they look like this.",{"o":[[0,0,0,330,5,168.92],[0,0,0,378,10,125.13]]},{"wide":1}],
    ["Beams and holes, light and strong. In life, soft marrow fills the space around you.",{"f":[[33.56,-8.47,44.83],[32.13,-6.07,22.59],[32.08,-9.76,9.94],[39.36,4.82,-23.39],[29.46,24.51,-48.57]]}],
    ["The beams follow the forces. Where weight goes through, they are thick.",{"o":[[58.93,22.56,58.5,16.13,-1.6,100.1],[78.57,30.08,78,42.13,-7.6,16.27]]}],
    ["Astronauts lose these beams, and so do old people. The net then loses its strength much faster than its weight.",{"o":[[0.94,-8.66,78.61,339.93,36.25,42.54],[5.54,-8.53,78.65,363.93,36.25,33.78],[10.65,-7.51,78.69,387.93,36.25,25.03]]}],
    ["Remove bone with the slider and see which beams go first. Then find a way through to the other side.",{"o":[[-72.93,-15.54,72.2,322.12,14.26,15.01],[-36.47,-7.77,36.1,346.12,14.26,62.56],[0,0,0,368.12,14.26,143.89]]}]
  ],
  'tumour': [
    ["Doctors look at the edge of a lump. Is it smooth or ragged? Here you can see the difference.",{"o":[[0,0,0,0,26,151.2],[0,0,0,-48,31,112]]},{"wide":1}],
    ["Bumps carry bumps. With a shorter ruler you find a longer edge.",{"o":[[-7.71,34.93,18.29,337.8,48.75,89.6],[-10.28,46.58,24.39,311.8,42.75,14.56]]}],
    ["The fractal dimension says how fast the length grows. It turns a look into a number.",{"o":[[8.48,43.17,29.78,333.67,17.71,38.08],[-11.45,45.83,23.64,309.67,17.71,30.24],[-25.26,47.22,7.92,285.67,17.71,22.4]]}],
    ["This lump comes from a formula, not from a patient. It shows the idea, and it is not a test.",{"o":[[-65.08,30.34,-8.6,324.3,33.36,26.88],[-86.77,40.45,-11.47,298.3,27.36,5.6]]}],
    ["Make it smooth, then ragged, and watch the number change. Seeing it explains more than any text.",{"o":[[57.69,2.51,38.43,34.85,2.29,13.44],[28.84,1.25,19.21,58.85,6,56],[0,0,0,80.85,8,128.8]]}]
  ],
  'gut': [
    ["A landscape from inside you. This is the wall of the small intestine.",{"f":[[130,48.39,-4.25],[97.51,48.39,-9.2],[65.01,48.39,-14.15],[32.51,48.39,-19.1],[0.01,48.39,-24.05],[-32.49,47.4,-29],[-64.99,46.4,-33.95]],"dip":-10.33}],
    ["Each finger takes food into the blood. It is about one millimetre high in life.",{"o":[[55.85,28.1,45.72,112.49,65.57,150.28],[74.46,31.8,60.96,86.49,59.57,24.42]]}],
    ["Between the long hills and the fingers there is nothing of middle size. A fractal would have every size.",{"f":[[-69.58,28.65,21.42],[-52.46,30.18,-39.31],[-56.4,28.74,-58.7]]}],
    ["Three steps are enough to make the surface many times larger. Nature did not need more.",{"o":[[0,17,0,90,50,253.59],[0,17,0,42,58,187.85]]},{"wide":1}],
    ["Go down between the fingers. You have more than a million of these, and you have never seen them.",{"o":[[-36.33,31.9,83.64,333.05,54.32,22.54],[-18.17,24.45,41.82,357.05,54.32,93.92],[0,17,0,379.05,30,216.02]]}]
  ],
  'vessels': [
    ["You are inside an artery. Time has stopped, and the red blood cells hang in the stream.",{"f":[[0,0,98],[0.5,0,88],[0.3,0.4,77],[0,0,66]],"at":[0,0,20]}],
    ["The vessel splits. Each branch is narrower, but together they are wider than the parent.",{"f":[[0,0,76],[0,0,62],[-4.18,0,44.14],[-13.94,0,30.47]]}],
    ["Every split follows one law from 1926: the cubes of the widths must add up.",{"f":[[-29.74,2.14,8.34],[-34.38,7.48,1.84],[-39.01,12.82,-4.65],[-43.65,18.16,-11.14]]}],
    ["Then the heart uses the least work, and the blood rubs equally on every wall.",{"f":[[-46.36,22.81,-17.74],[-46.18,26.43,-24.51],[-46,30.05,-31.29],[-45.82,33.67,-38.06]]}],
    ["In your body this goes on until a vessel is as narrow as one cell. Left or right? Now you steer.",{"f":[[0,1,100],[-1,0.5,88],[1,0,76],[2,0,64]],"at":[-3,0,20]}]
  ],
  'crumpled': [
    ["Take a sheet of paper and press it into a ball. You made something that science does not fully understand.",{"o":[[0,0,0,30,5,207],[0,0,0,-18,10,153.33]]},{"wide":1}],
    ["The paper cannot stretch, so it breaks into ridges and flat parts. The ridges carry the force.",{"o":[[-40.48,54.66,11.38,351.78,6.66,122.67],[-53.97,72.88,15.18,325.78,0.66,19.93]]}],
    ["Large folds were broken into small folds, and these into smaller ones.",{"o":[[-42.98,-57.82,0.42,24.1,20.15,52.13],[-46.2,-54.79,10.91,0.1,20.15,41.4],[-52.41,-53.78,12.94,-23.9,20.15,30.67]]}],
    ["Even a hard ball is mostly air. Its dimension is between a sheet, 2, and a solid, 3.",{"o":[[4.35,-53.55,3.27,51.36,-5.23,122.67],[5.8,-71.4,4.36,25.36,-11.23,19.93]]}],
    ["Crumple it again with one button. It never comes out the same. Then find the lines of the writing paper.",{"o":[[-36.63,-79.06,18.08,335.93,-1.29,18.4],[-18.31,-39.53,9.04,359.93,6,76.67],[0,0,0,381.93,8,176.33]]}]
  ],
  'shatter': [
    ["One second ago this was a plate.",{"o":[[0,-12,0,30,32,255],[0,-14,0,80,24,200]]},{"wide":1}],
    ["Each crack cut a piece in two. Then the pieces broke, and the pieces of the pieces.",{"o":[[27.33,26.22,14.31,94.86,52.94,182.78],[35.67,26.18,16.47,68.86,46.94,29.7]]}],
    ["So there are a few large parts and thousands of small ones. No size is the normal size.",{"f":[[-3.96,18.48,150.34],[2.7,37.8,110.91],[9.37,43.74,71.49],[16.03,51.53,32.07],[22.69,59.32,-7.36],[29.35,59.32,-46.78],[36.02,41.01,-86.2]],"dip":-12.57}],
    ["Look at the crumbs alone, and you cannot tell how large they are. This is the mark of a fractal law.",{"o":[[-1.52,28.67,66.65,80.29,49.98,54.83],[-2.8,29.44,86.25,54.29,43.98,11.42]]}],
    ["Time stands still, so you can fly between the pieces. Or turn it back, and the plate is whole again.",{"o":[[61.93,4.29,-96.18,158.65,49.27,27.42],[32.13,15.32,-44.18,182.65,49.27,114.23],[2.32,26.35,7.83,204.65,30,262.74]]}]
  ],
  'foam': [
    ["Soap foam. You see only the edges where three films meet. The films are invisible.",{"o":[[0,0,0,0,26,168.87],[0,0,0,48,31,125.09]]},{"wide":1}],
    ["Four edges meet at each corner, always at the same angle. Soap finds this shape by itself.",{"f":[[31.36,-9.43,51.87],[11.93,0.41,37.34],[-12.7,4.46,28.74],[-29.68,8.18,10.27]]}],
    ["Every film tries to be as small as possible. Together they solve a problem that is hard for mathematicians.",{"o":[[13.19,60.41,-15.31,103.67,51.51,100.07],[17.58,80.55,-20.42,129.67,45.51,16.26]]}],
    ["All bubbles have nearly the same size. So this is not a fractal, although it looks endless.",{"f":[[-16.92,40.16,58.08],[-11.65,47.96,29.92],[-7.1,52.3,11.1],[4.32,55.7,-24.81]]}],
    ["Let the foam get older: small bubbles vanish and large ones grow. Find a bubble and sit in it.",{"o":[[51.13,58.36,6.97,52.84,53.59,15.01],[25.56,29.18,3.49,76.84,53.59,62.54],[0,0,0,98.84,30,143.85]]}]
  ],
  'snowflake': [
    ["One snow crystal, grown one step at a time from water in the air.",{"o":[[0,0,0,300,26,184.13],[0,0,0,348,31,136.39]]},{"wide":1}],
    ["Its six arms never talk to each other. They are alike because they fall through the same cold air.",{"o":[[5.18,0.4,-2.7,127.64,45.69,109.11],[6.9,0.53,-3.59,153.64,39.69,17.73]]}],
    ["Fly along an arm. Side arms reach out, and they hardly have side arms of their own.",{"f":[[-57.46,11.54,-84.81],[-46.58,14.72,-63.57],[-35.7,15.21,-42.32],[-24.82,15.7,-21.08],[-13.94,15.7,0.17],[-3.06,15.7,21.41],[7.83,11.54,42.66]],"dip":-7.5}],
    ["So it is branched, but it is not a true fractal. Nature stopped after two steps.",{"o":[[0,0,0,270,50,184.13],[0,0,0,222,58,136.39]]},{"wide":1}],
    ["Change the cold and the damp, and get another crystal. This one is as wide as a football field. Walk it.",{"o":[[-22.02,0.94,-28.96,242.01,37.95,16.37],[-11.01,0.47,-14.48,266.01,37.95,68.2],[0,0,0,288.01,30,156.85]]}]
  ],
  'percolation': [
    ["Throw blocks into a grid at random. At one exact chance, 31.2%, a way opens from side to side.",{"o":[[0,0,0,90,26,187.65],[0,0,0,138,31,139]]},{"wide":1}],
    ["All the orange blocks are one piece. The blue ones are near it, but alone.",{"o":[[40.22,61.39,-15.25,129.09,64.01,111.2],[53.63,81.85,-20.34,103.09,58.01,18.07]]}],
    ["It is full of holes of every size. That is the sign of the critical point.",{"f":[[-42.09,-17.35,-53.34],[-17,-32.61,-43.07],[7.84,-37.79,-8.22],[14.38,-36.2,26.18]]}],
    ["Coffee through powder, oil through rock, a fire through a forest: all ask if there is a way through.",{"f":[[-2.35,-53.79,-75.36],[-18.77,-34.85,-45.69],[-41.8,-33.19,-30.63]]}],
    ["Change the chance by a few percent and the way is gone. Can you find it here, from one side to the other?",{"o":[[87.67,-47.67,59.7,49.53,7.01,16.68],[43.84,-23.83,29.85,73.53,7.01,69.5],[0,0,0,95.53,8,159.85]]}]
  ],
  'ising': [
    ["Heat a magnet. At one temperature it cannot decide what to be. This is that temperature.",{"o":[[0,0,0,330,14,174.08],[0,0,0,378,19,128.95]]},{"wide":1}],
    ["Solid means up, empty means down. Large regions have small holes, and large holes have small regions.",{"f":[[33.07,5.43,6.57],[18.68,13.71,-27.92],[9.19,15.5,-56.29]]}],
    ["There is no typical size here, from the largest lump down to a single atom.",{"o":[[19.17,57.68,42.23,-24.48,50.89,103.16],[25.56,76.91,56.3,1.52,44.89,16.76]]}],
    ["So far parts feel each other, although each atom only knows its neighbours.",{"o":[[-7.39,66.66,74.58,341.3,23.72,43.84],[0.41,66.43,73.52,365.3,23.72,34.82],[12.71,70.32,80.59,389.3,23.72,25.79]]}],
    ["One step hotter and it falls into noise. One step colder and it fills up. Explore it while it hesitates.",{"o":[[39.4,80.99,78.67,358.46,56.45,15.47],[19.7,40.5,39.34,382.46,56.45,64.47],[0,0,0,404.46,30,148.29]]}]
  ],
  'identity': [
    ["A city that nobody planned. Grains of sand fell over each other until all was still.",{"o":[[0,5.26,0,180,60,186.61],[0,5.26,0,228,68,138.23]]},{"wide":1}],
    ["Each tower is one to three grains high. One rule made all of this: four grains are too many.",{"f":[[-89.87,24.36,-3.44],[-67.16,24.36,4.87],[-44.44,24.36,13.19],[-21.73,24.35,21.5],[0.99,23.09,29.82],[23.7,22.03,38.13],[46.42,20.98,46.45]],"dip":-7.6}],
    ["Triangles stand beside triangles, with lines as sharp as streets.",{"o":[[-51.9,9.31,-33.74,200.02,24.84,76.02],[-69.2,10.66,-44.99,226.02,18.84,16.59]]}],
    ["Add this pattern to itself, let it fall, and you get exactly the same pattern back.",{"o":[[0,5.26,0,270,60,186.61],[0,5.26,0,222,68,138.23]]},{"wide":1}],
    ["A larger grid shows finer triangles. Nobody can yet explain all of them. Walk through the streets and see.",{"o":[[-51.97,9.29,33.27,215.16,25.01,76.02],[-69.3,10.63,44.37,241.16,19.01,16.59]]}]
  ],
  'kigami': [
    ["The top of this pyramid is hot. How does heat travel through a fractal?",{"o":[[0,35.7,24.52,60,5,158.31],[0,35.7,24.52,108,10,117.27]]},{"wide":1}],
    ["Slowly. It can pass only through single points between the small pyramids.",{"o":[[16.48,3.46,37.92,44.47,24.39,93.81],[21.98,-7.28,42.39,18.47,18.39,15.24]]}],
    ["The sparks started at the top. At each crossing they choose a way at random.",{"f":[[-15.33,-7.79,2.1],[16.15,-13.02,-3.74],[30.68,-16.85,-24.14]]}],
    ["Each pyramid is made of four smaller ones, with nothing in the middle. And each of those, too.",{"o":[[3.42,37.47,36.78,27.73,23.14,28.14],[4.56,38.06,40.87,53.73,17.14,5.86]]}],
    ["Mathematicians can solve this exactly, although there is no smooth place on it. Follow a spark and see where it goes.",{"o":[[44.71,-5.31,0.53,57.76,18.93,14.07],[22.36,15.19,12.53,81.76,18.93,58.63],[0,35.7,24.52,103.76,18.93,134.86]]}]
  ],
  'fracton': [
    ["Four glowing corners. Everything between them is hidden, and this may be good for a quantum memory.",{"o":[[0,0,0,30,26,187.65],[0,0,0,78,31,139]]},{"wide":1}],
    ["Each block is a flipped cell. In the middle they cancel out, and nobody notices.",{"o":[[-28.17,46.91,43.2,29.74,45.11,111.2],[-37.57,62.55,57.61,3.74,39.11,18.07]]}],
    ["To move one corner, you must build the next larger pattern. So an error travels very slowly.",{"f":[[-45.87,28.53,-61.25],[-24.22,21.89,-23.61],[4.17,10.58,-3.52]]}],
    ["The pattern is a pyramid made of four pyramids, made of four pyramids.",{"o":[[0,0,0,120,26,187.65],[0,0,0,72,31,139]]},{"wide":1}],
    ["Build it step by step with the slider, and watch the corners run away from each other.",{"o":[[47.39,-4.25,38.96,21.57,4.88,16.68],[23.7,-2.13,19.48,45.57,6,69.5],[0,0,0,67.57,8,159.85]]}]
  ],
  'soil': [
    ["A block of earth under your shoe. Brown is solid, blue is water, and the holes hold air.",{"o":[[0,0,0,0,26,177.53],[0,0,0,48,31,131.5]]},{"wide":1}],
    ["Large holes dry first. Small ones hold the water, and plants must pull hard to get it.",{"o":[[22,63.75,-52.03,204.57,45.89,105.2],[29.34,85,-69.38,178.57,39.89,17.1]]}],
    ["Worms and roots use the large holes. There are holes in the walls of the holes, too.",{"o":[[-21.2,50.35,40.39,79.89,25.07,72.33],[-28.26,67.13,53.85,53.89,19.07,15.78]]}],
    ["A few handfuls of good soil can have the inner surface of a football field.",{"o":[[0,0,0,90,26,177.53],[0,0,0,42,31,131.5]]},{"wide":1}],
    ["Raise the suction, and the water leaves one size of hole after the other. Find the last blue corner.",{"o":[[28.71,28.37,38.71,3.25,55.09,15.78],[14.35,14.18,19.36,27.25,55.09,65.75],[0,0,0,49.25,30,151.23]]}]
  ],
  'temple': [
    ["A tower made of towers. Builders in India had this idea a thousand years ago.",{"f":[[70,5,130],[58,8,104],[46,14,82],[34,22,66]],"at":[0,48,0]}],
    ["Small copies grow out of its sides, with the same curve and the same crown.",{"o":[[0,70,30,35,-10,95],[0,74,34,10,4,46]]}],
    ["Each copy stands on the shoulder of a larger one, so the eye climbs up and up.",{"o":[[0,52.58,3.07,150,14,111.88],[0,52.58,3.07,102,19,82.88]]},{"wide":1}],
    ["It may stand for a world that holds worlds. A mathematician calls it self-similar.",{"o":[[0,52.58,3.07,300,50,111.88],[0,52.58,3.07,252,58,82.88]]},{"wide":1}],
    ["The builders stopped after three or four levels. You can add one. Then go and stand at the foot of it.",{"o":[[36.61,46.49,-6.91,110.81,18.76,9.95],[18.3,49.54,-1.92,134.81,18.76,41.44],[0,52.58,3.07,156.81,18.76,95.31]]}]
  ],
  'diffusers': [
    ["Why does a concert hall sound so rich? Part of the answer can be a wall like this.",{"f":[[0,3,30],[-4,4,14],[-8,5,-2],[-12,6,-16]],"at":[-18,10,-54]}],
    ["Each slot has its own depth. The depths look random, but they come from square numbers.",{"o":[[12.92,24.4,-21.05,124.75,27.25,26.97],[13.76,23.6,-8.96,100.75,27.25,21.41],[13.75,23.89,2.86,76.75,27.25,15.86]]}],
    ["Sound comes back from each slot at another moment. So there is no hard echo, only richness.",{"o":[[-17,10.6,-25.49,289.41,5.84,43.62],[-22.67,10.47,-33.98,315.41,-0.16,9.52]]}],
    ["Inside the slots are small copies of the wall. They catch the high tones that the large ones miss.",{"o":[[23.77,15.43,-24.35,17.12,6.5,19.04],[31.69,16.91,-32.47,43.12,0.5,3.97]]}],
    ["Number theory that you can hear. Go in and stand between the two walls.",{"o":[[0,8,0,200,34,150],[0,8,0,245,26,120]]},{"wide":1}]
  ],
  'basalt': [
    ["These columns were liquid rock. It cooled slowly, and the cracks made this order.",{"f":[[-60.1,19.07,44.75],[-45.86,23.93,31.55],[-31.62,28.79,18.35],[-17.37,33.41,5.15],[-3.13,38.03,-8.05],[11.11,41.37,-21.26],[25.36,41.37,-34.46]],"dip":-6.1}],
    ["Most of them have six sides. Three cracks meet at each corner, and that leaves almost no choice.",{"o":[[-9.49,11.76,26.5,326.91,25.75,88.78],[-12.63,9.03,35.35,300.91,19.75,14.43]]}],
    ["People said that giants built it. The truth is stranger: nobody did.",{"o":[[-0.1,19.93,-0.04,270,26,149.82],[-0.1,19.93,-0.04,318,31,110.98]]},{"wide":1}],
    ["All columns are about equally wide. A fractal would have every width, so this is not one.",{"f":[[-76.13,16.92,-1.48],[-58.22,17.1,6.03],[-40.31,17.38,13.54],[-22.4,17.65,21.04],[-4.49,17.65,28.55],[13.42,16.35,36.06],[31.33,15.05,43.57]],"dip":-6.1}],
    ["Walk down the steps to the sea. Then take the disorder away and see a perfect honeycomb.",{"o":[[-51.72,7.75,35.22,278,32.82,13.32],[-25.91,13.84,17.59,302,32.82,55.49],[-0.1,19.93,-0.04,324,30,127.62]]}]
  ],
  'cave': [
    ["It is dark, and you have one lamp. Water needed thousands of years to make this cave.",{"f":[[17.66,-31.41,18.34],[15.17,-29,12.03],[12.68,-26.59,5.73],[7.42,-25.47,-0.51],[2.15,-24.36,-6.75],[7.55,-22.16,-11.37],[12.94,-19.96,-15.99]]}],
    ["Every drop leaves a little stone behind. Cones grow down from the roof and up from the floor.",{"f":[[12.68,-26.59,5.73],[7.42,-25.47,-0.51],[2.15,-24.36,-6.75],[7.55,-22.16,-11.37],[12.94,-19.96,-15.99],[14.59,-16.05,-16.74],[16.24,-12.15,-17.48]]}],
    ["Small rooms are much more common than large ones. Each size leads to the next.",{"f":[[-3.61,18.56,-1.14],[-6.71,20.1,-8.35],[-9.81,21.64,-15.56],[-10.61,22,-23.98],[-11.4,22.36,-32.41],[-15.94,23.26,-39.33],[-20.49,24.16,-46.26]]}],
    ["A map shows only where people fit. The smallest passages are missing, so the cave is longer than its map.",{"f":[[14.44,-4.18,-1.19],[17.4,-7.93,-1.1],[20.36,-11.68,-1.02],[18.3,-11.91,-9.25],[16.24,-12.15,-17.48],[14.59,-16.05,-16.74],[12.94,-19.96,-15.99]]}],
    ["Behind each opening there is another room. Take the lamp. Nobody has drawn a map of this one.",{"f":[[-16.46,32.9,40.41],[-18.86,30.06,34.94],[-21.27,27.21,29.48],[-17.98,23.53,29.41],[-14.69,19.84,29.35],[-11.14,18.45,22.21],[-7.59,17.05,15.08]]}]
  ],
  'bread': [
    ["One slice of bread, as high as a large building. Look at the holes.",{"o":[[0,0,0,330,5,145.88],[0,0,0,378,10,108.06]]},{"wide":1}],
    ["Each one was a bubble of gas, blown up by yeast. Small holes open in the walls of large ones.",{"o":[[-11.47,9.55,25.45,338.49,0.58,86.45],[-15.3,12.73,33.93,312.49,-5.42,14.05]]}],
    ["Small holes open into large ones, and those open into others. The thin walls became hard in the oven.",{"o":[[5.92,20.68,28.17,330.04,47.33,36.74],[16.95,22.53,31.67,354.04,47.33,29.18],[29.11,24.51,32.06,378.04,47.33,21.61]]}],
    ["Holes in holes in holes. But is it a fractal? In real bread the sizes stop too soon to prove it.",{"o":[[-21.87,19.57,25.58,357.56,18.91,25.93],[-29.16,26.09,34.1,331.56,12.91,5.4]]}],
    ["You will never look at your breakfast in the same way. Fly in, and find a tunnel to the other side.",{"o":[[55.43,16.62,34.17,354.98,46,12.97],[27.72,8.31,17.09,378.98,46,54.03],[0,0,0,400.98,30,124.27]]}]
  ],
  'canopy': [
    ["Here old trees fell, and after many dark years the sun reaches the ground.",{"f":[[4,2.4,30],[3,3.4,18],[2,5,8],[1,8,0]],"at":[-10,20,-34]}],
    ["Rise through the gap. Below a closed roof, young trees wait in the dark for a chance like this.",{"f":[[3,16,4],[3,28,6],[4,42,12],[8,60,26]],"at":[0,18,-30]}],
    ["One falling tree makes a small gap. Sometimes it pulls others down, and the gap is large.",{"f":[[84.27,43.31,55.25],[59.72,43.31,34.28],[35.17,42.69,13.3],[10.63,42.28,-7.68],[-13.92,41.97,-28.65],[-38.47,41.67,-49.63],[-63.02,39.22,-70.61]],"dip":-10.15}],
    ["So there are many small gaps, few large ones, and no normal size.",{"o":[[-8.92,17.17,-3.31,180,60,249.09],[-8.92,17.17,-3.31,132,68,184.51]]},{"wide":1}],
    ["Dive back under the leaves. Somewhere in this forest is a gap with your light in it.",{"o":[[-36.49,25.81,84.96,373.51,22.88,101.48],[-45.68,28.69,114.38,347.51,16.88,22.14]]}]
  ],
  'cloud': [
    ["How large is this cloud? You cannot tell, and that is the point.",{"o":[[0,15,0,35,6,235],[0,18,0,75,12,185]]},{"wide":1}],
    ["Large bumps carry small bumps, so it looks the same from near and from far.",{"o":[[40,30,20,20,16,120],[0,35,0,55,20,105]]}],
    ["It has no hard surface. So let us fly through it.",{"f":[[170,64,150],[145,66,95],[125,66,40],[112,70,-15]],"at":[-10,36,-20]}],
    ["Measure the edge against the area, and one law holds from 1 to 1,000 kilometres.",{"o":[[0,10,0,215,35,215],[0,10,0,255,28,175]]},{"wide":1}],
    ["People have dreamed of this for ever. Here you can go into a cloud and stay as long as you like.",{"o":[[0,10,0,140,-24,235],[0,15,0,105,-13,205]]},{"wide":1}]
  ],
  'nebula': [
    ["This cloud is so large that light needs years to cross it.",{"o":[[0,0,0,20,8,270],[0,0,0,60,14,200]]},{"wide":1}],
    ["Fly in. Young stars light the gas around them. They were born here.",{"f":[[130,40,160],[105,32,130],[84,24,104],[66,18,84]],"at":[-10,0,-20]}],
    ["In the dense parts gravity wins. Gas falls together, and a new star begins to shine.",{"f":[[-190,-20,90],[-165,-22,60],[-140,-22,30],[-118,-20,4]],"at":[10,0,-40]}],
    ["Clouds in clouds in clouds. It repeats over many sizes, but the numbers do not fully agree.",{"o":[[0,0,0,200,30,250],[0,0,0,240,20,185]]},{"wide":1}],
    ["Our own sun came from a place like this. Go in and see where you come from.",{"f":[[-90,110,190],[-70,86,150],[-50,64,118],[-34,46,94]],"at":[10,-5,-20]}]
  ],
  'sandpile': [
    ["Sand falls, one grain at a time. Nearly always, nothing happens.",{"o":[[0,5,0,30,38,210],[0,5,0,70,30,170]]},{"wide":1}],
    ["Then one grain is too many. It falls, the next place falls, and an avalanche runs.",{"f":[[42.52,20.75,-81.82],[30.47,20.75,-61.57],[18.41,20.75,-41.32],[6.36,20.75,-21.07],[-5.7,20.75,-0.82],[-17.76,20.75,19.44],[-29.81,20.75,39.69]],"dip":-7.41}],
    ["One grain can move one neighbour or thousands. Nobody can say before which it will be.",{"o":[[0,4,0,160,20,120],[0,4,0,200,16,90]]}],
    ["The sizes follow a power law: many small avalanches, few giants, and no typical one. Earthquakes do the same.",{"o":[[0,0,0,20,72,220],[0,0,0,60,62,180]]},{"wide":1}],
    ["It keeps falling while you watch. Drop the grains in the centre, and wait for the big one.",{"o":[[0,3,0,250,26,170],[0,3,0,290,18,105]]}]
  ],
  'murmuration': [
    ["Evening. Six hundred birds fly as one.",{"f":[[-26,30,120],[-12,36,98],[2,42,78],[12,48,60]],"at":[0,57,0]}],
    ["Fly with them. No bird is the leader. Each one only watches a few neighbours.",{"f":[[20,52,60],[10,56,36],[0,58,12],[-10,60,-14]],"at":[-26,62,-80]}],
    ["When one bird turns, its neighbours turn too, and the turn runs through the whole flock.",{"o":[[0,58,0,0,-60,58],[0,58,0,70,-50,66]]}],
    ["How far does one bird feel another? In real flocks the distance grows with the flock itself.",{"o":[[0,57,0,120,4,98],[0,57,0,165,12,80]]},{"wide":1}],
    ["Take your place among them. Then let each bird watch only one other, and see the flock fall apart.",{"f":[[-70,44,60],[-44,50,36],[-18,56,14],[4,58,-6]],"at":[40,60,-50]}]
  ],
  'baubles': [
    ["Four shiny Christmas balls, and four coloured lights. That is all there is.",{"o":[[0,0,0,12,-10,78],[0,0,0,-6,-12,56]]}],
    ["Look into the gap between them. A ball sees a ball that sees a ball.",{"f":[[0,-12,52],[0,-9,42],[0,-7,33],[0,-5,26]],"at":[0,-1,0]}],
    ["Light jumps from one to the next, and the colour tells by which door it left.",{"f":[[0,-30,10],[1,-26,6],[0,-24,2],[-1,-21,1]],"at":[0,10,0]}],
    ["Move your eye by a hair, and the light takes another way. This is chaos, and you can see it.",{"f":[[2,-20,6],[1,-18,4],[0,-16,2],[0,-15,1]],"at":[0,10,0]}],
    ["You can build it at home with four balls and a lamp. But here you can float inside it.",{"o":[[0,0,0,45,30,120],[0,0,0,5,-8,58]]}]
  ],
  'mirror-room': [
    ["Two mirrors face each other. Where does this corridor end?",{"f":[[1.4,1.7,2.6],[0.9,1.7,1.9],[0.4,1.7,1.1],[0,1.7,0.4]],"at":[0,1.6,-6]}],
    ["Nowhere. Each mirror shows the other mirror, which shows the other mirror.",{"f":[[-1.2,1.3,2.4],[-0.8,1.4,1.6],[-0.3,1.5,0.8],[0.2,1.6,0]],"at":[0.3,1.3,-6]}],
    ["Each copy is smaller: a half, a third, a quarter. A fractal would shrink by the same factor each time.",{"f":[[0,3.4,-2.6],[0.3,3,-1.8],[0.5,2.6,-0.9],[0.4,2.2,0]],"at":[0,0.6,6]}],
    ["From outside you see the truth. There is one room, and the rest is light.",{"o":[[0,1.5,0,52,18,14],[0,1.5,0,30,14,10.5]]}],
    ["Even good mirrors lose a little light, so the corridor goes dark. Make them perfect, and see how far you can look.",{"f":[[0.6,1.7,2.6],[0.3,1.7,1.6],[0,1.7,0.6],[-0.3,1.7,-0.6]],"at":[-0.2,1.6,-6]}]
  ],
  'cubic': [
    ["Every point of this solid is a formula. Those inside behave well. Those outside run away.",{"o":[[0,0,0,-12,12,190],[0,0,0,38,16,150]]},{"wide":1}],
    ["Blue cliffs end where one part of the formula escapes, orange ones where the other does.",{"o":[[34.64,28.55,-2.48,100.55,40.37,103.64],[46.19,38.06,-3.31,74.55,34.37,16.84]]}],
    ["The whole object has four dimensions. Slide through them, and the mountain changes its form.",{"o":[[0,0,0,5,14,170],[0,0,0,50,10,145]]},{"wide":1,"k":"w","v":[0,0.45]}],
    ["Cut it anywhere, and small Mandelbrot sets appear in the cut. It is full of them.",{"o":[[-19.05,29,14.39,32.85,53.71,31.09],[-25.39,38.67,19.19,6.85,47.71,6.48]]}],
    ["Few people have ever seen this shape. Fly along its cliffs, and turn the dimension that you cannot see.",{"o":[[30.63,6.32,30.79,29.05,-2.11,15.55],[15.31,3.16,15.39,53.05,6,64.78],[0,0,0,75.05,8,148.98]]}]
  ],
  'quantum-carpet': [
    ["This land is one quantum particle. It starts in the bright ridge at the front: a narrow box in the middle of a well with hard walls.",{"f":[[70,70,-340],[50,52,-300],[34,40,-262]],"at":[0,8,-150]}],
    ["Walk forward and time passes. The box spreads, bounces off the walls and comes back as a weave of crossing channels.",{"f":[[24,26,-235],[14,24,-150],[4,24,-60],[-6,26,30]],"at":[-20,0,240]}],
    ["At one third of the revival time the wave is exactly three copies of the box. The glowing line marks that moment: three ridges side by side.",{"f":[[-60,46,30],[-30,40,44],[0,36,52]],"at":[10,4,86]}],
    ["Between the simple times the edge of the wave is rough at every size. Its graph has dimension 3/2: a fractal made by plain quantum mechanics.",{"f":[[-46,11,112],[-30,9,120],[-12,8,126]],"at":[24,3,140]}],
    ["Light does the same behind a grating: the Talbot carpet, seen in 1836. Mark a time, and walk to it.",{"f":[[0,90,300],[0,170,400],[0,240,470]],"at":[0,0,-40]}]
  ],
  'dragon': [
    ["A strip of card, folded in half twelve times and opened so that every crease is a right angle. From above it is the dragon curve.",{"f":[[60,400,420],[30,350,330],[0,310,250]],"at":[0,0,10]}],
    ["This corner is the first fold, in the middle of the strip. The two halves leave it at a right angle, and each half is the same shape, folded once less.",{"f":[[10,60,-60],[-14,24,-100],[-24,11,-112]],"at":[-36,3,-126]}],
    ["The strip never runs along itself. It only touches itself at corners, so it can fill the plane without crossing.",{"f":[[-120,30,-40],[-80,22,-80],[-50,16,-110]],"at":[-36,2,-120]},{"k":"c","v":[2,2]}],
    ["Four colours, four copies of the strip folded ten times. Each is turned by a right angle against the next.",{"f":[[160,120,120],[80,90,40],[20,70,-20]],"at":[-60,0,-80]},{"k":"c","v":[2,2]}],
    ["With more folds the strip fills a patch of the plane, dimension 2, and the edge of the patch has dimension about 1.52. Real paper stops at about 7 folds.",{"f":[[-60,40,-160],[-40,160,40],[0,330,330]],"at":[0,0,0]}]
  ],
  'frost': [
    ["Frost grown on a cold pane, one wandering walker at a time. It has six arms, along the six directions of an ice crystal.",{"f":[[0,430,390],[0,370,310],[0,330,250]],"at":[0,0,0]}],
    ["The seed. Every cell froze where a walker touched the ice. The oldest ice, here, is the thickest.",{"f":[[16,8,-16],[6,6,-4],[-2,5,4]],"at":[-12,0,18]}],
    ["The side branches leave the stem at fixed angles, set by the crystal. With noise reduction, ice grows into feathers like real frost.",{"f":[[-20,30,110],[-40,22,95],[-60,17,86]],"at":[-86,0,118]}],
    ["The tips catch most walkers, so they grow fastest. Here the ice is youngest and thinnest.",{"f":[[-118,20,182],[-130,15,174],[-139,12,169]],"at":[-156,0,157]}],
    ["This is a model. Plain DLA has dimension about 1.71, from simulations. No fractal dimension has been measured for real window frost.",{"f":[[-150,40,150],[-60,180,220],[0,340,290]],"at":[0,0,0]}]
  ]
};
if (typeof module !== 'undefined') module.exports = FILMS; else window.FILMS = FILMS;
