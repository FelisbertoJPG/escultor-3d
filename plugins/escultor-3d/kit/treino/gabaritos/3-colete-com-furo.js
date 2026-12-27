// GABARITO DO EXERCÍCIO 3: o colete com um furo plantado. Quem vai fazer o treino não abre este arquivo.
//   DEFEITO=caixa node exportar-criatura.mjs treino/gabaritos/3-colete-com-furo.js --saida t.glb          (ou DEFEITO=reducao)
// caixa: pedida a 7,4 cm, a malha acaba a 8,2, e a barriga vestida chega a 8,9.   reducao: 150 triângulos e quase nenhuma folga.
import { NOMES, OSSOS, PECAS as VESTIDO, colete, pesos } from '../../exemplos/colete.js';
const D = globalThis.process?.env?.DEFEITO ?? 'caixa';
export const PECAS = { ...VESTIDO, colete: () => (D === 'caixa' ? colete({ frente: 0.074, alvo: 9000, maior: 0.004 }) : colete({ folga: 0.0012, alvo: 150, maior: 0.2 })) };
export { NOMES, OSSOS, pesos };
