Prompt VID-01: vídeos oficiais que faltam (Daiwa, Jackall, Major Craft)

Para rodar no ChatGPT com navegação e nível alto, em conversa nova, UMA marca por rodada (cole só o bloco da marca). O retorno vem em JSON; a sessão do Claude valida e importa.

## daiwa (daiwa.com/jp): 51 fichas

```text
Para cada modelo da lista (site oficial: daiwa.com/jp), ache os vídeos do PRODUTO publicados pelo próprio fabricante ou no canal oficial dele (qualquer uso: terra, barco, slow pitch). Entregue "id_youtube" (11 caracteres), "titulo", "canal" e "url". Sem vídeo oficial: lista vazia. Não inclua vídeo de terceiros, de pescadores ou de lojas.

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"","modelos":[{"slug":"","videos":[{"id_youtube":"","titulo":"","canal":"","url":""}]}]}

Modelos (slug | nome | pesos | comprimento | vídeo | página oficial):
aive-stick | AIVE STICK | pesos 36 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/2cmuk1a
aive-vertical | AIVE VERTICAL | pesos 130/150/180 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/f76su50
akiaji-crusader-w | AKIAJI CRUSADER W | pesos 35/40/45/55 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/lunaf7h
amber-jig | AMBER JIG | pesos 60/80/100/120 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/4tuuyak
dendo-game-ky-jig | DENDO GAME KY JIG | pesos 220/250 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/7fhsfgj
fk-jig-tg-tachiuo | FK JIG TG TACHIUO | pesos 60/80/110 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/fbg0ifa
gekkabijin-prisoner | GEKKABIJIN PRISONER | pesos 3/5/7/10/13 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/teuc0l0
gleam-jig-semilong | GLEAM JIG SEMILONG | pesos 120/140/160/180 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/j6c1mhn
himepon-tg | HIMEPON TG | pesos 30/40/60/80 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/192l3l8
hirametal-r | FLAT JUNKIE HIRAMETAL R | pesos 30/40 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/aumx57n
hirametal-z-blade | ヒラメタル Z ブレード | pesos 32/40 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/m97fqdg
jagjig | JAGJIG | pesos 20/30/40/60 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/ly3bbev
kohga-blade-breaker-tg-tamagami-head | KOHGA BLADE BREAKER TG TAMAGAMI HEAD | pesos 45/60 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/zu6b9rp
kohga-blade-breaker-tg-tamagami | KOHGA BLADE BREAKER TG TAMAGAMI | pesos 45/60 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/pj6atca
kohga-free-rig-tenya-ss | Kohga Free Rig Tenya SS | pesos 45 g | sem comprimento | sem vídeo | https://www.monster-bite.com/en/daiwa-kohga-free-rig-tenya-ss-free-rig-45g-2/
kyohga-jig-rear-fall-qh | KYOHGA JIG REAR FALL-QH | pesos 100/120/150 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/o8jc7mz
kyohga-jig-rf | KYOHGA JIG RF | pesos 100/120/150/180/200 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/2imiacl
kyohga-jig-semilong-qh | KYOHGA JIG SEMILONG-QH | pesos 130/160/200 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/qvk5i47
kyohga-jig-semilong | KYOHGA JIG SEMILONG | pesos 80/100/130/160/200 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/ktkkkzc
mg-little-spin | MG LITTLE SPIN | pesos 5/7/10 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/uzvycfp
mm-jig-3 | MM JIG 3 | pesos 120/150/200/250 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/5ebepm8
moazan-seabass-rodem-r-blade-tg | MOAZAN SEABASS RODEM R BLADE TG | pesos 30 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/0w4ilk8
overdrive | OVERDRIVE | pesos 28/32/35/40/45 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/hi65fyu
real-blade-tg | REAL BLADE TG | pesos 30/40/60/80 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/c6ifd5a
salmon-rocket | SALMON ROCKET | pesos 40/45/50 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/5ncsx37
saltiga-73-chopper | SALTIGA 73 CHOPPER | pesos 150/180/200/230/260/300 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/8kg3ks5
saltiga-blade-jig-ss | SALTIGA BLADE JIG SS | pesos 40/50/60/80 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/pjh1d9g
saltiga-bull-chopper | SALTIGA BULL CHOPPER | pesos 80/100/120/150/180/200/230/260 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/ddnpsiv
saltiga-cradle-artis | SALTIGA CRADLE ARTIS | pesos 150/200/250 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/70pqn7r
saltiga-cv-jig-slj-with-hooks | SALTIGA CV JIG SLJ — with Hooks | pesos 40/60/80 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/wv7p446
saltiga-fk-jig-tg-slj | SALTIGA FK JIG TG SLJ | pesos 60/80 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/hlx847f
saltiga-fk-jig-tg | SALTIGA FK JIG TG | pesos 130/150/180 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/4gwzosd
saltiga-ky-jig-ii-adel | SALTIGA KY JIG II ADEL | pesos 150/180/200/220/250 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/2de0vaw
saltiga-madder-jig | SALTIGA MADDER JIG | pesos 110/130/160 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/jns3ciz
saltiga-partir-jig-long | SALTIGA PARTIR JIG LONG | pesos 150/180/200/220 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/vpf5lrp
saltiga-rough-ride-hiramasa-tune | SALTIGA ROUGH RIDE HIRAMASA TUNE | pesos 45/64 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/ir3ru5r
saltiga-sk-light-slow-jig | Saltiga SK Light Slow Jig | pesos 20/30/40/50 g | sem comprimento | sem vídeo | https://discounttackle.com/products/daiwa-saltiga-sk-light-slow-jigging-metal-jig
saltiga-sl-jig-sd | SALTIGA SL JIG SD | pesos 230/260/290/330/400/500/800 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/2f7g773
saltiga-tb-jig-ii-adel | SALTIGA TB JIG II ADEL | pesos 140/160/180/200/220/260 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/l4lvfa5
samurai-dead-beat | SAMURAI DEAD BEAT | pesos 33 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/c36utz8
samurai-metal-beat | SAMURAI METAL BEAT | pesos 30/44 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/5j5777l
samurai-shore-rubber-free | SAMURAI SHORE RUBBER FREE | pesos 30/40 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/4ghgmep
sw-vib-jig-r | SW VIB JIG R | pesos 40/60 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/klyvy59
teardrop-spin | TEARDROP SPIN | pesos 7/10/16 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/k63keze
tg-bait-blj | TG BAIT BLJ | pesos 30/45/60/80/100 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/seyt18z
tg-bait-kamigake | TG BAIT KAMIGAKE | pesos 80/100/120 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/8mvsequ
tg-bait-slim-slj | TG BAIT SLIM SLJ | pesos 30/45/60/80 g | com comprimento | sem vídeo | https://www.daiwa.com/jp/product/eejvq2z
tg-bait-slim | TG BAIT SLIM | pesos 100/120 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/rbyn161
tg-bait-tachiuo | TG BAIT TACHIUO | pesos 60/80/100/120/150/180 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/eiei06q
zakana-casting-jig | Zakana Casting Jig | pesos 20/30/40 g | com comprimento | sem vídeo | https://daiwa.us/products/zakana-jigs
zakana-ko-jig | KO Zakana Jig (SLJ) | pesos 20/30/40 g | sem comprimento | sem vídeo | https://daiwa.us/products/2026-ko-zakana-copy
```

