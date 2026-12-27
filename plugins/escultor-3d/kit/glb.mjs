// Lê e regrava um .glb de uma malha só, sem abrir as imagens. Usado por furos.mjs, prova-de-pose.mjs e pesos-nas-poses.mjs. Node 18.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const TIPO = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }, TETO = { 5120: 127, 5121: 255, 5122: 32767, 5123: 65535 }, COMP = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
export function leGlb(arq) {
  if (!existsSync(arq)) { console.error(`Não achei o arquivo ${arq}`); process.exit(2); }
  const b = readFileSync(arq); if (b.toString('latin1', 0, 4) !== 'glTF') { console.error(`${arq} não é um .glb`); process.exit(2); }
  const nj = b.readUInt32LE(12), G = JSON.parse(b.subarray(20, 20 + nj)), bin = b.subarray(28 + nj), partes = (G.meshes ?? []).flatMap((m) => m.primitives);
  if (partes.length !== 1) { console.error(`Este arquivo tem ${partes.length} malhas. A ferramenta lê .glb de uma malha só, como os que o kit grava.`); process.exit(2); }
  const passo = (a) => G.bufferViews[a.bufferView].byteStride || TIPO[a.componentType].BYTES_PER_ELEMENT * COMP[a.type], onde = (a) => (G.bufferViews[a.bufferView].byteOffset || 0) + (a.byteOffset || 0);
  /** Os números de um acessor, já divididos quando ele é normalizado. */
  const le = (i) => { const a = G.accessors[i], T = TIPO[a.componentType], c = COMP[a.type], p = passo(a), o = onde(a), L = new Float64Array(a.count * c), t = a.normalized ? TETO[a.componentType] : 1; for (let k = 0; k < a.count; k++) { const s = new T(bin.buffer.slice(bin.byteOffset + o + k * p, bin.byteOffset + o + k * p + c * T.BYTES_PER_ELEMENT)); for (let q = 0; q < c; q++) L[k * c + q] = s[q] / t; } return L; };
  const pr = partes[0], at = pr.attributes, P = le(at.POSITION), I = pr.indices == null ? Float64Array.from({ length: P.length / 3 }, (_, i) => i) : le(pr.indices), nomes = G.meshes[0].extras?.pecas ?? { tudo: [0, I.length] };
  // lugares: a costura da tinta repete o ponto; aqui pontos iguais no espaço viram um só
  const casa = new Map(), L = new Int32Array(P.length / 3), V = []; for (let i = 0; i < L.length; i++) { const p = [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], k = p.map((x) => Math.round(x * 1e5)).join(' '); let q = casa.get(k); if (q === undefined) { casa.set(k, (q = V.length)); V.push(p); } L[i] = q; }
  const pecaDe = (f) => { for (const [n, [a, q]] of Object.entries(nomes)) if (f * 3 >= a && f * 3 < a + q) return n; return '?'; };
  return { arq, b, G, bin, pr, le, passo, onde, P, I, L, V, nomes, pecaDe };
}
/** Regrava com o mesmo binário e o JSON de agora (serve para mudar a pose dos ossos ou trechos do `bin`). */
export function gravaGlb(alvo, G, bin) { let J = Buffer.from(JSON.stringify(G)); J = Buffer.concat([J, Buffer.alloc((4 - (J.length % 4)) % 4, 32)]); const c = Buffer.alloc(20), d = Buffer.alloc(8); c.write('glTF', 0); [2, 28 + J.length + bin.length, J.length].forEach((x, i) => c.writeUInt32LE(x, 4 + i * 4)); c.write('JSON', 16); d.writeUInt32LE(bin.length, 0); d.write('BIN\0', 4); writeFileSync(alvo, Buffer.concat([c, J, d, bin])); }
// ---- esqueleto: matrizes de 16 números, em colunas, como no glTF
export const mult = (a, b) => { const o = new Float64Array(16); for (let c = 0; c < 4; c++) for (let l = 0; l < 4; l++) for (let k = 0; k < 4; k++) o[c * 4 + l] += a[k * 4 + l] * b[c * 4 + k]; return o; };
export const deTRS = ([x, y, z] = [0, 0, 0], [a, b, c, d] = [0, 0, 0, 1], [s, t, u] = [1, 1, 1]) => Float64Array.from([(1 - 2 * (b * b + c * c)) * s, 2 * (a * b + c * d) * s, 2 * (a * c - b * d) * s, 0, 2 * (a * b - c * d) * t, (1 - 2 * (a * a + c * c)) * t, 2 * (b * c + a * d) * t, 0, 2 * (a * c + b * d) * u, 2 * (b * c - a * d) * u, (1 - 2 * (a * a + b * b)) * u, 0, x, y, z, 1]);
const quatM = (p, q) => [p[3] * q[0] + p[0] * q[3] + p[1] * q[2] - p[2] * q[1], p[3] * q[1] - p[0] * q[2] + p[1] * q[3] + p[2] * q[0], p[3] * q[2] + p[0] * q[1] - p[1] * q[0] + p[2] * q[3], p[3] * q[3] - p[0] * q[0] - p[1] * q[1] - p[2] * q[2]];
/** Giro em graus em volta de x, depois y, depois z, nos eixos do pai do osso. */
export const giro = ([x, y, z]) => [[0, 0, z], [0, y, 0], [x, 0, 0]].map((v) => { const g = (Math.hypot(...v) * Math.PI) / 360, s = Math.sin(g) * Math.sign(v[0] + v[1] + v[2] || 1); return [v[0] ? s : 0, v[1] ? s : 0, v[2] ? s : 0, Math.cos(g)]; }).reduce(quatM);
/** Os nós do arquivo com uma pose por cima: { osso: [gx, gy, gz] } em graus. */
export const comPose = (G, pose) => { for (const n of Object.keys(pose)) if (!G.nodes.some((q) => q.name === n)) { console.error(`A pose fala do osso "${n}", que não existe. Há: ${G.skins[0].joints.map((i) => G.nodes[i].name).join(', ')}`); process.exit(2); } return G.nodes.map((n) => (pose[n.name] ? { ...n, rotation: quatM(giro(pose[n.name]), n.rotation ?? [0, 0, 0, 1]) } : n)); };
/** As matrizes que levam cada ponto do repouso à pose, uma por junta. */
export function matrizes(X, pose) { const nos = comPose(X.G, pose), pai = new Map(), mundo = new Map(), IB = (X.IB ??= X.le(X.G.skins[0].inverseBindMatrices)); nos.forEach((n, i) => n.children?.forEach((f) => pai.set(f, i))); const m = (i) => { if (!mundo.has(i)) { const n = nos[i], l = n.matrix ?? deTRS(n.translation, n.rotation, n.scale); mundo.set(i, pai.has(i) ? mult(m(pai.get(i)), l) : l); } return mundo.get(i); }; return X.G.skins[0].joints.map((j, k) => mult(m(j), IB.subarray(k * 16, k * 16 + 16))); }
/** Lê as poses: um .json { "nome da pose": { "osso": [gx, gy, gz] } }. */
export function lePoses(arq) { if (!arq || !existsSync(arq)) { console.error(`Não achei as poses ${arq ?? ''}. É um .json: { "braços erguidos": { "braco_l": [0, 0, 70] } }, em graus.`); process.exit(2); } return JSON.parse(readFileSync(arq, 'utf8')); }
