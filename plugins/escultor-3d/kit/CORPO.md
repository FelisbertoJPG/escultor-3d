# Corpo de gente e de criatura

O método que levou um corpo inteiro do desenho à argila aprovada em um dia, em catorze versões. Processo de [FelisbertoJPG](https://github.com/FelisbertoJPG): o trabalho em partes, o traço em cima da foto, o laranja como profundidade e as perguntas da partida são ideias dele. Medido num corpo só, num computador só.

Rosto de perto continua no `ROSTO.md`. Medidas de mão, pé e braço: `ANATOMIA-PARTES.md`. As contas prontas: `tecnicas/corpo-liso.js`.

## 1. Antes de tudo, pergunte
Em toda peça de gente ou criatura, e na roupa que cobre o corpo todo. Uma vez só, as quatro juntas, com a tabela de tempos. **Espere a resposta.** Só pule o que a pessoa já disse no pedido.

1. **Método:** por partes, ou tudo de uma vez?
   - *Por partes:* cada região sai sozinha, é conferida e só então encaixa no corpo. Melhor forma, mais voltas. É o indicado para personagem que se vê de perto.
   - *Tudo de uma vez:* o corpo inteiro numa geração, e consertos depois. Mais rápido de ver, menos fino. É o indicado para figurante, protótipo e criatura pequena.
2. **Grade:** o desenho na grade sai do corpo todo primeiro, ou só da parte escolhida?
   - *Corpo todo:* a pessoa aprova as proporções antes de qualquer argila, e as partes já nascem combinando.
   - *Só a parte:* começa antes. Serve para refazer um pedaço de um corpo pronto.
3. **Por qual parte começar?** Se ela não souber, proponha: tronco e quadril, que dão a proporção; depois pernas, braços, pés, mãos. O rosto por último ou à parte.
4. **Tempo:** mostre a estimativa de cada parte escolhida e pergunte se serve.

| Parte | Escultura | Encaixe, fotos e prova | Medido? |
|---|---:|---:|---|
| desenho na grade, corpo todo, três vistas | 10 a 20 min | | estimativa |
| pé e tornozelo | 5 min | 2 min | sim, 1 vez |
| mão e pulso | 5 min por volta, 3 voltas | 3 min por volta | sim, 3 voltas |
| da cintura ao joelho | 6 min | 10 min | sim, 1 vez |
| tronco, ombro e braço | 8 min | 3 min | sim, 1 vez |
| acerto de uma região já feita | 2 a 5 min | 3 a 7 min | sim, 3 vezes |
| corpo inteiro de uma vez, primeira argila | 10 a 25 min | | estimativa |

Diga que são tempos de máquina, de um computador só, e que quase toda parte pede mais de uma volta. No fim de cada parte, escreva o tempo real no `CAMINHO.md` da peça: a próxima estimativa sai dele, e não desta tabela.

**Sem ninguém para responder** (serviço automático): por partes, grade do corpo todo, na ordem do item 3, e diga isso na entrega.

## 2. O desenho na grade
1. **Trace por cima da borda da foto,** em cada vista: frente, lado e costas. Curva feita de cabeça, por mais bonita que seja, sai errada. Num corpo, o azul de lado passava reto por cima da entrada da virilha, com 1,6 cm de erro; a argila bateu com ele e saiu chapada.
2. **O que não se vê vai tracejado** (nome com `?`): sob roupa solta, atrás do braço, na barra da calça.
3. **Azul é borda, laranja é profundidade.** O azul não diz nada do que há por dentro. Trace em laranja (`fundo`) cada dobra, sulco e osso, com os centímetros: menos afunda, mais estufa. Etiqueta laranja é medida; branca, estimativa. Sem número a linha só marca o lugar.
4. **Prove:** `node corpo/borda.mjs medidas.json`. Depois abra a imagem ampliada: sombra no chão engana o programa, e o pé costuma precisar de traço ponto a ponto.
5. **Mostre e espere o sim.** O desenho recusado custa um minuto; a argila, uma volta.

Proporção diferente da foto? Escolha **antes** de esculpir: estique a foto ou o modelo em três forças, com as medidas escritas, lado a lado, e a pessoa aponta uma. Depois mude a tabela do alvo, nunca os volumes um a um.

A mesma foto com o contraste do tecido realçado, ao lado da grade, mostra o volume que a borda não mostra.

## 3. Uma parte por vez
1. **Peça com arquivo e eixo próprios.** No pé, do calcanhar à ponta; na mão, do pulso aos dedos. A medida pedida entra direto na tabela.
2. **Lista de defeitos e tabela de medidas antes de escrever.** Falta medida? Tire do desenho ou do `ANATOMIA-PARTES.md`.
3. **Gere só a peça.** 8 segundos, contra 75 do corpo inteiro. É isso que dá várias tentativas em 5 minutos. Abra todas.
4. **Passou do tempo, pare** e mostre o que há, dizendo o que falta. O encaixe conta separado.
5. **Encaixe por uma faixa** (`emenda`), de uns 5 cm; duas formas bem diferentes pedem 12. Trava seca numa altura faz degrau. O corte da malha vai onde a seção é redonda, nunca em cima de cova ou tendão.
6. **Confira:** `node corpo/confere.mjs medidas.json novo.glb --antes velho.glb --de 48 --ate 124`. Ele mede o azul, o laranja, e prova que fora da faixa nada mudou. Procure a emenda com luz de lado.
7. **Mostre** com a grade e o azul por cima da argila, o antes e o depois, e o tempo gasto. Diga os defeitos que você viu.
8. **Só com o sim passe para a próxima.** Aprovada, a parte vira kit do projeto (`escultor/kits/`), com as medidas. Cópia do que foi aprovado não se edita: trabalhe em outra.

**Tudo de uma vez** segue os mesmos desenho e conferência, com uma geração do corpo inteiro no lugar dos passos 1 a 5, e o `confere.mjs` sem `--antes`.

## 4. A forma, na ordem
1. **Volumes crus:** ovos e hastes, sem os braços.
2. **`naLinha`** estica cada altura até o azul. A silhueta entra na primeira geração e fica livre mexer só no volume. A tabela precisa ser lisa, e a escala também: sem alisar, cada altura vira faixa deitada.
3. **Relevo somado,** não unido: `calombo` e `sulco` não têm borda. Um ovo unido sempre mostra onde começa.
4. **Braço em campo separado,** com eixo próprio, somado ao tronco só na axila. Mudar a pose vira mudar um ângulo.
5. **`polida` por último,** e só onde não há dobra. Ela come o fundo do vale: devolva um pouco do sulco. Deixa a geração lenta, então fica fora dos rascunhos.

## 5. O que deu errado, e o certo
- **Virilha rasa some, e de lado mais ainda.** Ela não aparece por um risco fundo, e sim pelo volume dos dois lados: ventre cheio em cima, recolhido na dobra, coxa estufada embaixo. A linha sobe até o osso do quadril. Fundo de uns 0,9 cm; no meio, liso.
- **Ventre e coxa pedem duas escalas,** que se encontram **na** dobra. Uma escala só por altura fez risca deitada; inclinar a escala fez calombo na coxa.
- **Axila colada no tronco.** A união do braço, larga demais (5,6 cm), encheu o vão, que desceu 5 cm. Com 3,6 cm o vão voltou. Meça a altura do vão da axila em toda pose nova.
- **Trocar o braço de um corpo por outro:** passe de um para o outro mais para fora, já no braço. Passar na costela traz a largura do tronco velho e deixa um risco em pé.
- **Marca do pescoço à axila:** hastes do ombro cruzando a frente do tronco. Some com emenda larga (5 a 7 cm) e a média do campo.
- **Condição de altura (`if (y > N)`) perto de volume vivo deixa risco deitado.** O corte vai onde a soma já é zero. Uma trava pede meio centímetro de folga: com o corte em cima da linha, os triângulos que a cruzam mexem até 0,2 cm.
- **Risco em pé no meio do corpo:** vem de `|x|`. Na frente, use a raiz de `x² + 3` (em cm), e regra igual para todo x perto do meio.
- **Sulco duplo:** a beirada de uma dobra somada a outro relevo. Baixe os dois, não cave mais.
- **União suave incha** um quarto do `k` a cada soma. Perto de osso fino, `k` pequeno.
- **Carne de dentro da coxa engordada** sem afastar do meio fecha o vão entre as pernas. Confira a cada volta.
- **Glúteo:** um volume só, grande, de união larga. Tabela com pontos de 4 em 4 cm faz bico atrás.
- **Defeito que só aparece na foto** pode ser do fotógrafo. Fotografe a versão velha com o mesmo programa antes de mexer na forma.
- **Corpo base é liso e neutro,** de manequim, com a roupa como peça solta.

## 6. O que ainda não está provado
O método foi usado inteiro num corpo adulto em pé. Faltam: outro tipo de corpo, criatura, pose com braço aberto, esqueleto por cima dele, e a comparação da mesma peça pelos dois métodos. Cotovelo, escápula e tendões do pé ainda saíam fracos.
