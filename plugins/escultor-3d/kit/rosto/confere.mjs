// A CONFERÊNCIA ÚNICA DO ROSTO, no .glb que vai ser mostrado. Falhou, não tem foto. Menos de 2 s.
//   node confere.mjs <antes.glb> <depois.glb> [regiões pedidas, com vírgula]      ex.: node confere.mjs v3.glb v4.glb bochecha,queixo
//   node confere.mjs - <primeiro.glb>       só para a primeira versão da pasta; depois dela, compare sempre com a anterior
//   LIMITE=3 MOTIVO="medido na foto: G8 falta 3 mm" antes do comando: conserto de mais de 2 mm, declarado
// Três contas, nesta ordem: pontos inválidos (todas as malhas), o que mudou (mudou.mjs) e a borda do queixo contra o azul (borda.mjs).
// Passou: a forma entra no confere.json desta pasta. Vale para a forma, não para o arquivo: repintar ou trocar o cabelo não pede outra.
// O que ela NÃO vê: furo, onda fina, orelha, pescoço, cabelo e expressão. Esses são da foto e do olho.
import { spawnSync } from 'node:child_process'; import { createHash } from 'node:crypto'; import { existsSync, readFileSync, writeFileSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const aqui = dirname(fileURLToPath(import.meta.url)), acha = (n) => [join(aqui, n), join(aqui, 'borda', n)].find(existsSync), N = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
export const DIARIO = (p = '.') => join(p, 'confere.json'), le = (f) => existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {};
// lê o .glb: forma = resumo das malhas do rosto (null se não há rosto); ruins = malhas com número sem valor
export function abreGlb(f) { const b = readFileSync(f), n = b.readUInt32LE(12), J = JSON.parse(b.subarray(20, 20 + n)), o = 28 + n, H = createHash('sha1'), ruins = []; let rosto = 0;
  for (const m of J.meshes ?? []) for (const p of m.primitives) { const face = /^(rosto|olhos|orelha|resto)/.test(m.name ?? ''); let mau = 0; if (/^rosto/.test(m.name ?? '')) rosto = 1;
    for (const [k, i] of Object.entries(p.attributes)) { const A = J.accessors[i], v = J.bufferViews[A.bufferView]; if (A.componentType !== 5126) continue; const c = N[A.type], s = v.byteStride || c * 4, q = o + (v.byteOffset || 0) + (A.byteOffset || 0); let inval = 0; for (let j = 0; j < A.count; j++) for (let e = 0; e < c; e++) if (!Number.isFinite(b.readFloatLE(q + j * s + e * 4))) { inval++; break; } mau = Math.max(mau, inval); if (face && k === 'POSITION') { H.update(m.name); if (s === 12) H.update(b.subarray(q, q + A.count * 12)); else for (let j = 0; j < A.count; j++) H.update(b.subarray(q + j * s, q + j * s + 12)); } }
    if (mau) ruins.push(`${m.name}: ${mau}`); }
  return { forma: rosto ? H.digest('hex') : null, ruins }; }
// chamada por quem fotografa: devolve o motivo da recusa, ou null
export function recusa(arquivos, pasta = '.') { const D = le(DIARIO(pasta)); for (const f of arquivos) { if (!existsSync(f)) continue; const g = abreGlb(f); if (g.ruins.length) return `${f} tem pontos sem valor (${g.ruins.join('; ')})`; if (g.forma && !D[g.forma]) return `a forma de ${f} não passou na conferência. Rode: node confere.mjs <antes.glb> ${f} <regiões pedidas>`; } return null; }
if (process.argv[1] === fileURLToPath(import.meta.url)) { const [antes, depois, reg = ''] = process.argv.slice(2), sai = (t) => { console.log(`\nNÃO PASSOU: ${t}\nSem foto e sem entrega até consertar.`); process.exit(1); };
  if (!depois) { console.log('node confere.mjs <antes.glb | -> <depois.glb> [regiões]'); process.exit(2); } for (const f of [antes, depois]) if (f !== '-' && !existsSync(f)) { console.error(`não achei ${f}`); process.exit(2); }
  const D = le(DIARIO()), g = abreGlb(depois), roda = (n, a, env = process.env) => { const r = spawnSync(process.execPath, [acha(n), ...a], { encoding: 'utf8', env }); console.log(`== ${n}\n${(r.stdout + r.stderr).trim()}`); return r.status === 0; };
  if (!g.forma) { console.error('não achei a malha "rosto" neste arquivo'); process.exit(2); } console.log(`== pontos sem valor\n${g.ruins.join('\n') || 'nenhum'}`); if (g.ruins.length) sai('pontos sem valor');
  if (antes === '-' && Object.keys(D).length && !D[g.forma]) sai(`já há versão conferida nesta pasta (${Object.values(D).at(-1).arquivo}). Compare com ela, e não com nada`);
  if (+(process.env.LIMITE ?? 2) > 2 && !process.env.MOTIVO) sai('limite maior que 2 mm pede o motivo: MOTIVO="medida da foto e quadrado"');
  if (antes !== '-' && !roda('mudou.mjs', [antes, depois, ...(reg ? [reg] : [])])) sai('mudou demais, ou onde não foi pedido. Desfaça, divida em voltas ou declare a medida da foto');
  const azul = process.env.AZUL ?? 'azul-frente.json', F = le('forma.json'); let borda = 'sem azul-frente.json: não medi a borda'; if (existsSync(azul)) { borda = 'fechou'; if (!roda('borda.mjs', [azul, depois], { ...process.env, LIMITE: '' })) { if (!F.bordaAceita) sai('a borda do queixo não fecha com o azul'); borda = `não fecha, e a pessoa aprovou assim: "${F.fala}"`; } } console.log(`borda: ${borda}`);
  D[g.forma] = { arquivo: depois, antes, regioes: reg, borda, ...(process.env.MOTIVO ? { limite: +process.env.LIMITE, motivo: process.env.MOTIVO } : {}), quando: new Date().toISOString() }; writeFileSync(DIARIO(), JSON.stringify(D, null, 1)); console.log(`\nPASSOU. ${depois} pode ser fotografado. Falta o olho: 40 graus com luz de lado, orelha, pescoço e expressão.`); }
