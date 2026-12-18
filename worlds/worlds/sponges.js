/* Worlds 14.8 and 10.6: the Menger sponge, and 3D slices of its four-dimensional relative. */
{
const fold = (v, s) => { v *= s; return Math.abs(1 - 3 * Math.abs(v - 2 * Math.floor(v / 2) - 1)); };
const cube = (x, y, z) => { x = Math.abs(x) - 1; y = Math.abs(y) - 1; z = Math.abs(z) - 1; return Math.hypot(Math.max(x, 0), Math.max(y, 0), Math.max(z, 0)) + Math.min(Math.max(x, y, z), 0); };

WORLD({
  id: 'menger-sponge', group: 'Formulas',
  tour: [['start', 'This cube is 243 metres wide. It is a sponge: every wall has square holes, and every piece between the holes has smaller ones.'], [[0, -20, 190, 0, -10, 0], 'To build it, cut a cube into 27 equal cubes and remove 7: the middle one, and the middle of each face. Then do the same to each of the 20 that stay.'], [[0, 0, 100, 0, 0, 0], 'You are in the main tunnel, 81 metres wide. The tunnels beside it are 27, 9 and 3 metres wide.'], [[60, 12, 0, -60, 4, 10], 'Each step keeps 20/27 of the volume, so the limit has no volume at all. Its surface grows without limit.'], ['top', 'The dimension is ln 20 / ln 3, about 2.727: more than a surface, less than a solid. Press Z to become 3 times smaller, and find the same building again.']], title: 'Menger sponge', plate: ['14.8', 't14-8', 'Kitchen sponges and the Menger sponge'],
  line: 'Walk through a cube full of square tunnels, 243 metres wide.',
  text: 'Cut a cube into 27 and remove 7. Repeat for each small cube that remains. The limit has dimension ln 20 / ln 3 ≈ 2.727. Each colour is one level. A glass floor keeps you out of the pits. Press Z to become 3 times smaller, then fly into a small tunnel: it looks like the large one.',
  P: { level: 5, n: 0 }, controls: [{ n: 'Levels', k: 'level', min: 1, max: 6, st: 1 }],
  live: P => { const n = Math.round(P.n), l = P.level + n; return `Your eyes are ${lenText(1.7 / 3 ** n)} above your feet. Levels drawn: ${l}. ${(Math.pow(20 / 27, l) * 100).toFixed(1)}% of the cube is left. The smallest holes are ${lenText(243 / 3 ** l)} wide.`; },
  shrink: 4,   // ponytail: near the limit of 32-bit numbers in the shader, a moving origin would permit more
  fit(P) { const k = 3 ** P.n; this.unit = 121.5 * k; this.range = 420 * k; },
  unit: 121.5, lo: [-1.0003, -1.0003, -1.0003], hi: [1.0003, 1.0003, 1.0003], range: 420, ao: [.004, .006], lamp: .45,
  ground: { y: -1 / 3, foot: 1, col: [.62, .52, .42], wet: .9 },
  sky: { sun: [.66, .36, .55], a: [.95, .66, .46], b: [.38, .56, .68], c: [.09, .22, .42], light: [1.8, 1.28, .82], amb: [.36, .45, .58], fog: .0007 },
  start: () => ({ p: [-34, -40.5 + 1.7, 236], l: [-.13, .13] }),
  uniforms: { lvl: P => P.level + Math.ceil(P.n) },
  glsl: `uniform float lvl;
float map(vec3 p,float foot,out vec4 tr){
  vec3 a=abs(p)-1.; float d=length(max(a,0.))+min(max(a.x,max(a.y,a.z)),0.), s=1.; tr=vec4(0.);
  for(int i=0;i<11;i++){ if(float(i)>=lvl||.5/s<foot) break; vec3 q=abs(1.-3.*abs(mod(p*s,2.)-1.)); s*=3.;
    float e=(min(max(q.x,q.y),min(max(q.y,q.z),max(q.z,q.x)))-1.)/s; if(e>d){ d=e; tr.x=float(i)+1.; } }
  return d;
}
vec3 skin(float h,vec2 f){
  vec3 m=h<.5?vec3(.68,.55,.41):h<1.5?vec3(.62,.28,.15):h<2.5?vec3(.12,.37,.37):h<3.5?vec3(.68,.48,.22):h<4.5?vec3(.42,.16,.20):vec3(.20,.22,.36);
  return m*(.82+.25*noise(f*1.3)+.12*noise(f*9.)); }
vec3 tint(vec4 t,vec3 n,vec3 q){                                    // the colours follow the visitor's size, so a small tunnel gets the colours of the large one
  float a=floor(zoom), k=zoom-a; vec2 f=(abs(n.x)>.5?q.yz:abs(n.y)>.5?q.xz:q.xy)*121.5*pow(3.,a);
  vec3 c=skin(t.x-a,f); return k>0.?mix(c,skin(t.x-a-1.,f*3.),k):c; }`,
  de(x, y, z, P) { let d = cube(x, y, z), s = 1; for (let i = 0; i < Math.min(P.level, 5) + Math.round(P.n); i++) { const a = fold(x, s), b = fold(y, s), c = fold(z, s); s *= 3; d = Math.max(d, (Math.min(Math.max(a, b), Math.max(b, c), Math.max(c, a)) - 1) / s); } return d; }
});

WORLD({
  id: 'hypersponge', group: 'Formulas',
  tour: [['start', 'This shape is a slice. The whole object lives in four dimensions, where nobody can look at it directly.'], ['near', 'A 4D cube is cut into 81 small ones, and 48 of them stay. The same rule then applies to each small one.'], ['in', 'Inside, you see only the points that share one position w along the fourth direction.'], ['side', 'Move the slider after the tour. The building changes because you slide through the fourth dimension, not because the object changes.']], title: 'Sponge from four dimensions', plate: ['10.6', 't10-6', 'Four-dimensional Sierpinski and Menger sets'],
  line: 'Move a slider along the fourth dimension, and the building changes around you.',
  text: 'A 4D cube is cut into 81, and 48 parts stay. You cannot see 4D, so this world is one 3D slice. The full set has dimension ln 48 / ln 3 ≈ 3.524. At w = 0 the slice is a dust of separate cubes. At w = 0.5 it is an ordinary Menger sponge.',
  P: { w: .58 }, controls: [{ n: 'Position w in 4D', k: 'w', min: -1, max: 1, st: .005 }], flyOnly: true,
  live: (P, d) => `Slice at w = ${P.w.toFixed(3)}. Nearest surface: ${lenText(d)}.`,
  unit: 90, lo: [-1.0003, -1.0003, -1.0003], hi: [1.0003, 1.0003, 1.0003], range: 330, ao: [.004, .006], lamp: .6,
  ground: { y: -1.7, cloud: true, col: [.6, .62, .66] },
  sky: { sun: [-.5, .62, .6], a: [.80, .86, .88], b: [.42, .66, .82], c: [.10, .30, .56], light: [1.55, 1.40, 1.15], amb: [.46, .56, .68], fog: .0009, clouds: .4 },
  start: () => ({ p: [16, 9, 178], l: [.06, -.03], f: true }),
  uniforms: { w0: P => P.w },
  glsl: `uniform float w0;
float map(vec3 p,float foot,out vec4 tr){
  vec3 a=abs(p)-1.; float d=length(max(a,0.))+min(max(a.x,max(a.y,a.z)),0.), s=1.; tr=vec4(0.);
  for(int i=0;i<5;i++){ if(.5/s<foot) break; vec4 q=abs(1.-3.*abs(mod(vec4(p,w0)*s,2.)-1.)); s*=3.;
    float e=q.w>1.?max(q.x,max(q.y,q.z)):min(max(q.x,q.y),min(max(q.y,q.z),max(q.z,q.x))); e=(e-1.)/s; if(e>d){ d=e; tr.x=float(i)+1.;  } }
  return d;
}
vec3 tint(vec4 t,vec3 n,vec3 q){ float h=t.x;
  vec3 m=h<.5?vec3(.80,.78,.72):h<1.5?vec3(.10,.30,.44):h<2.5?vec3(.82,.42,.24):h<3.5?vec3(.86,.68,.34):vec3(.16,.42,.42);
  vec3 W=q*90.; vec2 f=abs(n.x)>.5?W.yz:abs(n.y)>.5?W.xz:W.xy; return m*(.88+.16*noise(f*1.1)+.08*noise(f*7.)); }`,
  de(x, y, z, P) { let d = cube(x, y, z), s = 1; for (let i = 0; i < 5; i++) { const a = fold(x, s), b = fold(y, s), c = fold(z, s), w = fold(P.w, s); s *= 3; d = Math.max(d, ((w > 1 ? Math.max(a, b, c) : Math.min(Math.max(a, b), Math.max(b, c), Math.max(c, a))) - 1) / s); } return d; }
});
}
