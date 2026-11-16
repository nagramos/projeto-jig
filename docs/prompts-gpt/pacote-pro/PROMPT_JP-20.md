# JP-20: Pesquisa profunda com navegador real (ChatGPT Pro) para fechar as pendências do Jigpedia

Use o ChatGPT no modo mais forte da sua assinatura paga/Pro: **modelo mais avançado com raciocínio estendido, Deep Research, modo Agente (navegador real com cliques) e Python (análise de dados)**. Anexe TODOS os arquivos deste ZIP e cole o bloco abaixo.

```text
VOCÊ É O PESQUISADOR-CHEFE DO JIGPEDIA, uma enciclopédia de metal jigs. Use TODOS os seus melhores recursos: raciocínio estendido, Deep Research, o modo Agente com NAVEGADOR REAL (abrir páginas, clicar, rolar, aceitar cookies, esperar o carregamento) e a ferramenta Python. Trabalhe com calma e persistência: esta tarefa é grande e vale a pena gastar o tempo e os passos necessários. NÃO resuma nem pare no meio; só entregue quando tiver processado TODAS as linhas do arquivo principal.

1. O QUE O JIGPEDIA ACEITA (somente isto)
- METAL JIGS (inclui micro jigs e jigs de tungstênio), VIB / METAL VIBRATION e BLADE JIGS (jigs com lâmina na cauda). Família com pelo menos UMA versão de até 60 g; liste só os pesos até 60 g e anote se a linha tem pesos maiores.
- NÃO ENTRAM: spoons/colheres, plugs, minnows e jig minnow, pencils, softbaits, jig heads, tairaba/tenya/inchiku/kabura, egi e squid jigs (スッテ), iscas híbridas metal + soft, sabiki, varas, carretilhas, linhas, anzóis e acessórios. Se a dúvida for "é colher ou jig?", registre como "pendente_tipo" e explique.

2. ARQUIVOS ANEXOS
- SITES_E_MARCAS_PARA_PESQUISAR.csv: o seu trabalho principal (17 linhas: sites que não conseguimos abrir ou itens com foto/logo faltando). Para CADA linha, traga TUDO que falta.
- yahoo_marcas_pendentes_da_lista.csv: 74 marcas do menu do Yahoo! JAPAN sem site oficial confirmado (prioridade baixa; só depois das linhas principais).
- Jigpedia_marcas_ja_cadastradas_2026-11-16.csv e Jigpedia_modelos_ja_cadastrados_2026-11-16.csv: o que JÁ está no site (250 marcas, 1.558 modelos). NÃO repita marca nem modelo. Compare por nome em japonês, kana e romaji e por variações ("ver.2", "Ⅱ", "TG").

3. COMO ACESSAR OS SITES (método, na ordem)
a) MODO AGENTE com navegador real: abra a página como uma pessoa faria, espere o JavaScript carregar, role a página inteira, abra as abas de especificação/cores/galeria, clique nas miniaturas e nas variações de cor e anote o URL real de cada imagem (botão direito/inspecionar, ou o endereço da imagem aberta). Isso resolve sites que dependem de JavaScript (páginas "vazias").
b) Sites que respondem 429 (muitas requisições) ou 503/timeout: espere 1 a 3 minutos e tente de novo; faça no máximo uma requisição por vez, com pausas de vários segundos entre páginas; não abra dezenas de abas em paralelo. Tente em outro horário se necessário. É permitido e esperado insistir de forma educada; NÃO é permitido burlar captcha, login, paywall, robots.txt de áreas privadas ou qualquer proteção. Se aparecer captcha ou bloqueio explícito, pare nesse site, registre e siga adiante.
c) Fontes oficiais alternativas: página do produto em outro idioma (/en/), PDF do catálogo oficial, sitemap.xml, loja oficial (BASE, STORES, Shopify, Rakuten oficial), página de novidades, Instagram/X OFICIAL da marca (só como pista e para achar a página), Wayback Machine (web.archive.org) e cache público.
d) PYTHON, para o que for de máquina: baixe/abra o HTML bruto e decodifique corretamente (UTF-8, EUC-JP, Shift_JIS); em sites Shopify leia /products.json; em sites WordPress leia /wp-json/wp/v2/; em BASE leia as páginas /items/NNN; leia o sitemap.xml; extraia tabelas de especificação, JANs (13 dígitos) e cores; para PDFs use extração de texto e, se o texto vier ilegível, leia as páginas como imagem e transcreva.
e) VERIFIQUE CADA URL DE IMAGEM com Python (requisição HEAD/GET): só marque "abre" se retornar status 200 e tipo image/*; informe largura x altura. URL de miniatura (thumb, -150x150) deve ser trocada pelo arquivo original/maior quando existir. Se não abrir, diga "não abriu" e o motivo (403, 404, timeout). NUNCA invente uma URL.
f) Anúncio de loja (Yahoo!ショッピング, Rakuten) só serve como PISTA e como último recurso para foto, sempre dizendo que é foto de loja; o fabricante manda.

4. O QUE TRAZER, POR MODELO (todos os campos que o site mostrar)
Nome (e em japonês), tipo (metal_jig, micro_jig, tungstenio, vib ou blade_jig), URL oficial da página do produto, URL DIRETA (verificada) da foto principal e, SEPARADA, de CADA COR (uma foto por cor sempre que o site tiver), pesos ATÉ 60 g com COMPRIMENTO em mm por peso, cores com nome em japonês e código, quais cores existem em quais pesos, tem_lamina (sim/não), JAN por cor e peso, descrição curta do fabricante (em japonês, copiada), vídeo oficial (YouTube) se houver, preço (opcional). Por MARCA NOVA: nome (e em japonês), site e loja oficiais, país, província, cidade, ano de fundação, onde fabrica (com fonte) e a URL DIRETA E VERIFICADA DO LOGO (obrigatório; se a marca só usa texto, diga isso e mande o texto exato).

5. REGRAS DE HONESTIDADE
- Dado que não encontrar: "não encontrado". NÃO invente peso, cor, comprimento, JAN, fabricação ou URL. Marque o grau de confiança (alta, média, baixa) em cada linha.
- Confira SEMPRE no site do fabricante. Quando o dado vier de revendedor, diga qual.
- Se o site mostrar o comprimento com unidade estranha (por exemplo "nn" no lugar de "mm"), copie como está e avise.
- Se a foto de um peso for de outro peso (o site avisa), registre e não finja que é do peso exato.
- Antes de dizer que "não há logo/foto" releia a página inteira, o cabeçalho, o rodapé, o favicon e o código-fonte: nas rodadas anteriores o GPT errou ao afirmar isso quando havia.
- Itens "esgotado" continuam sendo modelos válidos; diga que estão esgotados.

6. ORDEM DE TRABALHO E ENTREGA
Processe as linhas de prioridade 1-alta, depois 2-media, depois 3-baixa e, por último, os itens do Yahoo. Se acabar o seu limite de passos antes de terminar, entregue o que já tem e liste exatamente o que faltou, linha por linha (não entregue vazio).
ENTREGA: um ÚNICO ZIP com LEIA_PRIMEIRO.md (contagens, o que foi resolvido por linha do arquivo principal, o que continua bloqueado e por quê), marcas_novas.csv, modelos_novos.csv, variantes_cores_JAN.csv, imagens_oficiais_diretas.csv (uma linha por foto, com largura x altura e status "abre/não abriu"), descartadas.csv e base_completa.xlsx. Separador ponto e vírgula, UTF-8 com BOM.
- marcas_novas.csv: nome; nome_ja; pais; provincia; cidade; ano_fundacao; site; loja_oficial; logo_url; logo_verificado; fabrica_no_pais; link_origem; observacoes
- modelos_novos.csv: marca; marca_nova_ou_existente; nome_modelo; nome_ja; tipo; pesos_g; comprimento_mm_por_peso; cores_nome_url_foto; url_pagina_oficial; url_foto_principal; tem_lamina; video_youtube; descricao_ja; nivel_confianca; observacoes
- variantes_cores_JAN.csv: marca; modelo; peso_g; cor_japones; codigo_cor; jan; url_oficial; url_foto_direta; status_foto
- imagens_oficiais_diretas.csv: marca; modelo; cor; foto_url_direta; largura; altura; pagina_produto; status
- descartadas.csv: marca; nome_modelo; status (excluído ou pendente); motivo; url_referencia
```
