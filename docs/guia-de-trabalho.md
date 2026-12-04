# Guia de trabalho do Jigpedia (ordem de execução)

Atualizado em 23/11/2026. Serve para qualquer sessão retomar o trabalho **na ordem**, gastando pouco: uma marca por vez, um PR por marca, sem rediscutir o que já foi decidido.

Conteúdo: 1. Regras · 2. Decisões · 3. Fila geral (com a prioridade atual e o modo economia) · 4. Projeto vertical · 5. SEO das marcas · 6. Search Console · 7. Domínios · 8. Como acompanhar e registro.

## 1. Regras permanentes
- Responder em português. **Merge sem perguntar quando não há risco** (decisão do dono, 26/11/2026): build do Cloudflare verde, validações passando, nada apagado e nenhuma mudança que o visitante veja sem prévia aprovada (ex.: documentação, skills, correções pequenas). Com risco (apagar dados ou marcas, mudança de layout ainda não aprovada, build falhando), o dono aprova dizendo "merge"; "merge e siga" autoriza continuar; só "siga" é continuar sem merge.
- Discutir e mostrar prévia antes de mudar layout. **Cards por família não são padrão**: consultar o dono antes de usar em qualquer marca. Em marcas com poucos jigs o editorial vai sem famílias.
- Validar todos os `data/**/*.json`, rodar `node ferramentas/validar-vertical.js` e `ferramentas/auditar-seo.js` antes de cada PR. Um JSON quebrado já derrubou o `main`.
- **Fabricante novo (padrão desde 27/11/2026):** a coleta é do ChatGPT com o prompt padrão `docs/prompts-gpt/PADRAO-coleta-fabricante.md` (o dono manda antes só o nome e o site do fabricante). Quando o dono pedir "o prompt do GPT", entregar esse arquivo como está. Na volta, importar só com `npm run importar:pacote -- <zips> --build` (`ferramentas/importar-pacote.js`: lê o ZIP na memória, não sobrescreve nada, valida e faz o build), sem extrair, pesquisar, abrir imagens ou ler os JSONs; mostrar o resumo e o preview e publicar só com aprovação.
- Nunca mostrar e-mail no site. Instagram (@MacroJig) pode.
- Não inventar: tradução fiel ao japonês, afirmações atribuídas ao fabricante; sem fonte, não entra.
- Sem anotação de "decisão do dono" nas descrições do site.
- Sem coração (favoritos) nos cards da home.
- Ecossistema e regras de domínios: ver docs/ECOSSISTEMA.md

## 2. Decisões já tomadas (não reabrir)
- **Site próprio não é obrigatório (decisão de 28/11/2026).** Basta a marca ter presença própria verificável: site, loja oficial em marketplace (Shopee, Tokopedia, Lazada, Mercado Livre etc.) ou Instagram. Se não tiver nenhum desses, vale a loja que comercializa os jigs dela. Todas as outras regras continuam: só metal jig e afins, até 60 g para famílias novas, foto oficial (da marca ou da loja), link para a página de onde os dados vieram e logo. Prompts antigos em `docs/prompts-gpt/` que excluem "marcas só em marketplace ou Instagram" estão superados nesse ponto.
- **Nova categoria do leitor: "vertical"** (pesca vertical / slow jig).
- **Escopo do projeto vertical:** só fabricantes especializados em pesca vertical, selecionados pelo dono (12 marcas, seção 4). Não mapear jigs verticais de Shimano e Daiwa.
- **Fora do projeto:** Evergreen e Smith (generalistas).
- **Critério de "vertical":** é o do **fabricante**. Se o fabricante não classifica o modelo, não classificamos nem inventamos. Marca-se por modelo, não por marca.
- Varrer de novo o site oficial de cada marca do projeto para conferir se **todos** os modelos (inclusive descontinuados) estão no catálogo.
- **Teto de 60 g suspenso para Neap Tackle e JLC Lures (decisão de 23/11):** entram todos os pesos oficiais dessas duas marcas, não só até 60 g. Nas demais marcas pequenas, o teto antigo continua até nova decisão.
- **NS Iscas Artificiais removida (decisão de 26/11):** saiu do catálogo para o site caber no limite de 20.000 arquivos por versão do Cloudflare (o build tinha 20.039). Os endereços antigos redirecionam (`public/_redirects`); os dados brutos ficam em `ferramentas/brutos/ns-iscas/` e no histórico do git.
- **Fotos novas no R2 (decisão de 28/11/2026):** as fotos que já estão em `public/images/` ficam lá (plano gratuito, como antes). As fotos das importações novas vão para o bucket R2 `jigpedia-fotos`, servido em `https://fotos.jigpedia.com/jigs/<marca>/<modelo>/`, e não contam no limite de 20.000 arquivos. Isso é automático em `ferramentas/novos/montar.js` (função `gravarModelo`); o envio está em `ferramentas/lib/r2.js`. Rodar os importadores com `NODE_USE_ENV_PROXY=1`. O token (R2 **Admin** Read & Write; o de "Object Read & Write" não funciona na API) fica guardado no ambiente para `api.cloudflare.com`. CORS do bucket liberado para jigpedia.com (o botão Compartilhar desenha a foto). `FOTOS_LOCAL=1` volta a gravar em `public/`. Com as fotos fora, cada modelo novo ocupa só 2 arquivos (página PT e EN); o site estava com 19.793 arquivos.
- **Limite de arquivos do Cloudflare:** 20.000 por versão no plano atual. Com a NS fora, o build tem 19.157. Toda importação grande deve conferir `find dist -type f | wc -l` antes do PR.
- **Vídeos nas fichas verticais:** entram os vídeos **do produto** em qualquer situação de uso, inclusive de barco com slow pitch. A restrição de tirar vídeos de barco vale **só** para a página Aulas em vídeo (`/aprenda/`), não para as fichas.

## 3. Fila geral, em ordem (reordenada em 23/11/2026 com os dados do Search Console)

**Prioridade atual: o público estrangeiro.** O Search Console (17 a 21/11, 5 dias) mostrou: 29 cliques, 806 impressões, CTR de 3,6%, posição média 9,2, 349 páginas e 124 consultas. O Google mostra sobretudo as páginas **em inglês** (8 das 10 mais vistas são `/en/`), de modelos de marcas pouco conhecidas; a ficha Little Jack Exalis-01 trouxe 15 dos 29 cliques. Os cliques vêm da Europa (Itália, Espanha, Alemanha, Bulgária, França, Grécia). O Brasil tem mais impressões (79), mas só 1 clique. Consultas típicas: "exalis-01", "little jack exalis", "bony hart", "hayabusa jack eye finder", "bozles tg", "bluing hearts"; marcas com impressão e sem clique: "catup" (48), "neap tackle" (25), "jlc lures" (10). As 5 fichas mais vistas **não têm descrição em inglês**; no catálogo, 1.110 de 1.676 fichas estão sem.

