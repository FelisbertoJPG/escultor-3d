// GABARITO DO EXERCÍCIO 2: o cogumelo com três defeitos plantados. Quem vai fazer o treino não abre este arquivo.
//   node exportar-criatura.mjs treino/gabaritos/2-cogumelo-com-defeito.js --saida tmp/defeito.glb
// Cada defeito é o espaço entortado antes da conta: a forma e a tinta mudam juntas, e o resto fica igual ao original.
import { gauss, suave } from 'kit/tecnicas/massa.js'; import { peca } from 'kit/tecnicas/peca.js'; import { NOMES, OSSOS, PECAS as BOAS, corpoF, pesos, tintaCorpo } from '../../exemplos/cogumelo.js';
const torto = (x, y, z) => { let Y = y, Z = z;
  Y += 0.02 * suave(0.088, 0.125, x) * suave(0.23, 0.19, y); // a mão esquerda dele, 2 cm mais baixa
  Y += 0.012 * gauss(y - 0.171, 0.022) * suave(0.055, 0.036, Math.abs(x)) * suave(0.03, 0.05, z); // a boca, 1,2 cm mais baixa
  if (x < 0 && z > 0.012) Z = 0.012 + (z - 0.012) * (1 - 0.225 * suave(0.07, 0.045, y)); // o pé direito dele, 1,6 cm mais comprido para a frente
  return [x, Y, Z]; };
export const PECAS = { ...BOAS, corpo: () => peca({ f: (x, y, z) => corpoF(...torto(x, y, z)) * 0.8, caixa: [[-0.17, -0.005, -0.1], [0.17, 0.32, 0.12]], passo: 0.0028, alvo: 5200, px: 1500, folga: 2.4, tinta: (x, y, z, n, o) => tintaCorpo(...torto(x, y, z), n, o), raios: [0.006, 0.014, 0.03], pesa: (x, y, z) => (z > 0.04 && y > 0.14 && y < 0.25 ? 6 : 1), maior: () => 0.03 }) };
export { NOMES, OSSOS, pesos };
