# Jigpedia | Metal jigs japoneses de ajing até 6 g

Pesquisa em 5 de dezembro de 2026, horário de Brasília.

| Resultado | Quantidade |
|---|---:|
| Registros no CSV recebido | 1761 |
| Registros com país JP no CSV recebido | 1205 |
| Modelos na seção de cadastrados do Markdown | 104 |
| Marcas nessa seção | 51 |
| Marcas obrigatórias com consulta documentada | 37 |
| Modelos novos confirmados | 11 |
| Complementos | 7 |
| Fabricantes com pelo menos um registro nesta entrega | 13 |
| Exclusões documentadas | 40 |
| Pendências documentadas, inclusive falhas de acesso | 48 |
| Endereços distintos de imagem em modelos | 29 |
| Endereços de imagem que retornaram HTTP 200 e imagem | 28 |

## Importação

- Os três CSVs usam UTF-8 com BOM, ponto e vírgula e fração decimal com ponto. Os cabeçalhos preservam o esquema solicitado.
- Em `pesos_g`, a barra vertical separa gramaturas. Em `comprimento_mm_por_peso`, `peso=mm` associa uma medida ao peso. `≈` indica dimensão aproximada na fonte.
- Em `cores`, cada par usa `nome_ja|url_foto` e os pares são separados por ` || `. Em alguns casos uma imagem coletiva mostra mais de uma cor. Isso está assinalado nas observações.
- As linhas `complemento` trazem apenas os campos a acrescentar. O valor `não encontrado` sinaliza campo sem nova informação aplicável. Preserve o valor disponível do Jigpedia ao fazer a mesclagem. Os links adicionais, o histórico das fichas e a loja oficial do produto, quando encontrados, estão em `observacoes`.
- O Excel replica os três CSVs e inclui `Fotos` com o resultado individual de abertura e `Varredura` com as 37 marcas obrigatórias. Os JANs permanecem como texto.

## Critérios e evidência

- A inclusão exige metal jig integral, pelo menos uma gramatura entre 0,3 e 6 g e evidência de indicação ou uso em ajing. Todas as demais gramaturas confirmadas de um modelo novo aparecem no CSV e as acima de 6 g também aparecem nas observações.
- País identifica a empresa ou a marca responsável. A produção física na China declarada pela DAISO está documentada nos complementos.
- Confiança alta usa ficha ou documentação da própria marca para a identificação e as especificações centrais. Confiança média indica que alguma informação decisiva veio de um varejista. Matérias ajudaram a localizar nomes e contextos de uso. Pesos, cores e comprimentos vieram de fabricantes, catálogos, embalagens ou varejistas identificados.
- Campos indisponíveis usam `não encontrado`. Disponibilidade de estoque, página histórica e ausência em menu atual não bastaram para afirmar descontinuação. Em modelos antigos, as gramaturas reunidas representam as versões confirmadas. Algumas grades históricas, medidas e imagens por cor continuam incompletas.
- Apliquei o corte de categoria também aos itens já cadastrados que apareceram na pesquisa. NANOVIB e Blaze Bean são VIBs. Okashira Head e Screwhead são jig heads. A loja Point descreve Daiwa Mametan como spoon de tungstênio. A TICT, por sua vez, identifica o MAETEL mini como jig integral de liga com corpo assimétrico. Mantive-o no recorte de jigs de liga.
- Ocean Ruler Mini e Mini II têm os mesmos 21 JAN. A página histórica entrou como complemento. Maria Little Bit e Little Bit AH têm nomes e fichas comerciais distintos. Toukon Jig Jr. e Core jr têm páginas, corpos e paletas distintos. O Prisoner de 1,5 g vendido como edição de 2021 é complemento do modelo de chumbo, com dois JAN verificados no varejo.
- A busca por criadores e marcas menores incluiu BASE, Yahoo! Shopping, Rakuten, Mercari Shops e buscas em lojas especializadas. TRH da RUNA HISANO tem oferta comercial e origem empresarial japonesa verificadas. Os anúncios avulsos sem fabricante comprovado ficaram pendentes.

## Cobertura e acessos

A lista de 37 marcas indica as consultas realizadas. A cobertura de produtos descontinuados depende de catálogos, páginas indexadas e estoques antigos preservados. Algumas grades e páginas oficiais ficaram inacessíveis, por isso o pacote não comprova que todos os modelos históricos ou artesanais tenham sido localizados. A planilha registra quais marcas e candidatos ainda têm essas lacunas. Falhas de acesso aparecem em `descartadas.csv` com os endereços afetados.

- **Arukazik Japan** — timeout de conexão em 2 endereços.
- **HAYABUSA** — HTTP 404 em 1 endereço.
- **HAYABUSA** — timeout de conexão em 2 endereços.
- **JAZZ** — HTTP 503 em 3 endereços.
- **Ocean Ruler** — HTTP 503 em 3 endereços.
- **Ocean Ruler** — timeout de conexão em 1 endereço.
- **RUNA HISANO** — HTTP 429 em 4 endereços.
- **RUNA HISANO** — timeout de conexão em 1 endereço.
- **SHIMANO** — HTTP 403 em 4 endereços.
- **SMITH** — HTTP 202 em 1 endereço.
- **SMITH** — HTTP 503 em 1 endereço.
- **SMITH** — timeout de conexão em 2 endereços.
- **ValkeIN** — timeout de conexão em 3 endereços.

O Shift_JIS do site TICT e o EUC-JP de páginas comerciais no Rakuten foram interpretados. As respostas de bloqueio e timeout ficaram registradas. Algumas páginas oficiais estavam visíveis no índice público, o que está identificado na origem dos dados em questão.
