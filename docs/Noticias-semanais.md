# Jig News (notícias do mundo do jig) — regra semanal

**Regra do site, para sempre:** toda **segunda-feira de manhã** (horário de Brasília) faz-se a curadoria das notícias de pesca relacionadas a jigs, shore jigging / LSJ / SLSJ e surf com iscas artificiais. O resultado aparece na home (linha "Notícias do mundo do jig") e em `/noticias/` (PT) e `/en/noticias/` (EN).

## Fontes (endereços em `data/fontes-novidades.json`)
- LureNewsR — `https://www.lurenewsr.com/category/newrelease/feed/`, `.../aomono/feed/`, `.../jigging/feed/`, `.../lure/feed/`
- Lure Magazine Plus — `https://plus.luremaga.jp/feed/` (o feed da categoria Shore Jigging está parado)
- TSURI HACK — `https://tsurihack.com/author/product_news/feed`, `https://tsurihack.com/categories/salt-shore/shore-jigging/feed`
- ANGLERS foi descartado (rede social, não traz novidades de produto).

## Como fazer (toda segunda)
1. Ler os feeds acima (só RSS público; nunca contornar bloqueios nem verificações).
2. Filtrar por assunto: ジグ, ジギング, メタル, ショア, サーフ, ヒラメ, シンペン, ブレード, バイブ, 青物, SLS… Descartar vara, roupa, evento sem relação e conteúdo repetido.
3. Escolher de 6 a 8 itens da semana e acrescentar no topo de `data/noticias.json` (os antigos ficam como arquivo): `data` (AAAA-MM-DD), `fonte`, `url`, `tema` (`metal`, `blade`, `lsj`, `surf` ou `isca`), `pt` e `en` (tradução curta); `ja` (título original) é opcional e não aparece no site.
3b. **Traduzir os títulos para o português** (e para o inglês, quando o original é japonês): rodar `node ferramentas/noticias/pendentes-traducao.js`, traduzir o que aparecer e acrescentar em `data/noticias-traducoes.json` (`id` → `pt`/`en`). O site mostra o título em português e o original logo abaixo; sem tradução, aparece só o original. A coleta automática não traduz.
4. Usar o mesmo lote para apontar **lançamentos novos de jigs** a importar no catálogo (os sites dos fabricantes estão em `data/fontes-novidades.json`) e avisar o Nik.
5. Branch nova a partir de `origin/main`, PR; o merge só com a aprovação do Nik.

## Limites
- Mostrar **só título, fonte, data e link**; nunca copiar texto de matéria nem foto.
- Links abrem a matéria original em outra aba.
- A home mostra os 6 mais novos; `/noticias/` mostra todos.
