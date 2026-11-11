# Logos dos fabricantes sem logo: baixa até 4 candidatos por marca em /tmp (ver res.json) para escolher a mão.
# Uso: python3 -I ferramentas/logos/candidatos.py [id-da-marca ...]  (rodar de uma pasta de trabalho vazia, ex.: /tmp/logos)
# Depois copie o arquivo escolhido para public/images/manufacturers/<id>/logo.<ext> e grave logo, logoBg (light|dark) e logoSource no JSON do fabricante.
# Logo branco/claro: logoBg = dark (fundo azul-escuro no cartão).
import json,glob,re,subprocess,os,sys,html
from urllib.parse import urljoin,urlparse
from concurrent.futures import ThreadPoolExecutor
def curl(u,out=None,t=25):
    a=['curl','-sSL','--max-time',str(t),'-w','\n%{http_code}']
    if out: a=['curl','-sSL','--max-time',str(t),'-o',out,'-w','%{http_code}']
    r=subprocess.run(a+[u],capture_output=True,timeout=t+10)
    if out: return r.stdout.decode().strip()
    b=r.stdout; return b.rsplit(b'\n',1)[-1].decode(errors='ignore'), b.rsplit(b'\n',1)[0].decode('utf-8',errors='ignore')
def cands(base,body):
    c=[]
    for m in re.finditer(r'<img[^>]+>',body,flags=re.I):
        tag=m.group(0); src=re.search(r'(?:data-src|src)="([^"]+)"',tag)
        if not src: continue
        s=src.group(1)
        if s.startswith('data:'): continue
        score=0
        if re.search(r'logo',tag,re.I): score+=3
        if re.search(r'header|brand|site-?title|sitetitle|main-?logo',tag,re.I): score+=1
        if re.search(r'\.(svg|png|webp)(\?|$)',s,re.I): score+=1
        if re.search(r'footer|sns|banner|slide|icon-|flag|payment',tag,re.I): score-=3
        if score>=3: c.append((score,urljoin(base,html.unescape(s))))
    c.sort(key=lambda x:-x[0]); out=[]
    for _,u in c:
        if u not in out: out.append(u)
    for m in re.finditer(r'<link[^>]+rel="(?:apple-touch-icon|icon|shortcut icon)[^"]*"[^>]*>',body,flags=re.I):
        h=re.search(r'href="([^"]+)"',m.group(0))
        if h: out.append(urljoin(base,html.unescape(h.group(1))))
    o=re.search(r'og:image"[^>]*content="([^"]+)"',body)
    if o: out.append(urljoin(base,html.unescape(o.group(1))))
    seen=[];
    for u in out:
        if u not in seen: seen.append(u)
    return seen[:4]
def run(d):
    i=d['id']; site=(d.get('links') or {}).get('website') or d.get('website')
    r={'id':i,'site':site,'files':[]}
    if not site: r['err']='sem_site'; return r
    code,body=curl(site)
    r['code']=code
    if not code.startswith('2') or not body: r['err']='nao_abriu'; return r
    os.makedirs(i,exist_ok=True)
    for n,u in enumerate(cands(site,body)):
        ext=(re.search(r'\.(svg|png|jpe?g|webp|gif|ico)(\?|$)',u,re.I) or [None,'img'])[1].lower()
        f=f'{i}/c{n}.{ext}'; c=curl(u,f,20)
        if c.startswith('2') and os.path.exists(f) and os.path.getsize(f)>200: r['files'].append((f,u))
        else:
            if os.path.exists(f): os.remove(f)
    return r
ids=sys.argv[1:]
rows=[json.load(open(f)) for f in sorted(glob.glob('/home/user/projeto-jig/data/manufacturers/*.json'))]
rows=[d for d in rows if (not d.get('logo')) and (not ids or d['id'] in ids)]
with ThreadPoolExecutor(8) as ex: res=list(ex.map(run,rows))
old={}
if os.path.exists('res.json'): old={x['id']:x for x in json.load(open('res.json'))}
for x in res: old[x['id']]=x
json.dump(list(old.values()),open('res.json','w'),ensure_ascii=False,indent=1)
print({'ok':sum(1 for x in res if x['files']),'sem_candidato':[x['id'] for x in res if not x['files'] and 'err' not in x],'nao_abriu':[x['id'] for x in res if x.get('err')]})
