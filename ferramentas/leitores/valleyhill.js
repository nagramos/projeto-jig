// Leitor da Valleyhill (valleyhill1.jp/<modelo>/): cores como "[foto] #01 シルバー/RSブルーグローゼブラ" depois do título de cores.
import { lerGenerico } from '../lib/generico.js';

export const lerPagina = html => lerGenerico(html, { inicioCores: /lure-color/, fimCores: /lure-feature/, sequencia: 'foto-nome' });
