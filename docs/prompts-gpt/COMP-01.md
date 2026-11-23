Prompt COMP-01: comprimentos que faltam nas marcas grandes (Daiwa, Jackall, Major Craft, Shimano)

Para rodar no ChatGPT com navegação e nível alto, em conversa nova, UMA marca por rodada (cole só o bloco da marca). O retorno vem em JSON; a sessão do Claude valida e importa.

## daiwa (daiwa.com/jp): 17 fichas

```text
Para cada modelo da lista (site oficial: daiwa.com/jp), entregue o comprimento em milímetros de cada peso, como consta na página de produto ou no catálogo oficial, com a URL. Diga se a medida inclui olhal ou assist hook, quando a página disser. Se o comprimento aparecer em outra unidade (cm), converta e avise em "observacao". Se um modelo não tiver comprimento publicado: "não verificado".

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"","modelos":[{"slug":"","comprimentos":[{"peso_g":0,"comprimento_mm":0,"incluiOlhal":"sim|não|não informado","fonte":""}],"observacao":""}]}

Modelos (slug | nome | pesos | comprimento | vídeo | página oficial):
akiaji-crusader-w | AKIAJI CRUSADER W | pesos 35/40/45/55 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/lunaf7h
fallbait-tg | FALLBAIT TG | pesos 30/40/60/80 g | sem comprimento | com vídeo | https://www.daiwa.com/jp/product/2tdklep
fk-jig-tg-tachiuo | FK JIG TG TACHIUO | pesos 60/80/110 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/fbg0ifa
kohga-free-rig-tenya-ss | Kohga Free Rig Tenya SS | pesos 45 g | sem comprimento | sem vídeo | https://www.monster-bite.com/en/daiwa-kohga-free-rig-tenya-ss-free-rig-45g-2/
kyohga-jig-basic-qh | KYOHGA JIG BASIC-QH | pesos 100/130/160 g | sem comprimento | com vídeo | https://www.daiwa.com/jp/product/8be6uz1
kyohga-jig-rear-fall-qh | KYOHGA JIG REAR FALL-QH | pesos 100/120/150 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/o8jc7mz
kyohga-jig-semilong-qh | KYOHGA JIG SEMILONG-QH | pesos 130/160/200 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/qvk5i47
moazan-seabass-rodem-r-blade-tg | MOAZAN SEABASS RODEM R BLADE TG | pesos 30 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/0w4ilk8
salmon-rocket | SALMON ROCKET | pesos 40/45/50 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/5ncsx37
saltiga-cradle-artis | SALTIGA CRADLE ARTIS | pesos 150/200/250 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/70pqn7r
saltiga-madder-jig | SALTIGA MADDER JIG | pesos 110/130/160 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/jns3ciz
saltiga-sk-light-slow-jig | Saltiga SK Light Slow Jig | pesos 20/30/40/50 g | sem comprimento | sem vídeo | https://discounttackle.com/products/daiwa-saltiga-sk-light-slow-jigging-metal-jig
samurai-jig-r-spin-double-hook | SAMURAI JIG R SPIN DOUBLE HOOK | pesos 30/40/60 g | sem comprimento | com vídeo | https://www.daiwa.com/jp/product/bmduv05
teardrop-spin | TEARDROP SPIN | pesos 7/10/16 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/k63keze
tg-bait-slim | TG BAIT SLIM | pesos 100/120 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/rbyn161
tg-bait-tachiuo | TG BAIT TACHIUO | pesos 60/80/100/120/150/180 g | sem comprimento | sem vídeo | https://www.daiwa.com/jp/product/eiei06q
zakana-ko-jig | KO Zakana Jig (SLJ) | pesos 20/30/40 g | sem comprimento | sem vídeo | https://daiwa.us/products/2026-ko-zakana-copy
```

## jackall (jackall.co.jp): 30 fichas

