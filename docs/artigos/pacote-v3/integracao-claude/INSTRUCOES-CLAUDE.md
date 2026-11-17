# INSTRUÇÕES PARA CLAUDE — Jigpedia / seção Artigos (PT-BR)

**Projeto:** Jigpedia (catálogo editorial de metal jigs). **Tecnologia informada pelo editor:** Astro, hospedagem Cloudflare, site estático. **Idioma desta etapa:** português do Brasil; arquitetura pronta para EN/ES futuros, sem tradução automática agora.

## OBJETIVO

Importar **todo o pacote** sem apagar trabalho já existente no site e criar uma seção editorial de artigos/guia em PT-BR, integrando os 17 verbetes, o guia longo, os 7 artigos de apoio e **dois artigos completos de trabalho derivados da Hayabusa HEAT**. Os artigos Hayabusa permanecerão **em rascunho/editorial**, até confirmação de autorização para tradução integral, ilustrações, fotografias e GIFs; os artigos autorais podem prosseguir após revisão de fatos.

## ORDEM DE EXECUÇÃO

1. Ler `LEIA-ME.md`, `fontes.md`, `lacunas.md`, `videos-curadoria.md`, `origem-dos-anexos.md` e **as instruções atuais do repositório Astro**. Não supor onde o projeto guarda conteúdo antes de inspecionar seu código.
2. Criar rotas e coleções editoriais apenas depois de identificar a estrutura real (Astro Content Collections ou equivalente). Preservar slugs atuais do catálogo de jigs e canonicals já existentes.
3. Importar `verbetes/*.md`, `guia-especificacoes.md` e `artigos/*.md` como conteúdo autoral a revisar. Criar tags como **técnica, equipamento, queda, material, micro jig, testes, vídeo**; não inventar marcas/modelos ou associar verbetes a produto sem ficha oficial.
4. Importar `hayabusa-traducoes/*.md` em **status rascunho, visibilidade privada/sem indexação até autorização**. Preservar a sequência, todos os parágrafos, fotos, GIFs, vídeos e títulos. Os comentários `<!-- MIDIA: ... -->` são **slots obrigatórios**: substituir por componente de mídia mantendo seu lugar no fluxo.
5. Ler `espacos-midia.json` ou `.csv`: ambos apresentam um registro por **posição no texto**; um mesmo vídeo pode aparecer na galeria inicial e no trecho correspondente. Preservar ambos se fizer sentido no layout.
6. Usar `manifesto-midia.json` como inventário físico, com dimensões originais. A pasta `midia-referencia/` contém **arquivos dos artigos fornecidos pelo usuário para referência editorial**, NÃO para publicação automática. Preparar área de exibição e manter a publicação inativa enquanto não houver autorização/licença.
7. Para GIF: reservar `aspect-ratio` exato (480/297 ou 720/445, quando indicado) para não causar deslocamento de layout. Deixar em destaque, dentro da seção correta, com legenda em PT-BR e crédito. Um JPEG 720/445 acompanha o *jerk & fall*: **não é GIF**.
8. Para vídeo: reservar player **16:9** com título, link para YouTube e thumbnail opcional **somente se permitido**. Os cinco vídeos Hayabusa possuem IDs específicos no manifesto. **Vídeo principal obrigatório:** `https://www.youtube.com/watch?v=lU2OC_MJzME`, em artigo próprio, preferencialmente no alto da página. Não baixar ou re-hospedar vídeo. `youtube-nocookie.com` e carregamento sob demanda são opções condicionadas às permissões de embed.
9. Nas duas páginas Hayabusa, colocar rótulo editorial visível: "Tradução de trabalho baseada em cópia fornecida — revisão do japonês e direitos de publicação pendentes" enquanto rascunho. Em publicação autorizada: crédito, data de origem, URL canônica original e nota clara de tradução do Jigpedia.
10. Importar `esquemas-vetoriais/` como desenhos **autorais esquemáticos** (sujeitos a revisão técnica); nunca apresentá-los como trajetórias medidas de um produto.
11. Montar índice de artigos com navegação interna e links 'Veja também'. Separar **esquema didático**, **descrição de fabricante** e **ensaio independente** visualmente. Marcar `não verificado` sem esconder.
12. Criar preview das páginas em desktop/mobile; checar imagens e proporções, acessibilidade, lazy loading, links para fontes, contraste e GIFs/iframes sem quebra do layout. Apresentar um relatório de arquivos alterados e pendências de direitos, sem publicar o conteúdo de terceiros por engano.

## PADRÃO DE PÁGINA RECOMENDADO

