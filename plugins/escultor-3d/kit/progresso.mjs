#!/usr/bin/env node
// Conta em que ponto está um item, para uma página mostrar a barra. O escultor chama a cada etapa; o exportar.mjs, com --progresso, conta as voltas e guarda a foto.
//   node progresso.mjs <pasta> <item> <etapa> [--nome "Chave velha"] [--diz "o que está fazendo"] [--foto prancha.png]
// etapa: desenho | forma | detalhes | pintura | correcoes | pronto | parou. Grava <pasta>/agora.json (e a foto ao lado).
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'; import { extname, join, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
export const ETAPAS = { desenho: ['Olhando o desenho', 8], forma: ['Forma crua', 25], detalhes: ['Detalhes', 45], pintura: ['Pintura', 65], correcoes: ['Correções', 75], pronto: ['Pronto', 100], parou: ['Parou', null] };
/** Muda o que se sabe do item. A barra conta etapas, não minutos; nas correções, cada volta chega mais perto do fim sem passar de 95. */
export function anota(pasta, item, { etapa, nome, diz, foto, volta } = {}) {
  mkdirSync(pasta, { recursive: true }); const arq = join(pasta, 'agora.json'); let d = {}; try { d = JSON.parse(readFileSync(arq, 'utf8')); } catch { /* primeiro item */ }
  const agora = new Date().toISOString(), x = (d[item] ??= { nome: nome ?? item, inicio: agora, voltas: 0, por: 0 }); if (etapa && !ETAPAS[etapa]) throw new Error(`etapa "${etapa}" não existe (há: ${Object.keys(ETAPAS).join(', ')})`);
  if (etapa === 'desenho' && ['pronto', 'parou'].includes(x.etapa)) Object.assign(x, { inicio: agora, voltas: 0, por: 0, fim: undefined, foto: undefined }); // recomeçou
  if (nome) x.nome = nome; if (etapa) { x.etapa = etapa; x.titulo = ETAPAS[etapa][0]; x.diz = diz ?? ''; if (etapa === 'pronto' || etapa === 'parou') x.fim = agora; else x.fim = undefined; } else if (diz != null) x.diz = diz; if (volta) x.voltas++;
  const alvo = ETAPAS[x.etapa]?.[1]; if (alvo != null) x.por = x.etapa === 'correcoes' ? Math.round(75 + 20 * (1 - 0.7 ** x.voltas)) : alvo; if (foto && existsSync(foto)) { x.foto = `${item}${extname(foto)}`; copyFileSync(foto, join(pasta, x.foto)); x.fotoEm = agora; } x.visto = agora;
  writeFileSync(`${arq}.novo`, JSON.stringify(d, null, 1)); renameSync(`${arq}.novo`, arq); return x;
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) { const A = process.argv.slice(2), op = {}, p = []; for (let i = 0; i < A.length; i++) if (A[i].startsWith('--')) op[A[i].slice(2)] = A[++i]; else p.push(A[i]); if (p.length < 3) { console.error('Uso: node progresso.mjs <pasta> <item> <etapa> [--nome …] [--diz …] [--foto …]'); process.exit(2); } const x = anota(resolve(p[0]), p[1], { etapa: p[2], nome: op.nome, diz: op.diz, foto: op.foto }); console.log(`${x.nome}: ${x.titulo}, ${x.por}%`); }
