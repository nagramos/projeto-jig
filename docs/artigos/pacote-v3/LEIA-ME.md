# Jigpedia — pacote editorial INTEGRAL para Claude

**Data:** 17/11/2026 · **Idioma:** PT-BR · **Codificação:** UTF-8 · **Versão:** 3 — tradução, arquivos de referência, mídias e integração Astro.

## O que este ZIP entrega

1. **17 verbetes** em `verbetes/`, cobrindo peso, comprimento, centro de gravidade, formatos, queda, técnicas, assist, micro jig, materiais e light shore jigging.
2. **Guia longo** `guia-especificacoes.md` sobre leitura de gramas, 号, milímetros, equilíbrio do corpo e anzóis.
3. **Sete artigos de apoio** em `artigos/`, incluindo o vídeo obrigatório da Coastal Fishing Tackle TV, micro jigs, testes subaquáticos e comportamento de queda do PALMS Slow Blatt Cast Long.
4. **Dois artigos Hayabusa HEAT traduzidos em português na totalidade do texto editorial presente nos HTMLs anexados:** `hayabusa-traducoes/01-hayabusa-metal-jigs-traducao-integral.md` e `hayabusa-traducoes/02-hayabusa-light-shore-jigging-traducao-integral.md`.
5. **Referências às imagens, seis GIFs e vídeos no ponto certo do texto**, por comentários `<!-- MIDIA: ID ... -->`, com tabela `integracao-claude/espacos-midia.csv`, JSON e manifesto físico de imagens.
6. **Imagens e GIFs de referência**, copiadas *exclusivamente dos ZIPs fornecidos pelo editor*, em `midia-referencia/`, sob aviso explícito de uso restrito e direitos de terceiros não verificados.
7. **Três ZIPs originais recebidos** em `fontes-capturadas/`, para que o Claude possa auditar os HTMLs e conferir correspondência de fotos/GIFs com a fonte. O material original está acompanhado de recursos visuais e bibliográficos de terceiros; **não publicar automaticamente**.
8. **Quatro SVGs esquemáticos autorais** em `esquemas-vetoriais/` para adaptação às figuras do Jigpedia.
9. **Pesquisas e referências**: `mapa-modelos-micro-jigs.md`, `videos-curadoria.md`, `ilustracoes.md`, `referencias-visuais.md`, `links-novos.md`, `fontes.md`, `lacunas.md` e `origem-dos-anexos.md`.
10. **Instruções prontas para o Claude**, inclusive exemplo de componente Astro responsivo `integracao-claude/JigMediaSlot.astro` para reservar espaço sem publicar conteúdo licenciado indevidamente.

## Leia primeiro

**Claude:** inicie por **[`integracao-claude/INSTRUCOES-CLAUDE.md`](integracao-claude/INSTRUCOES-CLAUDE.md)**; em seguida leia `integracao-claude/espacos-midia.json`, os dois documentos em `hayabusa-traducoes/` e só então os verbetes/artigos de apoio. Os marcadores de mídia são parte do conteúdo, não comentários descartáveis.

**Editor humano:** revise `hayabusa-traducoes/NOTAS-DE-TRADUCAO.md`, `lacunas.md`, `fontes.md` e `midia-referencia/USO-RESTRITO.md` antes da publicação.

## Status de direitos e verificação

- **Traduções integrais Hayabusa:** versões de trabalho com base nos HTMLs fornecidos; os HTMLs exibem **texto em inglês traduzido no navegador**, não houve cotejo frase a frase com o japonês. Os textos permanecem em **rascunho não público** até revisão e autorização/licença aplicável para publicação da tradução integral.
- **Fotos, GIFs e imagens de terceiros:** estão fisicamente no ZIP, mas **somente para referência editorial privada**. Uma cópia recebida não é prova de licença. Nenhuma dessas imagens deve ir automaticamente a um diretório público do site.
- **Vídeos:** URLs oficiais e players reservados. **Nenhum arquivo MP4 ou cópia do player** foi incluído. Os cinco vídeos Hayabusa, o vídeo Coastal e o vídeo do ensaio PALMS estão indicados por link; a reprodução integral dos vídeos **não foi validada** nesta pesquisa.
- **Comportamento dos jigs:** separar alegação do fabricante, classificação editorial e teste independente. Ilustrações vetoriais são esquemáticas, não testes medidos. O artigo PALMS é **ensaio do FP-ORG**, não texto oficial PALMS.
- **Fonte Shimano:** as duas páginas antigas expressamente rejeitadas pelo editor não são prioridades nem aparecem como artigos traduzidos; foi preservada a bibliografia técnica independente do pacote anterior.

## Mídia reservada

São **50 ocorrências de espaços de mídia** em artigos e traduções, correspondendo a **45 IDs únicos** (vídeos repetidos na galeria e no corpo). Há **6 GIFs originais da Hayabusa** no arquivo de referência; o exemplo `Jerk & fall` possui **JPEG estático**. O vídeo principal obrigatório é:

- [Coastal Fishing Tackle TV — seis tipos de metal jig](https://www.youtube.com/watch?v=lU2OC_MJzME)

O posicionamento, os tipos, as URLs e os caminhos de arquivo são auditáveis em `integracao-claude/espacos-midia.csv` e `.json`. Os GIFs e vídeos devem manter **espaço estável com proporção definida**, antes mesmo de serem liberados para incorporação.

## Estrutura resumida

```text
jigpedia-artigos/
  LEIA-ME.md
  verbetes/                     17 artigos
  artigos/                      7 artigos
  guia-especificacoes.md
  hayabusa-traducoes/           2 artigos integrais em PT + notas
  midia-referencia/             imagens e 6 GIFs de terceiros (USO RESTRITO)
  fontes-capturadas/            3 ZIPs originais fornecidos
  integracao-claude/
    INSTRUCOES-CLAUDE.md
    espacos-midia.csv
    espacos-midia.json
    manifesto-midia.json
    JigMediaSlot.astro
    exemplo-uso-astro.md
  esquemas-vetoriais/           4 SVGs autorais
  videos-curadoria.md
  mapa-modelos-micro-jigs.md
  referencias-visuais.md
  ilustracoes.md
  links-novos.md
  fontes.md
  lacunas.md
  origem-dos-anexos.md
```

## Compromissos editoriais da pesquisa

- **`1号 = 3,75 g`** é convenção de peso citada pela Daiwa, distinta do uso do mesmo símbolo para diâmetro de linha.
- Não atribuir a um jig queda horizontal, flutter ou slide como **comportamento medido** só porque o fabricante descreve tal ação.
- Não associar uma técnica a um modelo sem ficha oficial ou evidência técnica explícita.
- Não inferir que material comercial *Z Light Metal* seja zinco puro; composição **não verificada**.
- Queda em gangorra (*シーソーフォール*) é termo empregado pela Jackall para um produto específico; não transformá-lo em padrão universal.
- Não inventar normas de comprimento de assist traseiro ou relação universal entre peso, profundidade e corrente.

Para decisões pendentes de verificações e direitos, consultar `lacunas.md` e `hayabusa-traducoes/NOTAS-DE-TRADUCAO.md`.
