# MARIA-01: textos oficiais da Maria (Yamaria) para as 15 fichas sem descrição

Para rodar no ChatGPT com navegação e nível alto, em conversa nova. O retorno vem em JSON; a sessão do Claude valida e importa (regras abaixo). Pendente desde 23/11/2026.

```text
No site oficial da Maria (yamaria.co.jp), ache a página de cada modelo abaixo e, para cada um, entregue em JSON: "slug", "pagina" (endereço oficial que você abriu), "descricao_ja" (o texto oficial em japonês), "destaques_ja", "descricao_pt" e "descricao_en" (traduções fiéis do japonês, sem acrescentar nada, afirmações do fabricante atribuídas a ele: "segundo a Maria"), "comprimentos_mm" por peso (se houver) e "fonte". Se não achar a página, escreva "página não encontrada"; se um dado não existir, "não verificado". Não invente nada.
IMPORTANTE: "descricao_ja" deve ser o texto oficial copiado LITERALMENTE da página, sem resumir nem reescrever. Se não conseguir copiar o texto original, escreva exatamente "texto original não obtido" nesse campo em vez de resumir.
Modelos (slug | nome):
blue-flame | Blue Flame
little-bit-ah | Little Bit AH
mar-amigo-ii | Mar Amigo II
meta-fla | Meta-Fla
metal-flicker | Metal Flicker
mucho-lucir-easy | Mucho Lucir Easy
mucho-lucir-madai-sp | Mucho Lucir Madai SP
mucho-lucir-saba-sp | Mucho Lucir Saba SP
mucho-lucir | Mucho Lucir
shore-blue-ex | Shore Blue EX
shore-blue | Shore Blue
shore-tricker | Shore Tricker
slice | Slice
spin-shiner | Spin Shiner
vivace-banbina | Vivace Banbina
```

## Como importar o retorno
- Só grave `description.ja` se o texto veio literal (não "texto original não obtido" e não um resumo). Nesse caso, a nota de fonte diz "traduzida do texto oficial em japonês da Maria (DATA)".
- Se o japonês não veio literal: grave só `description.pt` e `description.en`, deixe `description.ja` em branco e use a nota "Resumo em português e inglês elaborado a partir da página oficial da Maria (DATA); o texto original em japonês não foi transcrito."
- Não alterar pesos nem comprimentos sem conferir; validar os JSON; um PR; amostrar 3 afirmações contra a página oficial.
