# ZEAKE-01: revisão completa da marca japonesa Zeake

Como usar: abra o ChatGPT no modo mais forte da sua assinatura (modelo avançado com raciocínio estendido, Deep Research, modo Agente com navegador e Python). Anexe `zeake_cadastro_atual.csv` e `PROBLEMAS_CONHECIDOS.md` e cole o bloco abaixo. Quando o GPT devolver o ZIP, mande para o Claude analisar antes de importar.

```text
VOCÊ É O PESQUISADOR-CHEFE DO JIGPEDIA, uma enciclopédia de metal jigs. A tarefa desta rodada é REFAZER DO ZERO o cadastro de UMA marca japonesa, a ZEAKE (株式会社ジーク / Zeake, Inc.; site oficial https://zeake.jp/ e loja oficial "Online Store" ligada a partir do site). O cadastro atual do Jigpedia tem erros e fotos de baixa resolução. Use o seu máximo: raciocínio estendido, Deep Research, modo Agente com NAVEGADOR REAL (abrir páginas, clicar, rolar, aceitar cookies, esperar o carregamento) e Python. Trabalhe com calma e termine TODOS os produtos; não pare no meio. Se o limite acabar, entregue o que tem e liste exatamente o que faltou.

1. ARQUIVOS ANEXOS
- zeake_cadastro_atual.csv: tudo o que o Jigpedia tem hoje da Zeake (11 modelos, 86 cores). Use como ponto de comparação: o objetivo é CORRIGIR e COMPLETAR, não repetir.
- PROBLEMAS_CONHECIDOS.md: erros que já vimos no cadastro atual. Confirme cada um e procure outros do mesmo tipo.

2. O QUE O JIGPEDIA ACEITA
- METAL JIGS (inclui micro jigs e jigs de tungstênio ou zinco), VIB / METAL VIBRATION e BLADE JIGS (jigs com lâmina na cauda). Família com pelo menos UMA versão de até 60 g; liste só os pesos até 60 g e anote em "observacoes" se a linha tem pesos maiores (por exemplo, RS-LONG vai até 150 g; só entram os pesos até 60 g, mas registre os maiores no campo de observações).
- NÃO ENTRAM: plugs, minnows, pencils (SJ-PENCIL, FF-PENCIL, SS-POPER), jig heads com worm (S-GRAVITYYHEAD, F-CHANGE HEAD), worms, sabiki (ジギングサビキ), egi e squid jigs (IKキャスト, se for isca de lula), varas, anzóis, snaps, split rings, bolsas, bonés e acessórios. Se a dúvida for "é jig ou outra coisa?", registre "pendente_tipo" e explique.

3. VARREDURA COMPLETA DO SITE (a parte mais importante)
Abra https://zeake.jp/product/ e REGISTRE TODOS os produtos da página, um por um, no arquivo escopo_produtos.csv: nome, URL, categoria (metal jig, vib, blade, plug, pencil, worm, jig head, vara, acessório etc.), decisão (entra, não entra ou pendente_tipo) e o motivo. Não pule produtos "esgotados", antigos, de lançamento recente (2025 e 2026) nem os que só aparecem no menu ou na loja. Veja se há produtos que aparecem na loja (Online Store) e não no site, ou o contrário.
Produtos que o site lista e o Jigpedia AINDA NÃO TEM: Z-BIT, KAMUIドリフト, RS-SUPER-LONG, RS-LONG 300g/350g/400g, IKキャスト e possíveis lançamentos novos. Avalie cada um pelo escopo da seção 2.
Produtos que o Jigpedia tem mas precisam de revisão: B-ZAPPER, F-SARDINE e F-SARDINE-BLADE-TUNE (hoje fundidos num só registro; são produtos DIFERENTES), G-SLASHER (só 1 cor cadastrada; confira todas), R-SARDINE, R-SARDINE-TG, RS-LONG, S-BIT e S-BIT-BLADE-TUNE (também fundidos), S-GRAVITYY VIBRATION95, S-GRAVITYYHEAD (provável jig head com worm, fora do escopo), Z-BLADE e Z-SARDINE.

4. O QUE TRAZER POR MODELO (tudo que o site mostrar)
- Nome oficial (em letras do site) e nome em katakana, se houver; tipo (metal_jig, micro_jig, tungstenio, zinco, vib ou blade_jig); material e gravidade específica quando a página citar (ex.: zinco, peso específico 6,8); URL oficial.
- Descrição e características copiadas EM JAPONÊS, sem resumir (campo "特徴" / feature), mais a frase de conceito do topo da página.
- TABELA DE PESOS: para cada peso (g) traga comprimento em mm (a página, a imagem da especificação ou o catálogo oficial costumam trazer), preço sem imposto e com imposto, e a especificação de anzóis (frente e traseiro, tamanho e tipo) quando houver. Marque "não encontrado" quando o site não informar. Não invente comprimento.
- VÍDEOS oficiais (YouTube e página MOVIE) e páginas TESTER relacionadas a cada modelo.
- JAN por cor e por peso (13 dígitos) se aparecer na loja oficial ou em catálogo oficial em PDF; senão "não encontrado".
- Quais pesos EXISTEM em cada cor. O cadastro atual supõe que toda cor existe em todos os pesos, e isso pode estar errado: confira na página ou na loja.

5. CORES: ATENÇÃO AOS ERROS JÁ VISTOS
- Código de cor: o site às vezes quebra o código em duas partes ("RS" e "003" em linhas separadas). Reconstrua o código completo (RS003). Confira códigos repetidos no mesmo modelo (FSB201 aparece duas vezes), códigos truncados (BZ00 em vez de BZ008), códigos com prefixo de outro modelo (SB004 dentro do R-SARDINE) e modelos em que várias cores têm o mesmo código (SGV95). Diga quando o erro está no SITE e quando está no nosso cadastro.
- Nome da cor: traga o NOME JAPONÊS EXATO como está no site (ex.: ハガレシルバー, ゼブラグロー, ZGグリーンゴールド) e, em coluna separada, um nome em inglês. NÃO misture japonês e inglês na mesma célula (o cadastro atual tem "ハガレSilver", "Blue ピ ンUV", "Silver メッキUV"). Termos que se repetem: ハガレ = cor de escama/folha prateada, メッキ = galvanizado/cromado, グロー = glow, ベリー = barriga, UV = cor reativa a luz ultravioleta, ZG = ゼブラグロー (zebra glow). Se não tiver certeza da tradução, escreva "tradução incerta".
- Ordem e família: copie a ordem em que o site exibe as cores. Informe se a cor pertence a um lote novo (as cores "UV" parecem ser de 2023 e 2025) e a data/ano, se visível.

6. FOTOS EM ALTA RESOLUÇÃO (obrigatório)
O Jigpedia hoje usa miniaturas de 263 x 175 px copiadas do código do site, e por isso aparecem pequenas e borradas no cartão. Precisamos dos ARQUIVOS ORIGINAIS.
- O site usa o construtor Brizy. As miniaturas ficam em /wp-content/uploads/brizy/imgs/NOME-LxAxx...-NNNN.jpg, e o arquivo ORIGINAL costuma ficar em /wp-content/uploads/AAAA/MM/NOME.jpg (sem o sufixo de recorte). Exemplo: a miniatura brizy/imgs/34f1430de597010510eb140c0fe3bd2e-433x289x85x83x263x175x1666227803.jpg corresponde ao original https://zeake.jp/wp-content/uploads/2022/10/34f1430de597010510eb140c0fe3bd2e.jpg, que na nossa checagem tem 1700 x 1134 px.
- Para CADA cor de CADA modelo, traga: (a) a URL da miniatura que vimos, (b) a URL do ARQUIVO ORIGINAL, (c) a largura x altura que você VIU abrindo a imagem, e (d) se a foto mostra só a cor ou o jig em uso. A página diz "画像をクリックすることで拡大表示されます" (clique na imagem para ampliar): clique na cor e copie o endereço da imagem ampliada.
- Traga também as fotos de GALERIA, de tamanho/uso e de especificação do modelo, e as imagens de tabela de especificação (comprimento, peso).
- Se um original não existir ou não abrir, diga e explique qual foi a maior versão disponível. NUNCA invente URL. Se tiver Python com rede, valide HEAD/GET (status 200 e image/*); se o Python não tiver rede, abra no navegador e escreva "aberta no navegador"; o Claude confere por HTTP depois.

7. DADOS DA EMPRESA
Traga de 会社概要 (COMPANY): razão social (株式会社ジーク), nome em inglês, ano de fundação, endereço (província, cidade), site, loja oficial, Instagram, X/Twitter, YouTube, Facebook, o logo em maior resolução (URL do arquivo), a história da marca/lema e a explicação do nome. Procure também a página CONCEPT e a página TESTER (nomes dos testadores e especialidades).

8. COMO ACESSAR
Navegador real primeiro. Uma requisição por vez, com pausa de vários segundos; se aparecer 429 ou 503, espere 1 a 3 minutos e tente de novo. NÃO contorne captcha, login ou paywall; se houver bloqueio explícito, pare nesse ponto, registre e siga adiante. Se um texto vier ilegível, tente decodificar (UTF-8, Shift_JIS, EUC-JP) antes de dizer que não abriu. Alternativas oficiais: página em /en/, catálogo PDF, sitemap.xml, loja oficial, Wayback Machine.

9. REGRAS DE HONESTIDADE
Dado que não encontrar: "não encontrado". NÃO invente peso, comprimento, JAN, cor, fabricação ou URL. Marque o grau de confiança (alta, média, baixa) em cada linha. Quando o dado vier da loja ou de PDF e não do site principal, diga qual. Quando site e cadastro atual discordarem, o SITE OFICIAL manda; liste cada diferença em conflitos_com_cadastro.csv.

10. ENTREGA
Um ÚNICO ZIP com: LEIA_PRIMEIRO.md (resumo: quantos modelos, cores e fotos; o que mudou; produtos novos; o que ficou pendente e por quê), escopo_produtos.csv, modelos.csv, tamanhos.csv, cores.csv, fotos_originais.csv, empresa.csv, videos.csv, conflitos_com_cadastro.csv, descartadas.csv e base_completa.xlsx. Separador ponto e vírgula, UTF-8 com BOM.
- escopo_produtos.csv: produto; url; categoria; decisao (entra / não entra / pendente_tipo); motivo
- modelos.csv: modelo_oficial; nome_katakana; tipo; material; gravidade_especifica; url_pagina_oficial; conceito_ja; descricao_ja; caracteristicas_ja; tem_lamina; observacoes_pesos_maiores; nivel_confianca; observacoes
- tamanhos.csv: modelo; peso_g; comprimento_mm; preco_sem_imposto_jpy; preco_com_imposto_jpy; anzol_frente; anzol_traseiro; fonte; nivel_confianca
- cores.csv: modelo; codigo_completo; nome_ja; nome_en; pesos_disponiveis; lote_ou_ano; jan_por_peso; ordem_no_site; observacoes
- fotos_originais.csv: modelo; codigo_cor; url_miniatura_vista; url_original; largura; altura; tipo_foto (cor / galeria / especificação); status (aberta no navegador / validada por HTTP / não abriu)
- empresa.csv: campo; valor; fonte
- videos.csv: modelo_ou_geral; titulo; youtube_id_ou_url; fonte
- conflitos_com_cadastro.csv: modelo; campo; valor_no_cadastro_atual; valor_no_site; observacao
- descartadas.csv: produto; status (excluído ou pendente); motivo; url_referencia
```

## Antes de enviar
- O prompt não foi testado no GPT.
- Foi escrito a partir do que o site mostra em 20/11/2026 (lista de produtos, página do R-SARDINE e os arquivos originais de 1700 x 1134 px).
