f='worlds/walk.js'; s=open(f).read()
a="  return { n, hops, size: length / n, length, pace, tall, kind: way.k, laid: true,"
assert s.count(a)==1
s=s.replace(a,"""  const most = 2.1 * length / n / pace, angle = (a, b) => Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));   // where "up" would swing round at once, for example at the end of a thin branch: spread the turn over the places around it
  for (let z = 0; z < 4; z++) for (let i = 1; i <= n; i++) if (angle(up[i - 1], up[i]) > most) {
    let c = 1, A, B, t; do { c++; A = Math.max(0, i - c); B = Math.min(n, i + c); t = angle(up[A], up[B]); } while (t > most * .9 * (B - A) && B - A < n);
    const a = up[A], b = up[B], d = Math.cos(t), v = t > 3.1 ? null : unit(b.map((x, j) => x - a[j] * d)), m = v || unit([a[1] - a[2], a[2] - a[0], a[0] - a[1]]) || [1, 0, 0]; for (let j = A + 1; j < B; j++) { const g = t * (j - A) / (B - A); up[j] = a.map((x, k) => x * Math.cos(g) + m[k] * Math.sin(g)); }
  }
"""+a)
open(f,'w').write(s)
