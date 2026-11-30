# Prompt para o Antigravity: marcas novas de jig

Como usar: copie o bloco abaixo, troque o FOCO da rodada (região ou tema) e cole no Antigravity. Ele lê o resto no repositório.

Sugestões de FOCO, uma por rodada: Coreia do Sul e Taiwan · Brasil (Gênesis, Real Jigs, Cromer, Jumelo, Albatroz, Sumax, DW Fishing) · Europa (Savage Gear, Kinetic, SPRO, Kolpo, Jaxon, Illex) · EUA e Austrália (Hopkins, Point Jude, TT Lures, Gillies) · Sudeste Asiático (Tridentech, Kebajig, Hooked Jig, Firelock, Fish Hunter Bali) · China e Malásia (Ecooda, Exori, Pro-Hunter).

---

```
Você vai pesquisar NOVAS marcas de jig para o Jigpedia (https://jigpedia.com), a enciclopédia de metal jigs do mundo.

Repositório: github.com/nagramos/projeto-jig (branch main).

FOCO DESTA RODADA: <ex.: Coreia do Sul e Taiwan>

PASSO 1 — Leia no repositório, nesta ordem, antes de qualquer busca:
1. docs/antigravity/COMO-IMPORTAR.md  → regras do catálogo, formato de entrega e o que você pode e não pode fazer. Siga-o à risca.
2. data/manufacturers/  → um arquivo .json por marca já cadastrada (campos "id", "name", "links.website"). Monte a lista das marcas existentes. Marca que já está aí NÃO é nova.
3. docs/Pendencias-importacao.md e docs/pesquisas/  → marcas já pesquisadas, descartadas ou bloqueadas. Não refaça o que já foi descartado com motivo; marcas listadas como "não verificado" ou "bloqueado" PODEM ser tentadas de novo.

PASSO 2 — Pesquise marcas do FOCO que fabricam metal jig e ainda não estão no catálogo.
PROCURE:
- Fabricantes (inclusive pequenos, artesanais e marcas próprias de lojas) de metal jig, micro jig, jig de tungstênio, vibração metálica e blade.
- Para cada marca nova: site oficial, loja oficial em marketplace ou Instagram da marca; país; cidade; logo.
- Para cada modelo: página oficial, pesos, comprimentos, preço, cores (nome original e em inglês), URL DIRETA da foto de cada cor (teste se abre), texto oficial no idioma original e vídeos oficiais do modelo no YouTube.
- Fontes boas: site da marca, catálogo PDF oficial, loja oficial da marca, Instagram oficial, buscas no idioma local (ex.: 메탈지그, 鐵板, メタルジグ, jig metálico, metal jig).

NÃO PROCURE / NÃO TRAGA:
- Colher (spoon), plug, minnow, jig minnow, sinking pencil, soft/vinil, tairaba, tenya, inchiku, kabura, egi, jig head com soft, híbridos, sabiki, anzóis, varas, linhas.
- Distribuidoras que só revendem marcas de terceiros.
- Marcas que já estão em data/manufacturers/ (liste-as em "jaNoCatalogo" se aparecerem).
- Dados de blogs, fóruns, avaliações ou vídeos de usuários como se fossem oficiais.
- Nada inventado: sem número, nome de cor ou texto que não esteja na página citada. Faltou, use null e escreva "não verificado".
- Nunca contorne captcha, login, 403, 429 ou 503: registre em "bloqueados" e siga.

PASSO 3 — Entregue (detalhes na parte 3 e 5 do COMO-IMPORTAR.md):
- Crie a branch antigravity/marcas-AAAA-MM-DD a partir da main.
- Grave SÓ estes dois arquivos:
  docs/retornos-antigravity/marcas-AAAA-MM-DD.json  (formato exato do COMO-IMPORTAR.md; JSON válido)
  docs/retornos-antigravity/marcas-AAAA-MM-DD.md    (relatório em português: tabela das marcas novas com país, nº de modelos, pesos e prioridade P1/P2/P3; o que ficou de fora e por quê; o que foi bloqueado; o que você NÃO conseguiu conferir)
- Abra um Pull Request para a main com o resumo do relatório. NÃO faça merge.
- NÃO altere nenhum outro arquivo (nada em data/, public/, src/, ferramentas/) e NÃO rode importadores nem build.

Prioridade: qualidade acima de quantidade. Prefira 5 marcas completas, com foto e página oficial de cada modelo, a 20 marcas pela metade. Responda em português.
```
