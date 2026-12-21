const n = 12, N = (1 << n) - 1, X = [0, 1], Y = [0, 0]; let h = 0;
for (let k = 1; k <= N; k++) { let m = k; while (m % 2 === 0) m /= 2; h = (h + (m % 4 === 1 ? 1 : 3)) % 4; X.push(X[k] + [1, 0, -1, 0][h]); Y.push(Y[k] + [0, 1, 0, -1][h]); }
const a = Math.min(...X), b = Math.min(...Y), span = Math.max(Math.max(...X) - a, Math.max(...Y) - b), out = [];
for (let e = 128; e >= 1 / 32; e /= 2) { const S = new Set(), q = Math.max(4, Math.ceil(4 / e)); for (let i = 0; i <= N; i++) for (let t = 0; t <= q; t++) { const x = X[i] + (X[i + 1] - X[i]) * t / q - a, y = Y[i] + (Y[i + 1] - Y[i]) * t / q - b; S.add(Math.floor(x / e + 1e-9) * 1e6 + Math.floor(y / e + 1e-9)); } out.push([e, S.size]); }
console.log(JSON.stringify({ span, out }));
