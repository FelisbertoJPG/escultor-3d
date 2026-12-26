// ROSTO DE GENTE: crânio, arcada, olho com pálpebra e bolsa, nariz com asa e venta, boca, queixada, orelha com concha, pescoço com os dois cordões, e a pele com barba por fazer.
// PROVADO EM: rosto de aldeão (nota 8 de primeira). É a base de onde sai o próximo rosto humano: mude os números, não recomece da bola.
// PEDE: massa.js. Contas em centímetros, com o MEIO DOS OLHOS na origem; X = o lado (espelhado), Y = para cima, Z = para a frente.
// POR QUE FUNCIONA: volumes de osso somados com emenda larga (1 a 2 cm); depois se cavam a têmpora, a face e a órbita; por cima vêm pálpebra e lábio com emenda curta (0,05 a 0,4).
// A boca e o nariz fogem uns 2 mm do meio: rosto simétrico parece boneco.
//   const R = fazRosto({ magro: 0.6, queixo: 1.1 });
//   const f = (x, y, z) => R.f(x * 100, (y - 1.6425) * 100, (z - 0.012) * 100) / 100;   // metros
//   malha: pele(f, caixa, 0.0013), enxuga até 5.900, com pesa 14 no olho, 7 em boca e nariz e 0,35 na nuca; tinta a 2.400 pontos por metro na frente e 1.000 atrás.
// NÚMEROS: o vão entre os olhos é 1,18 olho (com 1,6 parece outra espécie). Altura do homem = 7,7 a 8,3 cabeças.
// CUIDADO: `magro` acima de 1 cava um buraco de caveira debaixo da maçã; `arcada` acima de 1,1 vira homem das cavernas.
import { C, I, J, crista, fb, gauss, haste, limita, mistura, n3, ovo, suave, vezes } from './massa.js';
export const cranio = (X, Y, Z) => J(ovo(X, Y, Z, 0, 3.1, -1.3, 7.35, 7.9, 9.1), ovo(X, Y, Z, 0, 3.7, 3.1, 6.35, 5.6, 5.7), 1.5); // é dele que o cabelo nasce
const cadeia = (x, y, z, P, r) => { let d = 9; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1]; d = Math.min(d, haste(x, y, z, a[0], a[1], a[2], b[0], b[1], b[2], a[3] ?? r, b[3] ?? r)); } return d; };
/** Orelha com borda enrolada, dobra de dentro, trago e lóbulo. `a` = o lado, já sem sinal. */
export function orelha(a, Y, Z) {
  const x = a - 7.75, y = Y + 0.75, z = Z + 1.6; if (Math.abs(x) > 4 || Math.abs(y) > 5 || Math.abs(z) > 4.5) return 9; const s = Math.sin(0.5), c = Math.cos(0.5), u0 = x * s - z * c, w = x * c + z * s, ti = 0.16, u = u0 * Math.cos(ti) - y * Math.sin(ti), v = y * Math.cos(ti) + u0 * Math.sin(ti); // u = para trás, v = para cima, w = para fora
  const rw = 1.72 * (1 + 0.1 * limita(v / 3)), k = Math.hypot(u / rw, (v - 0.05) / 3.05), g = Math.hypot(u / rw ** 2, (v - 0.05) / 3.05 ** 2) || 1e-6, e = (k * (k - 1)) / g; let d = I(e, Math.abs(w + 0.05 * u) - 0.2, 0.18);
  const an = Math.atan2(v, u), aro = suave(-2.3, -1.6, an) * (1 - suave(2.75, 3.1, an)) + suave(2.9, 3.14, an); d = J(d, Math.hypot(e + 0.22, w - 0.16) - 0.27 * (0.45 + 0.55 * limita(aro)), 0.18);
  d = J(d, cadeia(u, v, w, [[0.35, -1.9, 0.12], [0.85, -0.6, 0.2], [0.75, 0.6, 0.2], [0.1, 1.5, 0.12]], 0.26), 0.3); d = J(d, haste(u, v, w, 0.75, 0.6, 0.2, 0.95, 1.6, 0.05, 0.22, 0.16), 0.3);
  d = C(d, ovo(u, v, w, -0.3, -0.35, 0.5, 0.78, 1.1, 0.62), 0.22); d = C(d, ovo(u, v, w, -0.45, 1.15, 0.45, 0.7, 0.55, 0.4), 0.2);
  return J(J(d, ovo(u, v, w, -1.15, -0.55, 0.25, 0.42, 0.62, 0.36), 0.3), ovo(u, v, w, -0.1, -2.62, 0, 0.85, 0.8, 0.27), 0.35);
}
/** magro = quanto a face afunda; maca, arcada, queixo, queixada, nariz (salto) e largo (asas) multiplicam a medida; cansado = queda da pálpebra e bolsa; torto = quanto foge do meio; rugas de 0 a 1.
 * olho = { x: o centro, meia: meia fenda, r: o globo, abre: a altura da fenda }. */
