// Um frasco de vidro com líquido, rolha e barbante: torneado, vidro pintado (sem transparência), corda e peça que se repete.
//   node exportar.mjs exemplos/frasco.js --saida modelos --fotos fotos
import { TAU, corda, gauss, mistura, nuvem, poe, roda, ruido, suave, torno, tubo, vezes } from 'escultor';

/** `cor` = [claro, médio, escuro] do líquido. */
function frasco(O, [claro, medio, escuro]) {
  const PERFIL = [[0, 0], [0.026, 0], [0.034, 0.004], [0.04, 0.014], [0.043, 0.028], [0.041, 0.043], [0.034, 0.056], [0.023, 0.066], [0.015, 0.074], [0.0135, 0.086], [0.0145, 0.096], [0.019, 0.1], [0.019, 0.105], [0.0145, 0.107], [0.012, 0.106]], NIVEL = 0.052; // [raio, altura] de baixo para cima
  const vidro = (u, v) => { const k = v * (PERFIL.length - 1), i = Math.min(PERFIL.length - 2, Math.floor(k)), y = PERFIL[i][1] + (PERFIL[i + 1][1] - PERFIL[i][1]) * (k - i), cheio = suave(NIVEL + 0.0006, NIVEL - 0.0006, y), n = roda(u, v, 1.4, 5); let c = mistura([74, 84, 80], [46, 54, 52], n); // vidro vazio, verde e escuro
    c = mistura(c, mistura(escuro, medio, suave(0, NIVEL, y) * 0.8 + 0.4 * n), cheio); c = mistura(c, claro, cheio * 0.85 * gauss(y - NIVEL + 0.0035, 0.004)); // o líquido clareia rente à linha de cima
    c = mistura(c, claro, cheio * 0.5 * suave(0.72, 0.8, ruido(u * 40, v * 60))); c = mistura(c, [214, 224, 220], 0.7 * gauss(u - 0.14, 0.012) * suave(0.1, 0.25, v) * suave(0.6, 0.5, v) + 0.3 * gauss(u - 0.62, 0.02) * suave(0.1, 0.25, v) * suave(0.6, 0.5, v)); // bolhas e dois reflexos em pé
    c = mistura(c, [70, 60, 44], 0.5 * suave(0.5, 0.75, n) * suave(0.012, 0, y)); return [...c, 0.5 + 0.06 * n, 0.12 + 0.25 * suave(0.55, 0.8, n), 0]; };
  O.add(torno(PERFIL, 40), vidro, [420, 300], { quina: 50 });
  O.add(poe(torno([[0, 0], [0.0118, 0], [0.0132, 0.02], [0.0125, 0.0225], [0, 0.023]], 18), { em: [0, 0.095, 0] }), (u, v) => { const n = roda(u, v, 3, 9), f = suave(0.62, 0.8, ruido(u * 26, v * 14)); return [...mistura(mistura([164, 124, 82], [112, 78, 48], n), [58, 38, 24], f), 0.6 - 0.4 * f + 0.1 * n, 0.9, 0]; }, [120, 90]); // rolha
  const volta = (y, r) => Array.from({ length: 14 }, (_, i) => [Math.cos((i / 14) * TAU) * r, y + Math.sin(i * 2.1) * 0.0006, Math.sin((i / 14) * TAU) * r]), fio = corda([150, 124, 84], 16);
  for (const [y, r] of [[0.0795, 0.0155], [0.0825, 0.0152], [0.0855, 0.0153]]) O.add(tubo(volta(y, r), 0.0016, 40, 6, true), fio, [220, 24], { chave: 'fio' });
  for (const l of [-1, 1]) O.add(tubo([[0.001 * l, 0.083, 0.0165], [0.007 * l, 0.075, 0.021], [0.01 * l, 0.063, 0.033], [0.011 * l, 0.052, 0.0405]], 0.0015, 14, 6), fio, [220, 24], { chave: 'fio' }); // as duas pontas do nó
  O.add(poe(torno([[0, -0.003], [0.0028, -0.0018], [0.0034, 0], [0.0028, 0.0018], [0, 0.003]], 10), { em: [0, 0.0825, 0.0175] }), (u, v) => [...vezes([150, 124, 84], 0.6 + 0.5 * nuvem(u * 8, v * 8)), 0.5, 0.9, 0], [30, 20]);
}
export const ITENS = { frasco: { faz: (O) => frasco(O, [[120, 176, 96], [44, 98, 52], [14, 38, 24]]), tom: [0.86, 0.88, 0.9] } };
