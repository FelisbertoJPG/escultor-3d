// Deixa o Node ler uma receita do kit: 'three', 'escultor' e 'kit/...' passam a apontar para esta pasta. Quem importa este arquivo pode, em seguida, dar import() na receita.
// Usado por previa.mjs e regua-sulcos.mjs. Node 22.15 ou mais.
import * as modulo from 'node:module'; import { existsSync } from 'node:fs'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url'; import { pedeNode } from './programas.mjs';
pedeNode(22, 15, 'Ler a receita fora do navegador');
const aqui = (n) => ({ url: new URL(n, import.meta.url).href, shortCircuit: true });
modulo.registerHooks({ resolve: (n, c, p) => (n === 'three' ? aqui('./vendor/three.module.min.js') : n === 'escultor' ? aqui('./escultor.js') : n.startsWith('kit/') ? aqui('./' + n.slice(4)) : p(n, c)) });
/** A forma de uma receita: a função `forma(x, y, z)` que ela exporta, ou outra pelo nome. Negativo = dentro da massa; metros. */
export async function formaDe(arq, nome = 'forma') {
  if (!existsSync(arq)) { console.error(`Não achei a receita ${arq}`); process.exit(2); }
  const R = await import(pathToFileURL(resolve(arq)).href), f = R[nome];
  if (typeof f !== 'function') { console.error(`A receita não exporta a função "${nome}(x, y, z)". Exporte-a, ou diga outra com --forma. Há: ${Object.keys(R).filter((k) => typeof R[k] === 'function').join(', ') || 'nenhuma'}`); process.exit(2); }
  return { f, R };
}
