// node invalidos.mjs modelo.glb : procura ponto com coordenada sem valor (NaN ou infinito). Debaixo da roupa ele não aparece na foto. Sai com erro 1 se achar.
import { readFileSync } from 'node:fs';
const b = readFileSync(process.argv[2]), n = b.readUInt32LE(12), J = JSON.parse(b.subarray(20, 20 + n)), o = 28 + n; let total = 0;
for (const m of J.meshes) for (const p of m.primitives) { const A = J.accessors[p.attributes.POSITION]; if (A.componentType !== 5126) { console.log(`${m.name}: posição compactada, não conferi`); continue; }
  const v = J.bufferViews[A.bufferView], s = v.byteStride || 12, q = o + (v.byteOffset || 0) + (A.byteOffset || 0); let ruim = 0;
  for (let i = 0; i < A.count; i++) if ([0, 4, 8].some((k) => !Number.isFinite(b.readFloatLE(q + i * s + k)))) ruim++;
  if (ruim) console.log(`${m.name}: ${ruim} ponto(s) inválido(s)`); total += ruim; }
console.log(total ? 'CONSERTE antes de entregar.' : 'Nenhum ponto inválido.'); process.exit(total ? 1 : 0);
