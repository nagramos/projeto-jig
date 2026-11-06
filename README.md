# Jigpedia

A enciclopédia dos jigs: catálogo de jigs japoneses (e de outros países) com todas as cores,
pesos, medidas e vídeos de cada modelo. Site estático feito com [Astro](https://astro.build),
hospedado no Cloudflare (grátis).

No ar: https://projeto-jig.nikollas-ramos.workers.dev

## Pastas

| Pasta / arquivo | O que é |
|---|---|
| `data/manufacturers/` | 1 arquivo JSON por fabricante (nome, logo, história, links) |
| `data/jigs/<fabricante>/` | 1 arquivo JSON por modelo (pesos, medidas, cores, vídeos, links) |
| `data/home.json` | Fabricante da semana, modelos em destaque e vídeos da home |
| `public/images/` | Logos dos fabricantes e fotos dos jigs (guardadas no repositório) |
| `src/` | Código do site: páginas, layout, estilos |
| `ferramentas/` | Scripts para importar e completar os dados |
| `proposta/` | Protótipos e estudos iniciais (histórico, não vai para o site) |
| `*.xlsx` | Planilhas de origem |

## Páginas do site

- `/` — home: fabricantes A–Z, faixa de peso, últimos jigs, fabricante da semana, Jigs em ação
- `/fabricantes/` e `/fabricantes/<id>/` — lista e página de cada fabricante (história, séries, modelos)
- `/jigs/` — catálogo com filtros por fabricante, peso e nome
- `/jigs/<fabricante>/<modelo>/` — página do jig (pesos, medidas, cores, vídeos, onde comprar)
- `/jigs-em-acao/`, `/como-pescar/`

## Comandos

Instalar (só na primeira vez):

```bash
npm install
```

Ver o site no seu computador (abre em http://localhost:4321):

```bash
npm run dev
```

Importar/atualizar a planilha de modelos (não apaga o que já foi revisado):

```bash
npm run importar
```

Completar os modelos de um fabricante lendo o site oficial (cores, fotos, pesos, medidas, preços):

```bash
npm run ler -- daiwa
```

Só alguns modelos:

```bash
npm run ler -- daiwa amber-jig tg-bait
```

Cada fabricante tem o seu leitor em `ferramentas/leitores/<fabricante>.js`.
Leitores prontos: `daiwa`, `major-craft`. A tradução automática dos nomes das cores fica em
`ferramentas/lib/cores.js`.

Gerar o site final na pasta `dist/`:

```bash
npm run build
```

## Status dos dados

Cada jig tem um campo `status`:

- `basic` — veio da planilha: nome, pesos e link do fabricante.
- `extracted` — completado por um leitor automático; falta conferir (nomes das cores em inglês são traduções automáticas).
- `reviewed` — conferido por você.

## Publicação (Cloudflare)

Cada envio para a branch `main` no GitHub publica o site sozinho:
o Cloudflare instala as dependências, roda `npm run build` e publica `dist/`
(configuração em `wrangler.jsonc`; comando de deploy no painel: `npx wrangler deploy`).

Imagens e marcas © de cada fabricante.
