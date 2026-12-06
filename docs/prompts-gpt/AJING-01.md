# AJING-01: todos os metal jigs japoneses para ajing (até 6 g)

> Anexe junto: `Jigpedia_modelos_ja_cadastrados_AAAA-MM-DD.csv` e `docs/pesquisas/2026-12-05-jigs-japoneses-ajing-ate-6g.md` (lista dos 104 modelos já cadastrados). Copie o bloco abaixo.

```text
Você vai levantar TODOS os metal jigs de fabricantes do JAPÃO feitos ou usados para AJING (アジング) com pelo menos UM tamanho de até 6 g, para o Jigpedia, uma enciclopédia de metal jigs. Estou anexando (1) o CSV de modelos já cadastrados e (2) uma lista com 104 modelos japoneses ≤ 6 g que já estão no site. NÃO repita modelo já cadastrado. Se o modelo existe mas faltam tamanhos, cores ou links, traga só o que falta e marque "complemento".

CATEGORIA
- ENTRAM: metal jigs integrais, micro jigs, jigs de tungstênio, jigs de zinco/chumbo/liga, jigs achatados (flat), centro de gravidade (center balance), frente pesada (front balance), com ou sem cabo/saia, de 0,3 g até 6 g (um tamanho já basta; liste todos os pesos da linha e anote os acima de 6 g em "observacoes").
- NÃO ENTRAM: jig head com worm, spoons/colheres, VIB, plugs/minnows, softbaits, bladed jigs tipo chatterbait, egi.
- Fabricante JAPONÊS (país comprovado por site ou "会社概要"). Marca estrangeira vendida no Japão (ex.: Abu Garcia) vai em "pendente", não entra sozinha.
- Termos de busca: アジング メタルジグ, アジ メタルジグ, ジグ単, マイクロジグ, ライトゲーム メタルジグ, タングステン ジグ アジング, 極小 メタルジグ, メバリング ジグ, 常夜灯 メタルジグ, 豆ジグ.

VARREDURA OBRIGATÓRIA (site oficial de cada um, todos os modelos, inclusive descontinuados)
Daiwa (月下美人: Prisoner, 豆タン/Mametan e outros), Shimano (Soare A-Jig, Metal Shot TG, Metal Shot e outros), Jackall (Nanodrop, Nanovib, e a linha de ajing), Major Craft (Nano Aji Metaru, Jigpara Micro e variações, Maki Jig Micro), Gamakatsu (Luxxe), Ecogear, Tailwalk, Smith (Shirasu Jig II e outros), TICT (Meteor Mini e outros), Valkein, Arukazik, Rudie's (Gyoshi Metal, Hirari, Tsuranuki), Jungle Gym (Jaco-Ichi), Jazz (Bakucho Jig II), Hayabusa (Jack Eye), Little Jack (Micro Adict), Issei (Neko Metal), Jackson (Gallop Baby, Tobisugi Daniel), Palms (BitArts), Megabass (Okashira, Makippa), Madness (shiriten), DUO, Ima, Evergreen, Clear Blue, Ocean Ruler, Xesta, Zeake, Apia, Tackle House, Marushin, Magbite, Pro-Trust, Halcyon, Breaden, Hamada Shokai, Shimotsuke. Depois, procure marcas pequenas, ateliês e criadores independentes de micro jigs que NÃO estejam no CSV anexo.
Candidatos já vistos em matérias, a CONFIRMAR no site oficial (não confie nos pesos da matéria): Daiwa Gekkabijin Mametan (1,5 / 2 g), TICT Meteor Mini (1,5 / 3,5 / 7 / 14 g), Smith Shirasu Jig II (5,5 g), Daiwa Gekkabijin Prisoner (a matéria cita 1,5 g; a base tem 3 e 5 g), Abu Garcia Micro Jig Flat (1 / 2 / 3 / 5 / 7 g; marca sueca, "pendente").

ONDE BUSCAR
Primeiro o SITE DO FABRICANTE (página de produto com foto e tabela de pesos). Revendedor (Rakuten, Yahoo!, Amazon, lojas) só como apoio, e diga qual. Matérias de ranking só servem para descobrir nomes; nunca como fonte de peso, cor ou comprimento. Marca só em marketplace ou Instagram pode entrar (decisão de 28/11/2026), desde que a loja comercialize os jigs dela; informe isso.

O QUE TRAZER POR MODELO
1. Fabricante e SITE do fabricante (URL da página inicial).
2. Nome original em japonês e transliterado, linha/série.
3. URL da página oficial do produto (e a da loja oficial, se houver).
4. Pesos (g) de TODA a linha, comprimento em mm por peso, material (tungstênio, zinco, chumbo, liga) e tipo (flat, center balance, front balance).
5. Cores: nome em japonês e URL DIRETA da foto de cada cor (termina em .jpg, .png ou .webp; diga se abre).
6. URL DIRETA da foto principal.
7. JAN, se estiver na página. Preço é opcional.
8. situacao: ativo ou descontinuado; nivel_confianca: alto (site oficial), medio (revendedor), baixo (só matéria).

REGRAS DE HONESTIDADE
- Dado não encontrado: escreva "não encontrado". NÃO invente peso, cor, comprimento, material ou fabricação.
- NÃO contorne bloqueio, captcha ou limite de acesso. Site que bloquear ou der timeout vai em descartadas.csv com o motivo, e NÃO conclua que o modelo não existe. Shimano e Gillies costumam bloquear acesso automático: anote e siga.
- Se a página vier ilegível (EUC-JP ou Shift_JIS), tente decodificar antes de registrar "não abriu".
- Foto de Instagram sem página de produto não prova que o item existe à venda: "pendente".
- Em descartadas.csv, todo modelo ou marca que ficou de fora leva o MOTIVO (peso acima de 6 g, tipo de isca, marca estrangeira, sem página de produto, bloqueio etc.).

FORMATO DE ENTREGA
Um ZIP com LEIA_PRIMEIRO.md (contagens, critérios, advertências, sites que bloquearam), fabricantes.csv, modelos.csv, descartadas.csv e base_completa.xlsx. Separador: ponto e vírgula.
- fabricantes.csv: nome; nome_ja; pais; site; loja_oficial; instagram; logo_url; fonte_origem
- modelos.csv: marca; site_fabricante; nome_modelo; nome_ja; serie; tipo; material; pesos_g; comprimento_mm_por_peso; cores (nome_ja|url_foto); url_pagina_oficial; url_foto_principal; jan; situacao; novo_ou_complemento; nivel_confianca; observacoes
- descartadas.csv: marca; nome_modelo; status (excluído ou pendente); motivo; url_referencia
```