## jackall (jackall.co.jp): 26 fichas

```text
Para cada modelo da lista (site oficial: jackall.co.jp), ache os vídeos do PRODUTO publicados pelo próprio fabricante ou no canal oficial dele (qualquer uso: terra, barco, slow pitch). Entregue "id_youtube" (11 caracteres), "titulo", "canal" e "url". Sem vídeo oficial: lista vazia. Não inclua vídeo de terceiros, de pescadores ou de lojas.

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"","modelos":[{"slug":"","videos":[{"id_youtube":"","titulo":"","canal":"","url":""}]}]}

Modelos (slug | nome | pesos | comprimento | vídeo | página oficial):
anchovymetal-type-1 | ANCHOVYMETAL TYPE-1 | pesos 80/100/130/160/200/250 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/anchovymetal/
anchovymetal-type-ii | ANCHOVYMETAL TYPE-Ⅱ | pesos 80/100/130/160/200/250 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/anchovymetal-type-2/
anchovymetal-type-iii | ANCHOVYMETAL TYPE-Ⅲ | pesos 80/100/130/160/200/250 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/anchovymetal-type-3/
anchovymetal-type-zero | ANCHOVYMETAL TYPE-ZERO | pesos 80/100/130/160/200 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/anchovymetal_tzero/
bambluz-jig-sakuramasu-special | BAMBLUZ JIG SAKURAMASU Special | pesos 120/150/180 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/bambluzjig_sakuramasu/
bambluz-jig-semilong | BamBluz JIG SEMILONG | pesos 100/120/150/180/200/250 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/bambluz-jig-semilong/
bambluz-jig-short | BamBluz JIG SHORT | pesos 100/120/150/180/200/250 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/bambluz-jig-short/
bigbacker-107-buri-custom | BIGBACKER 107 BURI CUSTOM | pesos 43 g | com comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/blue-fish/bigbacker107buricustom/
bigbacker-bitebeans | BIGBACKER BITEBEANS | pesos 30/40/50/60 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/blue-fish/bigbacker_bitebeans/
bigbacker-e-blade | BIGBACKER E-BLADE | pesos 7/10/15/20/30/40/60 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/blue-fish/bigbacker-e-brade/
bigbacker-e-vib | BIGBACKER E-VIB | pesos 30/40 g | com comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/blue-fish/bigbacker-e-vib/
bigbacker-falltrick-sakuramasu-special | BIGBACKER FALLTRICK SAKURAMASU Special | pesos 25.5 g | com comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/blue-fish/bigbacker-falltrick-sakuramasu-special/
bigbacker-forged-bait | BIGBACKER FORGED BAIT | pesos 30/40 g | com comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/blue-fish/bigbacker-forgedbait/
bigbacker-jig-slide-stick | BIGBACKER JIG SLIDE STICK | pesos 15/20/30/40/60 g | com comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/blue-fish/bigbacker-jig-slide-stick/
cutbacker-north-special | CUTBACKER NORTH Special | pesos 18/28/38 g | com comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/blue-fish/2023-10-12-29750/
flag-trap-blade | FLAG TRAP BLADE | pesos 40/60/80 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/flag-trap-blade/
flag-trap-tachiuo-color | FLAG TRAP TACHIUO color | pesos 80/100/120 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/flag-trap-tachiuo/
flag-trap | FLAG TRAP | pesos 40/60/80/100/120 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/flagtrap/
jettrow-metal-buddy | JETTROW METAL BUDDY | pesos  g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/blue-fish/jettrow-metalbuddy/
namarishiki-binbin-tenya-taimu | Namarishiki Binbin Tenya Taimu | pesos 56 g | sem comprimento | sem vídeo | https://www.monster-bite.com/en/jackall-namarishiki-binbin-tenya-taimu-56g-chart-glow-gold-flake-2/
nanovib | NANOVIB | pesos 1/2/3 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/azi/nanovib_1/
raspateen-tg-neo-blade | RASPATEEN TG NEO BLADE | pesos 30/40/60/80 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/raspateentg_neo_blade/
raspateen-tg-neo | RASPATEEN TG NEO | pesos 30/40/60/80 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/raspateentg/
rikushiki-anchovy-missile | Rikushiki Anchovy Missile | pesos 21/28/35 g | com comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/tatiuo/rikushiki-anchovymissile/
sabull-swingreaper | SABULL SWINGREAPER | pesos 20/30/40 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/surf/sabull-swingreaper/
tg-bambluz-jig-bump-tachiuo-color | TG BAMBLUZ JIG BUMP TACHIUO color | pesos 80/100/120/150 g | com comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/tg-bambluz-jig-bump-tachiuo/
```

