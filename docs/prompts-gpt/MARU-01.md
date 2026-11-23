# MARU-01: Marushin / Dragon (mr-dragon.jp): 19 fichas importadas sem descrição nem cores

Para rodar no ChatGPT com navegação e nível alto, em conversa nova. O retorno vem em JSON; a sessão do Claude valida e importa. Salvar o retorno em `docs/retornos-gpt/` antes de importar.

```text
Para cada modelo abaixo, entregue em JSON os campos: "slug", "pagina", "descricao_ja", "descricao_pt", "descricao_en", "cores" (lista de objetos {"nome_ja","nome_pt","pesos_g" disponíveis nessa cor, "codigo" se houver}, copiando os nomes de cor da página/catálogo oficial, sem deduzir de rótulos de JAN), "fonte". Para modelos só com catálogo em PDF (mr-dragon.jp/cms/wp-content/uploads/marushin2026catalog.pdf, marushin2025catalog.pdf), use a página indicada em "pagina" e diga o número da página do PDF.

Regras (valem para todos os modelos):
1. Abra a página oficial do modelo (o endereço da lista; se estiver fora do ar, procure a ficha no site oficial da marca). Não use blogs, lojas, relatos de pescadores nem resenhas.
2. "descricao_ja": copie LITERALMENTE o texto oficial em japonês, sem resumir nem reescrever. Se não conseguir copiar o original, escreva exatamente "texto original não obtido" (nunca um resumo no lugar).
3. "descricao_pt" e "descricao_en": tradução fiel do japonês, sem acrescentar nada; afirmações do fabricante atribuídas a ele ("segundo a <marca>").
4. Se a página não existir, escreva "página não encontrada". Se um dado não existir na página, "não verificado". Não invente.
5. Devolva um único bloco JSON (lista), um objeto por modelo, e no final uma linha dizendo quantos modelos você NÃO conseguiu cobrir.

Modelos (slug | nome | página oficial):
amberjack | Amberjack | https://www.mr-dragon.jp/products/sea-fishing/fishing-lure/10359/
cool-6 | Cool-6 | https://www.mr-dragon.jp/products/sea-fishing/fishing-lure/1926/
deep-schleder | Deep Schleder | https://store.shopping.yahoo.co.jp/fishing-tsuribitokan/4535090140603.html
desire | DESIRE | https://www.mr-dragon.jp/cms/wp-content/uploads/marushin2025catalog.pdf
drag-jig | Drag Jig | https://www.mr-dragon.jp/products/sea-fishing/fishing-lure/1845/
fouredge-foxy | FourEdge Foxy | https://www.mr-dragon.jp/cms/wp-content/uploads/marushin2026catalog.pdf
fouredge-jaggy | FourEdge Jaggy | https://www.mr-dragon.jp/products/sea-fishing/fishing-lure/4137/
fu-ga | FU-GA | https://www.mr-dragon.jp/cms/wp-content/uploads/marushin2025catalog.pdf
gto | G・T・O | https://www.mr-dragon.jp/products/sea-fishing/fishing-lure/4428/
jikiden-jig-kaido | Jikiden Jig Kaidō | https://www.mr-dragon.jp/products/sea-fishing/fishing-lure/8002/
little-giant | Little Giant | https://www.mr-dragon.jp/cms/wp-content/uploads/catalog2023/catalog2023.pdf
love-jigs | Love Jigs | https://www.mr-dragon.jp/products/sea-fishing/fishing-lure/4898/
maneuver-osj | Maneuver-OSJ | https://www.mr-dragon.jp/products/sea-fishing/fishing-lure/11146/
pentatonic | PENTATONIC | https://www.mr-dragon.jp/cms/wp-content/uploads/catalog2023/catalog2023.pdf
ryuga | Ryūga | https://www.mr-dragon.jp/products/sea-fishing/fishing-lure/5853/
schleder-ct | Schleder-CT | https://www.mr-dragon.jp/cms/wp-content/uploads/marushin2025catalog.pdf
schleder | Schleder | https://www.mr-dragon.jp/cms/wp-content/uploads/catalog2023/catalog2023.pdf#page=17
shakunetsu | Shakunetsu | https://www.mr-dragon.jp/cms/wp-content/uploads/marushin2025catalog.pdf
slda-jig | SLDA Jig | https://www.mr-dragon.jp/products/sea-fishing/fishing-lure/10479/
```

## Regras de importação (Claude)
- Gravar `description.ja` só quando for literal (nunca "texto original não obtido"); `description.pt/en` somente das traduções entregues; `source.note` informando que o texto vem da página oficial.
- Amostrar 3 afirmações contra a página oficial antes de mesclar. Fichas com "página não encontrada" ficam como estão.
