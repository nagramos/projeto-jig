# Jigpedia

A enciclopédia dos jigs: catálogo de jigs japoneses (e de outros países) com todas as cores,
pesos, medidas e vídeos de cada modelo. Site estático, hospedado no Cloudflare (grátis).

## O que tem aqui

| Pasta / arquivo | O que é |
|---|---|
| `proposta/index.html` | Home atual (revisão 2): fabricantes A–Z, faixa de peso, últimos jigs, fabricante da semana, Jigs em ação |
| `proposta/home-a.html`, `home-b.html` | Primeiras duas versões da home (histórico) |
| `proposta/ESTRUTURA.md` | Estrutura de dados proposta (jig, fabricante, home) |
| `proposta/dados/` | Exemplos de dados: `jigpara-short.json` (37 cores), `major-craft.json`, `fabricantes.json` (37 marcas + logos) |
| `proposta/logos/` | Logos oficiais de 36 fabricantes (origem anotada em `fabricantes.json`) |
| `proposta/img/` | Imagens de exemplo dos jigs |
| `ferramentas/` | Scripts protótipo em Node.js (ver abaixo) |
| `*.xlsx` | Planilhas com os modelos e links por fabricante |

## Ferramentas (protótipos)

- `leitor-majorcraft.js` — extrai cores, pesos por cor e tabela de pesos de uma página da Major Craft.
- `ler-planilha.js` — converte a planilha `.xlsx` (já descompactada) em JSON, sem instalar nada.
- `buscar-logos.js` — procura candidatos a logo na página inicial de cada fabricante.
- `servidor-local.js` — servidor simples para ver as páginas em `http://localhost:4321`.

Para ver a home no seu computador:

```bash
node ferramentas/servidor-local.js proposta
```

Depois abra http://localhost:4321

## Publicação (Cloudflare)

Cada envio para a branch `main` no GitHub publica o site automaticamente.

- Tipo: Cloudflare Worker com arquivos estáticos (configuração em `wrangler.jsonc`)
- Comando de build: nenhum
- Comando de deploy: `npx wrangler deploy`
- Pasta publicada: `proposta` (a home é `proposta/index.html`)

## Próximos passos

1. Projeto Astro com páginas de home, fabricante e jig.
2. Importar a planilha (37 fabricantes, 554 modelos).
3. Painel local: colar o link de um jig, extrair, conferir e salvar.
4. Trocar a pasta publicada pela saída do Astro.

Imagens e marcas © de cada fabricante.
