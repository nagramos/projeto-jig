// NOEBY (Weihai, CN): páginas de produto do catálogo oficial (noebycn.com). Só jigs metálicos com peso ≤ 60 g (kabura/rubber fora).
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const H = 'https://www.noebycn.com';
gravarFabricante({ id: 'noeby', name: 'NOEBY', nameJa: null, country: 'CN', website: H + '/',
  summary: 'Marca chinesa de iscas duras, jigs e varas, com sede em Weihai (Shandong). A origem está no site oficial; o local de fabricação de cada modelo não está confirmado.', history: '' });
{ const a = path.join(DATA, 'manufacturers/noeby.json'); const d = lerJson(a);
  Object.assign(d, { country: 'CN', countrySource: 'declarada', manufacturingCountry: null, headquarters: 'Weihai, Shandong, China', logo: '/images/manufacturers/noeby/logo.png', logoBg: 'light', logoSource: 'Site oficial da marca' }); gravarJson(a, d); }

const PAGINAS = [200, 206, 208, 209, 210, 214, 215, 217, 219, 220, 221];
const lim = s => s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const nomes = new Set();
for (const n of PAGINAS) {
  const h = await baixar(`${H}/${n}.html`); await pausa(500);
  const ini = h.indexOf('<h1'); const corpo = h.slice(ini);
  const t = lim(corpo.slice(0, corpo.indexOf('</h1>') + 5));
  const bloco = lim(corpo.slice(corpo.indexOf('Key Information') - 900, corpo.indexOf('Related Products')));
  const cod = (bloco.match(/Metal Jig\s+(\d{4}N)|Model:?\s*(\d{4}N)/) || [])[1] || (bloco.match(/\b(\d{4}N)\b/) || [])[1] || '';
  const compr = ((bloco.match(/Length\s+((?:\d+\s*mm\s*)+)/) || [])[1] || '').match(/\d+/g)?.map(Number) || [];
  const pesos = ((bloco.match(/Weight\s+((?:\d+\s*g\s*)+)/) || [])[1] || '').match(/\d+/g)?.map(Number) || [];
  const corRaw = (bloco.match(/(?:COLOR|LINE UP)\s+(.*)$/) || [])[1] || '';
  const cores = corRaw.split(/\s+/).filter(x => /^[A-Za-z]*\d+[A-Za-z]*$/.test(x));
  const descr = (bloco.match(new RegExp(cod + '\\s+(.*?)\\s+Key Information')) || [])[1] || '';
  let base = t.replace(/\b\d+\s*g(?:\s*[-–]\s*\d+\s*g)?\b/gi, '').replace(/\s+/g, ' ').trim();
  let nome = base; if (nomes.has(nome)) nome = `${base} ${cod || compr.join('-') + ' mm'}`.trim(); nomes.add(nome);
  const imgs = [...new Set([...corpo.matchAll(/(?:data-src|src)="(\/\/vhost[^"]*?\/data\/thumb\/res\/[^"]*?)_(?:800x800|820x820)\.webp[^"]*"/g)].map(m => m[1]))].map(u => 'https:' + u + '_800x800.webp');
  const mx = Math.max(...pesos, 0);
  const ok = pesos.filter(w => w <= 60); if (!ok.length) { console.log('fora (>60 g):', t); continue; }
  const sizes = ok.map(w => ({ weightG: w, lengthMm: compr[pesos.indexOf(w)] ?? null }));
  const slug = nome.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  await gravarModelo({ fab: 'noeby', slug, name: nome, url: `${H}/${n}.html`, sizes, colors: cores.map((c, i) => ({ code: c, name: c, nameJa: null, weightsG: ok, image: null })), galeria: imgs.slice(0, 8), description: '', features: [] });
  const f = path.join(DATA, 'jigs/noeby', slug + '.json'); const j = lerJson(f);
  j.description = { ja: '', en: descr, pt: `Jig metálico da NOEBY${cod ? ` (código ${cod})` : ""}, cadastrado de ${ok[0]} a ${ok[ok.length - 1]} g${mx > 60 ? ' (a linha tem também pesos maiores, não cadastrados)' : ''}. As cores são listadas pelo código do fabricante.` };
  gravarJson(f, j);
}
