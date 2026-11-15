// issei / Umitaro (nov/2026): revisão do que já havia + novos, guiado pelos CSVs do dono (modelos_resumo, imagens_oficiais, variantes).
// - Neko Metal: junta a página padrão (20–60 g, 57250) à micro (1,2–7 g, 49504) numa ficha só.
// - Novos: Neko Metal Manma Iwashi (colaboração Little Jack, 45 g) e Neko Metal TG Kotubu (40/50 g; 65 e 80 g ficam fora do limite).
// - Corrige: comprimentos do Biwamasu SP (81/88/93) e do Tachiuo SP 60 g (93), JAN de todas as cores, descrições em PT.
// As fichas novas e a página 57250 foram lidas pelo leitor (ferramentas/leitores/issei.js). Rodar depois de: npm run ler -- issei <slug temporário>.
import fs from 'node:fs';
import path from 'node:path';
import { DATA, PUBLIC, lerJson, gravarJson } from '../lib/comum.js';
const dj = s => path.join(DATA, 'jigs/issei', s + '.json');
const img = s => path.join(PUBLIC, 'images/jigs/issei', s);

// ---------- Neko Metal: une 20–60 g ----------
if (fs.existsSync(dj('neko57250'))) { const a = lerJson(dj('neko-metal')), b = lerJson(dj('neko57250'));
  const num = c => String(parseInt(c.code, 10));
  for (const s of b.sizes) if (!a.sizes.some(x => x.weightG === s.weightG)) a.sizes.push(s);
  a.sizes.sort((x, y) => x.weightG - y.weightG);
  for (const c of b.colors) {
    const ex = a.colors.find(x => num(x) === num(c));
    if (ex) ex.weightsG = [...new Set([...ex.weightsG, ...c.weightsG])].sort((x, y) => x - y);
    else { const nome = path.basename(c.image); fs.mkdirSync(img('neko-metal'), { recursive: true }); fs.copyFileSync(path.join(PUBLIC, c.image), path.join(img('neko-metal'), nome)); c.image = '/images/jigs/issei/neko-metal/' + nome; a.colors.push(c); }
  }
  a.colors.sort((x, y) => parseInt(x.code, 10) - parseInt(y.code, 10));
  a.links.additional = [...new Set([...(a.links.additional || []), 'https://issei.tv/umitaro/57250.html'])];
  a.description.pt = 'O Neko Metal ("gato de metal") da Umitaro (issei) é um metal jig de corpo reversível: pode ficar mais pesado na cabeça ou no rabo, o que muda a queda e a ação. Cobre da pesca leve (SLJ, microjig de 1,2 a 7 g) ao jig de uso geral de 20 a 60 g, de molhe e barco. Aqui estão as duas páginas oficiais juntas: a micro (1,2, 2, 3, 5 e 7 g) e a padrão (20, 30, 40, 50 e 60 g). Anzol na frente e atrás.';
  gravarJson(dj('neko-metal'), a);
  fs.rmSync(dj('neko57250')); fs.rmSync(img('neko57250'), { recursive: true, force: true }); }

// ---------- Neko Metal Manma Iwashi ----------
{ const j = lerJson(dj('neko-metal-manma-iwashi'));
  j.description = { ja: '', pt: 'Edição em colaboração entre a Umitaro e a Little Jack, de 45 g: uma face traz uma sardinha hiper-realista e a outra mantém a geometria do Neko Metal, para uma queda e uma ação que se leem como a presa de verdade. Casting jig / shore slow jig, com um anzol na frente e outro atrás. Oito cores de sardinha (UV, glow, cromada e a "Ohashi Rainbow").' };
  j.links.additional = []; j.status = 'extracted'; gravarJson(dj('neko-metal-manma-iwashi'), j); }

// ---------- Neko Metal TG Kotubu (só 40 e 50 g) ----------
{ const j = lerJson(dj('neko-metal-tg-kotubu'));
  j.sizes = j.sizes.filter(s => s.weightG <= 60);
  const fora = j.colors.filter(c => !c.weightsG.some(w => w <= 60) || ['54', '69'].includes(String(parseInt(c.code, 10))));
  for (const c of fora) if (c.image) fs.rmSync(path.join(PUBLIC, c.image), { force: true });
  j.colors = j.colors.filter(c => !fora.includes(c)); for (const c of j.colors) c.weightsG = c.weightsG.filter(w => w <= 60);
  j.description.pt = 'Versão em tungstênio do Neko Metal, mantendo as proporções mas com cerca de o dobro da espessura: corpo pequeno e "rechonchudo" que, pela alta densidade do tungstênio, chega rápido à faixa de profundidade. Na queda o corpo vira de lado e empurra bastante água; mesmo pequeno, chama o peixe quando não há sinal no sonar nem correnteza. Vendido sem anzol (nenhum incluído), pode ser adaptado com blade, mas não é blade jig de fábrica. Só os 40 e 50 g entram aqui; os modelos de 65 g e 80 g da linha ficam acima de 60 g. Disponível só na loja oficial da issei (shop.issei.tv).';
  j.links.whereToBuy = j.links.whereToBuy || []; j.status = 'extracted'; gravarJson(dj('neko-metal-tg-kotubu'), j); }

