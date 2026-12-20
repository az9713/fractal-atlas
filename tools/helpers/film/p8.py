f='worlds/test.cjs'; s=open(f).read()
a="if (poster) { await go(0, .7); await frames(3); fs.writeFileSync(path.join(__dirname, 'posters', id + '.jpg'), await snap());"
assert s.count(a)==1
b="if (poster) { const bare = v => p.evaluate(v => document.getElementById('stage').classList.toggle('photo', v), v); await go(0, .7); await bare(true); await frames(3); fs.writeFileSync(path.join(__dirname, 'posters', id + '.jpg'), await snap()); await bare(false);"
open(f,'w').write(s.replace(a,b))
