# Extrai dados do lote internacional 02 das páginas oficiais (HTML salvo em /tmp/claude-0/i2) para internacional-02.json
import re,html,json,sys,os
D='/tmp/claude-0/i2/'
def rd(n): return open(D+n+'.html',errors='ignore').read()
def txt(h): return html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',re.sub(r'<(script|style)[\s\S]*?</\1>','',h))))
def nm(s): return re.sub(r'\s+',' ',s.replace('-',' ').replace('_',' ')).strip()
out=[]
def add(**k): out.append(k)

# ---- Molix
MX='https://www.molix.com/'
mol=[('jugulo-wide','Jugulo Wide Casting Jig','www_molix_com_en_product_hard-baits-en_jugulo-wide-casting-jig_','https://www.molix.com/en/product/hard-baits-en/jugulo-wide-casting-jig/',r'Jugulo-Wide_',['Jugulo-Wide.jpg']),
 ('jugulo-casting-jig','Jugulo Casting Jig','www_molix_com_en_product_hard-baits-en_jugolo-casting-jig-2_','https://www.molix.com/en/product/hard-baits-en/jugolo-casting-jig-2/',r'(?:Jugulo-Casting-Jig_|jugolo-)',['jugolo-producto-01.jpg']),
 ('jugulo-plus-casting-jig','Jugulo Plus Casting Jig','www_molix_com_en_product_hard-baits-en_jugulo-plus-casting-jig_','https://www.molix.com/en/product/hard-baits-en/jugulo-plus-casting-jig/',r'Jugulo-Plus_',['Jugulo-Plus.jpg']),
 ('jugulo-fast-sinking','Jugulo Fast Sinking','www_molix_com_en_product_hard-baits-en_jugulo-fast-sinking_','https://www.molix.com/en/product/hard-baits-en/jugulo-fast-sinking/',r'Jugulo-Fast-Sinking_',[]),
 ('theos-shore-jigging','Theos Shore Jigging','www_molix_com_en_product_hard-baits-en_theos-shore-jigging_','https://www.molix.com/en/product/hard-baits-en/theos-shore-jigging/',r'Theos-Shore-Jigging_',['Theos-Shore-Jigging.jpg'])]
for slug,name,f,url,pre,mains in mol:
    h=rd(f);t=txt(h)
    sizes=[(int(w),round(float(l.replace(',','.'))*10)) for w,l in re.findall(r'Weight: ?(\d+) ?g[^L]{0,25}Length: ?([\d,\.]+) ?cm',t) if int(w)<=60]
    ims=sorted(set(u for u in re.findall(r'https://www\.molix\.com/wp-content/uploads/[^"\'\s)]+\.jpg',h) if not re.search(r'-\d+x\d+\.jpg$',u)))
    cols=[];seen=set()
    for u in ims:
        b=u.split('/')[-1][:-4]
        m=re.match(pre+r'(SW\d+|\d+)[-_](.+)$',b,re.I)
        if not m: continue
        code=m.group(1).upper();name_c=re.sub(r'-1$','',m.group(2));
        if code in seen: continue
        seen.add(code);cols.append(dict(code=code,name=nm(name_c).title() if name_c.islower() else nm(name_c),image=u))
    desc=t[t.find('Product Description')+19:][:700].split('jugulo')[0] if False else ''
    m=re.search(r'Product Description (.*?) Weight:',t);desc=m.group(1).strip() if m else ''
    mainim=[MX+'wp-content/uploads/'+u.split('uploads/')[1] for u in ims if u.split('uploads/')[1].split('/')[-1] in mains]
    add(fab='molix',slug=slug,name=name,url=url,sizes=[dict(w=w,len=l) for w,l in sizes],colors=cols,gallery=mainim,desc_en=desc[:900])
