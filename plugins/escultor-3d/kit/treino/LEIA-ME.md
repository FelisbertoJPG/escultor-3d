# O treino

Quatro exercícios curtos, com gabarito e correção automática. Servem a quem vai julgar ou esculpir: um agente faz antes de tocar em peça de verdade, e refaz quando um juiz começar a ver defeito onde não há.

| Exercício | O que treina | Quem faz | Tempo |
|---|---|---|---|
| `1-anatomia` | de onde vem cada massa e quem faz cada linha do contorno | quem vai julgar ou esculpir gente | 5 min |
| `2-defeito-plantado` | achar três defeitos de forma sem inventar um quarto | todo juiz | 5 min |
| `3-furo` | dizer de onde veio um furo antes de remendar | escultor e juiz de forma | 3 min |
| `4-linha-do-desenho` | ler o desenho por cima do modelo, em centímetros | escultor e juiz de fidelidade | 3 min |

## Como rodar
1. Leia o `pedido.md` da pasta do exercício. **Não abra `gabaritos/`.** Quem aplica o treino confere que a resposta foi escrita antes.
2. Escreva a resposta num `.json`, fora desta pasta, no formato que o pedido mostra.
3. Corrija:
   ```
   node corrigir.mjs 2 minha-resposta.json
   ```
   A correção diz o que acertou, o que errou e por quê. Sai com código 0 quando passa.
4. Não passou? Leia a explicação, releia a parte indicada do kit e refaça com as perguntas em outra ordem. Duas reprovações no mesmo exercício: esse agente não julga essa parte.

`node corrigir.mjs --prova` confere o próprio corretor: a resposta certa tem de passar, e a vazia, a que inventa defeito e a que acusa tudo têm de cair.

## Com subagentes
Chame o juiz numa conversa nova, dê só o `pedido.md` e a pasta do exercício, e corrija você. Não conte quantos defeitos há além do que o pedido diz, nem que existe isca.

## Fazer um exercício novo
Plante o erro no código, com medida conhecida, e fotografe o certo e o errado no mesmo quadro. O modelo é `gabaritos/2-cogumelo-com-defeito.js`: ele entorta o espaço antes da conta, e só a parte escolhida muda. Ponha sempre uma isca: uma diferença que se vê e não é defeito, como a luz.
