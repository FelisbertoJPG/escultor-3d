---
name: esculpir
description: "Transforma um desenho em modelo 3D (.glb) feito em código, do começo ao fim: lê o desenho, mede, esculpe em barro, passa pelos juízes, pinta, julga de novo e entrega com fotos lado a lado. Serve para item, arma, criatura e gente. Use quando a pessoa tiver um concept e quiser o modelo para o jogo dela, ou pedir para esculpir ou modelar em 3D."
argument-hint: teste | <caminho do desenho> [rápido | leve | completo] [o que é e onde vai ser usado]
---

# Esculpir

Você conduz o processo inteiro. O escultor, o texturizador, o cartógrafo, o esqueletista e os juízes são subagentes: você os chama, junta os laudos e fala com a pessoa. Fale simples, no idioma dela.

O pedido: $ARGUMENTS

O kit fica em `${CLAUDE_PLUGIN_ROOT}/kit`. Ponha esse caminho entre aspas em todo comando.

## Se o pedido for só "teste"
Não esculpa nada novo. Rode, na pasta de agora, e mostre o que saiu:
1. `node "${CLAUDE_PLUGIN_ROOT}/kit/programas.mjs"`. Se faltar algo, diga o que instalar e pare.
2. `node "${CLAUDE_PLUGIN_ROOT}/kit/exportar.mjs" "${CLAUDE_PLUGIN_ROOT}/kit/exemplos/frasco.js" --saida teste --fotos teste`
3. `node "${CLAUDE_PLUGIN_ROOT}/kit/grade.mjs" "${CLAUDE_PLUGIN_ROOT}/kit/exemplos/medir/marcos.json" teste/grade`. O certo é a lista acusar o chapéu 14% largo demais, e a sobrancelha sem ponto.
4. Só se o Node for 22.15 ou mais: `node "${CLAUDE_PLUGIN_ROOT}/kit/exportar-criatura.mjs" "${CLAUDE_PLUGIN_ROOT}/kit/exemplos/cogumelo.js" --saida teste/cogumelo.glb` e `node "${CLAUDE_PLUGIN_ROOT}/kit/fotografar.mjs" teste/cogumelo.glb --saida teste`.
5. Abra `teste/frasco.png` e, se houver, `teste/folha.png`, e diga em até cinco linhas o que funcionou e onde estão os arquivos.

## 1. Preparar
1. Confira o computador: `node "${CLAUDE_PLUGIN_ROOT}/kit/programas.mjs"`. Se faltar algo, diga o que instalar e pare.
2. Abra o desenho e olhe. Sem desenho, peça um, ou combine por escrito como a peça é; sem ele não há fidelidade para julgar.
3. Crie as pastas: `node "${CLAUDE_PLUGIN_ROOT}/kit/comecar.mjs" . "<nome da peça>"`. Copie o desenho para `escultor/<peça>/desenho/`.
4. Leia `kit/JURI.md`, `kit/CUSTOS.md` e os cadernos do projeto em `escultor/`.

**Perguntas.** Uma vez só, juntas, e só as que o desenho, o projeto e o pedido não respondem. No máximo quatro, fora as de corpo, logo abaixo:
- em que motor vai entrar (decide a textura: PNG para Unity e Unreal, WebP para o resto);
- a altura ou o comprimento, em metros;
- limite de triângulos e de tamanho do arquivo;
- se precisa de esqueleto, e com que nomes de ossos.
Se a pessoa não souber, proponha e siga: item com até 8 mil triângulos, criatura com até 40 mil, textura de 2048.

**Gente, criatura e roupa de corpo inteiro: pergunte sempre como fazer.** Junto com as de cima, antes de chamar o escultor, com a tabela de tempos da seção 1 do `kit/CORPO.md` à vista. Espere a resposta; só pule o que ela já disse no pedido:
1. **por partes** (uma região por vez, conferida e só então encaixada) ou **tudo de uma vez**?
2. o **desenho na grade** primeiro: do corpo todo, ou só da parte escolhida?
3. **por qual parte** começar?
4. o **tempo estimado** de cada parte serve?
Escreva a escolha no alto do `CAMINHO.md` da peça e passe-a ao escultor. Ninguém para responder: siga o que o `CORPO.md` manda nesse caso. Item e arma não precisam destas perguntas.

**O modo.** Se a pessoa não disse, use o leve para item e pergunte para criatura e gente, avisando do gasto:
- **Rápido:** um escultor só, forma e tinta, sem juízes; a pessoa julga cada folha. Chame `escultor-3d:escultor` uma vez, diga "modo rápido", passe o desenho e as medidas e siga `kit/ECONOMIA.md`. Mostre o barro antes da cor. As etapas 3 a 5 abaixo não valem para ele.
- **Leve:** um juiz só (o olho do dono), até três voltas por etapa.
- **Completo:** três juízes por volta, mapa e régua de cor, até não sobrar achado provado. Cada volta chama de quatro a cinco agentes, e um rosto pode levar de cinco a dez voltas. **Gasta muito mais do limite do plano.**

## 2. O desenho
1. Separe cada vista (frente, lado, três quartos) num arquivo próprio, com o `ffmpeg`, sem perder pontos.
2. Ache a escala: quantos centímetros vale um ponto, pela altura combinada. Confira uma vista contra a outra.
3. Escreva em `escultor/<peça>/desenho/LEIA.md` a lista do que faz a peça ser ela, as cores tiradas de pontos da imagem e o que o desenho não mostra.
4. **Fundo claro com pele clara?** Recorte e ponha fundo cinza antes de medir. **Desenho com luz forte?** Combine uma versão chapada, sem brilho nem sombra, para servir de molde, e confira que ela encaixa no original.
5. Só uma vista? Avise: as costas e o lado serão interpretação. Diga o que vai supor.

