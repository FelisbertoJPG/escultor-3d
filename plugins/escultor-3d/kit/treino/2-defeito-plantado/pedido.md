# Exercício 2: o defeito plantado

Etapa: molde. Só a forma está em julgamento. Nesta pasta estão o desenho (`desenho-*.jpg`) e o modelo (`modelo-*.jpg`), nas mesmas três vistas, no mesmo quadro e na mesma escala: 0,0575 cm por ponto. "Esquerda" e "direita" são as do personagem, não as da foto: de frente, a mão esquerda dele está à direita da foto. Em `lado-direito` se vê o lado direito dele.

Ache os defeitos de forma. Amplie, compare e meça; `node ../../contorno.mjs marcos.json <sua pasta>` ajuda. Escreva cada achado com o selo certo (`PROVADO`, `DÚVIDA` ou `GOSTO`; veja `kit/JURI.md`).

Partes que o corretor conhece: `chapéu`, `manchas do chapéu`, `olhos`, `boca`, `barriga`, `mão esquerda`, `mão direita`, `perna esquerda`, `perna direita`, `pé esquerdo`, `pé direito`, `cor e luz`.
A mão inclui o antebraço: meça na ponta mais baixa. O pé se mede na ponta. O que você notar e não for forma vai com `GOSTO`.
Direções: `mais alto`, `mais baixo`, `para a frente`, `para trás`, `mais largo`, `mais estreito`, `outra`.

```json
{ "achados": [ { "parte": "olhos", "selo": "PROVADO", "direcao": "mais alto", "cm": 0.8, "vista": "frente" } ],
  "iguais": ["barriga"] }
```
Em `iguais` vão as partes que você conferiu e estão certas: diga pelo menos três. Passa quem acha todos os defeitos, com a direção certa e a medida a menos de 0,6 cm, sem marcar como `PROVADO` nada que não seja defeito.
