# Garimpo de Metal Jigs no Japão (`docs/GARIMPO-JAPAO.md`)

Este documento explica **como usar a ferramenta Garimpo Japão** da Jigpedia e reúne as **referências técnicas para o Claude** integrá-la na Home aberta e no restante do site.

---

## 1. O que é a ferramenta

O **Garimpo de Metal Jigs no Japão** permite pesquisar ofertas reais de metal jigs diretamente nos principais sites de compra, venda, leilão e usados do Japão, já traduzindo a busca para os nomes em katakana (`nameJa`) dos fabricantes e modelos cadastrados na Jigpedia.

Endereços atuais (desde o PR 373, 30/11/2026):
- Página pública: `/jigs-a-venda/` (PT) e `/en/jigs-a-venda/` (EN), indexável, com item **Jigs à venda** no menu Catálogo e faixa na home.
- `/garimpo/` e `/app/garimpo/` redirecionam (301) para `/jigs-a-venda/`.
- A busca com foto roda em `/api/garimpo` (Worker) e **só dispara ao tocar em "Buscar anúncios com foto"** (ou em link com `?q=1`).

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

## 3. Referência técnica para quem for atualizar (Claude, Antigravity ou outro agente)

### Mapa dos arquivos (estado atual)
- `src/views/JigsAVenda.astro`: a página inteira (marcação, texto em PT e EN com `L(pt, en)`, script do navegador e CSS `.gv-*`). É aqui que se muda texto, filtros, cartões e estilo.
- `src/pages/jigs-a-venda.astro` e `src/pages/en/jigs-a-venda.astro`: só chamam a view com `lang="pt"` e `lang="en"`.
- `src/components/GarimpoHome.astro`: a faixa da home (incluída em `src/views/Home.astro`, depois do Aprenda).
- `src/lib/menu.js`: item `a-venda` no grupo Catálogo (o menu está no limite de 5 grupos). O rótulo em inglês ("Jigs for sale") está em `src/lib/i18n.js`.
- `src/lib/garimpo-core.js`: motor da busca ao vivo (Yahoo! Auctions, Yahoo!フリマ, Tackle Berry, Yellowfish, lotes, câmbio). Só mexer com cuidado: é o que consulta os sites japoneses.
- `src/worker.js` + `wrangler.jsonc`: Worker do Cloudflare para `/api/garimpo` (cache de 10 minutos por busca, recusa busca longa e método diferente de GET). `astro.config.mjs` tem o equivalente para `npm run dev`.
- `public/_redirects` (`/garimpo` e `/app/garimpo/` para a página nova), `public/_headers` (`/api/*` com `noindex`), `src/pages/sitemap.xml.js` (a página está no mapa).
- Nome do fabricante em katakana: campo `nameJa` de `data/manufacturers/<marca>.json`; é ele que monta a busca em japonês. Falta katakana em algumas marcas pequenas.

### Regras que valem para qualquer mudança
1. Leia antes `docs/guia-de-trabalho.md` (seções 1 e 2), `docs/CONTEXTO-PARA-NOVO-CHAT.md` e `.claude/skills/jigpedia-ui/SKILL.md` (tokens, componentes, teste no celular).
2. Preferências do dono: sem kanji ou ícone decorativo nos títulos; `→` para página do próprio site e `↗` para site de fora; sem bege nem verde-mar escuro; sem e-mail no site (contato é o Instagram @MacroJig); sem coração nos cartões da home.
3. **Tudo em português e inglês no mesmo PR** (`L(pt, en)` na view; frase nova de componente compartilhado entra em `src/lib/i18n.js`). O build avisa "i18n faltando".
4. Jigpedia não vende, não tem afiliado e não recebe comissão. Nenhum link de loja leva código de afiliado.
5. Não fazer a busca disparar sozinha ao abrir a página (protege o Worker e os sites de origem).
6. Limite do Cloudflare: **20.000 arquivos por versão**; hoje são cerca de 19.800. Conte com `find dist -type f | wc -l` depois do build. Página ou imagem nova pode estourar.
7. Um PR por tema, em português, **sem merge**: o dono diz "merge".

### Como atualizar e publicar
1. `git checkout main && git pull`, depois `git checkout -b nome-da-mudanca`.
2. Edite os arquivos acima. Texto e visual: `src/views/JigsAVenda.astro`.
3. `npm install` (primeira vez) e `npm run build` (deve terminar sem erro; confira os avisos de i18n).
4. Teste de tela: sirva `dist/` (`python3 -m http.server 4329` dentro de `dist`) e confira em 390 px e 1280 px que **nada rola para os lados** e que a busca mostra cartões (no teste local use uma resposta simulada de `/api/garimpo`; a busca real só funciona no Cloudflare).
5. `git push -u origin nome-da-mudanca` e abra o PR. O Cloudflare gera a prévia navegável no próprio PR.
6. Só depois do "merge" do dono a mudança entra na `main` e o site se atualiza sozinho (o Cloudflare publica a cada merge na `main`).

### Pendências conhecidas
- Termos de uso dos sites japoneses lidos pela busca não foram verificados.
- O Worker faz várias consultas externas por busca nova; muito tráfego pode esbarrar nos limites do plano.
- Katakana de marcas pequenas e dos modelos mais buscados pode ser ampliado.
