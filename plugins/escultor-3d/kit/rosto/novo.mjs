#!/usr/bin/env node
// MONTA A OFICINA DE UM ROSTO: a receita do zero, que tira as medidas do desenho azul sozinha, e as conferências. Nunca escreve por cima de uma pasta que já tem busto.
//   node novo.mjs <pasta nova>              depois, preencha retrato.json e siga kit/rosto/ARGILA.md
//   node novo.mjs <pasta nova> --exemplo    com o desenho de um rosto inventado, para ver funcionar: node fita.mjs, node gera.mjs v1.glb, node anatomia.mjs v1.glb
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'; import { dirname, join, resolve } from 'node:path'; import { fileURLToPath } from 'node:url';
const aqui = dirname(fileURLToPath(import.meta.url)), [pasta, ex] = process.argv.slice(2); if (!pasta) { console.log('node novo.mjs <pasta nova> [--exemplo]'); process.exit(1); }
const P = resolve(pasta); if (existsSync(join(P, 'busto.js'))) { console.error(`já existe um busto em ${P}`); process.exit(1); } mkdirSync(join(P, '_motor'), { recursive: true });
cpSync(join(aqui, 'oficina'), P, { recursive: true }); cpSync(join(aqui, '..', 'tecnicas', 'massa.js'), join(P, '_motor', 'massa.js')); if (!existsSync(join(P, 'package.json'))) writeFileSync(join(P, 'package.json'), '{ "type": "module" }\n');
if (ex === '--exemplo') { cpSync(join(aqui, '..', 'exemplos', 'rosto'), P, { recursive: true }); const f = join(P, 'retrato.json'), R = JSON.parse(readFileSync(f, 'utf8')); R.foto = 'exemplo'; delete R.fotoPerfil; writeFileSync(f, JSON.stringify(R, null, 1)); }
console.log(`pronto em ${P}`);
