// O NARIZ: dorso, ponta, asas, coluna e narina, numa peça só. O dorso é o próprio perfil azul; a asa segue o contorno da frente.
// @guia cm; origem entre os olhos, a = lado sem sinal (serve para os dois), Y para cima, Z para a frente.
// d = poeNariz(d, a, Y, Z, tapada): d = a pele antes do nariz; tapada = sem furo, para medir a fundura.
import { C, I, J, gauss, haste, limita, ovo, suave } from './_motor/massa.js'; import { curva } from './mesa.js'; import { liso } from './orelha.js'; import { AC, MD, em } from './medidas.js';
// NZ leva o nariz da receita ao da pessoa: ex e ey = escala, dy e dz = lugar. AC.asa é o acerto da fita
export const NZ = { ex: MD.asaX / 1.69 * AC.asa, ey: limita(MD.asaX / 1.69, 0.92, 1.1), dz: MD.PONTA - 11.7 }; NZ.dy = limita(MD.asaY + 3.95 * NZ.ey, -0.35, 0.35); const yN = (y) => (y - NZ.dy) / NZ.ey, PY = limita(yN(MD.pontaY) - 0.05, -3.85, -3.45);
// @parte nariz.medidas | y -4.6..1.6 | crista, meia largura do dorso e da parede | mexa: as três tabelas
const T3 = (P) => curva(P.map(([y, v]) => [y, v]).sort((a, b) => a[0] - b[0]));
/* a crista é o próprio perfil azul */ const CR = T3([...[2.4, 1.8, 1.2, 0.7, 0.2, -0.3, -0.8, -1.3, -1.8, -2.3, -2.8, -3.2].filter((y) => y > MD.pontaY + 0.25).map((y) => [yN(y), MD.perfil(y) - NZ.dz]), [yN(MD.pontaY), 11.68], [-4.7, 11.2]]), DO = T3([[2.4, 0.6], [0.7, 0.44], [-0.8, 0.44], [-1.6, 0.48], [-3, 0.50], [-4.6, 0.4]]), PA = T3([[2.4, 1.3], [0.7, 0.98], [-0.8, 1.12], [-2, 1.34], [-3.2, 1.45], [-4.6, 1.3]]);
const nariz = (a, Y, Z) => { const R = CR(Y), w = DO(Y), q = (PA(Y) - w) / 2.0; let n = I(Z - R, (a - w - (R - Z) * q) / Math.hypot(1, q), 0.6); n = I(n, (-4.42 + 0.16 * (11.4 - Z) - Y) * 0.95, 0.4); n = I(n, Y - 2.6, 1.2); return I(n, 7.6 - Z, 0.4); };
// @parte nariz.venta | y -4.7..-3.6 | a narina: gota larga na ponta do nariz, que fecha para trás; e o vão debaixo da asa | mexa: arco, venta
// @parte nariz.parede | a parede de fora da asa, vista de baixo: enche a cintura entre a asa e o lóbulo, sem tocar no furo | mexa: PAREDE [quanto enche em cm, em que fundo, meia largura]
export const PAREDE = (process.env.PAREDE ?? '0.06,9.92,0.3').split(',').map(Number);
export const arco = (a, Y, Z) => ovo(a, Y - 0.24 * (Z - 10.3), Z, 0.90 + 0.14 * (10.5 - Z), -4.52, 10.30, 0.54, 0.62, 0.98); // o vão debaixo da asa: de lado é a meia-lua escura
export const venta = (a, Y, Z) => { const A = Z - 10.26, c = 0.906, e = 0.423, p = (A * c - (a - 0.895) * e), u = (a - 0.895) * c + A * e, L = 1 + 0.16 * limita(p / 0.66, -1, 1); return ovo(u / L, Y, p, 0, -4.32, 0, 0.295, 0.89, 0.69); }; // uma cavidade só, em gota: p = ao longo (frente +), u = de través; L = mais larga na frente. Sem emenda, sem quina por dentro
export const SULCO_PONTA = [[0.62, -2.85, 11.3], [0.86, -3.3, 11.05], [0.92, -3.8, 10.85], [0.86, -4.25, 10.8]], SULCO_ASA = liso([[1.05, -3.05, 10.6], [1.45, -3.05, 10.0], [1.74, -3.3, 9.45], [1.80, -3.78, 9.15], [1.68, -4.28, 9.25]], 5), perto = (x, y, z, P) => { let m = 9, T = 0; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], X = b[0] - a[0], Y = b[1] - a[1], Z = b[2] - a[2], t = limita(((x - a[0]) * X + (y - a[1]) * Y + (z - a[2]) * Z) / (X * X + Y * Y + Z * Z)), d = Math.hypot(x - a[0] - X * t, y - a[1] - Y * t, z - a[2] - Z * t); if (d < m) { m = d; T = (i + t) / (P.length - 1); } } return [m, T]; };
/** Soma o nariz à pele d e cava as narinas. */
export const poeNariz = (d, a, Y, Z, t) => (Z > 5 && a < 5 ? nariz1(d, a / NZ.ex, yN(Y), Z - NZ.dz, t) : d);
const nariz1 = (d, a, Y, Z, tapada = false) => {
  if (Z > 6 && a < 4 && Y < 3 && Y > -6) { const labio = d; d = J(d, nariz(a, Y, Z), 0.6); const m = Math.hypot(Math.max(0, a - 0.12), 0.04); d = J(d, ovo(m, Y, Z, 0.16, PY, 10.9, 0.56, 0.58, 0.76), 0.55);
    let as = J(ovo(a, Y, Z, 1.12, -3.68, 9.95, 0.42, 0.44, 0.90), ovo(a, Y, Z, 1.24, -3.85, 9.18, 0.42, 0.58, 0.62), 0.4); as = J(as, haste(a, Y, Z, 0.5, -3.78, 10.8, 1.1, -3.74, 10.3, 0.25, 0.30), 0.5); as -= PAREDE[0] * gauss(Z - PAREDE[1], PAREDE[2]) * suave(1.2, 1.5, a); d = J(d, as, 0.16 + 0.34 * suave(9.9, 10.8, Z));
    d = J(d, haste(a, Y, Z, 0, -4.14, 11.1, 0, -4.36, 9.8, 0.24, 0.30), 0.28); if (Y < -4.0) d = J(d, labio + 0.2, 0.02 + 0.80 * suave(-6.1, -4.6, Y) ** 2 * suave(-4.0, -4.5, Y) * suave(1.15, 0.2, a)); const [g, t] = perto(a, Y, Z, SULCO_ASA); d += 0.14 * gauss(g, 0.18) * suave(0, 0.35, t) * suave(1, 0.62, t); { const [e, q] = perto(a, Y, Z, SULCO_PONTA); d += 0.028 * gauss(e, 0.2) * suave(0, 0.3, q); }
    if (!tapada) { d = C(d, I(arco(a, Y, Z), 0.10 - labio, 0.30), 0.22); d = C(d, I(venta(a, Y, Z), 0.04 - labio, 0.25), 0.22); } } // o arco da asa, e o furo
  return d; };
