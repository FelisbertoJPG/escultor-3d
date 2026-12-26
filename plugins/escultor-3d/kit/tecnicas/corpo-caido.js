// CORPO CAÍDO E MEMBRO QUE ALCANÇA: dobra dois ossos até a ponta chegar num lugar (a mão na boca do bicho, o pé no chão), arrasta o corpo se não alcança, e deita a saia sobre a perna.
// PROVADO EM: corpo puxado por uma criatura, em jogo.
// PEDE: three.js, com ossos de verdade (THREE.Bone ou Object3D) já no mundo. Nada do massa.js.
// POR QUE FUNCIONA: gira cada osso no mundo pelo menor ângulo e volta para o quadro do pai; o cotovelo fica no plano em que já estava, então não vira ao contrário.
//   alcanca({ a: ossos.upperarm_r, b: ossos.lowerarm_r, c: ossos.hand_r, alvo: new THREE.Vector3(...), raiz });   // devolve quanto arrastou, em metros
//   assentaSaia(ossos);                                                                                     // depois de pôr a pose
// NÚMEROS: usa até 98,5% do comprimento (esticado até o fim o braço treme); a saia gira 7 graus no máximo.
// CUIDADO: fotografe o caído também pelo lado dos pés, e veja na câmera do jogo se a cabeça não some atrás do capuz (vire o pescoço 30 a 40 graus).
import * as THREE from 'three';
const Q = () => new THREE.Quaternion(), V = () => new THREE.Vector3();
/** Põe `c` em `alvo` girando `a` e `b`. Com `raiz`, o que faltar vira arrasto do corpo; sem ela, o membro só aponta. */
export function alcanca({ a, b, c, alvo, raiz = null, folga = 0.985 }) {
  const gira = (o, de, para) => { const w = o.getWorldQuaternion(Q()).premultiply(Q().setFromUnitVectors(de.normalize(), para.normalize())); o.quaternion.copy(o.parent ? o.parent.getWorldQuaternion(Q()).invert().multiply(w) : w); o.updateMatrixWorld(true); }, pa = a.getWorldPosition(V()), pb = b.getWorldPosition(V()), pc = c.getWorldPosition(V());
  const L1 = pa.distanceTo(pb), L2 = pb.distanceTo(pc), r = (L1 + L2) * folga, d = alvo.clone().sub(pa), falta = Math.max(0, d.length() - r); if (falta > 0 && raiz) { const s = d.clone().setLength(falta); raiz.position.add(s); raiz.updateMatrixWorld(true); a.getWorldPosition(pa); b.getWorldPosition(pb); c.getWorldPosition(pc); d.copy(alvo).sub(pa); }
  const D = Math.min(Math.max(d.length(), Math.abs(L1 - L2) * 1.02 + 1e-6), r), u = d.normalize(), lado = pb.clone().sub(pa); lado.addScaledVector(u, -lado.dot(u)); if (lado.lengthSq() < 1e-6) { lado.set(0, 1, 0).addScaledVector(u, -u.y); if (lado.lengthSq() < 1e-6) lado.set(0, 0, 1); } lado.normalize(); const co = (L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), h = L1 * Math.sqrt(Math.max(0, 1 - co * co)), meio = pa.clone().addScaledVector(u, L1 * co).addScaledVector(lado, h), fim = pa.clone().addScaledVector(u, D);
  gira(a, pb.sub(pa), meio.clone().sub(pa)); b.getWorldPosition(pb); c.getWorldPosition(pc); gira(b, pc.sub(pb), fim.sub(pb)); return falta;
}
/** Onde a coxa está deitada, o pano de cima cai e o de baixo é apertado contra o chão. `ossos` = { saia_f_l, saia_f_r, saia_t_l, saia_t_r }; o que não existir é pulado. */
const EX = new THREE.Vector3(1, 0, 0), giro = Q(), fora = V();
export function assentaSaia(ossos, graus = 7) { for (const l of ['l', 'r']) for (const [n, s] of [['f', 1], ['t', -1]]) { const o = ossos[`saia_${n}_${l}`]; if (!o?.parent) continue; fora.set(0, 0, s).applyQuaternion(o.parent.getWorldQuaternion(giro)); const t = Math.min(1, Math.max(0, (Math.abs(fora.y) - 0.12) / 0.6)); o.quaternion.setFromAxisAngle(EX, (s * t * t * (3 - 2 * t) * graus * Math.PI) / 180); o.updateMatrixWorld(true); } }
