// CORPO LISO: as contas que fizeram um corpo inteiro sem degrau, sem risco e na linha do desenho. Metros; x = lado, y = altura, z = frente.
// PEDE: massa.js. USO, nesta ordem:
//   1. const cru = (x, y, z) => ...                                  tronco e pernas, SEM os braços, só com ovos e hastes: o volume
//   2. const T = tabela([[y, meiaLargura, frente, costas], ...])     as medidas do contorno azul, em metros
//   3. const fechado = naLinha(cru, T, { de: 0.5, ate: 1.4 })        cada altura é esticada até o azul; mudou o volume, a silhueta se acerta sozinha
//   4. relevo: f - calombo(...) - sulco(...)                         osso, tendão e dobra entram somados, sem borda
//   5. emenda(nova, velha, a, b)(x, y, z)                            a parte nova entra no corpo pronto por uma faixa, e fora dela devolve a velha exata
//   6. polida(f, 0.015, onde)                                        por último: apaga ondulação e marca de emenda (deixa a conta umas 9 vezes mais lenta)
import { gauss, limita, mix, suave } from './massa.js';

/** Curva que passa pelas linhas de uma tabela [t, a, b, ...], sem quina e sem passar do ponto. */
export function tabela(L) {
  const T = [...L].sort((a, b) => a[0] - b[0]), n = T.length, m = T[0].length;
  const inclina = T.map((_, i) => T[0].slice(1).map((_, k) => { if (!i || i === n - 1) return 0; const a = (T[i][k + 1] - T[i - 1][k + 1]) / (T[i][0] - T[i - 1][0]), b = (T[i + 1][k + 1] - T[i][k + 1]) / (T[i + 1][0] - T[i][0]); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); }));
  return (t) => { t = limita(t, T[0][0], T[n - 1][0]); let i = 0; while (i < n - 2 && t > T[i + 1][0]) i++; const a = T[i], b = T[i + 1], h = b[0] - a[0], u = (t - a[0]) / h, u2 = u * u, u3 = u2 * u, r = []; for (let k = 1; k < m; k++) r.push((2 * u3 - 3 * u2 + 1) * a[k] + (u3 - 2 * u2 + u) * h * inclina[i][k - 1] + (3 * u2 - 2 * u3) * b[k] + (u3 - u2) * h * inclina[i + 1][k - 1]); return r; };
}
/** Até onde `f` chega andando de fora (`longe`) para o meio. `raios` = os lugares da outra direção onde olhar. */
function alcance(f, longe, raios, passo = 0.004) { const h = (t) => { let m = 1e9; for (const r of raios) m = Math.min(m, f(t, r)); return m; }, s = Math.sign(longe); let t = Math.abs(longe); while (t > 0 && h(s * t) > 0) t -= passo; if (t <= 0) return NaN; let a = t, b = t + passo; for (let i = 0; i < 14; i++) { const c = (a + b) / 2; if (h(s * c) > 0) b = c; else a = c; } return a; }
/** Meia largura, frente e costas de uma forma numa altura. A forma vai SEM os braços, que entrariam na largura. */
export function medidas(f, y, { fora = 0.45, fundo = 0.4 } = {}) { const L = (a, n) => Array.from({ length: n }, (_, i) => -a + (2 * a * i) / (n - 1)), zs = L(fundo * 0.6, 25), xs = L(fora * 0.6, 28); return [alcance((x, z) => f(x, y, z), fora, zs), alcance((z, x) => f(x, y, z), fundo, xs), alcance((z, x) => f(x, y, z), -fundo, xs)]; }
/** Estica cada altura de `f` até a tabela [meia largura, frente, costas]. Fora de `de`..`ate` devolve `f`; a passagem tem `borda`. `liso` alisa a escala: sem isso cada altura vira faixa deitada. */
export function naLinha(f, alvo, { de, ate, borda = 0.05, liso = 0.015, passo = 0.01, voltas = 2, ...op }) {
  const n = Math.ceil((ate - de) / passo) + 1, E = [0, 1, 2].map(() => new Float64Array(n).fill(1)), le = (V, y) => { const t = limita((y - de) / passo, 0, n - 1.0001), i = Math.floor(t); return mix(V[i], V[i + 1], t - i); };
  const g = (x, y, z) => { if (y <= de || y >= ate) return f(x, y, z); const a = le(E[0], y), b = mix(le(E[2], y), le(E[1], y), suave(-0.02, 0.02, z)); return f(x / a, y, z / b) * Math.min(a, b, 1); };
  for (let v = 0; v < voltas; v++) { const R = E.map(() => []); for (let i = 0; i < n; i++) { const y = de + i * passo, m = medidas(g, y, op), q = alvo(y), w = suave(de, de + borda, y) * suave(ate, ate - borda, y); m.forEach((a, k) => R[k].push(a > 0.005 ? mix(1, q[k] / a, w) : 1)); }
    R.forEach((r, k) => r.forEach((_, i) => { let s = 0, p = 0; const J = Math.ceil((2 * liso) / passo); for (let j = -J; j <= J; j++) { const o = r[limita(i + j, 0, n - 1)], h = gauss(j * passo, liso); s += o * h; p += h; } E[k][i] *= s / p; })); }
  return g;
}
/** Bojo sem borda: osso, nó, tendão curto. Some com `f - calombo(...)`. Um ovo unido sempre mostra onde começa; este, não. */
export const calombo = (x, y, z, [cx, cy, cz], [a, b, c], alto) => alto * Math.exp(-(((x - cx) / a) ** 2) - ((y - cy) / b) ** 2 - ((z - cz) / c) ** 2);
/** Sulco (fundo > 0) ou crista (fundo < 0) ao longo de uma linha (u -> v): some com `f + sulco(...)`. `linha` = tabela([[u, v, força], ...]), força 0 nas pontas. Medido pela altura da curva, e não por pedaços de reta, que deixam leque. */
export const sulco = (u, v, linha, largura, fundo) => { const [c, k] = linha(u); return k <= 0 ? 0 : fundo * k * gauss(v - c, largura); };
/** Troca `velha` por `nova` entre `a` e `b` (do lado velho para o novo), pela coordenada `eixo` (a altura, se não disser). Fora da faixa devolve uma das duas, exata. Faixa de uns 5 cm; mais curta, dá prateleira. */
export const emenda = (nova, velha, a, b, eixo = (x, y) => y) => (x, y, z) => { const t = suave(a, b, eixo(x, y, z)); return t <= 0 ? velha(x, y, z) : t >= 1 ? nova(x, y, z) : mix(velha(x, y, z), nova(x, y, z), t); };
const RODA = [[0, 0, 1], ...[0, 1, 2, 3].flatMap((i) => { const a = (i * Math.PI) / 2, b = a + Math.PI / 4; return [[Math.cos(a), Math.sin(a), 0.7], [Math.cos(b), Math.sin(b), 0.7]]; })], SOMA = RODA.reduce((s, p) => s + p[2], 0);
/** Média da forma em volta, no plano x-y (frente e costas). `onde(x, y, z)` de 0 a 1: 0 no que não pode amaciar (dobra, clavícula, tudo o que está travado). Só trabalha perto da pele. */
export const polida = (f, raio = 0.015, onde = () => 1) => (x, y, z) => { const d = f(x, y, z), w = onde(x, y, z) * suave(raio * 1.2, raio * 0.6, Math.abs(d)); if (w <= 0) return d; let s = 0; for (const [a, b, g] of RODA) s += g * f(x + a * raio, y + b * raio, z); return mix(d, s / SOMA, w); };
