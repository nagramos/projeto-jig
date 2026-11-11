# Melhorias do projeto — recomendações para o futuro

> Cópia do documento "Jigpedia — Recomendações de melhorias e novos conteúdos — 11.11.2026" (Google Docs), salva no projeto em 11/11/2026.
> Original: https://docs.google.com/document/d/1bOWQE4tNGem0rmzMCBf-A_dw4Evq7jKBKKJMHVQjFyI/edit
> Material de planejamento: nada daqui foi implementado ainda.

---

# JIGPEDIA — Recomendações de melhorias e novos conteúdos

## Diagnóstico editorial, funcionalidades e plano de evolução | 11 de novembro de 2026

Site: https://projeto-jig.nikollas-ramos.workers.dev/

# Resumo executivo

O Jigpedia tem potencial para evoluir de um catálogo internacional de metal jigs para uma enciclopédia e ferramenta de consulta especializada. Seu principal diferencial é a combinação de fabricantes, modelos, gramaturas, cores, vídeos, documentação histórica e técnicas de pesca.

A prioridade não deve ser somente aumentar o número de cadastros: é necessário conectar os dados existentes e ajudar o visitante a descobrir, comparar, compreender e escolher iscas. O posicionamento sugerido é: "O universo dos metal jigs em um só lugar."

Na consulta anterior, a interface apresentava 187 fabricantes, 1.276 modelos e 350 vídeos em ação. Essas quantidades são apenas um retrato pontual e devem ser conferidas novamente quando este plano for executado.

# 1. Melhorias funcionais no catálogo

## 1.1. Comparador de jigs

Permitir a seleção de dois ou três modelos para comparação lado a lado: fabricante, país, comprimento, gramatura, perfil, centro de gravidade, ação e fonte técnica. Quando um atributo não estiver documentado, exibir "não verificado" em vez de estimá-lo.

## 1.2. Filtros técnicos

Manter fabricante, país e faixa de peso como filtros centrais. Acrescentar progressivamente comprimento, perfil do corpo (slim, short, wide), distribuição de peso, tipo de queda, técnica e situação comercial (atual/descontinuado). Cada classificação deve ser rastreável até fonte oficial, catálogo ou documentação confiável.

## 1.3. Busca por padrões de cor

Criar filtros por famílias de cores e acabamentos: iwashi/sardinha, akakin, blue pink, pink, glow, zebra glow, UV, kemura, entre outros. Um modelo ou cor pode receber várias etiquetas técnicas, evitando classificações mutuamente exclusivas.

## 1.4. Favoritos e coleções

Adicionar favoritos sem login na primeira versão, com a possibilidade posterior de listas pessoais: "meus micro jigs", "jigs para a praia", "modelos históricos" ou "quero conhecer".

# 2. Ampliação da seção Aprenda

Preservar os vídeos já selecionados, especialmente os da BlueBlue, do Nabu/Gogo Fishing e do Numata, e ampliar a área educacional existente em https://projeto-jig.nikollas-ramos.workers.dev/aprenda/. O foco editorial permanece em light shore jigging, slow jig de arremesso e pesca de praia ou pedras — não em jigging vertical embarcado.

## 2.1. Diagramas e animações didáticas

Desenvolver uma linguagem visual própria, com fundo marinho simplificado, desenho do jig, linha e setas de trajetória. O conteúdo deve distinguir movimento esquemático de medição real do comportamento de um modelo.

- Queda livre e queda sob tensão: explicar oscilação, rotação, pausa e importância da folga na linha.
- Jerk: demonstrar a impulsão da vara, a recuperação de linha e a fase de queda.
- Slide: mostrar o deslocamento lateral provocado por impulso e formato do corpo.
- Slow jig de arremesso: apresentar sequência de trabalho e diferenças para recolhimento linear.
- Aplicação na praia e nas pedras: relacionar técnica, gramatura e condições ambientais.

## 2.2. Conteúdo conectado ao catálogo

Em cada explicação, incluir links para modelos compatíveis quando houver evidência técnica. Nas páginas dos modelos, apontar para explicações, diagramas e vídeos pertinentes. Essa conexão cria um percurso: entender a técnica → explorar modelos → ver o movimento real.

# 3. Novas páginas editoriais

- Guia dos tipos de jig — micro jig, slim, short, long e slow; com desenhos lado a lado.
- Cores japonesas explicadas — iwashi, akakin, blue pink, zebra glow, kemura, UV e outras denominações.
- Anatomia de um metal jig — centro de gravidade, formato, simetria, acabamento, assist hooks e pontos de fixação.
- Escolha da gramatura — influência de vento, corrente, profundidade, distância de arremesso e equipamento.
- Glossário trilíngue — termos em japonês, inglês e português com links cruzados.
- Histórias de fabricantes — surgimento das marcas, linhas icônicas, evolução e documentação antiga.

Um quadro editorial especial, "Por dentro do jig", pode reunir cortes, perfis e esquemas originais do funcionamento das iscas. Sempre indicar quando a interpretação é ilustrativa e quando está fundamentada em material técnico do fabricante.

# 4. Acervo histórico e coleção Maria

