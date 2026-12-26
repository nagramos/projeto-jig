// Menu do site: UMA lista (grupo > itens). Para criar uma seção nova, acrescente uma linha em "itens"
// de um grupo existente. No máximo 5 grupos no topo; só ganha grupo próprio o que não couber em nenhum.
//   id       identifica a página ativa (o mesmo valor que as páginas passam em <Base ativo="...">)
//   href     endereço; sem href (ou emBreve: true) o item aparece apagado, marcado "em breve"
//   externo  abre em outra aba
//   soPt     a página existe só em português (no inglês o endereço não ganha o prefixo /en e o nome ganha "(PT)")
// Um grupo pode ser link direto: { id, nome, href } (sem "itens"); o id do grupo é o valor de <Base ativo="...">.
import { jigsVerticais, jigsTG } from './dados.js';
import { glossarioEn, guiasEn } from './artigos.js';
import { LIGHT_GAME, AJING_LAB_PAGINA, AJING_LAB_NOVO_ATE } from './lightgame.js';
export const MAX_GRUPOS = 5; // 5 grupos no topo; o .slice no fim corta o que passar disso
// ext: endereço de outro projeto do ecossistema (a página do projeto vem no idioma atual quando extIdioma); novoAte: mostra o selo "Novo" até a data.
export const MENU = [
  { id: 'catalogo', nome: 'Catálogo', itens: [
    { id: 'jigs', nome: 'Jigs', href: '/jigs/' },
    ...(jigsVerticais.length ? [{ id: 'vertical', nome: 'Pesca vertical', href: '/jigs/pesca-vertical/' }] : []), // só aparece quando há jigs marcados
    ...(jigsTG.length ? [{ id: 'tg', nome: 'Tungstênio (TG)', href: '/jigs/tungstenio/' }] : []),
    { id: 'aprenda-cores', nome: 'Cores de jig', href: '/aprenda/cores/' },
    { id: 'peso', nome: 'Por peso', href: '/#atributos' },
    { id: 'ultimos', nome: 'Últimos jigs', href: '/ultimos/' },
    { id: 'comparar', nome: 'Comparar', href: '/comparar/' },
  ] },
  { id: 'fabricantes', nome: 'Marcas', href: '/fabricantes/' },
  { id: 'lightgame', nome: 'Light Game', href: '/', ext: LIGHT_GAME.base, extIdioma: true, novoAte: LIGHT_GAME.novoAte },
  { id: 'aprenda', nome: 'Aprenda', itens: [ // aulas só em português; glossário e guias ganham /en/ quando há ao menos uma tradução; em /ja/ só vídeos e notícias
    { id: 'aprenda', nome: 'Aulas em vídeo', href: '/aprenda/', soPt: true, semJa: true },
    { id: 'aprenda-glossario', nome: 'Glossário', href: '/aprenda/glossario/', soPt: !glossarioEn.length, semJa: true },
    { id: 'aprenda-guias', nome: 'Guias', href: '/aprenda/guias/', soPt: !guiasEn.length, semJa: true },
    { id: 'aprenda-tg', nome: 'Jigs de TG', href: '/aprenda/guias/jigs-de-tungstenio/', semJa: true },
    { id: 'videos', nome: 'Vídeos', href: '/videos/' },
    { id: 'noticias', nome: 'Notícias', href: '/noticias/' },
  ] },
  { id: 'sobre', nome: 'Sobre', itens: [
    { id: 'projeto', nome: 'O projeto', href: '/projeto/' },
    { id: 'ajinglab', nome: 'Ajing Lab', href: AJING_LAB_PAGINA, novoAte: AJING_LAB_NOVO_ATE },
    { id: 'bora', nome: 'Bora', href: '/app/bora/' },
    { id: 'instagram', nome: 'Instagram', href: 'https://www.instagram.com/macrojig/', externo: true },
    { id: 'contato', nome: 'Contato', href: '/contato/' },
  ] },
].slice(0, MAX_GRUPOS);
