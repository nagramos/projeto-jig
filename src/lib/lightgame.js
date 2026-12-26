// Light Game (ajing.jigpedia.com) e Ajing Lab (ajinglab.jigpedia.com): projetos separados, com Worker e repositório próprios (ver docs/ECOSSISTEMA.md).
// Os números e as fotos da faixa "Novo" da home são fixos: atualize quando o catálogo do Light Game crescer.
export const LIGHT_GAME = {
  base: 'https://ajing.jigpedia.com',
  iscas: 488,
  marcas: 37,
  novoAte: '2027-02-28', // o selo "Novo" some sozinho depois desta data (no próximo build)
  // ordem fixa: worm, jighead, vibe, microjig; só fotos de fundo branco, um item por foto, sem texto
  fotos: [
    ['xesta/abare-iwashi', 'Xesta Abare Iwashi'],
    ['major-craft/ad-head', 'Major Craft AD Head'],
    ['bassday/range-vib-45es-azing', 'Bassday Range Vib 45ES Ajing'],
    ['metal2/jackson-gallop-baby', 'Jackson Gallop Baby'],
  ],

};
export const AJING_LAB = 'https://ajinglab.jigpedia.com/';
// página do jogo dentro do Jigpedia (descrição, telas e convite); o botão "Jogar" abre AJING_LAB
export const AJING_LAB_PAGINA = '/jogos/ajing-lab/';
export const AJING_LAB_NOVO_ATE = '2027-02-28'; // o selo "Novo" do Ajing Lab some sozinho depois desta data (no próximo build)
export const ajingLabNovo = () => new Date() < new Date(AJING_LAB_NOVO_ATE);
export const urlLightGame = lang => LIGHT_GAME.base + (lang === 'pt' ? '/' : `/${lang}/`);
export const lightGameNovo = () => new Date() < new Date(LIGHT_GAME.novoAte);
export const miniLightGame = chave => `${LIGHT_GAME.base}/mini/${chave}.webp`;
