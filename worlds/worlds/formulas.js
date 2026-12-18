/* Worlds 2.2, 2.1 and 10.7: shapes that come from repeating one formula. */
{
const c1 = v => Math.min(1, Math.max(-1, v)) * 2 - v;
const HALF = { '2': 6.01, '-1.5': 2.01, '2.8': 4.23, '-2.5': 2.01, '3.5': 3.61 };                      // measured half-widths of the Mandelbox
const DOOR = { '2': [41, 0], '-1.5': [54, 57], '2.8': [43, 54], '-2.5': [41, 46], '3.5': [21, 21] };   // measured: the deepest straight way in from the front, in metres

WORLD({
  id: 'mandelbox', group: 'Formulas',
  tour: [['start', 'One rule makes all of this: fold space like a box, fold it like a ball, make it larger, and repeat.'], ['near', 'Come closer and new parts appear. Nobody drew them. They come from the same rule, repeated 15 times.'], ['side', 'The colours show how close each point came to the centre on its way.'], ['top', 'The atlas gives no dimension for this shape, because none is proved for this kind of fold.']], title: 'Mandelbox', plate: ['2.2', 't2-2', 'The Mandelbox'],
  line: 'Fly into a shape that shows new detail each time you get closer.',
  text: 'Fold space like a box, fold it like a ball, scale it, and repeat 15 times. Your speed follows the free distance, so you can keep moving closer. The distance formula is an estimate, and the atlas claims no dimension here.',
  P: { s: '2.8' }, controls: [{ n: 'Scale s', k: 's', opts: ['2', '-1.5', '2.8', '-2.5', '3.5'] }], jump: ['s'], flyOnly: true,
  live: (P, d) => `Nearest surface: ${lenText(d)}.` + (Math.abs(P.s) > 2 ? '' : ' At this scale the front has no straight way in.'),
  unit: 1, lo: [0, 0, 0], hi: [0, 0, 0], range: 260, ao: [.02, .002], lamp: .75,
  fit(P) { const e = HALF[P.s] * 1.01; this.unit = 70 / HALF[P.s]; this.lo = [-e, -e, -e]; this.hi = [e, e, e]; },
  ground: { y: -30, cloud: true, col: [.5, .4, .34] },
  sky: { sun: [.55, .34, .62], a: [.96, .58, .38], b: [.42, .48, .62], c: [.08, .16, .34], light: [1.95, 1.25, .74], amb: [.40, .46, .60], fog: .0008, clouds: .6 },
  start: P => ({ p: [DOOR[P.s][0], DOOR[P.s][1], 118], l: [0, 0], f: true }),
  uniforms: { sc: P => +P.s },
  glsl: `uniform float sc;
float map(vec3 p,float foot,out vec4 tr){
  vec3 z=p; float dr=1.; tr=vec4(9.);
  for(int i=0;i<15;i++){ z=clamp(z,-1.,1.)*2.-z; float r=dot(z,z), m=r<.25?4.:r<1.?1./r:1.; if(i<5) tr=min(tr,vec4(abs(z),r)); z=z*m*sc+p; dr=dr*m*abs(sc)+1.; if(dot(z,z)>1e6) break; }
  return length(z)/dr*.85;
}
vec3 tint(vec4 t,vec3 n,vec3 q){ float a=clamp(sqrt(t.w)*.8,0.,1.), b=clamp((t.x+t.y+t.z)*.45,0.,1.);
  return mix(mix(vec3(.05,.27,.30),vec3(.74,.36,.15),smoothstep(.2,.8,a)),vec3(.86,.72,.52),smoothstep(.25,.9,b)*.75); }`,
  de(px, py, pz, P) { const s = +P.s, a = Math.abs(s); let x = px, y = py, z = pz, dr = 1; for (let i = 0; i < 15; i++) { x = c1(x); y = c1(y); z = c1(z); const r = x * x + y * y + z * z, m = r < .25 ? 4 : r < 1 ? 1 / r : 1; x = x * m * s + px; y = y * m * s + py; z = z * m * s + pz; dr = dr * m * a + 1; if (x * x + y * y + z * z > 1e6) break; } return Math.sqrt(x * x + y * y + z * z) / dr * .85; }
});

const JC = { 'A': [-.2, .8, 0, 0], 'B': [-.125, -.256, .847, .0895], 'C': [.18, .88, .24, .16], 'D': [-.45, .2, .4, -.4] };
WORLD({
  id: 'quaternion-julia', group: 'Formulas',
  tour: [['start', 'Take a number with four parts, square it, add a constant, and repeat. Points that never run away form this shape.'], ['near', 'The shape has four dimensions. You see a slice of three.'], ['side', 'The layers look like turned wood because a quaternion square keeps a symmetry: the Julia set turns around one axis.'], ['top', 'Choose another constant c after the tour. Some values give one solid body, others fall into pieces.']], title: 'Quaternion Julia set', plate: ['2.1', 't2-1', 'Quaternion Julia sets in four dimensions'],
  line: 'Circle a floating shape cut out of four-dimensional space.',
  text: 'Take a 4D number q, square it, add c, and repeat. The points that never escape form a 4D shape. This world shows one 3D slice of it. The slider moves the slice. The distance formula is an estimate, as the atlas plate explains.',
  P: { c: 'B', w: 0 }, controls: [{ n: 'Shape c', k: 'c', opts: Object.keys(JC) }, { n: 'Slice w', k: 'w', min: -.8, max: .8, st: .005 }], jump: ['c'], flyOnly: true,
  live: (P, d) => `c = ${JC[P.c].map((v, i) => !v ? '' : (i ? (v < 0 ? ' − ' : ' + ') : v < 0 ? '−' : '') + Math.abs(v) + ['', 'i', 'j', 'k'][i]).join('')}. Nearest surface: ${lenText(d)}.`,
  unit: 45, lo: [-1.7, -1.7, -1.7], hi: [1.7, 1.7, 1.7], range: 220, ao: [.03, .01], lamp: .4,
  ground: { y: -2.4, cloud: true, col: [.2, .3, .4] },
  sky: { sun: [-.35, .6, .72], a: [.30, .46, .52], b: [.07, .19, .28], c: [.012, .04, .09], light: [1.55, 1.42, 1.22], amb: [.30, .42, .52], fog: .0011, clouds: .5 },
  start: () => ({ p: [34, 22, 104], l: [.31, -.2], f: true }),
  uniforms: { jc: P => new T.Vector4(...JC[P.c]), w0: P => P.w },
  glsl: `uniform vec4 jc; uniform float w0;
float map(vec3 p,float foot,out vec4 tr){
  vec4 q=vec4(p,w0); float dr=1., r=length(q); tr=vec4(9.);
  for(int i=0;i<10;i++){ if(r>16.) break; dr*=2.*r; q=vec4(q.x*q.x-dot(q.yzw,q.yzw),2.*q.x*q.yzw)+jc; r=length(q); tr=min(tr,vec4(abs(q.x),abs(q.y),length(q.zw),r)); }
  return r<2.?0.:min(.5*r*log(r)/dr,.5)*.8;
}
vec3 tint(vec4 t,vec3 n,vec3 q){ return mix(mix(vec3(.90,.74,.50),vec3(.82,.34,.20),smoothstep(.05,.5,t.w)),vec3(.10,.40,.44),smoothstep(.45,.95,t.w)); }`,
  de(a, b, c, P) { const k = JC[P.c]; let d = P.w, dr = 1, r = Math.hypot(a, b, c, d); for (let i = 0; i < 10; i++) { if (r > 16) break; dr *= 2 * r; const n = a * a - b * b - c * c - d * d; b = 2 * a * b + k[1]; c = 2 * a * c + k[2]; d = 2 * a * d + k[3]; a = n + k[0]; r = Math.hypot(a, b, c, d); } return r < 2 ? 0 : Math.min(.5 * r * Math.log(r) / dr, .5) * .8; }
});

/* Tetrabrot: (a, b, c) is in the set exactly when a + (b - c)i and a + (b + c)i are both in the Mandelbrot set. Here a points down, so the needle is a tower. */
const dM = (cx, cy) => { let x = 0, y = 0, dx = 0, dy = 0, m = 0; for (let i = 0; i < 48; i++) { const u = 2 * (x * dx - y * dy) + 1; dy = 2 * (x * dy + y * dx); dx = u; const t = x * x - y * y + cx; y = 2 * x * y + cy; x = t; m = x * x + y * y; if (m > 1e4) break; } return m > 1e4 ? Math.sqrt(m / (dx * dx + dy * dy)) * Math.log(m) : 0; };
WORLD({
  id: 'tetrabrot', group: 'Formulas',
  tour: [['start', 'This tower is made from two copies of the Mandelbrot set. A point is solid only when two matching points are both in the set.'], ['near', 'Each small knob is a small copy of the whole shape, changed a little.'], ['side', 'Cut the tower straight through the centre and you get the exact outline of the Mandelbrot set.'], ['top', 'The thin needle at the top is the real axis of the Mandelbrot set. It carries endless small copies.']], title: 'Tetrabrot', plate: ['10.7', 't10-7', 'The bicomplex Mandelbrot set (Tetrabrot)'],
  line: 'Walk to a desert tower made from two Mandelbrot sets.',
  text: 'A point is part of this shape only if two matching points are both in the flat Mandelbrot set. Two upright cuts through the centre, at a right angle to each other, show the exact Mandelbrot outline. The needle points up here. Press Fly to see the small copies on the tower.',
  live: (P, d) => `The tower is 157 m high. Nearest surface: ${lenText(d)}.`,
  unit: 75, lo: [-1.2, -.5, -1.2], hi: [1.2, 2.03, 1.2], range: 330, ao: [.02, .004], lamp: .3,
  ground: { y: -.093, col: [.60, .31, .17] },
  sky: { sun: [.7, .4, .42], a: [.96, .74, .54], b: [.46, .60, .66], c: [.12, .27, .44], light: [1.85, 1.32, .86], amb: [.38, .42, .50], fog: .0009, clouds: .5 },
  start: () => ({ p: [60, -5.3, 190], l: [.3, .22] }), uniforms: {},
  glsl: `float dM(vec2 c,out float it){ vec2 z=vec2(0.),d=vec2(0.); float m=0.; it=48.; for(int i=0;i<48;i++){ d=2.*vec2(z.x*d.x-z.y*d.y,z.x*d.y+z.y*d.x)+vec2(1,0); z=vec2(z.x*z.x-z.y*z.y,2.*z.x*z.y)+c; m=dot(z,z); if(m>1e4){ it=float(i); break; } } return m>1e4?sqrt(m/dot(d,d))*log(m):0.; }
float map(vec3 p,float foot,out vec4 tr){ float i,j,a=dM(vec2(-p.y,p.x-p.z),i),b=dM(vec2(-p.y,p.x+p.z),j); tr=vec4(min(i,j),a>b?1.:0.,0.,0.); return max(a,b)*.26; }
vec3 tint(vec4 t,vec3 n,vec3 q){ float y=q.y*75.; float b=noise(vec2(y*.55,3.))*.6+noise(vec2(y*2.1,9.))*.4; vec3 c=mix(vec3(.64,.30,.16),vec3(.88,.66,.42),smoothstep(.3,.7,b)); return mix(c,vec3(.10,.34,.36),smoothstep(9.,26.,t.x)*.75); }`,
  de: (x, y, z) => Math.max(dM(-y, x - z), dM(-y, x + z)) * .26
});
}
