// Lê os jigs da Bozles (www.bozles.com), cujo site (Square Online) monta a página com JavaScript.
//   node ferramentas/ler-bozles.cjs              -> todos os modelos da Bozles
//   node ferramentas/ler-bozles.cjs tg-keiji     -> só um modelo
// Abre cada página num navegador (Playwright + Chromium), espera carregar e lê o texto:
//   "30g................1,500円 (税込1,650円)"  -> peso e preço
//   [foto] アカキン / ウエイト ラインナップ / 30g,40g,60g  -> cor, foto e pesos da cor
// Precisa do Playwright com o Chromium instalados (npx playwright install chromium).
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const { chromium } = require('playwright');

const RAIZ = path.resolve(__dirname, '..');
const FAB = 'bozles';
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

      const tamanhos = [...texto.matchAll(/(\d+(?:\.\d+)?)\s*g\s*\.{2,}\s*([\d,]+)\s*円/g)]
        .map(m => ({ weightG: parseFloat(m[1]), lengthMm: null, widthMm: null, priceJpy: parseInt(m[2].replace(/,/g, ''), 10) }));
      const todos = tamanhos.map(t => t.weightG);

      // cores: [foto] nome / "ウエイト ラインナップ" / pesos
      const cores = [];
      for (let i = 0; i < seq.length; i++) {
        if (!seq[i].t || !/ウエイト\s*ラインナップ/.test(seq[i].t)) continue;
        const nome = seq[i - 1]?.t;
        const foto = seq[i - 2]?.img || null;
        const ws = pesos(seq[i + 1]?.t || '');
        if (nome) cores.push({ nameJa: nome.normalize('NFKC'), image: foto, weightsG: ws.length ? ws : todos });
      }
      // sem "ウエイト ラインナップ" (modelos de chumbo): pares [foto] nome logo depois da lista de preços
      if (!cores.length) {
        let i = seq.map(x => x.t || '').findLastIndex(t => /\d+\s*g\s*\.{2,}.*円/.test(t.normalize('NFKC')));
        for (i = i + 1; i < seq.length - 1; i++) {
          if (seq[i].img && seq[i + 1].t) {
            const nome = seq[i + 1].t.normalize('NFKC');
            // foto + nome da cor; o cartão do próprio produto ("おすすめ商品": foto, nome, ¥preço) não é cor
            if (/^[¥￥]/.test(seq[i + 2]?.t || '')) { i += 2; continue; }
            if (nome.length > 25 || !/[ァ-ヶ一-龠]/.test(nome)) { if (cores.length) break; continue; }
            cores.push({ nameJa: nome, image: seq[i].img, weightsG: todos });
            i++;
          } else if (seq[i].t && cores.length) break;
        }
      }
      const descr = (texto.split('\n').find(l => l.length > 60 && /[ぁ-んァ-ヶ一-龠]/.test(l)) || '');

      const pastaImg = path.join(RAIZ, 'public/images/jigs', FAB, slug);
      fs.mkdirSync(pastaImg, { recursive: true });
      const colors = [];
      for (const [i, c] of cores.entries()) {
        const code = String(i + 1).padStart(2, '0');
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
        source: { ...jig.source, reader: 'bozles-navegador', url, fetchedAt: hoje },
      };
      fs.writeFileSync(caminho, JSON.stringify(novo, null, 2) + '\n');
      console.log(`✓ ${slug.padEnd(22)} | ${todos.join('/')} g | ${colors.length} cores, ${colors.filter(c => c.image).length} fotos: ${colors.map(c => c.nameJa).join(', ')}`);
    } catch (e) {
      console.log(`✗ ${slug}: ${e.message}`);
    }
  }
  await nav.close();
})();
