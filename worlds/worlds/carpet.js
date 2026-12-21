/* World 4.2: the quantum carpet. A particle starts in a narrow box in the middle of an infinite square well; the land is |ψ(x, τ)|, with the well across and time along. Same series as the atlas plate. */
{
const NX = 512, NT = 1024, L = 2 * NX, M = 511, WIDE = 256, LONG = 512, H = 1.6;        // x: 0..1 over WIDE metres, τ: 0..π over LONG metres, height H·|ψ|
const amp = new Float32Array((NX + 1) * NT), top = new Float32Array((NX + 1) * NT), tmp = new Float32Array((NX + 1) * NT);
const TIMES = { '1/2': [.5, 2], '1/3': [1 / 3, 3], '2/7': [2 / 7, 7], '√2 − 1': [Math.SQRT2 - 1, 0], 'golden': [(Math.sqrt(5) - 1) / 2, 0] };
function fft(re, im) {                                             // e^{+i}: S_j = Σ a_n e^{2πi nj/L}
  for (let i = 1, j = 0; i < L; i++) { let b = L >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (let s = 2; s <= L; s <<= 1) { const an = 2 * Math.PI / s, h = s >> 1; for (let k = 0; k < h; k++) { const wr = Math.cos(an * k), wi = Math.sin(an * k); for (let i = k; i < L; i += s) { const b = i + h, xr = re[b] * wr - im[b] * wi, xi = re[b] * wi + im[b] * wr; re[b] = re[i] - xr; im[b] = im[i] - xi; re[i] += xr; im[i] += xi; } } }
}
function weave(w) {                                                // ψ(x, τ) = Σ cₙ √2 sin(nπx) e^{−i n² τ}, box of width w at the middle, ∫|ψ|² = 1
  const c = new Float64Array(M + 1), a = .5 - w / 2, b = .5 + w / 2, re = new Float64Array(L), im = new Float64Array(L);
  for (let n = 1; n <= M; n++) c[n] = 2 * (Math.cos(n * Math.PI * a) - Math.cos(n * Math.PI * b)) / (n * Math.PI * Math.sqrt(w));
  for (let r = 0; r < NT; r++) {
    const tau = r / (NT - 1) * Math.PI; re.fill(0); im.fill(0);
    for (let n = 1; n <= M; n++) { re[n] = c[n] * Math.cos(n * n * tau); im[n] = -c[n] * Math.sin(n * n * tau); }
    fft(re, im);
    for (let j = 0; j <= NX; j++) { const k = (L - j) % L, ar = re[j] - re[k], ai = im[j] - im[k]; amp[r * (NX + 1) + j] = j === 0 || j === NX ? 0 : Math.hypot(ar, ai) / 2; }
  }
}
const X = j => (j / NX - .5) * WIDE, Z = r => (r / (NT - 1) - .5) * LONG, markZ = P => { const f = TIMES[P.mark][0], g = f > .5 ? 1 - f : f; return Z(g / .5 * (NT - 1)); };
const uMark = { value: 0 }; let geo;
function soles(R) {                                               // the ground for the feet: the highest point within R cells, so a large foot stands on the tips of the spikes
  const W1 = NX + 1; for (let r = 0; r < NT; r++) for (let j = 0; j < W1; j++) { let m = 0; for (let d = -R; d <= R; d++) { const q = j + d; if (q >= 0 && q < W1) m = Math.max(m, amp[r * W1 + q]); } tmp[r * W1 + j] = m; }
  for (let r = 0; r < NT; r++) for (let j = 0; j < W1; j++) { let m = 0; for (let d = -R; d <= R; d++) { const q = r + d; if (q >= 0 && q < NT) m = Math.max(m, tmp[q * W1 + j]); } top[r * W1 + j] = m; }
}
function fill(P) { weave(P.w); soles(2); const pos = geo.attributes.position.array; for (let r = 0, k = 0; r < NT; r++) for (let j = 0; j <= NX; j++) { pos[k++] = X(j); pos[k++] = H * amp[r * (NX + 1) + j]; pos[k++] = Z(r); } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere(); uMark.value = markZ(P); }
WORLD({
  id: 'quantum-carpet', group: 'Physics and matter',
  title: 'A quantum carpet', plate: ['4.2', 't4-2', 'Quantum carpets: fractals in time'],
  line: 'Walk forward in time over the landscape of a quantum particle.',
  text: 'A particle starts in a narrow box in the middle of a well with hard walls. Across the land runs the well; along it runs time. The height shows |ψ|, how strongly the particle is present there (the square root of the probability). At simple fractions of the revival time the wave is a few copies of the box; at other times its graph is a fractal curve of dimension 3/2. The land is computed exactly from 511 waves, so the finest ripples stop at about a metre. The walker is a giant, 4 m tall, whose feet rest on the tips of the ripples.',
  P: { w: .1, mark: '1/3' }, controls: [{ n: 'Box width', k: 'w', min: .05, max: .3, st: .05, slow: true }, { n: 'Mark a time', k: 'mark', opts: Object.keys(TIMES) }],
  live(P) { const [f, q] = TIMES[P.mark], t = f > .5 ? `${f.toFixed(3)} (shown at ${(1 - f).toFixed(3)}, its mirror)` : f.toFixed(3); return q ? `The glowing line is t = ${P.mark} of the revival time: there the wave is ${q} copies of the box.` : `The glowing line is t = ${t} of the revival time: no finite number of copies, and the graph of Re ψ has dimension 3/2.`; },
  range: 280, unit: 1, lowGaze: true,                                // the pattern lies on the ground: the walker looks a little down
  sky: { ...SKY.night, sun: [.35, .5, -.8], light: [1.15, 1.05, 1.25], amb: [.30, .32, .48], fog: .0011, stars: 1 },
  start: () => ({ p: [34, 0, -238], l: [Math.PI + .25, .02] }),
  floor: () => { const p = []; for (let z = -238; z <= 238; z += 14) p.push([30 + 26 * Math.sin((z + 238) / 62), 0, z]); return p; },
  height(x, z) { const u = (x / WIDE + .5) * NX, v = (z / LONG + .5) * (NT - 1); if (u <= 0 || u >= NX || v < 0 || v > NT - 1) return 0; const j = Math.min(u | 0, NX - 1), r = Math.min(v | 0, NT - 2), a = u - j, b = v - r, k = r * (NX + 1) + j; return H * mix(mix(top[k], top[k + 1], a), mix(top[k + NX + 1], top[k + NX + 2], a), b); },
  change(k, P, api) { if (k === 'mark') { uMark.value = markZ(P); return; } fill(P); if (!api.flying) api.me.y = this.height(api.me.x, api.me.z) + api.EYE; },
  build(scene, api, P) {
    const add = (g, m, o) => { const a = new T.Mesh(g, m); a.renderOrder = o; a.frustumCulled = false; scene.add(a); return a; };
    geo = new T.BufferGeometry(); const W1 = NX + 1, idx = new Uint32Array(NX * (NT - 1) * 6); for (let r = 0, k = 0; r < NT - 1; r++) for (let j = 0; j < NX; j++) { const a = r * W1 + j; idx[k++] = a; idx[k++] = a + W1; idx[k++] = a + 1; idx[k++] = a + 1; idx[k++] = a + W1; idx[k++] = a + W1 + 1; }
    geo.setAttribute('position', new T.BufferAttribute(new Float32Array(W1 * NT * 3), 3)); geo.setIndex(new T.BufferAttribute(idx, 1)); fill(P);
    add(new T.SphereGeometry(2000, 24, 16), api.mat('varying vec3 vW; void main(){ vec3 d=normalize(vW-cameraPosition); gl_FragColor=vec4(fin(skyFull(d),0.,d),1.); }', { side: T.BackSide, dw: false, dt: false }), 0);
    add(geo, api.mat(`varying vec3 vW,vN; uniform float mark;
void main(){
  vec3 v=vW-cameraPosition; float t=length(v); vec3 d=v/t, n=normalize(vN); if(!gl_FrontFacing) n=-n; float a=vW.y/${H.toFixed(2)};
  vec3 c=mix(vec3(.03,.04,.14),vec3(.04,.30,.50),smoothstep(.05,.8,a)); c=mix(c,vec3(.10,.62,.66),smoothstep(.8,1.4,a)); c=mix(c,vec3(.95,.66,.22),smoothstep(1.4,2.4,a)); c=mix(c,vec3(1.,.9,.7),smoothstep(3.,4.5,a));
  vec3 l=light*max(dot(n,sun),0.)*.55+amb*(.45+.35*n.y);
  float m=abs(vW.z-mark); c=c*l+c*(.12+.22*a)*.7+vec3(1.,.3,.62)*(smoothstep(1.8,.3,m)*1.6+smoothstep(10.,0.,m)*.15);
  c*=1.-.25*(1.-smoothstep(0.,.25,a))*noise(vW.xz*3.);
  gl_FragColor=vec4(fin(c,t,d),1.);
}`, { u: { mark: uMark }, side: T.DoubleSide, vs: 'varying vec3 vW,vN; void main(){ vW=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }' }), 1);
    add(new T.PlaneGeometry(4000, 4000).rotateX(-Math.PI / 2).translate(0, -.02, 0), api.mat(`varying vec3 vW;
void main(){ vec3 v=vW-cameraPosition; float t=length(v); vec3 d=v/t; vec2 g=abs(fract(vW.xz/32.)-.5); float line=smoothstep(.49,.5,max(g.x,g.y));
  vec3 c=vec3(.02,.025,.06)+vec3(.05,.08,.16)*line; gl_FragColor=vec4(fin(c,t,d),1.); }`), 2);
    const wall = api.mat(`varying vec3 vW;
void main(){ vec3 v=vW-cameraPosition; float t=length(v); vec3 d=v/t; float k=smoothstep(12.,0.,vW.y);
  gl_FragColor=vec4(fin(vec3(.45,.35,1.)*(.25+.75*k),t,d),.16+.2*k); }`, { side: T.DoubleSide, dw: false }); wall.transparent = true;
    for (const s of [-1, 1]) add(new T.PlaneGeometry(LONG, 12).rotateY(Math.PI / 2).translate(s * WIDE / 2, 6, 0), wall, 3);
  }
});
}
