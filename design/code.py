from PIL import Image,ImageFont,ImageDraw
from pygments import lex
from pygments.lexers import JavascriptLexer
from pygments.token import Token as T
im=Image.new("RGB",(1920,1072),'#10172b');d=ImageDraw.Draw(im);f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',24)
colors=[(T.Keyword,'#ca99ff'),(T.Number,'#f8b461'),(T.String,'#95ecb8'),(T.Name,'#8dcfff'),(T.Operator,'#ff93b9')]
lines=open('public/sky/effect.js').read().splitlines()
lines=[s for s in lines if s.strip() and len(s)>40]
for j in range(31):
 x=20; y=j*36-7
 d.text((x,y),str(j+10),fill='#788eaa',font=f)
 x+=76
 for tt,v in lex(lines[j%len(lines)],JavascriptLexer()):
  d.text((x,y),v,font=f,fill=next((c for t,c in colors if tt in t),'#f2f5ff'))
  x+=d.textlength(v.replace(chr(10),''),font=f)
im.save('public/sky/source.webp',quality=84)
im.resize((1152,643)).save('public/sky/source-small.webp',quality=78)
