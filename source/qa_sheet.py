import sys
from PIL import Image, ImageDraw
out = sys.argv[1]; items = sys.argv[2:]
W = 520; rows = []
for it in items:
    i, c = it.split(':')
    a = Image.open(f'qa/pairs/{i}_{c}_a.png'); b = Image.open(f'qa/pairs/{i}_{c}_b.png')
    h = int(a.height * W / a.width); a = a.resize((W, h)); b = b.resize((W, h))
    r = Image.new('RGB', (2 * W + 10, h + 18), 'white'); r.paste(a, (0, 18)); r.paste(b, (W + 10, 18))
    ImageDraw.Draw(r).text((4, 3), f'{it}  default | moved', fill='black'); rows.append(r)
H = sum(r.height for r in rows); s = Image.new('RGB', (2 * W + 10, H), 'white'); y = 0
for r in rows:
    s.paste(r, (0, y)); y += r.height
s.save(out)
