#!/usr/bin/env node
// A RÉGUA DOS SULCOS: a grade e o contorno medem por fora; esta mede por dentro. Segue uma linha do desenho e diz quanto a forma afunda em cada ponto dela.
//   node regua-sulcos.mjs <receita.js> <sulcos.json> [--forma nome]        (Node 22.15)
// sulcos.json = [ { "nome": "boca", "vista": "frente", "alvo": 0.3, "vao": 0.8, "pontos": [[-0.02, 0.185], [0, 0.183], [0.02, 0.185]] }, ... ]
//   pontos: [horizontal, altura] em metros, lidos do desenho. Na vista de frente e na de costas o horizontal é x; na de lado, z. alvo: quanto deve afundar, em cm.
//   vao: a que distância, de cada lado da linha, fica a carne que serve de beirada, em cm (o padrão é 1,6).
// Contorno certo com sulco zero é forma chapada. Passa de 70% a 150% do alvo; fora disso, FRACO ou FUNDO DEMAIS. "vão" = o raio não achou a forma ali.
import { existsSync, readFileSync } from 'node:fs'; import { formaDe } from './gancho.mjs'; import { opcoes } from './navegador.mjs';
const { op, soltos: [arq, sul] } = opcoes(); if (!arq || !sul || !existsSync(sul)) { console.error('Uso: node regua-sulcos.mjs <receita.js> <sulcos.json> [--forma nome]'); process.exit(2); }
const { f, R } = await formaDe(arq, op.forma), LONGE = R.CAIXA ? Math.max(...R.CAIXA.flat().map(Math.abs)) * 1.2 : 1.5, V = { frente: (h, y, t) => f(h, y, t), costas: (h, y, t) => f(h, y, -t), lado: (h, y, t) => f(t, y, h), 'lado-direito': (h, y, t) => f(-t, y, h) }; let ruins = 0;
/** Até onde a forma chega, vista dali: anda de fora para dentro e acerta no meio. */
const pele = (g, h, y) => { let t = LONGE; for (let n = 0; n < 4000 && t > -LONGE; n++) { const d = g(h, y, t); if (d <= 0) { let a = t, b = t + 0.002; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; g(h, y, m) > 0 ? (b = m) : (a = m); } return a; } t -= Math.max(0.0005, Math.min(0.002, d * 0.5)); } return null; };
for (const s of JSON.parse(readFileSync(sul, 'utf8'))) { const g = V[s.vista ?? 'frente'], vao = (s.vao ?? 1.6) / 100; if (!g) { console.error(`Vista que não conheço: ${s.vista}`); process.exit(2); }
  const L = s.pontos.map(([h, y], i) => { const a = s.pontos[Math.max(0, i - 1)], b = s.pontos[Math.min(s.pontos.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; let m = null; for (const d of [-0.25, -0.12, 0, 0.12, 0.25].map((k) => k * vao)) { const [c, p, q] = [0, vao, -vao].map((w) => pele(g, h + n[0] * (d + w), y + n[1] * (d + w))); if (c == null || p == null || q == null) continue; m = Math.max(m ?? -9, (p + q) / 2 - c); } return m == null ? null : m * 100; }), bons = L.filter((x) => x != null).sort((a, b) => a - b), meio = bons.length ? bons[bons.length >> 1] : null, fala = meio == null ? 'SEM MEDIDA' : meio < 0.7 * s.alvo ? 'FRACO' : meio > 1.5 * s.alvo ? 'FUNDO DEMAIS' : 'certo'; if (fala !== 'certo') ruins++;
  console.log(`${s.nome}: ${meio == null ? '' : `no meio da linha ${meio.toFixed(2)} cm, `}alvo ${s.alvo} cm → ${fala}   [${L.map((x) => (x == null ? 'vão' : x.toFixed(2))).join('  ')}]`); }
process.exitCode = ruins ? 1 : 0;
