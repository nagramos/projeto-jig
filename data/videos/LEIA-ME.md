# Cadastro de vídeos

Um arquivo `.json` por vídeo (nome = id do YouTube). Campos:

| campo | o que é |
|---|---|
| `titulo` | título do vídeo |
| `youtube` / `youtubeId` | link e id do YouTube |
| `canal` | canal ou autor |
| `fabricante` | id do fabricante relacionado (opcional), ex.: `megabass` |
| `jig` | id do jig relacionado (opcional), ex.: `megabass/makippa` |
| `tema` | tema (opcional) |
| `colecao` | `acao` (Jigs em ação) ou `aprenda` (página Aprenda) |
| `destaqueHome` | `true` = aparece na home (um por coleção; escolha manual, sem rodízio) |

## Vídeos da página Aprenda
Além dos campos acima: `original` (título original), `ano`, `duracao`, `descricao`, `tags`, `inicio` (segundo em que começa; 0 = do início),
`curto` (true = YouTube Short) e `tema` (chave da seção). A ordem das seções e dos vídeos vem de `data/aprenda.json`.
Um vídeo que aparece em mais de um lugar usa o mesmo registro (nunca duplique o arquivo).
Para recriar os arquivos a partir da curadoria: `node ferramentas/novos/aprenda-dados.js`.
