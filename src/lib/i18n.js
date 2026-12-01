// Idiomas do site: português (padrão, na raiz) e inglês (em /en/).
// Os textos do site são escritos em português; o inglês é um dicionário "texto em português" -> "texto em inglês".
// Uso nas páginas:  const t = tr(lang);  t('Marcas')   t('{n} marcas', { n: 3 })
// Texto sem tradução no dicionário aparece em português e é avisado no build ("i18n faltando: ...").
export const SITE = 'https://jigpedia.com';
export const LANGS = ['pt', 'en'];
export const HTML_LANG = { pt: 'pt-BR', en: 'en' };
export const OUTRO = { pt: 'en', en: 'pt' };

/** Endereço de uma página no idioma: rota('en', '/jigs/') -> '/en/jigs/' */
export const rota = (lang, caminho) => (lang === 'en' && caminho.startsWith('/') && !caminho.startsWith('//') ? '/en' + caminho : caminho);

const EN = {
  'Jigs à venda': 'Jigs for sale',
  'À venda': 'For sale', 'no Japão': 'in Japan',
  'Acender a luz': 'Turn the light on',
  'Conheça': 'Discover', 'A cor do seu Jig': 'The color of your jig', 'Slow Jig e Speed Jig': 'Slow jig and speed jig', 'A Jigpedia está cadastrando todos os modelos do Japão.': 'Jigpedia is adding every model from Japan.',
  'País': 'Country', 'Peso': 'Weight', '{n} marcas, de A a Z': '{n} brands, A to Z', '{n} países': '{n} countries', 'de 6 g a mais de 120 g': 'from 6 g to over 120 g', '{n} cores explicadas': '{n} colors explained', 'Todas': 'All', 'Outros {n} países': '{n} more countries',
  'Cores dos jigs': 'Jig colors', 'Conheça cada cor': 'Get to know each color', 'Metal jig em ação': 'Metal jigs in action', 'Vídeos para cada modelo': 'Videos for each model', 'Por modelo': 'By model',
  'Dois celulares com o Bora aberto: mapa do ponto de pesca com vento, maré e ondas': 'Two phones showing Bora: a fishing spot map with wind, tide and waves',
  'Tela do Bora no celular: mapa do ponto de pesca com vento, maré e ondas, e a régua de horário embaixo': 'Bora on a phone: a fishing spot map with wind, tide and waves, and the time slider below',
  // home revisada
  'Gire e veja a cor': 'Spin it and see the color', 'Arraste para girar': 'Drag to spin', 'Formato do jig': 'Jig shape', 'Longo': 'Long', 'Curto': 'Short', 'Escolha a cor': 'Choose the color',
  'Cor anterior': 'Previous color', 'Próxima cor': 'Next color', '{n} cores no catálogo, de {m} marcas': '{n} colors in the catalog, from {m} brands', 'Ver as {n} cores {c}': 'See the {n} {c} colors',
  // jiglab no celular
  'Jogue com o celular deitado': 'Play with your phone sideways', 'No celular, o Jiglab abre na tela toda. Gire o aparelho para jogar.': 'On a phone, Jiglab opens full screen. Turn your phone sideways to play.', 'Jogar em tela cheia': 'Play full screen',
  // ficha do jig: inspetor da cor
  'Cor selecionada': 'Selected color', 'Fechar': 'Close', 'Ver no topo': 'See at the top', 'Mostrar a cor {c} na foto': 'Show color {c} in the photo',
  'Apagar a luz': 'Turn off the light', 'Voltar à luz normal': 'Back to normal light', 'Simular luz UV': 'Simulate UV light',
  'O jig que gira é uma ilustração da Jigpedia, não um produto. As fotos são de jigs reais.': 'The spinning jig is a Jigpedia illustration, not a product. The photos show real jigs.',
  'Escolha pela cor': 'Choose by color', 'Todas as cores': 'All colors', 'Jigs para pesca vertical': 'Jigs for vertical jigging', 'Ver os {n} jigs': 'See the {n} jigs',
  '{n} jigs de {m} marcas que o próprio fabricante indica para pesca vertical (slow jig). Cada ficha traz a frase e o link da fonte.': '{n} jigs from {m} brands that the maker itself recommends for vertical jigging (slow jig). Each page shows the quote and the source link.',
  'termo do dia': 'term of the day', 'guia do dia': 'guide of the day', 'Ver as cores': 'See the colors', 'O que significam akakin, iwashi, keimura e mais {n} nomes de cor': 'What akakin, iwashi, keimura and {n} more color names mean',
  'Vídeos': 'Videos', 'Vídeos de metal jig': 'Metal jig videos', 'Jigs em ação': 'Jigs in action', 'Aulas': 'Lessons', 'Ver todas as aulas': 'See all lessons', 'Tipo de vídeo': 'Video type',
  // dicionário de cores (/aprenda/cores/)
  'Cores de jig': 'Jig colors', 'O que significam os nomes de cor dos jigs japoneses, como akakin, iwashi, keimura e glow, com fotos de jigs reais de cada cor.': 'What Japanese jig color names such as akakin, iwashi, keimura and glow mean, with photos of real jigs in each color.',
  'Cada quadro mostra a cor em jigs reais de três marcas. Toque para ver todos os jigs dessa cor.': 'Each tile shows the color on real jigs from three brands. Tap to see every jig in that color.',
  'Os nomes vêm das cores oficiais de cada fabricante. A Jigpedia traduz o termo; indicação de uso só entra quando o fabricante a faz.': "Names come from each maker's official colors. Jigpedia translates the term; advice on when to use it appears only when the maker gives it.",
  '{c} cores em {j} jigs de {m} marcas.': '{c} colors on {j} jigs from {m} brands.', 'Também escrito': 'Also written', '{n} foto': '{n} photo', '{n} fotos': '{n} photos',
  'Combinar com outro termo': 'Combine with another term', 'Nenhuma cor com esses filtros. Tire um filtro para ver mais.': 'No colors match these filters. Remove one to see more.', 'Outros termos': 'Other terms',
  'Jigs {m} por família': '{m} jigs by family', '{f} famílias e {k} modelos. Toque numa família para ver só os modelos dela.': '{f} families and {k} models. Tap a family to see only its models.', 'Todos os jigs': 'All jigs',
  'desde {a}': 'since {a}',
  'Como a linha se organiza': 'How the line is organized', 'Cada família em detalhe': 'Each family in detail', 'Linha do tempo': 'Timeline', 'História': 'History', 'Fontes dos textos': 'Sources for the texts',
  'Outros modelos': 'Other models', 'Mostrar todos os modelos': 'Show all models', 'Sobre esta família': 'About this family', 'Tipo de vídeo': 'Video type', 'Todos os tipos': 'All types', 'Ver ficha do jig': 'See the jig page', 'Abrir no YouTube': 'Open on YouTube', 'Variante': 'Variant', 'Páginas por marca': 'Pages by brand', 'Páginas': 'Pages', 'Não foi possível carregar mais vídeos. Tente de novo.': 'Could not load more videos. Try again.', 'Ação subaquática': 'Underwater action', 'Demonstração': 'Demonstration', 'Pescaria': 'Fishing trip', 'Técnica': 'Technique', 'Canal': 'Channel', 'Ver todos': 'Show all', 'Ler mais': 'Read more', 'Ler menos': 'Read less',
  // página de marca enciclopédica
  'Quantos jigs da {m} estão na Jigpedia?': 'How many {m} jigs are on Jigpedia?',
  'A Jigpedia tem {k} modelos da {m}, com pesos de {f} e {c} cores cadastradas.': 'Jigpedia lists {k} {m} models, with weights of {f} and {c} colors.',
  'Qual é o jig mais leve e o mais pesado da {m}?': 'What are the lightest and the heaviest {m} jigs?',
  'O mais leve do catálogo é o {a}, de {pa}; o mais pesado é o {b}, de {pb}.': 'The lightest in the catalog is the {a}, at {pa}; the heaviest is the {b}, at {pb}.',
  'Quais são as séries da {m}?': 'What are the {m} series?',
  'As séries cadastradas são: {l}.': 'The series listed are: {l}.',
  'Qual modelo da {m} tem mais cores?': 'Which {m} model has the most colors?',
  'O {a}, com {c} cores cadastradas.': 'The {a}, with {c} colors listed.',
  'A {m} tem jigs fora de linha?': 'Does {m} have discontinued jigs?',
  '{k} dos {n} modelos estão marcados como fora de linha pelo fabricante.': '{k} of the {n} models are marked as discontinued by the manufacturer.',
  'Onde está o catálogo oficial da {m}?': 'Where is the official {m} catalog?',
  'No site oficial do fabricante: {u}. A Jigpedia é um projeto informativo e não vende produtos.': "On the maker's official site: {u}. Jigpedia is an informational project and does not sell products.",
  'Jigs {m}': '{m} jigs',
  'A linha': 'The line',
  'Famílias de {m}': '{m} families',
  '{n} cores': '{n} colors',
  'Dúvidas comuns': 'Common questions',
  'Perguntas frequentes sobre {m}': '{m} frequently asked questions',
  'Um projeto informativo': 'An informational project',
  'A Jigpedia é uma enciclopédia sem loja: não vende produtos. Os dados e as fotos vêm do site oficial do fabricante, e as imagens e marcas pertencem a ele.': "Jigpedia is an encyclopedia with no store: it does not sell products. Data and photos come from the maker's official site, and the images and trademarks belong to them.",
  'Última leitura do site oficial: {d}.': 'Last read of the official site: {d}.',
  'Ver o catálogo oficial': 'See the official catalog',
  // menu e estrutura
  'Catálogo': 'Catalog', 'Jigs': 'Jigs', 'Marcas': 'Brands', 'Por peso': 'By weight', 'Jigs em ação': 'Jigs in action', 'Aprenda': 'Learn', 'Glossário': 'Glossary', 'Guias': 'Guides', 'Jigs de TG': 'TG jigs', 'Sobre': 'About',
  'O projeto': 'The project', 'Contato': 'Contact', 'em breve': 'soon', 'Em breve': 'Coming soon',
  'Buscar jig ou fabricante…': 'Search jigs or brands…', 'Digite marca ou modelo': 'Type brand or model', 'Buscar jig ou fabricante': 'Search jigs or brands', 'Buscar': 'Search', 'Abrir menu': 'Open menu', 'Fechar menu': 'Close menu', 'Menu': 'Menu',
  'Jigpedia — ir para a página inicial': 'Jigpedia — go to the home page',
  'Atualizado em {d}': 'Updated on {d}', 'Imagens e marcas © de cada fabricante': 'Images and brands © their respective manufacturers',
  'Jigpedia — a enciclopédia dos jigs': 'Jigpedia — the jig encyclopedia',
  'Jigpedia — a enciclopédia dos jigs: cores, pesos, medidas e vídeos de cada modelo.': 'Jigpedia — the jig encyclopedia: colors, weights, lengths and videos of every model.',
  'Início': 'Home', 'Português': 'Português', 'Mudar para inglês': 'Switch to English', 'Mudar para português': 'Mudar para português',
  // home
  'A enciclopédia dos jigs de todo o mundo': 'The encyclopedia of jigs from around the world', 'Jigs para curiosos': 'Jigs for the curious',
  'marcas': 'brands', 'jigs': 'jigs', 'Instagram': 'Instagram', 'YouTube': 'YouTube', 'países': 'countries', 'marca': 'brand', 'país': 'country', 'jig': 'jig', 'cor': 'color', 'cores': 'colors', 'modelo': 'model', 'modelos': 'models', 'Modelos': 'Models',
  'Anterior': 'Previous', 'Próximo': 'Next', 'Marcas com {l}': 'Brands starting with {l}', 'Ver': 'View', 'TODOS': 'ALL', 'os Jigs': 'the jigs', 'Todos': 'All',
  'Escolha pelo país': 'Browse by country', 'Outros países': 'More countries', 'Buscar país…': 'Search country…', 'Buscar país': 'Search country', 'Escolha pelo peso': 'Browse by weight',
  'Ver os jigs →': 'See the jigs →', 'Limpar': 'Clear', 'Até 6 g': 'Up to 6 g',
  'Ver todos': 'See all', 'Começar a aprender': 'Start learning', 'Vídeos por Jig': 'Videos by jig', 'Vídeos de Metal Jig': 'Metal Jig Videos', 'Buscar vídeo': 'Search videos', 'Buscar por modelo, marca ou título': 'Search by model, brand or title', 'Nenhum vídeo encontrado. Tente outro modelo ou marca.': 'No videos found. Try another model or brand.', '{n} vídeo': '{n} video', '{n} vídeos': '{n} videos', 'Fontes': 'Sources', 'Carregar mais': 'Load more', 'restam {n}': '{n} left', 'Códigos JAN ({n} cores)': 'JAN codes ({n} colors)', 'Cor': 'Color', 'Código JAN por peso': 'JAN code by weight', 'Catálogo': 'Catalog', 'Explore os jigs': 'Explore the jigs', 'Ver todas as marcas': 'See all brands', 'Conhecimento': 'Knowledge', 'Notícias do Japão': 'News from Japan', 'Todo dia': 'Every day', 'Aulas em vídeo': 'Video lessons', 'Termo do dia': 'Term of the day', 'Guias e Glossário': 'Guides and Glossary', 'Guia do dia': 'Guide of the day', 'Ler o verbete': 'Read the entry', 'Ler o guia': 'Read the guide', 'Glossário completo': 'Full glossary', 'Todos os guias': 'All guides', 'Ver todas as aulas': 'See all lessons', 'Assistir: {t}': 'Watch: {t}', 'Vídeo': 'Video',
  'Coleção': 'Collection', 'Os jigs que fizeram história': 'The jigs that made history', 'Explorar': 'Explore',
  'Do Jigpedia para a água': 'From Jigpedia to the water', 'Jogue e pesque': 'Play and fish', 'Jogo grátis': 'Free game', 'App grátis': 'Free app',
  'Escolha o jig certo para cada peixe, cenário e condição do mar.': 'Pick the right jig for each fish, spot and sea condition.', 'Jogar agora': 'Play now',
  'Vento, maré, ondas e Lua no seu ponto de pesca. Seu ponto, seu mar.': 'Wind, tide, waves and Moon at your fishing spot. Your spot, your sea.', 'Abrir o Bora': 'Open Bora',
  'Capturas do jogo Jiglab: a tela de escolha do jig e uma pescaria em andamento': 'Screenshots of the Jiglab game: the jig selection screen and a fishing session in progress',
  'Ícone do Bora: um pampo saltando sobre ondas, com o sol vermelho ao fundo': 'Bora icon: a pompano leaping over waves with a red sun behind it',
  // página do jogo Jiglab
  'Jiglab: escolha o jig certo para cada peixe, cenário e condição do mar. Um jogo educativo do Jigpedia.': 'Jiglab: pick the right jig for each fish, spot and sea condition. An educational game by Jigpedia.',
  'Jiglab: jogo de pesca online e grátis': 'Jiglab: free online fishing game',
  'Jiglab é um jogo de pesca online e grátis: escolha o jig certo para cada peixe, cenário e condição do mar, sem baixar nada.': 'Jiglab is a free online fishing game: pick the right jig for each fish, spot and sea condition, no download needed.',
  'Jiglab é um protótipo educativo do Jigpedia.': 'Jiglab is an educational prototype by Jigpedia.',
  'Como jogar': 'How to play',
  'Veja o peixe-alvo e as condições no topo: cenário, maré, vento, água e hora do dia.': 'Check the target fish and the conditions at the top: spot, tide, wind, water and time of day.',
  'Escolha um dos quatro jigs da lista: cada um cai e se recolhe de um jeito diferente.': 'Pick one of the four jigs on the list: each one falls and is retrieved differently.',
  'Toque em Lançar e depois em Arremessar! para jogar a isca na água.': 'Tap Lançar (Cast) and then Arremessar! (Throw!) to send the lure into the water.',
  'Segure Recolher para puxar a linha e toque em Jerk para dar um puxão. Ajuste o ângulo da Vara e a velocidade do Molinete para variar a recolhida.': 'Hold Recolher (Reel) to pull the line and tap Jerk for a snap. Adjust the Vara (Rod) angle and the Molinete (Reel) speed to vary the retrieve.',
  'Toque em Analisar o mar (📡) para ver pistas de onde está o cardume.': 'Tap Analisar o mar (📡, Scan the sea) for clues on where the fish are.',
  'Pegou um peixe? Ele entra no Álbum de peixes. Tente o Desafio do dia ou apenas Contemplar o cenário, sem pressa.': 'Caught a fish? It goes into the Álbum de peixes (Fish album). Try the Desafio do dia (Daily challenge), or just Contemplar (relax) and take in the scenery.',
  'Troque o Cenário, ajuste o som ou o modo Economia no menu (☰), e jogue em Tela cheia (⛶) se quiser.': 'Switch the Cenário (Scenery), adjust the sound or the Economia (battery-saver) mode in the menu (☰), and play in Tela cheia (⛶, full screen) if you like.',
  'Protótipo educativo do Jigpedia: as regras são simplificadas e a profundidade do desenho é exagerada, para ensinar os conceitos. Os quatro jigs do jogo (F-SARDINE, R-SARDINE, Z-SARDINE e S-BIT) são uma homenagem de fã à linha da Zeake, sem vínculo oficial com o fabricante.': 'An educational prototype by Jigpedia: the rules are simplified and the drawn depth is exaggerated, to teach the concepts. The game’s four jigs (F-SARDINE, R-SARDINE, Z-SARDINE and S-BIT) are a fan tribute to the Zeake line, with no official link to the manufacturer.',
  // página do app Bora
  'Bora: vento, maré, ondas e Lua no seu ponto de pesca. Grátis, para Android e iPhone.': 'Bora: wind, tide, waves and Moon at your fishing spot. Free, for Android and iPhone.',
  'Bora: tábua de marés, vento e ondas grátis': 'Bora: free tide table, wind and waves',
  'Bora é um app grátis com tábua de marés (preamar e baixa-mar), vento, ondas e Lua no seu ponto de pesca, para Android e iPhone.': 'Bora is a free app with a tide table (high and low tide), wind, waves and Moon at your fishing spot, for Android and iPhone.',
  'Em testes (beta): o índice de condições para pesca ainda está em desenvolvimento.': 'In testing (beta): the fishing conditions index is still under development.',
  'Como instalar no celular': 'How to install on your phone',
  'Não precisa de loja de aplicativos: o Bora é instalado direto do navegador, em alguns toques.': 'No app store needed: Bora installs straight from the browser, in a few taps.',
  'Abra o Bora no Chrome.': 'Open Bora in Chrome.',
  'Toque no menu ⋮ no canto superior direito.': 'Tap the ⋮ menu in the top-right corner.',
  'Toque em "Instalar aplicativo" (ou "Adicionar à tela inicial").': 'Tap "Install app" (or "Add to Home screen").',
  'Confirme: o ícone do Bora aparece na tela inicial, como um app comum.': 'Confirm: the Bora icon appears on your home screen, like any other app.',
  'Abra o Bora no Safari (precisa ser o Safari, não o Chrome).': 'Open Bora in Safari (it has to be Safari, not Chrome).',
  'Toque no ícone de compartilhar (o quadrado com a seta para cima).': 'Tap the Share icon (the square with an arrow pointing up).',
  'Role e toque em "Adicionar à Tela de Início".': 'Scroll down and tap "Add to Home Screen".',
  'Toque em "Adicionar": o ícone do Bora aparece na tela inicial.': 'Tap "Add": the Bora icon appears on your home screen.',
  // continentes
  'Ásia': 'Asia', 'Europa': 'Europe', 'Américas': 'Americas', 'Oceania': 'Oceania', 'África': 'Africa', 'Outros': 'Other',
  // Descubra
  'Descubra': 'Discover', 'País em foco': 'Country in focus', 'Marca em foco': 'Brand in focus', 'Novidades': 'New',
  'Explore →': 'Explore →', 'Conheça →': 'Discover →', 'Confira →': 'Check out →', 'Atualizações': 'Latest updates',
  '{n} marcas · {j} jigs': '{n} brands · {j} jigs', '{n} marca · {j} jigs': '{n} brand · {j} jigs', 'Últimos cadastrados': 'Latest added',
  // fabricantes
  '{n} marcas e {j} jigs, em ordem alfabética.': '{n} brands and {j} jigs, in alphabetical order.', 'País da marca': 'Brand country', 'Todos os países': 'All countries',
  '{n} marcas': '{n} brands', '{n} marca': '{n} brand',
  'Marca de origem': 'Brand origin', 'País de origem da marca (não é o país de fabricação). Ver todos os jigs de marcas deste país.': 'Country where the brand is from (not where it is manufactured). See all jigs from brands of this country.',
  // jigs lista
  'Jigs para pesca vertical (slow jig)': 'Vertical jigging jigs (slow jig)', 'Pesca vertical': 'Vertical jigging', '{j} jigs de {m} marcas que o próprio fabricante indica para pesca vertical (slow jig). Filtre por marca, peso ou nome.': '{j} jigs from {m} brands that the maker itself recommends for vertical jigging (slow jig). Filter by brand, weight or name.', 'Como esta lista é feita': 'How this list is made', 'Na pesca vertical (jigging), o jig é deixado afundar até a profundidade do peixe e trabalhado com a vara. O slow pitch é uma das técnicas dessa modalidade.': 'In vertical jigging, the jig is dropped to the depth of the fish and worked with the rod. Slow pitch is one of the techniques of this style.', 'Aparecem aqui só os modelos que o próprio fabricante indica para pesca vertical; cada ficha traz o trecho e o endereço da fonte. Quando o fabricante não classifica o modelo, a Jigpedia não o inclui. A lista cresce marca a marca.': 'Only models that the maker itself recommends for vertical jigging appear here; each page shows the excerpt and the source link. When the maker does not classify a model, Jigpedia does not include it. The list grows brand by brand.', 'Indicado pelo fabricante para pesca vertical.': 'Recommended by the maker for vertical jigging.', 'Fonte ↗': 'Source ↗', 'Ver vídeos de metal jig': 'See metal jig videos', 'Catálogo de jigs': 'Jig catalog', '{j} jigs de {m} marcas. Filtre por marca, peso ou nome.': '{j} jigs from {m} brands. Filter by brand, weight or name.',
  'Marca': 'Brand', 'Todas as marcas': 'All brands', 'Faixa de peso': 'Weight range', 'Todos os pesos': 'All weights', 'Nome do jig…': 'Jig name…', 'Buscar por nome': 'Search by name',
  '{n} jigs': '{n} jigs', '{n} jig': '{n} jig', 'Nenhum jig encontrado com esses filtros.': 'No jigs found with these filters.', 'Fora de linha': 'Discontinued',
  // fabricante
  'Sede': 'Headquarters', 'Fundação': 'Founded', 'Fabricação': 'Manufacturing', 'Site oficial': 'Official website',
  'modelos': 'models', 'pesos': 'weights', 'faixa de peso': 'weight range', 'cores cadastradas': 'colors listed', 'A marca': 'The brand', 'Sobre {n}': 'About {n}', 'Catálogo ': 'Catalog',
  'Todas as séries': 'All series', '{n} modelos': '{n} models', '{n} modelo': '{n} model',
  '{n}: {j} jigs com pesos, cores e medidas.': '{n}: {j} jigs with weights, colors and lengths.',
  // ficha
  'Foto ainda não cadastrada': 'Photo not available yet', 'Ver todos os jigs {n}': 'See all {n} jigs', 'Série {s}': 'Series {s}', 'Versões': 'Versions',
  '({n}) · escolha uma para ver pesos, medidas e cores': '({n}) · choose one to see weights, lengths and colors',
  'Pesos disponíveis': 'Available weights', 'Ver todas as {n} cores': 'See all {n} colors', 'Comprimento': 'Length', 'Ver no fabricante ↗': 'See at the manufacturer ↗', 'Comparar': 'Compare', 'Onde comprar': 'Where to buy',
  'Cadastro básico: nome, pesos e link do fabricante.': 'Basic listing: name, weights and manufacturer link.', 'Cores': 'Colors', 'Todas as cores': 'All colors',
  'Cores disponíveis em {p} g': 'Colors available in {p} g', 'Foto ilustrativa': 'Illustrative photo', '{j} (foto ilustrativa)': '{j} (illustrative photo)', 'NOVA': 'NEW',
  'Do fabricante': 'From the manufacturer', 'Características': 'Features', 'Fotos das cores': 'Color photos', 'Mais fotos': 'More photos', '{j}, foto do fabricante': '{j}, manufacturer photo',
  'Acervo histórico': 'Historical archive', 'Imagens históricas': 'Historical images', 'Fotografias do produto': 'Product photos', 'Imagens promocionais': 'Promotional images', 'Embalagens': 'Packaging', 'Páginas de catálogo': 'Catalog pages',
  'Fotografias, embalagens e páginas de catálogo originais deste modelo. A edição do catálogo mostra que o modelo já existia naquela época; não é a data de lançamento. Toque numa imagem para abrir o arquivo original.': 'Original photos, packaging and catalog pages of this model. The catalog edition shows the model already existed at that time; it is not the release date. Tap an image to open the original file.',
  'Abrir o arquivo original': 'Open the original file', 'Vídeos': 'Videos', 'Como pescar com jigs': 'How to fish with jigs', 'Ir para Aprenda →': 'Go to Learn (Portuguese) →',
  'Fonte: ': 'Source: ', 'cadastro manual': 'manual entry', 'Mais notícias': 'More news', 'dados lidos na fonte em {d}': 'source read on {d}', 'última conferência por pessoa em {d}': 'last checked by a person on {d}', 'coletado em {d}': 'collected on {d}', 'conferido em {d}': 'checked on {d}', '{m} {j}: foto {n} de {t}': '{m} {j}: photo {n} of {t}', 'ainda não conferido por pessoa': 'not yet checked by a person', 'fora de linha': 'discontinued',
  'Outros modelos': 'Other models', 'Todos os {n} modelos →': 'All {n} models →', 'Não informado': 'Not available', 'Lineup': 'Lineup',
  '{j} ({f}): {p}{c}.': '{j} ({f}): {p}{c}.', 'pesos a cadastrar': 'weights to be added', ', {n} cores': ', {n} colors', ', {n} cor': ', {n} color',
  // jigs em ação / últimos
  'Jigs em ação — vídeos': 'Jigs in action — videos', '{v} vídeos de pesca e demonstrações, de {m} marcas.': '{v} fishing and demo videos from {m} brands.', 'Mostrar mais vídeos': 'Show more videos', 'Assistir {j}': 'Watch {j}',
  'Notícias do mundo do jig': 'Jig world news', 'Ver todas': 'See all', 'Metal jig': 'Metal jig', 'Blade jig': 'Blade jig', 'Light shore jig': 'Light shore jig', 'Surf': 'Surf', 'Isca': 'Lure', 'Ler na fonte': 'Read at the source',
  'Seleção semanal de notícias sobre jigs, shore jigging e pesca de surf com iscas artificiais, com link para a fonte original.': 'A weekly selection of news about jigs, shore jigging and surf fishing with artificial lures, linking to the original source.',
  'Seleção feita toda segunda-feira em portais japoneses de pesca. Mostramos só o título e levamos você à matéria original.': 'Picked every Monday from Japanese fishing portals. We show only the headline and send you to the original article.',
  'Marcas do grupo': 'Group brands', 'Parte do grupo': 'Part of the group',
  'Últimos jigs': 'Latest jigs', 'Os 12 mais recentes do catálogo, do mais novo ao mais antigo.': 'The 12 most recent additions, from newest to oldest.',
  'Os 12 jigs mais recentes do catálogo Jigpedia, do mais novo ao mais antigo.': 'The 12 most recent jigs in the Jigpedia catalog, from newest to oldest.',
  'Mostramos só os 12 mais novos. Para ver tudo, use a lista de jigs ou as marcas.': 'We only show the 12 newest. To see everything, use the jig list or the brands.',
  'Cadastrado em {d} de {m}': 'Added on {m} {d}', 'Página não encontrada': 'Page not found', 'Ir para o início': 'Go to the home page', 'Ver o catálogo': 'See the catalog',
  'Abrir no YouTube': 'Open on YouTube', 'Ainda não há notícias. A primeira coleta automática roda na próxima segunda-feira.': 'No news yet. The first automatic collection runs next Monday.',
  'Artigo': 'Article', 'Artigos': 'Articles', 'Assistir': 'Watch', 'Avaliações e testes': 'Reviews and tests', 'Eventos e lojas': 'Events and shops',
  'Faltou alguma fonte ou post de marca no Instagram? Mande o link e ele entra na próxima atualização.': 'Missing a source or a brand Instagram post? Send us the link and it goes in the next update.',
  'Filtrar': 'Filter', 'Mais recentes': 'Latest', 'Notícias': 'News', 'Novos jigs': 'New jigs', 'Post': 'Post', 'Posts': 'Posts', 'Tudo': 'All', 'Técnica e dicas': 'Technique and tips',
  'Varas, molinetes e linhas': 'Rods, reels and lines', 'Vídeos dos fabricantes': 'Manufacturer videos',
  'Lançamentos, testes e vídeos do Japão dos últimos 6 meses, reunidos automaticamente toda segunda-feira. Mostramos só o título e levamos você à fonte original.': 'Releases, tests and videos from Japan over the last 6 months, gathered automatically every Monday. We show only the title and take you to the original source.',
  // Aprenda (glossário e guias)
  'Glossário do metal jig': 'Metal jig glossary', 'Guias do metal jig': 'Metal jig guides',
  'Glossário de metal jig: peso, 号, centro de gravidade, tipos de queda, assist e técnicas, explicados termo a termo.': 'Metal jig glossary: weight, 号 (gō), center of gravity, fall types, assist hooks and techniques, explained term by term.',
  'Guias sobre metal jig: como ler as especificações, escolher o tipo de jig e usar cada técnica.': 'Metal jig guides: how to read the specs, choose the type of jig and use each technique.',
  '{n} de {t} já traduzidos para o inglês. Os demais estão em português:': '{n} of {t} translated into English so far. The rest are in Portuguese:',
  'glossário completo em português': 'full glossary in Portuguese', 'todos os guias em português': 'all guides in Portuguese',
  'Em breve.': 'Coming soon.', 'Buscar no glossário': 'Search the glossary', 'Buscar nos guias': 'Search the guides', 'Buscar termo…': 'Search term…', 'Buscar guia…': 'Search guide…',
  'Filtrar por categoria': 'Filter by category', 'termos': 'terms', 'guias': 'guides', 'resultado': 'result', 'resultados': 'results',
  'Nada encontrado. Tente outra palavra ou limpe o filtro.': 'Nothing found. Try another word or clear the filter.',
  'Equipamento': 'Equipment', 'Queda': 'Fall', 'Material': 'Material', 'Micro jig': 'Micro jig', 'Testes': 'Tests',
  'Neste artigo': 'In this article', 'Marcas citadas': 'Brands mentioned', 'Jigs citados': 'Jigs mentioned',
  'Aprofunde nos guias': 'Go deeper in the guides', 'Guias relacionados': 'Related guides', 'Termos relacionados': 'Related terms', 'Termos do glossário': 'Glossary terms',
  'Revisado em {d}. Trajetórias e esquemas deste site são ilustrações, não medições de um modelo.': 'Reviewed on {d}. Trajectories and diagrams on this site are illustrations, not measurements of a specific model.',
  'Ler o original em português': 'Read the original in Portuguese',
  'Para entender os jigs': 'Understanding jigs', 'Guias e termos desta ficha': 'Guides and terms for this jig', 'Guia': 'Guide', 'Termo': 'Term',
  'Novos jigs, varas e molinetes para light shore jigging, avaliações, vídeos dos fabricantes, eventos e técnica: o que há de novo no Japão, dos últimos 6 meses.': 'New jigs, rods and reels for light shore jigging, reviews, manufacturer videos, events and technique: what is new in Japan over the last 6 months.',
  // redesign v2
  'Ver à venda no Japão': 'See for sale in Japan',
  'Ver anúncios deste modelo no Japão': 'See listings for this model in Japan',
  'Ver {m} à venda no Japão': 'See {m} for sale in Japan',
  'Toque para trocar a cor na foto': 'Tap to switch the color in the photo',
  'Outras cores cadastradas (sem foto individual)': 'Other listed colors (no individual photo)',
  'Todas as modalidades': 'All types',
  'Tungstênio (TG)': 'Tungsten (TG)',
  'Com vídeo': 'With video',
  'Com anúncios no Japão': 'With Japan listings',
  'Ordenar: A–Z': 'Sort: A–Z',
  'Ordenar: Mais cores': 'Sort: Most colors',
  'Ordenar: Mais recentes': 'Sort: Most recent',
  'Ordenar: Mais leves': 'Sort: Lightest first',
  'Filtros': 'Filters',
  'Limpar filtros': 'Clear filters',
  'Principais marcas': 'Top brands',
  'Todas as {n} marcas (A–Z)': 'All {n} brands (A–Z)',
  'Descoberta rápida': 'Quick discovery',
  'Explore por atributo': 'Browse by attribute',
  'Modalidade': 'Type',
  'Catálogo vivo': 'Live catalog',
  'Jigs em destaque': 'Featured jigs',
  'Recentes': 'Recent',
  'Mais cores': 'Most colors',
  'Explorar todos os {n} jigs': 'Explore all {n} jigs',
  'Sugestões': 'Suggestions',
  'Ecossistema': 'Ecosystem',
  'Mais filtros': 'More filters',
  'Ocultar filtros': 'Hide filters',
  'Leve (até 20 g)': 'Light (up to 20 g)',
  'Médio (21–60 g)': 'Medium (21–60 g)',
  'Pesado (+60 g)': 'Heavy (+60 g)',
  'Todas as faixas': 'All weight ranges',
  'Últimos jigs': 'Latest jigs',
  'Comparar': 'Compare',
  'Jiglab': 'Jiglab',
  'Bora': 'Bora',
  'App e Jogo': 'App & Game',
  'Provador 3D': '3D Color Tester',
  'Abrir provador de cores 3D': 'Open 3D color tester',
  'Fechar provador 3D': 'Close 3D tester',
  'Guias, glossário e aulas': 'Guides, glossary and lessons',
  'Mais do Jigpedia': 'More from Jigpedia',
  'Por Peso': 'By Weight',
  'Por Cor': 'By Color',
  'Marcas (A–Z)': 'Brands (A–Z)',
  'Filtrar marca…': 'Filter brand…',
  'Buscar marca…': 'Search brand…',
  'Descoberta': 'Discovery',
  'Ver outros': 'Shuffle',
  'Abrir página completa': 'Open full brand page',
  'Famílias, história e linha completa': 'Families, history and full lineup',
  'Tipo': 'Type',
  'Ordenar': 'Sort',
  'Todas as marcas': 'All brands',
  'Jigs à venda no Japão': 'Jigs for sale in Japan',
  'Provador de cores 3D': '3D color tester',
  'Cores em 3D': 'Colors in 3D',
  'Descubra novos': 'Discover new',
  'Ver todos os {n} jigs de pesca vertical': 'See all {n} vertical jigs',
  'Ver todos os {n} jigs de tungstênio (TG)': 'See all {n} tungsten (TG) jigs',
};
const avisados = new Set();
export function tr(lang) {
  return (s, v) => {
    let t = s;
    if (lang === 'en') {
      if (s in EN) t = EN[s];
      else if (/[a-zA-ZÀ-ÿ]{3}/.test(s) && !avisados.has(s)) { avisados.add(s); console.warn(`i18n faltando: ${s}`); }
    }
    if (v) for (const k of Object.keys(v)) t = t.split('{' + k + '}').join(v[k]);
    return t;
  };
}

const nomesEn = new Intl.DisplayNames(['en'], { type: 'region' });
/** Nome do país no idioma (o português continua vindo de PAISES em dados.js) */
export const paisEn = code => { try { return nomesEn.of(code) || code; } catch { return code; } };

/** Formata um número (decimal com vírgula em português, ponto em inglês) */
export const numL = (n, lang) => (lang === 'en' ? String(n) : String(n).replace('.', ','));
/** Data aaaa-mm-dd(...) para dd/mm/aaaa (pt) ou dd/mm/yyyy (en) */
export const dataL = (d, lang) => ((d && /^\d{4}-\d{2}-\d{2}/.test(d)) ? d.slice(0, 10).split('-').reverse().join('/') : tr(lang)('Não informado'));
