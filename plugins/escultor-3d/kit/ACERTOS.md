# O que deu certo, para repetir

Cada acerto traz o que faz, os números e o arquivo pronto em `tecnicas/`. Comece por eles em vez de inventar. Depois leia o `escultor/ACERTOS.md` do projeto.

O que ainda espera nota está marcado (provisório). As formas são `f(x, y, z)`, distância até a massa. `tecnicas/peca.js` leva uma massa a uma peça com esqueleto; `tecnicas/liga.js` leva ao `escultor.js`. Mexeu numa técnica, rode `node tecnicas/conferir.mjs`.

## Antes da malha
- **Prévia em barro por raio, sem malha.** Segundos por volta, com uma luz só. `previa.mjs`.
- **O desenho por cima do modelo.** Mostra na hora até onde cada massa vai; uma massa que resistiu a quatro tentativas acertou o comprimento na primeira prévia com as linhas em cima. `contorno.mjs`.
- **Desenho sem luz como molde.** Um conceito pintado traz brilho e sombra que se confundem com forma. Peça ou faça uma versão dele de cor chapada, sem luz, com as linhas dos músculos. Antes de usar, sobreponha ao original e meça: só serve se o contorno bater em 95% ou mais.
- **Corpo em partes.** Pé, mão, quadril e tronco feitos um a um, em peças próprias de poucos segundos, e encaixados por uma faixa. O pé e a mão, tortos no corpo gerado de uma vez, saíram certos assim. `CORPO.md` e `tecnicas/corpo-liso.js`.
- **A silhueta entra por tabela.** Esticar cada altura até o azul deixa a primeira argila na proporção, e as voltas ficam para o volume. `naLinha`, em `tecnicas/corpo-liso.js`.
- **O giro de 360 graus, com cor,** antes de oferecer opções. `giro.mjs`.

## Corpo
- **Contorno primeiro, forma por dentro depois.** Largura, frente e costas em tabelas [altura, medida] lidas do desenho e alisadas; o músculo é relevo macio somado por cima. Volume somado a volume deixa degrau e mancha.
- **Motor de malha.** Escultura fina, enxugada, com o relevo fino assado na malha leve. A malha vai para onde se olha: olho pesa 14, nuca 0,35. `massa.js`, `peca.js`.
- **Uma conta de base para todas as camadas.** Camisa, túnica e capuz são a mesma distância até o corpo, afastada um tanto. Uma peça não fura a outra. `capuz.js`, `saia.js`.

## Mão
- **Uma malha só.** Cada osso é uma haste que afina; a união derrete 5 mm na raiz do dedo e 0,6 na ponta. Nota 8 de primeira. `mao.js`.
- **Dedo em repouso.** Dobra de 13, 20, 26 e 30 graus, do indicador ao mínimo. `mao.js` (`dobra`, `abre`).
- **Bicho:** nó 3 mm acima do osso, tendões, e a garra em peça à parte, enterrada 2 raios. `mao.js` (`nos: 3`), `chifre-e-espinho.js`.

## Rosto
- **Osso primeiro, pele depois.** Crânio, arcada, maçã e queixada com emenda de 1 a 2 cm; têmpora, face e órbita escavadas; pálpebra e lábio por cima, com emenda de 0,5 a 4 mm. Nota 8 de primeira. `rosto.js`.
- **Vão entre os olhos de 1,18 olho.**
- **A forma passa por uma tabela lida no desenho:** a beirada de baixo da sobrancelha, a crista do nariz, o perfil da boca (uns 20 pontos).
- **Vinco que nasce do encontro.** `en = a - b` vale zero onde duas formas se encontram; somar `0,07 * gauss(en, 0,14)` afunda só ali, em toda a volta, sem desenhar caminho.
- **Olho com sombra da pálpebra.** O branco é cinzento (158, 146, 132) e escurece rente à pálpebra de cima. A íris é cortada pela pálpebra: inteira à mostra dá susto. `rosto.js` (`tintaRosto`).
- **Barba por fazer e sobrancelha são tinta com relevo de 0,1 mm.** `rosto.js`.

