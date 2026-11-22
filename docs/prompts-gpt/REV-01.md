# REV-01: revisão profunda de marcas que já estão no Jigpedia

Serve para QUALQUER marca já cadastrada (é um prompt universal). Cada rodada = UMA marca grande ou um LOTE de até 3 marcas pequenas. Só mude o bloco "MARCA(S) DESTA RODADA" no começo.

Como usar: ChatGPT no modo mais forte (raciocínio estendido, Deep Research, Agente com navegador e Python). Anexe os 4 arquivos do pacote (`cadastro_marcas.csv`, `cadastro_modelos.csv`, `cadastro_cores.csv`, `PROBLEMAS_CONHECIDOS.md`). Troque o bloco de marcas e cole o prompt. Quando voltar o ZIP, mande para o Claude conferir antes de importar (o GPT erra ao dizer que não há foto ou logo; as fotos originais o Claude baixa e confere direto no site).

Lotes sugeridos (cada linha é uma rodada): Daiwa; Shimano; Major Craft; Palms; Megabass; Hayabusa + Maria; Jackson + BlueBlue; DUO; Little Jack + Breaden. Zeake só se quiser olhar lançamentos novos.

```text
VOCÊ É O PESQUISADOR-CHEFE DO JIGPEDIA, uma enciclopédia de metal jigs. Esta rodada REVISA E AMPLIA o cadastro de marcas que o Jigpedia já tem. Use o seu máximo: raciocínio estendido, Deep Research, modo Agente com NAVEGADOR REAL (abrir páginas, clicar, rolar, aceitar cookies, esperar carregar) e Python. Termine TODA a lista de produtos de cada marca; não pare no meio. Se o limite acabar, entregue o que tem e liste exatamente o que faltou.

MARCA(S) DESTA RODADA (o dono troca este bloco)
- Little Jack (site https://www.little-jack-lure.com/)
- ... (apague as linhas que não usar; os sites oficiais cadastrados estão em cadastro_marcas.csv)

1. ARQUIVOS ANEXOS
- cadastro_marcas.csv, cadastro_modelos.csv, cadastro_cores.csv: tudo o que o Jigpedia tem hoje, de várias marcas (filtre pelas marcas desta rodada). O objetivo é CORRIGIR, COMPLETAR e ACRESCENTAR, não repetir.
- PROBLEMAS_CONHECIDOS.md: lacunas e erros já vistos. Confirme cada um que for das suas marcas e procure outros iguais.

2. O QUE O JIGPEDIA ACEITA (escopo)
- ENTRAM: metal jigs (inclui micro jigs e jigs de tungstênio ou zinco), VIB / metal vibration e blade jigs (jig com lâmina na cauda). Para famílias NOVAS: pelo menos UMA versão de até 60 g; liste os pesos até 60 g e registre em "observacoes" os pesos maiores. Para modelos que já estão no cadastro e passam de 60 g, MANTENHA os pesos como estão.
- NÃO ENTRAM: plugs, minnows, jig minnows, pencils, poppers, colheres (spoons), spinners, jig heads com worm, worms, soft, sabiki, tai-rubber / tairaba, tenya, inchiku, kabura, egi e squid jigs, híbridos, varas, anzóis, snaps, argolas, bolsas e roupas. Se a dúvida for "é jig ou outra coisa?", registre "pendente_tipo" e explique.

3. VARREDURA COMPLETA, MARCA POR MARCA (a parte mais importante)
a) Abra o catálogo oficial da marca (página de produtos/lineup, versão japonesa e, se houver, global/EN) e REGISTRE TODOS os produtos, um por um, em escopo_produtos.csv: nome, URL, categoria, decisão (entra / não entra / pendente_tipo) e motivo. Não pule produtos esgotados, descontinuados, de lançamento 2025 e 2026, nem os que só aparecem na loja oficial, em catálogo PDF, em sitemap.xml ou em página antiga arquivada (Wayback Machine).
b) Compare com cadastro_modelos.csv e classifique cada produto de escopo: JÁ TEMOS (confira os dados), NOVO (não temos) ou DIVERGENTE (temos, mas o registro junta ou divide produtos de forma errada; explique).
c) Procure também produtos que a marca vende só por varejistas oficiais (loja própria no Rakuten/Yahoo, lojas de pesca da marca) e lançamentos futuros anunciados.

4. O QUE TRAZER POR MODELO (NOVO ou para corrigir o que temos)
- Nome oficial como está no site, nome em katakana (se houver), tipo (metal_jig, micro_jig, tungstenio, zinco, vib, blade_jig), material, URL oficial, ano de lançamento se aparecer.
- Descrição e características COPIADAS EM JAPONÊS, sem resumir, mais a frase de conceito do topo.
- TABELA DE PESOS: para cada peso, comprimento em mm (página, imagem de especificação ou catálogo oficial), preço sem imposto e com imposto, anzóis (tamanho e tipo) quando houver. Se não achar, escreva "não encontrado"; NUNCA invente comprimento.
- Quais pesos EXISTEM em cada cor (não suponha que toda cor existe em todos os pesos).
- Vídeos oficiais (YouTube) do modelo.
- JAN por cor e peso (13 dígitos) só se aparecer em fonte oficial; senão "não encontrado".

5. CORES
- Código de cor COMPLETO como no site (o site às vezes quebra o código em duas linhas). Aponte códigos repetidos, truncados ou com prefixo de outro modelo, e diga se o erro está no SITE ou no nosso cadastro.
- Nome japonês EXATO do site e, em coluna separada, nome em inglês (de preferência o nome OFICIAL em inglês, se existir página global/EN; se for sua tradução, marque "tradução própria"). Não misture japonês e inglês na mesma célula. Se não tiver certeza, "tradução incerta".
- Mantenha a ordem de exibição do site e indique cores de lote novo e o ano, se visível.

6. FOTOS: AS MELHORES POSSÍVEIS (obrigatório)
Hoje temos WebP de até 800 px, às vezes miniaturas. Para CADA cor de CADA modelo (novos e já cadastrados) traga:
(a) URL da foto atual que o catálogo usa, se você conseguir reconhecê-la (pelo cadastro_cores.csv);
(b) URL do ARQUIVO ORIGINAL ou da MAIOR versão disponível (muitos sites guardam o original sem o sufixo de tamanho, tipo -300x300, ou em um caminho /uploads/ sem "thumb"/"small"; teste);
(c) largura x altura que você VIU abrindo a imagem;
(d) tipo: cor isolada, jig em uso, galeria, tabela de especificação, UV/glow;
(e) qual peso o exemplar da foto parece ser, se der para ver;
(f) se é MELHOR que a nossa (maior, fundo limpo, jig inteiro, sem texto de promoção por cima) e por quê.
Traga também fotos de galeria, de tamanho e de especificação do modelo. Se um original não existir, diga qual foi a maior versão. NUNCA invente URL. Se tiver Python com rede, valide (status 200, content-type image/*); se não, abra no navegador e escreva "aberta no navegador". O Claude confere por HTTP depois.

7. DADOS DA EMPRESA (uma vez por marca)
Razão social, nome em japonês e inglês, ano de fundação, endereço (província/cidade), site, loja oficial, Instagram, X/Twitter, YouTube, Facebook, logo em maior resolução (URL do arquivo), história/lema da marca, e se a marca declara onde fabrica (só se estiver escrito; senão "não encontrado").

8. COMO ACESSAR
Navegador real primeiro. Uma requisição por vez, com pausa de vários segundos; se vier 429 ou 503, espere 1 a 3 minutos e tente de novo. NÃO contorne captcha, login ou paywall; se houver bloqueio explícito, pare nesse ponto, registre e siga adiante. Se o texto vier ilegível, tente decodificar (UTF-8, Shift_JIS, EUC-JP) antes de dizer que não abriu. Alternativas oficiais: /en/, catálogo PDF, sitemap.xml, loja oficial, Wayback Machine.

9. REGRAS DE HONESTIDADE
Dado que não encontrar: "não encontrado". NÃO invente peso, comprimento, JAN, cor, fabricação ou URL. Marque confiança (alta, média, baixa) em cada linha e diga de onde veio o dado quando não for a página principal do produto. Quando o site e o cadastro atual discordarem, o SITE OFICIAL manda; liste cada diferença em conflitos_com_cadastro.csv.

10. ENTREGA (um ZIP por rodada)
LEIA_PRIMEIRO.md (por marca: quantos produtos o site tem, quantos já tínhamos, NOVOS, DIVERGENTES, fotos melhores encontradas, o que ficou pendente e por quê), escopo_produtos.csv, modelos.csv, tamanhos.csv, cores.csv, fotos.csv, empresa.csv, videos.csv, conflitos_com_cadastro.csv, descartadas.csv e base_completa.xlsx. Separador ponto e vírgula, UTF-8 com BOM. Uma coluna "marca" em todo CSV.
- escopo_produtos.csv: marca; produto; url; categoria; situacao (JÁ TEMOS / NOVO / DIVERGENTE / fora do escopo); decisao (entra / não entra / pendente_tipo); motivo
- modelos.csv: marca; modelo_oficial; slug_no_jigpedia_se_ja_existe; nome_katakana; tipo; material; url_pagina_oficial; ano_lancamento; conceito_ja; descricao_ja; caracteristicas_ja; tem_lamina; observacoes_pesos_maiores; nivel_confianca; observacoes
- tamanhos.csv: marca; modelo; peso_g; comprimento_mm; preco_sem_imposto_jpy; preco_com_imposto_jpy; anzol; fonte; nivel_confianca
- cores.csv: marca; modelo; codigo_completo; nome_ja; nome_en; origem_nome_en (oficial / tradução própria / incerta); pesos_disponiveis; lote_ou_ano; jan_por_peso; ordem_no_site; observacoes
- fotos.csv: marca; modelo; codigo_cor; url_foto_atual_jigpedia; url_original_ou_maior; largura; altura; tipo_foto; peso_do_exemplar; melhor_que_a_atual (sim / não / igual) ; motivo; status (aberta no navegador / validada por HTTP / não abriu)
- empresa.csv: marca; campo; valor; fonte
- videos.csv: marca; modelo; titulo; youtube_id_ou_url; fonte
- conflitos_com_cadastro.csv: marca; modelo; campo; valor_no_cadastro_atual; valor_no_site; observacao
- descartadas.csv: marca; produto; status (excluído / pendente); motivo; url_referencia
```

## Antes de enviar
- O prompt não foi testado no GPT.
- Os anexos são gerados do catálogo (22/11/2026). Se importarmos algo antes da rodada, peça ao Claude para regerar `cadastro_*.csv`.
