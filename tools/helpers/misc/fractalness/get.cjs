const { chromium } = require(process.env.PW), path = require('path'), fs = require('fs'), vm = require('vm');
(async () => { const b = await chromium.launch({ channel: 'chrome', headless: true }); const p = await b.newPage();
 await p.goto('file://' + path.resolve('worlds/index.html')); await p.waitForFunction(() => typeof WORLDS !== "undefined" && Object.keys(WORLDS).length > 70);
 const W = await p.evaluate(() => Object.values(WORLDS).map(w => ({ id: w.id, group: w.group, title: w.title, plate: w.plate && w.plate[0], text: w.text, line: w.line, controls: (w.controls || []).map(c => c.n) })));
 await b.close();
 const T = {}; global.ATLAS = { topic: o => T[o.id] = o }; for (const f of fs.readdirSync('source/topics')) if (f.endsWith('.js')) vm.runInThisContext(fs.readFileSync('source/topics/' + f, 'utf8'));
 const notes = fs.readFileSync('docs/fractal-worlds.html', 'utf8'), rows = {}; for (const r of notes.split('<tr>')) { const m = r.match(/^<td><a href="\.\.\/worlds\/#([a-z0-9-]+)">/); if (m) { const td = r.split('<td>').slice(1).map(x => x.replace(/<\/td>[\s\S]*$/, '')); rows[m[1]] = td.slice(1); } }
 const out = W.map(w => { const t = T[w.plate] || {}; return { ...w, ptitle: t.title, ans: t.verdict && t.verdict.answer, vtext: t.verdict && t.verdict.text, status: t.status, snote: t.statusNote, dim: t.dim && t.dim.value, dtext: t.dim && t.dim.text, claim: t.sections && t.sections.claim, row: rows[w.id] }; });
 fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1)); console.log(out.length, 'worlds,', out.filter(o => o.row).length, 'with notes rows; no row:', out.filter(o => !o.row).map(o => o.id).join(' '));
})();
