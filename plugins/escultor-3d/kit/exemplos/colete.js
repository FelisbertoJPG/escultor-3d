// VESTIR UM CORPO PRONTO: um colete de couro no cogumelo. A peça nasce da forma do corpo, afastada uma folga, e usa os pesos dele: os dois dobram juntos.
//   node exportar-criatura.mjs exemplos/colete.js --saida modelos/vestido.glb            (o cogumelo já vestido)
//   node furos.mjs modelos/vestido.glb --peca colete --corpo exemplos/cogumelo.js --forma corpoF
// Mudou o corpo? Rode a mesma receita antes de consertar qualquer coisa: como tudo aqui parte de `corpoF`, a peça se refaz no corpo novo, e só o que sobrar errado se conserta.
import { fb, limita, mistura, n3, suave, vezes } from 'kit/tecnicas/massa.js'; import { peca } from 'kit/tecnicas/peca.js'; import { NOMES, OSSOS, PECAS as COGUMELO, corpoF, pesos } from './cogumelo.js';
const FOLGA = 0.003, GROSSO = 0.005, BARRA = 0.1, GOLA = 0.166, CAVA = 0.083; // metros: do corpo ao avesso, a grossura do couro, onde começa, onde acaba, até onde vai para o lado
/** O couro: uma casca entre FOLGA e FOLGA + GROSSO, cortada na barra, na gola e na cava do braço. */
export const coleteF = (x, y, z, folga = FOLGA) => { const d = corpoF(x, y, z), casca = Math.abs(d - folga - GROSSO / 2) - GROSSO / 2, corte = Math.max(BARRA - y, y - GOLA + 0.012 * suave(0.02, 0.05, z) * suave(0.03, 0, Math.abs(x)), Math.abs(x) - CAVA); return Math.max(casca, corte) * 0.8; };
const COURO = [[150, 98, 58], [104, 64, 38], [48, 28, 18]];
const tinta = (x, y, z, n, o) => { const m = fb(x * 40, y * 40, z * 40), f = n3(x * 300, y * 300, z * 300); let c = m < 0.5 ? mistura(COURO[2], COURO[1], m * 2) : mistura(COURO[1], COURO[0], m * 2 - 1); const ponto = suave(0.0012, 0.0006, Math.abs(Math.min(y - BARRA, GOLA - y) - 0.006)) * suave(0.35, 0.6, Math.sin(Math.atan2(x, z) * 90)); c = mistura(c, [196, 166, 118], 0.8 * ponto); c = vezes(c, 0.5 + 0.5 * suave(0.05, 0.7, o.ceu)); c = mistura(c, [190, 140, 92], 0.4 * suave(0.6, 1, o.quina)); return [...c, 0.0004 * f + 0.0005 * ponto, 0.7 + 0.2 * limita(m), 0]; };
/** `frente` = até onde a caixa vai para a frente: a barriga vestida chega a 8,9 cm, e a caixa passa dela. `maior` = a aresta mais comprida. */
export const colete = ({ frente = 0.11, alvo = 3600, maior = 0.02, folga = FOLGA } = {}) => peca({ f: (x, y, z) => coleteF(x, y, z, folga), caixa: [[-0.1, 0.09, -0.1], [0.1, 0.18, frente]], passo: 0.0019, alvo, maior: () => maior, folga: 3, px: 1500, tinta });
export const PECAS = { ...COGUMELO, colete: () => colete() };
export { NOMES, OSSOS, pesos };
