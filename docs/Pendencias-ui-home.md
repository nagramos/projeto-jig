# Pendências de UI da home (revisão de 27/12/2026)

Revisão feita com a skill jigpedia-ui a 390 e 1280 px. Itens 1 e 2 já estão no ar (PR 401: vitrine sem coração e só com fotos adequadas; PR 400: box do Light Game compacto). Restam os itens abaixo; cada um vira uma prévia e um PR, só depois do aprovado do dono.

## Alto impacto
3. **Cards vazios em "Do Jigpedia para a água" (desktop).** "Aprenda" e "Vídeos" esticam até a altura do card do jogo e ficam com 2 linhas de texto sobre ~150 px de branco. Falta um visual ou um link, ou altura automática. No celular está bom.

## Médio
4. **Alvos de toque pequenos** (mínimo ~36 px): botões EN e 日本語 do cabeçalho (22 px), "Todas as cores (22) →" (22 px), "Jigs à venda" no rodapé (23 px) e o logo no celular (30 px).
5. **Ordem das seções (decisão do dono).** O box do Light Game fica entre "Explore os jigs" e "Jigs em destaque", dois blocos de catálogo. Combinaria mais depois da vitrine, perto de "Do Jigpedia para a água".
6. **Light Game aparece 4 vezes na home (decisão do dono):** chip no hero, box, rodapé e menu. O chip do hero ficou redundante com o box.

## Baixo
7. Placeholder da busca no celular aparece cortado ("Digite marca ou modelc") por causa do botão Buscar.
8. Rodapé no celular: a linha "Projetos" quebra em duas linhas e "Jigs à venda" fica solto à direita, desalinhado.
9. Cabeçalho no desktop com "À venda" ligado: placeholder da busca cortado ("Digite marca o"); é o compromisso para caber o menu.
10. Contêineres diferentes: "Explore os jigs" fica dentro de um cartão; "Jigs em destaque" e "Do Jigpedia para a água" ficam soltos sobre o fundo, com linha divisória.

## Observações do filtro da vitrine
O filtro de fotos é automático (`ferramentas/gerar-vitrine-aptas.py`) e ainda deixa passar algumas fotos com legenda pequena ou dois jigs na mesma imagem. Se o dono quiser curadoria total: gerar uma folha de candidatos para ele escolher.
