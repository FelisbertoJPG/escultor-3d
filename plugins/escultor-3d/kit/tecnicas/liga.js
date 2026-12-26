// LIGA as técnicas desta pasta ao escultor.js do kit.
// PEDE: three e a Obra do escultor.js, que entram como parâmetro. Quem usa o massa.js como motor não precisa disto.
// As formas daqui são `f(x, y, z)`, distância até a massa, em metros. O kit quer `f(ponto)`. As tintas daqui dão a altura em METROS; o kit quer de 0 a 1.
//   O.esculpe(paraKit(f), caixa, passo, tintaKit(tinta, f), { px: 900 });          // uma forma
//   poeMalha(O, g, tintaPlana(tinta), [220, 40], { chave: 'fio' });                 // fio, tufo, tubo: guarda a normal que a técnica deu
import { limita, rumo } from './massa.js';
export const paraKit = (f) => (p) => f(p.x, p.y, p.z);
/** Quanto de céu o ponto vê, quanto é quina e quanto é vale, de 0 a 1. `raios` = até onde se olha, em metros. */
export function luzDoLugar(f, x, y, z, n, raios = [0.012, 0.028, 0.06, 0.11]) {
  let ceu = 0; for (const d of raios) ceu += limita(f(x + n[0] * d, y + n[1] * d, z + n[2] * d) / d) / raios.length;
  const e = raios[0]; return { ceu, quina: limita((f(x - n[0] * e, y - n[1] * e, z - n[2] * e) + e) / e), vale: limita((e - f(x + n[0] * e, y + n[1] * e, z + n[2] * e)) / e) };
}
const altura = (h, alto) => limita(0.5 + h / alto);
/** `alto` = quantos metros de relevo valem a escala inteira de 0 a 1. */
export const tintaKit = (tinta, f, { alto = 0.004, raios } = {}) => (p) => { const n = rumo(f, p.x, p.y, p.z), c = tinta(p.x, p.y, p.z, n, luzDoLugar(f, p.x, p.y, p.z, n, raios)); return [c[0], c[1], c[2], altura(c[3] ?? 0, alto), c[4] ?? 0.8, c[5] ?? 0]; };
export const tintaPlana = (tinta, { alto = 0.004 } = {}) => (u, v) => { const c = tinta(u, v); return [c[0], c[1], c[2], altura(c[3] ?? 0, alto), c[4] ?? 0.8, c[5] ?? 0]; };
/** Põe na Obra uma malha pronta { pos, nor, uv, idx } sem refazer as normais: em cabelo e pelo é a normal que tira a cara de papel. */
export function poeMalha(O, g, tinta, [w, h], { chave = Symbol('malha'), forca = 1 } = {}) { if (!O.quadros.has(chave)) O.quadros.set(chave, { tinta, w, h, forca }); O.partes.push({ pos: [...g.pos], nor: [...g.nor], uv: [...g.uv], idx: [...g.idx], k: chave }); return O; }
/** A mesma malha como BufferGeometry, para three.js puro. */
export function geometria(THREE, g) { const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(g.pos, 3)); if (g.nor) b.setAttribute('normal', new THREE.Float32BufferAttribute(g.nor, 3)); if (g.uv) b.setAttribute('uv', new THREE.Float32BufferAttribute(g.uv, 2)); b.setIndex(g.idx); return b; }
