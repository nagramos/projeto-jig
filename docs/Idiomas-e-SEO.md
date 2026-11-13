# Idiomas (PT/EN) e SEO

## Como o inglês funciona
- Português fica na raiz (`/jigs/...`); inglês em `/en/...` (mesma estrutura de endereços).
- O corpo de cada página está em `src/views/*.astro` e recebe `lang="pt"` ou `lang="en"`. As páginas em `src/pages/` (e `src/pages/en/`) são só envoltórios finos.
- Os textos do site são escritos em português dentro das views; o inglês é um dicionário em `src/lib/i18n.js` (`'texto em português': 'texto em inglês'`). Use `const t = tr(lang); t('Texto')` e `t('{n} marcas', { n })`.
- Texto sem tradução no dicionário aparece em português e o build avisa: `i18n faltando: ...`. Rode `npm run build` e zere os avisos ao mexer em textos.
- Textos que vêm dos dados: em inglês usa `description.en`, `features[].en`, `howToFish.en`, `summary.en` e `history.en` se existirem; sem eles, a página monta uma frase objetiva com os dados (nome, marca, país, pesos, medidas, cores) para não ficar vazia. Traduzir esses campos nos JSON melhora o inglês.
- A página Aprenda existe só em português (o menu em inglês mostra "Learn (PT)").

## SEO (já no site)
- `sitemap.xml` gerado no build, com todas as páginas PT e EN e os `hreflang` (pt-BR, en e x-default = inglês); `robots.txt` apontando para ele.
- Em cada página: endereço canônico, `hreflang`, Open Graph e cartão do Twitter (imagem padrão `public/images/og-padrao.png` ou a foto do jig/marca), dados estruturados (WebSite na home; BreadcrumbList e WebPage nos jigs; Organization e BreadcrumbList nas marcas) e `alt` com marca + modelo nas fotos.
- `ferramentas/indexnow.js` avisa Bing/Yandex de páginas novas ou mudadas (chave em `public/<chave>.txt`).

## Para os buscadores (feito fora do código)
1. Google Search Console: adicionar `jigpedia.com` como propriedade de domínio (verificação por TXT no DNS do Cloudflare) e enviar `https://jigpedia.com/sitemap.xml`.
2. Bing Webmaster Tools: importar do Google ou verificar o domínio; enviar o mesmo sitemap.
3. Cloudflare: cadastrar `www.jigpedia.com` e redirecionar para `jigpedia.com` (Redirect Rule 301).

## Novidades do site ("Atualizações" na home e página Últimos jigs)
- Entram jigs recém-cadastrados **e versões novas** de jigs que já existiam. Uma versão só conta se tiver `addedTs` (data e hora em ISO) dentro de `versions[]`; o selo "NOVA" sozinho não conta.
- Ao acrescentar uma versão nova a uma ficha, grave `addedTs: new Date().toISOString()` na versão (ver `ferramentas/novos/duo-swimmer.js`). O `sitemap.xml` usa a data mais recente entre o jig e suas versões.
