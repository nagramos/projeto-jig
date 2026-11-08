// Menu do site: UMA lista (grupo > itens). Para criar uma seção nova, acrescente uma linha em "itens"
// de um grupo existente. No máximo 5 grupos no topo; só ganha grupo próprio o que não couber em nenhum.
//   id       identifica a página ativa (o mesmo valor que as páginas passam em <Base ativo="...">)
//   href     endereço; sem href (ou emBreve: true) o item aparece apagado, marcado "em breve"
//   externo  abre em outra aba
export const MAX_GRUPOS = 5;
export const MENU = [
  { id: 'catalogo', nome: 'Catálogo', itens: [
    { id: 'jigs', nome: 'Jigs', href: '/jigs/' },
    { id: 'fabricantes', nome: 'Fabricantes', href: '/fabricantes/' },
    { id: 'peso', nome: 'Por peso', href: '/#peso' },
  ] },
  { id: 'videos', nome: 'Vídeos', itens: [
    { id: 'acao', nome: 'Jigs em ação', href: '/jigs-em-acao/' },
    { id: 'mestres', nome: 'Aprenda com os mestres', href: '/aprenda-com-os-mestres/' },
  ] },
  { id: 'aprender', nome: 'Aprender', itens: [
    { id: 'pescar', nome: 'Como pescar', href: '/como-pescar/' },
  ] },
  { id: 'sobre', nome: 'Sobre', itens: [
    { id: 'projeto', nome: 'O projeto', emBreve: true },
    { id: 'instagram', nome: 'Instagram', href: 'https://www.instagram.com/macrojig/', externo: true },
    { id: 'contato', nome: 'Contato', emBreve: true },
  ] },
].slice(0, MAX_GRUPOS);
