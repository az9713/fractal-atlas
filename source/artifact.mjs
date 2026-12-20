// node source/artifact.mjs <new folder> [public address]   Collects the files for a Claude artifact: the atlas and the 3D worlds, without the 200 standalone plates (one upload takes 256 files).
// The public address goes into the copied links, because a page inside claude.ai sees only the address of its own frame.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const [out, link] = process.argv.slice(2), root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'); if (!out || fs.existsSync(out)) throw Error('Give the name of a folder that does not exist yet.'); if (link && !/^https:\/\/claude\.ai\/[\w\/-]+$/.test(link)) throw Error('The public address must be a claude.ai address.');
const ls = (d, re) => fs.readdirSync(path.join(root, d)).filter(f => re.test(f)).map(f => d + '/' + f);
const files = ['index.html', 'LICENSE.txt', 'assets/hero.jpg', 'assets/share.jpg', 'worlds/index.html', ...['link', 'trails', 'films', 'walk', 'walks', 'sound', 'kit', 'measure', 'engine'].map(f => `worlds/${f}.js`), ...ls('worlds/worlds', /\.js$/), ...ls('worlds/posters', /\.jpg$/)];
for (const f of files) { const to = path.join(out, f); fs.mkdirSync(path.dirname(to), { recursive: true }); const from = path.join(root, f === 'LICENSE.txt' ? 'LICENSE' : f);
  if (link && f.endsWith('.html')) fs.writeFileSync(to, fs.readFileSync(from, 'utf8').replace('<body>', () => `<body><script>window.ATLAS_LINK=${JSON.stringify(link)}</script>`)); else fs.copyFileSync(from, to); }
console.log(files.length, 'files');
