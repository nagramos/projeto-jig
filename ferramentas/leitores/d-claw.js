// Leitor da D-Claw (www.d-claw.jp/<modelo>.html): só a tabela Spec (comprimento, peso, preço);
// as cores aparecem só na tabela, sem foto, e ficam para cadastrar à mão.
import { lerGenerico } from '../lib/generico.js';

export const lerPagina = html => lerGenerico(html, { inicioCores: /(?!)/ });
