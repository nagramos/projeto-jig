# Pacote para o GPT: redesenho completo da home da Jigpedia

Gerado em 19/11/2026. Objetivo: o ChatGPT criar o diagnóstico, o sistema de design e previews de alta fidelidade da home completa (desktop e mobile), em duas direções visuais. A implementação em código é feita depois, fora do ChatGPT.

## Como usar
1. Abra uma conversa nova no ChatGPT (modelo mais avançado, com geração de imagens).
2. Anexe este ZIP. Anexe também, direto na conversa, as capturas principais de `01-referencias-capturas/`: `desktop-pagina-inteira.jpg`, `mobile-pagina-inteira.jpg`, `desktop-menu-submenu.jpg`, `mobile-menu-aberto.jpg` (o GPT enxerga melhor imagens anexadas diretamente do que dentro do ZIP).
3. Cole o conteúdo de `01-PROMPT-PARA-O-GPT.md` (o bloco entre as marcas de código).
4. Peça em etapas, se preferir: primeiro o diagnóstico e o sistema de design (passos 1 a 3), depois os previews (passo 4), uma direção por vez, e por fim a especificação (passo 6).
5. Volte ao Claude com as imagens e a especificação escolhidas para implementar no site.

## Conteúdo
- `01-PROMPT-PARA-O-GPT.md`: o prompt completo.
- `01-referencias-capturas/`: 18 capturas da home (inclui a faixa Aprenda do PR #166).
- `02-codigo-atual/`: código atual da home, cabeçalho, rodapé, menu, componentes, CSS, textos (i18n) e funções de dados.
- `03-conteudo-e-dados/`: marcas, países e notícias reais, para o GPT usar conteúdo verdadeiro nos previews.
- `04-assets/`: logotipo SVG, ondas, fotos de jigs, logos de marcas, mapas, capas e imagens da Coleção Maria.

## Observações
- Fotos e logos de jigs e marcas são de cada fabricante: usar só como referência nos previews, não para publicação do material do GPT.
- Os números (258 marcas, 1.605 jigs, 34 países) são de 18/11/2026.
