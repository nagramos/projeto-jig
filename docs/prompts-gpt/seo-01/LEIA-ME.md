# Pacote SEO-01 para o GPT (18/11/2026)

1. Abra um chat novo no ChatGPT (modelo com navegação na internet).
2. Anexe: `marcas-sem-texto.csv`, `paises.csv` e `modelo-de-saida.json`.
3. Cole o bloco de `PROMPT-SEO-01.md` (entre as marcas de código).
4. Peça em duas partes se o GPT limitar o tamanho: primeiro as marcas (em lotes de 30), depois os países.
5. Devolva ao Claude: `marcas.json`, `paises.json` e o relatório. O Claude confere por amostragem (fontes, tamanho, duplicidade) e importa.

Onde cada texto vai parar: resumo da marca em `data/manufacturers/<id>.json` (campo `summary`); texto do país na página `/pais/<país>/`.
