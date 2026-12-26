// PESOS DE GENTE VESTIDA: quem leva cada ponto do corpo e da roupa, por conta e não por pincel. Uma conta só para todas as camadas: o pano e a pele dobram juntos, e um não fura o outro.
// PROVADO EM: gente de túnica e capuz, com o braço erguido e o passo fundo. Sem isto a murça se partia na axila e a saia ia toda atrás de uma perna.
// PEDE: massa.js. Metros; esqueleto de 24 ossos no padrão de nomes do Unreal (pelvis, spine_01 a 03, neck_01, head, clavicle_, upperarm_, lowerarm_, hand_, thigh_, calf_, foot_, ball_ com _l e _r; +x = _l).
// POR QUE FUNCIONA: o braço entra aos poucos, pela diferença entre "distância até o tronco" e "distância até o braço", numa faixa de 10 cm (14 na murça). A saia se divide entre as duas coxas por x, com até 55% da bacia no meio de trás.
//   const W = fazPesos({ ombro: [0.178, 1.425, -0.035], cotovelo: [0.370, 1.233, -0.035], punho: [0.556, 1.047, -0.035] });
//   W.pesos(x, y, z)                    // tronco, braço e saia
//   W.pesos(x, y, z, { perna: 1 })      // perna de verdade (−1 = a direita): nunca se divide com a outra, a não ser no quadril
//   W.pesos(x, y, z, { capuz: true })   // murça e capuz: não vão com a cabeça
//   quatro(p, NOMES) devolve os 4 maiores, já somando 255
// NÚMEROS: faixas de altura no homem de 1,76 m: bacia a spine_01 de 0,995 a 1,105; a spine_02 de 1,112 a 1,236; a spine_03 de 1,25 a 1,38; coxa de 0,985 a 0,845; joelho de 0,592 a 0,474. Para outro tamanho, `esc`.
// OSSOS DE SAIA (opcional, `saia: true`): saia_f_l, saia_f_r, saia_t_l e saia_t_r, filhos das coxas; parados valem o mesmo que a coxa, e corpo-caido.js os usa para deitar o pano.
// FERRO É O CONTRÁRIO: peso igual no peito inteiro e na cinta inteira (`duro`), com a curva espalhada pela barriga; dobra curta amassa a chapa.
import { limita, mix, suave } from './massa.js';
const seg = (p, a, b) => { const X = b.map((v, i) => v - a[i]), L2 = X[0] ** 2 + X[1] ** 2 + X[2] ** 2, t = ((p[0] - a[0]) * X[0] + (p[1] - a[1]) * X[1] + (p[2] - a[2]) * X[2]) / L2, q = limita(t); return [t * Math.sqrt(L2), Math.hypot(p[0] - a[0] - X[0] * q, p[1] - a[1] - X[1] * q, p[2] - a[2] - X[2] * q)]; };
/** `tronco(x, y, z)` e `braco(ax, y, z)` = distâncias, se você já as tem; senão ele usa um tronco oval e um braço de raio `rb`. */
export function fazPesos({ ombro = [0.178, 1.425, -0.035], cotovelo = [0.370, 1.233, -0.035], punho = [0.556, 1.047, -0.035], esc = 1, rb = 0.045, tronco = null, braco = null, saia = false } = {}) {
  const O = ombro, L1 = Math.hypot(...cotovelo.map((v, i) => v - O[i])), L2 = Math.hypot(...punho.map((v, i) => v - cotovelo[i])), dir = cotovelo.map((v, i) => (v - O[i]) / L1);
  const corpo = tronco ?? ((x, y, z) => { const Y = y / esc, a = (Y > 1.38 ? mix(0.152, 0.058, suave(1.38, 1.5, Y)) : 0.15) * esc, b = (Y > 1.38 ? mix(0.1, 0.06, suave(1.38, 1.5, Y)) : 0.1) * esc; return (Math.hypot(x / a, z / b) - 1) * b; }), nu = braco ?? ((ax, y, z) => { const p = [ax, y, z]; return Math.min(seg(p, O, cotovelo)[1], seg(p, cotovelo, punho)[1]) - rb * esc; });
  /** Quanto se andou no braço a partir do ombro (negativo antes dele). */
  const aoLongo = (x, y, z) => { const p = [Math.abs(x), y, z], [s, d1] = seg(p, O, cotovelo), [s2, d2] = seg(p, cotovelo, punho); return d2 < d1 && s2 > 0 ? L1 + s2 : Math.min(s, L1); };
  const doOmbro = (x, y, z, meio = 0.05) => { const ax = Math.abs(x), s = (ax - O[0]) * dir[0] + (y - O[1]) * dir[1] + (z - O[2]) * dir[2]; return suave(-meio * esc, meio * esc, corpo(x, y, z) - nu(ax, y, z)) * suave(-0.055 * esc, 0.05 * esc, s) * suave(O[0] * 0.5, O[0] * 0.9, ax); };
  function pesos(X, Y, Z, { perna = 0, capuz = false } = {}) {
    const W = {}, poe = (n, w) => { if (w > 0.002) W[n] = (W[n] ?? 0) + w; }, l = perna || (X >= 0 ? 1 : -1), Q = l > 0 ? '_l' : '_r', x = X / esc, y = Y / esc, z = Z / esc; let resta = 1;
    if (!perna && y > 0.8) { const w = doOmbro(X, Y, Z, capuz ? 0.07 : 0.05); if (w > 0) { const s = aoLongo(X, Y, Z) / esc, a = L1 / esc, b = (L1 + L2) / esc, c = suave(a - 0.052, a + 0.052, s), m = suave(b - 0.03, b + 0.022, s); poe('upperarm' + Q, w * (1 - c)); poe('lowerarm' + Q, w * c * (1 - m)); poe('hand' + Q, w * c * m); resta = 1 - w; } }
    if (resta <= 0.002) return W; const clav = perna ? 0 : suave(0.035, 0.15, Math.abs(x)) * suave(1.33, 1.44, y) * 0.75, cab = capuz ? 0 : suave(-0.026, 0.026, y - (1.562 - 0.4 * z)), pes = suave(-0.04, 0.032, y - (1.488 - 0.25 * z)) * (capuz ? 0.35 : 1); poe('clavicle' + Q, resta * clav * (1 - pes));
    const r = resta * (1 - clav * (1 - pes)), a = suave(0.995, 1.105, y), b = suave(1.112, 1.236, y), c = suave(1.25, 1.38, y), coxa = suave(0.985, 0.845, y); poe('head', r * cab); poe('neck_01', r * pes * (1 - cab)); poe('spine_03', r * c * (1 - pes)); poe('spine_02', r * b * (1 - c)); poe('spine_01', r * a * (1 - b)); poe('pelvis', r * (1 - a) * (1 - coxa)); if (coxa <= 0) return W;
    if (perna) { const outra = y > 0.76 ? suave(0.03, -0.03, x * l) * suave(0.76, 0.83, y) : 0, j = suave(0.592, 0.474, y + z * 0.25), p = suave(0.142, 0.082, y + limita(z, 0, 0.1) * 0.12), t = suave(0.078, 0.142, z) * suave(0.1, 0.06, y); poe('thigh' + Q, r * coxa * (1 - j) * (1 - outra)); poe('thigh' + (l > 0 ? '_r' : '_l'), r * coxa * outra); poe('calf' + Q, r * coxa * j * (1 - p)); poe('foot' + Q, r * coxa * j * p * (1 - t)); poe('ball' + Q, r * coxa * j * p * t); return W; }
    const tr = suave(0.05, -0.05, z), La = mix(0.045, mix(0.11, 0.1, tr), suave(0.9, 0.62, y)), e = suave(-La, La, x), qd = tr * suave(0.1, 0, Math.abs(x)) * mix(0.35, 0.55, suave(0.6, 0.8, y)), ba = saia ? suave(0.92, 0.72, y) * Math.min(1, Math.abs(z) / 0.09) : 0, fr = z > 0 ? 'saia_f' : 'saia_t', k = suave(0.69, 0.55, y) * (0.4 * suave(0.01, -0.09, z) + 0.42 * suave(0, 0.1, z)); // até 42% da canela na barra: sem isso ela fica dura como tábua em cima da coxa erguida
    poe('pelvis', r * coxa * qd); for (const [q, w0] of [['_l', e], ['_r', 1 - e]]) { const w = r * coxa * w0 * (1 - qd); poe('thigh' + q, w * (1 - k) * (1 - ba)); poe(fr + q, w * (1 - k) * ba); poe('calf' + q, w * k); } return W;
  }
  return { pesos, doOmbro, aoLongo, L1, L2 };
}
/** Chapa de ferro no tronco (Peitoral): bacia, spine_01, spine_02 e spine_03. Acima de `y1` e abaixo de `y0` o peso não muda: ali ela é dura. */
export const duro = (y, { y0 = 1.07, y1 = 1.38, baixo = [0.5, 0.2, 0.3, 0], cima = [0, 0, 0.35, 0.65] } = {}) => { const k = suave(y0, y1, y), v = baixo.map((b, i) => b + (cima[i] - b) * k); return { pelvis: v[0], spine_01: v[1], spine_02: v[2], spine_03: v[3] }; };
/** Peça dura presa num pano (bolsa, faca, fivela): o peso de um ponto só vale para a peça inteira. */
export const rigido = (pesos, p) => { const w = pesos(...p); return () => w; };
/** Os quatro maiores, em bytes que somam 255: { J: [4 índices], W: [4 pesos] }. */
export function quatro(p, nomes) { const e = Object.entries(p).sort((a, b) => b[1] - a[1]).slice(0, 4), s = e.reduce((a, b) => a + b[1], 0) || 1, W = [0, 1, 2, 3].map((i) => Math.round(((e[i]?.[1] ?? 0) / s) * 255)); W[0] += 255 - W.reduce((a, b) => a + b, 0); return { J: [0, 1, 2, 3].map((i) => { if (!e[i]) return 0; const k = nomes.indexOf(e[i][0]); if (k < 0) throw new Error(`osso que não existe: ${e[i][0]}`); return k; }), W }; }
