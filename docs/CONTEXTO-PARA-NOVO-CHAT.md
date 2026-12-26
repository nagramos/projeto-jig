# Contexto da Jigpedia para um chat novo (18/11/2026)

Leia este arquivo primeiro. Ele resume o que o projeto é, como trabalhamos e onde está cada coisa.

## O projeto
Jigpedia (https://jigpedia.com): enciclopédia dos jigs (iscas metálicas) de todo o mundo. Projeto pessoal do Nik (dono). Site estático em Astro (PT na raiz e `/en/`), publicado no Cloudflare a cada merge na `main`. Hoje: 258 marcas, 1.605 jigs, 34 países, 12 mil cores, seção Aprenda (17 verbetes e 9 guias, só em PT), Jig News (notícias do Japão com títulos em português), vídeos por jig.

## Como trabalhamos (regras fixas)
- Responder ao Nik em **português**, com relatório do que entrou, do que ficou de fora e por quê.
- Branch nova a partir da `main` → PR → **merge só depois da aprovação do Nik**. Nunca contornar captcha, 403, 429 ou 503; sites bloqueados vão para `docs/Pendencias-importacao.md`.
- Catálogo: **site próprio não é obrigatório** (decisão de 28/11/2026). A marca precisa ter presença própria verificável: site, loja oficial em marketplace (Shopee, Tokopedia, Mercado Livre etc.) ou um Instagram da marca; sem nada disso, vale a loja que comercializa os jigs dela. As demais regras continuam; só metal jig, micro/tungstênio, vibração metálica e blade (sem colher, plug, minnow, soft, tairaba, tenya, inchiku, kabura, egi, híbrido, sabiki); peso até 60 g para famílias novas (exceções liberadas pelo Nik). Foto oficial e link "Ver no fabricante" obrigatórios; sem foto não entra; logo obrigatório (se não houver, texto da marca, avisando).
- Notícias: curadoria toda segunda de manhã (`docs/Noticias-semanais.md`); só título, fonte, data e link; títulos traduzidos em `data/noticias-traducoes.json` (`node ferramentas/noticias/pendentes-traducao.js` lista o que falta).
- Texto dos artigos: próprio, com fonte citada; nada inventado; "não verificado" quando faltar dado.
- Relatórios e decisões: não prometer o que não foi testado; dizer o que foi e o que não foi conferido (por exemplo, "não testei em celular de verdade").
- Ecossistema e regras de domínios: ver docs/ECOSSISTEMA.md

## Onde está cada coisa
- Dados: `data/manufacturers/`, `data/jigs/<marca>/`, notícias em `data/noticias*.json`.
- Importadores: `ferramentas/novos/` (idempotentes); brutos em `ferramentas/brutos/`. Fotos de importações novas vão para o R2 (`https://fotos.jigpedia.com`, ver `ferramentas/lib/r2.js`); rodar com `NODE_USE_ENV_PROXY=1`.
- Prompts e pacotes para o GPT: `docs/prompts-gpt/` (JP-01 a JP-22, BR-01, AM-01), `docs/instagram/` (carrossel PT e EN).
- Pendências do catálogo: `docs/Pendencias-importacao.md`. Ideias e planos: `docs/Melhorias-do-projeto.md`, `docs/Idiomas-e-SEO.md`.
- Artigos: `src/artigos/` (glossário e guias), fontes em `docs/artigos/FONTES.md`; painel de edição em `/admin`.
- Painel de acompanhamento (artefato): https://claude.ai/artifact/1imJTF5VA1fX9UW2nEsjVC

## Redesenho da home (concluído em 18/11/2026)
Direção A do estudo do GPT, em 5 etapas: tokens e cabeçalho único de seção; família de cartões, botões e foco; busca em destaque no hero (a ilustração dos jigs sobre o círculo vermelho é preservada; trocar os jigs = trocar as três imagens em `Home.astro`); faixa Aprenda em duas colunas no computador e rodapé; metadados do Jig News em uma linha. Preferências do Nik: seções com mesmo padrão e espaço igual em cima e embaixo; linhas que rolam para o lado com cartões de largura fixa; sem bege nem verde-mar escuro; sem ícone/kanji decorativo nos títulos; → para página do site e ↗ para site de fora.

## Home, menu e projetos irmãos (atualizado em 26/12/2026)
- **Menu:** Catálogo, Marcas, **Light Game** (selo "Novo", link externo no idioma atual), Aprenda, Sobre (O projeto, **Ajing Lab**, **Bora**, Instagram, Contato). Definido em `src/lib/menu.js`; `MAX_GRUPOS = 5` corta grupos extras em silêncio.
- **Home:** hero com atalhos (Cores em 3D, Todas as marcas, Light Game, e Jigs à venda quando ligado), "Explore os jigs", faixa "Novo" do Light Game (números e fotos fixos em `src/lib/lightgame.js`), vitrine, e "Do Jigpedia para a água" (card App e Jogo com **Ajing Lab** e **Bora 2.0**, Aprenda, Vídeos). Sem coração nos cards da home.
- **Rodapé:** linha "Projetos" (Light Game, Ajing Lab, Bora).
- **Páginas:** `/jogos/ajing-lab/` (jogo, telas, recursos, instalar no celular) e `/app/bora/` (Bora 2.0, novidades, instalar). O Jiglab antigo está desligado (`JIGLAB_ATIVO = false`; `/jogos/jiglab/` redireciona).
- **Chaves** em `src/lib/recursos.js`: `JIGS_A_VENDA` (ligada em 26/12/2026), `EQUIPAMENTOS_A_VENDA` (desligada), `JIGLAB_ATIVO` (desligada). Selos "Novo": Light Game e Ajing Lab até 28/02/2027 (somem sozinhos); Bora 2.0 é fixo.
- Cabeçalho do desktop: com o botão "À venda" há regras extras de largura em `global.css` (final do arquivo); conferir 861 a 1440 px em PT, EN e JA ao mexer no menu.

## Em aberto
- Escolher os próximos países para o GPT (sugestão: Coreia do Sul, Taiwan, Brasil, Argentina; BR-01 e AM-01 prontos).
- Itens de `docs/Pendencias-importacao.md`; tradução EN do site e dos artigos, depois ES; três branches só de documentos sem PR (`lista-marcas-gpt`, `pacote-gpt-chile`, `pacote-pendentes-gpt`).
- Ideias já discutidas: páginas por país e por peso, dados estruturados (schema.org), comparador, favoritos, "qual jig comprar?", equivalências entre marcas, newsletter, afiliados, mapa de marcas, seção com pescadores brasileiros e marcas nacionais.