export function fazRosto({ magro = 1, maca = 1, arcada = 1, queixo = 1, queixada = 1, nariz = 1, largo = 1, cansado = 1, torto = 1, rugas = 1, pescoco = 1, olho = {} } = {}) {
  const { x: EX = 3.18, meia = 1.46, r: ER = 1.24, abre = 1 } = olho, EZ = 6.45, nz = (z) => 8 + (z - 8) * nariz;
  const cima = (u) => (u <= -1 || u >= 1 ? 0 : 0.44 * abre * (1 - u * u) ** 0.62 * (1 - 0.18 * u)) - 0.1 * cansado * u, baixo = (u) => (u <= -1 || u >= 1 ? 0 : -0.4 * abre * (1 - u * u) ** 0.8 * (1 + 0.15 * u)) - 0.1 * cansado * u;
  /** A fenda do olho, vista de frente: negativo dentro. px = a partir do centro do olho, para fora. */
  const fenda = (px, py) => { const u = px / meia, a = Math.max(py - cima(u), baixo(u) - py) * 0.85; return Math.abs(u) > 1 ? Math.max(a, (Math.abs(u) - 1) * meia) : a; };
  function f(X, Y, Z) {
    X += torto * (0.16 * suave(-1, -9, Y) - 0.13 * gauss(Y + 2.2, 1.7) * suave(7, 10, Z)); const l = X > 0 ? 1 : -1, a = Math.abs(X), yb = Y - 0.09 * torto * l * suave(3, -1, Y); let d = cranio(X, Y, Z);
    d = C(d, ovo(a, Y, Z, 8.6, 1.4, 4.6, 1.9, 2.8, 2.6), 1.6); // a têmpora
    d = J(d, cadeia(a, yb, Z, [[0.7, 1.15, 7.95], [2.4, 1.55, 7.85], [4.7, 1.05, 6.1]], 0.85 * arcada), 1.1);
    d = J(d, ovo(a, Y, Z, 0, -2.9, 3.0, 6.3, 5.3, 5.6), 1.8); d = J(d, ovo(a, Y, Z, 0, -5.2, 4.7, 4.3, 4.0, 4.0), 1.6); // o meio da face e a maxila
    d = J(d, ovo(a, Y, Z, 0, -6.4, 2.6, 5.15, 4.3, 5.0), 1.8); d = J(d, cadeia(a, Y, Z, [[5.75, -4.2, -0.6, 0.9 * queixada], [5.15, -7.0, 0.2, 1.05 * queixada], [3.5, -9.0, 3.7, 1.0 * queixada], [1.3, -10.2, 6.4, 1.1 * queixada]]), 1.3);
    d = J(d, ovo(a, Y, Z, 0.55, -9.75, 7.25, 1.55 * queixo, 1.45 * queixo, 1.45 * queixo), 0.9);
    d = J(d, ovo(a, Y, Z, 4.2, -2.4, 5.3, 2.0 * maca, 1.35 * maca, 2.0 * maca), 1.9); d = J(d, haste(a, Y, Z, 5.2, -2.0, 4.0, 6.3, -1.3, 0.0, 0.72 * maca), 2.2); // a maçã, e o arco dela até a orelha
    if (magro > 0.02) d = C(d, ovo(a, Y, Z, 7.15 + 0.6 * (1 - magro), -5.6, 4.4, 1.6, 2.2, 2.6), 2.4 * magro);
    d = J(d, ovo(a, Y, Z, 0, -6.3, 6.4, 3.1, 2.4, 2.75), 1.2); // a boca, por cima dos dentes
    // o olho: a órbita, o globo e as pálpebras em volta dele
    const ea = a - EX, re = Math.hypot(ea, yb, Z - EZ); d = C(d, ovo(a, yb, Z, EX - 0.03, -0.2, 8.5, 2.35, 1.45, 1.7), 0.9); d = J(d, haste(a, yb, Z, 2.2, 1.2, 7.55, 4.6, 0.75, 6.55, 0.5, 0.45), 0.7);
    d = J(d, Math.max(re - ER - 0.23, Math.abs(ea) - meia - 0.44), 0.35); d = C(d, Math.abs(re - ER - 0.36) * 0.8 + Math.abs(yb - 0.62 + 0.12 * ea) - 0.09, 0.16);
    if (cansado > 0) { d = J(d, cadeia(a, yb, Z, [[1.95, -0.95, 7.35], [3.2, -1.25, 7.45], [4.3, -1.0, 6.75]], 0.26 * cansado), 0.7); d = C(d, cadeia(a, yb, Z, [[1.7, -1.0, 8.3], [2.7, -1.95, 8.35], [3.9, -2.2, 7.7]], 0.04), 0.75 * Math.min(1, cansado) + 0.01); } // bolsa e olheira
    d = -J(-d, Math.max(fenda(ea, yb), EZ - Z), 0.05); d = J(d, ovo(a, yb, Z, EX - meia + 0.04, 0.02, 7.0, 0.2, 0.16, 0.35), 0.12); d = Math.min(d, re - ER);
    // o nariz: osso com degrau, ponta, asas e ventas
    d = J(d, cadeia(a, Y, Z, [[0, 0.7, 8.0, 0.72], [0, -0.7, nz(9.0), 0.66], [0, -1.7, nz(9.95), 0.78], [0, -3.1, nz(10.35), 0.74]]), 0.65); d = J(d, ovo(a, Y, Z, 0.5 * largo, -2.2, nz(8.8), 0.8, 1.7, 1.15), 0.6); d = J(d, ovo(a, Y, Z, 0, -3.68, nz(10.45), 0.78 * largo, 0.76, 0.94), 0.42); d = J(d, ovo(a, Y, Z, 1.12 * largo, -3.78, nz(9.25), 0.58, 0.66, 1.08), 0.55); d = J(d, haste(a, Y, Z, 0, -4.2, nz(10.6), 0, -4.75, nz(9.2), 0.36), 0.25);
    d = C(d, ovo(a, Y, Z, 0.72 * largo, -4.5, nz(9.95), 0.36, 0.46, 0.64), 0.14); d = C(d, cadeia(a, Y, Z, [[0.95 * largo, -3.3, nz(10.3)], [1.5 * largo, -3.15, nz(9.7)], [1.88 * largo, -3.65, nz(9.2)], [1.8 * largo, -4.4, nz(9.0)]], 0.03), 0.34); d = C(d, haste(a, Y, Z, 0, -4.95, 9.75, 0, -5.45, 9.85, 0.16), 0.3);
    // a boca
    d = J(d, ovo(a, Y, Z, 0.7, -5.97, 8.42, 1.25, 0.31, 0.66), 0.35); d = J(d, haste(a, Y, Z, 1.2, -6.08, 8.45, 2.65, -6.46, 7.45, 0.26, 0.12), 0.4); d = J(d, ovo(a, Y, Z, 0, -6.8, 8.42, 1.75, 0.4, 0.7), 0.38); d = J(d, haste(a, Y, Z, 1.0, -6.82, 8.35, 2.5, -6.56, 7.45, 0.28, 0.1), 0.4);
    d = C(d, cadeia(a, Y, Z, [[0, -6.4, 9.45], [0.7, -6.3, 9.3], [1.6, -6.36, 8.75], [2.75, -6.56, 7.75]], 0.05), 0.15); d = C(d, haste(a, Y, Z, 0, -7.9, 9.2, 1.3, -7.8, 8.8, 0.25), 0.7); d = C(d, cadeia(a, Y, Z, [[2.95, -6.75, 7.75], [3.25, -7.7, 7.2], [3.1, -8.7, 6.7]], 0.05), 0.5); d = C(d, cadeia(a, Y, Z, [[1.95, -3.6, 9.15], [2.75, -5.0, 8.45], [3.35, -6.5, 7.6]], 0.1), 0.6); // a linha, o sulco do queixo, o canto, e do nariz à boca
    d = J(d, orelha(a, Y, Z), 0.35); d = J(d, ovo(a, Y, Z, 6.95, -0.8, -1.2, 0.8, 1.9, 0.9), 0.5);
    if (pescoco) { d = J(d, haste(a, Y, Z, 0, -6, -1.6, 0, -22, -2.6, 5.15 * pescoco, 5.2 * pescoco), 1.8); d = J(d, haste(a, Y, Z, 6.0, -4.2, -2.0, 1.5, -18.6, 2.3 * pescoco, 0.95, 0.75), 1.1); d = J(d, ovo(a, Y, Z, 0, -13.0, 2.75 * pescoco, 1.0, 1.6, 0.95), 1.2); d = J(d, haste(a, Y, Z, 2.2, -5, -6.4, 7.5, -20, -5, 1.6, 2.6), 2.2); } // o tubo, os dois cordões, o pomo e a nuca até o ombro
    if (rugas && Z > 3 && Math.abs(d) < 0.6) { d += rugas * (0.05 * suave(2.6, 3.4, Y) * suave(6.6, 5.4, Y) * suave(5.2, 2.6, a) * Math.max(0, Math.sin(Y * 4.6 + 0.9 * Math.sin(X * 0.5) + 1.3 * n3(X * 0.5, Y * 0.3, 3))) ** 5 + 0.055 * gauss(a - 0.55 - 0.1 * (Y - 1), 0.14) * suave(0.3, 0.9, Y) * suave(2.6, 1.8, Y)); const px = a - 4.75; if (px > 0 && px < 2) d += rugas * 0.045 * suave(0, 0.35, px) * suave(1.9, 0.9, px) * Math.max(0, Math.cos(((yb + 0.1) / (0.6 + px)) * 9)) ** 5; } // testa, entre os olhos e pé de galinha
    return d;
  }
  return { f, cranio, fenda, cima, EX, EZ, ER, meia, torto };
}
/** A pele do rosto. `barba` = barba por fazer, em pontos escuros (0 a 1); `sujo` = encardido; `iris` = [borda, meio]. */
export function tintaRosto(R, X0, Y, Z, { ceu = 1, vale = 0, quina = 0 } = {}, { pele = [[170, 141, 123], [145, 116, 99], [108, 82, 69]], barba = 1, sujo = 1, iris = [[74, 62, 46], [118, 104, 78]], pelo = [50, 39, 31], labio = [132, 94, 82] } = {}) {
  const X = X0 + 0.16 * R.torto * suave(-1, -9, Y), a = Math.abs(X), l = X > 0 ? 1 : -1, yb = Y - 0.09 * R.torto * l * suave(3, -1, Y), ea = a - R.EX, re = Math.hypot(ea, yb, Z - R.EZ);
  if (re < R.ER + 0.03 && R.fenda(ea, yb) < 0.06) { const gx = X - l * R.EX, gy = yb + 0.05, r = Math.hypot(gx + 0.02, gy); let c = mistura([158, 146, 132], [120, 92, 82], suave(0.55, 1.4, Math.abs(ea)) + 0.25 * suave(0.6, 0.75, fb(ea * 3, yb * 9, 4))); if (r < 0.64) { c = mistura(mistura(iris[0], iris[1], n3(Math.atan2(gy, gx) * 9 + 40, r * 3, 2) * suave(0.62, 0.3, r)), [24, 20, 17], suave(0.5, 0.62, r)); if (r < 0.27) c = [9, 8, 8]; } return [...vezes(c, 0.42 + 0.58 * suave(0, 0.34, R.cima(limita(ea / R.meia, -0.99, 0.99)) - yb)), 0, 0.1, 0]; } // o branco é cinzento, e a pálpebra faz sombra nele
  const m1 = fb(X * 0.32 + 9, Y * 0.32, Z * 0.32), m2 = fb(X * 1.1, Y * 1.1 + 5, Z * 1.1), poro = n3(X * 11, Y * 11, Z * 11), f2 = n3(X * 26, Y * 26, Z * 26); let c = mistura(pele[1], pele[0], suave(0.35, 0.7, m1 * 0.6 + m2 * 0.4)), h = (poro - 0.5) * 1.6e-4 + (f2 - 0.5) * 0.6e-4 - 1.4e-4 * suave(0.88, 1, crista(n3(X * 4 + m2, Y * 4, Z * 4))), asp = 0.56 + 0.12 * poro;
  c = mistura(c, [162, 104, 88], 0.6 * gauss(Math.hypot(X, Y + 3.4, Z - 10.4), 1.7) + 0.42 * gauss(Math.hypot(a - 4.6, (Y + 2.8) * 1.2), 1.9) * suave(3, 5, Z) + 0.4 * suave(7.2, 8.2, a)); c = mistura(c, [116, 82, 74], 0.5 * gauss(Math.hypot(ea * 0.8, (yb + 0.55) * 1.1), 1.5) * suave(5, 6.5, Z)); c = mistura(c, pele[2], 0.45 * suave(0.62, 0.8, fb(X * 0.55 + 30, Y * 0.55, Z * 0.55))); c = vezes(c, 0.94 + 0.1 * poro + 0.05 * f2); // sol no nariz, na maçã e na orelha; olheira; manchas
  const lb = Math.max(Math.abs(Y + 6.42 + 0.1 * a) - 0.43 * Math.max(0, 1 - (a / 2.6) ** 2) ** 0.7, a - 2.6); if (Z > 6.8 && lb < 0.15) { const w = suave(0.12, -0.12, lb); c = mistura(c, labio, 0.6 * w); h += w * 1.2e-4 * Math.cos(X * 11 + 2 * m2); asp -= 0.1 * w; }
  if (barba > 0) { let ba = suave(-2.9, -6.1, Y - 0.62 * (a - 3.2) * suave(2.4, 3.4, a) + 1.6 * (fb(X * 0.5 + 40, Y * 0.5, Z * 0.5) - 0.5)) * suave(-14.8, -11.8, Y) * suave(-2.6, -0.4, Z + 0.2 * (Y + 6)) * suave(-0.02, 0.28, lb + (Z < 6.8 ? 1 : 0)) * suave(0.12, 0.4, fb(X * 0.8 + 3, Y * 0.8, Z * 0.8) + 0.16 * suave(5, 7.5, Z)) * suave(7.3, 6.9, a + 0.5 * suave(-6, -4, Y)); ba = barba * Math.max(ba, 0.75 * suave(5.9, 6.3, a) * suave(7.4, 7.1, a) * suave(2.6, 1.7, Z) * suave(0.2, 0.9, Z) * suave(-5, -3.5, Y) * suave(3.4, 1.6, Y)); /* a costeleta acaba na altura da testa: o cabelo cobre o resto */ if (ba > 0.01) { const p = X * 0.62 + Y * 0.54 + Z * 0.57, q = X * -0.71 + Y * 0.7 + Z * 0.1, t = X * 0.35 + Y * 0.47 - Z * 0.81, pt = suave(0.42, 0.7, 0.4 * n3(p * 11, q * 11, t * 11) + 0.6 * n3(p * 19, q * 19, t * 19)); c = mistura(c, [104, 86, 74], 0.55 * ba); c = mistura(c, [62, 50, 42], 0.52 * ba * pt); h += ba * pt * 1.1e-4; asp += 0.12 * ba; } }
  { const t = limita((a - 1.0) / 4.1), cy = 1.72 + 0.5 * Math.sin(t * 2.3) - 0.75 * t * t - 0.12 * l * R.torto, lg = 0.5 * (1 - 0.6 * t) * suave(0, 0.1, t), dy = Math.abs(yb - cy); if (Z > 4 && a > 0.8 && a < 5.4 && dy < 1) { const fio = n3(a * 3.2 + yb * 2.5 * (yb > cy ? -1 : 1), yb * 13 - a * 3, 7), w = suave(lg + 0.16, lg - 0.18, dy + 0.35 * (fio - 0.5)) * suave(5.3, 4.8, a); c = mistura(c, pelo, w * (0.6 + 0.38 * suave(0.25, 0.55, fio))); h += w * fio * 5e-4; asp += 0.15 * w; } } // a sobrancelha é tinta e relevo, em fio deitado: não precisa de malha
  const suj = sujo * (0.75 * suave(-10.5, -14.5, Y) * (0.4 + 0.6 * m1) + 0.7 * suave(0.56, 0.74, fb(X * 0.7 + 70, Y * 0.7, Z * 0.7 + 5)) + 0.35 * suave(0.2, 0.7, vale)); c = mistura(c, [84, 66, 53], 0.55 * limita(suj)); c = vezes(c, (0.5 + 0.5 * suave(0.12, 0.85, ceu)) * (1 - 0.28 * suave(0.35, 0.9, vale)) * (1 + 0.05 * suave(0.2, 0.6, quina))); if (re < R.ER + 0.38 && Math.abs(R.fenda(ea, yb)) < 0.12) c = mistura(c, [96, 60, 52], 0.7); // a beira da pálpebra é vermelha
  return [...c, h, asp + 0.1 * limita(suj), 0];
}
