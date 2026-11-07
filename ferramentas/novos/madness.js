// MADNESS JAPAN: páginas em WordPress (salvas em NOVOS_RAW como mad-<arquivo>). Cada cor tem foto própria.
// Páginas com mais de um bloco de cores (ex.: NORMAL e BASS) ficam no mesmo modelo, com código de cor prefixado.
// Uso: NOVOS_RAW=<pasta> node ferramentas/novos/madness.js
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
const RAW = process.env.NOVOS_RAW;
const MODELOS = [
  ['bakuree-tg', 'products/salt/bakuree-spin-tg', 'bakuree-spin-tg', 'BAKUREE Spin TG', 'バクリースピン TG'],
  ['bakuree-6', 'products/salt/bakuree-spin-6', 'bakuree-spin-6', 'BAKUREE Spin 6', 'バクリースピン 6'],
  ['bakuree-8', 'products/salt/bakuree-spin-8', 'bakuree-spin-8', 'BAKUREE Spin 8', 'バクリースピン 8'],
  ['bakuree-15', 'products/salt/bakuree-spin-15', 'bakuree-spin-15', 'BAKUREE Spin 15', 'バクリースピン 15'],
  ['bakuree-20', 'products/salt/bakuree-spin-20', 'bakuree-spin-20', 'BAKUREE Spin 20', 'バクリースピン 20'],
  ['bakuree-30', 'products/salt/bakuree-spin-30', 'bakuree-spin-30', 'BAKUREE Spin 30', 'バクリースピン 30'],
  ['vibe33', 'products/salt/shiriten-vibe-33', 'shiriten-vibe-33', 'shiriten VIBE 33', 'シリテンバイブ 33'],
  ['vibe43', 'products/salt/shiriten-vibe43', 'shiriten-vibe-43', 'shiriten VIBE 43', 'シリテンバイブ 43'],
  ['jig30', 'products/salt/shiriten-jig-30', 'shiriten-jig-30', 'shiriten JIG 30', 'シリテンジグ 30'],
  ['jig40', 'products/salt/shiriten-jig-40', 'shiriten-jig-40', 'shiriten JIG 40', 'シリテンジグ 40'],
  ['jig60', 'products/salt/shiriten-jig-60', 'shiriten-jig-60', 'shiriten JIG 60', 'シリテンジグ 60'],
  ['jig220', 'gallery/shiriten-jig-220-emperor', 'shiriten-jig-220-emperor', 'shiriten JIG 220 Emperor', 'シリテンジグ 220 エンペラー'],
  ['ebeech48', 'products/salt/ebeech48', 'shiriten-ebeech-48', 'shiriten EBEECH 48', 'シリテン エビーチ 48'],
  ['shiriten100', 'products/salt/shiriten100', 'shiriten-100', 'shiriten 100', 'シリテン 100'],
];
gravarFabricante({ id: 'madness', name: 'MADNESS', nameJa: 'マッドネス', website: 'https://www.madness.co.jp/' });
for (const [arq, caminho, slug, name, nameJa] of MODELOS) {
  const L = texto(fs.readFileSync(path.join(RAW, 'mad-' + arq), 'utf8'), { img: true }).normalize('NFKC').split('\n').map(s => s.trim()).filter(Boolean);
  const iMain = L.findIndex(l => /^\[IMG \S*(main|_m)\S*\.(png|jpg)\]$/.test(l));
  const iSize = L.findIndex(l => /^SIZE /.test(l));
  const iIni = L.findIndex((l, k) => k > iMain && !l.startsWith('[IMG') && l !== '×');
  const iFimDesc = L.findIndex((l, k) => k > iIni && (/^SIZE /.test(l) || /^(NORMAL|BASS color)/i.test(l)));
  const desc = L.slice(iIni, iFimDesc < 0 ? iSize : iFimDesc).join('\n');
  // blocos: cada "SIZE ..." abre um bloco; cores seguem até o próximo SIZE
  const blocos = [];
  L.forEach((l, k) => { if (/^SIZE /.test(l)) blocos.push({ spec: l, titulo: L.slice(Math.max(0, k - 2), k).filter(x => /^(NORMAL|BASS|銀粉カラー|[A-Za-z ]*color|.*カラー)/i.test(x)).join(' '), cores: [], ini: k }); });
  blocos.forEach((b, bi) => { const fim = blocos[bi + 1]?.ini ?? L.length;
    for (let k = b.ini + 1; k < fim; k++) { const m = L[k].match(/^\[IMG (\S+)\] ([A-Z]*#\d+)(?: (.+))?$/); if (!m) continue; const nome = m[3] || (L[k + 1] && !L[k + 1].startsWith('[IMG') ? L[k + 1] : null); if (nome && !b.cores.some(c => c.code === m[2])) b.cores.push({ code: m[2], nameJa: nome, image: m[1] }); } });
  const sizes = [], colors = []; const extraPreco = [];
  const TITULO2 = { 'bakuree-spin-6': 'BASS color', 'shiriten-100': 'SY（銀粉）' };
  blocos.forEach((b, bi) => {
    const peso = +(b.spec.match(/WEIGHT ([\d.]+)g/) || [])[1];
    const cm = b.spec.match(/SIZE ([\d.]+)(mm|cm)/); const len = cm ? Math.round(+cm[1] * (cm[2] === 'cm' ? 10 : 1)) : null;
    const preco = +((b.spec.match(/PRICE ¥([\d,]+)/) || [])[1] || '0').replace(/,/g, '') || null;
    if (!sizes.some(s => s.weightG === peso)) sizes.push({ weightG: peso, lengthMm: len, priceJpy: preco }); else if (preco) extraPreco.push(`${TITULO2[slug] || 'ブロック' + (bi + 1)}の価格：¥${preco.toLocaleString('en-US')}`);
    const pre = bi === 0 ? '' : String.fromCharCode(65 + bi) + '-';
    for (const c of b.cores) colors.push({ code: pre + c.code.replace('#', ''), nameJa: c.nameJa, image: c.image, weightsG: [peso], tags: bi > 0 && TITULO2[slug] ? [TITULO2[slug]] : [] });
  });
  const hooks = blocos.map(b => (b.spec.match(/HOOKS (.+?)(?: MATERIAL| LOT| PRICE)/) || [])[1]).filter(Boolean);
  const mat = (blocos[0].spec.match(/MATERIAL (.+?) PRICE/) || [])[1];
  const norm = h => h.replace(/\s+/g, '').replace(/デゴイ/, 'デコイ');
  const features = [...new Map(hooks.map(h => [norm(h), h])).values()].map(h => 'フック：' + h).concat(mat ? ['素材：' + mat] : [], extraPreco, ['価格は税込']);
  await gravarModelo({ fab: 'madness', slug, name, nameJa, url: 'https://www.madness.co.jp/' + caminho, sizes, colors, description: desc, features,
    galeria: iMain >= 0 ? [L[iMain].match(/^\[IMG (\S+)\]$/)[1]] : [] });
}