// ---------- Comprimentos ----------
const comp = (s, map) => { const j = lerJson(dj(s)); for (const x of j.sizes) if (map[x.weightG]) x.lengthMm = map[x.weightG]; gravarJson(dj(s), j); };
comp('neko-metal-biwamasu-sp', { 40: 81, 50: 88, 60: 93 });
comp('neko-metal-tachiuo-sp', { 60: 93 });

// ---------- Descrições PT dos já existentes ----------
const pt = (s, t) => { const j = lerJson(dj(s)); j.description.pt = t; gravarJson(dj(s), j); };
pt('ame-jig', 'Micro casting jig de 2026 (3, 5 e 7 g), versão leve de água salgada do Speed Sardine Jig. Corpo de ação reversível e um anzol de fábrica; 10 cores. Para pesca leve de costa.');
pt('speed-sardine-jig', 'Casting jig de costa baseado no Neko Metal, com corpo mais estreito e design reversível. 20 a 60 g, com anzol na frente e atrás. A de 20 g não tem as cores 056, 065 e 066; a de 60 g não tem 065 e 066.');
pt('speed-sardine-sakana-sakana-spin-high-speed-tune', 'Blade jig de blade curto para recolhimento rápido, voltado a sawara e sagoshi; um anzol traseiro com blade #2. 30, 40, 50 e 60 g. Não confundir com o Sakana Sakana Spin original (blade willow leaf, recolhimento normal).');
pt('sakana-sakana-spin', 'Tailspin / blade jig original da Umitaro, com blade em folha de salgueiro (willow leaf) na traseira e voltado ao recolhimento regular; 20, 30 e 40 g. Um triplo no ventre e um anzol simples traseiro com blade.');
pt('neko-metal-biwamasu-sp', 'Edição de cores do Neko Metal padrão para biwamasu (salmão do lago Biwa), 40 a 60 g. No lago Biwa a regra manda usar só um anzol simples por isca. Mesma forma do Neko Metal; só as 3 cores especiais (046, 047, 048).');
pt('neko-metal-tachiuo-sp', 'Edição de cores do Neko Metal para tachiuo (peixe-espada). A ficha reúne a linha de 60 a 210 g; a foto oficial de capa mostra um jig de peso maior (120 g), então não representa necessariamente o de 60 g. Para o de 60 g há só duas cores publicadas (031 e 063).');

// ---------- JAN por cor (ordem crescente de peso) ----------
const csvPath = process.argv[2];
if (csvPath) {
  const linhas = fs.readFileSync(csvPath, 'utf8').replace(/^﻿/, '').split(/\r?\n/).filter(Boolean);
  const cab = parse(linhas[0]); const ix = n => cab.indexOf(n);
  const map = { '70074_amejig': 'ame-jig', '66910_speed': 'speed-sardine-jig', '68809_hst': 'speed-sardine-sakana-sakana-spin-high-speed-tune', '57250_neko': 'neko-metal', '49504_neko_micro': 'neko-metal', '59448_biwa': 'neko-metal-biwamasu-sp', '60794_tachi': 'neko-metal-tachiuo-sp', '54273_sakana': 'sakana-sakana-spin', '70033_manma': 'neko-metal-manma-iwashi', '69139_kotubu': 'neko-metal-tg-kotubu' };
  const jans = {};
  for (const l of linhas.slice(1)) { const r = parse(l); const s = map[r[ix('id_modelo_canonico')]]; const jan = r[ix('jan_ean13')]; if (!s || !jan) continue;
    const c = String(parseInt(r[ix('codigo_cor_original')], 10)); ((jans[s] ||= {})[c] ||= []).push([parseFloat(r[ix('peso_g')]), jan]); }
  for (const [s, cs] of Object.entries(jans)) { const j = lerJson(dj(s)); for (const c of j.colors) { const l = cs[String(parseInt(c.code, 10))]; if (l) c.jan = [...new Set(l.sort((a, b) => a[0] - b[0]).map(x => x[1]))]; } gravarJson(dj(s), j); }
}
function parse(l) { const o = []; let cur = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { o.push(cur); cur = ''; } else cur += ch; } o.push(cur); return o; }

// ---------- Neko Metal: nome em japonês e foto de destaque oficial (capa da página padrão) ----------
{ const { baixar } = await import('../lib/comum.js'); const sharp = (await import('sharp')).default;
  const j = lerJson(dj('neko-metal')); j.nameJa = '海太郎 ネコメタル';
  const buf = await baixar('https://issei.tv/wordpress/wp-content/uploads/2022/11/4e0f44d6a8f6b923927b40a28fc188db.jpg', { binario: true });
  fs.mkdirSync(img('neko-metal'), { recursive: true });
  await sharp(buf).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(img('neko-metal'), 'g01.webp'));
  j.images = { main: '/images/jigs/issei/neko-metal/g01.webp', gallery: [] }; gravarJson(dj('neko-metal'), j); }
