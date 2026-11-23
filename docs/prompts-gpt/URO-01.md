# URO-01: Uroco (urocolure.com): 34 fichas sem descrição

Para rodar no ChatGPT com navegação e nível alto, em conversa nova. O retorno vem em JSON; a sessão do Claude valida e importa. Salvar o retorno em `docs/retornos-gpt/` antes de importar.

```text
Para cada modelo abaixo, entregue em JSON os campos: "slug", "pagina", "descricao_ja", "descricao_pt", "descricao_en", "destaques_ja" (lista, literal), "comprimentos_mm" por peso (só se estiver na página), "fonte".

Regras (valem para todos os modelos):
1. Abra a página oficial do modelo (o endereço da lista; se estiver fora do ar, procure a ficha no site oficial da marca). Não use blogs, lojas, relatos de pescadores nem resenhas.
2. "descricao_ja": copie LITERALMENTE o texto oficial em japonês, sem resumir nem reescrever. Se não conseguir copiar o original, escreva exatamente "texto original não obtido" (nunca um resumo no lugar).
3. "descricao_pt" e "descricao_en": tradução fiel do japonês, sem acrescentar nada; afirmações do fabricante atribuídas a ele ("segundo a <marca>").
4. Se a página não existir, escreva "página não encontrada". Se um dado não existir na página, "não verificado". Não invente.
5. Devolva um único bloco JSON (lista), um objeto por modelo, e no final uma linha dizendo quantos modelos você NÃO conseguiu cobrir.

Modelos (slug | nome | página oficial):
center-short-sp | CENTER SHORT SP | https://urocolure.com/products/post-17124
center-short | CENTER SHORT | https://urocolure.com/products/post-17109
chibi-hiroto-models | CHIBI HIROTO MODELS | https://urocolure.com/products/post-17040
chibi-short-hiroto-models | CHIBI SHORT HIROTO MODELS | https://urocolure.com/products/post-17057
chibi-short | CHIBI SHORT | https://urocolure.com/products/post-17068
chibi | CHIBI | https://urocolure.com/products/post-17049
corojig-brade-slim | COROJIG BRADE SLIM | https://urocolure.com/products/post-17086
cs-awabi-hiroto-models | CS AWABI HIROTO MODELS | https://urocolure.com/products/post-18893
long | LONG | https://urocolure.com/products/post-17134
original-250up | ORIGINAL 250UP | https://urocolure.com/products/post-17143
original-aluminum-inshore | ORIGINAL ALUMINUM INSHORE | https://urocolure.com/products/post-17149
original-aluminum | ORIGINAL ALUMINUM | https://urocolure.com/products/post-17154
original-awabi-hiroto-models | ORIGINAL AWABI HIROTO MODELS | https://urocolure.com/products/post-18915
original-blue-glow | ORIGINAL BLUE GLOW | https://urocolure.com/products/post-17161
original-hiroto-models-10th-250up | ORIGINAL HIROTO MODELS 10TH 250UP | https://urocolure.com/products/post-17167
original-hiroto-models-10th | ORIGINAL HIROTO MODELS 10TH | https://urocolure.com/products/post-17176
original-hiroto-models-heavy-weight | ORIGINAL HIROTO MODELS HEAVY WEIGHT | https://urocolure.com/products/post-17183
original-hiroto-models | ORIGINAL HIROTO MODELS | https://urocolure.com/products/post-17193
original-ibic | ORIGINAL IBIC | https://urocolure.com/products/post-17206
original-tachicoro | ORIGINAL TACHICORO | https://urocolure.com/products/post-17228
original-zebra-uv | ORIGINAL ZEBRA UV | https://urocolure.com/products/post-17236
original | ORIGINAL | https://urocolure.com/products/post-17214
short-aluminum | SHORT ALUMINUM | https://urocolure.com/products/post-17294
short-awabi-hiroto-models | SHORT AWABI HIROTO MODELS | https://urocolure.com/products/post-18904
short-blue-glow | SHORT BLUE GLOW | https://urocolure.com/products/post-17301
short-heavy-weight | SHORT HEAVY WEIGHT | https://urocolure.com/products/post-17357
short-hiroto-models-10th | SHORT HIROTO MODELS 10TH | https://urocolure.com/products/post-17307
short-hiroto-models-heavy-weight | SHORT HIROTO MODELS HEAVY WEIGHT | https://urocolure.com/products/post-17312
short-hiroto-models | SHORT HIROTO MODELS | https://urocolure.com/products/post-17318
short-risky | SHORT RISKY | https://urocolure.com/products/post-17501
short-sp-colors | SHORT SP COLORS | https://urocolure.com/products/post-17362
short | SHORT | https://urocolure.com/products/post-17343
urocoro-jig-blade-tune | UROCORO JIG BLADE TUNE | https://urocolure.com/products/post-17941
urocoro-jig | UROCORO JIG | https://urocolure.com/products/post-17408
```

## Regras de importação (Claude)
- Gravar `description.ja` só quando for literal (nunca "texto original não obtido"); `description.pt/en` somente das traduções entregues; `source.note` informando que o texto vem da página oficial.
- Amostrar 3 afirmações contra a página oficial antes de mesclar. Fichas com "página não encontrada" ficam como estão.
