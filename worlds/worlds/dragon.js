/* World 14.9: fold a strip of paper. A strip folded in half n times in the same direction and opened so that every crease is a right angle: the Heighway dragon. Same folding rule as the atlas plate. The strip stands on its edge, as a wall of thick card, and the visitor walks along its top. */
{
const S = 6, HW = .7, HT = 3;                                      // one segment between two creases: S metres long, 2·HW wide, HT high
let D = null; let PP = { c: 1 }; const uParts = { get value() { return PP.c ? 2 ** Math.round(PP.c) : 1; } };   // read at each frame, so a tour can change it too let mesh = null;
function fold(n) {                                                 // the turn at crease k = 2^j·m (m odd): left if m ≡ 1 mod 4, right if m ≡ 3; the corners of the opened strip on a square grid
  const N = (1 << n) - 1, X = new Int16Array(N + 2), Y = new Int16Array(N + 2); let h = 0; X[1] = 1;
  for (let k = 1; k <= N; k++) { let m = k; while (m % 2 === 0) m /= 2; h = (h + (m % 4 === 1 ? 1 : 3)) % 4; X[k + 1] = X[k] + [1, 0, -1, 0][h]; Y[k + 1] = Y[k] + [0, 1, 0, -1][h]; }
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i <= N + 1; i++) { a = Math.min(a, X[i]); b = Math.min(b, Y[i]); c = Math.max(c, X[i]); d = Math.max(d, Y[i]); }
  const W = c - a + 3, G = new Uint8Array(W * (d - b + 3)), ox = Math.round((a + c) / 2), oy = Math.round((b + d) / 2);   // G: 1 = an edge to the right of a grid point, 2 = an edge above it
  for (let i = 0; i <= N; i++) { const x = Math.min(X[i], X[i + 1]) - a + 1, y = Math.min(Y[i], Y[i + 1]) - b + 1; G[y * W + x] |= X[i] !== X[i + 1] ? 1 : 2; }
  return { n, N, X, Y, G, W, H: d - b + 3, a: a - 1, b: b - 1, ox, oy, R: Math.max(c - a, d - b) * S / 2 };
}
const wx = i => (D.X[i] - D.ox) * S, wz = i => -(D.Y[i] - D.oy) * S;   // grid point i of the strip in the world; +y on the grid is −z in the world
function onWall(x, z) {                                            // is (x, z) on the top of the wall?
  if (!D) return false; const u = x / S + D.ox - D.a, v = -z / S + D.oy - D.b, h = HW / S;
  for (const j of [Math.round(v)]) if (Math.abs(v - j) <= h) for (let i = Math.floor(u - 1 - h); i <= Math.floor(u + h); i++) if (i >= 0 && j >= 0 && i < D.W && j < D.H && (D.G[j * D.W + i] & 1) && u >= i - h && u <= i + 1 + h) return true;
  for (const i of [Math.round(u)]) if (Math.abs(u - i) <= h) for (let j = Math.floor(v - 1 - h); j <= Math.floor(v + h); j++) if (i >= 0 && j >= 0 && i < D.W && j < D.H && (D.G[j * D.W + i] & 2) && v >= j - h && v <= j + 1 + h) return true;
  return false;
}
function strip(n) {                                                // one box for each segment, a little longer than the segment so that the corners close
  D = fold(n); const M = D.N + 1, V = M * 20, pos = new Float32Array(V * 3), nor = new Float32Array(V * 3), f = new Float32Array(V), s = new Float32Array(V), idx = new Uint32Array(M * 30); let v = 0, q = 0;
  for (let i = 0; i < M; i++) {
    const x0 = wx(i), z0 = wz(i), x1 = wx(i + 1), z1 = wz(i + 1), dx = (x1 - x0) / S, dz = (z1 - z0) / S, px = -dz * HW, pz = dx * HW, E = HW - .01, top = HT + (i & 1) * .004, ax = x0 - dx * E, az = z0 - dz * E, bx = x1 + dx * E, bz = z1 + dz * E, L = S + 2 * E;   // the ends stop 1 cm inside the next segment, and every second top is 4 mm higher: no two faces in one plane
    const quad = (P, n) => { for (let k = 0; k < 4; k++) { const p = P[k]; pos.set(p.slice(0, 3), (v + k) * 3); nor.set(n, (v + k) * 3); f[v + k] = (i + .5) / M; s[v + k] = p[3]; } idx.set([v, v + 1, v + 2, v, v + 2, v + 3], q); v += 4; q += 6; };
    const c = (e, w, y) => [e ? bx : ax, y, e ? bz : az].map((t, k) => k === 1 ? t : t + (k === 0 ? px : pz) * w).concat([(e ? L : 0) - E]);   // e: which end; w: ±1, which side; the 4th value: metres from the crease at the start
    quad([c(0, -1, top), c(0, 1, top), c(1, 1, top), c(1, -1, top)], [0, 1, 0]);
    quad([c(0, 1, 0), c(1, 1, 0), c(1, 1, top), c(0, 1, top)], [-dz, 0, dx]);
    quad([c(1, -1, 0), c(0, -1, 0), c(0, -1, top), c(1, -1, top)], [dz, 0, -dx]);
    quad([c(0, -1, 0), c(0, 1, 0), c(0, 1, top), c(0, -1, top)], [-dx, 0, -dz]);
    quad([c(1, 1, 0), c(1, -1, 0), c(1, -1, top), c(1, 1, top)], [dx, 0, dz]);
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setAttribute('along', new T.BufferAttribute(f, 1)); g.setAttribute('crease', new T.BufferAttribute(s, 1)); g.setIndex(new T.BufferAttribute(idx, 1)); g.computeBoundingSphere(); return g;
}
const route = n => {                                              // along the top, through the first crease: the middle of the strip. Each end is a corner that the strip passes only once, so that a visitor who comes back finds one nearest step
  const N = (1 << n) - 1, m = (N + 1) / 2, once = (i, A, B) => { for (let j = A; j <= B; j++) if (j !== i && D.X[j] === D.X[i] && D.Y[j] === D.Y[i]) return false; return true; };
  let A = Math.max(0, m - 24), B = Math.min(N + 1, m + 24); while (B < N + 1 && !once(B, A, B)) B++; while (A > 0 && !once(A, A, B)) A--;
  const p = []; for (let i = A; i <= B; i++) p.push([wx(i), 0, wz(i)]); return p;
};   // along the top, through the first crease: the middle of the strip
WORLD({
  id: 'dragon', group: 'Formulas',
  title: 'Fold a strip of paper', plate: ['14.9', 't14-9', 'Fold a strip of paper: the dragon curve'],
  line: 'Walk along the top of a paper strip folded in half twelve times and opened out.',
  text: 'Fold a strip in half, again and again in the same direction, then open it so that every crease is a right angle. Here the strip stands on its edge as a wall of thick card, and you walk along its top. Twelve folds give 4,095 creases. Each fold makes two copies of the last shape, the second turned by a right angle about the first crease. The strip never crosses itself; it only touches itself at corners. With more folds it fills a patch of the plane (dimension 2), and the edge of the patch has dimension about 1.52. The mat below has one square for each segment: every segment is the same length. Real paper stops at about 7 folds.',
  P: { n: 12, c: 1 }, controls: [{ n: 'Number of folds', k: 'n', min: 6, max: 14, st: 1, slow: true }, { n: 'Colour the copies', k: 'c', min: 0, max: 4, st: 1 }],   // c: 2^c copies; 0 colours the strip from end to end
  live(P) { const N = (1 << P.n) - 1, k = P.c ? 2 ** Math.round(P.c) : 1; return `${P.n} folds: ${N.toLocaleString('en')} creases and ${(N + 1).toLocaleString('en')} segments, ${((N + 1) * S / 1000).toFixed(1)} km of strip. ` + (k > 1 ? `Each colour is one of ${k} copies of the strip folded ${P.n - Math.round(P.c)} times.` : 'The colour runs from one end of the strip to the other.'); },
  range: 700, unit: 1, lowGaze: true,                               // the strip lies on the mat: the walker looks a little down
  sky: { ...SKY.warm, fog: .00016 },
  start: () => { if (!D) D = fold(12); const m = (D.N + 1) / 2; return { p: [wx(m - 6), 0, wz(m - 6)], l: [Math.atan2(-(wx(m) - wx(m - 6)), -(wz(m) - wz(m - 6))), -.12] }; },
  floor: P => route(P.n),
  height(x, z) { return onWall(x, z) ? HT : 0; },
  change(k, P, api) { if (k === 'c') return; const g = strip(P.n); mesh.geometry.dispose(); mesh.geometry = g; if (!api.flying) api.me.y = this.height(api.me.x, api.me.z) + api.EYE; },
  build(scene, api, P) {
    const add = (g, m, o) => { const a = new T.Mesh(g, m); a.renderOrder = o; a.frustumCulled = false; scene.add(a); return a; };
    PP = P;
    add(new T.SphereGeometry(2400, 24, 16), api.mat('varying vec3 vW; void main(){ vec3 d=normalize(vW-cameraPosition); gl_FragColor=vec4(fin(skyFull(d),0.,d),1.); }', { side: T.BackSide, dw: false, dt: false }), 0);
    mesh = add(strip(P.n), api.mat(`varying vec3 vW,vN; varying float vF,vS; uniform float parts;
vec3 pal(float x){ return clamp(vec3(.58,.44,.42)+vec3(.42,.38,.36)*cos(6.2832*(x*vec3(.9,1.,1.1)+vec3(.02,.28,.52))),0.,1.); }
void main(){
  vec3 v=vW-cameraPosition; float t=length(v); vec3 d=v/t, n=normalize(vN);
  float j=floor(vF*parts), q=mod(j,4.); vec3 p=parts<1.5?pal(vF):parts<4.5?(q<.5?vec3(.93,.40,.28):q<1.5?vec3(.08,.52,.60):q<2.5?vec3(.96,.72,.18):vec3(.52,.34,.82)):pal((j+.5)/parts);
  vec3 paper=vec3(.93,.89,.80)*(.94+.06*noise(vW.xz*1.7+vW.y*2.3));
  vec3 c=n.y>.5?p:mix(paper,p,.3+.65*smoothstep(${(HT * .45).toFixed(2)},${(HT * .98).toFixed(2)},vW.y));
  float e=min(abs(vS),abs(vS-${S.toFixed(1)})); c*=.62+.38*smoothstep(.04,.22,e);
  c*=light*max(dot(n,sun),0.)*.62+amb*(.55+.3*n.y);
  gl_FragColor=vec4(fin(c,t,d),1.);
}`, { u: { parts: uParts }, vs: 'attribute float along,crease; varying vec3 vW,vN; varying float vF,vS; void main(){ vW=position; vN=normal; vF=along; vS=crease; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }' }), 1);
    add(new T.PlaneGeometry(6000, 6000).rotateX(-Math.PI / 2), api.mat(`varying vec3 vW;
void main(){ vec3 v=vW-cameraPosition; float t=length(v); vec3 d=v/t; vec2 g=abs(fract(vW.xz/${S.toFixed(1)}+.5)-.5); float w=fwidth(vW.x/${S.toFixed(1)})*1.2+.006, line=1.-smoothstep(0.,w,min(g.x,g.y)); vec2 G=abs(fract(vW.xz/${(S * 8).toFixed(1)}+.5)-.5); float big=1.-smoothstep(0.,w/8.,min(G.x,G.y));
  vec3 c=vec3(.05,.20,.17)*(.9+.1*noise(vW.xz*.4)); c=mix(c,vec3(.45,.70,.62),line*.22+big*.12); c*=light*max(sun.y,0.)*.55+amb*.8; gl_FragColor=vec4(fin(c,t,d),1.); }`), 2);
  }
});
}
