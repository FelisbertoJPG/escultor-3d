# O esqueleto e a pele

Para quem prende um corpo aos ossos ou conserta um que dobra errado. Rosto, bicho ou gente: a ordem é a mesma.

## A ordem
Junta no lugar, depois peso, depois pose. Consertar a pose do que era junta errada se paga em todos os movimentos.

1. **As juntas.** Cada uma no centro de giro do osso, medida na forma.
   | Junta | Onde |
   |---|---|
   | crânio | na base, altura do lóbulo da orelha |
   | pescoço | base da nuca |
   | ombro | centro da cabeça do úmero: bem acima da axila, a uns 4% da altura do corpo do alto do deltoide e da pele de fora |
   | cotovelo e joelho | no meio do osso, com o eixo da dobra atravessado |
   | quadril | na dobra da virilha, para dentro |
   | tornozelo | no meio, entre os dois ossinhos |

   Abra o esqueleto por cima do corpo e olhe. Corpo novo pede as juntas medidas de novo, uma por uma: escala única tira do lugar as que estavam certas.
2. **O tamanho.** Movimento feito para um corpo menor: escale só o deslocamento da bacia, pela altura do quadril. O comprimento de cada osso não muda em nenhum quadro. Se ele dá 1,000 e o membro parece esticado, quem estica é a pele.
3. **Os pesos.** Seção seguinte.
4. **Ossos de torção** no braço, no antebraço, na coxa e na canela, quando houver giro grande. Sem eles, meia-volta do punho torce o antebraço como pano.
5. **A prova:** `prova-de-pose.mjs` em todas as poses do jogo. Só depois se filma.

## Os pesos da axila, do ombro e da virilha
Peso posto à mão ou por calor erra ali, porque ninguém enxerga de antemão o que cada ponto faz com o braço no alto. O caminho que funcionou é calcular nas poses:
```
node prova-de-pose.mjs corpo.glb poses.json                      a tabela de antes
node pesos-nas-poses.mjs corpo.glb poses.json --saida novo.glb   o cálculo
node prova-de-pose.mjs novo.glb poses.json --grava dobrado       a de depois, e um .glb por pose para fotografar
```
**A ideia:** com os ossos parados numa pose, o lugar de cada ponto da pele é uma soma em que cada peso entra uma vez só. Dá para saber, direto, para que lado mexer em cada peso para a aresta parar de esticar.

**As regras:**
- Dê poses dos dois lados e as que o jogo usa. Peso bom para uma pose só piora as outras.
- Quatro ossos por ponto, no máximo. O osso de torção gasta um deles. Quem sai se apaga aos poucos e por região; cortado ponto a ponto, dá degrau.
- Os quatro pesos somam 255 exatos. Arredondados um a um, dão 254 ou 256, e o ponto é puxado para o centro do mundo. Na tela de prova, que fica no centro, nada aparece.
- **A roupa segue a pele:** `--peca corpo --segue colete`. Calculada por conta própria, ela solta do corpo.
- Não melhorou? A junta está fora do lugar. Volte ao passo 1.

Medido no exemplo do kit (cogumelo de colete, quatro poses): de 2.056 arestas fora do limite para 26, em 2 segundos.

![Antes, em cima, e depois, embaixo: a axila e o colete com os braços erguidos e para a frente](imagens/pesos-antes-e-depois.jpg)

## Os limites
O que passa disso se vê.

| Medida | Limite |
|---|---|
| Aresta da pele contra o repouso | de 0,4 a 2,1 vezes |
| Ângulo entre duas juntas vizinhas da coluna | 30 graus |
| Torção do braço, do antebraço, do punho contra o antebraço | 45, 70 e 23 graus |
| Dobra do punho | 35 graus |
| Eixo da dobra contra o eixo do cotovelo ou do joelho | 10 graus |
| Um membro dentro do outro, ou a sola dentro do chão | 1% da altura do corpo |

`prova-de-pose.mjs` mede só a primeira. As outras se conferem no programa em que o movimento é feito.

## O que olhar em todo movimento
- O pior quadro que a conta apontou, de frente, dos dois lados, de costas, de cima e de baixo. Número bom com foto feia é reprovado.
- O tronco vira inteiro: a volta se reparte pela coluna, não fica na cintura.
- O ombro sobe, mas não desce abaixo de onde nasce.
- O braço que não bate também trabalha: cotovelo baixo, punho fechado.
- Cotovelo e joelho não esticam até o fim: guarde uns graus de dobra.
- Com o que o personagem segura na mão, e não de mão vazia.

## Antes de vestir
Ninguém modela roupa em cima de um corpo que ainda muda. Forma fechada, juntas e pesos provados, e a hora anotada. Mudou um deles, a roupa se gera de novo. Veja `VESTIR.md`.
