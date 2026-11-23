# Guia de trabalho do Jigpedia (ordem de execução)

Atualizado em 23/11/2026. Serve para qualquer sessão retomar o trabalho **na ordem**, gastando pouco: uma marca por vez, um PR por marca, sem rediscutir o que já foi decidido.

## Regras permanentes
- Responder em português. O dono aprova cada merge dizendo "merge"; "merge e siga" autoriza continuar; só "siga" é continuar sem merge.
- Discutir e mostrar prévia antes de mudar layout. **Cards por família não são padrão**: consultar o dono antes de usar em qualquer marca.
- Validar todos os `data/**/*.json` e rodar `ferramentas/auditar-seo.js` antes de cada PR. Um JSON quebrado já derrubou o `main`.
- Nunca mostrar e-mail no site. Instagram (@MacroJig) pode.
- Não inventar: tradução fiel ao japonês, afirmações atribuídas ao fabricante; sem fonte, não entra.
- Sem anotação de "decisão do dono" nas descrições do site.
- Sem coração (favoritos) nos cards da home.

## Decisões já tomadas (não reabrir)
- **Nova categoria do leitor: "vertical"** (pesca vertical / slow jig).
- **Escopo do projeto:** só fabricantes especializados em pesca vertical, selecionados pelo dono (12 marcas, lista abaixo). Não mapear jigs verticais de Shimano e Daiwa.
- **Fora do projeto:** Evergreen e Smith (generalistas).
- **Critério de "vertical":** é o do **fabricante**. Se o fabricante não classifica o modelo, não classificamos nem inventamos. Marca-se por modelo, não por marca.
- Varrer de novo o site oficial de cada marca do projeto para conferir se **todos** os modelos (inclusive descontinuados) estão no catálogo.
- **Vídeos nas fichas verticais:** entram os vídeos **do produto** em qualquer situação de uso, inclusive de barco com slow pitch. A restrição de tirar vídeos de barco vale **só** para a página Aulas em vídeo (`/aprenda/`), não para as fichas.

## Marcas do projeto "vertical" (12)

Números de 23/11/2026. "Sem descrição" conta fichas a que falta o texto em português ou em inglês.

| Ordem | Marca | Jigs hoje | Sem descrição PT/EN | Sem vídeo | Acesso ao site | O que falta |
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

Fora do projeto: Evergreen e Smith (generalistas), Shimano e Daiwa (só se mapeiam como hoje).

### Passo a passo por marca (um PR por marca)
1. Ler o índice oficial de produtos e classificar: jig, vara, anzol, acessório.
2. Comparar com o catálogo (endereço e nome) e gerar o **relatório de lacunas**: novo, descontinuado, peso ou cor diferente.
3. O dono revisa o relatório. Só então importar, com o leitor da marca em `ferramentas/leitores/`.
4. Descrição PT/EN (do japonês), fotos, códigos JAN.
5. Marcar `vertical` **só** nos modelos que o fabricante classifica assim, guardando a frase e o endereço da fonte.
6. Texto editorial (SEO-02) da marca, sem cards de família, a menos que o dono autorize.
7. Vídeos dos modelos da marca.

### Base técnica do projeto (uma vez, antes da 1ª marca)
- Campo por jig para a modalidade vertical, com a fonte.
- Página `/jigs/pesca-vertical/` (PT e EN) com filtros por marca e peso, texto editorial e links para Aulas em vídeo.
- Prévia para o dono aprovar antes de publicar.

## Fila geral, em ordem

**0. Ações do dono (sem custo de crédito)**
- Search Console: solicitar indexação das páginas novas (lista na conversa de 23/11), reenviar `sitemap.xml`, mandar print de Desempenho.
- Liberar os domínios abaixo no ambiente.
- Mandar transcrição ou capítulos dos 8 vídeos longos das Aulas (tempos de início).
- Confirmar as candidatas extras, se quiser.

**1. Projeto vertical**: base técnica, depois as marcas na ordem da tabela. As acessíveis (1 a 7) não esperam os domínios.

**2. Editorial (SEO-02) das marcas grandes fora do projeto vertical**, sem cards de família
1. Jackall (48 jigs; descrição EN em 19) e Jackson (19 jigs): só meta, história, linha do tempo e perguntas.
2. Megabass (18). A Xesta já está no projeto vertical: o editorial dela sai no passo 6 da marca.
3. Hayabusa (18 jigs, só 5 com descrição PT): traduzir antes do editorial.
4. Maria, BlueBlue e Breaden: dependem dos domínios; Maria tem 1/15 e BlueBlue 0/12 de descrição PT.

**3. Vídeos por marca**
1. Daiwa: 51 de 70 fichas sem vídeo; incluir Jigpara Vertical TG, ENDer TG e Ika-Jig.
2. Jackall (26 sem vídeo) e Major Craft (20 sem vídeo).
3. Marcas do projeto vertical, à medida que forem concluídas. Vídeos do produto em qualquer situação de uso entram (decisão do dono, ver acima).

**4. Qualidade dos dados**
- Comprimentos (só 44% das fichas têm).
- Conferir: Daiwa Saltiga Blade Jig SS e Partir Jig Long (o comprimento parece estar em cm); preço do Casting Nitro 20 g.
- Resumos das notícias.

**5. Depois dos dados do Search Console**: páginas individuais de vídeo (piloto com VideoObject), só com medição real.

## Domínios (situação em 23/11/2026)

Liberados e testados: `www.deepliner.com`, `www.e-natureboys.com`, `cb-one.co.jp`, `www.mcworks.jp`, `www.bozles.com`, `yamaria.co.jp`, `breaden.net`, `seafloor-control.com`, `beat-jig.com`, `shout-net.com`, `urocolure.com`, `xesta.jp`, `seafalcon.jp`, `www.tailwalk.jp`, `www.jackall.co.jp`, `jackson.jp`, `www.megabass.co.jp`, `www.hayabusa.co.jp` e `www.youtube.com`.

**Falta liberar** (o endereço sem `www` redireciona para ele e fica bloqueado):
```text
www.bluebluefishing.com
```

Observações: `cbone.co.jp` e `www.cbone.co.jp` não existem (erro 502); o endereço certo da CB ONE é `cb-one.co.jp`. Se algum site carregar fotos ou arquivos de outro domínio, a sessão avisa qual liberar.

## Como acompanhar o andamento

- **Painel:** peça "status do projeto" em qualquer sessão. A sessão roda `node ferramentas/progresso-projeto.js` e mostra, por marca, jigs, descrições PT/EN, vídeos, comprimentos, jigs marcados como vertical e editorial. Lê só os dados reais do repositório, sem build.
- **Registro:** a seção abaixo ganha uma linha a cada PR mesclado, com a data. É a memória do projeto entre sessões.
- **Guia:** este arquivo é a fila oficial. Itens concluídos ganham a data no registro; a ordem não muda sem decisão do dono.

## Registro de andamento

- 23/11/2026: base de dados e textos das marcas verticais já existentes no catálogo (Deep Liner, CB ONE, Seafloor Control, &beat, Shout! e outras); descrições PT/EN de Deep Liner, CB ONE, Megabass e Seafloor Control concluídas (PRs 251 a 254). Guia criado (PR 257). Domínios liberados. **Próximo passo:** base técnica da categoria vertical, com prévia para aprovação.