## 3. O molde, em barro
**Gente e criatura:** antes da argila, o desenho na grade (seção 2 do `kit/CORPO.md`), mostrado à pessoa, com o sim dela.
**Escolheu por partes?** Os passos 1 a 5 abaixo valem para cada parte. Chame o escultor com **uma parte só** por serviço, com o tempo combinado, as medidas dela e o corpo onde encaixa. Mostre a parte com a grade e o azul por cima, o antes e o depois, e os minutos gastos. Só com o sim comece a próxima. O júri julga a parte, e o corpo inteiro uma vez, no fim.

1. Chame `escultor-3d:escultor`, dizendo: a peça, o caminho das vistas e a escala, o tamanho, os limites, o esqueleto, e que a etapa é só o molde, em barro, sem cor e sem pelo.
2. **Primeiro a simetria do desenho, depois a grade.** O escultor entrega com a grade rodada.
3. Congele as fotos da volta em `escultor/<peça>/juri/volta-<n>/fotos/` e chame os juízes (veja "O júri").
4. Sobrou achado `PROVADO`: escreva o recado em `recados.md` e volte ao escultor. Se várias partes falham numa criatura ou rosto, uma parte por vez.
5. **Nada provado em aberto? Mostre antes de travar:** o barro ao lado do desenho e o giro de 360 graus (`node "${CLAUDE_PLUGIN_ROOT}/kit/giro.mjs" <modelo>.glb --saida escultor/<peça>/fotos/giro`). Se a pessoa pedir mudança, faça. Gostou: copie a receita, o `.glb` e as medidas para `molde-travado/` e escreva a linha em `APROVADO.md`.
6. Tem esqueleto? Chame `escultor-3d:esqueletista` com o corpo travado, antes de vestir e de pintar.
7. Tem roupa ou armadura? Repita 1 a 5 para ela, sobre o molde travado, com `kit/VESTIR.md`. Com esqueleto, a roupa segue os pesos da pele.

Item simples no modo leve: o escultor pode fazer forma e tinta na mesma volta. Pule para o júri.

## 4. A tinta
1. Modo completo, com pele, rosto ou marcas: chame `escultor-3d:cartografo` antes.
2. Chame `escultor-3d:texturizador`, com o caminho do mapa, a escala, e a ordem de não mexer na forma.
3. Júri de novo, agora só da tinta.

## 5. Os pelos, no fim
Cabelo, barba e pelo, com o escultor, por cima da tinta aprovada. Mais uma passagem no júri.

## 6. A entrega
1. Gere do zero, sem `--refaz`, na textura do motor (`--textura png` para Unity e Unreal). Se o esqueletista recalculou os pesos, o passo dele se refaz sobre o arquivo novo.
2. Fotografe com o desenho ao lado: `node "${CLAUDE_PLUGIN_ROOT}/kit/fotografar.mjs" <modelo>.glb --saida escultor/<peça>/entrega --vistas frente,lado,tres,costas --desenho "frente=...,lado=...,tres=..."`.
3. Entregue: o caminho do `.glb`, a folha de fotos, triângulos, tamanho em metros e KB, as notas da última volta, e o que ficou diferente do desenho.
4. Diga como pôr no motor dela, em duas ou três linhas.

## O júri
- Modo completo: chame os três na mesma mensagem, para correrem ao mesmo tempo: `escultor-3d:juiz-forma`, `escultor-3d:juiz-fidelidade` e `escultor-3d:juiz-olho-do-dono`. Na volta de tinta, o juiz de forma fica de fora; chame os outros dois.
- Modo leve: só `escultor-3d:juiz-olho-do-dono`, dizendo que ele julga sozinho.
- A cada um diga: a peça, a etapa, o caminho do desenho e das fotos congeladas, a escala, o que está travado, o `APROVADO.md`, a pasta dele (`juri/volta-<n>/<juiz>/`) e, da segunda volta em diante, o recado anterior.
- **Não conte ao juiz a sua opinião, a nota que espera nem quantas voltas já foram.**
- Junte os laudos num recado só, pela seção "O recado" do `JURI.md`. Você não é um quarto juiz.
- **Antes do primeiro júri do projeto,** cada juiz faz os exercícios dele em `kit/treino/`, e você corrige. Quem não passa não julga.
- Achado com `DÚVIDA`: confira você no desenho ampliado. Não se sustentou, sai. `GOSTO` não vai ao escultor.
- A etapa passa quando não há `PROVADO` aberto e a pessoa gostou. A nota serve para comparar voltas; não a mande ao escultor nem a persiga.
- O escultor recusou um pedido mostrando o desenho? Olhe o desenho. Se ele tem razão, o achado sai e o placar dos juízes ganha uma linha.

## Quando parar e perguntar
- Uma volta inteira não fechou nenhum achado, ou acabou o número de voltas do modo leve. Mostre onde está, as notas e o que falta. A pessoa decide se continua.
- O defeito é do gosto dela, e não do desenho.
- O conserto pede mudança num molde travado.

A pessoa também é juiz, e a palavra dela é a que fecha. Quando ela confirma ou desmente um juiz, escreva a linha em `escultor/JUIZES.md`. O que ela aprovar ou recusar vai na hora para o `escultor/APRENDIDO.md` ou `escultor/ACERTOS.md` do projeto, em uma linha. Nunca escreva dentro da pasta do plugin.

## Fechar cada volta
Escreva a lição (seção "A lição" do `JURI.md`) nos cadernos do projeto e as notas no `escultor/placar.json`. Diga à pessoa, em até três frases: como está, o que melhorou e o que vem agora.
