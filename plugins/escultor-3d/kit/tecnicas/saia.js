// SAIA DE PANO QUE CAI: túnica, saiote ou kilt com gomos em volta, quatro pregas fundas atrás, franzido no cinto, avesso de verdade e o quadril fechado por baixo.
// PROVADA EM: túnica de aldeão. Sem as pregas de trás a saia esticava em leque, e sem o quadril fechado as coxas acabavam em toco.
// PEDE: massa.js e pano.js (a barra). Os pesos dela estão em pesos.js. Metros; a saia é em volta do eixo y e +z é a frente.
// POR QUE FUNCIONA: o perfil abre em sino; o gomo cresce de nada no cinto até o máximo na barra; e as pregas de trás são pano guardado, que abre quando as pernas abrem, em vez de a trama esticar.
//   const S = fazSaia({ cinto: 1.0, barra: 0.562 });
//   malha: pele(S.f, caixa, 0.0028, 4.5) (folga 4,5: dobra funda engana o salto dos cubos), limpa com some = (x, y, z) => S.abaixo(x, y, z), enxuga com maior 0,022 na barra e 0,035 atrás, conserta, avesso(M, (x, y, z) => y < 0.985, 0.0068)
//   const Q = quadril({ perna: (x, y, z, lado) => distancia });     // as duas coxas inteiras, unidas num quadril fechado
//   sombra: use S.oca, senão a perna debaixo da saia sai preta
// NA DIAGONAL: barra: (th) => 0.62 + 0.2 * suave(-0.4, 0.4, Math.sin(th)) cobre a coxa direita inteira e só um pedaço da esquerda. A malha sai limpa; vestida e em movimento ainda não foi provada.
// NÚMEROS: gomo de até 4 cm na barra, 10 em volta; pregas de trás a 0,18, 0,62, −0,27 e −0,72 rad do meio, com 2,8 cm de fundo; avesso a 6,8 mm; a coxa fica 1 cm para dentro do pano.
// CUIDADO: caída de costas e vista dos pés, a barra ainda arma como tenda. De cima, na câmera do jogo, passa.
import { I, J, gauss, mix, n3, ovo, prega, suave } from './massa.js';
import { barraPuida } from './pano.js';
/** Lê uma tabela [y, meia largura, meia grossura, meio em z] sem fazer barriga nem quina. */
export const perfil = (T) => { const n = T.length; return (y) => { if (y <= T[0][0]) return T[0].slice(1); if (y >= T[n - 1][0]) return T[n - 1].slice(1); let i = 0; while (T[i + 1][0] < y) i++; const a = T[Math.max(0, i - 1)], b = T[i], c = T[i + 1], d = T[Math.min(n - 1, i + 2)], h = c[0] - b[0], t = (y - b[0]) / h, t2 = t * t, t3 = t2 * t; return b.slice(1).map((v, k) => (2 * t3 - 3 * t2 + 1) * v + (t3 - 2 * t2 + t) * ((c[k + 1] - a[k + 1]) / (c[0] - a[0])) * h + (3 * t2 - 2 * t3) * c[k + 1] + (t3 - t2) * ((d[k + 1] - b[k + 1]) / (d[0] - b[0])) * h); }; };
export const oval = (P, x, y, z) => { const [a, b, c = 0] = P(y), Z = z - c, k = Math.sqrt((x / a) ** 2 + (Z / b) ** 2), g = Math.sqrt((x / (a * a)) ** 2 + (Z / (b * b)) ** 2); return g < 1e-9 ? -Math.min(a, b) : ((k * (k - 1)) / g) * 0.94; };
/** Um homem magro de 1,76 m, com o cinto a 1,0. */
export const SINO = [[0.5, 0.235, 0.172, 0.004], [0.56, 0.23, 0.168, 0.004], [0.68, 0.212, 0.158, 0.002], [0.8, 0.193, 0.146, 0], [0.9, 0.176, 0.133, -0.002], [0.965, 0.156, 0.117, 0], [1.0, 0.144, 0.107, 0.001], [1.04, 0.157, 0.118, 0.002], [1.1, 0.167, 0.124, 0.003]];
export const PREGAS = [[0.18, 0.1, 1], [0.62, 0.11, 0.85], [-0.27, 0.105, 0.95], [-0.72, 0.11, 0.8]]; // [volta a partir do meio das costas, largura, força]
/** `tab` = o perfil; `cinto` = a altura em que o pano é apertado; `barra` = a altura de baixo (número ou função da volta); `gomos`, `fundo` = quantos e quão fundos; `alto` = onde a peça acaba em cima. */
export function fazSaia({ tab = SINO, cinto = 1.0, barra = 0.562, alto = 1.08, gomos = 10, fundo = 0.04, pregas = PREGAS, franzido = 0.006, puido = 1 } = {}) {
  const P = perfil(tab), bar = barraPuida(barra, puido), baixo = tab[0][0], meioC = cinto - baixo, volta = (x, z) => Math.atan2(x, z);
  /** Quanto o pano sai (+) ou entra (−) ali. */
  const dobra = (x, y, z) => { const th = volta(x, z), c = Math.cos(th), n = Math.sin(th); let t = 0; if (y < cinto) { const k = suave(cinto - 0.015, cinto - 0.68 * meioC, y), f = th * gomos + 6 * (n3(c * 1.4 + 5, y * 1.7, n * 1.4 + 3) - 0.5) + 0.7 * Math.sin(th * 3 + 1) + (y - baixo - 0.1) * 1.1 * Math.sin(th * 2), at = suave(-0.25, -0.75, c); t = k * (0.55 + 0.9 * n3(c * 1.8 + 1, 2, n * 1.8)) * fundo * ((0.5 + 0.5 * Math.sin(f)) ** 1.6 - 0.38); let p = 0; for (const [a0, w0, h0] of pregas) { let e = th - Math.PI - a0 - 0.05 * Math.sin(y * 11 + a0 * 9); e = Math.atan2(Math.sin(e), Math.cos(e)); p += h0 * (gauss(e, w0) - 0.72 * gauss(e - w0 * 1.75, w0 * 0.66)); } if (pregas.length) t = mix(t, k * (fundo * 0.71 * p + 0.004), at); t += k * 0.009 * (prega(n3(c * 5.5 + 9, y * 2.2, n * 5.5)) - 0.5); }
    return t + gauss(y - cinto + 0.01, 0.055) * (1 - 0.96 * gauss(y - cinto + 0.001, 0.016)) * franzido * Math.sin(th * 27 + 9 * n3(c * 2.5, y * 6, n * 2.5 + 7)) * (0.4 + 1.1 * n3(c * 4 + 3, 1, n * 4)); }; // o franzido: forte acima e abaixo da corda, nada debaixo dela
  const lisa = (x, y, z) => Math.max(oval(P, x, y, z), y - alto), f = (x, y, z) => { let d = lisa(x, y, z); if (d > 0.12) return d - 0.055; d += 0.0045 * gauss(y - cinto + 0.001, 0.013) - dobra(x, y, z); if (y < baixo + 0.14) d -= 0.002 * gauss(y - bar(volta(x, z)) - 0.009, 0.007); return Math.max(d, baixo - y); }; // a bainha tem 2 mm a mais de pano
  return { f, lisa, dobra, barra: bar, volta, abaixo: (x, y, z) => y < bar(volta(x, z)), oca: (x, y, z) => { const d = f(x, y, z); return y < cinto - 0.1 ? Math.max(d, -Math.max(d + 0.01, y - cinto + 0.12), bar(volta(x, z)) - y) : d; } };
}
/** O corpo por baixo: as duas pernas se juntam num quadril e um cós fecha o vão até a roupa. `perna(x, y, z, lado)` = a distância até uma perna. */
export const quadril = ({ perna, y0 = 0.72, bacia = [0, 0.885, -0.008, 0.128, 0.08, 0.088], cos = [0, 0.962, 0.001, 0.143, 0.013, 0.106], alto = 0.95 }) => (x, y, z) => { const l = x > 0 ? 1 : -1; let d = perna(x, y, z, l); if (y > y0) { d = J(d, perna(x, y, z, -l), 0.035); d = J(d, ovo(x, y, z, ...bacia), 0.03); d = I(d, y - alto, 0.03); d = J(d, ovo(x, y, z, ...cos), 0.012); d -= 0.004 * (prega(n3(x * 12, y * 16, z * 12)) - 0.6); } return d; };
