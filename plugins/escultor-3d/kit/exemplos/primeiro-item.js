// Um item do começo ao fim, para copiar: uma chave velha de ferro.
//   node exportar.mjs exemplos/primeiro-item.js --saida modelos --fotos fotos
import { FERRO, TAU, almofada, limita, metal, nuvem, poe, suave, torno, tubo, vezes } from 'escultor';

function chave(O) {
  const R = 0.007, tinta = (u, v) => { const t = metal(u * 3, v, FERRO, { e: 9, ferrugem: 0.55, asp: 0.45 }), sujo = 0.7 + 0.3 * suave(0.35, 0.6, nuvem(u * 9 + 4, v * 7)); return [...vezes(t, sujo), t[3], t[4], t[5]]; }, px = [360, 90], k = { chave: 'ferro' }; // `chave`: as partes com o mesmo nome dividem uma pintura
  O.add(tubo([[-0.055, R, 0], [0, R, 0], [0.085, R, 0]], R * 0.72, 10, 10), tinta, px, k); // a haste
  for (const [z, r] of [[-0.019, 0.0165], [0.019, 0.0165]]) O.add(tubo(Array.from({ length: 12 }, (_, i) => [-0.071 + Math.cos((i / 12) * TAU) * r, R, z + Math.sin((i / 12) * TAU) * r]), 0.0046, 30, 8, true), tinta, px, k); // a cabeça, de três argolas
  O.add(tubo(Array.from({ length: 12 }, (_, i) => [-0.098 + Math.cos((i / 12) * TAU) * 0.0165, R, Math.sin((i / 12) * TAU) * 0.0165]), 0.0046, 30, 8, true), tinta, px, k);
  for (const [x, r] of [[-0.05, 0.0098], [-0.041, 0.0078], [0.05, 0.0078]]) O.add(poe(torno([[0, -0.0035], [r * 0.8, -0.0032], [r, 0], [r * 0.8, 0.0032], [0, 0.0035]], 16), { em: [x, R, 0], gira: [0, 0, Math.PI / 2] }), tinta, px, k); // os anéis da haste
  for (const [x, z, l] of [[0.06, 0.0135, 0.0125], [0.075, 0.0115, 0.0105], [0.0675, 0.0065, 0.006]]) O.add(poe(almofada(0.0042, 0.0034, l, 0.25, 14, 8), { em: [x, R, z] }), tinta, px, k); // os dentes
}
export const ITENS = { chave: { faz: chave, tom: [0.85, 0.85, 0.87] } };
