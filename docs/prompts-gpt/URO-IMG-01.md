# URO-IMG-01: teste de leitura das imagens das páginas do Uroco (3 modelos)

As páginas de produto do Uroco (urocolure.com) quase não têm texto: o conteúdo (descrição, pesos, cores) está em imagens (14 a 23 por página). Este teste pede ao ChatGPT que **leia as imagens**. Rodar com o modelo mais forte, com navegação e leitura de imagens, em conversa nova. Se vier bom, repetir para as 34 fichas; se vier ruim, o Uroco fica como ficha de dados. O retorno vai para o Claude conferir amostras contra as imagens antes de importar.

```text
Abra cada página abaixo do site oficial do Uroco. O texto do produto está em IMAGENS (arquivos .jpg da própria página, como LONG-01.jpg, UROCORO-JIG-01.jpg). Abra e leia cada imagem de conteúdo (ignore logos, fotos de pescaria sem texto e botões).

Para cada modelo, devolva em JSON:
- "slug", "pagina"
- "imagens": lista com, para cada imagem lida: "arquivo" (nome ou URL da imagem), "texto_ja" (transcrição literal, na ordem de leitura, do texto japonês que aparece na imagem; se a imagem não tiver texto, "sem texto"), "legibilidade" ("boa", "parcial" ou "ilegível")
- "descricao_pt" e "descricao_en": tradução FIEL só do que você transcreveu, sem acrescentar nada; afirmações do fabricante atribuídas a ele ("segundo a Uroco")
- "pesos_g" e "cores" (nome em japonês e em português) lidos das tabelas em imagem, indicando de qual imagem vieram
- "comprimentos_mm" por peso (só se estiver numa imagem; senão "não verificado")

REGRAS
1. Só use o que está nas imagens oficiais da própria página. Nada de blogs, lojas ou relatos.
2. Onde a letra for pequena, estilizada ou duvidosa, escreva "ilegível" ou marque "legibilidade":"parcial" em vez de adivinhar. É melhor entregar menos do que errar.
3. Não complete números (pesos, medidas) por dedução. Se um número não estiver nítido, "não verificado".
4. No final, uma linha dizendo quais imagens você NÃO conseguiu abrir ou ler.

Modelos do teste:
original | https://urocolure.com/products/post-17214
long | https://urocolure.com/products/post-17134
urocoro-jig | https://urocolure.com/products/post-17408
```

## Regras de importação (Claude)
- Conferir 3 transcrições e 3 números (peso/cor) contra as imagens baixadas antes de importar.
- `description.ja` só com transcrição literal marcada "boa"; `source.note` informando que o texto vem das imagens da página oficial.
- Pesos/cores só entram se coincidirem com o cadastro ou forem confirmados na imagem.
