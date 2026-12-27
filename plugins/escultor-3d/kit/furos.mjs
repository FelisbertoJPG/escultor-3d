#!/usr/bin/env node
// OS FUROS: acha cada buraco de um .glb e diz de onde ele veio, antes de alguém sair remendando a forma.
//   node furos.mjs <modelo.glb> [--corpo receita.js] [--forma nome] [--peca nome]        (Node 18; com --corpo, 22.15)
// Dois buracos que parecem iguais na foto e têm causas diferentes:
//   CAIXA     a borda é lisa e cabe inteira num plano reto (x, y ou z parado): a caixa de trabalho acabou antes da forma. Conserto: aumentar a `caixa`.
//   REDUÇÃO   a peça de fora ficou com faces grandes demais e o corpo aparece por cantos e dentes. Conserto: subir o `alvo`, baixar o `maior`, ou dar mais `folga` à peça.
//   ABERTA    borda aberta que não é reta: barra de pano sem avesso, ou malha rasgada. Olhe a foto.
// --corpo: a receita do corpo que está por baixo; com ela a ferramenta também conta onde o corpo atravessa a peça. --peca: só essa parte do .glb.
import { opcoes } from './navegador.mjs'; import { leGlb } from './glb.mjs';
const { op, soltos: [arq] } = opcoes(); if (!arq) { console.error('Uso: node furos.mjs <modelo.glb> [--corpo receita.js] [--forma nome] [--peca nome]'); process.exit(2); }
const X = leGlb(arq), { V, L, I } = X, n = V.length, cm = (v) => (v * 100).toFixed(1).replace('.', ','), F = []; if (op.peca && !X.nomes[op.peca]) { console.error(`Não há a parte "${op.peca}". Há: ${Object.keys(X.nomes).join(', ')}`); process.exit(2); }
for (let f = 0; f < I.length / 3; f++) { const t = [0, 1, 2].map((k) => L[I[f * 3 + k]]); if (new Set(t).size === 3 && (!op.peca || X.pecaDe(f) === op.peca)) F.push(t); }
// borda = aresta que só uma face usa
const ar = new Map(); for (const t of F) for (let k = 0; k < 3; k++) { const a = t[k], b = t[(k + 1) % 3], q = a < b ? a * n + b : b * n + a; ar.set(q, (ar.get(q) ?? 0) + 1); }
const viz = new Map(), liga = (a, b) => (viz.get(a) ?? viz.set(a, []).get(a)).push(b); for (const [q, c] of ar) if (c === 1) { const a = Math.floor(q / n), b = q % n; liga(a, b); liga(b, a); }
const visto = new Set(), achados = []; for (const s of viz.keys()) { if (visto.has(s)) continue; const g = [], fila = [s]; visto.add(s); while (fila.length) { const a = fila.pop(); g.push(a); for (const b of viz.get(a)) if (!visto.has(b)) { visto.add(b); fila.push(b); } }
  const e = g.flatMap((a) => viz.get(a).filter((b) => b > a).map((b) => Math.hypot(...V[a].map((x, i) => x - V[b][i])))), volta = e.reduce((a, b) => a + b, 0), mn = [0, 1, 2].map((k) => Math.min(...g.map((a) => V[a][k]))), mx = [0, 1, 2].map((k) => Math.max(...g.map((a) => V[a][k]))), tam = mx.map((x, k) => x - mn[k]), maior = Math.max(...tam);
  // plano reto: quase todos os pontos da borda na mesma altura de um eixo (a malha enxugada sai um pouco dela)
  const reto = [0, 1, 2].map((k) => { const l = g.map((a) => V[a][k]).sort((a, b) => a - b), m = l[l.length >> 1], d = l.map((x) => Math.abs(x - m)).sort((a, b) => a - b); return { m, k, sai: d[Math.floor(d.length * 0.8)] }; }).sort((a, b) => a.sai - b.sai)[0];
  if (volta < 0.002) continue; achados.push({ tipo: reto.sai < maior * 0.03 && g.length > 5 ? 'CAIXA' : 'ABERTA', volta, eixo: reto.k, em: reto.m, meio: mn.map((x, k) => (x + mx[k]) / 2), tam, pontos: g.length }); }
achados.sort((a, b) => b.volta - a.volta); const linhas = achados.map((a) => a.tipo === 'CAIXA' ? `CAIXA     borda num plano reto, em ${'xyz'[a.eixo]} = ${cm(a.em)} cm, ${a.tam.filter((_, k) => k !== a.eixo).map(cm).join(' x ')} cm, ${a.pontos} pontos. A caixa acaba ali: aumente-a em ${'xyz'[a.eixo]}.` : `ABERTA    volta de ${cm(a.volta)} cm perto de (${a.meio.map(cm).join('; ')}), ${a.pontos} pontos, não é reta.`);
let fura = null; if (op.corpo) { const { formaDe } = await import('./gancho.mjs'), { f } = await formaDe(op.corpo, op.forma === 'sim' ? undefined : op.forma);
  // o corpo atravessa onde a face da peça passa por dentro dele: 10 lugares por face, porque o meio de uma face grande é que afunda
  const am = []; for (let i = 0; i <= 3; i++) for (let j = 0; i + j <= 3; j++) am.push([i / 3, j / 3, 1 - (i + j) / 3]); let ruins = 0, area = 0, tot = 0, pior = 0, onde = null; for (const t of F) { const p = t.map((q) => V[q]), u = p[1].map((x, k) => x - p[0][k]), w = p[2].map((x, k) => x - p[0][k]), S = Math.hypot(u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]) / 2; let d = 0; for (const b of am) { const q = [0, 1, 2].map((k) => b[0] * p[0][k] + b[1] * p[1][k] + b[2] * p[2][k]), v = f(...q); if (v < -0.0003) d++; if (v < pior) { pior = v; onde = q; } } tot += S; if (d) { ruins++; area += (S * d) / am.length; } }
  fura = { ruins, area, pior }; if (ruins) linhas.push(`REDUÇÃO   o corpo atravessa ${ruins} de ${F.length} faces (${((100 * area) / tot).toFixed(1).replace('.', ',')}% da peça), até ${cm(-pior)} cm, pior em (${onde.map(cm).join('; ')}). Suba o alvo de triângulos ou dê mais folga à peça.`); else linhas.push('O corpo não atravessa a peça em lugar nenhum.'); }
console.log([`${F.length} triângulos${op.peca ? ` em ${op.peca}` : ''}; ${achados.length} borda(s) aberta(s)`, ...linhas].join('\n')); process.exitCode = achados.length || fura?.ruins ? 1 : 0;