```text
Para cada modelo da lista (site oficial: jackall.co.jp), entregue o comprimento em milímetros de cada peso, como consta na página de produto ou no catálogo oficial, com a URL. Diga se a medida inclui olhal ou assist hook, quando a página disser. Se o comprimento aparecer em outra unidade (cm), converta e avise em "observacao". Se um modelo não tiver comprimento publicado: "não verificado".

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"","modelos":[{"slug":"","comprimentos":[{"peso_g":0,"comprimento_mm":0,"incluiOlhal":"sim|não|não informado","fonte":""}],"observacao":""}]}

Modelos (slug | nome | pesos | comprimento | vídeo | página oficial):
anchovymetal-type-1 | ANCHOVYMETAL TYPE-1 | pesos 80/100/130/160/200/250 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/anchovymetal/
anchovymetal-type-ii | ANCHOVYMETAL TYPE-Ⅱ | pesos 80/100/130/160/200/250 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/anchovymetal-type-2/
anchovymetal-type-iii | ANCHOVYMETAL TYPE-Ⅲ | pesos 80/100/130/160/200/250 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/anchovymetal-type-3/
anchovymetal-type-zero | ANCHOVYMETAL TYPE-ZERO | pesos 80/100/130/160/200 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/anchovymetal_tzero/
bambluz-bitebeans-tg-sawara-special | BAMBLUZ BITEBEANS TG SAWARA Special | pesos 30/40/60/80 g | sem comprimento | com vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/bambluz_bitebeans_tg_sawarasp/
bambluz-bitebeans-tg | BAMBLUZ BITEBEANS TG | pesos 30/40/60/80 g | sem comprimento | com vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/bambluz_bitebeans_tg/
bambluz-jig-long-blade | Bambluz Jig LONG BLADE | pesos 200/250/300 g | sem comprimento | com vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/bambluz_longblade/
bambluz-jig-sakuramasu-special | BAMBLUZ JIG SAKURAMASU Special | pesos 120/150/180 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/bambluzjig_sakuramasu/
bambluz-jig-semilong | BamBluz JIG SEMILONG | pesos 100/120/150/180/200/250 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/bambluz-jig-semilong/
bambluz-jig-semilongtuna-special | BAMBLUZ JIG SEMILONGTUNA Special | pesos 320/400/480 g | sem comprimento | com vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/bambluz_semilong_tunasp/
bambluz-jig-short | BamBluz JIG SHORT | pesos 100/120/150/180/200/250 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/bambluz-jig-short/
bambluz-jig-slow | BamBluz JIG SLOW | pesos 100/120/150/180/200/250 g | sem comprimento | com vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/bambluz-jig-slow/
bambluz-jig-tg-slj | BamBluz JIG TG SLJ | pesos 30/40/60/80/100/120 g | sem comprimento | com vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/bambluz_tg_slj/
bigbacker-bitebeans | BIGBACKER BITEBEANS | pesos 30/40/50/60 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/blue-fish/bigbacker_bitebeans/
bigbacker-e-blade-s | BIGBACKER E-BLADE S | pesos 30/40/60 g | sem comprimento | com vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/blue-fish/bigbacker-e-blade-s/
bigbacker-e-blade-w | BIGBACKER E-BLADE W | pesos 30/40/60 g | sem comprimento | com vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/blue-fish/bigbacker-e-brade-w/
bigbacker-e-blade | BIGBACKER E-BLADE | pesos 7/10/15/20/30/40/60 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/blue-fish/bigbacker-e-brade/
bigbacker-spin | BIGBACKER SPIN | pesos 20/30/40 g | sem comprimento | com vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/blue-fish/bigbacker-spin/
flag-trap-blade | FLAG TRAP BLADE | pesos 40/60/80 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/flag-trap-blade/
flag-trap-leaf | FLAG TRAP LEAF | pesos 40/60/80 g | sem comprimento | com vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/flag-trap-leaf/
flag-trap-tachiuo-color | FLAG TRAP TACHIUO color | pesos 80/100/120 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/flag-trap-tachiuo/
flag-trap | FLAG TRAP | pesos 40/60/80/100/120 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/flagtrap/
jettrow-metal-buddy | JETTROW METAL BUDDY | pesos  g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/blue-fish/jettrow-metalbuddy/
namarishiki-binbin-tenya-taimu | Namarishiki Binbin Tenya Taimu | pesos 56 g | sem comprimento | sem vídeo | https://www.monster-bite.com/en/jackall-namarishiki-binbin-tenya-taimu-56g-chart-glow-gold-flake-2/
nanodrop | NANODROP | pesos 0.8/1/1.5 g | sem comprimento | com vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/azi/nanodrop/
nanovib | NANOVIB | pesos 1/2/3 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/azi/nanovib_1/
raspateen-tg-neo-blade | RASPATEEN TG NEO BLADE | pesos 30/40/60/80 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/raspateentg_neo_blade/
raspateen-tg-neo | RASPATEEN TG NEO | pesos 30/40/60/80 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/raspateentg/
sabull-swingreaper | SABULL SWINGREAPER | pesos 20/30/40 g | sem comprimento | sem vídeo | https://www.jackall.co.jp/saltwater/shore-casting/products/lure/surf/sabull-swingreaper/
tg-bambluz-jig-bump | TG BAMBLUZ JIG BUMP | pesos 80/100/120/150 g | sem comprimento | com vídeo | https://www.jackall.co.jp/saltwater/offshore-casting/products/tg-bambluz-jig-bump/
```

## major-craft (majorcraft.co.jp): 27 fichas

