// Espanha (ES): dossiê do ChatGPT de 11/11/2026. Dos 22 modelos, só o Akami Cuttlefish era novo e acessível:
// Fishus (3), SpanishLures (2) e Akami Dentex já estavam no catálogo; HART (Cloudflare), JLC Lures (falha de TLS) e Kali Kunnan (conexão recusada)
// não abriram para o importador; Cinnetic só tem PDF (sem ficha HTML).
import path from 'node:path';
import { gravarModelo } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

const IMG = 'https://akami-fishing.com/wp-content/uploads/2023/11/zunzun-1892-1.jpg';
await gravarModelo({ fab: 'akami-fishing', slug: 'cuttlefish', name: 'Cuttlefish', nameJa: null, url: 'https://akami-fishing.com/producto/cuttlefish/', urls: ['https://akami-fishing.com/producto/cuttlefish/'],
  sizes: [{ weightG: 20, lengthMm: 58 }], colors: [{ code: '323351', name: 'Holo Pink', nameJa: null }, { code: '323352', name: 'Red Candy', nameJa: null }], galeria: [IMG], description: '', features: [] });
const a = path.join(DATA, 'jigs', 'akami-fishing', 'cuttlefish.json'); const j = lerJson(a);
j.description = { ja: '', en: '', pt: 'Cuttlefish: 20 g e 58 mm, em 2 cores (Holo Pink e Red Candy). Jig de forma aerodinâmica, com olhos 3D, pintura holográfica a laser e anzol VMC; vendido em blíster individual. Dados e foto da loja da Akami Fishing.' };
j.discontinued = false; gravarJson(a, j);
