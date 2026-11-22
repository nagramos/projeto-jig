---
name: auditar-seo-jigpedia
description: Audita o Jigpedia (jigpedia.com) para busca — SEO técnico, indexação no Google e no Bing, conteúdo, imagens, idiomas e autoridade — e propõe, em ordem de prioridade, os próximos passos para o site virar a referência nacional e depois mundial em jigs. Use quando o dono pedir auditoria, "como melhorar o Google", "o que falta indexar", revisão semanal do Search Console ou plano de crescimento do site.
---

# Auditar o Jigpedia para busca

Objetivo do projeto: o Jigpedia ser a fonte **confiável e rápida** para quem pesquisa jigs, primeiro no Brasil (PT-BR) e depois no mundo (EN, e JA para as marcas japonesas). Esta skill mede onde o site está, aponta o que travar ou ajudar a indexação e entrega um plano priorizado. Ela **audita e propõe**; mudanças no site seguem o fluxo do projeto (abaixo).

## Regras do projeto (valem sempre)
- O dono aprova cada merge. Mudança que o visitante vê tem preview antes. Um PR por tema; build verde antes de abrir o PR.
- Nunca inventar dado. Todo fato novo vem de fonte oficial aberta agora; texto de GPT é conferido contra o site oficial antes de entrar (o que não confere sai, e o PR diz o quê).
- Nunca prometer primeira posição no Google. Dizer o que se pode influenciar (indexação, relevância, autoridade) e o que não se controla (concorrência, tempo, backlinks).
- Dados estruturados só com tipos e campos que o Google aceita. Já tiramos `Product` sem `offers`/`review`/`aggregateRating` (PR 180). Rich results de FAQ estão restritos desde 2023: o FAQ serve ao leitor, não ao snippet.
- Nunca indexar `/gpt/` (já tem `noindex` em `public/_headers`).
- Páginas privadas ou internas não vão ao sitemap. Não copiar descrições dos fabricantes.

## Passo 1 — Auditoria técnica do que está no repositório
1. `npm run build` (gera `dist/`).
2. `node ferramentas/auditar-seo.js` — resumo; `--detalhe <verificação>` lista as páginas; `--tipo fabricantes|jigs|peso|pais|aprenda|noticias` restringe; `--json` para comparar com a auditoria anterior.
   Confere por página: título (25–65 car.), descrição (70–170), canônico, hreflang, h1, imagem Open Graph, JSON-LD válido, `Product` sem oferta, `alt` das imagens, texto raso (<150 palavras), títulos e descrições duplicados, links internos quebrados, páginas órfãs, cobertura do sitemap.
3. `node ferramentas/auditoria.js` — qualidade dos **dados** (fichas sem foto, cores duplicadas, imagem inexistente). Dado ruim vira página fraca.
4. Para o que o script não cobre, abrir amostras: uma ficha de jig PT e EN, uma página de marca, um artigo de Aprenda, a home. Ler o HTML gerado, não só os números.

## Passo 2 — Site publicado
- `node ferramentas/auditar-seo.js --vivo` (robots.txt, `sitemap.xml`, `sitemap-imagens.xml`, redirecionamento do `www`).
- Conferir com `curl -I`: 200 nas páginas, `cache-control`, `x-robots-tag` onde deve ter, ausência de cadeias de redirecionamento, HTTPS.
- Comparar o publicado com o `dist/`: a Cloudflare leva alguns minutos para publicar; se o publicado estiver defasado, anotar.

## Passo 3 — Visibilidade na busca (WebSearch)
- `site:jigpedia.com` e `site:jigpedia.com/fabricantes/` (quantas páginas o Google mostra; títulos e descrições que aparecem).
- Consultas-alvo reais, uma lista por idioma, por exemplo: "jigs <marca>", "<modelo> peso cores", "diferença <modelo A> <modelo B>", "jig para <peixe>", "<modelo> JAN", e em japonês para as marcas japonesas. Para cada uma: quem ocupa o topo (fabricante, loja, blog, fórum), que tipo de página é, que recursos aparecem (imagens, vídeo, PAA). O Jigpedia ganha onde nenhum desses tem a ficha completa e neutra (todos os pesos, cores, medidas, JAN, comparações).
- Registrar posição só como indício; a fonte de verdade é o Search Console.

