---
name: jigpedia-ui
description: Padrão visual e de interface do Jigpedia (jigpedia.com) — cores, fontes, espaçamentos, componentes, regras do dono e o teste obrigatório no celular. Use antes de criar ou mudar qualquer página, seção, módulo ou prévia visual do site (home, catálogo, fichas, Aprenda, cores de jig, jig 3D), e em toda auditoria de UI.
---

# Interface do Jigpedia

O Jigpedia é uma enciclopédia de metal jigs, sem loja. O visual tem de parecer **um só site**: cada página nova usa os tokens e os componentes que já existem, e só cria algo novo quando nada existente serve. Esta skill vale para páginas do site e para prévias (artifacts) de propostas.

## 1. Regras do dono (nunca quebrar)
- **Prévia antes de mudar layout.** Toda mudança que o visitante vê é mostrada antes (artifact ou deploy de prévia) e o dono aprova. Nunca mexer na home sem pedido explícito: a home está reservada para uma revisão completa de layout e ordem.
- **Cards por família** não são padrão; só com autorização do dono.
- **Sem coração (favorito) nos cards da home.**
- **Nunca mostrar e-mail** no site. Contato é pelo Instagram @MacroJig.
- **Não inventar.** Texto descritivo é tradução fiel ou atribuído ao fabricante, com fonte. Ilustração (como o jig 3D) aparece sempre com foto real ao lado; o jig 3D não leva aviso de "ilustração" (decisão do dono).
- **Um PR por tema**, build verde, validações do guia (`docs/guia-de-trabalho.md`, seção 1) antes do PR. Merge sem perguntar quando não há risco (ver o guia, seção 1).

## 2. Tokens (fonte: `src/styles/global.css`)
Paleta "Tetsukon": azul de mar fundo, vermelhão como acento, branco e cinzas frios, ondas seigaiha. O site é **claro**; faixas escuras são índigo com seigaiha.

| Papel | Token | Valor |
|---|---|---|
| Fundo da página | `--paper` | #edf0f3 |
| Fundo alternado | `--paper-2` | #dde2e9 |
| Cartão | `--white` | #ffffff |
| Texto | `--ink` | #121722 |
| Texto secundário | `--muted` | #5f6b80 |
| Linhas | `--line` | #d5dbe4 |
| Faixa escura | `--indigo` / `--indigo-2` | #0f1f3d / #1a2f57 |
| Acento (CTA, marca, ativo) | `--shu` | #d4432a (suave: `--shu-soft` #f6e1dc) |
| Links e chips ativos | `--ai` | #2b7a8a |
| Azul claro em fundo escuro | `--sea` | #6fb3bf |
| Foco | `--foco` | #f6a463 |
| Padrão de ondas | `--seigaiha` | SVG em `global.css` |

- **Fonte:** `--fb` (Meiryo, Meiryo UI, Verdana, Noto Sans JP). Japonês usa a mesma família, com a classe `.jp`.
- **Espaço:** `--e1`…`--e7` (4, 8, 12, 16, 24, 32, 48 px); entre seções `--secao-y`.
- **Raios:** `--r-sm` 10, `--r-md` 14, `--r-lg` 16. **Sombras:** `--sombra-cartao`, `--sombra-hover`.
- **Alvo de toque:** `--alvo` 44px (botões e chips nunca menores que ~36px de altura).
- **Largura:** `.wrap` (máx. 1180px, margem lateral 20px). Pontos de quebra usados: 860px e 560px.

