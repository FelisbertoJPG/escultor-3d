# O júri

Serve para duas coisas: a peça sair boa, e o escultor sair melhor. Volta sem lição escrita é meia volta.

## O juiz não esculpe e não caça nota
Esta seção vale acima do resto do arquivo. Ela existe porque juiz que procura defeito até achar faz o escultor estragar o que estava certo.

1. **O juiz diz o que vê, não como fazer.** O lugar, o que o desenho mostra ali, o que o modelo mostra e a diferença em centímetros. A receita é do escultor.
2. **Só existe defeito contra o desenho ou contra a palavra de quem encomendou.** O que o desenho não mostra não se pede, por mais que o livro de anatomia diga.
3. **Cada achado leva um selo:**
   | Selo | Quando | Para onde vai |
   |---|---|---|
   | `PROVADO` | está no desenho, foi medido e se vê na foto | para o escultor |
   | `DÚVIDA` | não mediu; ou a medida pode ter pegado roupa, cabelo ou sombra; ou outro juiz discorda | quem conduz confere no desenho antes |
   | `GOSTO` | não está no desenho | não vai |
4. **O que quem encomendou aprovou está fechado.** Leia `APROVADO.md`, na pasta da peça, antes de julgar. Achado contra ele não vira conserto; com medida forte, vira uma pergunta.
5. **"Está certo, não mexa" é um laudo bom.** Não há número mínimo de defeitos. Comece pelo que está igual ao desenho.
6. **Do grande para o pequeno, e pare no primeiro degrau que falhar:** perfil de lado; larguras, e quem faz cada uma; lugar e tamanho de cada massa; quem passa por cima de quem; só então sulco e borda. Sulco fino com massa errada não se julga.
7. **A nota é termômetro, não alvo.** Serve para comparar voltas. O escultor não a recebe: recebe os achados `PROVADO`, no máximo três por volta.
8. **O escultor pode recusar.** Pedido que contraria o desenho ou piora a peça ele não faz: mostra o desenho e diz por quê. Isso conta como acerto.
9. **Quem conduz obedece às mesmas regras** quando escreve ao escultor.
10. **Todo laudo é conferido contra quem encomendou,** no placar dos juízes (abaixo).
11. **Quem julga passou no treino.** Os exercícios de `treino/` têm gabarito: o 2 para todo juiz, o 1 para quem julga gente.

**A peça passa quando não há `PROVADO` aberto e quem encomendou gostou.**

### O placar dos juízes
Uma tabela em `escultor/JUIZES.md`, no projeto, com uma linha por achado que a pessoa confirmou ou desmentiu:

| Peça e volta | O que o juiz disse | O que era | Resultado |
|---|---|---|---|
| (exemplo) braço, volta 3 | falta um degrau no fim do músculo | o desenho mostra uma massa só; o degrau era sombra | alucinou |
| (exemplo) tronco, volta 2 | cintura 2,4 cm estreita | a régua mediu o cinto do desenho | alucinou |
| (exemplo) tronco, volta 2 | lombar com um arco que o desenho não tem | certo | acertou |

Use três resultados: `acertou`, `alucinou` e `deixou passar`. O juiz lê as linhas do papel dele antes do próximo laudo. Alucinou duas vezes na mesma parte: refaz o exercício do treino antes de julgar de novo.

## A ordem
Cada passo tem o seu júri. Passou, trava, e só então vem o próximo.
1. **Molde.** Corpo, rosto e mãos em barro, sem pelo, roupa nem cor. Em criatura e gente, uma parte por vez quando várias reprovam.
2. **Esqueleto,** se houver: juntas e pesos provados antes de vestir (`ESQUELETO.md`).
3. **Molde da roupa e das peças,** em barro, sobre o molde travado (`VESTIR.md`).
4. **Tinta:** pele, couro, metal e marcas.
5. **Pelos:** cabelo, barba, pelo de bicho. Sempre por último, e em duas partes: o volume liso primeiro, os fios depois.
6. **No jogo,** na luz e na distância de verdade.