Cabeçalho: título, resumo, categoria, data de origem, crédito e status da evidência. Corpo: navegação por seções, parágrafos, slots de mídia no local indicado, caixas pequenas de 'Segundo o fabricante' e 'Teste independente' quando necessário. Rodapé: fonte principal, fontes complementares, o que não foi verificado, artigos relacionados e atribuição. Não criar conteúdo adicional não sustentado pelas fontes.

## DIREITOS E STATUS (OBRIGATÓRIO)

- **Textos da Hayabusa:** são traduções integrais de conteúdo de terceiros fornecido pelo editor. Uso editorial privado agora; publicação de tradução completa depende de autorização/licença aplicável.
- **Fotos/GIFs Hayabusa e imagens FP-ORG:** cópias de fontes fornecidas para análise; **licença não verificada**. Não publicar arquivos em `midia-referencia` automaticamente, nem subi-los ao diretório público até liberação de direitos.
- **YouTube:** preservar URL e slot. Link para player oficial; confirmar permissões de incorporação. Não extrair áudio/frames.
- **Imagens geradas no pacote:** `esquemas-vetoriais/*.svg` são nossos desenhos técnicos didáticos, não reproduções verificadas de modelos comerciais.
- **Dados dos fabricantes:** sempre identificados como declarações de fabricante. Números de anos anteriores não significam estoque atual. Não gerar imagem de produto "real" com desenho aproximado sem indicar que é conceitual.

## TAXONOMIA E FATOS-CHAVE

- `micro jig` não tem faixa de massa universal única; consultar ficha oficial de cada exemplo.
- `1号 = 3,75 g` na convenção de peso citada pela Daiwa, diferente do uso de 号 para linhas.
- Centro de gravidade frontal, central e traseiro são posições de equilíbrio, não garantia de queda.
- `シーソーフォール` (*seesaw fall*, queda em gangorra) documentado comercialmente pela Jackall para BIGBACKER Fit Jig, não uma norma geral de hidrodinâmica.
- PALMS Slow Blatt Cast Long: o estudo do FP-ORG é **experimento independente relatado**; não misturar com ficha oficial PALMS ou calcular probabilidade universal a partir das filmagens.
- Para Light Shore Jigging: os **seis GIFs** são dos movimentos 1–6; o movimento 7 (*jerk & fall*) tem **imagem estática**, não inventar GIF inexistente.
- As duas páginas antigas da Shimano mencionadas em conversas anteriores foram descartadas pelo editor. Não reincluí-las na seção com base apenas na lista antiga.

## REFERÊNCIAS COM LINKS E MÍDIA

- Hayabusa metal jigs: https://heat-hayabusa.com/2019/06/24/metaljiggs/
- Hayabusa Light Shore Jigging Parte 2: https://heat-hayabusa.com/2020/03/19/light-shore-jigging-2/
- Coastal Fishing TV: https://www.youtube.com/watch?v=lU2OC_MJzME
- FP-ORG Slow Blatt: https://fp-org.com/slow_blatt_cast_long/
- `integracao-claude/espacos-midia.csv` — lista tabular **de todos os slots** com arquivo e linha.
- `integracao-claude/espacos-midia.json` — a mesma lista, estruturada para processamento.
- `integracao-claude/manifesto-midia.json` — inventário dos arquivos de imagem/GIF retirados dos três ZIPs do usuário e cinco URLs de vídeos Hayabusa.
- `midia-referencia/` — fotos/GIFs sob restrição para consulta e layout. Recriar desenhos próprios ou obter permissão para republicar.

## CRITÉRIOS DE ACEITE

1. Existe um espaço visual para **cada GIF e cada vídeo** registrado no manifesto de posições, no local correto do parágrafo; nenhum desapareceu na importação.
2. Nenhum GIF é substituído por vídeo, nenhuma imagem estática é rotulada como GIF, e nenhum video do YouTube foi baixado.
3. A página do vídeo Coastal Fishing tem **player/link 16:9 em destaque**.
4. Todos os **17 verbetes**, **7 artigos de apoio**, **2 traduções integrais de trabalho** e **1 guia de especificações** podem ser localizados no acervo, com o status de publicação apropriado.
5. A reprodução completa de texto/arte de terceiros **permanece despublicada** enquanto não houver liberação de direitos.
6. SEO: canonicals, metatags e hreflang só para idiomas existentes, sem criar rotas EN/ES vazias indexáveis.
7. O relatório final do Claude cita exatamente quais arquivos foram criados ou editados, quais URLs funcionaram e quais pendências permaneceram `não verificado`.
