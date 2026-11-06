// Função que roda DENTRO da página do fabricante (no navegador) e lê todas as versões
// de um modelo, clicando em cada uma. Devolve o formato "bruto" usado por lib/versoes.js:
//   [{ n, m, p, i, d, novo, c: [[ "CÓDIGO nome (pesos)", foto, "grow,uv" ], ...] }]
//
// Cada fabricante que mostra versões assim tem uma entrada em SITES (seletores da página).
// Para um fabricante novo com o mesmo esquema, basta acrescentar os seletores dele.

const SITES = {
  'duo-inc.co.jp': {
    versoes: '.u-valu .p-product-main-title-lineup__card-list a', // botões das versões
    nomeVersao: 'p',
    fotoVersao: '.c-grid-card__img > img',                        // foto da versão (não o selo NEW)
    selo: '.c-badge__new img[alt*="VARIATION" i]',                  // selo "NEW VARIATION" (não "NEW COLOR")
    cores: '.u-color .p-product-main-title-lineup__card-list a',   // cartões das cores
    preco: '.c-txt__price',
    tabela: '.c-table',
    titulo: /製品説明/,                                             // h3 da descrição
    // para o "npm run ler" perceber, só pelo HTML, que a página tem versões
    html: { inicio: 'lineup__ver u-valu', fim: 'u-color', item: 'class="p-product-main-title-lineup__card-list"' },
  },
};

/** Quantas versões a página tem, olhando só o HTML (0 = fabricante sem esse esquema) */
function contarVersoesHtml(html, url) {
  const site = Object.entries(SITES).find(([d]) => new URL(url).hostname.endsWith(d))?.[1];
  if (!site?.html) return 0;
  const a = html.indexOf(site.html.inicio);
  if (a < 0) return 0;
  const b = html.indexOf(site.html.fim, a);
  return html.slice(a, b < 0 ? undefined : b).split(site.html.item).length - 1;
}

async function coletarVersoes(s) {
  const espera = ms => new Promise(r => setTimeout(r, ms));
  const txt = e => (e?.innerText || '').replace(/\s+/g, ' ').trim();
  const botoes = () => [...document.querySelectorAll(s.versoes)];
  const total = botoes().length;
  const brutos = [];
  for (let k = 0; k < Math.max(total, 1); k++) {
    const b = botoes()[k];
    if (b) { b.click(); await espera(2500); }
    const h3 = [...document.querySelectorAll('h3')].find(h => s.titulo.test(h.textContent));
    let d = '';
    if (h3) {
      const cab = [...h3.childNodes].filter(n => n.nodeName !== 'SMALL').map(n => n.textContent).join('').trim();
      d = cab + txt(h3.nextElementSibling).replace(/ /g, '');
    }
    const nomeCard = txt(b?.querySelector(s.nomeVersao)) || 'Padrão';
    brutos.push({
      n: nomeCard.replace(/^NEW VARIATION\s*/i, '').trim(),
      m: b?.querySelector(s.fotoVersao)?.src || null,
      p: txt(document.querySelector(s.preco)).replace(/ /g, ''),
      i: txt(document.querySelector(s.tabela)),
      d,
      novo: /NEW/i.test(nomeCard) || !!b?.querySelector(s.selo),
      c: [...document.querySelectorAll(s.cores)].map(a => [
        txt(a),
        a.querySelector(s.fotoVersao)?.src || null, // a foto da cor (não o selo "NEW COLOR")
        [...a.querySelectorAll('.c-icon-color li')].map(l => (l.className.match(/c-icon-color__(\w+)/) || [])[1]).filter(Boolean).join(','),
        !!a.querySelector('.c-badge li'),            // cor nova (selo NEW)
      ]),
    });
  }
  return brutos;
}

module.exports = { SITES, coletarVersoes, contarVersoesHtml };
