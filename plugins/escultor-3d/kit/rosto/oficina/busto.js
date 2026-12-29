// O BUSTO EM ARGILA. cm; origem no meio dos olhos; x = lado (x > 0 = esquerda dele), y = cima, z = frente.   node gera.mjs v1.glb
// @guia mesa.js = proporção e planos (cortes deitados); orelha.js = orelha; aqui = queixada, pescoço, olho, nariz, boca.
import { C, I, J, gauss, haste, limita, ovo, suave } from './_motor/massa.js'; import { cranio, curva, mesa } from './mesa.js'; import { OR, cavaOrelha, liso, orelha } from './orelha.js'; import { DX, altura, desl } from './linhas.js'; import { R, TEM } from './retrato.js'; import { AC, MD, paraReceita, tabela } from './medidas.js';
// AS MEDIDAS (olho, boca, queixo, nariz, orelha, crânio) vêm do azul, por medidas.js, e o resto entre a conta e o azul sai em fita.mjs (acerto.json). Aqui se mexe na CARNE: planos, pálpebra, lábio, pescoço.
const cadeia = (x, y, z, P) => { let d = 99; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1]; d = Math.min(d, haste(x, y, z, a[0], a[1], a[2], b[0], b[1], b[2], a[3], b[3])); } return d; };
// @parte olho.medidas | y -1..1 | centro, raio e recuo do globo; a fenda | mexa: OL (alto = beira da pálpebra de cima, baixo = a de baixo)
export const OP = { nu: false, tapada: false }; // nu = só o rosto, sem pescoço (para medir)
export const OL = { x: MD.OLx, z: MD.OLz + AC.z, R: 1.48, casca: 0.17 }; // z MAIOR = olho para a frente. A fita acerta contra o azul de lado
export const lado = (X) => (X < 0 ? MD.E : MD.D);
const naFenda = (X, y) => { const O = lado(X), a = Math.abs(X), k = limita(a, O.x0, O.x1), m = Math.max(y - O.cima(k), O.baixo(k) - y) * 0.85, f = Math.max(O.x0 - a, a - O.x1); return f > 0 ? Math.max(m, f) : m; };
const raioOlho = (a, Y, Z) => { const p = a - OL.x; return Math.hypot(p < 0 ? p / 1.38 : p / MD.kFora, Y, Z - OL.z); };
// @parte olho.globo | y -1..1 | globo com a íris em prato, borda marcada e pupila cavada | mexa: raios 0.60 e 0.25, fundos
export const globo = (X, Y, Z) => { X += DX; const a = Math.abs(X), p = a - OL.x, d = (raioOlho(a, Y, Z) - OL.R + (lado(X).fechado ? 0.12 : 0)) * 0.88; if (lado(X).fechado || Z < OL.z || Math.abs(d) > 0.4) return d; const r = Math.hypot(p + 0.07, Y - 0.0); let h = -0.03 * suave(0.68, 0.63, r) * suave(0.44, 0.64, r) - 0.09 * suave(0.64, 0.1, r); h -= 0.20 * suave(0.33, 0.24, r); return (d - h) * 0.8; };
// @parte nariz | a peça inteira está em nariz.js (medidas, narina, parede de fora) | mexa: nariz.js
export { PAREDE, arco, venta } from './nariz.js'; import { NZ, arco, perto, poeNariz, venta } from './nariz.js';
const RISO = liso([[1.74, -3.4, 0], [2.47, -4.33, 0], [3.3, -5.28, 0], [4.0, -6.34, 0], [4.15, -7.1, 0]], 5), RIBA = liso([[2.25, -3.1, 0], [3.0, -4.0, 0], [3.85, -4.95, 0], [4.55, -6.0, 0], [4.7, -6.9, 0]], 5);
const yS = Math.max(MD.E.fechado ? MD.D.alto : MD.E.alto, 0.2) + 1.05, SOBR = liso([[1.2, yS, 0], [2.0, yS + 0.12, 0], [3.0, yS + 0.3, 0], [4.0, yS + 0.36, 0], [5.0, yS + 0.05, 0], [5.6, yS - 0.3, 0]], 4); // a linha da sobrancelha: troque pelos pontos da foto
/** Monte de barro visto de frente: centro, meia largura, meia altura, giro em graus, altura. */
const monte = (x, y, cx, cy, sx, sy, g, h) => { const c = Math.cos(g * Math.PI / 180), s = Math.sin(g * Math.PI / 180), X = x - cx, Y = y - cy; return h * Math.exp(-(((X * c + Y * s) / sx) ** 2) - (((Y * c - X * s) / sy) ** 2)); };
// @parte queixada | y -11.5..-2 | por onde o rosto acaba embaixo, para cada fundo | mexa: QX
const kq = (MD.queixo + 6.3) / (-11.83 + 6.3), QX = curva([[-6, -14], [-3.5, -8.6], [-1.8, -6.2], [-0.6, -6.5], [0.5, -7.7], [2.2, -9.4], [4.4, -10.85], [7.2, -11.83], [9.5, -11.83]].map(([z, y]) => [z, y > -6.3 ? y : -6.3 + (y + 6.3) * kq + AC.qx * suave(2, 6, z)]));
// @parte boca.medidas | y -8..-5.6 | meia largura, linha, beiras, volume | mexa: BO
export const BO = { meia: MD.meia };
const M0 = MD.meioBoca, LI = tabela(MD.LI, M0 - MD.meia - 0.8, M0 + MD.meia + 0.8, 80, 3);
const CI = tabela(MD.CI, M0 - MD.meia, M0 + MD.meia, 70, 3), BA = tabela(MD.BA, M0 - MD.meia, M0 + MD.meia, 70, 3);
/** A linha da boca, a beira de cima e a de baixo, pelo traçado azul (boca-azul/boca-cm.json): a tinta também lê daqui. */
export const bordas = (X) => { const L = LI(X), x = limita(X, M0 - BO.meia, M0 + BO.meia); return { L, U: L + Math.max(0.02, CI(x)), B: L - Math.max(0.02, BA(x)) }; };
// t = 0 na linha, 1 na beira do vermelho: quanto o lábio avança sobre a pele-base, no meio da boca
const HC = curva([[-0.15, 0.06], [0, 0], [0.15, 0.06], [0.40, 0.15], [0.68, 0.175], [0.88, 0.13], [1, 0.11], [1.15, 0.11]]), HB = curva([[-0.10, 0.07], [0, 0], [0.12, 0.09], [0.30, 0.18], [0.60, 0.30], [0.85, 0.29], [1, 0.26], [1.12, 0.26]]);
// tudo que é relevo zera na beira (t = 1): o que não zera faz serrilha
const boca = (X, Y) => { const a = Math.abs(X - M0), M = BO.meia; if (a > M + 1.0) return 0; const { L, U, B } = bordas(X), am = suave(M + 0.05, M - 1.5, a), ab = suave(M - 0.02, M - 1.75, a); let h = 0;
  if (Y > L) { const t = (Y - L) / (U - L), e = Y - U; h = am * (t < 1 ? HC(t) + (0.045 * gauss(a, 0.28) - 0.02 * gauss(a - 0.75, 0.3)) * suave(0, 0.4, t) * suave(1, 0.6, t) : 0.11 * Math.exp(-((e / 0.34) ** 2))) + 0.014 * gauss(e, 0.15) * suave(M, M - 0.8, a); // tubérculo do meio e a beira larga do vermelho
    h += suave(L, L + 0.9, Y) * suave(MD.base + 0.4, MD.base - 0.1, Y) * (0.02 * gauss(a - 0.47, 0.24) - 0.03 * gauss(a, 0.28)); } // filtro
  else { const t = (L - Y) / (L - B), e = B - Y; h = ab * (t < 1 ? HB(t) + (0.05 * gauss(a - 0.75, 0.45) - 0.035 * gauss(a, 0.22)) * suave(0.1, 0.45, t) * suave(1, 0.65, t) : 0.26 * Math.exp(-((e / 0.42) ** 2))); }
  h -= 0.09 * gauss(Y - L, 0.085) * suave(M + 0.04, M - 0.45, a); // a costura: larga e rasa
  h -= 0.055 * Math.exp(-(((a - M + 0.04) / 0.22) ** 2) - (((Y - L + 0.02) / 0.16) ** 2)); h += 0.03 * Math.exp(-(((a - M - 0.58) / 0.30) ** 2) - (((Y - L) / 0.55) ** 2)); // canto e almofada
  return h; };
