// Chaves para ligar/desligar partes do site sem apagar código.
// Para religar: troque false por true, abra o PR e faça o merge (o site volta como era).

// Seção "Jigs à venda no Japão": página /jigs-a-venda/ (PT, EN, JA), botões e links no menu, home, ficha, fabricante e catálogo, sitemap e a busca /api/garimpo.
export const JIGS_A_VENDA = true;

// Página /app/equipamentos/ (molinetes, carretilhas e caniços à venda no Japão) e a busca /api/equipamentos.
export const EQUIPAMENTOS_A_VENDA = false;

// Página do jogo antigo Jiglab (/jogos/jiglab/, PT, EN e JA). Desligada: o Ajing Lab (/jogos/ajing-lab/) ocupa o lugar dele e a página antiga redireciona para a nova.
// Para religar: troque false por true. O arquivo do jogo em public/jogos/jiglab/ continua no repositório.
export const JIGLAB_ATIVO = false;
