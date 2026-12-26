# Ecossistema do autor (Jigpedia, Light Game, Ajing Lab, Bora)

Projetos independentes, cada um com repositório e Worker próprios, na mesma conta Cloudflare (plano gratuito).

| Projeto | Repositório | Worker | Endereço |
|---|---|---|---|
| Jigpedia | nagramos/projeto-jig | projeto-jig | jigpedia.com |
| Light Game (catálogo de iscas leves para aji e mebaru; no repositório chama-se Ajing) | nagramos/Ajing (público) | ajing | ajing.jigpedia.com (PT na raiz, /en/ e /ja/) |
| Bora 2.0 (carta tática costeira: maré, vento, ondas, batimetria) | nagramos/bora-v2 (privado) | bora-v2 | bora.jigpedia.com |
| Ajing Lab (jogo de pesca de ajing, MacroJig) | nagramos/ajing-lab (privado) | ajing-lab | ajinglab.jigpedia.com |

## Quem é quem
- **Light Game** é o catálogo (488 iscas, 37 marcas; Astro estático; dados em `data/consolidado/`; miniaturas em `public/mini/`; fotos no R2 `ajing-fotos`, servidas em fotos-ajing.jigpedia.com). **Ajing Lab** é o jogo. Nos textos, sempre dizer "catálogo Light Game" e "jogo Ajing Lab" para não confundir.
- **Bora 2.0** é o app de maré, vento e ondas (PWA instalável); o selo "Novo" dele no Jigpedia é fixo.

## Como o Jigpedia aponta para eles
- `src/lib/lightgame.js`: endereços (LIGHT_GAME, AJING_LAB, AJING_LAB_PAGINA), números e fotos da faixa "Novo" da home (fixos: atualizar quando o catálogo crescer) e as validades dos selos "Novo" (Light Game e Ajing Lab: 28/02/2027; somem sozinhos no primeiro build depois da data).
- Menu (`src/lib/menu.js`): item **Light Game** (link externo, no idioma atual) e **Ajing Lab** e **Bora** dentro de Sobre. O limite `MAX_GRUPOS` (5) corta grupos extras em silêncio.
- Home: atalho "Light Game" no hero, faixa "Novo" depois de "Explore os jigs" e card "App e Jogo" (Ajing Lab e Bora 2.0). Rodapé: linha "Projetos".
- Páginas dentro do Jigpedia: `/jogos/ajing-lab/` (descrição, telas, recursos, como instalar) e `/app/bora/` (Bora 2.0, novidades, como instalar). O botão "Jogar" abre ajinglab.jigpedia.com; "Abrir o Bora" abre bora.jigpedia.com.
- O jogo antigo **Jiglab** está desligado: `JIGLAB_ATIVO = false` em `src/lib/recursos.js` e `/jogos/jiglab/` redireciona para o Ajing Lab. Os arquivos continuam em `public/jogos/jiglab/`.
- Textos novos da interface precisam de EN e JA em `src/lib/i18n.js`.

## Regras
- Cada subdomínio é um Custom domain EXATO, configurado no wrangler.jsonc do próprio Worker. NUNCA criar rota *.jigpedia.com/* ou jigpedia.com/* para outro Worker, nem Custom domain no apex jigpedia.com: isso tira o Jigpedia do ar.
- Não comprar domínio nem usar "Onboard domain" para subdomínios de jigpedia.com: a zona já está na conta.
- O limite de 20.000 arquivos e a regra do R2 (fotos novas em fotos.jigpedia.com) valem só para o Jigpedia. O Light Game, o Ajing Lab e o Bora são projetos separados e não entram nessa conta.
- O repositório do Light Game é público: nada de dados pessoais, chaves ou tokens. A sessão não escreve no R2 `ajing-fotos`.
- O repositório do Ajing Lab tem pastas somente leitura (original/, referencias/); não mexer.
- Um push em main de cada projeto publica sozinho (Workers Builds, npx wrangler deploy).
- Antes de mexer em um projeto, a conversa deve começar dizendo qual projeto está em jogo.

## Histórico
- 2026-12-03: Ajing Lab publicado; Custom domain ajinglab.jigpedia.com criado via routes + custom_domain: true no wrangler.jsonc do ajing-lab. A pré-visualização de link usa esse endereço.
- 2026-12 (Light Game): ajing.jigpedia.com no ar (Worker `ajing`, Custom domain exato no wrangler.jsonc), em PT, EN e JA.
- 2026-12-26: Jigpedia ganha Light Game no menu, na home e no rodapé; o Ajing Lab ocupa o lugar do Jiglab (página `/jogos/ajing-lab/`) e o Jiglab é desligado.
- 2026-12-26: página do Bora passa a mostrar o Bora 2.0 (tela nova, novidades, selo "Novo"); selo "Novo" também no Ajing Lab.
