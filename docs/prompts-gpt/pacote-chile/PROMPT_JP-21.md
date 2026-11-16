# JP-21: Marcas chilenas e sul-americanas de metal jig, VIB e blade jig (ChatGPT Pro, navegador real)

Use o ChatGPT no modo mais forte da sua assinatura paga/Pro: **modelo mais avançado com raciocínio estendido, Deep Research, modo Agente (navegador real) e Python**. Anexe TODOS os arquivos deste ZIP e cole o bloco abaixo.

```text
VOCÊ É O PESQUISADOR-CHEFE DO JIGPEDIA, uma enciclopédia de metal jigs. Use TODOS os seus melhores recursos: raciocínio estendido, Deep Research, o modo Agente com NAVEGADOR REAL (abrir páginas, clicar, rolar, esperar o JavaScript) e Python. Não pare no meio: processe TODAS as linhas do arquivo principal e só então entregue.

FOCO DESTA RODADA: CHILE (principal) e demais países da AMÉRICA DO SUL (Argentina, Peru, Uruguai, Colômbia, Equador, Bolívia, Paraguai, Venezuela). O Brasil já foi coberto em outra rodada.

1. O QUE O JIGPEDIA ACEITA (somente isto)
- METAL JIGS (inclui micro jigs e jigs de tungstênio), VIB / METAL VIBRATION e BLADE JIGS (jigs com lâmina na cauda). Família com pelo menos UMA versão de até 60 g; liste só os pesos até 60 g e anote se a linha tem pesos maiores.
- NÃO ENTRAM: spoons/colheres, plugs, minnows e jig minnow, pencils, softbaits/vinilos, jig heads, tairaba/tenya/inchiku/kabura, egi e squid jigs, iscas híbridas metal + soft, sabiki, varas, carretilhas, linhas, anzóis e acessórios.

2. ARQUIVOS ANEXOS
- CHILE_E_AMERICA_DO_SUL_PARA_PESQUISAR.csv: lojas e marcas candidatas, com o que já sabemos. Trabalho principal.
- TODAS_AS_MARCAS_DAS_LOJAS.csv: a lista COMPLETA das marcas vendidas nas lojas chilenas (Uncromagnon, DMultisport, Blue Fishing), com a situação no Jigpedia. Você DEVE examinar CADA linha marcada "VERIFICAR", uma por uma, sem pular nenhuma (país de origem com fonte, site/Instagram oficial e se a marca tem metal jig, VIB ou blade jig ≤60 g). Marcas claramente estrangeiras e sem jig podem ser descartadas em UMA linha cada em descartadas.csv, com o país e o motivo. A lista de candidatas do arquivo principal é só um começo, NÃO é exaustiva.
- Jigpedia_marcas_ja_cadastradas_2026-11-16.csv e Jigpedia_modelos_ja_cadastrados_2026-11-16.csv: o que JÁ está no site (252 marcas, 1.576 modelos). NÃO repita marca nem modelo. Já temos SAKANA e BADFISH (Chile), e marcas de Brasil e Argentina.

3. O QUE FAZER
A. Lojas chilenas (Blue Fishing, Pesca Aventura, Uncromagnon, DMultisport): percorra o catálogo de jigs, metal vibs e blades, anote MARCA e modelo de cada produto e identifique MARCAS CHILENAS (ou sul-americanas) que não estejam no arquivo de marcas. Blue Fishing é WooCommerce: leia /wp-json/wc/store/v1/products?per_page=100&page=N (todas as páginas) com Python. Nas outras lojas use o navegador e as páginas /brand/<marca> e /search?q=jig.
B. Para cada marca "VERIFICAR" de TODAS_AS_MARCAS_DAS_LOJAS.csv e para cada candidata (CORVINATOR, SILSTAR BAITS FISHING, Kaze Rig, Lemigo, Mebao, Yokozuna, Pacifik, Sea Boss, Marine Sport, Strike Pro, Black Moose, Kansen e as que você achar): descubra o PAÍS de origem com fonte (site oficial, registro de marca INAPI no Chile, Facebook/Instagram oficial, entrevista, "sobre nós"), o site oficial (se existir), o Instagram oficial, a cidade/região, o ano de fundação e onde fabrica. Se for estrangeira, diga qual país e DESCARTE (só queremos a marca de origem sul-americana, ou uma marca que ainda não esteja no catálogo, de qualquer país, que você encontre pelo caminho).
C. Para BADFISH e SAKANA: procure o SITE OFICIAL, o LOGO oficial (URL direta, verificada), o Instagram oficial, cidade, ano e fabricação, e todos os jigs/VIB/blades ≤60 g que ainda não estejam no arquivo de modelos.
D. Procure em geral por fabricantes artesanais e marcas pequenas chilenas e sul-americanas de jig (Google Chile/Argentina/Peru, Instagram e Facebook OFICIAIS, lojas de pesca regionais, Mercado Libre apenas como pista) e confirme cada uma no site ou rede oficial.

4. COMO ACESSAR (método, na ordem)
a) MODO AGENTE com navegador real: abra a página como uma pessoa, espere o JavaScript, role, abra variações de cor e galerias, anote o URL real de cada imagem.
b) Se um site responder 429/503/timeout: espere 1 a 3 minutos, uma requisição por vez, pausas de vários segundos. NÃO burle captcha, login, paywall ou qualquer proteção; se houver bloqueio explícito, registre e siga.
c) Fontes alternativas: página oficial em outro idioma, PDF de catálogo, sitemap.xml, Wayback Machine, Instagram/Facebook OFICIAL (como pista e para achar a página).
d) PYTHON: decodifique a página corretamente; em WooCommerce leia a Store API (/wp-json/wc/store/v1/); em Shopify, /products.json; extraia tabelas de especificação e variações (cor, peso).
e) VERIFIQUE CADA URL DE IMAGEM com Python (HEAD/GET): só marque "abre" com status 200 e tipo image/*; informe largura x altura. Nunca invente URL.

5. O QUE TRAZER, POR MODELO
Nome, tipo (metal_jig, micro_jig, tungstenio, vib ou blade_jig), URL da página do produto, URL DIRETA (verificada) da foto principal e de CADA cor, pesos ATÉ 60 g com COMPRIMENTO em mm por peso, cores com nome e código e em quais pesos existem, tem_lamina, descrição curta do fabricante, vídeo oficial se houver. Por MARCA: nome, país (com fonte), site e loja oficiais (se houver), Instagram, cidade/região, ano de fundação, onde fabrica (com fonte) e a URL DIRETA E VERIFICADA DO LOGO (obrigatório; se só usa texto, diga isso e mande o texto exato).

6. REGRAS DE HONESTIDADE
- "não encontrado" quando não achar; NÃO invente peso, cor, comprimento, país, URL ou fabricação. Marque confiança (alta, média, baixa) em cada linha.
- Se a marca só vende por lojas e não tem site próprio, diga isso (aceitamos, mas registramos).
- Antes de dizer que não há logo ou foto, releia cabeçalho, rodapé, favicon e código-fonte: nas rodadas anteriores o GPT errou ao afirmar isso.
- Se acabar o limite antes de terminar, entregue o que já tem e liste exatamente o que faltou, linha por linha.

7. ENTREGA: um ÚNICO ZIP com LEIA_PRIMEIRO.md (contagens, resolvido por linha, o que continua bloqueado), marcas_novas.csv, modelos_novos.csv, variantes_cores.csv, imagens_oficiais_diretas.csv, descartadas.csv e base_completa.xlsx. Separador ponto e vírgula, UTF-8 com BOM.
- marcas_novas.csv: nome; nome_ja; pais; pais_fonte; provincia; cidade; ano_fundacao; site; loja_oficial; instagram; logo_url; logo_verificado; fabrica_no_pais; link_origem; observacoes
- modelos_novos.csv: marca; marca_nova_ou_existente; nome_modelo; tipo; pesos_g; comprimento_mm_por_peso; cores; url_pagina; url_foto_principal; tem_lamina; video_youtube; descricao; nivel_confianca; observacoes
- variantes_cores.csv: marca; modelo; peso_g; cor; codigo_cor; url_foto_direta; status_foto
- imagens_oficiais_diretas.csv: marca; modelo; cor; foto_url_direta; largura; altura; pagina_produto; status
- descartadas.csv: marca; nome_modelo; status (excluído ou pendente); motivo; url_referencia
```
