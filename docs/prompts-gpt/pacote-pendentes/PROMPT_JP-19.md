# JP-19: Sites bloqueados, marcas pendentes e fechamento da base Yahoo

Copie o bloco abaixo e anexe TODOS os arquivos deste ZIP.

```text
Você vai fechar as pendências de pesquisa de METAL JIGS do Jigpedia, uma enciclopédia de metal jigs. O Jigpedia aceita metal jigs, micro jigs, jigs de tungstênio, jigs com lâmina na cauda (blade jigs), VIB e metal vibration, jigs com saia, kabura, tairaba (cabeças e completos), tenya, inchiku, jigs de lula (chumbo), jig head com isca natural, jigs híbridos (metal + soft) e jig minnow. Só entra família com pelo menos UMA versão de até 60 g (liste só os pesos até 60 g e anote se a linha tem pesos maiores). NÃO entram: spoons/colheres, plugs/minnows comuns, softbaits, jig heads só com worm e egi comum.

ARQUIVOS ANEXOS
1. SITES_E_MARCAS_PARA_PESQUISAR.csv: sites e marcas que o nosso lado NÃO conseguiu abrir (bloqueio, timeout, limite de requisições, site em manutenção) e o que já sabemos de cada um. Este é o seu trabalho principal.
2. yahoo_marcas_pendentes_da_lista.csv: 74 marcas do menu do Yahoo! JAPAN cujo site oficial não foi confirmado.
3. Jigpedia_marcas_ja_cadastradas_2026-11-15.csv e Jigpedia_modelos_ja_cadastrados_2026-11-15.csv: tudo o que JÁ está no site (247 marcas, 1.550 modelos). NÃO repita marca nem modelo que esteja neles; compare também pelo nome em japonês, kana e romaji e por variações como "ver.2" e "Ⅱ". Se a marca já existe, traga só modelos, pesos ou cores que faltam.

O QUE FAZER
A. Para cada linha de SITES_E_MARCAS_PARA_PESQUISAR.csv, abra o site oficial (se bloquear, tente a loja oficial, a página do produto, o catálogo em PDF, o Google Cache/Wayback Machine e o Yahoo!ショッピング como pista, sempre confirmando no site do fabricante quando possível) e traga TODOS os modelos elegíveis (≤60 g), não só os que já citamos.
B. Para cada marca de yahoo_marcas_pendentes_da_lista.csv, ache o site oficial (Yahoo! JAPAN, Google, Instagram só como pista) e verifique se há modelo elegível.
C. Procure também, no Yahoo!ショッピング (shopping.yahoo.co.jp), marcas e modelos de metal jig, blade jig, VIB, tairaba e tungstênio que NÃO estejam na lista de marcas/modelos já cadastrados, e confirme no site oficial.

REGRAS DE HONESTIDADE
- Dado que não encontrar: escreva "não encontrado". NÃO invente peso, cor, comprimento, JAN ou fabricação.
- Confira sempre no SITE DA PRÓPRIA MARCA. Anúncio e revendedor só como apoio, e diga qual.
- NÃO contorne captcha, bloqueio ou limite de acesso de forma ilegítima. Se um site continuar bloqueando depois de tentar as vias legítimas acima (aguardar, outra página oficial, cache público), registre em descartadas.csv com o motivo e NÃO conclua que a marca ou o modelo não existe.
- Se a página abrir com texto ilegível (EUC-JP, Shift_JIS), decodifique antes de desistir.
- Conteúdo marcado como gerado por IA, ou foto de Instagram sem página de produto, não prova que o produto existe: marque "pendente".
- Traga a URL DIRETA de cada arquivo de imagem (.jpg, .png, .webp) e diga se ela abre. O GPT já errou ao dizer que não havia logo ou foto quando havia: procure de novo antes de dizer que não existe. Foto de loja só serve se o fabricante não tiver foto.
- Cada modelo precisa de página de produto própria com foto oficial. Marca precisa de site ou loja própria e de LOGO (URL direta do arquivo; se só usa texto, diga isso).

O QUE TRAZER
- Por marca nova: nome (e em japonês), site oficial, loja oficial, país, província, cidade, ano de fundação, onde fabrica (com a fonte), URL direta do logo.
- Por modelo: nome (e em japonês), tipo (metal_jig, micro, tungstênio, blade, vib, tairaba, tenya, híbrido...), URL oficial, URL direta da foto principal, pesos até 60 g com COMPRIMENTO em mm por peso, cores (nome japonês) com URL da foto de cada cor quando o site tiver, tem_lamina (sim/não), JAN por cor e peso quando o site mostrar, descrição curta do fabricante e vídeo oficial (YouTube) se houver. Preço é opcional.

FORMATO DE ENTREGA: um único ZIP com LEIA_PRIMEIRO.md (contagens, critérios, advertências, o que ainda ficou bloqueado), marcas_novas.csv, modelos_novos.csv, variantes_cores_JAN.csv, imagens_oficiais_diretas.csv, descartadas.csv e base_completa.xlsx. Separador de colunas: ponto e vírgula.
- marcas_novas.csv: nome; nome_ja; pais; provincia; cidade; ano_fundacao; site; loja_oficial; logo_url; fabrica_no_pais; link_origem; observacoes
- modelos_novos.csv: marca; marca_nova_ou_existente; nome_modelo; nome_ja; tipo; pesos_g; comprimento_mm_por_peso; cores_nome_url_foto; url_pagina_oficial; url_foto_principal; tem_lamina; video_youtube; nivel_confianca; observacoes
- variantes_cores_JAN.csv: marca; modelo; peso_g; cor_japones; jan; url_oficial; url_foto_direta; status_foto
- imagens_oficiais_diretas.csv: marca; modelo; cor; foto_url_direta; pagina_produto; status
- descartadas.csv: marca; nome_modelo; status (excluído ou pendente); motivo; url_referencia
No LEIA_PRIMEIRO.md informe quantas marcas e modelos novos entraram, quantos ficaram de fora e por quê, e quais sites continuaram bloqueados.
```
