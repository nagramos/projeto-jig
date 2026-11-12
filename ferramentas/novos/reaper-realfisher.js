// Pacote GPT de 2026-11-12 (JP + EUA): Reaper Slow Pitch (US, Shopify) e Real Fisher (JP, site estático). Só pesos ≤ 60 g.
//   Reaper: Bomber Jigs (60 g), Micro "Bomber" Jigs (10 e 20 g), Rocker Jig (10 g), Micro Jig 15 g, Strafe Jig (60 g).
//   Real Fisher: Ebi Jig (40 e 60 g; a linha vai a 200 g) , Ika Raba e Ebi Raba (45 e 60 g; os cartazes oficiais listam 45 a 200 g). Fora: Urume Jig (150 g+), Ajigo Slow (a loja só tem 80 g+),
//   Flowful Works (jighead com softbait), Peace☆Craft (iscas de madeira), [FISH]rx (soft plastics e bladed jig), Reaper NSP stickbait.
// Rodar:  node ferramentas/novos/reaper-realfisher.js   (pode ser repetido)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, RAIZ, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const marca = (f, extra) => { gravarFabricante(f); const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  Object.assign(d, { country: f.country, countrySource: 'declarada', manufacturingCountry: null, ...extra, links: { website: f.website } }); gravarJson(a, d); };
const tx = s => (s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const W = s => { const m = String(s || '').match(/(\d+(?:\.\d+)?)\s*g\b/i); return m ? parseFloat(m[1]) : null; };

// ---------- Reaper Slow Pitch (US) ----------
marca({ id: 'reaper-slow-pitch', name: 'Reaper Slow Pitch', country: 'US', website: 'https://reaperslowpitch.com/', summary: 'Marca de slow pitch jigs de Long Beach (Califórnia), voltada à pesca costeira do sul da Califórnia, com loja própria. A fabricação nos EUA não está comprovada.', history: '' },
  { logo: '/images/manufacturers/reaper-slow-pitch/logo.png', logoBg: 'light', logoSource: 'Site oficial da marca', headquarters: 'Long Beach, Califórnia, EUA' });
const H = 'reaperslowpitch.com'; const lista = (await baixar(`https://${H}/products.json?limit=250`).then(JSON.parse)).products;
/** spec: handle; extrair(v, p) -> { w, cor } ou null */
async function reaper(slug, name, handle, extrair, pt) {
  const p = lista.find(x => x.handle === handle); if (!p) { console.log('   ? sem produto', handle); return; }
  const itens = [];
  for (const v of p.variants) { const r = extrair(v, p); if (!r || !r.w || r.w > 60) continue;
    itens.push({ ...r, img: v.featured_image?.src || p.images.find(i => i.id === v.image_id)?.src || p.images[0]?.src }); }
  if (!itens.length) { console.log('   (sem ≤60 g)', slug); return; }
  const pesos = [...new Set(itens.map(x => x.w))].sort((a, b) => a - b);
  const porCor = new Map(); for (const x of itens) { const k = x.cor.toLowerCase(); if (!porCor.has(k)) porCor.set(k, { name: x.cor, weightsG: [], image: x.img }); const c = porCor.get(k); c.weightsG.push(x.w); if (!c.image) c.image = x.img; }
  const colors = [...porCor.values()].map((c, i) => ({ code: String(i + 1).padStart(2, '0'), name: c.name, nameJa: null, weightsG: [...new Set(c.weightsG)].sort((a, b) => a - b), image: c.image }));
  const usadas = new Set(colors.map(c => c.image)); const galeria = p.images.map(i => i.src).filter(s => !usadas.has(s)).slice(0, 3);
  await gravarModelo({ fab: 'reaper-slow-pitch', slug, name, url: `https://${H}/products/${p.handle}`, urls: [], sizes: pesos.map(weightG => ({ weightG })), colors, galeria, description: '', features: [] });
  const a = path.join(DATA, 'jigs', 'reaper-slow-pitch', slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: tx(p.body_html).slice(0, 500), pt: `${pt} Cadastrado só no(s) peso(s) até 60 g: ${pesos.join(', ')} g (a linha pode ter pesos maiores).` }; gravarJson(a, j); await pausa(300);
}
await reaper('bomber-jigs', 'Bomber Jigs', 'bomber-jigs', v => v.option1 === '60g' ? { w: 60, cor: v.option2 } : null, 'Jig de slow pitch para a costa da Califórnia. Os de 10 e 20 g têm ficha própria (Micro Bomber).');
await reaper('micro-bomber-jigs', 'Micro "Bomber" Jigs', '20g-bomber', v => ({ w: W(v.option2), cor: v.option1 }), 'Versão micro do Bomber, em 10 e 20 g (o de 10 g só com anzóis na parte de cima).');
await reaper('rocker-jig', 'Rocker Jig', 'rocker-jig', v => v.option1 === '10g' ? { w: 10, cor: v.option2 } : null, 'Jig de queda rápida e muita vibração; a versão de 10 g foi lançada na PCS 2026.');
await reaper('micro-jig-15g', 'Micro Jig 15 g', 'micro-reaper', v => ({ w: 15, cor: String(v.option1).replace(/^15g\s*\/\s*/i, '').replace(/\s*15g$/i, '').trim() }), 'Primeiro micro jig da Reaper, em perfil slow pitch compacto.');
await reaper('strafe-jig', 'Strafe Jig', 'reaper-nsp-strafe-jig', v => ({ w: W(v.option1), cor: 'Único' }), 'Jig slim para arremesso longo e queda ondulante na vertical.');

// ---------- Real Fisher (JP) ----------
marca({ id: 'real-fisher', name: 'REAL FISHER', country: 'JP', website: 'https://real-fisher.com/', summary: 'Marca de iscas de um barco de pesca esportiva de Imari (Saga), que cria jigs e tai rubbers a partir da experiência a bordo. A fabricação no Japão não está comprovada.', history: '' },
  { logo: '/images/manufacturers/real-fisher/logo.png', logoBg: 'dark', logoSource: 'Site oficial da marca', headquarters: 'Imari, Saga, Japão' });
const CORES = [['Okiami Silver', 'オキアミシルバー'], ['Ise Ebi Black Glow', 'イセエビブラックグロー'], ['Aka Ebi Pink Glow', 'アカエビピンクグロー'], ['Midokin Aka Ebi Glow', 'ミドキンアカエビグロー'], ['Sarasa Ebi Red', 'サラサエビレッド'], ['Botan Ebi Orange', 'ボタンエビオレンジ'], ['Semi Ebi Brown', 'セミエビブラウン'], ['Kuruma Ebi Glow', 'クルマエビグロー']];
await gravarModelo({
  fab: 'real-fisher', slug: 'ebi-jig', name: 'Ebi Jig', nameJa: '海老ジグ', url: 'https://real-fisher.com/lure.html', urls: ['https://www.lurenewsr.com/454799/'],
  sizes: [{ weightG: 40 }, { weightG: 60 }], galeria: [],
  colors: CORES.map(([name, nameJa], i) => ({ code: String(i + 1).padStart(2, '0'), name, nameJa, weightsG: [40, 60], image: path.join(RAIZ, 'ferramentas/brutos/real-fisher/cores', String(i + 1).padStart(2, '0') + '.png') })),
  description: '', features: [],
});
const a = path.join(DATA, 'jigs', 'real-fisher', 'ebi-jig.json'); const j = lerJson(a);
j.description = { ja: '', en: '', pt: 'Metal jig com forma realista de camarão (ebi), lançado em abril de 2026, com glow e keimura em todas as cores. Serve para jigging, SLJ e light jigging, para robalos, pargos e peixes de fundo. Cadastrado só nos pesos até 60 g (40 e 60 g); a linha vai a 200 g. Os nomes das cores são transliterados do japonês. As fotos das cores são recortes do cartaz oficial do modelo.' };
for (const c of j.colors) c.sourceImage = 'https://real-fisher.com/lure/image53.jpg'; gravarJson(a, j);

// Ika Raba (烏賊ラバ): híbrido tairaba/inchiku com saia de lula. O cartaz oficial (lure/image4.jpg) lista os pesos 45, 60, 80, 100, 120, 150 e 200 g; tamanho S (45 a 80 g) tem as 10 cores.
const IKA = [['Full Silver', 'フルシルバー'], ['Midokin', 'ミドキン'], ['Akakin', 'アカキン'], ['Burupin', 'ブルピン'], ['Keimura Aori Glow', 'ケイムラアオリグロー'], ['Keimura Kensaki Glow', 'ケイムラケンサキグロー'],
  ['Keimura Purple Glow', 'ケイムラパープルグロー'], ['Ghost Orange', 'ゴーストオレンジ'], ['Zebra Red', 'ゼブラレッド'], ['Zebra Orange', 'ゼブラオレンジ']];
await gravarModelo({
  fab: 'real-fisher', slug: 'ika-raba', name: 'Ika Raba', nameJa: '烏賊ラバ', url: 'https://real-fisher.com/lure.html', urls: [],
  sizes: [{ weightG: 45 }, { weightG: 60 }], galeria: [],
  colors: IKA.map(([name, nameJa], i) => ({ code: String(i + 1).padStart(2, '0'), name, nameJa, weightsG: [45, 60], image: path.join(RAIZ, 'ferramentas/brutos/real-fisher/ika-raba', String(i + 1).padStart(2, '0') + '.png') })),
  description: '', features: [],
});
const b = path.join(DATA, 'jigs', 'real-fisher', 'ika-raba.json'); const k = lerJson(b);
k.description = { ja: '', en: '', pt: 'Híbrido de tai rubber e inchiku com saia imitando lula, de rolamento e queda marcados, para pargos e peixes de fundo. Cadastrado só nos pesos até 60 g (45 e 60 g); o cartaz oficial lista de 45 a 200 g. Os nomes das cores são transliterados do japonês e as fotos são recortes do cartaz oficial do modelo.' };
for (const c of k.colors) c.sourceImage = 'https://real-fisher.com/lure/image4.jpg'; gravarJson(b, k);

// Ebi Raba (海老ラバ): tairaba com saia imitando camarão; cartaz oficial (lure/image71.jpg) lista 45, 60, 80, 100, 120, 150 e 200 g e 12 cores.
const EBIR = [['Full Silver', 'フルシルバー'], ['Midokin', 'ミドキン'], ['Akakin', 'アカキン'], ['Orange', 'オレンジ'], ['Keimura Aka Ebi', 'ケイムラアカエビ'], ['Keimura Kuruma Ebi', 'ケイムラクルマエビ'],
  ['Ise Ebi Black', 'イセエビブラック'], ['Purple Kuruma Ebi', 'パープルクルマエビ'], ['Keimura Ama Ebi Glow', 'ケイムラアマエビグロー'], ['Keimura Botan Ebi Glow', 'ケイムラボタンエビグロー'], ['Aka Ebi Pink Glow', 'アカエビピンクグロー'], ['Chart Kuruma Ebi Glow', 'チャートクルマエビグロー']];
await gravarModelo({
  fab: 'real-fisher', slug: 'ebi-raba', name: 'Ebi Raba', nameJa: '海老ラバ', url: 'https://real-fisher.com/lure.html', urls: [],
  sizes: [{ weightG: 45 }, { weightG: 60 }], galeria: [],
  colors: EBIR.map(([name, nameJa], i) => ({ code: String(i + 1).padStart(2, '0'), name, nameJa, weightsG: [45, 60], image: path.join(RAIZ, 'ferramentas/brutos/real-fisher/ebi-raba', String(i + 1).padStart(2, '0') + '.png') })),
  description: '', features: [],
});
const e = path.join(DATA, 'jigs', 'real-fisher', 'ebi-raba.json'); const r = lerJson(e);
r.description = { ja: '', en: '', pt: 'Tai rubber com saia imitando camarão, de uso tanto como tairaba quanto como tenya, para pargos e peixes de fundo. Cadastrado só nos pesos até 60 g (45 e 60 g); o cartaz oficial lista de 45 a 200 g. Os nomes das cores são transliterados do japonês e as fotos são recortes do cartaz oficial do modelo.' };
for (const c of r.colors) c.sourceImage = 'https://real-fisher.com/lure/image71.jpg'; gravarJson(e, r);
