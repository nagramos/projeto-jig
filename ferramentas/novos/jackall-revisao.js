// JACKALL (nov/2026): revisão do catálogo + importação dos modelos que faltavam, guiado pelos CSVs do dono.
// Novos (lidos com o leitor jackall): CiAN METALVIB, BIGBACKER Fit VIB, BIGBACKER (80/107/107H.W/128), Fit JIG, BITEBEANS, 107 BURI CUSTOM, SPIN, NANOVIB, NANODROP, CUT BACKER.
// Fora: Jettrow Metal Buddy (sem peso publicado), Falltrick Sakuramasu SP (isca sinking com lastro), Sabull Swingreaper (híbrida com cauda soft), Rikushiki Anchovy Missile (plástico ABS).
// Rodar: node ferramentas/novos/jackall-revisao.js <modelos_resumo.csv> <variantes.csv>
import fs from 'node:fs';
import path from 'node:path';
import { DATA, PUBLIC, lerJson, gravarJson } from '../lib/comum.js';
const [resumoCsv, varCsv] = process.argv.slice(2);
const dj = s => path.join(DATA, 'jigs/jackall', s + '.json');
function csv(f) { const t = fs.readFileSync(f, 'utf8').replace(/^﻿/, ''); const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < t.length; i++) { const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true; else if (ch === ',') { row.push(cur); cur = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; row.push(cur); if (row.some(x => x)) rows.push(row); row = []; cur = ''; } else cur += ch; }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  const [h, ...r] = rows; return r.map(x => Object.fromEntries(h.map((k, i) => [k, x[i] ?? '']))); }
const norm = s => String(s || '').normalize('NFKC').replace(/\s*\/\s*/g, '/').replace(/\s+/g, '').replace(/[＆&]/g, '&');
const resumo = csv(resumoCsv), vars = csv(varCsv);
const slugDe = u => u.replace(/\/$/, '').split('/').pop();
const mapa = {}; for (const f of fs.readdirSync(path.join(DATA, 'jigs/jackall'))) { const j = lerJson(path.join(DATA, 'jigs/jackall', f)); mapa[slugDe(j.links.manufacturer)] = j.slug; }

// ---------- correções nos novos ----------
{ const s = 'cian-metal-vib', j = lerJson(dj(s)); j.sizes = j.sizes.filter(x => x.weightG <= 60); for (const c of j.colors) c.weightsG = c.weightsG.filter(w => w <= 60); gravarJson(dj(s), j); }
{ const s = 'bigbacker', j = lerJson(dj(s)); // cores por versão: só as que a lista confirma (a página tem 24; a lista traz 14 com o peso de cada uma)
  const w = {}; for (const r of vars.filter(r => r.id_modelo === 'bigbackermetal')) (w[norm(r.cor_nome_original_japones)] ||= new Set()).add(parseFloat(r.peso_g));
  const antes = j.colors.length; j.colors = j.colors.filter(c => w[norm(c.nameJa)]); for (const c of j.colors) c.weightsG = [...w[norm(c.nameJa)]].sort((a, b) => a - b);
  console.log(`bigbacker: ${antes} → ${j.colors.length} cores (faltam na página: ${Object.keys(w).filter(k => !j.colors.some(c => norm(c.nameJa) === k)).join(', ') || 'nenhuma'})`);
  gravarJson(dj(s), j); }
{ const s = 'nanodrop', j = lerJson(dj(s)); const fora = j.colors.filter(c => /スペアー/.test(c.nameJa));
  for (const c of fora) if (c.image) fs.rmSync(path.join(PUBLIC, c.image), { force: true }); j.colors = j.colors.filter(c => !fora.includes(c)); gravarJson(dj(s), j); }

// ---------- JAN por cor e descrição PT ----------
const info = Object.fromEntries(resumo.map(r => [r.id_modelo, r]));
for (const [mid, r] of Object.entries(info)) {
  const slug = mapa[mid] ?? mapa[slugDe(r.url_pagina_japonesa)]; if (!slug || !fs.existsSync(dj(slug))) continue;
  const j = lerJson(dj(slug)); const rs = vars.filter(x => x.id_modelo === mid);
  for (const c of j.colors) { const l = rs.filter(x => norm(x.cor_nome_original_japones) === norm(c.nameJa) && x.jan_ean13).map(x => [parseFloat(x.peso_g), x.jan_ean13]).sort((a, b) => a[0] - b[0]);
    if (l.length) c.jan = [...new Set(l.map(x => x[1]))]; }
  if (!j.description.pt && r.descricao_pt_br) j.description.pt = r.descricao_pt_br.replace(/;/g, ',').replace(/\s*\.?$/, '.') + (r.tecnicas ? ` Técnica: ${r.tecnicas}.` : '');
  gravarJson(dj(slug), j);
}

// ---------- 2ª rodada (dono liberou os quatro que estavam "revisar/excluir") ----------
const pt2 = { 'jettrow-metal-buddy': 'Isca micro de placa de aço inoxidável de 0,6 mm de espessura para o sistema Jettrow (rig do Jettrow), terceira da série "Buddy". Muito fina, tem giro rápido e flashing forte pelo banho metálico, a de maior poder de atração da série para varrer área com microbait. A página oficial não publica o peso, por isso a ficha fica sem peso nominal. Entrou por decisão do dono (isca metálica fora do padrão de metal jig).',
  'bigbacker-falltrick-sakuramasu-special': 'Isca de nado com lastro moldado no ventre (sinking), 84 mm e 25,5 g com anzóis, voltada ao sakuramasu (salmão-cereja) no surf de Hokkaido. O centro de gravidade baixo dá voo estável e muito alcance; na recolhida simples nada de forma natural e, com a linha frouxa, cai em "shimmy". Entrou por decisão do dono (isca com lastro, fora do padrão de metal jig).',
  'sabull-swingreaper': 'Isca híbrida para surf: cabeça de metal com cauda mole e flexível (curl), 20, 30 e 40 g. Entrega a vibração fina e suave de um worm com o alcance de um jig, para o "finesse" em áreas distantes onde o worm não chega. Entrou por decisão do dono (híbrida metal + soft, fora do padrão de metal jig).',
  'rikushiki-anchovy-missile': 'Isca de "estilo terrestre" para tachiuo de costa (shore), 120 mm e 21, 28 ou 35 g, com corpo em plástico ABS e lastro interno, não de metal. Entrou por decisão do dono, apesar de não ser um metal jig.' };
for (const [s, t] of Object.entries(pt2)) { const j = lerJson(dj(s)); j.description.pt = t; j.status = 'extracted'; gravarJson(dj(s), j); }
