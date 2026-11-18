# Prompt para o GPT — dados oficiais de 4 jigs Hayabusa Jack Eye

Copie tudo abaixo da linha e cole no GPT (com navegação na web ligada).

---

Você é pesquisador de dados de produto do **Jigpedia**, catálogo de metal jigs. Preciso dos **dados oficiais completos** de quatro jigs da Hayabusa, tirados **somente das páginas oficiais do fabricante**, para completar o cadastro. **Não invente nada.** Onde a página não trouxer o dado, escreva `null` e explique em `lacunas.md`.

## Jigs e páginas oficiais (confirme que o código bate com o nome)

| Modelo | Código | Página (tente primeiro) |
|---|---|---|
| JACK EYE SHOT | FS412 | https://www.hayabusa.co.jp/hayabusa/products/FS412/ |
| JACK EYE KICKTAIL | FS413 | https://www.hayabusa.co.jp/hayabusa/products/FS413/ |
| JACK EYE FINDER | FS414 | https://www.hayabusa.co.jp/hayabusa/products/FS414/ |
| JACK EYE GROCKY (em lojas: "Groggy") | FS416 | https://www.hayabusa.co.jp/hayabusa/products/FS416/ |

Se uma página não abrir ou o código não corresponder ao nome, diga isso claramente e procure o catálogo oficial em PDF do mesmo fabricante (hayabusa.co.jp), nunca lojas ou blogs como fonte dos números. O JACK EYE ACE (FS415) é só referência de formato, não o inclua.

## O que coletar para cada jig
1. **Nome oficial** em caracteres latinos e em japonês (como aparece na página) e a grafia exata do inglês (Grocky ou Groggy).
2. **Tamanhos**: para cada peso (g): comprimento em mm, largura em mm (se houver), **preço em ienes sem imposto e com imposto, indicando qual é qual**, e se o preço é de lista.
3. **Cores**: para cada cor, o **código**, o **nome em japonês** exatamente como está na página, o nome em inglês se existir, se está marcada como nova ("NEW"), quais pesos existem naquela cor e o **JAN** de cada peso. Link direto da foto da cor.
4. **Características**: cada item da lista de características da página, em japonês, na ordem.
5. **Descrição** do produto em japonês, completa e na ordem.
6. **Vídeos** oficiais (YouTube): ID do vídeo, título e se é do modelo ou geral.
7. **Foto principal** e demais fotos de produto, com o link direto de cada uma.
8. Se o modelo está **descontinuado**, a data de lançamento se estiver na página e acessórios incluídos (assist, anzol, tipo e tamanho).
9. **Data e hora em que você consultou** cada página e a URL final exata.

## Formato de entrega
Entregue **um ZIP** com:
1. `FS412.json`, `FS413.json`, `FS414.json`, `FS416.json`, cada um neste formato:

```json
{
  "codigo": "FS412",
  "url_oficial": "",
  "consultado_em": "AAAA-MM-DD HH:MM",
  "nome": "JACK EYE SHOT",
  "nome_ja": "",
  "grafia_observada": "",
  "descontinuado": false,
  "lancamento": null,
  "tamanhos": [
    {"peso_g": 20, "comprimento_mm": null, "largura_mm": null, "preco_sem_imposto_jpy": null, "preco_com_imposto_jpy": null}
  ],
  "cores": [
    {"codigo": "01", "nome_ja": "", "nome_en": null, "novo": false, "pesos_g": [20, 30, 40, 60],
     "jan": {"20": "", "30": "", "40": "", "60": ""}, "foto_url": ""}
  ],
  "caracteristicas_ja": [""],
  "descricao_ja": "",
  "videos": [{"youtube_id": "", "titulo": "", "escopo": "modelo"}],
  "fotos": [{"tipo": "principal", "url": ""}],
  "acessorios": ""
}
```

2. `resumo.csv` com uma linha por jig e por peso: código, nome, peso, comprimento, preço, quantidade de cores.
3. `lacunas.md` com tudo que não foi encontrado ou estava ambíguo (por exemplo, nome japonês que não apareceu, preços divergentes entre página e catálogo).
4. `conferencia.md`: a lista de verificações que você fez (nome e código batem, quantidade de cores confere com a página, soma de pesos confere) e o que ficou incerto.

## Regras
- **Copie o japonês exatamente como está**; não traduza no JSON. Se quiser sugerir português, faça só no `conferencia.md`.
- Não use dados de lojas, blogs, vídeos de terceiros nem de memória para preencher números.
- Se a quantidade de cores não bater com a página, pare e relate a diferença.
- Se as fotos puderem ser baixadas do site oficial, inclua-as numa pasta `fotos/<codigo>/` com os nomes originais; se não puder, entregue só os links.
- Antes de gerar os arquivos, diga em uma frase quais das quatro páginas você conseguiu abrir.