## Passo 4 — Search Console e Bing (o dono, por print)
A skill não acessa o Search Console. Pedir prints, nesta ordem:
1. **Páginas** (Indexação): quantas indexadas × não indexadas; motivos ("Rastreada, mas não indexada", "Descoberta, mas não indexada", "Duplicada", "Canônica alternativa").
2. **Sitemaps**: `sitemap.xml` e `sitemap-imagens.xml` com status "Êxito" e contagem de URLs descobertas.
3. **Desempenho**: últimos 28 dias, por consulta e por página; filtrar país Brasil; CTR baixo com muitas impressões = título e descrição a melhorar.
4. **Melhorias e Experiência**: Snippets de produto (deve zerar), Core Web Vitals, HTTPS.
5. **Inspeção de URL** nas páginas novas (limite ~10 pedidos/dia; priorizar marcas e fichas novas).
6. Bing Webmaster Tools: importar do Google, enviar sitemaps. `node ferramentas/indexnow.js [/caminho/]` avisa Bing e Yandex de páginas novas ou mudadas (o Google não usa IndexNow).

## Passo 5 — Conteúdo e autoridade (o que faz uma referência)
- **Cobertura editorial**: quantas marcas têm texto editorial, famílias e FAQ (`data/manufacturers/<id>.json` → `editorial`)? Hoje: Major Craft, Shimano, Little Jack, Daiwa, Palms, DUO. Listar as demais por tamanho de catálogo para decidir a ordem (ver `docs/prompts-gpt/SEO-02.md` e `ferramentas/gerar-gpt-seo02.js`).
- **Páginas de entrada por intenção**: marca, família, ficha, peso, país, glossário, guias. Procurar buracos: peixe-alvo, técnica, tabela comparativa, "gramas e gō".
- **Confiança (E-E-A-T)**: fontes citadas com link, datas de conferência, quem escreve, como corrigir um erro, página sobre o projeto. Para cada marca sem fontes visíveis, apontar.
- **Imagens**: `sitemap-imagens.xml`, `alt` com modelo + marca + cor, peso dos arquivos, capas sem selo (GLOW/UV) nos cards.
- **Idiomas**: EN completo nas marcas e fichas; `hreflang` recíproco; avaliar JA para as marcas japonesas e ES depois do EN (ver `docs/Idiomas-e-SEO.md`).
- **Velocidade**: Core Web Vitals no mobile (a maioria dos pescadores vem do celular); imagens WebP, tamanho de HTML, JavaScript.
- **Links e presença**: sem comprar links. Caminhos legítimos: fabricantes linkando a ficha, comunidades e fóruns de pesca, YouTube e Instagram com link, imprensa especializada, guias e dados que outros queiram citar (tabelas de peso, glossário, comparadores).

## Passo 6 — Relatório
Salvar em `docs/auditorias/AAAA-MM-DD.md` e resumir no chat. Estrutura:
1. **Placar**: números da auditoria técnica (comparar com a anterior: o que melhorou, o que piorou).
2. **Indexação**: páginas no Google, motivos de não indexação, o que pedir ao dono.
3. **Visibilidade**: consultas em que aparece, onde deveria, quem ocupa o topo.
4. **Achados priorizados**: cada um com evidência (URL ou número), impacto (alto/médio/baixo), esforço (horas), quem faz (Claude ou dono).
5. **Plano**: 7 dias, 30 dias, 90 dias.
6. **Riscos e não fazer**.
7. **Pedidos ao dono** (prints, decisões, aprovações).

Priorizar assim: (1) o que impede indexar (robots, canônico, hreflang quebrado, páginas fora do sitemap, erro de dados estruturados); (2) o que ajuda o Google a entender (título e descrição por intenção, texto editorial, famílias, links internos); (3) o que constrói autoridade (fontes, páginas de referência, backlinks); (4) expansão (novas marcas, idiomas).

## Roadmap de longo prazo (para propor, não para impor)
- **Fase 1, Brasil (0–6 meses):** todas as marcas relevantes com texto conferido; marcas brasileiras (prompt BR-03); guias por peixe e técnica; glossário completo; internas cruzadas ficha ↔ família ↔ guia; Search Console semanal aos sábados.
- **Fase 2, mundo (6–18 meses):** EN com o mesmo nível do PT; JA nas marcas japonesas (nomes em japonês batem com a busca de lá); página de dados abertos (tabelas de peso/medida/JAN) para citação; presença em Bing, Yahoo Japan e Naver.
- **KPIs mensais:** páginas indexadas, impressões e cliques por país, posição média das consultas-alvo, CTR, número de domínios que linkam, marcas com texto editorial, % de fichas completas (foto, peso, cor, JAN).

## Linha de base
A primeira rodada (22/11/2026) está em `docs/auditorias/2026-11-22.md`. Comparar a cada nova auditoria.
