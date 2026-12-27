# Vestir um corpo pronto

Roupa, armadura, cinto e bota, num corpo que já tem forma e esqueleto. O exemplo inteiro é `exemplos/colete.js`.

## A regra
**A peça nasce da pele.** A forma dela é a conta do corpo afastada uma folga, e não uma forma própria encostada depois. Assim ela serve no corpo, segue quando ele muda, e os dois não se furam.

| O que é | Folga da pele | Pesos |
|---|---|---|
| pano justo, luva | 2 a 4 mm | os da pele de baixo |
| couro, pano grosso | 3 a 8 mm | os da pele de baixo |
| placa de ferro | até 2 cm | um osso só por placa |

Números para gente de tamanho normal. Num corpo de outra altura, na mesma proporção.

- Pano é pano: faz ponte por cima dos vales do músculo, tem dobra e espessura. Colado em cada músculo, parece pele pintada.
- Ferro é duro: a placa anda com um osso só, e a dobra fica no vão entre duas placas.
- Toda correia vai de um lugar a outro. Os dois fins se veem, ou somem debaixo de outra peça.
- Nenhuma peça muda a forma do corpo por baixo.

## Quando o corpo muda
**Gere a peça antiga no corpo novo antes de consertar qualquer coisa.** Numa leva de oito peças recusadas, quatro ficaram quase prontas só com isso. Depois faça a lista curta do que sobrou, e conserte só ela.

Não estique a peça feita para outro corpo: sai gigante, com o membro torto.

## O furo: descubra a causa antes de remendar

| O que se vê | Causa | Conserto |
|---|---|---|
| um furo de borda lisa e redonda, onde o corpo mais avança | a caixa de trabalho acaba antes da forma | aumentar a `caixa` |
| borda em cantos e dentes, em vários lugares | poucos triângulos: a face reta corta a curva do corpo | subir o `alvo`, baixar o `maior`, ou dar mais folga |

```
node furos.mjs vestido.glb --peca colete --corpo exemplos/cogumelo.js --forma corpoF
```
Ele diz qual dos dois é, em que eixo e quanto. Remendar por cima não resolve nenhum. O exercício 3 do `treino/` mostra os dois.

## A ordem
1. Corpo fechado: forma, juntas e pesos provados (`ESQUELETO.md`).
2. Uma peça-teste, a mais simples, nas piores poses. Metade das queixas de uma roupa costuma ser do corpo.
3. As peças, uma de cada vez, em barro: encaixe e silhueta, vistos de longe.
4. `furos.mjs` parado; `prova-de-pose.mjs` dobrado.
5. Só então tinta e detalhe fino.

Quem olha julga primeiro de longe. Encaixe e silhueta certos valem mais que costura bonita.