## Cabelo e pelo
- **Duas camadas.** Uma cama rente, com espessura zero na testa, e 490 mechas de 5 triângulos por cima. Nota 8 de primeira. `cabelo.js`.
- **A normal vem do crânio, não da fita.** Somem as lascas de papel. `cabelo.js`, `poeMalha` em `liga.js`.
- **Cabelo comprido é fio fino e fosco,** em 3 camadas, comprimentos desiguais, aspereza 0,95. `cabelo.js` (`fio`).
- **Pelo em tufos, da barra para o pescoço (provisório).** `pelo-de-bicho.js`.

## Pano
- **Trama em três escalas:** mancha de 15 cm, mancha de 4 e fio de 2 mm, pelo lugar e não por u e v. Nota 8. `pano.js` (`la`).
- **Costura torta em relevo:** ponto a cada 10,5 mm, cada um variando 25%. `pano.js` (`costura`).
- **Remendo é outro pano:** sobe 1,9 mm, trama girada, outra cor. `pano.js` (`remendos`).
- **Saia com pano guardado atrás,** em quatro pregas de 2,8 cm: a perna abre a prega e não a trama. `saia.js`.
- **Avesso de verdade:** faces copiadas para dentro a 6,8 mm e a barra fechada. `massa.js` (`avesso`).
- **Capuz que nasce da gola,** rolo, saco e ponta numa massa só. `capuz.js`.
- **Corda que aperta:** o pano afunda 4,5 mm, franze e escurece. `corda.js`.

## Couro e metal
- **Recorte no plano, curva por uma função:** `lugar(s, T, d)` enrola o contorno na cabeça ou no tronco. `chapa-de-ferro.js` (`enrola`).
- **A grossura à vista:** fora, avesso escuro 2,4 a 3 mm para dentro, parede em todo corte. `chapa-de-ferro.js` (`parede`).
- **Ferrugem e brilho moram em lugares,** tirados do desenho. O ruído só quebra a beira. `chapa-de-ferro.js` (`ferro`, `manchas`).

## Pele e carne
- **A fibra segue o músculo:** ruído de três dimensões puxado no rumo de cada região. `couro-osso-carne.js`.
- **Vermelho só no fundo da ferida;** o resto quase cinza. `couro-osso-carne.js`.
- **Costela por cima de vão escuro.** `couro-osso-carne.js` (`costelas`).
- **Bolsa que finge fundo.** Só no three.js. `bolsa-acesa.js`.

## Encaixe e pesos
- **Pesos calculados nas poses:** axila, ombro e virilha, de 2.056 arestas fora do limite para 26 no exemplo. `pesos-nas-poses.mjs`.
- **Peça que nasce da pele:** a conta do corpo, afastada uma folga. Mudou o corpo, ela segue. `exemplos/colete.js`.
- **Base com colar:** o espinho entra 2 cm e a massa de baixo sobe em volta, com 1,5 vez o raio. `chifre-e-espinho.js`.
- **Um peso só para corpo e pano:** o braço entra por uma faixa de 10 cm, 14 na gola larga. `pesos.js`.
- **Ferro duro, curva espalhada.** `pesos.js` (`duro`).

## Tinta
- **A ordem que sempre serviu:** três tons por mancha ou fibra, sujeira larga, fundo escurecido pelo céu que o ponto vê, e por último a quina clara, que é a que tira a cara de plástico.
- **Sombra de contato pintada:** a peça de cima escurece a de baixo em uns 2 cm, de 50 a 70%.
- **Fria e escura na receita, quente no jogo.** A tocha esquenta tudo.
- **Ruga em linha própria, pelo número do mapa,** com o ganho de cada uma corrigido pela foto.
