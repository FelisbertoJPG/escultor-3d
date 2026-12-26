#!/usr/bin/env node
// Prepara um projeto para o escultor, sem apagar nada que já exista.
//   node comecar.mjs [pasta do projeto] [nome da peça]        (sem nada: a pasta de agora)
// Cria escultor/ com APRENDIDO.md, ACERTOS.md e placar.json (o gosto e as lições daquele projeto) e, se houver nome, escultor/<peça>/ com as pastas de trabalho.
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'; import { dirname, join, resolve } from 'node:path'; import { fileURLToPath } from 'node:url';
const [onde = '.', peca] = process.argv.slice(2), de = join(dirname(fileURLToPath(import.meta.url)), 'projeto-novo'), para = join(resolve(onde), 'escultor'); mkdirSync(para, { recursive: true });
const diz = (a, novo) => console.log(`${novo ? 'criado' : 'já existia, não mexi'}: ${a}`);
for (const f of ['APRENDIDO.md', 'ACERTOS.md', 'placar.json']) { const a = join(para, f), novo = !existsSync(a); if (novo) copyFileSync(join(de, f), a); diz(a, novo); }
if (peca) { if (!/^[\p{L}\p{N} _.-]+$/u.test(peca)) { console.error('O nome da peça só pode ter letras, números, espaço, ponto e traço.'); process.exit(2); } const p = join(para, peca); for (const d of ['desenho', 'fotos', 'juri', 'molde-travado']) mkdirSync(join(p, d), { recursive: true }); for (const [f, t] of [['CAMINHO.md', `# O caminho de ${peca}\n\nA cada mudança que valeu a pena, uma linha: o que mudou na receita, a medida antes e depois, e se ficou.\n`], ['recados.md', `# Recados para quem está fazendo ${peca}\n\nO mais novo em cima. Quem esculpe e quem pinta lê antes de gerar.\n`]]) { const a = join(p, f), novo = !existsSync(a); if (novo) writeFileSync(a, t); diz(a, novo); } }