# ---- Seaspin Leppa
lp=[]
for w,n in [(11,'seaspin_com_prodotto_leppa-jig-11_'),(22,'seaspin_com_prodotto_leppa-jig-22_'),(55,'seaspin_com_prodotto_leppa-jig-55_')]:
    h=rd(n);t=txt(h)
    ln=int(re.search(r'Lunghezza: (\d+) mm',t).group(1))
    opts=re.search(r"Scegli un'opzione ([A-Z ]+?) (?:Svuota|Leppa)",t).group(1).split()
    ims=sorted(set(u for u in re.findall(r'https://seaspin.com/wp-content/uploads/[^"\s]+\.jpg',h) if not re.search(r'-\d+x\d+\.jpg$',u)))
    cs=[]
    for c in opts:
        cand=[u for u in ims if re.match(r'.*/'+c+r'(-\d+)?\.jpg$',u)]
        cs.append(dict(code=c,name=c,image=cand[0] if cand else None))
    lp.append(dict(w=w,len=ln,colors=cs,url=f'https://seaspin.com/prodotto/leppa-jig-{w}/'))
add(fab='seaspin',slug='leppa-jig',name='Leppa Jig',url=lp[0]['url'],per_weight=lp,desc_en='Casting metal jig, very long and accurate cast, allows a wide range of retrieves (translated from the official Italian page).')
# ---- Fishus
FB='https://www.fishuslures.com'
def fishus(slug,name,f,url,sz_re,desc):
    h=rd(f);t=txt(h)
    sizes=[dict(w=int(w),len=int(l)) for l,w in re.findall(sz_re,t) if int(w)<=60]
    cols=[]
    for u in re.findall(r'/img/product/color/[^"\']+\.png',h):
        b=u.split('/')[-1][:-4];code=b.split('-')[-1];n=b.split('-')[0]
        n=re.sub(r'^\d+-','',n);n=re.sub(r'^(metal_lures|jigs)_[a-z_]+?_(?=[a-z0-9]{1,3}_|\d)','',n)
        words=[x for x in n.split('_') if x]
        label=' '.join(w for w in words if w.lower()!=code.lower() and not re.fullmatch(r'\d+',w)).title()
        if not any(c['code']==code for c in cols): cols.append(dict(code=code,name=label or code,image=FB+u))
    top=re.findall(r'/img/product/top/[^"\']+\.jpg',h)
    add(fab='fishus-lures',slug=slug,name=name,url=url,sizes=sizes,colors=cols,gallery=[FB+top[0]] if top else [],desc_en=desc)
fishus('umiko-casting-jig','Umiko Casting Jig','www_fishuslures_com_en_product_14-umiko-casting-jig','https://www.fishuslures.com/en/product/14-umiko-casting-jig',r'(\d+)mm / (\d+)gr','')
fishus('espejig','Espejig','www_fishuslures_com_en_product_120-espejig','https://www.fishuslures.com/en/product/120-espejig',r'(\d+)mm (\d+) gr','Metal jig for vertical fishing in extra-thick alloy for controlled fall; body shape for fast jigging; stainless steel tail that adds flash and vibration.')
fishus('anka-slow','Anka Slow','www_fishuslures_com_fr_product_15-anka-slow','https://www.fishuslures.com/fr/product/15-anka-slow',r'(\d+)mm ?/ ?(\d+)gr','')
# ---- Hearty Rise
def hr(slug,name,f,url,imgs,desc):
    h=rd(f);rows=re.findall(r'<tr><td[^>]*>(?:<[^>]+>)*(\d+)g(?:[^<]*)(?:</[^>]+>)*</td><td[^>]*>([\d\.]+)cm</td>',h)
    t=txt(h)
    sizes=[]
    for w,l in re.findall(r'(\d+)g(?: \(NEW\))? ([\d\.]+)cm',t):
        if int(w)<=60 and not any(s['w']==int(w) for s in sizes): sizes.append(dict(w=int(w),len=round(float(l)*10)))
    # sem comprimento listado: ignora
    cols=[('WTL','White Glow'),('BUL','Blue Glow'),('BPL','Blue Pink Glow'),('PKL','Pink Glow'),('GNL','Green Glow'),('PLL','Purple Glow'),('PYBL','Pink Yellow Blue Glow')]
    add(fab='hearty-rise',slug=slug,name=name,url=url,sizes=sizes,colors=[dict(code=c,name=n,image=None) for c,n in cols],gallery=imgs,desc_en=desc)
