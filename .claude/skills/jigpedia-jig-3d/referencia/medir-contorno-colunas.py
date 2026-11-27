import sys, numpy as np
from PIL import Image, ImageDraw
f,out,x0,x1,y0,y1,thr=sys.argv[1],sys.argv[2],*map(int,sys.argv[3:8])
a=np.array(Image.open(f).convert('RGB')).astype(float)
m=(a.min(axis=2)<thr)|((a.max(axis=2)-a.min(axis=2))>14)
o=Image.fromarray(a.astype(np.uint8)); d=ImageDraw.Draw(o)
res=[]
for x in range(x0,x1+1):
  col=m[y0:y1,x]; ys=np.nonzero(col)[0]
  if len(ys)==0: res.append(None); continue
  # maior trecho contínuo tolerando buracos de até 10px
  runs=[]; st=ys[0]; pr=ys[0]
  for y in ys[1:]:
    if y-pr>10: runs.append((st,pr)); st=y
    pr=y
  runs.append((st,pr)); r=max(runs,key=lambda r:r[1]-r[0])
  res.append((x,y0+r[0],y0+r[1])); d.point((x,y0+r[0]),fill=(255,0,0)); d.point((x,y0+r[1]),fill=(255,0,0))
o=o.resize((o.width*2,o.height*2)); o.save(out)
np.save(out+'.npy',np.array([r for r in res if r]))
