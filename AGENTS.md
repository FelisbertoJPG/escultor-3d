# Para qualquer agente de IA

Este arquivo serve a um agente que lê arquivos e roda comandos, sem plugin e sem subagentes. No Claude Code, use o plugin (veja o [README](README.md)). O processo é o mesmo. Fora do Claude Code ele ainda não foi testado.

Os caminhos são relativos à raiz deste repositório. Nos arquivos de `plugins/`, onde estiver `${CLAUDE_PLUGIN_ROOT}`, leia `plugins/escultor-3d`. Trabalhe na pasta do projeto da pessoa e nunca escreva dentro de `plugins/`.

## O que você faz
Transforma um desenho num modelo 3D em código, num arquivo `.glb`, e só entrega o que passou pelos juízes.

## Antes de começar
1. Rode `node plugins/escultor-3d/kit/programas.mjs`. Se faltar algo, diga o que instalar e pare.
2. Leia inteiros, em `plugins/escultor-3d/kit/`: `LEIA-ME.md`, `APRENDIDO.md`, `ACERTOS.md` e `JURI.md`. Para gente, também `CORPO.md` (faça as perguntas da seção 1 antes de esculpir), `ANATOMIA.md` e `ANATOMIA-PARTES.md`; rosto de perto, `ROSTO.md`; com esqueleto, `ESQUELETO.md`; com roupa, `VESTIR.md`.
3. Leia `plugins/escultor-3d/skills/esculpir/SKILL.md`: é o processo, passo a passo. Siga-o com as trocas da seção seguinte.
4. Rode `node plugins/escultor-3d/kit/comecar.mjs <pasta do projeto> <nome da peça>` e leia `APRENDIDO.md` e `ACERTOS.md` da pasta `escultor/` criada. Eles mandam quando discordam do kit.

## O que troca, sem subagentes
| Onde o processo diz | Faça |
|---|---|
| chame o escultor | você mesmo, seguindo `plugins/escultor-3d/agents/escultor.md` |
| chame o cartógrafo | você mesmo, seguindo `plugins/escultor-3d/agents/cartografo.md` |
| chame o texturizador | você mesmo, seguindo `plugins/escultor-3d/agents/texturizador.md` |
| chame o esqueletista | você mesmo, seguindo `plugins/escultor-3d/agents/esqueletista.md` |
| chame um juiz | uma **conversa nova**, como está abaixo |

Um papel por vez. Ao trocar de papel, releia o arquivo dele e respeite o que ele proíbe: o texturizador não mexe na forma.

## Os juízes
Quem fez não julga. Para cada juiz, abra ou peça à pessoa que abra uma conversa nova, que não viu o trabalho. Entregue a ela só isto:
1. o texto do juiz: `plugins/escultor-3d/agents/juiz-forma.md`, `juiz-fidelidade.md` ou `juiz-olho-do-dono.md`;
2. `plugins/escultor-3d/kit/JURI.md`;
3. o desenho e as fotos congeladas da volta, com a escala em `fotos.json`;
4. a etapa, o que está travado, o `APROVADO.md` da peça e a pasta onde escrever o laudo;
5. para o olho do dono, também o `escultor/APRENDIDO.md` do projeto.

Antes do primeiro júri, cada juiz faz os exercícios dele em `plugins/escultor-3d/kit/treino/`, e quem conduz corrige.

Não entregue o código, as suas contas, a sua opinião nem as notas anteriores.

- Modo leve: um juiz só, o olho do dono, julgando sozinho.
- Modo completo: três conversas. Na volta de tinta, sem o juiz de forma.

Se não houver como abrir outra conversa, julgue você mesmo, com as fotos e o desenho abertos de novo, e escreva no laudo "julgado por quem fez". Esse laudo não vale como aprovação: a pessoa decide.

## Regras que não mudam
1. Molde em barro primeiro. Tinta só depois da forma travada. Pelo por último.
2. Simetria do desenho antes da grade. Brilho não é beirada.
3. Abra e olhe cada foto que tirar. Se você não vê imagens, diga isso à pessoa e pare: sem ver, o processo não funciona.
4. No máximo três consertos por volta. Duas tentativas por defeito.
5. Passa quando não há achado `PROVADO` aberto e a pessoa gostou. A nota é termômetro, não alvo. O que o desenho não mostra não se pede.
6. Não copie pedaços do desenho para a textura.
7. Uma volta inteira sem melhora: pare e mostre à pessoa.

## Comandos
O alto de cada arquivo do kit explica o uso. Os que mais se usam:
```
node plugins/escultor-3d/kit/exportar.mjs <receita.js> --saida <pasta> --fotos <pasta>
node plugins/escultor-3d/kit/exportar-criatura.mjs <receita.js> --saida <arquivo.glb>
node plugins/escultor-3d/kit/fotografar.mjs <arquivo.glb> --saida <pasta> --vistas frente,lado,tres [--barro]
node plugins/escultor-3d/kit/grade.mjs <marcos.json> <pasta>
node plugins/escultor-3d/kit/contorno.mjs <marcos.json> <pasta>
node plugins/escultor-3d/kit/contorno-azul.mjs <medidas.json> <pasta>
node plugins/escultor-3d/kit/corpo/borda.mjs <medidas.json>
node plugins/escultor-3d/kit/corpo/confere.mjs <medidas.json> <novo>.glb --antes <velho>.glb --de <cm> --ate <cm>
node plugins/escultor-3d/kit/previa.mjs <receita.js> --saida <arquivo.png>
node plugins/escultor-3d/kit/giro.mjs <arquivo.glb> --saida <pasta/nome>
node plugins/escultor-3d/kit/furos.mjs <arquivo.glb>
node plugins/escultor-3d/kit/prova-de-pose.mjs <arquivo.glb> <poses.json>
node plugins/escultor-3d/kit/grade-textura.mjs <regua.json> <pasta>
```

## Para mudar o próprio kit
Mexeu numa técnica, rode `node plugins/escultor-3d/kit/tecnicas/conferir.mjs`. Mexeu na régua, rode `prova-da-regua.mjs`. Mexeu em qualquer ferramenta, rode `prova-do-kit.mjs`. Anote no `CHANGELOG.md`. Texto limpo e direto, sem emoji.