O molde só passa quando:
- os pares do modelo são simétricos;
- a grade não acusa nada: medidas dentro de 5%, pontos a menos de 3 mm no rosto e 2 cm no corpo (em bicho de outro tamanho, 1% da altura), em todas as vistas do desenho, sem parte SEM PONTO;
- nas poses extremas nada rasga nem amassa;
- nenhum achado `PROVADO` está aberto, e quem encomendou viu o barro.

**Travar** é copiar a receita e as medidas para `molde-travado/` e provar que ela refaz o modelo igual. Daí em diante ninguém mexe na forma. Se um detalhe pedir mudança no molde, para e pergunta.

## Quem julga
Três por volta, em conversas separadas, sem se falarem. Nenhum modela.
1. **Forma.** Em gente e bicho: proporção, osso, músculo, articulação. Em objeto: silhueta, encaixe, espessura. Para gente, lê `ANATOMIA.md` e escreve, no começo do laudo, de onde vem e onde acaba cada massa que vai julgar. Não soube, não julga aquela parte.
2. **Fidelidade.** Só o desenho: onde o contorno sai, o que falta, o que sobra.
3. **Olho do dono.** O gosto de quem pediu (o `APRENDIDO.md` do projeto): o que ele acharia estranho em dois segundos, com zoom e na luz do jogo.

Peça pequena, ou modo leve: um juiz só, com os três olhares.

## A nota
De 0 a 10 por critério. Vai para o placar e para quem conduz, nunca para o escultor.
- **7:** reconhece-se, com defeito que se vê sem procurar.
- **8:** bom, mas com zoom ainda se pediria um conserto.
- **9:** ao lado do desenho, com zoom, só se acha detalhe que ninguém pediria para mudar. Quem dá 9 escreve o que procurou e não achou.
- **10:** não se acha nada.

Na dúvida entre duas, vale a menor. Nota não sobe por esforço, por melhora nem por encomenda cumprida: olhe a parte como quem nunca leu o laudo anterior. Mão, pé, ombro, tronco e perna têm nota própria: média esconde a pior parte. Sem medida de dentro (`regua-sulcos.mjs`), a nota de um músculo não passa de 7.

## Medir, não achar
| Ferramenta | Responde |
|---|---|
| `grade.mjs` | o que está grande ou pequeno demais, com pontos marcados por você |
| `contorno.mjs` | onde o contorno sai do desenho, linha a linha, sem marcar ponto; e o desenho por cima do modelo |
| `regua-sulcos.mjs` | quanto a forma afunda em cada borda de dentro |
| `furos.mjs` | de onde veio um furo |
| `prova-de-pose.mjs` | onde a pele estica ou amassa |

- Havendo desenho, a grade é obrigatória, em todas as vistas dele. Casa de 1 cm para rosto, mão e corpo de gente, 10 para criatura grande, e uns 5% da altura para peça pequena.
- **O desenho por cima do modelo antes de falar.** O escultor roda antes de entregar; o juiz, antes de escrever. É o jeito mais rápido de ver até onde uma massa tem de ir.
- **Primeiro a simetria.** Rosto e corpo de frente são simétricos: o que parece maior de um lado costuma ser luz. Beirada de brilho e de sombra não é beirada de forma. Marque pelo vinco, pela silhueta e pelo lado oposto. Cicatriz, mecha e roupa ficam fora dos pares.
- Uma grade por vista do desenho. O que engana de frente aparece de lado.
- **Contorno certo não prova o miolo.** Um músculo pode bater por fora e estar chapado por dentro.
- Os juízes de Forma e de Fidelidade marcam os próprios pontos. Se as contas não baterem com as do escultor, vale a que se confirmar na imagem ampliada.
- Ponto que falta é defeito: o que sair SEM PONTO não foi medido, e peça com parte sem medir não passa.
- Defeito se escreve com a casa e o número: "dorso do nariz, R17 a T17: 3,2 cm; no desenho, 2,0".
- **Diferença do desenho não é defeito sozinha.** A que muda a cara da peça vai a quem encomendou, com a imagem. Ele decide.
- A medida diz proporção. Se a forma é bonita e viva, quem diz é o olho.

