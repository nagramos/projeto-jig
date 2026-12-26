# Garimpo de Metal Jigs no Japão (`docs/GARIMPO-JAPAO.md`)

Este documento explica **como usar a ferramenta Garimpo Japão** da Jigpedia e reúne as **referências técnicas para o Claude** integrá-la na Home aberta e no restante do site.

> **Situação em 26/12/2026:** a ferramenta virou a página pública `/jigs-a-venda/` (PT, EN, JA), controlada por `JIGS_A_VENDA` em `src/lib/recursos.js` (desligada pelo PR 392 e religada em 26/12/2026 pelo PR 394). A busca ao vivo é `/api/garimpo`. Onde este documento diz `/app/garimpo/`, leia `/jigs-a-venda/`; `/app/equipamentos/` segue desligada (`EQUIPAMENTOS_A_VENDA`).

---

## 1. O que é a ferramenta

O **Garimpo de Metal Jigs no Japão** permite pesquisar ofertas reais de metal jigs diretamente nos principais sites de compra, venda, leilão e usados do Japão, já traduzindo a busca para os nomes em katakana (`nameJa`) dos fabricantes e modelos cadastrados na Jigpedia.

Endereços atuais:
- Página principal: `/app/garimpo/` (`https://jigpedia.com/app/garimpo/`)
- Atalho curto (redirect 302): `/garimpo/` (`https://jigpedia.com/garimpo/`)

---

## 2. Como usar (passo a passo para o pescador / visitante)