### Plano de retomada de quarta (25/11, 21h), por prioridade (atualizado em 24/11)

**Onde estamos:** Marushin importada (23 jigs; faltam cores e descrições); Nature Boys com PT/EN; **18 jigs verticais marcados** (&beat 11, MC Works 3, CB ONE 2, Seafloor Control 1, Nature Boys 1), com vídeos oficiais da Seafloor Control e da MC Works; auditoria do Gemini guardada em `docs/auditorias/` (conferida). **Retornos do ChatGPT já salvos em `docs/retornos-gpt/`:** BlueBlue (a importar), Nature Boys, Seafloor Control, CB ONE, &beat (vídeos descartados por serem genéricos), MC Works.

**Ordem de trabalho (uma tarefa por sessão curta, um PR por tarefa; modelo Sonnet médio):**
1. **Inglês urgente (item 1 da fila):** ~~importar a BlueBlue~~ (feito em 26/11: 12 fichas com PT/EN, `ja` vazio, 3 afirmações conferidas); ~~as 3 fichas da Maria por leitura direta~~ (feito em 26/11: JA oficial + PT/EN fiéis; o Mar Amigo II é uma vibração sólida, não metal jig, e fica no catálogo por decisão do dono em 26/11); ~~Neap Tackle~~ (feito em 26/11: 4 modelos novos + Lil Dweller 80 g; Chubee e Kaiten marcados como vertical; Bottom Dweller na categoria `jig-hibrido`, decisão do dono) e ~~JLC~~ (feito em 26/11: pesos completos, comprimentos oficiais, PT/EN; Nautilus 1.0 Tenya com página oficial e categoria `tai-rubber`, decisão do dono; Real Jig, Slow Drop e Nautilus marcados como vertical).
2. **Inglês estrutural: glossário e guias FEITOS em 26/11.** Estrutura `/en/aprenda/` (#304), glossário completo (#305) e os 12 guias (#306, #308 e PR E), traduzidos pelo Claude, com esquemas e capas com texto em inglês (`esquemas/en/`, `capas/en/`). **Falta:** aulas em vídeo em inglês (títulos, resumos e filtros de `/aprenda/`; hoje só em português, marcadas "(PT)" no menu).
3. **Projeto vertical, continuação:** importar os retornos que o dono trouxer (Shout!, Xesta, Sea Falcon / Bluing Hearts, Tailwalk, Deep Liner, Bozles; método usado: conferir cada frase na página oficial antes de marcar); conferir o Abyss (Seafloor Control) no navegador; criar fichas novas com fotos (Swim TG, Cranky TG, scout, e as 8 da &beat: Diffuse R, Greatray, Zigray, A.I Long, &Thrust, &Rush, &Trigger, Bream); Uroco por PDF de pedidos (pesos, cores, preços e JAN; sem descrição, as páginas só têm imagens).
4. **Editorial (SEO-02):** incluir Jackall, Jackson e Megabass em `MARCAS` de `ferramentas/gerar-gpt-seo02.js`; importar os retornos do ChatGPT por marca (Major Craft, Little Jack, Shimano, Daiwa, Palms, DUO já têm o kit).
5. **Dados:** importar `COMP-01` (comprimentos de Daiwa, Jackall, Major Craft, Shimano) e `VID-01` (vídeos oficiais) quando o dono trouxer; conferir Daiwa Saltiga Blade Jig SS e Partir Jig Long (cm?); vídeo do Exalis-01 (se o ChatGPT achar); Marushin: cores e descrições (baixa prioridade, decisão do dono).
6. **Títulos e descrições em PT** das páginas de marca: só depois dos dados de ~14/12. Idem comparador de pesos e medidas, quiz "qual jig usar", hubs (slow pitch, faixa de peso, tungstênio, conversão g/号/oz) e páginas individuais de vídeo (ideias do Gemini e do guia).
7. **Decisão pendente do dono, sem urgência:** botão Compartilhar (hoje um só, cartão de imagem para todos os apps; alternativa: link como antes e "Stories" como segundo botão).

**Para abrir a sessão de quarta (colar):** "Leia `docs/guia-de-trabalho.md`, seção 'Plano de retomada de quarta' e siga a ordem. Comece pelo item 1. Responda em português, mostre o que vai fazer antes de implementar e use um PR por tarefa."

**Dono antes de quarta:** merge do PR 280 (se ainda aberto); print de Indexação → Páginas; seguir os prompts do ChatGPT (`*-VERT`, `COMP-01`, `VID-01`, PDF do Uroco, vídeo do Exalis-01) e guardar os retornos.

**0. Agenda do dono (sem custo de crédito), por data**
- **Já feito:** `http://` leva para `https://` (confirmado em 23/11); print de Desempenho Brasil (Consultas e Páginas), recebido e lido em 23/11.
- **24/11 (terça):** Search Console → Indexação → Páginas, print da tela (em 23/11 estava "em processamento"). Mostra quantas páginas estão indexadas e os motivos das não indexadas.
- **25/11 (quarta, 21h): créditos renovam.** Abrir uma **sessão nova** do Claude e pedir para ler `docs/guia-de-trabalho.md` e seguir a fila. Nessa sessão, liberar os hosts `neaptackle.com`, `www.neaptackle.com`, `jlclures.com` e `www.jlclures.com` (para Neap/JLC) e pedir "merge" nos PRs.
- **Por volta de 14/12:** repetir os prints de Desempenho com 3 meses (Páginas, Consultas e Países; e também Brasil, Consultas e Páginas), para comparar com 23/11. Só então decidir os títulos em PT e as páginas individuais de vídeo.
- **Quando puder, sem data:** tempos de início dos 8 vídeos longos das Aulas (ids em "Pendências"); ChatGPT só se uma nova rodada for pedida (Maria não precisa).

**1. URGENTE: inglês e apelo das páginas que o Google já mostra**
1. **Descrição em inglês** nas fichas das marcas que já aparecem (cerca de 126): Jackall 29, Hayabusa 18, Maria 15, Bozles 14, Little Jack 13, BlueBlue 12, Hart 11, Fujin 6, Vega Fishing 4, JLC Lures 4. Ordem: primeiro os modelos já vistos no Google (Little Jack, Hart, Fujin, Vega, JLC), depois Maria, BlueBlue, Hayabusa, Bozles e Jackall. **Como:** kit GPT `TR-EN` (um prompt por marca, com o texto em português e o original em japonês lado a lado; o ChatGPT devolve um JSON; a sessão do Claude só valida e importa). Não é preciso traduzir no Claude.
2. **Títulos e descrições em português** das páginas de jig e de marca (Brasil: 79 impressões, 1 clique): propor 2 ou 3 variações mais atraentes, publicar uma e medir em 3 semanas.
3. **Marcas com impressão e nenhum clique:** "catup" **já está no catálogo** (modelo CATUP da MC Works, 40/60/70/90 g, conferido): falta só melhorar título e descrição (item 2). Neap Tackle e JLC Lures: ver "Pendência guardada" abaixo (fazer depois da renovação de 25/11, 21h).
4. **Editorial em inglês** das marcas que aparecem sem tratamento (Maria, Jackall, BlueBlue), depois do item 1.

**2. Projeto vertical** (seção 4). Reforçado pelo Search Console: Bozles e Sea Falcon já aparecem nas consultas.

**3. Editorial (SEO-02) das demais marcas grandes** (seção 5), sem cards de família: Jackson, Megabass, Hayabusa (depois do inglês), Breaden. (NS Iscas saiu do catálogo em 26/11.)

**4. Vídeos por marca**
1. Daiwa: 51 de 70 fichas sem vídeo; incluir Jigpara Vertical TG, ENDer TG e Ika-Jig.
2. Jackall (26 sem vídeo) e Major Craft (20 sem vídeo).
3. Marcas do projeto vertical, à medida que forem concluídas (decisão da seção 2).

**5. Qualidade dos dados**
- Comprimentos (só 44% das fichas têm).
- Conferir: Daiwa Saltiga Blade Jig SS e Partir Jig Long (o comprimento parece estar em cm); preço do Casting Nitro 20 g.
- Resumos das notícias.

**6. Depois dos dados do Search Console (por volta de 14/12):** páginas individuais de vídeo (piloto com VideoObject), só com medição real; avaliar versões em outros idiomas se a Europa continuar a dominar.

### Pendência guardada: Neap Tackle e JLC Lures (fazer depois da renovação, 25/11, 21h)

Origem: pesquisa do ChatGPT em 23/11 nos sites oficiais (`neaptackle.com` e `jlclures.com`). **Tudo abaixo deve ser reconferido na página oficial antes de importar**; preços por peso ficaram "não verificados" e **não devem ser cadastrados**. Um PR por marca; descrição em português e inglês, com nota de fonte; seguir a decisão do teto de 60 g (seção 2).

**Neap Tackle: FEITO em 26/11** (`ferramentas/novos/neap-tackle-completo.js`, loja Shopify oficial; tabela abaixo conferida 100%, mais a cor Electric Fusi do Kaiten e Orange/White do Chubee, que já estavam na tabela). Descrição EN = texto original da Neap; PT = tradução fiel. Chubee ("Ideal for super slow pitch jigging") e Kaiten ("Engineered for serious slow pitch and high-pitch jigging") marcados como vertical. Lil Dweller: fotos de cor corrigidas (as 4 cores mostravam a foto Rainbow). Sem preços. Tabela original:

**Neap Tackle (Austrália, 1 jig no catálogo: Lil Dweller 60 g).** Faltam 4 modelos e 1 peso:
| Modelo | Pesos | Cores |
|---|---|---|
| The Fornicator | 130, 180 g | Fusi; Pink/Yellow; Orange; Green; Purple/White |
| Bottom Dweller | 150, 250, 350 g | Yellow/Aqua Belly; Orange/Yellow Belly; White/Pink Belly; Blue/Pink Belly; Pink/Yellow Belly; Purple/Yellow Belly |
| Chubee | 100, 150, 200 g | Yellow/White; Pink/White; Green Fusi; Orange Hussar; Purple/Pink; Orange/White |
| The Kaiten | 100, 150, 200 g | Orange Hussar; Blue Bait; Pink/White; Bleeding Yellow Bait; Electric Fusi |
| Lil Dweller (já cadastrado) | acrescentar 80 g (já tem 60 g) | Rainbow; Pink; Blue; Green |

Não entram: Wog Heads (cabeça de chumbo com saia, para trolling) e Sabikis (chicote de anzóis para isca): não são metal jigs. Preço: sem verificação por peso.

**JLC Lures: FEITO em 26/11** (`ferramentas/novos/jlc-completo.js`): todos os pesos da tabela abaixo conferidos nos seletores das páginas oficiais; comprimentos oficiais (Real Jig 7–250 g, Real Slow Jig, Slow Drop; o 3 g do Real Jig não tem medida); a página oficial do Nautilus 1.0 Tenya existe (`/tienda-de-pesca/nautilus-jlc-1-0-tenya/`): 60/100/150/200 g e 7 cores com nome (Rosa, Amarillo, Azul, Naranja, Negro e Verde Glow; Rojo Brillos), substituindo os dados da loja Monster Bite. Vertical, com frase oficial: Real Jig ("para slow jigging"), Slow Drop ("SLOW JIGGING o JIGGING") e Nautilus ("pesca vertical con cebo natural"); Real Slow Jig ficou sem marcação (a página não traz a frase). Texto original:

**JLC Lures (4 jigs no catálogo).** Não falta nenhum modelo da seção oficial JIGS; faltam pesos (todos acima de 60 g). Conta corrigida em 23/11 (o relatório do ChatGPT partiu de uma lista nossa cortada):
| Modelo | Já temos | Faltam |
|---|---|---|
| Real Jig JLC | 3, 7, 15, 30, 60 g | 90, 120, 160, 200, 250 g |
| Real Slow Jig JLC | 60 g | 100, 150, 200 g |
| Slow Drop JLC | 5, 10, 20, 35, 50 g | 70, 100, 150 g |
| Nautilus 1.0 Tenya | 60 g | 100, 150, 200 g |

Cores oficiais: Real Jig e Real Slow Jig: Jampuga; Sepia; Caballa; Doncella; Calamar; Sardina; Julia; Jurel; Tarpón Rosa (o Real Jig também tem Pink Gold). Slow Drop: Verde Oro; Rosa Plata; Rainbow; Naranja Oro; Azul Plata; Amarillo Rosa Glow. Nautilus 1.0: códigos AM, RS, AZ, NA, NG, VE, RB (nomes completos das cores do Tenya: não verificado). Observações: pela própria JLC, o Nautilus pertence à categoria "Tai Rubber", não à seção JIGS; nenhum jig foi encontrado como descontinuado. Catálogo oficial 2025 sem preços.

### Pendências guardadas em 23/11: BlueBlue, Maria e títulos em português

**BlueBlue (12 fichas, inglês e português). FEITO em 26/11:** descrições PT/EN gravadas nas 12 fichas, `ja` vazio, `source.note` conforme abaixo. As 3 afirmações foram conferidas na página oficial e batem: SeaRide Long (房総半島沖 como campo de desenvolvimento), Metal Shalldus (8–15 g com 引き抵抗 perceptível; 25–35 g com 軽い巻き心地) e FALLTEN renovado (ｇ数をJIGに刻印). Texto original da pendência: O retorno do ChatGPT está salvo em `docs/retornos-gpt/blueblue-2026-11-23.json` (12 fichas, com `descricao_pt`, `descricao_en`, fonte e a observação do FALLTEN Medium). Pesos e comprimentos do retorno **batem 100%** com o catálogo. **Cuidado:** o japonês que o ChatGPT devolveu era um resumo escrito por ele, não o texto oficial; foi deixado de fora do arquivo e **não deve ir para `description.ja`**. Como importar (sessão nova, depois da renovação): gravar só `description.pt` e `description.en`, deixar `ja` em branco, não mudar pesos nem comprimentos, e usar em `source.note`: "Resumo em português e inglês elaborado a partir da página oficial da BlueBlue (DATA); o texto original em japonês não foi transcrito." O site da BlueBlue estava em manutenção em 23/11 (503, até as 5h de 24/11 no Japão); com ele no ar, **amostrar 3 afirmações** contra a página oficial: o teste do SeaRide Long "na região da Península de Boso", a diferença de resistência entre os pesos do Metal Shalldus (8 e 15 g contra 25 e 35 g) e o "peso gravado no corpo" do FALLTEN.

**Maria (15 fichas): resultado do ChatGPT em 23/11 e plano revisado. Passo (1) FEITO em 26/11:** Mar Amigo II (`maramigo2/concept.html`), Meta-Fla (`meta_fla/body.html`) e Shore Tricker (o texto não está em `index.html`, e sim em `shoretricker/detail/02_1.html`) com `description.ja` oficial e tradução fiel em PT/EN; links trocados para o endereço sem `www` (o Mar Amigo II apontava para o Internet Archive). **Achado:** pela própria página, o Mar Amigo II é uma "ソリッドバイブレーション" (vibração sólida de plástico), não um metal jig; fica no catálogo (decisão do dono em 26/11). Texto original: O ChatGPT achou texto em só 2 fichas (Mar Amigo II e Meta-Fla; este último a partir de um artigo de blog da equipe, não da ficha do produto) e escreveu "não verificado" nas demais, sem inventar. Ele disse "página não encontrada" para o Shore Tricker, embora o catálogo tenha o link oficial (o prompt não incluía os links que já tínhamos). **O site da Maria só tem páginas oficiais de produto para poucos modelos antigos.** Plano: (1) uma sessão lê **diretamente** as 3 páginas oficiais que abrem (`https://yamaria.co.jp/cms/special/maria/maramigo2/concept.html`, `.../meta_fla/body.html` e `.../shoretricker/index.html`; usar o endereço sem `www`) e faz a tradução fiel do japonês para PT e EN, com nota de fonte, num PR pequeno; (2) os outros 12 modelos ficam **sem descrição**, com o inglês automático de pesos, medidas e cores, porque não há texto oficial (a Slice devolve 403; blogs e relatos de usuários não servem); (3) prioridade baixa (a página da marca teve 6 impressões em 5 dias). O prompt `docs/prompts-gpt/MARIA-01.md` já foi rodado e não precisa ser repetido.

**Títulos e descrições em português (resultado do ChatGPT, avaliado em 23/11).** Os modelos de texto do ChatGPT são **piores** que o que o site já tem: as descrições atuais dos jigs trazem pesos, medidas em mm, número de cores, códigos JAN e país; os modelos dele perdem isso e põem enchimento. Aproveitar só: (1) número de cores no título de jig e quantidade de modelos no título de marca, por exemplo "Jigpara Short Major Craft: pesos e 37 cores" e "HAYABUSA: 18 jigs e 117 cores", **mantendo "medidas" quando a ficha tem comprimento**; (2) corrigir as descrições de marca que terminam cortadas em "…" (ex.: Jackall, "ANCHOVYMETAL…"); (3) manter as regras que ele listou (sem superlativos, não prometer foto, vídeo ou medida que a página não tem, não repetir descrições, não usar linguagem de loja). **Antes de aplicar:** o dono manda o print de Desempenho → Consultas com o filtro **País: Brasil** (para ver o que os brasileiros de fato pesquisam). Um PR curto, depois da renovação; comparar o resultado em 3 semanas. Prioridade baixa.

### Plano de SEO até a renovação (24/11) e o que o ChatGPT faz enquanto isso

Em 23/11 "jig Shimano" já aparece na 1ª página do Google (ontem não aparecia): sinal bom, mas a posição ainda oscila em site novo. Sem créditos até 25/11, 21h, o trabalho sem custo é:
- **Dono:** prints do Search Console (24/11 Indexação → Páginas; ~14/12 Desempenho, também com filtro Brasil); pedir indexação (Inspeção de URL) das páginas novas da Marushin e das marcas principais; cadastrar o site no Bing Webmaster Tools (importar do Search Console); links de fora para o site (descrição dos vídeos do canal, perfil do Instagram, grupos e fóruns de jigging e pesca vertical).
- **ChatGPT (sem custo de crédito do Claude), em ordem de prioridade (decisão do dono em 23/11: foco nas marcas verticais; Marushin/MARU-01 fica de lado):** (1) `URO-01` e `NB-01` (descrições de Uroco e Nature Boys); (2) um prompt `<CÓDIGO>-VERT` por marca vertical, em `docs/prompts-gpt/`: `SFC` (Seafloor Control, com TG/Nova FFFF/MUU110), `BEAT`, `SHOUT`, `URO`, `XESTA`, `SEAFALCON`, `TAIL`, `DEEP`, `NB`, `CBONE`, `MCW`, `BOZ`. Cada um pede, num JSON só: catálogo completo do site oficial (modelos que faltam), modalidade segundo o fabricante (trecho literal + URL), comprimentos por peso e vídeos oficiais; (3) marcas grandes: `COMP-01` (comprimentos de Daiwa, Jackall, Major Craft, Shimano), `VID-01` (vídeos oficiais de Daiwa, Jackall, Major Craft) e `SEO-02` (editorial, kit já gerado para Major Craft, Little Jack, Shimano, Daiwa, Palms e DUO; Jackall, Jackson e Megabass exigem incluí-las em `MARCAS` de `ferramentas/gerar-gpt-seo02.js`, tarefa da sessão nova). Salvar cada retorno em `docs/retornos-gpt/` antes de importar; amostrar 3 afirmações contra a página oficial; `modalidade` só com URL e trecho literal.
- **Sessão nova (depois de 25/11, 21h), nesta ordem:** BlueBlue e as 3 fichas da Maria; Neap Tackle e JLC; títulos/descrições PT das páginas de marca (esperar dados de 14/12); editorial das outras marcas grandes (Jackall, Jackson, Megabass…); importar os retornos do ChatGPT (Marushin, Uroco, Nature Boys); projeto vertical (Seafloor Control primeiro); alertas da auditoria (36 títulos longos, 4 descrições curtas, 31 sem hreflang, 61 com pouco texto).
- **Não fazer ainda:** mexer em títulos com 79 impressões no Brasil; criar páginas novas (ex.: "jig tungstênio") antes de a busca se repetir.

### Sea Falcon / Bluing Hearts: retorno do ChatGPT em 24/11 e o que falta

Retorno salvo em `docs/retornos-gpt/sea-falcon-vert-2026-11-24.json`. 3 vídeos oficiais já importados (S Impact, Slow Squid, Swimming Squid). **Falta importar, depois de liberar os hosts `bluing-hearts.com`, `www.bluing-hearts.com`, `seafalcon.jp` e `shop.seafalcon.jp` (bloqueados na sessão; não deu para conferir as frases):** (1) modalidade vertical, só depois de conferir a frase na página: candidatos Cutlassfish Jig Casting, Dashing Slider, Deep Neo, Real Mackerel, S Impact, Slow Squid, Super Drain, Z Remain, Z Slide, Z Slow Mini, Z Slow Neo e Z Slow; **decisão do dono em 24/11: incluir também** Cutlassfish Semi-Long ("High Pitch Jigging"), Sharp Shooter ("SLJ") e TG Squid ("super light jigging"), desde que a frase seja conferida na página oficial; no PR, avisar que são classificações de jigging vertical em sentido amplo (não slow pitch literal); (2) comprimentos: Ultra Real Squid (120/130/150 g, 170 mm) e Z Slow TG (5/7/10 g, 24/27/31 mm); (3) fichas novas: Drain Inchiku (e Mini), TG Spoon, Real Cutlassfish Mini, Mamma Tachiuo Long/Super Long, Pentagon Jig Semi-Long, Slow Squid Swimming e Rear Light Plus; (4) conferir 40 g (e não 45 g) do Cutlassfish Jig Casting e o peso de 130 g do Pentagon Jig; (5) vídeos descartados por não serem do modelo: TG Spoon em Pentagon Jig, "Cutlassfish Jig" genérico e "New Products 2018".

### Bozles: retorno do ChatGPT em 24/11 (salvo em `docs/retornos-gpt/bozles-vert-2026-11-24.json`), nada importado ainda

Não deu para conferir nada contra a fonte, então nada foi importado: (1) as páginas atuais de `bozles.com` carregam o texto por script (não aparece no HTML que a sessão lê); (2) os 38 comprimentos (Gou Zinc 150/180/200 g; TG Ieyasu 15 a 200 g; TG Nobunaga 100 a 180 g; TG Ranmaru 20 a 180 g; TG Taiko Hideyoshi 200/250/300 g; TG Tokichiro 15 a 120 g) vêm de capturas do Internet Archive (`web.archive.org`, host a liberar). **Candidatos a vertical** ("slow style" = estilo slow, aceito pelo ChatGPT como slow jig): Yukimura e Yukimura Slim (frases "鉛製非対称スロースタイル…"); conferir no navegador ou pelo Archive antes de marcar; os demais (Tokichiro: "offshore jigging") ficam sem classificação. **Fichas que faltam:** TG Hideyoshi, Hatsu, Chacha, Jin Blade, Jin Slim, Jin Slow e TG Matsukaze (históricas; só criar com fonte). Aliases oficiais: TG Musashi = TG Keiji; TG Kojiro = TG Matsukaze (não criar fichas separadas). O vídeo do Gou Zinc (episódio genérico "10min CH") não foi importado.

### Modo economia de créditos (até a renovação)
- **Uma sessão nova para cada bloco de trabalho.** Esta conversa ficou longa, e cada resposta relê tudo; uma sessão nova começa lendo este guia, que é curto.
- **Texto em massa (tradução, editorial) vai para o ChatGPT com um kit**; a sessão do Claude só valida o JSON e importa.
- **Sem prints, capturas e prévias** quando não forem decisivas; um PR por marca; nenhuma decisão reaberta.
- **Esforço baixo** nas tarefas mecânicas (importar, validar, conferir); médio só para design e análise.
- Antes de gastar crédito, peça o painel: "status do projeto" (`node ferramentas/progresso-projeto.js`).

### Nova UI (proposta do Gemini), em fases, um PR por fase (iniciada em 29/11/2026)
Referência: protótipo `testejigpedia.html` e tabela de tokens (enviados pelo dono no chat; não estão no repositório). Os tokens da tabela estão no `:root` de `src/styles/global.css` (fase 1). Cada fase acrescenta um bloco comentado "UI fase N" no fim do `global.css`. Antes de cada fase: plano de até 8 linhas + "ok" do dono; depois build (uma vez), capturas em 1280 e 390 só da página alterada, PR e prévia em `https://claude-affectionate-cray-80wbou-projeto-jig.nikollas-ramos.workers.dev` (o endereço é o nome do ramo + `-projeto-jig.nikollas-ramos.workers.dev`; também aparece no check "Workers Builds" do PR, em "Preview Alias URL").
- Fase 1 (tokens, sem mudança visual): PR #353, no ar.
- Fase 2 (cabeçalho washi fixo, título em `.faixa-topo` com a foto de ondas, rodapé índigo profundo com fio shu): PR #354, no ar. Decisões: palavra "Jigpedia" toda índigo; as duas imagens de ondas ficam.
- Fase 3 (filtros do catálogo em painel, card de jig): PR #355, no ar. Decisões: nome do jig **sem serifa**; **5 colunas** no desktop.
- Fase 4 (ficha: tabela de medidas que vira resumo "40 g · 92 mm", pesos 44 px, vídeos em trilho no celular): PR #356, no ar. Decisões: corte de 10 cores **só no celular**; sem comprimento, **não mostrar aviso**.
- Fase 5 (home: A–Z, setas e chips de país 44 px; tiles de marca): PR #357. Decisão: **hero escuro de ondas mantido**.
- Fase 6 (fabricante: logo 112 px, números em serifa sem caixa, botões ghost-dark 44 px; no celular fica o topo compacto que já existia; chips e vídeos das páginas internas nos tokens): PR #358, no ar. Cards de família **não mudaram** (só com aprovação).
- Fase 7 (comparador de 2 jigs `/comparar/?a=&b=` e `/en/comparar/`, noindex e fora do sitemap, dados em `/comparar/jigs.json`): PR #359, aguarda "merge" do dono. Decisão: o comparador entra **só pelo botão "Comparar" da ficha** (nada na home nem no menu).
- **Falta:** só os cards de família no estilo do protótipo, se o dono aprovar.
- Cuidado: o `global.css` tem regras antigas mais específicas (ex.: `.explore .letters button`, `.ex-rot .arrows button`); conferir com grep antes de sobrescrever, para não precisar de mais de uma build.

## 4. Projeto "vertical" (12 marcas)

Números de 23/11/2026. "Sem descrição" conta fichas a que falta o texto em português ou em inglês.

| Ordem | Marca | Jigs hoje | Sem descrição PT/EN | Sem vídeo | Acesso | O que falta |
|---|---|---|---|---|---|---|
| 1 | Seafloor Control | 21 | 2 | 11 | liberado | conferir TG, Nova FFFF e MUU110; comprimento (0/21); preços nas imagens |
| 2 | &beat | 18 | 1 | 12 | liberado | varredura; 1 descrição EN; comprimento (7/18) |
| 3 | Shout! | 20 | 2 | 20 | liberado | varredura; classificar por modelo (há jigs de tachiuo) |
| 4 | Uroco | 34 | **34** | 34 | liberado | varredura; **34 descrições PT/EN** |
| 5 | Xesta | 29 | 4 | 15 | liberado | varredura; comprimento (0/29); descrições faltantes |
| 6 | Sea Falcon / Bluing Hearts | 29 | 1 | 28 | liberado | varredura; comprimento (1/29); vídeos |
| 7 | Tailwalk | 5 | 4 | 5 | liberado | varredura; 4 descrições PT/EN |
| 8 | Deep Liner | 15 | 0 | 15 | liberado | varredura; comprimento (0/15) |
| 9 | Nature Boys | 14 | **14** | 14 | liberado | varredura; **14 descrições PT/EN** |
| 10 | CB ONE | 15 | 0 | 15 | liberado | varredura em `cb-one.co.jp` (o cadastro guarda `www.cbone.co.jp`, que não existe mais: corrigir); classificar por modelo (há jigs de arremesso, como F1 e D3) |
| 11 | MC Works | 16 | 0 | 16 | liberado | varredura; comprimento (0/16); vídeos |
| 12 | Bozles | 14 | **14** | 14 | liberado | varredura; **14 descrições PT/EN** |

### Base técnica (feita; aguarda aprovação do dono)
- **Campo por jig:** `"modalidade": "vertical"` e `"modalidadeFonte": { "url": "https://…", "trecho": "frase do fabricante", "idioma": "ja" }`. A fonte é obrigatória: `node ferramentas/validar-vertical.js` reprova marcação sem `url` https e sem `trecho`.
- **Página** `/jigs/pesca-vertical/` (PT) e `/en/jigs/pesca-vertical/` (EN), com filtros por marca, país, peso e busca, texto "como esta lista é feita", dados estruturados (CollectionPage e ItemList).
- **Enquanto nenhum jig estiver marcado:** a página existe mas sai com `noindex`, fora do sitemap e fora do menu; o item "Pesca vertical" no menu Catálogo e a entrada no sitemap aparecem sozinhos com o primeiro jig marcado.
- **Ficha do jig marcado:** etiqueta "Pesca vertical", link da fonte e a frase do fabricante.
- **Como marcar (passo 5 de cada marca):** acrescentar os dois campos acima só nos modelos que o fabricante classifica como vertical e rodar o validador.
- **Correção junto:** fotos muito altas ou largas deixavam de respeitar o quadrado do card (por exemplo, na página atual da Deep Liner); agora ficam contidas.

### Passo a passo por marca (um PR por marca)
1. Ler o índice oficial de produtos e classificar: jig, vara, anzol, acessório.
2. Comparar com o catálogo (endereço e nome) e gerar o **relatório de lacunas**: novo, descontinuado, peso ou cor diferente.
3. O dono revisa o relatório. Só então importar, com o leitor da marca em `ferramentas/leitores/`.
4. Descrição PT/EN (do japonês), fotos, códigos JAN.
5. Marcar `vertical` **só** nos modelos que o fabricante classifica assim, guardando a frase e o endereço da fonte.
6. Texto editorial (SEO-02) da marca, sem cards de família, a menos que o dono autorize.
7. Vídeos dos modelos da marca.

## 5. SEO das marcas

### O que já está feito
O tratamento completo (texto editorial, o **SEO-02**) existe em **11 marcas**: Shimano, Daiwa, Major Craft, DUO, Palms, Little Jack, Jackall, Jackson, Megabass e BlueBlue (com cartões de família) e Zeake (esta sem texto por família). Cada uma tem, em PT e EN:
- **Título e descrição próprios para o Google:** título curto (até 60 caracteres) com o diferencial; descrição (até 155) com números reais do catálogo.
- **História da marca**, com fundação e marcos com ano.
- **Como a linha se organiza**, em texto corrido.
- **Texto de cada família** (só quando a marca tem famílias e o dono aprovou).
- **Linha do tempo** com fatos verificados.
- **Perguntas frequentes** reais, com marcação FAQPage.
- **Fontes** de cada fato, conferidas em fonte oficial.

Efeito medido na página gerada (23/11/2026): Shimano tem cerca de 2.300 palavras visíveis e título "Jigs Shimano | Do light game ao offshore"; Jackall, sem o tratamento, tem cerca de 660 palavras e título "Jigs JACKALL: modelos, pesos e cores", com perguntas frequentes automáticas ("quantos jigs?").

Cuidados: o Google quase não mostra o destaque de perguntas frequentes para sites como o nosso, então o valor delas é o texto e as buscas específicas. O editorial só entra com fonte; fato sem fonte fica de fora ("lacunas").

**Em todas as marcas (já feito):** descrição PT/EN em cada ficha, traduzida do texto oficial; título que só promete medidas quando há comprimento; texto alternativo único nas imagens; hreflang; sitemap de páginas e de imagens; resumo das 111 marcas e textos dos países (SEO-01). Auditoria técnica: `node ferramentas/auditar-seo.js`.

### O que falta nas outras marcas
Prompt e modelo do SEO-02: `docs/prompts-gpt/SEO-02.md` e `ferramentas/gerar-gpt-seo02.js`.

| Marca | Jigs | Desc. PT | Desc. EN | Com vídeo | Comprimento | Antes do editorial |
|---|---|---|---|---|---|---|
| Jackall | 48 | 46 | 46 | 22 | 18 | 2 do Bambluz sem texto (PT e EN) |
| Jackson | 19 | 19 | 19 | 17 | 19 | nada |
| Megabass | 18 | 18 | 18 | 10 | 4 | nada |
| Hayabusa | 18 | 5 | 0 | 12 | 0 | traduzir 13 PT e 18 EN |
| Maria | 15 | 1 | 0 | 0 | 12 | traduzir 14 PT e 15 EN |
| BlueBlue | 12 | 0 | 0 | 11 | 3 | traduzir 12 PT e 12 EN |
| Breaden | 2 | 1 | 0 | 0 | 2 | editorial mínimo |

As 12 marcas do projeto vertical recebem o editorial no passo 6 de cada marca, depois da varredura.

## 6. Search Console

**Inspeção de URL → Solicitar indexação**, uma URL por vez, na ordem abaixo (há limite diário). Não pedir `/favoritos/`: é `noindex` de propósito.

Páginas principais:
```text
https://jigpedia.com/videos/
https://jigpedia.com/aprenda/
https://jigpedia.com/projeto/
https://jigpedia.com/contato/
https://jigpedia.com/en/videos/
https://jigpedia.com/en/projeto/
https://jigpedia.com/en/contato/
```

Aulas em vídeo, por assunto e por estilo:
```text
https://jigpedia.com/aprenda/assunto/fundamentos/
https://jigpedia.com/aprenda/assunto/equipamento/
https://jigpedia.com/aprenda/assunto/escolher-o-jig/
https://jigpedia.com/aprenda/assunto/montagem/
https://jigpedia.com/aprenda/assunto/tecnica/
https://jigpedia.com/aprenda/assunto/arremesso/
https://jigpedia.com/aprenda/assunto/estrategia/
https://jigpedia.com/aprenda/estilo/shore-jigging/
https://jigpedia.com/aprenda/estilo/praia/
https://jigpedia.com/aprenda/estilo/shore-slow/
https://jigpedia.com/aprenda/estilo/blade-jigging/
https://jigpedia.com/aprenda/estilo/microjig/
```

Vídeos por marca (as de mais vídeos):
```text
https://jigpedia.com/videos/palms/
https://jigpedia.com/videos/shimano/
https://jigpedia.com/videos/jackson/
https://jigpedia.com/videos/duo/
https://jigpedia.com/videos/daiwa/
https://jigpedia.com/videos/major-craft/
https://jigpedia.com/videos/jackall/
https://jigpedia.com/videos/xesta/
```

As demais páginas (33 marcas em `/videos/<marca>/`, as numeradas `/videos/pagina/2/` em diante e as versões `/en/…`) o Google descobre pelo sitemap: em **Sitemaps**, confirmar que `https://jigpedia.com/sitemap.xml` foi lido de novo. Quando surgir a página `/jigs/pesca-vertical/`, pedir a indexação dela e das páginas de cada marca que mudar.

### Leitura do Search Console, Brasil (3 meses, tela de 23/11/2026)

Números: 1 clique, 79 impressões, CTR 1,3%, posição média 17,6 (2ª página). As impressões começaram a subir em 17/11 (de quase 0 a 24 por dia em 21/11), coerente com site recém-indexado; volume ainda baixo demais para decidir ajustes finos.

Páginas que apareceram (impressões): `/jigs/jigging-pro/tungsten-jig/` (4, consulta "jig tungsteno"), `/fabricantes/taira/` (3), `/fabricantes/dtd/` (3), `/jigs/little-jack/exalis-01/`, `/jigs/daiwa/samurai-jig-r-ss/`, `/fabricantes/magbite/`, `/fabricantes/xesta/`, `/en/fabricantes/adusta/`, `/jigs/viviendo-la-pesca/blade-jig/`, `/en/fabricantes/mangrove-studio/` (1 cada); 14 páginas no total.

Conclusões: (1) o Brasil chega principalmente por **páginas de marca** (taira, dtd, magbite, xesta) e por fichas de marca+modelo; "taira marca", "marca taira" e "d t d" são buscas pela marca em si. (2) Por isso o **título e a descrição das páginas de marca em PT** (número de modelos, tipo de jig, onde comprar/como escolher) são o ajuste de maior retorno para o público brasileiro; já estava na lista de títulos em PT. (3) "jig tungsteno" leva a uma ficha da Jigging Pro: avaliar uma página/filtro por material (tungstênio) como oportunidade. (4) Repetir a leitura em ~14/12 antes de mexer em títulos.

## 7. Domínios (situação em 23/11/2026)

Todos os domínios do projeto estão liberados e testados: `www.deepliner.com`, `www.e-natureboys.com`, `cb-one.co.jp`, `www.mcworks.jp`, `www.bozles.com`, `yamaria.co.jp`, `breaden.net`, `www.bluebluefishing.com`, `seafloor-control.com`, `beat-jig.com`, `shout-net.com`, `urocolure.com`, `xesta.jp`, `seafalcon.jp`, `www.tailwalk.jp`, `www.jackall.co.jp`, `jackson.jp`, `www.megabass.co.jp`, `www.hayabusa.co.jp`, `www.nsiscas.com.br` e `www.youtube.com`.

Observações: `cbone.co.jp` e `www.cbone.co.jp` não existem (erro 502); o endereço certo da CB ONE é `cb-one.co.jp`. Se algum site carregar fotos ou arquivos de outro domínio, a sessão avisa qual liberar.

## 8. Como acompanhar o andamento

- **Painel:** peça "status do projeto" em qualquer sessão. A sessão roda `node ferramentas/progresso-projeto.js` e mostra, por marca, jigs, descrições PT/EN, vídeos, comprimentos, jigs marcados como vertical e editorial. Lê só os dados reais do repositório, sem build.
- **Registro:** a seção abaixo ganha uma linha a cada PR mesclado, com a data. É a memória do projeto entre sessões.
- **Guia:** este arquivo é a fila oficial. Itens concluídos ganham a data no registro; a ordem não muda sem decisão do dono.

### Registro de andamento

- 30/11/2026: Garimpo Japão virou a página pública "Jigs à venda no Japão" (`/jigs-a-venda/` e `/en/jigs-a-venda/`, view `src/views/JigsAVenda.astro`), com item no menu Catálogo e faixa na home. A busca com foto (`/api/garimpo`, Worker) só dispara no botão "Buscar" e guarda o resultado 10 minutos no cache. O antigo `/app/garimpo/` redireciona para a página nova. O arquivo `docs/GARIMPO-JAPAO.md` citado não existe no repositório.
- 28/11/2026: BlueBlue revista (51 séries do site): 5 modelos novos (Tracy; Jolty, Jolty mini, Jolty 45・55 e Jol Moore, jigs com corpo de shad liberados pelo dono), 76 fotos no R2; nenhuma cor nova nas 12 fichas antigas. SEO-02 com cartões de família pelas séries oficiais (Searide 3, Fallten 3, Jolty 3, Metal Shalldus 2; 6 em Outros). O site não publica fundação nem história: só 2 marcos. Leptis (130/150 g) e Ninjari aguardam o dono (`docs/Pendencias-importacao.md`). O gerador de silhuetas passou a ler fotos do R2.
- 28/11/2026: SEO-02 da Megabass escrito nesta sessão, com cartões de família: Makippa 6 (com Sokoppa e Makinotane, que o site põe na série), Metal-X 3, Maki Jig 2, Slash Beat 2, X-Blazar 2, Okashira 2 e o X-Crew em Outros (`ferramentas/novos/megabass-familias.py`, que grava também a sede, Hamamatsu). História pelo perfil, conceito e prêmios de design oficiais; 4 marcos; 5 perguntas; ~1.570 palavras. Lacuna: ano de fundação (não aparece nas páginas oficiais lidas).
- 28/11/2026: SEO-02 da Jackson escrito nesta sessão, com cartões de família: Metal Effect 7, Tobisugi Daniel 7, Gallop 2, Plunge 2 e o Tachijig em Outros (`ferramentas/novos/jackson-familias.py`, que grava também fundação 1975 e sede Shizuoka). História e 8 marcos de jackson.jp/company; 5 perguntas; ~1.500 palavras na página. A silhueta do Gallop fica irregular porque as fotos oficiais mostram o assist hook pendurado.
- 28/11/2026: SEO-02 da Jackall escrito nesta sessão (sem o GPT), com cartões de família no padrão da Major Craft: 8 linhas pelos nomes oficiais (BamBluz 11, Big Backer 15, Anchovy Metal 4, Flag Trap 4, Raspateen, Sabull, CiAN e Cut Backer 2 cada; 6 em Outros), gravadas no campo `series` por `ferramentas/novos/jackall-familias.py`. O site da Jackall agrupa por peixe-alvo, mas usa "BIG BACKERシリーズ" e a categoria "ロックショア (CiAN)". História e 8 marcos da página HISTORY oficial; 5 perguntas; ~2.070 palavras na página. Visto no site: ANCHOVY MISSILE TURBO NORTH SP (novo, ainda fora do catálogo).
- 28/11/2026: SEO-02 da Zeake escrito nesta sessão (sem o GPT), com 16 fontes oficiais de zeake.jp: título e descrição PT/EN, história, como a linha se organiza, linha do tempo (4 marcos) e 5 perguntas frequentes; sem texto por família. A página da marca passou a ~1.170 palavras. Lacunas: ano de lançamento de cada modelo e país de fabricação (o site não informa). Arquivo: `ferramentas/brutos/zeake/editorial.json`.
- 28/11/2026: Zeake revista de novo (varredura de zeake.jp/product/: 51 páginas). Sem jig novo nem cor nova desde 20/11; preços já seguem o reajuste de 01/09/2026. Entrou o S-GRAVITYYHEAD (cabeça de plug com corpo de soft, 14/21/28 g, 9 cores; liberado pelo dono como "jig com corpo soft"; fotos no R2). Fotos das 123 cores refeitas dos originais de 1700 px (fundo branco, anzóis e lâminas inteiros, recorte justo), cor do cartão diferente por modelo, descrições PT/EN de todos os 14 modelos. SEO-02 da Zeake ainda não feito: kit gerado em `/gpt/seo-02/zeake.txt`. Fora: RS-SUPER-LONG e RS-LONG 300–400 g (acima de 60 g), KAMUIドリフト (isca de salmão), IKキャスト (jig de lula com kanna), SQUID HUG (ika-metal anunciado, ainda sem página), F-CHANGE HEAD (só jig head), S-GRAVITYWORM (só o soft), minnows, pencils, sabiki, varas e acessórios.
- 23/11/2026: Marushin importada (23 jigs, PR 276; faltam cores e descrições). Plano de SEO até a renovação e prompts URO-01, NB-01 e MARU-01 registrados na seção 3.
- 24/11/2026: plano de retomada de quarta (25/11) organizado por prioridade no topo da seção 3; 18 jigs verticais marcados; auditoria do Gemini conferida.
- 23/11/2026: agenda do dono reorganizada por data (24/11, 25/11, 14/12) na seção 3, item 0.
- 23/11/2026: Search Console Brasil lido (1 clique, 79 impressões, posição 17,6; entrada principal por páginas de marca). Registrado na seção 6.
- 23/11/2026: retorno do ChatGPT para a Maria avaliado: só 2 fichas com texto, nenhuma com japonês literal. Plano revisado (3 fichas por leitura direta, 12 sem texto oficial). O item 1 (inglês urgente) fica concluído, exceto essas 3 fichas da Maria.
- 23/11/2026: retorno do ChatGPT para a BlueBlue guardado (12 fichas; japonês do retorno descartado por ser resumo), prompt da Maria guardado e avaliação dos títulos em português registrada. Pendências na seção 3.
- 23/11/2026: resultado do ChatGPT sobre Catup, Neap Tackle e JLC guardado como pendência (seção 3). Decidido: incluir todos os pesos oficiais de Neap e JLC. Descoberta: o CATUP já é modelo da MC Works no catálogo.
- 23/11/2026: Bozles, 14 descrições em PT e EN traduzidas do japonês oficial do catálogo, com nota de fonte. Nenhum jig marcado como vertical (a marcação continua no passo 5 da marca).
- 23/11/2026: Hayabusa, 18 descrições em PT e EN (e os destaques de cada ficha) traduzidas do japonês oficial do catálogo, com nota de fonte; a do Muso Snapper (sem japonês) vem do resumo em português.
- 23/11/2026: JLC Lures, 4 descrições em inglês traduzidas do resumo em português, com nota de fonte. Fecha o bloco Little Jack, Hart, Fujin, Vega e JLC. Faltam em inglês: Maria, BlueBlue, Hayabusa e Bozles.
- 23/11/2026: Vega Fishing, 4 descrições em inglês traduzidas do resumo em português, com nota de fonte.
- 23/11/2026: Fujin, 6 descrições em inglês traduzidas do resumo em português, com nota de fonte.
- 23/11/2026: Hart, 11 descrições em inglês traduzidas do resumo em português (a Hart não tem texto em japonês no catálogo), com nota de fonte.
- 23/11/2026: Little Jack, 13 descrições em inglês traduzidas do japonês oficial, com nota de fonte (Exalis-01 incluído). Jackall concluída antes (PR 264, 27 fichas).
- 23/11/2026: Search Console lido pela primeira vez (ponto de partida). Prioridade passa a ser o público estrangeiro: descrições em inglês das marcas que já aparecem no Google (cerca de 126 fichas, via kit GPT) e títulos em português; projeto vertical logo depois. Guia ganhou o modo economia de créditos.
- 23/11/2026: Jackall, 27 descrições em inglês traduzidas do japonês oficial (ou do resumo PT quando a página não tem texto). Faltam as 2 do Bambluz (Jig Long Blade e TG SLJ), sem texto de origem. Os resumos PT de várias fichas Bigbacker continuam curtos (não são tradução completa).
- 23/11/2026: botão Compartilhar da ficha do jig passa a entregar, no celular, um cartão em imagem (formato de Stories, com o nome Jigpedia, o jig, amostras de cor e `jigpedia.com`); nos aparelhos sem suporte, continua o link. Testado no Instagram (oferece Stories). Ícone pequeno (favicon) trocado pelo desenho do jig.
- 23/11/2026: descrições PT/EN de Deep Liner, CB ONE, Megabass e Seafloor Control concluídas (PRs 251 a 254); anotações internas de "decisão do dono" removidas do site (PRs 255 e 256). Guia criado (PR 257). Painel de andamento criado e guia reorganizado com a parte de SEO e o Search Console. Domínios todos liberados. Base técnica da categoria vertical pronta para aprovação. **Próximo passo:** Seafloor Control (conferir TG, Nova FFFF e MUU110, comprimentos e marcar os modelos que o fabricante classifica como vertical).
- 01/12/2026: Kazura (AU) importada (`ferramentas/novos/kazura.js`, loja Shopify oficial, coleção micro-jigs): Leaf 5 g e Gar 15 g, 5 cores cada, fotos no R2, logo oficial; descrição EN original e PT fiel. Os 3 kits da coleção (Leaf 5 cores, Gar 5 cores, Jigzura 10 peças) repetem os mesmos jigs e não viraram fichas. Sem comprimentos (a loja não informa) e sem preços. A marca chama a linha de "Cast Series"; o campo `series` ficou vazio (filtro de série com uma só opção).
