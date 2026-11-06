// Lê modelos que têm VÁRIAS VERSÕES na mesma página (ex.: DUO Drag Metal: Cast, Slim, Shot, TG...).
// Abre a página num navegador, clica em cada versão e guarda, separados por versão:
// pesos, medidas, anzóis, preços, descrição e cores (com os pesos de cada cor).
// No fim baixa as fotos (WebP) e grava tudo em data/jigs/<fabricante>/<modelo>.json (campo "versions").
//
//   node ferramentas/ler-versoes-navegador.cjs duo/drag-metal-cast
//   node ferramentas/ler-versoes-navegador.cjs duo/drag-metal-cast duo/outro-modelo
//
// Opcional: SEM_FOTOS=1 não baixa as fotos (ficam com o endereço do fabricante).
// Precisa do Playwright com o Chromium instalados (o mesmo de ler-tabelas-navegador.cjs).
// Fabricantes suportados: os que estão em ferramentas/lib/coletar-versoes.cjs (SITES).
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const { SITES, coletarVersoes } = require('./lib/coletar-versoes.cjs');

const RAIZ = path.resolve(__dirname, '..');

async function baixarFoto(ctx, url, destino) {
  if (fs.existsSync(destino)) return true;
  const r = await ctx.request.get(url, { timeout: 30000 });
  if (!r.ok()) return false;
  const sharp = (await import('sharp')).default;
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  await sharp(await r.body()).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(destino);
  return true;
}

(async () => {
  const alvos = process.argv.slice(2);
  if (!alvos.length) { console.log('Uso: node ferramentas/ler-versoes-navegador.cjs <fabricante/modelo> ...'); process.exit(1); }
  const { aplicar } = await import('./aplicar-versoes.js');
  const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined;
  const nav = await chromium.launch(proxy ? { proxy } : {});
  const ctx = await nav.newContext({ ignoreHTTPSErrors: !!proxy });

  for (const alvo of alvos) {
    const [fab, slug] = alvo.split('/');
    const caminho = path.join(RAIZ, 'data/jigs', fab, slug + '.json');
    if (!fs.existsSync(caminho)) { console.log('✗ modelo não encontrado:', alvo); continue; }
    const jig = JSON.parse(fs.readFileSync(caminho, 'utf8'));
    const url = jig.links?.manufacturer;
    const site = url && Object.entries(SITES).find(([dominio]) => new URL(url).hostname.endsWith(dominio));
    if (!site) { console.log(`✗ ${alvo}: este fabricante ainda não tem seletores em lib/coletar-versoes.cjs`); continue; }

    const p = await ctx.newPage();
    try {
      await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
      await p.waitForTimeout(2000);
      // a função roda dentro da página; o RegExp vai como texto e é refeito lá
      const cfg = { ...site[1], titulo: site[1].titulo.source };
      const brutos = await p.evaluate(async ([fonte, c]) => {
        const f = new Function('return ' + fonte)();
        return f({ ...c, titulo: new RegExp(c.titulo) });
      }, [coletarVersoes.toString(), cfg]);
      if (!brutos.length || !brutos.some(b => b.c.length)) throw new Error('nenhuma versão/cor encontrada na página');

      // guarda o que foi lido (útil para conferir ou reaplicar sem abrir a página de novo)
      const pastaBruto = path.join(RAIZ, 'ferramentas', 'brutos');
      fs.mkdirSync(pastaBruto, { recursive: true });
      fs.writeFileSync(path.join(pastaBruto, `${fab}-${slug}.json`), JSON.stringify(brutos, null, 1));

      let novo = aplicar(alvo, brutos);

      // fotos: public/images/jigs/<fab>/<modelo>/<versão>/<código>.webp
      if (!process.env.SEM_FOTOS) {
        let n = 0;
        for (const v of novo.versions) {
          const pasta = path.join(RAIZ, 'public/images/jigs', fab, slug, v.id);
          const web = `/images/jigs/${fab}/${slug}/${v.id}`;
          if (v.sourceImage && /^https?:/.test(v.image || '')) {
            if (await baixarFoto(ctx, v.sourceImage, path.join(pasta, '_versao.webp')).catch(() => false)) v.image = `${web}/_versao.webp`;
          }
          for (const c of v.colors) {
            if (!c.sourceImage || !/^https?:/.test(c.image || '')) continue;
            if (await baixarFoto(ctx, c.sourceImage, path.join(pasta, `${c.code}.webp`)).catch(() => false)) { c.image = `${web}/${c.code}.webp`; n++; }
          }
        }
        // as cores do catálogo (lista geral) usam as mesmas fotos
        const fotoPorCodigo = new Map(novo.versions.flatMap(v => v.colors.map(c => [c.code, c.image])));
        for (const c of novo.colors) if (/^https?:/.test(c.image || '') && fotoPorCodigo.get(c.code)) c.image = fotoPorCodigo.get(c.code);
        if (!novo.images?.main || /^https?:/.test(novo.images.main)) novo.images = { ...novo.images, main: novo.versions[0]?.image || novo.images?.main };
        fs.writeFileSync(caminho, JSON.stringify(novo, null, 2) + '\n');
        console.log(`  ${n} fotos de cores baixadas`);
      }
      for (const v of novo.versions) console.log(`✓ ${v.name.padEnd(26)} | ${v.sizes.map(s => s.weightG).join('/')} g | ${v.colors.length} cores`);
    } catch (e) {
      console.log(`✗ ${alvo}: ${e.message}`);
    }
    await p.close();
  }
  await nav.close();
})();
