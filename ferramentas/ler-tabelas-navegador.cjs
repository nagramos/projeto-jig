// Completa jigs avulsos cujas páginas só mostram a tabela de especificações depois de carregar
// o JavaScript (Owner, Duel, Hayabusa...). Abre a página num navegador, pega o texto das
// tabelas (colunas separadas por tabulação) e procura as colunas de cor, peso, preço e código.
//   node ferramentas/ler-tabelas-navegador.cjs owner-cultiva/nagejiro duel/salty-baittm-wave
// Precisa do Playwright com o Chromium instalados.
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const RAIZ = path.resolve(__dirname, '..');
const hoje = new Date().toISOString().slice(0, 10);
const num = s => { const m = String(s || '').normalize('NFKC').replace(/,/g, '').match(/\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : null; };
const pesoDe = s => { const m = String(s || '').normalize('NFKC').match(/(\d+(?:\.\d+)?)\s*g/i); return m ? parseFloat(m[1]) : null; };

(async () => {
  const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined;
  const nav = await chromium.launch(proxy ? { proxy } : {});
  const ctx = await nav.newContext({ ignoreHTTPSErrors: !!proxy });
  for (const alvo of process.argv.slice(2)) {
    const [fab, slug] = alvo.split('/');
    const caminho = path.join(RAIZ, 'data/jigs', fab, slug + '.json');
    const jig = JSON.parse(fs.readFileSync(caminho, 'utf8'));
    const p = await ctx.newPage();
    try {
      await p.goto(jig.links.manufacturer, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
      await p.waitForTimeout(2000);
      const tabelas = await p.evaluate(() => [...document.querySelectorAll('table')].map(t =>
        [...t.rows].map(r => [...r.cells].map(c => c.innerText.trim()))));
      const texto = (await p.evaluate(() => document.body.innerText)).normalize('NFKC');

      const tam = new Map(), cores = new Map();
      for (const linhas of tabelas) {
        const cab = (linhas[0] || []).map(c => c.normalize('NFKC'));
        const col = re => cab.findIndex(c => re.test(c));
        const iCor = col(/カラー|COLOR/i), iPeso = col(/重量|重さ|ウエイト|WEIGHT/i), iPreco = col(/価格|PRICE/i);
        const iCod = col(/号数|^No|品番|注文番号/i), iMm = col(/全長|サイズ|LENGTH/i), iJan = col(/JAN/i);
        if (iPeso < 0) continue;
        for (const l of linhas.slice(1)) {
          const w = pesoDe(l[iPeso]); if (w == null) continue;
          const t = tam.get(w) || { weightG: w, lengthMm: null, widthMm: null, priceJpy: null };
          if (iPreco >= 0 && t.priceJpy == null && /\d/.test(l[iPreco])) t.priceJpy = num(l[iPreco]);
          if (iMm >= 0 && t.lengthMm == null && /mm/.test(l[iMm])) t.lengthMm = num(l[iMm]);
          tam.set(w, t);
          if (iCor >= 0 && l[iCor] && l[iCor] !== '-') {
            const nome = l[iCor].normalize('NFKC');
            const c = cores.get(nome) || { code: iCod >= 0 && /^\d{1,3}$/.test(l[iCod]) ? l[iCod].padStart(2, '0') : null, nameJa: nome, weightsG: [], jan: [] };
            if (!c.weightsG.includes(w)) c.weightsG.push(w);
            if (iJan >= 0 && /^\d{8,13}$/.test(l[iJan])) c.jan.push(l[iJan]);
            cores.set(nome, c);
          }
        }
      }
      // Duel: cores fora da tabela ("01.AORI" / "アオリ" na "カラーラインナップ")
      if (!cores.size) {
        const i = texto.indexOf('カラーラインナップ');
        const trecho = i >= 0 ? texto.slice(i, texto.indexOf('スペック', i) > 0 ? texto.indexOf('スペック', i) : undefined) : '';
        for (const m of trecho.matchAll(/(\d{2})\.([A-Z0-9]+)\n([^\n]+)/g)) cores.set(m[3], { code: m[1], nameJa: m[3], name: m[2], weightsG: [], jan: [] });
      }
      const sizes = [...tam.values()].sort((a, b) => a.weightG - b.weightG);
      const todos = sizes.map(s => s.weightG);
      const colors = [...cores.values()].map((c, i) => ({
        code: c.code || String(i + 1).padStart(2, '0'), nameJa: c.nameJa, name: c.name || c.nameJa, nameReviewed: false,
        family: null, familyJa: null, isNew: false, weightsG: (c.weightsG.length ? c.weightsG : todos).sort((a, b) => a - b),
        jan: c.jan, image: null, sourceImage: null,
      }));
      if (!sizes.length && !colors.length) throw new Error('nenhuma tabela de especificação');
      const novo = { ...jig, status: jig.status === 'reviewed' ? 'reviewed' : 'extracted', sizes: sizes.length ? sizes : jig.sizes, colors,
        source: { ...jig.source, reader: 'tabelas-navegador', fetchedAt: hoje } };
      fs.writeFileSync(caminho, JSON.stringify(novo, null, 2) + '\n');
      console.log(`✓ ${alvo} | ${todos.join('/')} g | ${colors.length} cores: ${colors.map(c => c.code + ' ' + c.nameJa).join(', ')}`);
    } catch (e) { console.log(`✗ ${alvo}: ${e.message}`); }
    await p.close();
  }
  await nav.close();
})();
