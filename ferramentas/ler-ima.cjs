// Lê os jigs da IMA (www.ima-ams.co.jp), cujas páginas de produto são montadas com JavaScript.
//   node ferramentas/ler-ima.cjs              -> todos os modelos da IMA
//   node ferramentas/ler-ima.cjs gun-kichi     -> só um modelo
// Abre cada página num navegador (Playwright + Chromium), espera carregar e lê o texto:
//   "[重量]5g", "[全長]41mm", "770円"   -> peso, comprimento e preço
//   [foto GK5-101.png] イワシ / #GK5-101  -> cor, código e foto
// Precisa do Playwright com o Chromium instalados (npx playwright install chromium).
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const { chromium } = require('playwright');

const RAIZ = path.resolve(__dirname, '..');
const FAB = 'ima';
const pasta = path.join(RAIZ, 'data/jigs', FAB);
const filtro = process.argv.slice(2);
const hoje = new Date().toISOString().slice(0, 10);
const pesos = s => [...String(s).normalize('NFKC').matchAll(/(\d+(?:\.\d+)?)\s*g/gi)].map(m => parseFloat(m[1]));

(async () => {
  const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined;
  const nav = await chromium.launch(proxy ? { proxy } : {});
  const ctx = await nav.newContext({ ignoreHTTPSErrors: !!proxy });
  const pagina = await ctx.newPage();
  for (const arq of fs.readdirSync(pasta).filter(f => f.endsWith('.json'))) {
    const slug = arq.replace('.json', '');
    if (filtro.length && !filtro.includes(slug)) continue;
    const caminho = path.join(pasta, arq);
    const jig = JSON.parse(fs.readFileSync(caminho, 'utf8'));
    const url = jig.links?.manufacturer;
    try {
      await pagina.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
      // rola até o fim para as fotos carregarem
      await pagina.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } });
      await pagina.waitForTimeout(1500);
      // sequência do conteúdo na ordem da página: textos e fotos
      const seq = await pagina.evaluate(() => {
        const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT); let n;
        while ((n = w.nextNode())) {
          if (n.nodeType === 3) { const t = n.textContent.trim(); if (t) out.push({ t }); }
          else if (n.tagName === 'IMG' && n.src && !n.src.startsWith('data:')) out.push({ img: n.currentSrc || n.src });
        }
        return out;
      });
      const texto = seq.filter(x => x.t).map(x => x.t).join('\n').normalize('NFKC');

      // peso, comprimento e preço: "[重量]5g", "[全長]41 （アイ含む）mm", "770円" (antes de "カートに入れる")
      const listaPesos = [...new Set([...texto.matchAll(/\[重量\]\s*([^\n]+)/g)].flatMap(m => pesos(m[1])))];
      const mm = (texto.match(/\[全長\]\s*(\d+(?:\.\d+)?)/) || [])[1];
      const preco = (texto.match(/([\d,]+)\s*円\s*\n\s*カートに入れる/) || [])[1];
      const tamanhos = listaPesos.map(w => ({ weightG: w, lengthMm: listaPesos.length === 1 && mm ? parseFloat(mm) : null, widthMm: null, priceJpy: listaPesos.length === 1 && preco ? parseInt(preco.replace(/,/g, ''), 10) : null }));
      const todos = listaPesos;

      // cores: [foto .../CODIGO.png] nome "#CODIGO"
      const cores = [];
      for (let i = 2; i < seq.length; i++) {
        const m = seq[i].t && seq[i].t.match(/^#\s*([A-Z0-9-]+)$/);
        if (!m || !seq[i - 1].t || !seq[i - 2].img) continue;
        cores.push({ code: m[1], nameJa: seq[i - 1].t.normalize('NFKC'), image: seq[i - 2].img, weightsG: todos });
      }
      const descr = texto.split('\n').filter(l => l.length > 40 && /[ぁ-んァ-ヶ一-龠]/.test(l) && !/レビュー|★/.test(l)).slice(0, 2).join('\n\n');

      const pastaImg = path.join(RAIZ, 'public/images/jigs', FAB, slug);
      fs.mkdirSync(pastaImg, { recursive: true });
      const colors = [];
      for (const [i, c] of cores.entries()) {
        const code = c.code || String(i + 1).padStart(2, '0');
        let image = null;
        if (c.image) {
          try {
            const r = await ctx.request.get(c.image);
            const nome = `${String(i + 1).padStart(3, '0')}.webp`;
            await sharp(await r.body()).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(pastaImg, nome));
            image = `/images/jigs/${FAB}/${slug}/${nome}`;
          } catch (e) { console.log(`   ! foto da cor ${code}: ${e.message}`); }
        }
        colors.push({ code, nameJa: c.nameJa, name: c.nameJa, nameReviewed: false, family: null, familyJa: null, isNew: false, weightsG: c.weightsG, jan: [], image, sourceImage: c.image });
      }
      if (!colors.length && !tamanhos.length) throw new Error('nada encontrado na página');
      const novo = {
        ...jig,
        status: jig.status === 'reviewed' ? 'reviewed' : 'extracted',
        sizes: tamanhos.length ? tamanhos : jig.sizes,
        colors,
        description: { ja: descr, pt: jig.description?.pt || '' },
        images: { main: colors.find(c => c.image)?.image || jig.images?.main || null, gallery: jig.images?.gallery || [] },
        source: { ...jig.source, reader: 'ima-navegador', url, fetchedAt: hoje },
      };
      fs.writeFileSync(caminho, JSON.stringify(novo, null, 2) + '\n');
      console.log(`✓ ${slug.padEnd(22)} | ${todos.join('/')} g | ${colors.length} cores, ${colors.filter(c => c.image).length} fotos: ${colors.map(c => c.nameJa).join(', ')}`);
    } catch (e) {
      console.log(`✗ ${slug}: ${e.message}`);
    }
  }
  await nav.close();
})();
