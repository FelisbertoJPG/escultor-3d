// CAPUZ CAÍDO QUE NASCE DA GOLA, com murça (a gola larga que cobre os ombros): rolo do pescoço, saco dobrado nas costas, ponta achatada, barra ondulada.
// PROVADO EM: roupa de aldeão. Antes de nascer da gola ele parecia "pousado nas costas" e a murça se partia na axila.
// PEDE: massa.js. Metros; a peça é feita em cima da distância até a roupa de baixo, e por isso não a fura.
// POR QUE FUNCIONA: tudo é uma massa só. O saco se junta à murça com 4 cm de emenda e o rolo com 1,6; a ponta é uma tira cortada pela distância até a túnica, então deita nela. E a barra, no braço, é medida ao longo do braço: com ele caído, continua no mesmo nível das costas.
//   const Cz = fazCapuz({ roupa: S, doOmbro, aoLongo });            // roupa(x, y, z) = a túnica sem dobra; doOmbro = o peso do braço (0 a 1); aoLongo(x, y, z) = metros a partir do ombro
//   malha: pele(Cz.f, [[-0.32, 1.2, -0.232], [0.32, 1.585, 0.16]], 0.0028), 3.350 triângulos, pesa 3 no saco; tinta: Cz.pinta(la(x, y, z, LA.musgo, o), x, y, z)
//   pesos: os do corpo com { capuz: true } (a passagem para o braço dobra de largura: 14 cm), e a túnica some onde a murça a cobre 6 cm ou mais
// NÚMEROS: folga de 13,5 mm entre a murça e a túnica; pano de 8,5 mm; a barra encosta nos últimos 4 cm; ponta de 3,4 cm que afina até 1,3.
// CUIDADO: confira com o braço EM BAIXO e visto de trás: a pose em T esconde o rasgo da axila.
import { C, I, J, gauss, haste, limita, mix, n3, ovo, prega, suave } from './massa.js';
import { costura } from './pano.js';
export const GOLA = [[0.03, 1.448, 0.082, 0.014], [0.062, 1.464, 0.066, 0.018], [0.09, 1.49, 0.022, 0.023], [0.094, 1.512, -0.035, 0.027], [0.066, 1.522, -0.088, 0.031], [0, 1.522, -0.112, 0.034]]; // metade do rolo em volta do pescoço, da frente para trás: [x, y, z, raio]
/** `pescoco` = a altura da nuca (1,5 num homem de 1,76 m): tudo sobe ou desce com ela. `largo` multiplica o saco. `ombro` = a altura do ombro. */
export function fazCapuz({ roupa, doOmbro, aoLongo, pescoco = 1.5, ombro = 1.425, gola = GOLA, largo = 1, barra = 1.33, folga = 0.0135, gros = 0.0085, ponta = true }) {
  const D = pescoco - 1.5, volta = (x, z) => Math.atan2(x, z);
  const barraM = (x, z) => { const th = volta(x, z + 0.03), c = Math.cos(th), n = Math.sin(th); return barra + D - 0.022 * c + 0.018 * suave(0.12, 0.24, Math.abs(x)) - 0.03 * suave(0.2, -0.7, c) + 0.012 * (n3(c * 5, 2, n * 5) - 0.5) + 0.005 * (n3(c * 34, 4, n * 34) - 0.5); }; // mais curta na frente e no ombro, mais comprida atrás
  /** Quanto o ponto está acima da barra. No tronco é altura; no braço, é a distância andada nele. */
  const acima = (x, y, z) => { const H = barraM(x, z), h = y - H; if (Math.abs(x) < 0.09) return h; const w = doOmbro(x, y, z); return h * (1 - w) + w * (ombro - aoLongo(x, y, z) - H); };
  function f(x, Y, z) {
    const y = Y - D; if (y < 1.16 || y > 1.6) return 0.2; const a = Math.abs(x), b0 = roupa(x, Y, z), th = volta(x, z + 0.02), c = Math.cos(th), n = Math.sin(th), Q = acima(x, Y, z), q = suave(0.13, 0, Q); let d = b0 - folga;
    if (d < 0.06) { const pousa = suave(0.045, 0.004, Q); d += 0.0045 * pousa - 0.0105 * q * (1 - 0.6 * pousa) * (Math.sin(th * 7 + 3.5 * n3(c * 1.5, 2, n * 1.5) + 1.2 * Math.sin(th * 2 + 1)) * 0.5 + 0.35 * Math.sin(th * 13 + 2)); d -= 0.005 * (prega(n3(c * 4 + 3, y * 11, n * 4)) - 0.5) + 0.004 * q; } // ondula perto da barra, e encosta no fim
    const fora = d; d -= 0.0018 * gauss(Q - 0.006, 0.006); d = I(d, -Q, 0.0025); d = Math.max(d, -Math.max(fora + gros, Q - 0.06)); if (y < 1.37 && z > -0.05) return d; // oca só junto da barra
    let g = 9, tG = 0; for (let i = 0; i < gola.length - 1; i++) { const A = gola[i], B = gola[i + 1], X = B[0] - A[0], Y2 = B[1] - A[1], Z = B[2] - A[2], t = limita(((a - A[0]) * X + (y - A[1]) * Y2 + (z - A[2]) * Z) / (X * X + Y2 * Y2 + Z * Z)), e = Math.hypot(a - A[0] - X * t, y - A[1] - Y2 * t, z - A[2] - Z * t) - mix(A[3], B[3], t); if (e < g) { g = e; tG = i + t; } } const ang = Math.atan2(y - 1.5, Math.hypot(x, z) - 0.09); d = J(d, g - 0.0055 * (prega(n3(tG * 1.7 + (x > 0 ? 7 : 0), ang * 1.7 + 0.5 * tG, 3)) ** 1.5 - 0.3) - 0.0035 * Math.sin(ang * 5 + tG * 2), 0.016); // o rolo da abertura
    if (z < 0.02) { let s = ovo(x - 0.006, y, z, 0, 1.44, -0.142, 0.098 * largo, 0.088, 0.047); s = J(s, haste(x, y, z, 0.004, 1.38, -0.158, 0.012, 1.335, -0.165, 0.04 * largo, 0.026), 0.04); const k = prega((Math.hypot(x * 0.8, y - 1.545) * 21 + 1.6 * n3(x * 14, y * 9, 5)) % 1); s -= suave(1.33, 1.4, y) * 0.0125 * (k ** 1.7 - 0.35) * suave(0.2, 0.09, a) + 0.007 * (prega(n3(x * 22, y * 12, 9)) - 0.5); s = J(s, ovo(a, y, z, 0.03 * largo, 1.478, -0.11, 0.075 * largo, 0.045, 0.042), 0.03); d = J(d, s, 0.04); d = C(d, ovo(x, y, z, 0, 1.54, -0.13, 0.062 * largo, 0.026, 0.011), 0.014); // as pregas do saco correm em arco em volta da boca dele
      if (ponta) d = J(d, I(haste(x, y, 0, 0.008, 1.37, 0, 0.022, 1.222, 0, 0.034, 0.0135), b0 - (mix(0.0185, 0.034, suave(0, 0.05, Q)) - 0.003 * suave(0, 0.02, Math.abs(x - 0.015))), 0.009), 0.008); }
    return C(d, haste(x, y, z, 0, 1.44, 0.012, 0, 1.6, 0.022, 0.066, 0.078), 0.008); // o vão do pescoço
  }
  /** As costuras: a da barra, a da frente, a do meio das costas. `k` = [cor, altura, aspereza]. */
  const pinta = (k, x, Y, z) => { const y = Y - D, b = acima(x, Y, z), op = { comp: 0.006, linha: [124, 117, 92] }; if (b < 0.05 && b > 0) k = costura(k, b - 0.016, volta(x, z) * 0.19 + 2, { ...op, tomba: 0.6 }); if (z > 0 && y < 1.45) k = costura(k, x + 0.003, y, { ...op, tomba: 0.15 }); if (z < -0.12) k = costura(k, x - 0.008, y, { ...op, tomba: 0.15 }); return k; };
  return { f, acima, barraM, pinta };
}