A coleção histórica da Maria deve funcionar como referência para futuras páginas de marcas. A documentação de modelos, embalagens antigas, catálogos e variantes descontinuadas é um diferencial difícil de replicar.

- Montar uma linha do tempo por fabricante e por família de modelos.
- Registrar a primeira ocorrência documental conhecida, sem confundi-la com data oficial de lançamento.
- Preservar catálogos, fotografias de embalagens, variações e edições especiais abaixo de cores e pesos, quando houver.
- Identificar situação do modelo: atual, descontinuado ou não verificado.
- Relacionar modelos anteriores, sucessores e variantes sem afirmar parentescos não documentados.

Exemplo de ficha histórica: https://projeto-jig.nikollas-ramos.workers.dev/jigs/maria/mar-amigo-ii/

# 5. Experiência da página inicial

Preservar a identidade visual japonesa, a leitura clara, o fundo branco nas cartelas de produtos e os módulos principais já existentes. Evitar excesso de faixas e chamadas concorrendo entre si.

## 5.1. Proposta de texto para a abertura

Título: O universo dos metal jigs em um só lugar.

Subtítulo: Descubra modelos, cores, gramaturas, fabricantes, técnicas de pesca e a história das iscas que marcaram gerações.

Chamadas: "Explorar catálogo" e "Aprenda a pescar". "Jigs para curiosos" pode permanecer como assinatura secundária.

## 5.2. Hierarquia sugerida

Apresentação → descoberta por peso e país → fabricantes → explore por técnica → fabricante em destaque → jigs em ação / Aprenda → coleção Maria. Ajustar a ordem por testes de uso e métricas reais, não apenas preferência estética.

# 6. Qualidade editorial e técnica dos dados

- Verificar a consistência entre versões de peso, fotos e cores em cada ficha; nunca associar uma cor a uma gramatura sem fonte.
- Separar metal jigs integrais de híbridos com lâmina na cauda e outras categorias limítrofes.
- Ocultar módulos ainda vazios, como "em breve" e "não cadastrado", quando não agregam informação.
- Mostrar origem da informação, link oficial, data de verificação e status de confiança.
- Criar regras de revisão que detectem gramaturas duplicadas, cores conflitantes, links quebrados e imagens ausentes.

Caso a confirmar: a ficha do Megabass MAKIPPA foi citada na análise como tendo conflito entre gramaturas e disponibilidade das cores. O comportamento deve ser rechecado diretamente no site e nas fontes antes de qualquer correção de base.

Referência: https://projeto-jig.nikollas-ramos.workers.dev/jigs/megabass/makippa/

# 7. SEO, indexação e descoberta orgânica

- Garantir URLs estáveis para fabricantes, modelos, famílias e materiais didáticos.
- Escrever títulos, descrições e textos alternativos únicos e factuais para páginas e imagens.
- Manter sitemap XML e revisar indexação no Google Search Console.
- Avaliar dados estruturados adequados às fichas de produtos, respeitando as regras dos mecanismos de busca.
- Criar dados de vídeo quando aplicáveis, com título, origem e trechos ou timestamps válidos.
- Melhorar links internos entre guia, marca, modelo, técnica, imagem e vídeo.

Esses pontos são recomendações de auditoria e não representam falhas de infraestrutura confirmadas.

# 8. Roteiro de implementação

## Fase 1 — Confiabilidade e organização

1. Corrigir inconsistências entre modelos, pesos, cores e fotos.
2. Revisar categorias de iscas.
3. Remover campos vazios e verificar links.
4. Documentar fontes e status dos dados.

## Fase 2 — Catálogo inteligente

5. Implementar comparador.
6. Criar filtros técnicos com base em metadados confiáveis.
7. Criar busca por padrões de cor.
8. Acrescentar favoritos.

## Fase 3 — Conteúdo original

9. Criar primeiros diagramas e animações para Aprenda.
10. Lançar guias de tipos de jig, cores japonesas e gramaturas.
11. Cruzar os conteúdos com as fichas do catálogo.

## Fase 4 — Patrimônio histórico e audiência

12. Expandir cronologias e páginas históricas.
13. Melhorar arquitetura de conteúdo, SEO e vídeos.
14. Medir pesquisas, filtros e modelos mais consultados para evoluir a navegação.

# 9. Direção estratégica

O objetivo é que o visitante consiga partir de uma necessidade concreta — por exemplo, "quero um slow jig de 20 g para pescar nas pedras" — e encontrar modelos documentados, diferenças técnicas, cores, vídeos e orientações sem depender de informações comerciais dispersas.

A principal vantagem competitiva do Jigpedia não é somente o tamanho do cadastro. É a combinação entre qualidade documental, cobertura internacional, conteúdo visual educativo e conexão inteligente entre as informações.

# Links do projeto

- Página inicial: https://projeto-jig.nikollas-ramos.workers.dev/
- Aprenda: https://projeto-jig.nikollas-ramos.workers.dev/aprenda/
- Maria — Mar Amigo II: https://projeto-jig.nikollas-ramos.workers.dev/jigs/maria/mar-amigo-ii/
- Megabass — MAKIPPA: https://projeto-jig.nikollas-ramos.workers.dev/jigs/megabass/makippa/
