// China, lote 1: JIGGING PRO (Weihai) e PROBEROS (Yiwu), lojas Shopify lidas pelo JSON público.
// Regras: só pesos ≤ 60 g; só jigs metálicos (fora: jig head, spoon, saia/rubber/kabura/tairaba, VIB); país = origem da marca.
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const J = async u => JSON.parse(await baixar(u));
const tx = s => (s || '').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'").replace(/\s+/g, ' ').trim();
const EXCLUI = /spoon|\bvib\b/i; // spoons e VIB ficam de fora; jigs com saia, kabura, tairaba e jig head com saia entram (pedido do dono)
const MARCAS = [
  { id: 'jigging-pro', name: 'Jigging Pro', host: 'https://jiggingpro.com', colecao: 'metal-jig', cidade: 'Weihai, Shandong', logoBg: 'light',
    summary: 'Marca chinesa de jigs metálicos (slow, casting, speed e micro), criada em Weihai (Shandong) segundo o fundador, com loja online própria. Confiança média: a sede jurídica não é explicitada no site.', prova: 'https://jiggingpro.com/pages/about-us' },
  { id: 'proberos', name: 'Proberos', host: 'https://www.proberos.com', colecao: 'jigging-bait', cidade: 'Yiwu, Zhejiang', logoBg: 'dark',
    summary: 'Marca chinesa de iscas e equipamento de pesca com loja própria; a empresa responsável é a Yiwu Songben Fishing Tackle (Yiwu, Zhejiang). Catálogo extenso de jigs para slow pitch, speed e casting.', prova: 'https://www.proberos.com/' },
];
const limpaNome = (t, marca) => t.replace(/jigging\s*pro|jigging\s*rpo|jiggingpro|proberos|jiggingpro/ig, ' ')
  .replace(/\b\d+(?:\.\d+)?\s*g?\s*[-–\/&]\s*\d+(?:\.\d+)?\s*g\b/gi, ' ').replace(/\b\d+(?:\.\d+)?\s*g\b/gi, ' ').replace(/\b\d+\s+weights?\b/gi, ' ')
  .replace(/[|,–-].*$/, ' ').replace(/\s+/g, ' ').trim();
const REGRAS = [[/3D Print Real Scale/i, '3D Print Real Scale'], [/3D Printed Micro/i, '3D Printed Micro Jig'], [/3D Jig Minnow/i, '3D Jig Minnow'], [/D-Slide Jack Eye/i, 'D-Slide Jack Eye'],
  [/Sardine Slider.*(10g 20g)|10g 20g Sardine/i, 'Sardine Slider Micro'], [/Sardine Slider/i, 'Sardine Slider'], [/Sardine Jig/i, 'Sardine Jig'], [/Metal Adict/i, 'Metal Adict'],
  [/Jugulo Shore/i, 'Jugulo Shore'], [/Jugulo Fast Sinking/i, 'Jugulo Fast Sinking'], [/Jugulo Wide/i, 'Jugulo Wide Casting'], [/Slow Blatt Cast UP/i, 'Slow Blatt Cast Up'], [/Slow Blatt Cast Wide/i, 'Slow Blatt Cast Wide'], [/Slow Blatt R/i, 'Slow Blatt R'],
  [/Coltsniper|35g, 45g, 60g, 80g & 100g/i, 'Coltsniper'], [/Long Cast Metal Jig\s+60g 80g/i, 'Long Cast Long Blade'], [/Slim Jig Minnow/i, 'Slim Jig Minnow'], [/Shot Slow Wide/i, 'Shot Slow Wide'], [/S-CAST/i, 'S-Cast'],
  [/Drag Metal Cast/i, 'Drag Metal Cast'], [/Salterwater Metal Jig Slow Fall/i, 'Slow Fall Luminous'], [/Saltwater Vertical Jigging Lure Luminous/i, 'Vertical Luminous'], [/Slow Jigs Sea Fishing/i, 'Slow Jigs'],
  [/Vertical Short Metal Jig/i, 'Vertical Short'], [/Tungsten Jig 40g 60g Fast Sinking/i, 'Tungsten Fast Sinking'], [/Tungsten Jig/i, 'Tungsten Jig'], [/Jigaro/i, 'MJ050 Jigaro'], [/Momo Punch/i, 'Momo Punch'],
  [/Asymmetrical/i, 'Asymmetrical Metal Jig'], [/SFC Rector/i, 'Rector SFC'], [/Rector/i, 'Rector'], [/Theos/i, 'Theos'], [/STAY Jig/i, 'Stay Jig'], [/Idoshi/i, 'Idoshi Jig'], [/KO Zakana/i, 'KO Zakana SL'], [/GUN Jig/i, 'Gun Jig'],
  [/Gekito/i, 'Gekito Jig'], [/BONY/i, 'Bony'], [/\bG2\b/i, 'G2'], [/KOIKA/i, 'Koika Jig'], [/FIRST Jig/i, 'First Jig'], [/Jigpara/i, 'Jigpara'], [/Javelin/i, 'Javelin Jet'], [/Needle Jig/i, 'Needle Jig'], [/Bambluz/i, 'Bambluz'], [/Cranky/i, 'Cranky'], [/Gourd Slider/i, 'Gourd Slider'], [/Slide Stick/i, 'Slide Stick'], [/Slow Flat Fall/i, 'Slow Flat Fall']];
