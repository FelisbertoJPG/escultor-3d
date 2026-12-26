#!/usr/bin/env node
// Exporta os itens de um arquivo para .glb e, se pedir, fotografa cada um (com o desenho de referência ao lado).
//   node exportar.mjs <itens.js> [--so a,b] [--saida pasta] [--fotos pasta] [--ref pasta] [--fundo "#3a3733"] [--textura webp|png] [--progresso pasta]
// <itens.js> exporta ITENS = { nome: { faz(O), tom?, lado? } }. Dentro dele: import ... from 'escultor', e as técnicas em 'kit/tecnicas/<nome>.js'.
// --ref: uma imagem por item, com o nome dele. --textura png: para programa que não lê WebP dentro do .glb (Unity, Unreal); o arquivo fica de 2 a 5 vezes maior.
// --progresso: a cada prancha, soma uma volta e guarda a foto para uma página que mostre a barra (progresso.mjs).
// Node 18 ou mais, e um Chrome, Edge, Brave ou Chromium instalado (ou CHROME=caminho). Nada é enviado para fora deste computador.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'; import { basename, dirname, join, resolve } from 'node:path'; import { abre, opcoes } from './navegador.mjs'; import { anota } from './progresso.mjs';
const { op, soltos: [arq] } = opcoes();
if (!arq || !existsSync(arq)) { console.error(`${arq ? `Não achei o arquivo ${arq}\n` : ''}Uso: node exportar.mjs <itens.js> [--so a,b] [--saida pasta] [--fotos pasta] [--ref pasta] [--textura webp|png]`); process.exit(2); }
if (op.textura && !['webp', 'png'].includes(op.textura)) { console.error('--textura aceita webp ou png.'); process.exit(2); }
const saida = resolve(op.saida ?? 'modelos'), fotos = op.fotos && resolve(op.fotos), ref = op.ref && resolve(op.ref);
const erros = await abre({ pagina: 'oficina.html', pedido: { itens: basename(arq), so: op.so?.split(',').filter(Boolean), fotos: !!fotos, ref: !!ref, fundo: op.fundo, textura: op.textura ?? 'webp' }, raizes: { obra: dirname(resolve(arq)), ...(ref ? { ref } : {}) },
  recebe: (rota, nome, b) => { const d = rota === 'glb' ? saida : fotos; mkdirSync(d, { recursive: true }); const alvo = join(d, `${nome}.${rota === 'glb' ? 'glb' : 'png'}`); writeFileSync(alvo, b); console.log(`gravado: ${alvo}`); if (rota === 'foto' && op.progresso) anota(resolve(op.progresso), nome, { foto: alvo, volta: true }); } });
process.exit(erros ? 1 : 0);
