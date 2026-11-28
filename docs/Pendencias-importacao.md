# Pendências de importação (o que ficou de fora)

Registro para conferência manual caso o GPT (prompt JP-20) não traga solução. Última atualização: 16/11/2026, após a importação dos resultados JP-19 (PR #145) e JP-20 (PR #147).

## A. Itens do JP-19 que ficaram de fora (conferir site e modelo manualmente)

| Marca | Modelo | Pesos ≤60 g | Link oficial | Por que ficou de fora | Já sabemos |
|---|---|---|---|---|---|
| Guide Service Seven | Tai-R | 20/40/60 g | https://sevenslide.jp/products/tai-r.html | site dá 503/429; sem foto direta; sem logo | jig (não é tairaba); 7 cores: ソリッドシルバー, ブルー, グリーン, ブラック, ピンク, グローピンク, グローグリーン; JANs transcritos pelo GPT |
| Guide Service Seven | Makie | 40/60 g | https://sevenslide.jp/products/makie.html | idem | cores: エサ, ブルピン, イエロー, アカキン, ピンク, ピンクストライプ, 夜光ストライプ. O Seven Slide é tairaba: não entra |
| HIGHCHORD / STOCKLURES | ZIG ZONE (blade) | 45 g/70 mm | https://stocklures.net/?ca=210 | timeout; sem foto; sem logo | várias coleções de cor (original, 2nd, POP, 3rd) |
| HIGHCHORD / STOCKLURES | ZIGZONE 2026 (blade) | 60 g/80 mm | https://stocklures.net/?ca=210 | idem | modelo novo 2026 |
| HIGHCHORD / STOCKLURES | HIGHCHORD ZIG (blade) | 30 g/60 mm | https://stocklures.net/?ca=210 | idem; ficha individual pendente | confirmar antes de importar |
| GOOD BAIT | C50 | 50 g/60 mm | https://www.good-bait.com/product/c50/ | erro 403; sem foto direta; sem logo | liga de chumbo; cores スモールベイト e パイロットブルー |
| BREED | Otter Tail (chumbo) | 40/50 g | https://breed.theshop.jp/items/103850100 | loja dá 429; logo da marca não achado | cores 赤金/裏面グロー, 縁金/裏面グロー, シルバー/裏面グロー, ブルピン/裏面グロー; foto de 40 g mostra corpo de 50 g; foto abre em baseec-img-mng.akamaized.net |
| BREED | Boccone | 40/60 g | https://breed.theshop.jp/items/119233386 | idem | cores エッジグロー, ケイムラシルバー, ソリッドブラック; foto de 40 g mostra corpo de 60 g |
| Ocean Ruler | Gungun Jig (original) e Gungun Jig II | 20/30/40/60 g | https://www.tsuriken.co.jp/pc/OceanRuler/Kreios/gun2jig.html e https://www.oceanruler.jp/or_n/product/lure/gungunjig2/index.html | páginas dão 503; sem foto oficial por cor (o II tem 22 cores e JANs já transcritos pelo GPT) | 28 JANs; cores イワシブルー, キビナゴシルバー, キンアジ, レッドヘッドピンク, パープルキャンディ, ピンクイワシ, サバグリーン; os demais Gungun já estão no site. Gungun Surf Flutter: página própria pendente. Já importados: Gungun Jig SJ e Mini II (PR #147) |
| Endo Craft | Metal Lipless (28/35), Torameta (18/28, 60 mm), IO Custom (38 g/100 mm), Dant, 代表ジグ (semilong, 櫻SP, SW), 代表ジグII (18/28) | vários | https://encra.net/ | site em manutenção | credo DC = colher; 紫電 = jig minnow: não entram |

## B. Dúvidas editoriais do último lote (PR #145)

- **Endo Craft Samometa e Samometa Semilong:** formato achatado parecido com colher; a marca trata como metal jig. Decidir se ficam. Os comprimentos que vieram do GPT eram iguais nos dois (suspeito), por isso ficaram sem comprimento.
- **SOULS Himepon:** o site imprime os comprimentos com "nn" no lugar de "mm"; foram lidos como mm (45–93 mm).
- **Go-Phish P-Boy std GP 28 g:** edição GP de modelo de outra marca (Tackle House), esgotada.

## C. Pendências anteriores

- Clue Base (80–160 g), Fleet (100–150 g) e Assault (150–200 g): só se o dono liberar, por passarem de 60 g.
- Aquawave Tenya Akatsuki (150/185 g): fora; só entra com liberação.
- Shimano Wind Lip e Trident: site bloqueia; precisa de arquivos do dono ou do GPT.
- Daiwa Tamagami Head: 5 cores sem foto própria; aguardando decisão do dono.
- 74 marcas do menu do Yahoo sem site confirmado (`docs/prompts-gpt/pacote-pro/yahoo_marcas_pendentes_da_lista.csv`).
- E-Blade W 50 g (Jackall): só no quadro de cores; não confirmado.
- Marcas sem acesso: Gamakatsu, Nories, Raid, UZU, Shintowa, Gosen, Kanji International, Tsuriken (outras linhas), EzoHachi, Second Stage.

## D. Já resolvido nesta rodada (para não repetir)

- **Jackall Good Meal Makiesa Jig** (3/5/7/20 g): importado (PR #147). Era o "Makie Jig 5 g" que o dono perguntou.
- **Ocean Ruler Gungun Jig SJ** e **Mini II**: importados (PR #147).
- Descartes confirmados do GPT JP-20: Shimano Wind Lip (jig minnow), Shimano Trident (sinking pencil), Second Stage Chiaro e Byun Byun Jet (plugs), Kanji Free Flip e Free Laily (>60 g), Clue Base/Fleet/Assault (>60 g), Seven Slide (tairaba), Shiden (jig minnow), Zig Zone 65 g.

## E. Sites e links para o dono confirmar manualmente (lista de conferência)

Marque quando verificar. Para cada site, o que procurar: página do produto, foto oficial (URL direta do arquivo de cada cor), pesos ≤60 g com comprimento, cores, JAN e logo da marca.

- [ ] Guide Service Seven (Tai-R e Makie): https://sevenslide.jp/products/tai-r.html , https://sevenslide.jp/products/makie.html , https://sevenslide.jp/company/ (logo)
- [ ] HIGHCHORD / STOCKLURES (Zig Zone 45 g, Zigzone 2026 60 g, HIGHCHORD Zig 30 g): https://stocklures.net/?ca=210 , https://stocklures.net/?ca=184 , https://stocklures.net/
- [ ] Good Bait C50: https://www.good-bait.com/product/c50/ (logo em https://www.good-bait.com/)
- [ ] BREED (Otter Tail chumbo 40/50 g, Boccone 40/60 g; falta o LOGO): https://breed.theshop.jp/items/103850100 , https://breed.theshop.jp/items/119233386 , https://breed.theshop.jp/about
- [ ] Ocean Ruler Gungun Jig II e Original (fotos por cor): https://www.oceanruler.jp/or_n/product/lure/gungunjig2/index.html , https://www.tsuriken.co.jp/pc/OceanRuler/Kreios/gun2jig.html
- [ ] Endo Craft (Torameta, IO Custom, Metal Lipless, Dant, 代表ジグ): https://encra.net/2021/05/14/trameta/ , https://encra.net/2021/05/14/io%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%A0/ ; confirmar comprimentos do Samometa e se é metal jig (ou colher)
- [ ] SOULS Himepon: confirmar se "nn" = mm nos comprimentos: https://souls.jp/products/trout-lure/
- [ ] Go-Phish P-Boy GP 28 g (edição de modelo da Tackle House): https://go-phish.com/item/p-boystd_28tachiuo/
- [ ] EzoHachi (NaMaRa Jig Cast 30/40 g): https://ezohachi.com/
- [ ] Second Stage: https://secondstage.base.shop/ ; Tsuriken (outras linhas): https://www.tsuriken.co.jp/ ; Kanji International: https://www.kanji-international.com/
- [ ] Gamakatsu https://www.gamakatsu.co.jp/ ; Nories https://www.nories.com/ ; RAID JAPAN https://www.raidjapan.com/ ; UZU http://www.uzusfl.com/ ; Shintowa https://shintowa.thebase.in/ ; Gosen https://www.gosen.jp/
- [ ] Shimano (outros modelos; Wind Lip e Trident foram excluídos por tipo): https://fish.shimano.com/
- [ ] 74 marcas do menu do Yahoo: `docs/prompts-gpt/pacote-pro/yahoo_marcas_pendentes_da_lista.csv`


## D. Itens de tipo duvidoso que o GPT apontou ao escrever os resumos (19/11/2026)

Decisão do dono: manter, tirar do catálogo ou reclassificar. Nada foi alterado nas fichas.

| Marca | Modelo | Dúvida |
|---|---|---|
| STORM | GX Jig Minnow | A Rapala Japan descreve corpo de resina sólida transparente com peso interno: não é metal jig. |
| tailwalk | KEISON JIG MINNOW | O catálogo oficial o põe em categoria de jig minnow, separada dos jigs. |
| TICT | Plapan | A ficha não confirma corpo metálico; pode ser vibração ou plástico. |
| Waterland | Spin Sonic | Corpo metálico com lâmina giratória: pode ser blade bait, não metal jig clássico. |
| MADNESS | Shiriten Vibe e Bakuree Spin | Nomes e propostas de iscas diferentes de metal jig tradicional; conferir ficha a ficha. |
| Shimotsuke | TM Tobimaru, TM Tobizaru | No site da Ohashi Fishing Gear aparecem como TuringMonkey; conferir marca ou submarca. |
| YO-ZURI, ZERO NANA HOOK | (marcas) | Aparecem sob a estrutura da DUEL e da mazume; não afirmar empresa independente. |

## Shimano (22/11/2026): fotos pendentes
- **47 fotos de cor** ainda sem arquivo local: Soare Metal Shot TG (7), Exsence Salvage Blade Hi Appeal (7), Center Sardine Sakura Special (8, edição nova), Easy Pebble (5), Pebble Stick (5), Ocea Fallshot Blade (4), Center Sardine (1) e 三型投式 30g (10). O dono vai salvar à mão, com o nome SKU_xxx.jpg de cada cor. Os endereços já estão nos cadastros (`colors[].sourceImage`).
- O servidor de fotos (`dassets2.shimano.com`) mostra a foto no navegador, mas recusa pedido automático (403) até com script no Chrome do dono; só dá para salvar uma a uma (botão direito, salvar imagem). Quando houver as `SKU_*.jpg` numa pasta: `node ferramentas/novos/shimano-fotos.js <pasta>`.
- **三型投式 30g** (jig de surf, 30 g, ¥1.300, 10 cores) foi importado em 22/11/2026 sem foto; o nome em inglês não consta na página, então o nome é o da própria Shimano, em japonês.
- Rodada: páginas salvas pelo navegador do dono com `ferramentas/console-paginas-shimano.js` e importadas com `ferramentas/novos/shimano-revisao.js`.

## Indonésia, rodada 3 (28/11/2026)

Riptide (7 modelos) e Palampa Fishing (Fishtron Jig) entraram no PR #334, com prints enviados pelo dono, porque Shopee e Tokopedia barram a leitura automática. Ainda faltam:
- Riptide: nomes das cores de Nezula, Dexter JX-25, Aegis JX-24 e Kobalt JX-26; comprimento do Orca; logo.
- Palampa: nomes das 4 cores e comprimento do Fishtron; linha geral "UV Glow" (10 a 100 g), que não tem foto; logo.
- Faixa 3 da pesquisa (Tridentech, Kebajig, Hooked Jig, Firelock, Fish Hunter Bali): só aparecem em revendedores do Shopee, Tokopedia e Lazada; precisam de prints como os da Riptide.

## BlueBlue (varredura de 28/11/2026)
Entraram TRACY (vibration de chapa, 15/25 g) e os jigs com corpo de shad liberados pelo dono: JOLTY, JOLTY mini, JOLTY 45・55 e JOL MOORE (fotos no R2). Aguardam decisão do dono:
- **LEPTIS** (レプティス, https://www.bluebluefishing.com/item/detail/002803/): metal jig semilong de light jigging, só 130 e 150 g (família nova acima de 60 g), 12 cores.
- **NINJARI set** (ニンジャリセット, https://www.bluebluefishing.com/item/detail/003170/): jig head com soft reto para wind (darting), tamanhos S/M/L, 6 cores; não é shad.
Fora do escopo: jig heads e softs vendidos avulsos (ジョルティジグヘッド, 交換用パワーワーム, 尺ヘッド, クリルン), plugs, minnows, pencils, poppers e a ZEN BAIT (varas).
