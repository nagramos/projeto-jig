> **Regra atualizada em 28/11/2026:** site próprio deixou de ser obrigatório. Entram marcas com loja oficial em marketplace, só com Instagram ou, na falta disso, vendidas por uma loja. Nos prompts abaixo, os trechos "NÃO entram: Shopee, Instagram..." e "Marcas só em marketplace ou rede social não entram" não valem mais; ajuste ao reutilizar.

# Prompts de pesquisa para o GPT (Jigpedia)

Como usar: abra o arquivo do prompt, copie o bloco, anexe a lista de marcas já cadastradas (peça ao Claude para gerar uma lista atual) e rode no GPT. Depois mande o ZIP de volta para o Claude analisar antes de importar.

## Japão (série JP-01 a JP-17)
Ordem sugerida: primeiro as regiões (JP-01 a JP-06), depois os temas de peixe e técnica (JP-07 a JP-12), depois geografia (JP-13 e JP-14) e tipo de negócio (JP-15 a JP-17).

| Prompt | Foco | Status |
|---|---|---|
| JP-01 | Kyushu e Okinawa | importado (PUDLEE, LUMICA) |
| JP-02 | Kansai | importado (KAIYU, MAD PIRATES) |
| JP-03 | Kanto | enviado ao GPT; aguardando o zip |
| JP-04 | Chubu | importado (RiseBell; demais pendentes ou fora) |
| JP-05 | Tohoku | a enviar |
| JP-06 | Chugoku e Shikoku | a enviar |
| JP-07 | Peixe-sabre e sawara (tachiuo) | a enviar |
| JP-08 | Hirame, seabass e peixes chatos (surf e estuário) | a enviar |
| JP-09 | Rockfish, mebaru e micro jigs ultraleves | a enviar |
| JP-10 | Tairaba, tenya, inchiku e kabura | a enviar |
| JP-11 | Trout, sakura-masu e salmão | a enviar |
| JP-12 | Tungstênio e materiais especiais | a enviar |
| JP-13 | Mar interior e baías fechadas | a enviar |
| JP-14 | Ilhas remotas | a enviar |
| JP-15 | Lojas de pesca com marca própria | a enviar |
| JP-16 | Financiamento coletivo e marcas novas | a enviar |
| JP-17 | Metalurgia: Tsubame-Sanjo, Takaoka e Osaka | a enviar |

Atualize a coluna "Status" ao enviar cada prompt (enviado, voltou, importado).

Todos os prompts JP-01 a JP-17 têm duas regras aprendidas nas rodadas: (1) trazer a URL direta de cada imagem e dizer se abre; (2) tentar decodificar páginas com texto ilegível (EUC-JP ou Shift_JIS) antes de dar a página como inacessível.

Lições das rodadas importadas: o GPT erra ao dizer que não há logo ou foto (achamos no site); fotos de cor de alguns sites mostram exemplares de peso maior; lojas antigas em EUC-JP parecem quebradas mas abrem decodificando.

## Outras regiões (prompts já escritos na conversa, ainda não salvos aqui)
- Ásia sem Japão e China; Coreia do Sul e Taiwan; Europa do Norte e Central; Sudeste e Sul da Ásia; Oriente Médio e África.
- Escritos e salvos aqui: [BR-01](BR-01.md) (Brasil, substituído pelo BR-02) e [AM-01](AM-01.md) (América do Sul e Canadá, a enviar).
- [BR-02](BR-02.md): Brasil e Cone Sul (Argentina, Uruguai e Paraguai). Voltou parcial em 19/11/2026: NS Iscas Artificiais (37 modelos) importada; Maruri fora (origem não comprovada, site bloqueou o acesso); Gênesis, Big Ones, Real Jigs, Cromer, Jig Lumi, Jumelo, Itaipu, HS, Grouper e NG Artificiais ficaram pendentes.
- [BR-03](BR-03.md): Brasil, segunda passada (fechar as pendentes e varrer estado por estado). Status: a enviar.

## Revisão de uma marca
- [ZEAKE-01](ZEAKE-01.md): revisão completa da Zeake (Japão). Voltou em 20/11/2026; as fotos originais e os textos oficiais foram lidos pelo Claude direto das páginas do site, e o pacote do GPT serviu para conferir os 123 códigos e nomes de cor (coincidiram 100%). Importado.
- [REV-01](REV-01.md): prompt UNIVERSAL de revisão profunda de marcas já cadastradas (novos modelos, melhores fotos, comprimentos, preços, cores). Uma marca grande ou um lote de até 3 pequenas por rodada. Status: a enviar (primeira rodada sugerida: Little Jack + Breaden + BlueBlue).