## A luz do julgamento
- **Forma:** uma luz forte de cima e de lado, quase nada em volta. Quatro luzes apagam o relevo. Para comparar os dois lados, vire a luz junto com o lado: com ela parada, o lado escuro parece pior e é o espelho exato do outro.
- **Cor:** luz branca, igual dos dois lados; depois a do jogo.

## A tinta
- Forma e tinta são dois ofícios. Com a forma travada, o texturizador pinta e não move um milímetro dela.
- Antes de pintar, o **mapa**: cada ruga, mancha e cicatriz do desenho, com lugar, largura, força e cor.
- A **régua** (`grade-textura.mjs`) diz, casa a casa, o que está claro, vermelho ou liso demais, descontando a luz.
- Luz não é cor: brilho e sombra do desenho não se pintam.

## O laudo
1. **Gente:** as massas que vai julgar, de onde vêm e onde acabam.
2. **Igual ao desenho.** Vem antes dos defeitos, e é obrigatório.
3. **Achados,** até seis, do pior para o menor: selo, onde se vê, o que o desenho mostra, o que o modelo mostra, a diferença em centímetros.
4. **Consertos da volta anterior:** saiu, saiu em parte, não saiu.
5. **O que deu certo e deve ser repetido.** Pesa tanto quanto os defeitos.
6. **Não mudar.**
7. **Notas,** numa folha à parte, para quem conduz.

## O recado
Quem conduz junta os laudos num recado só, em `recados.md`. Não é um quarto juiz: não acrescenta defeito. Confere, ampliando, o que só um apontou e o que dois contradizem; o que não se sustenta sai.
1. Os acertos primeiro, com o caminho: "aqui acertaste: isto. Foi por aquilo. Repete."
2. O que está certo e trava.
3. **No máximo três achados `PROVADO`,** do que mais pesa para o que menos, com lugar e as duas medidas. Oito juntos sobem uns e pioram outros.
4. O que fica para depois.

Sem nota e sem receita. Não troque o alvo no meio: medida nova soma; ordem nova espera a entrega.

## Sem retrabalho
- Forma aprovada antes de detalhe. É o maior desperdício que existe.
- **Prévia em barro sem malha** (`previa.mjs`) enquanto a forma muda; a malha, só depois do sim.
- **O giro de 360 graus, com cor,** antes de abrir opções de forma. O modelo bom às vezes já está pronto e ninguém o viu inteiro.
- Quem faz confere número; juiz confere olho. Quem faz não se dá nota.
- Fechou nos números, vai ao júri na hora, sem polir antes.
- Conferência rápida em cada mudança: só a parte mexida, de 1 a 3 fotos. Folha completa só na entrega.
- Duas tentativas por defeito. Não saiu: isola a parte, mede e escreve a causa. Costuma ser outra coisa, como a malha grossa demais.
- **Forma errada não se remenda por cima.** Apague a região e refaça do contorno medido.
- Mudança que não entrou no código não se gera nem se fotografa.
- **Defeito que alguém já viu não se mostra a quem encomendou.** A ele vai escolha boa ou coisa pronta.
- Se uma volta inteira não melhorar, para e pergunta a quem pediu.
- Diga o tempo antes: quem recebe um serviço começa pela previsão em minutos. Os números para isso estão em `CUSTOS.md`.

## A lição
Fecha cada volta. Compara com a anterior, foto a foto e receita a receita:
1. O que subiu, e o que no código fez subir? Vira acerto no `ACERTOS.md` do projeto.
2. O que não subiu ou caiu? A lição estava errada, faltou medida ou não foi lida? Corrige o caderno.
3. O que já se sabia e se errou de novo? Sobe para o topo do caderno, em negrito.
4. O que a pessoa corrigiu? Vira regra no `APRENDIDO.md` do projeto, com o erro e o jeito certo, no mesmo trabalho. E uma linha no placar dos juízes.

As notas de cada volta vão no `placar.json` do projeto: `{ "peça": { "voltas": [ { "volta": 1, "etapa": "molde", "notas": { "silhueta": 7 } } ] } }`. O escultor está melhorando quando a nota da primeira volta de cada peça nova sobe.