## major-craft (majorcraft.co.jp): 20 fichas

```text
Para cada modelo da lista (site oficial: majorcraft.co.jp), ache os vídeos do PRODUTO publicados pelo próprio fabricante ou no canal oficial dele (qualquer uso: terra, barco, slow pitch). Entregue "id_youtube" (11 caracteres), "titulo", "canal" e "url". Sem vídeo oficial: lista vazia. Não inclua vídeo de terceiros, de pescadores ou de lojas.

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"","modelos":[{"slug":"","videos":[{"id_youtube":"","titulo":"","canal":"","url":""}]}]}

Modelos (slug | nome | pesos | comprimento | vídeo | página oficial):
black-porgy-chinu-blade | BLACK PORGY Chinu Blade | pesos 5/7/10 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/bkp-blade/
crossride-blade | CROSSRIDE Blade | pesos 30/40 g | com comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/xrb/
crossride-jig-heavymetal | CROSSRIDE JIG HEAVYMETAL | pesos 40/60/80/100/120 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/xrj/
giantkilling-bomberspin | GIANTKILLING BOMBERSPIN | pesos 20/30/40/60/80/100 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/bmspin/
jigpara-ender-tg | Jigpara ENDer TG | pesos 40/60/80/100 g | com comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/jpedtg/
jigpara-highspin | JIGPARA HighSpin | pesos 30/40/60 g | com comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/jphspin/
jigpara-ika-jig-slow | JIGPARA IKA-JIG slow | pesos 120/150/180 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/jpls-ika-3/
jigpara-vertical-ikanago | Jigpara Vertical IKANAGO | pesos 90/110/120/150/180/200 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/jpvik/
jigpara-vertical-long | Jigpara Vertical LONG | pesos 100/120/150/180/200/250/300 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/jpvl/
jigpara-vertical-quell | JIGPARA Vertical QUELL | pesos 150/200/250/300/350/400/500 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/jpvq/
jigpara-vertical-short | Jigpara Vertical SHORT | pesos 80/100/120/150/180/200/250/300 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/jpv/
jigpara-vertical-tg | Jigpara Vertical TG | pesos 40/60/80/100/120/150/180 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/jpvtg/
maki-jig-jet | MAKI JIG JET | pesos 30/40/60 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/maki-jet/
maki-jig-micro | MAKI JIG MICRO | pesos 3/5/7/10/15 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/maki-mic/
maki-jig-slow | MAKI JIG SLOW | pesos 20/30/40/60 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/maki-slw/
metal-dragon | Metal Dragon | pesos 200/250/300 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/mdgn/
nano-aji-metaru | Nano Aji Metaru | pesos 0.6/0.8/1/1.2/1.5/2/3/5 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/ad-ajimeta/
tachijigi-dojo-slowfall | Tachijigi Dojo SLOWFALL | pesos 80/100/120/150/180/210 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/tjd_slow-2/
tachijigi-dojo-standard | Tachijigi Dojo STANDARD | pesos 80/100/120/150/180/210 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/tjd_st-2/
tidrift-blade | Tidrift Blade | pesos 14/18/25 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/trb/
```