const ECM = liso([[5.2, -4.1, -2.6, 0.65], [4.0, -9.5, -1.0, 0.7], [2.8, -15.5, 0.3, 0.7], [1.3, -20.2, 0.6, 0.45]], 5), TRAP = liso([[1.7, -5, -3.6, 1.4], [2.3, -10, -4.2, 1.4], [5.0, -16.6, -5.8, 2.0], [10.5, -19.8, -6.2, 2.1], [15.5, -21, -6.2, 1.8]], 5), CLAV = liso([[1.5, -20.6, 0.6, 0.5], [5, -20.3, 0.6, 0.42], [9, -19.9, -0.8, 0.42], [13, -19.3, -3.6, 0.45], [16, -19.5, -5.2, 0.42]], 4);
const TR = curva(AC.TR), larguraFita = (y) => 1.3 + 0.7 * suave(1.4, 3, y);
/** A cabeça já com o acerto da fita no meio do rosto (a largura e a testa entram na mesa). */
export function cabeca(X0, Y0, Z) { if (Y0 > 9.5 || Y0 < -13 || Z < 3) return cabeca0(X0, Y0, Z); return cabeca0(X0, Y0, Z - TR(Y0) * gauss(X0, larguraFita(Y0)) * suave(4, 7, Z)); }
function cabeca0(X0, Y0, Z) {
  if (Math.abs(X0) > 22 || Y0 > 14 || Y0 < -31 || Z > 15 || Z < -20) return Math.max(2, Math.hypot(Math.max(0, Math.abs(X0) - 20), Math.max(0, Y0 - 12, -29 - Y0), Math.max(0, Z - 13, -18 - Z)));
  // @parte assimetria | rosto | 1 a 2 mm: nariz, sobrancelha e queixo | mexa: os números
  const X = X0 - TEM.assimetria * MD.desvio(Y0) * suave(MD.base + 1, MD.boca + 0.5, Y0) * suave(-13, MD.queixo, Y0) * suave(-2, 1, Z), Y = Y0, a = /* o meio da queixada é o meio do contorno azul, a cada altura */ Math.hypot(X, 0.06);
  let d = Y > -13 ? mesa(a, Math.min(Y, 8.8), Z) : 9; if (Y > 4.6) { const t = suave(4.6, 7.5, Y), c = cranio(a, Y, Z); d += (c - d) * t; }
  const frente = Z > 2 && Math.abs(d) < 1.6 && Y > -12;
  if (frente) { let h = 0; const W = paraReceita(Y); // W = a altura na régua da receita: maçã, queixo e filtro andam com a pessoa
    // @parte planos | y -11..8 | os planos do rosto: cada linha é um monte ou um vale (x, y, meia largura, meia altura, giro, altura) | mexa: as alturas
    h += monte(a, Y, 2.3, 1.55, 1.5, 0.45, 8, 0.07) + monte(a, Y, 4.5, 1.5, 1.0, 0.45, 0, 0.07); // arcada: comece pouca
    h += monte(a, Y, 1.65, 0.38, 0.8, 0.62, 0, 0.32) + monte(a, Y, 2.7, 0.88, 1.25, 0.36, 4, 0.06) + monte(a, Y, 1.0, 0.6, 0.4, 0.4, 0, 0.06) + monte(a, Y, 1.55, 1.2, 0.85, 0.5, 0, 0.13); // o canto de dentro menos fundo e a pele sobre a pálpebra
    { const [g, t] = perto(a, Y, 0, SOBR); h += 0.05 * gauss(g, 0.4) * suave(0, 0.32, t) * suave(1, 0.7, t); } // a massa da sobrancelha
    h -= monte(a, Y, 0, 3.0, 0.8, 1.0, 0, 0.05); h += monte(a, Y, 2.6, 5.0, 1.8, 1.4, 0, 0.09); // testa
    h += monte(a, W, 4.4, -2.2, 1.75, 1.25, -28, 0.27); h += monte(a, W, 4.5, -4.8, 1.2, 1.6, 16, 0.02); // maçã larga e baixa; bochecha: mais = cheia, menos = oca
    h += monte(a, Y, 0, -4.7, 1.15, 0.42, 0, 0.25); /* 0 a 0,5; no meio serviu nos três: o lábio logo abaixo do nariz: sem isto fica 6 mm atrás do azul */ h -= monte(a, Y, 2.35, -1.6, 1.3, 0.3, -30, 0.03); // olheira
    h += altura(X0, Y0); h += monte(a, W, 1.9, -2.0, 0.6, 1.1, -12, 0.12) + monte(a, W, 3.7, -3.8, 1.2, 1.1, -20, 0.14); // vincos; lado do nariz e bochecha
    h += monte(a, Y, MD.meia + 0.6, MD.boca, 0.4, 0.6, 8, 0.03); // o nó do canto da boca
    h -= monte(a, W, 0, -8.6, 1.5, 0.36, 0, 0.07); h += monte(a, W, 0.6, -9.9, 0.95, 0.8, 0, 0.06); h -= monte(a, W, 2.2, -9.2, 0.6, 0.9, -20, 0.04); // queixo
    d -= h * suave(2, 4.5, Z); }
  // @parte olho.palpebras | y -1.2..1.2 | casca sobre o globo, fenda, dobra de cima e carne do canto | mexa: OL, a dobra (0.34) e o capuz
  if (Z > 4 && Y > -3 && Y < 3 && a < 6.5) { const O = lado(X0), p = a - OL.x, re = raioOlho(a, Y, Z), L = p > 0 ? O.x1 - OL.x : OL.x - O.x0, u = p / L; d = J(d, Math.max(re - OL.R - OL.casca, Math.hypot(p / (L + 0.42), Y / 1.5) - 1), 0.5);
    const f = naFenda(X0, Y), r = suave(-0.1, 0.5, Y); d = I(d, re - OL.R - 0.19 - (1.25 + 0.25 * r) * Math.max(0, f) - (0.8 + 0.7 * r) * Math.max(0, f) ** 2 - 9 * Math.max(0, Math.abs(u) - 0.86) ** 2, 0.10 + 0.95 * suave(0.2, 0.9, f)); // o corte da pálpebra em rampa: em degrau ele come a carne da sobrancelha
    if (O.fechado) { const t = Y - O.cima(limita(a, O.x0, O.x1)), k = suave(O.x0 - 0.05, O.x0 + 0.25, a) * suave(O.x1 + 0.12, O.x1 - 0.25, a); d += k * (0.09 * gauss(t, 0.085) - 0.035 * gauss(t - 0.15, 0.11) - 0.015 * gauss(t + 0.15, 0.1)); } // OLHO FECHADO: nada se abre; a pálpebra é a casca do globo, com o risco e a beira de cima por cima da de baixo
    else { d = -J(-d, Math.max(f, OL.R - 0.07 - re, OL.z - 0.2 - Z), 0.05); // a fenda só abre até o globo: atrás dela é carne, não vão
      d = J(d, ovo(a, Y, Z, O.x0 + 0.24, O.baixo(O.x0 + 0.24) + 0.04, OL.z + 0.90, 0.24, 0.17, 0.18), 0.12); } } // carúncula: não mexer, piorou nos dois rostos
  // @parte nariz | y -4.7..1.9 | dorso, ponta, asas, coluna e narinas: a peça inteira está em nariz.js | mexa: nariz.js
  d = poeNariz(d, a, Y, Z, OP.tapada);
  if (Z > 5 && Y < MD.base + 0.5 && Y > MD.boca - 2.6 && a < 4.4 && Math.abs(d) < 1.5) d -= boca(X, Y) * 0.92;
  d = I(d, (QX(Z) - Y) * 0.8, 0.6);
  if (Z > -1 && Y < MD.topoLado && Y > MD.queixo - 3) { const g = Math.atan2(X0, -4 - Y); d = I(d, (Math.hypot(X0, Y + 4) - MD.raio(g) - 0.04) * 0.8 - 3 * suave(3, 0, Z) - 2 * suave(MD.topoLado - 1.1, MD.topoLado, Y), 0.28); } // a borda da queixada, vista de frente, é o próprio contorno azul
  // @parte pescoco | y -21..-5 | coluna inclinada, papada, esternocleido, pomo e nuca | mexa: raios
  if (OP.nu) return d;
  if (Y < 0) { const t = limita((-6 - Y) / 14), zc = -0.55 - 2.8 * t, rx = (MD.cr?.pescoco ?? 4.7) - 0.3 + AC.pesc + 0.6 * t, rz = 4.2 + 0.5 * t, eF = 2.6 * suave(-7, -11.8, Y) * suave(-21, -12.5, Y), Zt = Z - AC.nuca * suave(0.5, -3.5, Z) * suave(-2, -6, Y) * suave(-18, -9, Y); let n = (Math.hypot(a / rx, (Zt - zc) / (rz + (Zt > zc ? eF : 0))) - 1) * 4.6; n = I(n, Y + 3, 2); n = J(n, ovo(a, Y, Z, 0, MD.queixo + 1.35, 3.6, 2.2, 0.8, 2.6), 1.2); if (TEM.pomo) n = J(n, ovo(a, Y, Z, 0, MD.queixo - 1.8, 1.7, 0.8, 1.3, 0.9), 1.4); n = J(n, cadeia(a, Y, Z, ECM), 1.7) + 1.1 * suave(-12.5, -8.2, Y) * suave(-1.5, 1, Z) * suave(3.2, 4.8, a); d = J(d, n, 0.3 + 1.6 * suave(-1, -4, Z)); } // o último termo recua o pescoço logo atrás da queixada: sem ele a borda some de frente
  // @parte ombros | y -28..-15 | trapézio, clavícula, peito e o corte do busto | mexa: cadeias e o ovo do corte
  if (Y < -4) { const b = Math.max(0, a - AC.omb * suave(0, 7, a) * suave(-9.5, -13, Y)); let o = J(ovo(b, Y, Z, 0, -30, -5.4, 15.6, 10.2, 7.7), ovo(b, Y, Z, 15.3, -24.5, -6, 5, 5.2, 5), 3); o = J(o, cadeia(b, Y, Z, TRAP), 3.0); o = J(o, cadeia(b, Y, Z, CLAV), 0.9); o = C(o, ovo(a, Y, Z, 0, -20.3, 1.5, 0.95, 0.85, 1.1), 0.7); d = J(d, o + 4 * suave(-10.5, -3.2, Y), 1.6 + 0.8 * suave(-1, -4, Z)); if (Y < -12) d = I(d, ovo(a, Math.min(Y, -13.5), Z, 0, -13.5, -4, 17.2, 13.5, 14.3), 0.35); }
  if (a > 4.6 && Y > OR.em[1] - 4 * OR.s && Y < OR.em[1] + 4 * OR.s && Z < OR.em[2] + 3.5 && Z > OR.em[2] - 4) { d = J(d, ovo(a, Y, Z, OR.em[0] - 0.6, OR.em[1] + 0.3, OR.em[2], 0.7, 2.0 * OR.s, 1.2), 0.6); d = cavaOrelha(d, a, Y, Z); d = J(d, orelha(a, Y, Z), 0.18); }
  return d;
}
export const f = (x, y, z) => Math.min(cabeca(x, y, z), Z0(x, y, z)); const Z0 = (x, y, z) => (z > 4 && Math.abs(y) < 2.5 ? globo(x, y, z) : 9);
// @parte cabeca.largura | lados do rosto, orelha e pescoço | quanto os lados abrem, em cm de cada lado; olho, nariz e boca ficam onde estão | mexa: LADO
// @efeito LADO maior = rosto mais largo; 0 = o rosto fino; negativo afina.
export const LADO = +(process.env.LADO ?? R.largura); const deg = (a, Y) => { const q = suave(-5, -9, Y), e0 = 4.4 - 1.2 * q, t = Math.min(1, Math.max(0, (a - e0) / (2.6 - 0.2 * q))); return [LADO * t * t * (3 - 2 * t), LADO * 6 * t * (1 - t) / (2.6 - 0.2 * q)]; };
/** Do rosto esculpido para o rosto na largura certa: [x, quanto esticou]. */
export const larga = (x, Y) => { const [d, k] = deg(Math.abs(x), Y); return [x + Math.sign(x) * d, 1 + k]; };
export const estreita = (x, Y) => { const a = Math.abs(x); let b = a; for (let i = 0; i < 4; i++) { const [d, k] = deg(b, Y); b -= (b + d - a) / (1 + k); } return Math.sign(x) * b; };
/** A cabeça na largura certa: para o que nasce em cima dela (cabelo, barba). */
export const cabecaL = (x, y, z) => cabeca(estreita(x, y), y, z);
