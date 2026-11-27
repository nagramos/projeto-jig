import sys, json, numpy as np
r=np.load(sys.argv[1]); xa,xb=int(sys.argv[2]),int(sys.argv[3])
r=r[(r[:,0]>=xa)&(r[:,0]<=xb)].astype(float)
# região preenchida
P=np.concatenate([np.stack([np.full(int(round(b-a))+1,x),np.linspace(a,b,int(round(b-a))+1)],1) for x,a,b in r])
c=P.mean(0); _,_,Vt=np.linalg.svd(P-c,full_matrices=False); ax=Vt[0]
if ax[0]>0: ax=-ax
nrm=np.array([-ax[1],ax[0]]);
if nrm[1]>0: nrm=-nrm
t=(P-c)@ax; s=(P-c)@nrm; L=t.max()-t.min()
# índice 0 = cauda: t cresce para a cabeça
b=np.linspace(t.min(),t.max(),65); top=[];bot=[]
for i in range(64):
  sel=(t>=b[i])&(t<b[i+1]); top.append(s[sel].max()); bot.append(s[sel].min())
k=np.ones(5)/5
sm=lambda v: np.convolve(np.pad(np.array(v)/L,2,mode='edge'),k,'valid')
top,bot=sm(top),sm(bot)
print('altura max / L', (top-bot).max(), 'em t', np.argmax(top-bot)/63, 'L px', L, 'ang', np.degrees(np.arctan2(ax[1],-ax[0])))
json.dump({'top':[round(x,4) for x in top],'bot':[round(x,4) for x in bot]},open(sys.argv[4],'w'))
