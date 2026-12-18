/* World 15.1: a landscape made by spectral synthesis, with the recipe of the atlas plate. */
{
const SIZE = 1400, N = 512, CELL = SIZE / N, HALF = SIZE / 2, hgt = new Float32Array(N * N), lit = new Float32Array(N * N);
const START = [40, 250, 13];
const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
function fft(re, im, o, st) {                      // inverse FFT of N values: offset o, stride st
  for (let i = 1, j = 0; i < N; i++) { let b = N >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { const a = o + i * st, c = o + j * st; let t = re[a]; re[a] = re[c]; re[c] = t; t = im[a]; im[a] = im[c]; im[c] = t; } }
  for (let L = 2; L <= N; L <<= 1) { const an = 2 * Math.PI / L, h = L >> 1; for (let k = 0; k < h; k++) { const wr = Math.cos(an * k), wi = Math.sin(an * k); for (let i = k; i < N; i += L) { const a = o + i * st, b = a + h * st, xr = re[b] * wr - im[b] * wi, xi = re[b] * wi + im[b] * wr; re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi; } } }
}
function synth(P, sun) {
  const r = rng(P.seed), re = new Float64Array(N * N), im = new Float64Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const kx = x < N / 2 ? x : x - N, ky = y < N / 2 ? y : y - N, k = Math.hypot(kx, ky), ph = r() * 6.28318; if (!k || k > N / 2) continue; const a = Math.pow(k, -(P.H + 1)); re[y * N + x] = a * Math.cos(ph); im[y * N + x] = a * Math.sin(ph); }
  for (let y = 0; y < N; y++) fft(re, im, y * N, 1); for (let x = 0; x < N; x++) fft(re, im, x, N);
  let v = 0; for (let i = 0; i < N * N; i++) v += re[i] * re[i]; v = Math.sqrt(v / N / N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i * CELL - HALF, z = j * CELL - HALF, f = re[j * N + i] / v, d = Math.hypot(x, z) / HALF, coast = 1 - smooth(.5, .98, d - (d > .4 ? .07 * f : 0));
    const far = 1 - smooth(-330, 130, z);                                                             // low hills in front, mountains behind
    const h = mix(-34, 13 + mix(9, 52, far) * f + 74 * far, coast); hgt[j * N + i] = mix(START[2], h, smooth(12, 90, Math.hypot(x - START[0], z - START[1])));
  }
  const l = Math.hypot(sun.x, sun.z), sx = sun.x / l, sz = sun.z / l, up = sun.y / l * CELL;           // baked shadows of the hills
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let m = 1; const h = hgt[j * N + i] + .4; for (let k = 1; k < 130; k++) { const a = i + sx * k | 0, b = j + sz * k | 0; if (a < 0 || b < 0 || a >= N || b >= N || h + up * k > 320) break; const c = (h + up * k - hgt[b * N + a]) / (k * CELL) * 14 + .5; if (c < m) { m = c; if (m <= 0) { m = 0; break; } } } lit[j * N + i] = m; }
}
let geo, hm, half, dome;
function fill(P, api) {
  synth(P, api.U.sun.value); const pos = geo.attributes.position.array; for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++) { const h = hgt[j * N + i]; pos[k++] = i * CELL - HALF; pos[k++] = h; pos[k++] = j * CELL - HALF; half[j * N + i] = T.DataUtils.toHalfFloat(h); }
  geo.attributes.position.needsUpdate = geo.attributes.lit.needsUpdate = hm.needsUpdate = true; geo.computeVertexNormals(); uH.value = P.H;
}
const uH = { value: .6 };
WORLD({
  id: 'fractal-island', group: 'Earth and sky',
  tour: [['start', 'Everything that you see grew from random waves. No hill was placed by hand.'], [[-150, 95, 470, 60, 20, -100], 'Long waves make the mountains. Short waves make the rocks. Each size of wave gets a height from one rule.'], [[-250, 150, 60, -60, 60, -250], 'The number H sets that rule. A small H gives a rough land, a large H gives soft hills.'], [[0, 420, 420, 0, 0, -60], 'An ideal surface of this kind has dimension 3 minus H. Film makers used this recipe in 1982 for a whole planet.']], title: 'Fractal island', plate: ['15.1', 't15-1', 'Movie and game landscapes'],
  line: 'Walk from a green shore to mountains made of random waves.',
  text: 'The hills are a sum of random waves at many scales, with the recipe from the atlas. The edge is then shaped into a coast, the far side is raised into mountains, and the start point is levelled. A larger H makes smoother hills.',
  P: { H: .7, seed: 11 }, controls: [{ n: 'Roughness H', k: 'H', min: .2, max: .9, st: .1, slow: true }, { b: 'New island', k: 'seed', set: () => Math.random() * 1e9 | 0 }],
  live: P => `An ideal surface with H = ${P.H.toFixed(1)} has fractal dimension 3 − H = ${(3 - P.H).toFixed(1)}.`,
  range: HALF - 20, unit: 1,
  sky: { sun: [.66, .42, .42], a: [.93, .66, .47], b: [.35, .55, .68], c: [.09, .23, .43], light: [1.75, 1.30, .86], amb: [.33, .43, .56], fog: .00085 },
  start: () => ({ p: [START[0], 0, START[1]], l: [0, .1] }),
  height(x, z) { const u = clamp((x + HALF) / CELL, 0, N - 1.001), w = clamp((z + HALF) / CELL, 0, N - 1.001), i = u | 0, j = w | 0, a = u - i, b = w - j, k = j * N + i; return Math.max(mix(mix(hgt[k], hgt[k + 1], a), mix(hgt[k + N], hgt[k + N + 1], a), b), -.7); },
  change(k, P, api) { fill(P, api); if (!api.flying) api.me.y = this.height(api.me.x, api.me.z) + api.EYE; },
  tick(me) { dome.position.copy(me); },
  close() { if (hm) hm.dispose(); },
  build(scene, api, P) {
    const add = (g, m, o) => { const a = new T.Mesh(g, m); a.renderOrder = o; a.frustumCulled = false; scene.add(a); return a; };
    geo = new T.BufferGeometry(); const idx = new Uint32Array((N - 1) * (N - 1) * 6); for (let j = 0, k = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) { const a = j * N + i; idx[k++] = a; idx[k++] = a + N; idx[k++] = a + 1; idx[k++] = a + 1; idx[k++] = a + N; idx[k++] = a + N + 1; }
    geo.setAttribute('position', new T.BufferAttribute(new Float32Array(N * N * 3), 3)); geo.setAttribute('lit', new T.BufferAttribute(lit, 1)); geo.setIndex(new T.BufferAttribute(idx, 1));
    half = new Uint16Array(N * N); hm = new T.DataTexture(half, N, N, T.RedFormat, T.HalfFloatType); hm.magFilter = hm.minFilter = T.LinearFilter; fill(P, api);
    dome = add(new T.SphereGeometry(2000, 24, 16), api.mat('varying vec3 vW; void main(){ vec3 d=normalize(vW-cameraPosition); gl_FragColor=vec4(fin(skyFull(d),0.,d),1.); }', { side: T.BackSide, dw: false, dt: false }), 0);
    add(geo, api.mat(`varying vec3 vW,vN; varying float vL; uniform float bandH;
float bump(vec2 p){ float f=0.,a=1.; for(int i=0;i<6;i++){ f+=a*noise(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=exp2(-bandH); } return f; }
void main(){
  vec3 v=vW-cameraPosition; float t=length(v); vec3 d=v/t, n=normalize(vN); float k=1.-smoothstep(20.,500.,t), e=.12+t*.003; vec2 q=vW.xz*.45; float b0=bump(q);
  vec3 g=vec3(bump(q+vec2(e,0.))-b0,0.,bump(q+vec2(0.,e))-b0)/e; float flatn=n.y; n=normalize(n-g*.2*k);
  float big=noise(vW.xz*.02)+.5*noise(vW.xz*.07), y=vW.y+big*9.;
  vec3 sand=vec3(.62,.49,.32), grass=mix(vec3(.10,.145,.05),vec3(.30,.27,.11),clamp(b0*.45+big*.35-.45,0.,1.)), rock=mix(vec3(.23,.18,.155),vec3(.42,.34,.28),clamp(b0*.5-.2,0.,1.));
  vec3 c=mix(sand,grass,smoothstep(6.,11.,y)); c=mix(rock,c,smoothstep(.70,.86,flatn+.05*(b0-1.2))); c=mix(c,rock,smoothstep(85.,125.,y)); c=mix(c,vec3(.86,.88,.92),smoothstep(135.,158.,y+8.*b0)*smoothstep(.6,.8,flatn)); c*=.75+.28*b0; c*=mix(.55,1.,smoothstep(-.2,.7,vW.y));
  vec3 l=light*max(dot(n,sun),0.)*vL+amb*(.5+.5*n.y)+vec3(.16,.11,.07)*max(dot(n,-sun),0.); gl_FragColor=vec4(fin(c*l,t,d),1.);
}`, { u: { bandH: uH }, vs: 'attribute float lit; varying float vL; varying vec3 vW,vN; void main(){ vW=position; vN=normal; vL=lit; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }' }), 1);
    add(new T.PlaneGeometry(9000, 9000).rotateX(-Math.PI / 2), api.mat(`varying vec3 vW; uniform sampler2D hm;
float wave(vec2 q){ return noise(q*.35+time*.35)+.5*noise(q*.9-time*.5)+.25*noise(q*2.3+time*.7); }
void main(){
  vec3 v=vW-cameraPosition; float t=length(v); vec3 d=v/t; float e=.15+t*.004; vec2 p=vW.xz;
  float a=wave(p); vec3 n=normalize(vec3(-(wave(p+vec2(e,0.))-a)/e*.14,1.,-(wave(p+vec2(0.,e))-a)/e*.14)); n=normalize(mix(n,vec3(0,1,0),smoothstep(100.,1200.,t)*.8)); vec3 r=reflect(d,n); r.y=abs(r.y)+.01; r=normalize(r);
  vec2 uv=(p+${HALF}.)/${SIZE}.; float dep=max(abs(uv.x-.5),abs(uv.y-.5))>.498?34.:-texture2D(hm,uv).r;
  vec3 w=mix(vec3(.10,.42,.40),vec3(.012,.085,.13),smoothstep(0.,16.,dep)); w=mix(vec3(.45,.46,.33),w,smoothstep(0.,2.,dep));
  vec3 c=mix(w,sky(r),clamp(.03+.97*pow(1.-max(dot(-d,n),0.),5.),0.,1.)); c+=light*pow(max(dot(r,sun),0.),350.)*1.4;
  c+=vec3(.55,.5,.45)*smoothstep(.75,.95,noise(p*.8+time*.2)*.45+(1.-smoothstep(0.,1.6,dep+.35*sin(time*.8+p.x*.05)))*.65); gl_FragColor=vec4(fin(c,t,d),1.);
}`, { u: { hm: { value: hm } } }), 2);
  }
});
}
