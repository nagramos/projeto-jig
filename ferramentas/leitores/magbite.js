// Leitor da Magbite (magbite.jp/products/<modelo>/): cores como "[foto] 01:マイワシ" e preços no texto ("20g ¥860").
import { lerGenerico } from '../lib/generico.js';

export const lerPagina = html => lerGenerico(html, { inicioCores: /ターゲット|\d+colors/i, sequencia: 'foto-nome', pesosNoTexto: true });