const nomeDe = (t, id) => {
  if (id === 'proberos') { const m = t.replace(/proberos/i, '').trim().match(/^(K?LF\d+)\s+(.*?\b(?:Jigs?|Lures?|Metals?))\b/i); return m ? `${m[1].toUpperCase()} ${m[2]}` : limpaNome(t); }
  for (const [re, n] of REGRAS) if (re.test(t)) return n; return null;
};
const slugDe = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

for (const M of MARCAS) {
  gravarFabricante({ id: M.id, name: M.name, nameJa: null, country: 'CN', website: M.host + '/', summary: M.summary, history: '' });
  const a = path.join(DATA, 'manufacturers', M.id + '.json'); const d = lerJson(a);
  Object.assign(d, { country: 'CN', countrySource: 'declarada', manufacturingCountry: null, headquarters: M.cidade + ', China', logo: `/images/manufacturers/${M.id}/logo.png`, logoBg: M.logoBg, logoSource: 'Site oficial da marca', links: { website: M.host + '/' } });
  gravarJson(a, d);
  const prods = (await J(`${M.host}/collections/${M.colecao}/products.json?limit=250`)).products;
  const usados = new Set(); let n = 0;
  for (const p of prods) {
    if (EXCLUI.test(p.title) || EXCLUI.test(p.handle)) continue;
    // cada variante: cor + peso (+ comprimento "10g/6.1cm")
    const vs = [];
    for (const v of p.variants) {
      const opts = [v.option1, v.option2, v.option3].filter(Boolean);
      const peso = opts.map(o => /^(\d+(?:\.\d+)?)\s*g\b(?:\s*\/\s*(\d+(?:\.\d+)?)\s*(cm|mm))?/i.exec(o.trim())).find(Boolean);
      if (!peso) continue;
      const w = parseFloat(peso[1]); if (w > 60) continue;
      const len = peso[2] ? Math.round(parseFloat(peso[2]) * (peso[3].toLowerCase() === 'cm' ? 10 : 1)) : null;
      const cor = opts.find(o => !/^\d+(?:\.\d+)?\s*g\b/i.test(o.trim()) && !/^(without|with|blank)/i.test(o)) || null;
      const img = v.featured_image?.src || p.images.find(i => i.id === v.image_id)?.src || null;
      vs.push({ w, len, cor, img });
    }
    if (!vs.length) continue;
    const nome = nomeDe(p.title, M.id); if (!nome) { console.log('   ? sem nome:', p.title); continue; }
    let slug = slugDe(nome) || slugDe(p.handle); while (usados.has(slug)) slug += '-2'; usados.add(slug);
    const pesos = [...new Set(vs.map(v => v.w))].sort((x, y) => x - y);
    const sizes = pesos.map(w => ({ weightG: w, lengthMm: vs.find(v => v.w === w && v.len)?.len ?? null }));
    const porCor = new Map();
    for (const v of vs) { const k = v.cor || 'Único'; if (!porCor.has(k)) porCor.set(k, { name: k, weightsG: [], image: v.img }); const c = porCor.get(k); c.weightsG.push(v.w); if (!c.image) c.image = v.img; }
    const cores = [...porCor.values()].map((c, i) => ({ code: String(i + 1).padStart(2, '0'), name: c.name, nameJa: null, weightsG: [...new Set(c.weightsG)].sort((x, y) => x - y), image: c.image }));
    const usadas = new Set(cores.map(c => c.image).filter(Boolean));
    const galeria = p.images.map(i => i.src).filter(s => !usadas.has(s)).slice(0, 3);
    const url = `${M.host}/products/${p.handle}`;
    await gravarModelo({ fab: M.id, slug, name: nome, url, sizes, colors: cores, galeria, description: '', features: [] });
    const f = path.join(DATA, 'jigs', M.id, slug + '.json'); const j = lerJson(f);
    j.description = { ja: '', en: tx(p.body_html).slice(0, 700), pt: `Jig metálico da ${M.name}, cadastrado de ${pesos[0]} a ${pesos[pesos.length - 1]} g (só os pesos até 60 g; a loja pode ter pesos maiores).` };
    j.source = { ...j.source, titleOriginal: p.title }; gravarJson(f, j); n++;
    await pausa(250);
  }
  console.log(`== ${M.name}: ${n} modelos de ${prods.length} produtos`);
}
