// Generates docs/TOPICS.md (justifications) from the roster and the plates themselves.
import fs from 'fs';
import path from 'path';
import vm from 'vm';
const root = path.dirname(new URL(import.meta.url).pathname);
const ctx = { window: {}, ATLAS: { topic: d => { ctx.found[d.id] = d; } }, found: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'src/roster.js'), 'utf8'), ctx);
for (const f of fs.readdirSync(path.join(root, 'topics')).filter(f => f.endsWith('.js'))) {
  try { vm.runInContext(fs.readFileSync(path.join(root, 'topics', f), 'utf8'), ctx); } catch (e) { console.error('skip', f, e.message); }
}
const R = ctx.window.ATLAS_ROSTER;
const strip = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').replace(/\|/g, '/').trim();
let out = `# Topic justifications\n\nWhy each of the 200 plates is in the atlas (100 research plates in domains 1–10, 100 everyday plates in rooms 11–20), what kind of claim it makes, and the dimension it is about. The status column follows the badge on each plate: theorem, conjecture, empirical, contested, speculative or mixed (parts of different kinds). Click a plate number to open it.\n\n`;
const counts = {};
for (const d of R) {
  const ev = d.d > 10;
  out += `## ${d.d}. ${ev ? 'Everyday wing: ' : ''}${d.name}\n\n${d.blurb}\n\n| Plate | Title | ${ev ? 'Is it fractal? | ' : ''}Status | Dimension | Why it is here |\n|---|---|${ev ? '---|' : ''}---|---|---|\n`;
  d.topics.forEach((t, i) => {
    const id = `${d.d}.${i + 1}`, p = ctx.found[id];
    const st = p ? p.status : 'missing'; counts[st] = (counts[st] || 0) + 1;
    const dim = p && p.dim ? (p.dim.approx ? '~' : '') + p.dim.value : 'none';
    out += `| [${id}](#t${d.d}-${i + 1}) | ${strip(p ? p.title : t[1])} | ${ev ? (p && p.verdict ? p.verdict.answer : '') + ' | ' : ''}${st} | ${dim} | ${strip(t[2])} |\n`;
  });
  out += '\n';
}
out += `## Status census\n\n` + Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([k, v]) => `- ${k}: ${v}`).join('\n') + '\n';
fs.writeFileSync(path.join(root, 'docs/TOPICS.md'), out);
console.log('TOPICS.md written', counts);
