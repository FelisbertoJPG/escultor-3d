# O júri

Serve para duas coisas: a peça sair boa, e o escultor sair melhor. Volta sem lição escrita é meia volta.

## A ordem
Cada passo tem o seu júri. Passou, trava, e só então vem o próximo.
1. **Molde.** Corpo, rosto e mãos em barro, sem pelo, roupa nem cor. Em criatura e gente, uma parte por vez quando várias reprovam.
2. **Molde da roupa e das peças,** em barro, sobre o molde travado.
3. **Tinta:** pele, couro, metal e marcas.
4. **Pelos:** cabelo, barba, pelo de bicho. Sempre por último.
5. **No jogo,** na luz e na distância de verdade.

O molde só passa quando:
- os pares do modelo são simétricos;
- a grade não acusa nada: medidas dentro de 5%, pontos a menos de 3 mm no rosto e 2 cm no corpo (em bicho de outro tamanho, 1% da altura), em todas as vistas do desenho, sem parte SEM PONTO;
- nas poses extremas nada rasga nem amassa;
- os juízes dão 9 em todos os critérios de forma.

**Travar** é copiar a receita e as medidas para `molde-travado/`. Daí em diante ninguém mexe na forma. Se um detalhe pedir mudança no molde, para e pergunta.

## Quem julga
Três por volta, em conversas separadas, sem se falarem. Nenhum modela.
1. **Forma.** Em gente e bicho: proporção, osso, músculo, articulação. Em objeto: silhueta, encaixe, espessura.
2. **Fidelidade.** Só o desenho: onde o contorno sai, o que falta, o que sobra.
3. **Olho do dono.** O gosto de quem pediu (o `APRENDIDO.md` do projeto): o que ele acharia estranho em dois segundos, com zoom e na luz do jogo.

Peça pequena, ou modo leve: um juiz só, com os três olhares.

## A nota
De 0 a 10 por critério. **Passa com 9 em todos.**
- **7:** reconhece-se, com defeito que se vê sem procurar.
- **8:** bom, mas com zoom ainda se pediria um conserto.
- **9:** ao lado do desenho, com zoom, só se acha detalhe que ninguém pediria para mudar. Quem dá 9 escreve o que procurou e não achou.
- **10:** não se acha nada.

Na dúvida entre duas, vale a menor. Nota não sobe por esforço nem por melhora: compara-se com o desenho, não com a volta anterior.

## A grade: medir, não achar
- Havendo desenho, a grade é obrigatória, em todas as vistas dele. Casa de 1 cm para rosto e mão, 5 para corpo, 10 para criatura grande, e uns 5% da altura para peça pequena.
- **Primeiro a simetria.** Rosto e corpo de frente são simétricos: o que parece maior de um lado costuma ser luz. Beirada de brilho e de sombra não é beirada de forma. Marque pelo vinco, pela silhueta e pelo lado oposto. Cicatriz, mecha e roupa ficam fora dos pares.
- Uma grade por vista do desenho. O que engana de frente aparece de lado.
- Os juízes de Forma e de Fidelidade marcam os próprios pontos. Se as contas não baterem com as do escultor, vale a que se confirmar na imagem ampliada.
- Ponto que falta é defeito: o que sair SEM PONTO não foi medido, e peça com parte sem medir não passa.
- Defeito se escreve com a casa e o número: "dorso do nariz, R17 a T17: 3,2 cm; no desenho, 2,0".
- A grade mede proporção. Se a forma é bonita e viva, quem diz é o olho.

## A tinta
- Forma e tinta são dois ofícios. Com a forma travada, o texturizador pinta e não move um milímetro dela.
- Antes de pintar, o **mapa**: cada ruga, mancha e cicatriz do desenho, com lugar, largura, força e cor.
- A **régua** (`grade-textura.mjs`) diz, casa a casa, o que está claro, vermelho ou liso demais, descontando a luz.
- Luz não é cor: brilho e sombra do desenho não se pintam.

## O laudo
- Uma nota por critério, com o porquê e o que falta para o 9.
- Até seis defeitos, do pior para o menor: onde se vê, o que está errado, como deve ficar, a medida.
- O que deu certo e deve ser repetido. É obrigatório e pesa tanto quanto os defeitos.
- O que não pode mudar.

## O recado
Quem conduz junta os laudos num recado só, em `recados.md`. Não é um quarto juiz: não acrescenta defeito nem muda nota. Confere, ampliando, o que só um apontou e o que dois contradizem; o que não se sustenta sai.
1. Os acertos primeiro, com o caminho: "aqui acertaste: isto. Foi por aquilo. Repete."
2. O que tem 9 e trava.
3. **No máximo três consertos** quando já se está em 7 ou mais, do que mais pesa para o que menos, cada um com lugar, medida de agora e medida certa. Oito juntos sobem uns e pioram outros.
4. O que fica para depois.

## Sem retrabalho
- Forma aprovada antes de detalhe. É o maior desperdício que existe.
- Quem faz confere número; juiz confere olho. Quem faz não se dá nota.
- Fechou nos números, vai ao júri na hora, sem polir antes.
- Conferência rápida em cada mudança: só a parte mexida, de 1 a 3 fotos. Folha completa só na entrega.
- Duas tentativas por defeito. Não saiu: isola a parte, mede e escreve a causa. Costuma ser outra coisa, como a malha grossa demais.
- Mudança que não entrou no código não se gera nem se fotografa.
- Se uma volta inteira não subir a média, para e pergunta a quem pediu.

## A lição
Fecha cada volta. Compara com a anterior, foto a foto e receita a receita:
1. O que subiu, e o que no código fez subir? Vira acerto no `ACERTOS.md` do projeto.
2. O que não subiu ou caiu? A lição estava errada, faltou medida ou não foi lida? Corrige o caderno.
3. O que já se sabia e se errou de novo? Sobe para o topo do caderno, em negrito.

As notas de cada volta vão no `placar.json` do projeto: `{ "peça": { "voltas": [ { "volta": 1, "etapa": "molde", "notas": { "silhueta": 7 } } ] } }`. O escultor está melhorando quando a nota da primeira volta de cada peça nova sobe.