### Passo 1 — Escolha o fabricante japonês
- Na faixa superior aparecem em destaque os **20 maiores fabricantes japoneses da Jigpedia** (Daiwa, Jackall, Shimano, Orurudo, Major Craft, Uroco, Palms, Sea Falcon / Bluing Hearts, Xesta, Marushin, Seafloor Control, Shout!, Jackson, Beat, BlueBlue, Hayabusa, Megabass, Raysus, Mc Works' e CB One), ordenados pelo número de modelos no catálogo.
- Pelo seletor ao lado é possível escolher **qualquer uma das 159 marcas japonesas (`country: "JP"`)** da Jigpedia ou buscar `Todas as marcas (メタルジグ geral)`.
- A busca envia automaticamente o nome oficial da marca em **katakana** (ex.: `ダイワ`, `ウロコ`, `シーフロアコントロール`), que é como mais de 90% dos vendedores japoneses anunciam.

### Passo 2 — Escolha o modo de garimpo
- **Ofertas em Lote (`まとめ売り・セット`):** foca em pacotes fechados de jigs novos ou usados (incluindo desapegos/`引退`). Quando o título informa a quantidade (`8個セット`, `10本`, `計12点` etc.), o sistema calcula sozinho quanto sai o **preço aproximado por jig em ienes (¥/jig) e em reais (R$/jig)**.
- **Menor Preço (`最安順`):** ordena os anúncios do mais barato para o mais caro (descartando automaticamente leilões-isca de ¥1).
- **Encerrando Hoje (`終了間近`):** mostra os leilões do Yahoo! Auctions prestes a terminar, onde costumam sair boas oportunidades nos minutos finais.
- **Tungstênio (`TG`):** restringe aos modelos de tungstênio (`TG` / `タングステン`).
- **Recém-listados (`新着順`):** mostra os anúncios que acabaram de entrar no ar no Japão.

### Passo 3 — Refine por modelo, peso e preço (opcional)
- **Modelo (da Jigpedia):** ao selecionar uma marca, a lista carrega automaticamente os modelos daquela marca na Jigpedia (ex.: `TG BAIT (TGベイト)`), já usando o nome em japonês quando disponível.
- **Peso:** carrega os pesos reais do modelo selecionado (ex.: `60g`, `80g`, `150g`) ou pesos padrão.
- **Tipo de compra:** `Leilão + Fixo`, `Só Preço Fixo (即決)` (compra imediata sem disputar lance) ou `Só Leilão`.
- **Preço mín / máx (¥):** define piso e teto em ienes.
- **Limpar spam de marcas e cópias (`〜風`):** vem marcado por padrão para esconder anúncios que empilham dezenas de marcas rivais no fim do título, imitações explícitas (`TGベイト風` etc.) e estojos/anzóis vazios (`-ケースのみ -フックのみ -空箱`).

### Passo 4 — Veja os anúncios com foto real ao vivo ou abra nos outros sites
1. **Vitrine ao vivo com foto (na própria página):**
   - Consulta em tempo real **Yahoo! Auctions**, **Yahoo!フリマ**, **Tackle Berry (@BerryNet)** (com nota de conservação Rank N, S, A, B+, B) e **Yellowfish** (usados com frete doméstico japonês grátis).
   - Cada cartão exibe **1 foto real do anúncio**, loja de origem, condição, tempo restante/lances, valor em **¥** e estimativa em **R$** (câmbio JPY -> BRL do dia, sem impostos/frete internacional).
   - **Ordenação instantânea na tela:** você pode reordenar os cartões por *Menor preço por jig (¥/un.)*, *Menor preço total*, *Maior lote (qtd. de jigs)*, *Encerrando mais cedo* ou *Mais disputados*.
   - **Compra do Brasil:** cada cartão traz o botão `Ver anúncio ↗` (site japonês original) e um atalho direto para abrir aquele item específico em redirecionador/proxy (**Buyee** ou **ZenMarket** `↗`).

2. **Barra de 1 clique para os demais sites japoneses:**
   - Logo acima da vitrine ficam os botões prontos (já com a busca em katakana, categoria travada em *Metal Jigs* e ordenação correspondente ao modo atual) para abrir direto em:
     - **Mercari JP (`メルカリ`)** — usados e lotes a preço fixo
     - **Rakuten (`楽天市場`)** — lojas oficiais e produtos novos
     - **Yahoo! Shopping** — produtos novos
     - **Rakuma (`ラクマ`)** — *flea market* da Rakuten
     - **Amazon.co.jp** e **Casting Online** — varejo japonês
     - **Buyee**, **ZenMarket** e **FromJapan** — busca direta em redirecionadores que enviam ao Brasil

> **Aviso importante ao comprador:** a Jigpedia não vende nada nem recebe comissão; os valores em reais mostram apenas a conversão direta do iene do dia. Na importação para o Brasil incidem taxas do redirecionador, frete internacional e tributação aduaneira vigente.

---

## 3. Referência técnica para o Claude (como integrar na Home aberta)

### Onde estão os arquivos hoje (implementados no PR #372)
- `src/pages/app/garimpo.astro` — rota Astro (`/app/garimpo/`).
- `src/views/Garimpo.astro` — interface completa, seletores das marcas `country === 'JP'`, barra de atalhos externos e grade de cartões com foto.
- `src/lib/garimpo-core.js` — motor de busca ao vivo (Web `fetch` compatível com Cloudflare Workers e Node 22), parsers de Yahoo! Auctions (`__NEXT_DATA__`), Tackle Berry e Yellowfish (`products.json`), detector de quantidade em lotes e câmbio JPY -> BRL.
- `src/worker.js` + `wrangler.jsonc` — Worker do Cloudflare que intercepta apenas `/api/*` (`run_worker_first: ["/api/*"]`) para responder `/api/garimpo`, mantendo todas as demais páginas estáticas servidas direto de `./dist` via `env.ASSETS`.
- `astro.config.mjs` — inclui middleware Vite em `configureServer` para que `/api/garimpo` também funcione localmente em `npm run dev`.
- `public/_redirects` — redireciona `/garimpo` e `/garimpo/` (302) para `/app/garimpo/`.
- `public/_headers` — atualmente marca `/app/garimpo/*` e `/api/*` com `X-Robots-Tag: noindex`.

### Checklist para o Claude ao abrir a ferramenta na Home pública
1. **Inserir chamada/seção na Home (`src/views/Home.astro`):**
   - Seguir `.claude/skills/jigpedia-ui` e as regras de `docs/CONTEXTO-PARA-NOVO-CHAT.md` (mesmo padrão de seção com `--secao-y`, sem bege nem verde-mar escuro, sem ícone/kanji decorativo nos títulos, seta `→` para link interno `/app/garimpo/` e `↗` apenas para links externos).
   - Explicar em poucas linhas o que a ferramenta faz (ver por fabricante japonês, lotes com preço por jig e menores preços no Japão) com botão claro para abrir a ferramenta (`→`) e, se desejar, bloco expansível ou seção de "Como usar" baseada na seção 2 acima.
2. **Ajustar `src/views/Garimpo.astro` de "uso privado" para "aberto ao visitante":**
   - Trocar o kicker `"RADAR PRIVADO · JAPÃO"` e a `rodapeNota` (`"Uso pessoal · Garimpo Japão (não indexado)"`) por textos públicos neutros alinhados ao tom editorial da Jigpedia (lembrando que a Jigpedia é referência neutra e não vende nada).
   - Avaliar se deseja trocar `cabecalhoMinimo={true}` / `rodapeMinimo={true}` pelo cabeçalho/rodapé padrão do site para facilitar a navegação de volta ao catálogo.
   - Incluir uma caixa/dica curta de **"Como usar"** na própria página `Garimpo.astro` resumindo os passos da seção 2 (e nota sobre proxy/impostos na compra internacional).
3. **Indexação, menu e SEO (`auditar-seo.js`):**
   - Se a página continuar em `/app/garimpo/`, lembre-se que `ferramentas/auditar-seo.js` ignora a pasta `app/` por padrão (assim como `/app/bora/`).
   - Se o Nik quiser que a página seja indexada no Google: remover `noindex={true}` em `Garimpo.astro`, remover `/app/garimpo/*` de `public/_headers` (manter `/api/*` como `noindex`) e adicionar `/app/garimpo/` em `src/pages/sitemap.xml.js` (igual a `/app/bora/`).
   - Opcionalmente adicionar item no menu (`src/lib/menu.js`) e versão em inglês (`src/pages/en/app/garimpo.astro`), se solicitado pelo Nik.
   - Rodar `npm run build` e `node ferramentas/auditar-seo.js` antes de abrir o PR.
