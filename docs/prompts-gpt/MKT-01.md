# MKT-01: Mercados japoneses de novos e usados (descoberta de marcas)

> Anexe junto a lista de marcas já cadastradas (Jigpedia_marcas_ja_cadastradas_2026-11-13.csv). Copie o bloco abaixo.
> Objetivo: descobrir marcas artesanais e pouco conhecidas que aparecem em mercados e leilões. O mercado serve só para DESCOBRIR o nome; a marca só entra no site se tiver site ou loja PRÓPRIA fora do mercado.

```text
Você vai fazer uma pesquisa de DESCOBERTA de marcas de METAL JIG do JAPÃO para o Jigpedia, uma enciclopédia de metal jigs. Estou anexando a lista de marcas que já estão no site: NÃO repita nenhuma delas (compare o nome normalizado, ignorando maiúsculas, espaços e katakana/romaji; "ハッサクジグ" e "Hassaku Jig" são a mesma coisa). Ignore as marcas grandes e conhecidas (Daiwa, Shimano, Major Craft, Jackall, Megabass, Evergreen, Tailwalk, Smith, Duel, Yo-Zuri, Jackson, Gamakatsu e semelhantes).

OBJETIVO
Usar os grandes mercados e leilões do Japão, onde apareçam jigs artesanais, de pequenas oficinas e de marcas pouco conhecidas, para ACHAR NOMES de marcas que ainda não estão na lista. Em seguida, para cada nome, procurar o SITE ou LOJA PRÓPRIA da marca (fora do mercado) e confirmar o produto lá.

ONDE PROCURAR (somente páginas públicas, sem login)
1. Yahoo! オークション (Yahoo Auctions): busca pública e, principalmente, a página de PREÇO DE MERCADO / LEILÕES ENCERRADOS (落札相場), que mostra o que realmente vendeu.
2. Yahoo!フリマ (PayPayフリマ) e Mercari / メルカリ.
3. ラクマ (Rakuma).
4. Mercados de artesanato: minne (ミンネ), Creema (クリーマ), BASE e STORES (lojas pequenas) e as vitrines de artesãos.
5. Yahoo! ショッピング e Rakuten (apenas para descobrir nomes de lojas e marcas, não para importar).
6. Opcional: Google Imagens e X/Instagram SOMENTE para achar o nome do perfil de uma marca já descoberta (não como prova de produto).

TERMOS DE BUSCA (combine com メタルジグ e com 20g, 30g, 40g, 50g, 60g)
ハンドメイド メタルジグ / 手作り ジグ / 自作 メタルジグ / 鉛 ジグ ハンドメイド / タングステン ジグ ハンドメイド / 手研ぎ ジグ / 削り出し ジグ / 工房 メタルジグ / ワンオフ ジグ / 少量生産 ジグ / 限定 ジグ 工房 / 小ロット メタルジグ / オリジナル メタルジグ / アトリエ ジグ / 鉄板 ジグ ハンドメイド / ショアジギング ハンドメイド / ライトジギング ハンドメイド / タイラバ 鉛 ハンドメイド / 鉛ヘッド 自作 / 無名 メタルジグ / 新品 未使用 メタルジグ 工房 / ジグ まとめ売り 工房 ブランド不明 / サクラマス ジグ ハンドメイド / ヒラメ ジグ ハンドメイド / 青物 ジグ ハンドメイド / 太刀魚 ジグ ハンドメイド / アジング ジグ ハンドメイド / 渓流 ジグ ハンドメイド / 海上釣堀 ジグ.
Varie também por região (北海道 ジグ 工房, 東北, 関東, 北陸, 東海, 関西, 中国, 四国, 九州, 沖縄) e por peixe.

COMO IDENTIFICAR UMA MARCA NOVA
- Marca/oficina aparece no TÍTULO, na descrição, na foto (gravação no jig, etiqueta, embalagem, carimbo) ou no nome do vendedor-artesão.
- Confirme que o nome aparece em PELO MENOS 2 anúncios diferentes (de vendedores diferentes quando possível) OU em um anúncio que mostre embalagem/etiqueta da marca. Anúncio único e sem marca visível NÃO é prova.
- Marca só em marketplace e sem site/loja própria: registre em "marcas_so_marketplace.csv" (NÃO é para importar, mas queremos saber que existe).
- Liste também marcas que estão cadastradas mas aparecem com MODELOS que talvez ainda não estejam no site (sem repetir a marca).

PARA CADA MARCA NOVA, ACHE O SITE OU LOJA PRÓPRIA (fora do mercado)
Pesquise o nome em japonês e em romaji (+ ジグ / ルアー / 釣具 / 工房). Procure: site institucional, loja BASE, STORES, Shopify, WordPress, loja oficial do fabricante, Instagram oficial (só como referência de contato). Só conta como "tem site próprio" quando houver uma página da marca fora de Yahoo, Mercari, Rakuten, Amazon, Rakuma e minne/Creema. Para marcas com site próprio, traga também (se achar): logo (URL direta do arquivo), prefeitura/cidade, ano de fundação, modelos até 60 g com URL da página do produto e URL direta da foto principal, pesos com comprimento em mm, e cores com foto.

ENTRAM NO SITE (critérios de produto)
- Metal jigs integrais, micro jigs, tungstênio, jigs com saia, kabura, tairaba, inchiku e tai rubber, jig head com saia, jigs com lâmina na cauda.
- NÃO entram: spoons/colheres, VIB, plugs/minnows, softbaits e jig heads só com worm, bladed jigs (chatterbait), egi.
- Peso: família com pelo menos UMA versão de até 60 g. Se a marca só tem jigs acima de 60 g, registre em descartadas.csv com o motivo.

REGRAS DE HONESTIDADE E DE ACESSO
- NÃO faça login, não contorne captcha, bloqueio, limite de acesso nem termos dos sites. Se o mercado bloquear, registre e passe adiante; não conclua que a marca não existe.
- NÃO invente nada. Dado que não encontrar: escreva "não encontrado".
- Preço de leilão/usado NÃO é preço do produto novo; preço é opcional e sempre diga a fonte e a data. O Jigpedia não exibe preço.
- Não copie descrições nem fotos de anúncios de terceiros; traga apenas o URL. Fotos de vendedores não são fotos oficiais.
- Marque como "pendente" tudo que for incerto, e como "falsificação/réplica" qualquer anúncio de imitação de marca conhecida.
- Cuidado com revendedores que vendem jigs de OUTRAS marcas com a própria etiqueta: se for OEM/revenda, registre como OEM com o fornecedor, se aparecer.
- Se uma página abrir ilegível (EUC-JP/Shift_JIS), tente decodificar antes de dizer que não abriu.
- Informe sempre a data da consulta e os termos de busca usados.

FORMATO DE ENTREGA
Um ZIP com: LEIA_PRIMEIRO.md (contagens, termos usados por mercado, o que bloqueou, limitações), marcas_novas.csv, modelos_novos.csv, marcas_so_marketplace.csv, descartadas.csv, evidencias_mercado.csv, links_por_marca.csv e base_completa.xlsx. Separador de colunas: ponto e vírgula, UTF-8.
- marcas_novas.csv (marcas com site ou loja própria): nome_ja; nome_romaji; pais; prefeitura; cidade; ano_fundacao; site; loja; instagram; logo_url; onde_foi_descoberta; fabrica_no_pais; observacoes
- modelos_novos.csv: marca; nome_modelo; pesos_g; comprimento_mm_por_peso; cores (nome|url_foto); url_pagina_oficial; url_foto_principal; tem_lamina; nivel_confianca; observacoes
- marcas_so_marketplace.csv: nome; onde_aparece; n_anuncios_vistos; exemplo_url_anuncio_1; exemplo_url_anuncio_2; tipo_de_jig; faixa_de_peso_g; observacoes
- evidencias_mercado.csv: marca; mercado; termo_de_busca; url_do_anuncio_ou_leilao; data_do_anuncio; o_que_prova (etiqueta, embalagem, título, vendedor)
- descartadas.csv: marca ou modelo; status (excluído ou pendente); motivo; url_referencia
No LEIA_PRIMEIRO.md informe: quantas marcas novas com site próprio, quantas só em marketplace, quantas descartadas e por quê, e quais mercados ou páginas bloquearam ou deram timeout. Prefira poucas marcas bem comprovadas a muitas incertas.
```
