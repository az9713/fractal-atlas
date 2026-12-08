const { chromium } = require('playwright');
const url = 'file://' + require('path').resolve(__dirname, '..', 'index.html');
const views = ['', '#everyday', '#d11', '#d14', '#d16', '#d20', '#d3', '#index', '#ladder', '#plan', '#journey', '#topics', '#t14-1', '#t3-2', '#t18-1', '#t9-3'];
(async () => {
  const b = await chromium.launch(); const out = {};
  for (const scheme of ['dark', 'light']) {
    const p = await b.newPage({ colorScheme: scheme, viewport: { width: 1300, height: 900 } });
    await p.goto(url); await p.waitForTimeout(800);
    for (const v of views) {
      await p.evaluate(h => { location.hash = h; }, v); await p.waitForTimeout(500);
      const bad = await p.evaluate(() => {
        const parse = s => { const c = document.createElement('canvas').getContext('2d'); c.fillStyle = '#000'; c.fillStyle = s; const cv = document.createElement('canvas'); cv.width = cv.height = 1; const x = cv.getContext('2d'); x.fillStyle = s; x.fillRect(0, 0, 1, 1); const d = x.getImageData(0, 0, 1, 1).data; const m = s.match(/[\d.]+(?=\))/); let a = 1; const am = s.match(/\/\s*([\d.]+)\)|rgba\([^)]*,\s*([\d.]+)\)/); if (am) a = parseFloat(am[1] || am[2]); if (s === 'transparent' || s === 'rgba(0, 0, 0, 0)') a = 0; return [d[0], d[1], d[2], a]; };
        const L = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
        const bgOf = el => { const layers = []; for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c[3] > 0) { layers.push(c); if (c[3] >= 1) break; } } let r = layers.length && layers[layers.length - 1][3] >= 1 ? layers.pop() : [255, 255, 255, 1]; for (let i = layers.length - 1; i >= 0; i--) { const c = layers[i]; r = [0, 1, 2].map(k => c[k] * c[3] + r[k] * (1 - c[3])); } return r; };
        const res = [];
        document.querySelectorAll('body *').forEach(el => {
          if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') return;
          const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()); if (!own) return;
          const cs = getComputedStyle(el); const fg = parse(cs.color); const bg = bgOf(el);
          const f = [0, 1, 2].map(k => fg[k] * fg[3] + bg[k] * (1 - fg[3]));
          const a = L(f), bb = L(bg); const r = (Math.max(a, bb) + .05) / (Math.min(a, bb) + .05);
          const big = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.6 && +cs.fontWeight >= 700);
          if (r < (big ? 3 : 4.5)) res.push(`${r.toFixed(2)} ${el.tagName.toLowerCase()}.${el.className} "${el.textContent.trim().slice(0, 40)}"`);
        });
        return [...new Set(res)];
      });
      if (bad.length) out[scheme + ' ' + (v || 'home')] = bad.slice(0, 12).concat(bad.length > 12 ? [`...+${bad.length - 12}`] : []);
    }
  }
  console.log(JSON.stringify(out, null, 1)); await b.close();
})();