## 3. Componentes que já existem (reusar)
- **Cabeçalho de página:** `.page-head` no slot `head` do `Base.astro`, com `.crumbs`, `h1` e um parágrafo.
- **Cabeçalho de seção da home:** `src/components/SecaoCab.astro` (rótulo pequeno, título, link "ver mais").
- **Cabeçalho de seção interna:** `.sec-head` com `.kicker` (rótulo em maiúsculas pequenas + `.jp` em vermelho).
- **Cartão de jig:** `.card` em `.grid-jigs` (`src/components/JigCard.astro`); foto quadrada em fundo branco, marca em `.mk`, nome em `h3`, pesos em `.w`.
- **Cartão de linha (família):** entrada de índice editorial, só nas páginas de marca com texto editorial (SEO-02, `editorial.cartoes` no JSON da marca), em `src/views/Fabricante.astro` (`.fam-indice`, `.fi-corpo`, `.fam-lista`, `.fam-emb` em `global.css`). Faixa `--paper-2` com título e frase à esquerda (acima até 800 px) e famílias em duas colunas (uma até 520 px), separadas por divisórias `--line`. Cada linha: nome, `uso` e número de modelos, e um emblema com dois ou três perfis de modelos reais da família em `--indigo` (opacidades 0,42 / 0,66 / 0,94, giros −11°, 1° e 12°). Selecionada: fundo `--shu`, texto e perfis brancos. Sem foto, sem régua de peso, sem sombra. Os perfis são SVG em linha (`fill="currentColor"`) gerados por `ferramentas/gerar-silhuetas-familias.py` a partir do recorte da foto oficial (a foto não é alterada) e guardados em `data/familias-silhuetas.json`; os representantes de cada família ficam na lista `modelos` desse arquivo. **Nunca é reutilizado para jigs**: jig é sempre o cartão de jig abaixo. Marca nova só ganha cartão de linha com autorização do dono.
- **Filtros:** `form.filtros` com `select` e `.input`; contagem em `.contagem`; "Carregar mais" em `.vmais`; vazio em `.vazio-box`.
- **Chips:** `.art-chips-h` (botão ativo em `--ai`); use `aria-pressed` para estado.
- **Dicionário de cores:** `.cores-quadros`, `.cor-quadro`, `.cor-pilha` (3 fotos reais por termo), `.cor-termos` (links na ficha).
- **Textos:** `tr(lang)` e o dicionário EN em `src/lib/i18n.js`. Toda frase nova em PT ganha a versão EN no mesmo PR (o build avisa "i18n faltando").

## 4. Fotos e imagens
- Foto de jig é **oficial**, em fundo branco, com `object-fit: contain`. Nunca editar cor nem pixel do jig; só cortar margem branca (`ferramentas/gerar-fotos-cores.js` é o exemplo).
- Foto com fundo preto, texto ou várias peças não entra em destaque; o dono escolhe as fotos de destaque numa folha de candidatos.
- Legenda de foto de jig: **fabricante** (negrito), **modelo**, e o nome da cor em japonês quando houver.
- **Limite do Cloudflare:** 20.000 arquivos por versão no plano atual. Antes de PR que adicione páginas ou imagens, contar `find dist -type f | wc -l` depois do `npm run build`.

## 5. Escrita na interface
- Português do Brasil, frases curtas, voz ativa. O botão diz o que faz ("Ver as 710 cores Akakin", "Apagar a luz").
- Nome comum do pescador primeiro, japonês embaixo e menor (Akakin, depois アカキン).
- Sem jargão de sistema; sem emoji; sem "→" em todo link (só onde o site já usa, como no `SecaoCab`).

## 6. Celular primeiro (obrigatório)
Toda mudança visual é conferida em **390 px de largura** antes de ser mostrada ao dono, além do desktop (1280 px):
1. `npm run build` e servir `dist/` (`python3 -m http.server 4329` dentro de `dist`), ou abrir o HTML da prévia.
2. Tirar captura com Playwright (já instalado; `require('playwright')`, `chromium.launch()`), viewport `{width:390,height:844}` e `{width:1280,height:900}`.
3. Conferir: **nada rola para os lados** (`document.documentElement.scrollWidth === 390`), o módulo cabe numa tela quando foi pensado para isso, botões não saem cortados, texto não fica em duas linhas sem necessidade, grades usam `minmax(0,1fr)` e itens com conteúdo largo têm `min-width:0`.
4. Para WebGL em captura: `chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']})` e `reducedMotion:'reduce'` para o objeto ficar parado; a renderização por software é lenta (espere alguns segundos).

## 7. Acessibilidade e desempenho
- Foco visível (`--foco`), `aria-pressed` em botões de alternância, `aria-live` onde o conteúdo muda, `alt` em toda foto (marca + modelo + cor).
- `prefers-reduced-motion`: sem giro automático nem animação de troca.
- Biblioteca pesada (como three.js) só carrega quando o módulo aparece na tela (`IntersectionObserver`), e a página funciona sem ela (fotos reais continuam).

## 8. Auditoria de UI (quando o dono pedir)
Entregar, por seção da página: o que funciona, o que quebra o padrão (com o token ou componente certo), o que falha no celular (com captura), hierarquia e ordem de leitura, e uma lista priorizada de mudanças (alto impacto/baixo esforço primeiro). Não alterar a página na auditoria; propostas viram prévia para o dono aprovar.
