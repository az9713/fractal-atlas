import os as _os;ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'../../..'));SCR=_os.environ.get('S',_os.path.join(_os.environ.get('TMPDIR','/tmp'),'atlas'))
import sys,os
from PIL import Image,ImageDraw
d=SCR+'/film/p/'; out=sys.argv[1]; ids=sys.argv[2:]; w,h=384,240
im=Image.new('RGB',(w*5,h*len(ids)))
for r,i in enumerate(ids):
    for k in range(5):
        f=f'{d}p-{i}-{k}.jpg'
        if os.path.exists(f): im.paste(Image.open(f).resize((w,h)),(k*w,r*h))
    ImageDraw.Draw(im).text((6,r*h+h-14),i,fill='yellow')
im.save(out,quality=80)
