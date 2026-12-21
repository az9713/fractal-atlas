/* World 12.2: frost on a window. Ice grows on the pane by diffusion-limited aggregation: random walkers wander in and freeze where they touch the ice, on the triangular lattice of the ice crystal, with the noise reduction of the atlas plate (a cell freezes only after m walkers have hit it). Each cell of ice is a hexagonal pillar; the oldest ice, near the seed, is the thickest. The visitor walks along the top of one branch. */
{
const S = 1.2, R = 200;                                            // S metres between two cells of the lattice; growth stops when the ice reaches R cells from the seed
let F = null, mesh = null;
function grow(m, hex, seed) {                                      // as on the plate; a coarse map of distances to the ice lets a walker far from it jump in one step
  let s = seed >>> 0 || 1; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const B = 4, DM = 12, G = (2 * R + 48 + B - 1) & ~(B - 1), C = G >> 1, NB = G / B, occ = new Uint8Array(G * G), hit = new Uint8Array(G * G), par = new Int32Array(G * G).fill(-1), dep = new Uint16Array(G * G), ord = [], dist = new Uint8Array(NB * NB).fill(DM);
  const nb = hex ? [[1, 0], [-1, 0], [0, 1], [0, -1], [1, -1], [-1, 1]] : [[1, 0], [-1, 0], [0, 1], [0, -1]], nn = nb.length, off = nb.map(([a, b]) => a + b * G);
  const X = (i, j) => hex ? i + j / 2 : i, Y = (i, j) => hex ? j * .8660254 : j;
  const put = (id, p) => { occ[id] = 1; par[id] = p; dep[id] = p < 0 ? 0 : dep[p] + 1; ord.push(id); const bi = (id % G) / B | 0, bj = (id / G | 0) / B | 0;
    for (let dj = -DM; dj <= DM; dj++) for (let di = -DM; di <= DM; di++) { const a = bi + di, b = bj + dj; if (a < 0 || b < 0 || a >= NB || b >= NB) continue; const d = Math.max(Math.abs(di), Math.abs(dj)), k = b * NB + a; if (d < dist[k]) dist[k] = d; } };
  put(C * G + C, -1); let rmax = 1, walkers = 0;
  while (rmax < R) {
    const R0 = rmax + 5, a = rnd() * 6.2832, x = R0 * Math.cos(a), y = R0 * Math.sin(a); let j = Math.round(hex ? y / .8660254 : y), i = Math.round(hex ? x - j / 2 : x); walkers++;
    for (;;) {
      const r = Math.hypot(X(i, j), Y(i, j)); if (r > 2 * R0 + 20) break;
      let L; if (r > rmax + 3) L = Math.max(1, Math.floor((r - rmax - 2) * .85)); else { const d = dist[((j + C) / B | 0) * NB + ((i + C) / B | 0)]; L = d > 1 ? (d - 1) * B - 1 : 1; }   // no ice is nearer than L steps
      const k = nb[(rnd() * nn) | 0]; i += k[0] * L; j += k[1] * L; if (L > 1) continue;
      const id = (j + C) * G + i + C; if (occ[id]) { i -= k[0]; j -= k[1]; continue; }
      let t = -1; for (let q = 0; q < nn; q++) if (occ[id + off[q]]) { t = id + off[q]; break; }
      if (t >= 0) { if (++hit[id] >= m) { put(id, t); const rr = Math.hypot(X(i, j), Y(i, j)); if (rr > rmax) rmax = rr; } break; }   // a hit: the walker is absorbed; the cell freezes at its m-th hit
    }
  }
  let top = 0; for (const id of ord) top = Math.max(top, dep[id]);
  const xs = [], ys = [], P = ord.map(id => { const i = id % G - C, j = (id / G | 0) - C; return [X(i, j), Y(i, j)]; });   // mass inside radius r, as on the plate
  for (let k = 0; k < 12; k++) { const r = 4 * Math.pow(rmax * .6 / 4, k / 11); let c = 0; for (const p of P) if (p[0] * p[0] + p[1] * p[1] <= r * r) c++; xs.push(Math.log(r)); ys.push(Math.log(c)); }
  const n = xs.length, mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n; let A = 0, Bb = 0; xs.forEach((x, q) => { A += (x - mx) * (ys[q] - my); Bb += (x - mx) ** 2; });
  return { G, C, occ, par, dep, ord, top, walkers, hex, X, Y, D: A / Bb };
}
const tall = (f, id) => .3 + 1.5 * Math.pow(1 - f.dep[id] / f.top, 1.3);   // metres: the oldest ice is the thickest
const wxz = (f, id) => { const i = id % f.G - f.C, j = (id / f.G | 0) - f.C; return [f.X(i, j) * S, -f.Y(i, j) * S]; };
function cellAt(x, z) {                                            // the lattice cell whose pillar holds (x, z), or −1
  if (!F) return -1; const f = F, u = x / S, v = -z / S; let best = -1, bd = 1e9;
  const J = f.hex ? Math.floor(v / .8660254) : Math.floor(v);
  for (let j = J; j <= J + 1; j++) { const I = Math.floor(f.hex ? u - j / 2 : u); for (let i = I; i <= I + 1; i++) { const d = (f.X(i, j) - u) ** 2 + (f.Y(i, j) - v) ** 2; if (d < bd) { bd = d; best = (j + f.C) * f.G + i + f.C; } } }
  return best >= 0 && best < f.occ.length && f.occ[best] ? best : -1;
}
function ice(P) {                                                  // one pillar for each cell of ice: the Voronoi cell of the lattice, a hexagon (or a square)
  F = grow(Math.round(P.m), !P.lat.startsWith('square'), P.seed); const f = F, K = f.hex ? 6 : 4, rr = (f.hex ? 1 / Math.sqrt(3) : Math.SQRT1_2) * S * .995, a0 = f.hex ? Math.PI / 6 : Math.PI / 4, M = f.ord.length;
  const VC = K + 4 * K, pos = new Float32Array(M * VC * 3), nor = new Float32Array(M * VC * 3), age = new Float32Array(M * VC), hgt = new Float32Array(M * VC), idx = new Uint32Array(M * ((K - 2) * 3 + K * 6)); let v = 0, q = 0;
  const cs = [], sn = []; for (let k = 0; k <= K; k++) { cs.push(Math.cos(a0 + k * 2 * Math.PI / K)); sn.push(Math.sin(a0 + k * 2 * Math.PI / K)); }
  f.ord.forEach((id, n) => {
    const [cx, cz] = wxz(f, id), h = tall(f, id) + (n & 1) * .003, g = n / M;   // every second pillar is 3 mm higher: no two tops in one plane
    const vert = (x, y, z, nx, ny, nz) => { pos[v * 3] = x; pos[v * 3 + 1] = y; pos[v * 3 + 2] = z; nor[v * 3] = nx; nor[v * 3 + 1] = ny; nor[v * 3 + 2] = nz; age[v] = g; hgt[v] = h; return v++; };
    const t0 = v; for (let k = 0; k < K; k++) vert(cx + rr * cs[k], h, cz - rr * sn[k], 0, 1, 0);
    for (let k = 1; k < K - 1; k++) { idx[q++] = t0; idx[q++] = t0 + k; idx[q++] = t0 + k + 1; }
    for (let k = 0; k < K; k++) { const nx = Math.cos(a0 + (k + .5) * 2 * Math.PI / K), nz = -Math.sin(a0 + (k + .5) * 2 * Math.PI / K), x0 = cx + rr * cs[k], z0 = cz - rr * sn[k], x1 = cx + rr * cs[k + 1], z1 = cz - rr * sn[k + 1];
      const b = vert(x0, 0, z0, nx, 0, nz); vert(x1, 0, z1, nx, 0, nz); vert(x1, h, z1, nx, 0, nz); vert(x0, h, z0, nx, 0, nz); idx[q++] = b; idx[q++] = b + 2; idx[q++] = b + 1; idx[q++] = b; idx[q++] = b + 3; idx[q++] = b + 2; }
  });
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.BufferAttribute(nor, 3)); geo.setAttribute('age', new T.BufferAttribute(age, 1)); geo.setAttribute('tall', new T.BufferAttribute(hgt, 1)); geo.setIndex(new T.BufferAttribute(idx, 1)); geo.computeBoundingSphere(); return geo;
}
const branch = () => {                                             // from the seed out along the longest branch, at most 240 cells: every step goes to a touching cell
  const f = F; let tip = f.ord[0]; for (const id of f.ord) if (f.dep[id] > f.dep[tip]) tip = id;
  const p = []; for (let id = tip; id >= 0; id = f.par[id]) p.push(id); p.reverse(); return p.slice(0, 240);
};
WORLD({
  id: 'frost', group: 'Earth and sky',
  title: 'Frost on a window', plate: ['12.2', 't12-2', 'Frost ferns on a window'],
  line: 'Walk along a feather of frost that grew on a cold pane, one walker at a time.',
  text: 'Water vapour wanders through the cold air and freezes where it touches the ice, so the tips, which it meets first, grow fastest. This world grows ice in that way on the six directions of an ice crystal, as the atlas plate does. With noise reduction 1 the growth is plain diffusion-limited aggregation: wispy branches of dimension about 1.71 on a plane, a value from simulations, not a proof. With more noise reduction, a cell freezes only after many hits, and the ice grows into straight feathers with side branches at fixed angles, like real frost. For such feathers the dimension is no longer one fixed number: it changes with the noise reduction and with the size, though over this pane it still measures near 1.7. Nobody has measured a fractal dimension for real window frost, so this world is a model. Each cell is a pillar of ice as wide as you are tall; the oldest ice, near the seed, is the thickest.',
  P: { m: 6, lat: 'six directions (ice)', seed: 7 },
  controls: [{ n: 'Noise reduction', k: 'm', min: 1, max: 8, st: 1, slow: true }, { n: 'Crystal', k: 'lat', opts: ['six directions (ice)', 'square (four directions)'] }, { b: 'New frost', k: 'seed', set: () => Math.random() * 1e9 | 0 }],
  live(P) { return F ? `${F.ord.length.toLocaleString('en')} cells of ice from ${F.walkers.toLocaleString('en')} walkers; noise reduction ${Math.round(P.m)}${Math.round(P.m) === 1 ? ' (plain DLA)' : ''}. On this pane the mass inside a radius r grows as r to the power ${F.D.toFixed(2)}; large simulations of plain DLA give about 1.71.` : ''; },
  range: 900, unit: 1, lowGaze: true,                               // the frost lies on the pane: the walker looks a little down
  sky: { ...SKY.cold, sun: [.25, .22, -.94], a: [.96, .78, .62], b: [.58, .66, .80], c: [.18, .30, .52], light: [1.7, 1.45, 1.2], amb: [.42, .52, .70], fog: .00032, clouds: .2 },
  start: () => { if (!F) F = grow(6, true, 7); const b = branch(), [x0, z0] = wxz(F, b[0]), [x1, z1] = wxz(F, b[6]); return { p: [x0, 0, z0], l: [Math.atan2(-(x1 - x0), -(z1 - z0)), -.12] }; },
  floor: () => { if (!F) F = grow(6, true, 7); return branch().map(id => { const [x, z] = wxz(F, id); return [x, 0, z]; }); },
  height(x, z) { const id = cellAt(x, z); return id < 0 ? 0 : tall(F, id); },
  change(k, P, api) { const g = ice(P); mesh.geometry.dispose(); mesh.geometry = g; if (!api.flying) api.me.y = this.height(api.me.x, api.me.z) + api.EYE; },
  build(scene, api, P) {
    const add = (g, m, o) => { const a = new T.Mesh(g, m); a.renderOrder = o; a.frustumCulled = false; scene.add(a); return a; };
    add(new T.SphereGeometry(2400, 24, 16), api.mat('varying vec3 vW; void main(){ vec3 d=normalize(vW-cameraPosition); gl_FragColor=vec4(fin(skyFull(d),0.,d),1.); }', { side: T.BackSide, dw: false, dt: false }), 0);
    mesh = add(ice(P), api.mat(`varying vec3 vW,vN; varying float vA,vH;
void main(){
  vec3 v=vW-cameraPosition; float t=length(v); vec3 d=v/t, n=normalize(vN);
  float up=vW.y/max(vH,.01), fr=pow(1.-max(dot(-d,n),0.),3.);
  vec3 deep=mix(vec3(.02,.20,.36),vec3(.20,.55,.75),up*up), c=n.y>.5?mix(vec3(.30,.56,.74),vec3(.66,.84,.95),smoothstep(.3,1.7,vH)):deep;
  c*=.9+.1*noise(vW.xz*2.3+vW.y*3.1);
  float back=pow(max(dot(d,sun),0.),6.), thin=1.-smoothstep(.4,2.6,vH);
  vec3 l=light*max(dot(n,sun),0.)*.38+amb*(.45+.3*n.y);
  c=c*l+light*vec3(.55,.80,1.)*back*(.25+.75*thin)*.8+vec3(.7,.85,1.)*fr*.35;
  float g=step(.985,noise(vW.xz*9.+floor(vW.y*6.)))*max(dot(reflect(d,n),sun),0.); c+=light*g*1.5;   // glints
  gl_FragColor=vec4(fin(c,t,d),1.);
}`, { vs: 'attribute float age,tall; varying vec3 vW,vN; varying float vA,vH; void main(){ vW=position; vN=normal; vA=age; vH=tall; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }' }), 1);
    add(new T.PlaneGeometry(6000, 6000).rotateX(-Math.PI / 2), api.mat(`varying vec3 vW;
void main(){ vec3 v=vW-cameraPosition; float t=length(v); vec3 d=v/t, r=reflect(d,vec3(0,1,0));
  float dew=smoothstep(.6,.85,noise(vW.xz*2.9))*.5+smoothstep(.7,.9,noise(vW.xz*7.3+7.))*.5;
  vec3 c=vec3(.025,.04,.07)+skyFull(r)*(.10+.25*pow(1.-max(-d.y,0.),4.)); c=mix(c,vec3(.55,.62,.70)*(amb+light*.2),dew*.18);
  gl_FragColor=vec4(fin(c,t,d),1.); }`), 2);
  }
});
}
