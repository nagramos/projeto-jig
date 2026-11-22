# Projeto Referência Jigpedia — plano de melhoria unificado

Reúne dois planos em um: o que o Claude vem executando (marcas, fichas, SEO) e a análise externa de 22/11/2026 (briefing de produto). Objetivo: ser a referência nacional, depois mundial, de quem pesquisa jigs e quer informação confiável e rápida.

## Os quatro eixos
1. **Confiança e dados** — fichas completas, fontes oficiais, nada inventado (descrições, comprimentos, cores, JAN, fotos).
2. **Descoberta** — o Google e o Bing acharem e entenderem o site (indexação, títulos, famílias, guias por intenção).
3. **Participação e retorno** — dar ao pescador um motivo para voltar e para falar (compartilhar, avisar erro, favoritos, newsletter).
4. **Alcance** — mais marcas, inglês no mesmo nível do português, depois japonês.

## Ordem de trabalho
Regra: primeiro o que impede indexar ou engana o leitor; depois o que aumenta tráfego; depois o que aumenta retorno; por último o que exige operação contínua (moderação).

### Fase 1 — esta semana
| # | Item | Eixo | Origem | Quem |
|---|---|---|---|---|
| 1 | Título honesto, alt único, datas claras, ano nas notícias, meta dos guias (PR 224) | 1 e 2 | análise externa | feito |
| 2 | Páginas "O projeto" e "Contato", sem e-mail (contato pelo Instagram @MacroJig) | 3 | análise externa | Claude |
| 3 | Pedir indexação das páginas de marca no Search Console | 2 | auditoria SEO | dono |
| 4 | Descrições em PT e EN da Major Craft (34 fichas) | 1 | Claude | Claude |
| 5 | Índice (âncoras) nos guias e no glossário | 2 | análise externa | Claude |
| 6 | Botão de compartilhar (WhatsApp, Instagram) e "Viu algum erro?" em jigs e guias | 3 | análise externa | Claude |

### Fase 2 — semanas 2 a 4
| # | Item | Eixo | Origem |
|---|---|---|---|
| 7 | Descrições das demais marcas (Palms, Sea Falcon, Xesta, Jackall, Jackson, Shout e outras): ~280 fichas | 1 | Claude |
| 8 | Texto editorial e famílias nas marcas sem ele (Jackson, Megabass, Hayabusa, Maria, BlueBlue, Breaden) | 1 e 2 | Claude |
| 9 | Comprimentos: hoje só 44% das fichas têm; completar das fontes oficiais | 1 | análise externa |
| 10 | Jigs em ação: miniatura, duração e remoção de repetidos | 3 | análise externa |
| 11 | Notícias: resumo de 2 linhas por item | 3 | análise externa |
| 12 | Favoritos guardados no navegador (sem servidor) | 3 | análise externa |
| 13 | Encurtar as 31 páginas com título longo e tratar as fichas de texto raso | 2 | auditoria SEO |
| 14 | Auditoria semanal (print do Search Console, skill `auditar-seo-jigpedia`) | 2 | Claude |

### Fase 3 — meses 2 e 3
| # | Item | Eixo | Origem |
|---|---|---|---|
| 15 | Guias por intenção de busca: jig para tainha, olho-de-boi, xerelete e dourado; 20 g, 40 g ou 60 g; alternativas fáceis no Brasil | 2 | ambos |
| 16 | Comparador de 2 a 3 jigs | 3 | análise externa |
| 17 | "Meu estojo" (jigs que o pescador tem) | 3 | análise externa |
| 18 | Newsletter semanal, aproveitando a coleta de segunda-feira | 3 | análise externa |
| 19 | Marcas brasileiras (prompt BR-03) | 4 | Claude |
| 20 | Chamadas cruzadas Jigpedia, Jiglab e Bora | 3 | análise externa |

### Fase 4 — a partir do mês 4 (só com tráfego)
- Fotos de pescadores, avaliações e comentários (exigem servidor e moderação; Cloudflare Workers com KV ou D1).
- Desafio mensal no Jiglab, com ranking.
- Versão em japonês para as marcas japonesas; backlinks de fabricantes e comunidades.

## Decididos e não aplicados
- **`Product` e `FAQPage` em dados estruturados:** o Google exige preço ou avaliação no primeiro e restringiu o rich result do segundo; o site já tem BreadcrumbList, WebPage e Article.
- **Links de compra e afiliados:** mudariam o caráter neutro do site; só depois, e declarados.

## Regras que não mudam
- O dono aprova cada merge; mudança visível tem preview.
- Nenhum dado inventado; texto de GPT é conferido na fonte oficial.
- O e-mail do dono nunca aparece no site, nos dados nem nos documentos.

## Como medir
Páginas indexadas, impressões e cliques por país (Search Console), posição das consultas-alvo, CTR, número de marcas com texto editorial, % de fichas com descrição e comprimento, domínios que linkam para o site.