```text
Para cada modelo da lista (site oficial: majorcraft.co.jp), entregue o comprimento em milímetros de cada peso, como consta na página de produto ou no catálogo oficial, com a URL. Diga se a medida inclui olhal ou assist hook, quando a página disser. Se o comprimento aparecer em outra unidade (cm), converta e avise em "observacao". Se um modelo não tiver comprimento publicado: "não verificado".

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"","modelos":[{"slug":"","comprimentos":[{"peso_g":0,"comprimento_mm":0,"incluiOlhal":"sim|não|não informado","fonte":""}],"observacao":""}]}

Modelos (slug | nome | pesos | comprimento | vídeo | página oficial):
black-porgy-chinu-blade | BLACK PORGY Chinu Blade | pesos 5/7/10 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/bkp-blade/
crossride-jig-heavymetal | CROSSRIDE JIG HEAVYMETAL | pesos 40/60/80/100/120 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/xrj/
first-jig-long | FIRST JIG LONG | pesos 130/150/180/200/250/300 g | sem comprimento | com vídeo | https://www.majorcraft.co.jp/lure/fjlg/
first-jig-slow | FIRST JIG SLOW | pesos 130/150/180/200/250/300 g | sem comprimento | com vídeo | https://www.majorcraft.co.jp/lure/fjsw/
first-jig-standard | FIRST JIG Standard | pesos 100/120/150/180/200 g | sem comprimento | com vídeo | https://www.majorcraft.co.jp/lure/fj/
first-jig-tachiuo | FIRST JIG TACHIUO | pesos 130/150/180/200 g | sem comprimento | com vídeo | https://www.majorcraft.co.jp/lure/fjtj/
giantkilling-bomberspin | GIANTKILLING BOMBERSPIN | pesos 20/30/40/60/80/100 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/bmspin/
jigpara-ika-jig-slow | JIGPARA IKA-JIG slow | pesos 120/150/180 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/jpls-ika-3/
jigpara-jet | Jigpara JET | pesos 20/30/40 g | sem comprimento | com vídeo | https://www.majorcraft.co.jp/lure/jps-jet/
jigpara-micro-slim | Jigpara Micro SLIM | pesos 3/5/7/10/15 g | sem comprimento | com vídeo | https://www.majorcraft.co.jp/lure/jpmsl/
jigpara-micro-swim | Jigpara Micro Swim | pesos 3/5/7/10/15 g | sem comprimento | com vídeo | https://www.majorcraft.co.jp/lure/jpmsw/
jigpara-short | Jigpara Short | pesos 20/30/40/50/60 g | sem comprimento | com vídeo | https://www.majorcraft.co.jp/lure/jps/
jigpara-surf | Jigpara SURF | pesos 28/35/40 g | sem comprimento | com vídeo | https://www.majorcraft.co.jp/lure/jrsurf/
jigpara-vertical-ikanago | Jigpara Vertical IKANAGO | pesos 90/110/120/150/180/200 g | sem comprimento | sem vídeo | https://www.majorcraft.co.jp/lure/jpvik/
jigpara-vertical-long-slow | Jigpara Vertical LONG SLOW | pesos 100/120/150/180/200/250/300/350/400/500 g | sem comprimento | com vídeo | https://www.majorcraft.co.jp/lure/jpv-ls/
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

## shimano (fish.shimano.com): 4 fichas

```text
Para cada modelo da lista (site oficial: fish.shimano.com), entregue o comprimento em milímetros de cada peso, como consta na página de produto ou no catálogo oficial, com a URL. Diga se a medida inclui olhal ou assist hook, quando a página disser. Se o comprimento aparecer em outra unidade (cm), converta e avise em "observacao". Se um modelo não tiver comprimento publicado: "não verificado".

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"","modelos":[{"slug":"","comprimentos":[{"peso_g":0,"comprimento_mm":0,"incluiOlhal":"sim|não|não informado","fonte":""}],"observacao":""}]}

Modelos (slug | nome | pesos | comprimento | vídeo | página oficial):
ocea-metal-shot-tg-spanish-mackerel | OCEA METAL SHOT TG SPANISH MACKEREL | pesos 32 g | sem comprimento | com vídeo | https://fish.shimano.com/ja-JP/product/lure/offshorejigging/blade/a155f00000cpdkhqa5.html
sangata-nageshiki-30g | 三型投式 30g | pesos 30 g | sem comprimento | sem vídeo | https://fish.shimano.com/ja-JP/product/lure/surf/jig_spoon/a155f00000c5cwmqaf_p.html
soare-a-jig | SOARE A-JIG | pesos 2/3.5/5/6.5 g | sem comprimento | com vídeo | https://fish.shimano.com/ja-JP/product/lure/lightgame/jig_vibration_blade/a155f00000c5cugqav_p.html
soare-metal-shot-tg | SOARE METAL SHOT TG | pesos 3/5/7/10/14/18/24/32/40 g | sem comprimento | com vídeo | https://fish.shimano.com/en-SG/product/lures/lightsaltlure/metaljig/a155f00000c5cuaqav_p.html
```

