// Menu do site: UMA lista (grupo > itens). Para criar uma seção nova, acrescente uma linha em "itens"
// de um grupo existente. No máximo 5 grupos no topo; só ganha grupo próprio o que não couber em nenhum.
//   id       identifica a página ativa (o mesmo valor que as páginas passam em <Base ativo="...">)
//   href     endereço; sem href (ou emBreve: true) o item aparece apagado, marcado "em breve"
//   externo  abre em outra aba
//   soPt     a página existe só em português (no inglês o endereço não ganha o prefixo /en e o nome ganha "(PT)")
// Um grupo pode ser link direto: { id, nome, href } (sem "itens"); o id do grupo é o valor de <Base ativo="...">.
import { jigsVerticais } from './dados.js';
import { glossarioEn, guiasEn } from './artigos.js';
export const MAX_GRUPOS = 5;
export const MENU = [
  { id: 'catalogo', nome: 'Catálogo', itens: [
    { id: 'jigs', nome: 'Jigs', href: '/jigs/' },
    ...(jigsVerticais.length ? [{ id: 'vertical', nome: 'Pesca vertical', href: '/jigs/pesca-vertical/' }] : []), // só aparece quando há jigs marcados
    { id: 'fabricantes', nome: 'Marcas', href: '/fabricantes/' },
    { id: 'peso', nome: 'Por peso', href: '/#peso' },
    { id: 'a-venda', nome: 'Jigs à venda', href: '/jigs-a-venda/' }, // busca de anúncios no Japão (PT e EN)
  ] },
  // grupo com "href" e sem "itens" = link direto, sem submenu
  { id: 'videos', nome: 'Vídeos', href: '/videos/' },
  { id: 'noticias', nome: 'Notícias', href: '/noticias/' },
  { id: 'aprenda', nome: 'Aprenda', itens: [ // aulas só em português; glossário e guias ganham /en/ quando há ao menos uma tradução
    { id: 'aprenda', nome: 'Aulas em vídeo', href: '/aprenda/', soPt: true },
    { id: 'aprenda-glossario', nome: 'Glossário', href: '/aprenda/glossario/', soPt: !glossarioEn.length },
    { id: 'aprenda-guias', nome: 'Guias', href: '/aprenda/guias/', soPt: !guiasEn.length },
    { id: 'aprenda-cores', nome: 'Cores de jig', href: '/aprenda/cores/' },
    { id: 'aprenda-tg', nome: 'Jigs de TG', href: '/aprenda/guias/jigs-de-tungstenio/' }, // guia de jigs de tungstênio (TG), PT e EN
  ] },
  { id: 'sobre', nome: 'Sobre', itens: [
    { id: 'projeto', nome: 'O projeto', href: '/projeto/' },
    { id: 'instagram', nome: 'Instagram', href: 'https://www.instagram.com/macrojig/', externo: true },
    { id: 'contato', nome: 'Contato', href: '/contato/' },
  ] },
].slice(0, MAX_GRUPOS);
