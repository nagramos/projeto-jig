// Sorteio da home: mesma ordem para todo mundo no mesmo dia (data de Brasília, UTC-3), diferente no dia seguinte.
export const diaBrasilia = (agora = Date.now()) => Math.floor((agora - 3 * 3600e3) / 86400e3);
const mulberry32 = a => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/** Embaralha uma cópia da lista de forma determinística, a partir de (dia, sal). */
export function embaralha(lista, dia, sal = 0) {
  const r = mulberry32(dia * 2654435761 + sal * 40503 + 12345), l = [...lista];
  for (let i = l.length - 1; i > 0; i--) { const k = Math.floor(r() * (i + 1)); [l[i], l[k]] = [l[k], l[i]]; }
  return l;
}