hr('slow-deep-ii','Slow Deep II','hearty-rise_com_en_product_slow-deep-ii_','https://hearty-rise.com/en/product/slow-deep-ii/',['https://hearty-rise.com/wp-content/uploads/2018/07/SLOW-DEEP-II-1.jpg','https://hearty-rise.com/wp-content/uploads/2018/07/SLOW-DEEP-II-2.jpg','https://hearty-rise.com/wp-content/uploads/2018/07/SLOW-DEEP-II-3.jpg','https://hearty-rise.com/wp-content/uploads/2018/07/SLOW-DEEP-II-4.jpg'],'')
hr('slow-deep-iii','Slow Deep III','hearty-rise_com_product_slow-deep-iii__lang_en','https://hearty-rise.com/product/slow-deep-iii/?lang=en',['https://hearty-rise.com/wp-content/uploads/2021/03/HR-SLOW-DEEP-III-慢深-III-鐵板-700×438.jpg'],'')
# ---- Eupro
h=rd('euprointernational_com_pj-63-power-jig_')
ims=sorted(set(u for u in re.findall(r'https://euprointernational\.com/wp-content/uploads/2024/05/PJ63_[^"\'\s]+\.jpg',h) if not re.search(r'-\d+x\d+\.jpg$',u)))
cols=[dict(code=re.search(r'PJ63_(\d+)',u).group(1),name='',image=u) for u in ims if re.search(r'PJ63_\d+',u)]
mainim=[u for u in ims if 'main' in u]
add(fab='eupro-international',slug='power-jig-pj-63',name='Power Jig PJ-63',url='https://euprointernational.com/pj-63-power-jig/',sizes=[dict(w=30,len=85),dict(w=40,len=95),dict(w=60,len=110)],colors=cols,gallery=mainim,desc_en='')
# ---- Senses
SB='https://sensesfishing.com'
def senses(slug,name,f,url,sizes,main,colre,mapimg,desc):
    h=rd(f);t=txt(h)
    i=t.find('Color Please select Main');j=t.find('Login or register',i)
    cl=t[i+len('Color Please select Main'):j].strip()
    items=re.findall(r'(\d{3}) (.+?)(?= \d{3} |$)',cl)
    ims=sorted(set(re.findall(r'/images/com_hikashop/upload/[^"\']+\.jpg',h)))
    cols=[]
    for code,n in items:
        cand=[u for u in ims if u.split('/')[-1].startswith(code+'_')] if mapimg else []
        cols.append(dict(code=code,name=n.strip(),image=SB+cand[0] if cand else None))
    add(fab='senses-fishing',slug=slug,name=name,url=url,sizes=sizes,colors=cols,gallery=[SB+main],desc_en=desc)
senses('candy-metal-bait-sardinia','Candy Metal Bait Sardinia','sensesfishing_com_products_jig_product_1703-senses-candy-metal-bait-sardinia','https://sensesfishing.com/products/jig/product/1703-senses-candy-metal-bait-sardinia',[dict(w=20,len=63),dict(w=30,len=73),dict(w=40,len=80),dict(w=60,len=90)],'/images/SARDINIA.jpg',None,True,'')
senses('candy-metal-bait-sardinia-2','Candy Metal Bait Sardinia 2','www_sensesfishing_com_products_jig_product_181-candy-metal-balt-sardinia2','https://www.sensesfishing.com/products/jig/product/181-candy-metal-balt-sardinia2',[dict(w=30,len=65),dict(w=40,len=73),dict(w=50,len=78)],'/images/SARDINIA_2_.jpg',None,False,'')
senses('metal-jack','Metal Jack','sensesfishing_com_products_jig_product_1074-metal-jack','https://sensesfishing.com/products/jig/product/1074-metal-jack',[dict(w=8,len=38),dict(w=12,len=46),dict(w=20,len=55),dict(w=28,len=63),dict(w=40,len=72),dict(w=60,len=80)],'/images/JIG_METALJACK_NOPRICE.jpg',None,True,'')
json.dump(out,open('/home/user/projeto-jig/ferramentas/brutos/internacional-02.json','w'),ensure_ascii=False,indent=1)
for o in out:
    cs=o.get('colors') or sum([p['colors'] for p in o.get('per_weight',[])],[])
    print(o['slug'],[ (s['w']) for s in o.get('sizes',[])] or [p['w'] for p in o['per_weight']],'cores',len(cs),'com foto',sum(1 for c in cs if c.get('image')),'gal',len(o.get('gallery',[])))
