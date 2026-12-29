# A argila do rosto, do desenho azul até o sim
Abra antes de modelar. Vem de nove argilas em três rostos, cronometradas. O rosto feito do zero ganhou os três testes contra o molde de outra pessoa: o molde traz junto a carne, o crânio e a emenda dela. Os testes e a escolha são de FelisbertoJPG.

## 1. A oficina
`node "${CLAUDE_PLUGIN_ROOT}/kit/rosto/novo.mjs" escultor/<nome>/rosto` monta a pasta. Para ver funcionar antes, acrescente `--exemplo`: vem o desenho de um rosto inventado. Ponha as fotos na pasta e preencha `retrato.json`. Os comandos abaixo rodam dentro dela.

## 2. O desenho azul completo
Pouco desenho dá argila errada. Sem estes três arquivos, `gera.mjs` recusa. Tudo em cm, com zero no meio dos olhos.
- **`azul-frente.json`**, `{ "foto": "frente.jpg", "linhas": { "contorno": [[x, y], ...], ... } }`, com x para a direita da imagem. Nomes: `contorno` (de uma maçã à outra, passando pelo queixo, sem subir da altura do olho), `olho esq` e `olho dir` (fechados), `nariz esq` e `nariz dir` (as asas), `boca costura`, `boca cima`, `boca baixo`, `sobrancelha esq` e `dir`, `dorso`, `maçã`, `sulco`, `queixo`, `expressão`. "esq" é o lado esquerdo da imagem. O que a foto não mostra vai em `"nao_se_ve": { "queixo": "barba" }`: é forma estimada, e a pessoa precisa saber.
- **`perfil-cm.json`**: sai de `perfil-da-foto.mjs`, medido na foto reta de lado.
- **`azul-lado.json`**, `[recuo atrás da ponta do nariz, altura]`: `olho` (da pálpebra ao canto de fora), `costura` (do meio ao canto da boca) e `asa`; se der, `lobulo` (linha) e `orelha topo` (um ponto só).

`node azul.mjs` põe a grade e o azul sobre a foto: olhe se cai no lugar. **A pessoa vê o azul, de frente e de lado, antes da argila.** O que cada linha segura: `ANATOMIA.md`, parte E.

## 3. A foto de lado está mesmo de lado?
`node anatomia.mjs foto` confere por conta. Uma foto virada 14 graus passou a olho nu e afundou o olho 1 cm em três argilas. Sinal: a outra sobrancelha ou o outro cílio aparece na frente do nariz. Peça a foto reta. Não havendo: `node anatomia.mjs desgira 14`, e diga na entrega que a fundura é estimada. Endireitada, os quatro erros graves sumiram sem mexer em mais nada.

## 4. A partida é automática
1. `node fita.mjs` acerta sozinha perfil, larguras, olho de lado e asa contra o azul. `node gera.mjs v1.glb` leva uns 10 segundos. Não digite medida: mudou o azul, rode a fita de novo (`ZERA=1` recomeça; `mao.json` manda por cima).
2. `node anatomia.mjs v1.glb` (mais `mulher`, se for) **antes de qualquer pálpebra ou lábio.** Linha com `*` fora da faixa se resolve com massa, ou voltando à medida do lado.
3. A partida não sabe a expressão: a sobrancelha sai triste e a boca, meio sorrindo. Comece por elas.
4. Crânio, pescoço e nuca se afinam em `cranio.json`, opcional e estimado quando há cabelo: `{ "centro": [0, 3, 1], "lado": 7.4, "alto": 9.5, "frente": 8.5, "atras": 10, "pescoco": 5.5, "ombro": 8, "nuca": 17 }`, em cm; `nuca` conta da ponta do nariz.

## 5. A ordem e as doses
Massas a 40 graus; sobrancelha e testa; maçã; nariz; olho; boca; dobras. Frente, 40 graus com luz de lado, perfil e costas a cada volta. Tudo fica em `busto.js`, com `@parte`. Doses em cm, provadas em pelo menos dois rostos:
- **Por volta:** carne 0,1 a 0,2. Sobrancelha: metade disso, um degrau por volta.
- **Maçã** larga e baixa: raio 1,7 a 1,8 por 1,2 a 1,3, altura 0,26 a 0,29. Alta e estreita vira mancha.
- **Boca:** costura larga 0,06 a 0,10, funda 0,085 a 0,10; relevo da beira até 0,018, a zero na beira, senão serrilha.
- **Dobra do sorriso:** funda 0,055, larga 0,24, monte 0,05.
- **Nariz:** pouco e uma vez. Insistir piorou.
- **Olho fechado:** `"olhoFechado": "esq"` em `retrato.json`, nunca à mão.
- **Sobrancelha pesada:** veja primeiro o corte da pálpebra; carne sem mexer nele não anda.
- **Cabeça de lâmpada:** é o crânio, em `cranio.json`. Decida uma vez.

Uma foto, a lista inteira de defeitos, todos os consertos numa volta. Guarde uma cópia das fontes a cada versão boa.

## 6. A entrega
`confere.mjs` (veja `ROSTO.md`) e depois `node na-grade.mjs v3.glb folha.jpg "26 min"`: a argila na grade, com o mesmo azul da foto e o tempo gasto. Recusa anatomia grave e furo. **Toda argila vai para a pessoa com esta folha.** Tempo medido, nunca de cabeça.

Antes, a 40 graus, dos dois lados: o olho de longe aparece? O lado do nariz é rampa, e não parede? A maçã sai e a bochecha recua até o queixo? A arcada curva para trás? O lábio é cheio no meio, sem crista? A expressão é a da foto? Um "não" volta para a argila.

- **Régua boa não é rosto bom.** Num teste as linhas de frente bateram a menos de 1 mm e a pessoa recusou as três argilas. A régua não vê limpeza nem semelhança.
- Não entregue com defeito que você já listou e tempo sobrando. Pare depois de duas voltas sem melhora que se veja.
- Pessoa que foge da faixa de verdade, visto na foto: `ANATOMIA="motivo"` antes do comando, e diga na entrega.

## Limites
A receita ganhou os três testes de argila, mas ainda não levou um busto do começo ao fim, com cor e cabelo. Criança, velho e gordo pedem outras massas: avise antes. As faixas vêm de quatro cabeças.
