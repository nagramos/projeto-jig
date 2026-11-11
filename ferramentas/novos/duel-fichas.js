// DUEL / YO-ZURI: atualiza e completa as fichas a partir das páginas oficiais (duel.co.jp/products/detail.php?pid=N).
// Traz: textos (japonês + português), características com foto, fotos de uso, vídeos, cores com foto e JAN, tamanhos com anzol e argola.
// Uso: node ferramentas/novos/duel-fichas.js
import path from 'node:path';
import fs from 'node:fs';
import sharp from 'sharp';
import { gravarFabricante } from './montar.js';
import { DATA, PUBLIC, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';
import { lerDuel } from '../lib/duel.js';

const FICHAS = [
  { pid: 1652, fab: 'duel', slug: 'salty-baittm-wave', nameJa: 'ソルティー・ベイト™ ウェーブ',
    pt: 'Une o poder de atração do tai-rabá com o apelo do jig! Ação articulada e gravata ondulante. Pargo-vermelho (madai), peixes de fundo e peixes de nado: pega de tudo.',
    feats: ['Cabeça Stream Slim: o corte em várias facetas une o brilho de um metal jig ao realismo de uma lula. Na recuperação lenta, nada com ação de balanço (wobbling) e chama muita atenção.', 'Olho bumper (só nos de 80 g e 100 g): permite ajustar a isca conforme a situação.', 'Olho realista: representa o olho da lula e brilha sob luz UV, atraindo os peixes (em todas as cores).', 'Peça de cauda: ondula bem mesmo em baixa velocidade e chama os peixes. Pode ser usada só com recuperação lenta, como um tai-rabá.', 'Ação: recuperação lenta, bumping no fundo e jerks curtos (short pitch jerk).'],
    titulosPt: ['Cabeça Stream Slim', 'Olho bumper', 'Olho realista', 'Peça de cauda', 'Ação'], manter: true },
  { pid: 284, fab: 'duel', slug: 'hardcore-solid-vibe-s', name: 'HARDCORE® SOLID VIBE (S)', nameJa: 'ハードコア® ソリッドバイブ（S）',
    pt: 'Vibração pesada e de alta resistência para dominar o fundo: nada com a cabeça para baixo para evitar enroscos, tem o Bottom Bumper (patenteado), que protege o corpo e avisa quando toca o fundo, e um corpo maciço de uma peça com fio de aço passante, muito resistente. Cadastrada como vibração (corpo de metal), por pedido do dono do catálogo.',
    feats: ['Nada com a cabeça para baixo e desvia dos obstáculos do fundo sem enganchar. Ao desviar, a isca faz um giro irregular (hira), que é justamente quando as mordidas se concentram.', 'Protege o corpo e avisa quando toca o fundo. O fio de inox sob o queixo informa a chegada ao fundo. Com o contato feito pela parte de resina, é difícil saber o toque exato e perde-se a mordida de reação ao recolher rápido logo depois. O bumper é integrado ao núcleo e ao corpo maciço e avisa com segurança.', 'Estrutura maciça de uma peça com fio passante. Ao contrário das vibrações de corpo oco, não há risco de entrar água ao bater em estruturas, e não entorta como uma vibração de chapa nem deforma o chumbo. O fio passante dá segurança com peixes grandes. O alcance de lançamento também é grande: chega onde as vibrações ocas não alcançam.'],
    titulosPt: ['Evita enroscos', 'Bottom Bumper (patente)', 'Resistência extrema'], pesoMax: 60 },
  { pid: 233, fab: 'duel', slug: 'salty-rubber-slide', name: 'SALTY RUBBER® SLIDE', nameJa: 'ソルティー・ラバー® スライド',
    pt: 'A versão final do tai-rabá deslizante! A cabeça desliza no fio, então o madai estranha menos, e a Slide Rubber cai devagar e provoca a mordida. O deslizamento da cabeça reduz a carga quando o peixe balança a cabeça. Mais sensibilidade e silhueta natural.',
    feats: ['Facetas múltiplas de alto efeito de brilho (flash) que provocam a mordida do madai. Estável no fundo, balança e chama a atenção ali.', 'O olho Aurora Glow estimula o instinto predador.', 'Tubo interno no orifício: o líder liga direto à peça de borracha sem se machucar, para deslizamento mais suave e alta sensibilidade (patenteado).', 'O líder liga direto, sem fio extra, com silhueta natural. Depois que a cabeça toca o fundo, afunda devagar. Com rolamento de esferas, reduz muito as perdas de peixe.', 'Como montar a Slide Rubber.', 'Lance leve! Explora uma área ampla e aumenta a taxa de fisgada. Com o líder esticado, a mordida também fica mais fácil de perceber.'],
    titulosPt: ['Cabeça Flashing Slide', 'Olho Aurora Glow', 'Smooth System (patente)', 'Slide Rubber', 'Montagem da Slide Rubber', 'Ação'], pesoMax: 60 },
  { pid: 327, fab: 'yo-zuri', slug: 'blanka', nameJa: 'ブランカ（ジグ）', pt: 'Eficaz para peixes de nado (aonímos) e para o peixe-espada. O corpo, com o peso concentrado atrás, é revestido com folha Crash Laser de reflexo vivo, que dá ação precisa e grande poder de atração: um jig vertical e de nado completo. Folha holográfica de alta reflexão.' },
  { pid: 304, fab: 'yo-zuri', slug: 'hpb-blanka-super-luminous', nameJa: 'ハイパーブライト ブランカ™', pt: 'Brilha forte e por muito tempo: a versão noturna consagrada do Blanka. Para jigging vertical com short jerks rápidos e áreas de corrente forte, o Blanka recebe o revestimento Hyper Bright e emite um brilho suave mesmo no escuro.' },
  { pid: 325, fab: 'yo-zuri', slug: 'blanka-special-w-o-hook', nameJa: 'ブランカ タチ魚SP™', pt: 'Cores consagradas para a pesca de peixe-espada, cuja cor de ataque muda a todo momento. Mantém a ação perfeita do Blanka e acrescenta apelo de cor. Não vem com anzóis: use anzóis vendidos à parte.' },
  { pid: 326, fab: 'yo-zuri', slug: 'blanka-special-zebra-w-o-hook', nameJa: 'ブランカ タチ魚SP™ ゼブラ', pt: 'Padrão zebra nas cores de maior resultado: jig de alto apelo feito para peixe-espada. O contraste do zebra estimula o instinto de caça de peixes-espada grandes. Mantém a ação perfeita do Blanka e reforça o apelo com o zebra. Não vem com anzóis: use anzóis vendidos à parte.' },
];
const salvar = async (url, dest) => {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const buf = await baixar(url, { binario: true });
  await sharp(buf).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(dest);
};
const web = p => '/' + path.relative(PUBLIC, p).split(path.sep).join('/');

for (const F of FICHAS) {
  const url = `https://www.duel.co.jp/products/detail.php?pid=${F.pid}`;
  const r = lerDuel(await baixar(url)); await pausa(600);
  const a = path.join(DATA, 'jigs', F.fab, F.slug + '.json');
  const novo = !fs.existsSync(a);
  const j = novo ? { id: `${F.fab}/${F.slug}`, slug: F.slug, manufacturer: F.fab, name: F.name, nameJa: null, series: null, category: 'metal-jig', status: 'reviewed', sizes: [], variants: [], colors: [], images: { main: null, gallery: [] }, videos: [], links: { manufacturer: url, additional: [], whereToBuy: [] }, howToFish: { pt: '' }, addedAt: new Date().toISOString().slice(0, 10), discontinued: false, features: [], description: { ja: '', pt: '' } } : lerJson(a);
  j.nameJa = F.nameJa; j.links = { ...(j.links || {}), manufacturer: url };
  const pasta = path.join(PUBLIC, 'images/jigs', F.fab, F.slug);
  if (!novo) fs.rmSync(pasta, { recursive: true, force: true });
  // tamanhos (só o limite de peso do pedido, quando houver)
  const lim = F.pesoMax || 1e9;
  const tam = r.tam.filter(t => t.weightG <= lim);
  j.sizes = tam.map(t => ({ weightG: t.weightG, lengthMm: t.lengthMm, widthMm: null, priceJpy: null, ...(t.hook ? { hook: t.hook } : {}), ...(t.ring ? { ring: t.ring } : {}), ...(t.type ? { type: t.type } : {}) }));
  const ws = new Set(tam.map(t => t.weightG)); const pesoDeOrdem = Object.fromEntries(r.tam.map(t => [t.order, t.weightG]));
  // cores
  j.colors = [];
  for (const [i, c] of r.cores.entries()) {
    const pesosC = [...new Set(r.jan.filter(x => x.color === c.name).map(x => pesoDeOrdem[x.order]).filter(w => ws.has(w)))].sort((x, y) => x - y);
    if (r.jan.length && !pesosC.length) continue;
    const nomeArq = String(c.code || i + 1).replace(/[^\w-]/g, '_').padStart(3, '0') + '.webp';
    let image = null;
    if (c.image) { try { await salvar(c.image, path.join(pasta, nomeArq)); image = web(path.join(pasta, nomeArq)); } catch (e) { console.log('   ! cor', c.name, e.message); } await pausa(200); }
    j.colors.push({ code: String(c.code || i + 1).padStart(2, '0'), nameJa: c.nameJa || null, name: c.name, nameReviewed: false, family: null, familyJa: null, isNew: false, glow: !!c.glow, weightsG: pesosC.length ? pesosC : [...ws], jan: r.jan.filter(x => x.color === c.name && ws.has(pesoDeOrdem[x.order])).map(x => x.jan), image, sourceImage: c.image });
  }
  // fotos do topo: a 1ª é do produto (galeria); as outras são fotos de uso, embalagem e pescarias
  const [h0, ...resto] = r.hero;
  const uso = [];
  if (h0 && F.fab === 'yo-zuri' && !j.colors.some(c => c.image)) { /* sem cor com foto: usa a do topo */ }
  const gal = [];
  if (h0) { const d = path.join(pasta, 'p00.webp'); try { await salvar(h0, d); gal.push(web(d)); } catch (e) { console.log('   ! foto', e.message); } }
  for (const [i, u] of resto.entries()) { const d = path.join(pasta, `u${String(i + 1).padStart(2, '0')}.webp`); try { await salvar(u, d); uso.push({ image: web(d), sourceImage: u }); } catch (e) { console.log('   ! uso', e.message); } await pausa(200); }
  j.images = { main: j.colors.find(c => c.image)?.image || gal[0] || null, gallery: gal };
  if (uso.length) j.usage = uso; else delete j.usage;
  // características
  const feats = [];
  for (const [i, f] of r.feats.entries()) {
    let image = null;
    if (f.image && !/^ajax-upload.*150/.test(f.image)) {
      const d = path.join(pasta, `f${String(i + 1).padStart(2, '0')}.webp`);
      try { await salvar(f.image, d); const m = await sharp(d).metadata(); if (m.width >= 300) image = web(d); else fs.rmSync(d, { force: true }); } catch (e) { console.log('   ! feat', e.message); }
      await pausa(200);
    }
    feats.push({ ja: [f.titleJa, f.textJa].filter(Boolean).join('：').replace(/\n+/g, ' '), pt: F.feats?.[i] ? `${F.titulosPt[i]}: ${F.feats[i]}` : '', title: F.titulosPt?.[i] || '', image, patent: f.patent || undefined });
  }
  j.features = feats.filter(f => f.pt || f.ja);
  // texto geral e vídeos
  j.description = { ja: r.visao.replace(/\n+/g, ' ').replace(/\s*発売中\s*$/, ''), pt: F.pt };
  j.videos = r.videos.map(id => ({ youtubeId: id, title: `${j.name} · vídeo do fabricante` }));
  j.status = 'reviewed'; j.source = { ...(j.source || {}), reader: 'duel-ficha', url, fetchedAt: new Date().toISOString().slice(0, 10) };
  gravarJson(a, j);
  console.log(`✓ ${F.fab}/${F.slug}: ${j.sizes.length} pesos, ${j.colors.length} cores (${j.colors.filter(c => c.image).length} fotos), ${feats.length} caract., ${uso.length} fotos de uso, ${j.videos.length} vídeos`);
}
