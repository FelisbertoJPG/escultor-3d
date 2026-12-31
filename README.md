# Escultor 3D

Um conjunto de agentes para o Claude Code que transforma o seu desenho num modelo 3D pronto para o jogo, num arquivo `.glb`.

Você entrega o concept de um item, de um monstro ou de um personagem. Um agente esculpe em código, outro pinta, outro prende ao esqueleto, e três juízes medem o modelo contra o desenho. Só passa quando não sobra defeito provado e você gostou.

![Criatura de carne e metal em três vistas: o desenho e, ao lado, o modelo](imagens/criatura-desenho-e-modelo.jpg)

Em cada par, o desenho está à esquerda e o modelo à direita: frente, lado e costas.

![A mesma criatura de perto: boca, corpo, cauda e pernas](imagens/criatura-de-perto.jpg)

O mesmo modelo, de perto. A criatura foi feita por um colega com estes agentes e não vem no pacote; os exemplos que vêm são simples e servem para testar a instalação.

## Rosto detalhado: como foi

![À esquerda a referência, no meio o modelo, à direita um por cima do outro](imagens/rosto-referencia-e-modelo.jpg)

À esquerda, a referência, uma imagem gerada por IA. No meio, o modelo 3D. À direita, um por cima do outro. A cor da pele vem da referência, projetada no modelo; a forma, os olhos e cada fio de cabelo são geometria feita em código.

![O mesmo modelo virado para os dois lados e de perfil](imagens/rosto-de-lado.jpg)

De frente, a textura engana. É virando o rosto que se vê se a forma está certa, e foi ali que apareceu quase todo o trabalho.

**O que aprendemos fazendo:**
- **A grade manda.** Letras, números e o contorno em azul por cima da foto e do modelo. Quando pulamos essa parte, tivemos de refazer.
- **O perfil precisa ser perfil.** A primeira foto de lado estava girada 18 graus, e o rosto saiu bicudo. Uma foto reta resolveu.
- **Textura boa não salva forma chapada.** O contorno batia, mas o rosto tinha "cara de peixe": a bochecha estava 3 mm para trás, e a abertura do olho, 4,5 mm maior que a pintada.
- **O teste também erra.** Ele aprovou um queixo com 2,3 mm de falta, porque media a receita, e não o arquivo final. Quem viu foi a pessoa, olhando.
- **Cabelo é etapa própria.** A foto serve de marca e o fio 3D vai por cima. As primeiras pontas pareciam um pente, e os primeiros fios soltos, uma mola.
- **Cabelo preto se acerta no brilho.** Ele saiu cinza e chapado; depois, com brilho demais, estourou em branco. De frente não se via: só girando a cabeça.
- **Regra que importa vira trava.** Medimos o trabalho inteiro: 22 minutos foram de cor em forma ainda não aprovada, e dez de treze defeitos que a pessoa achou, um programa acharia antes. Agora, sem conferência não há foto, e a cor pede o sim da pessoa.
- **Foto de lado quase reta engana.** Virada 14 graus, ela afundou o olho 1 cm em três argilas, com a frente perfeita. Agora um programa confere o giro e mede o rosto a 40 graus.
- **Do zero ganhou do molde.** Em três rostos, a argila tirada do desenho azul venceu a que partia do molde de outra pessoa. A receita vem no pacote.
- **Muitas voltas curtas.** O rosto todo levou horas. Cada conserto do fim levou de 5 a 16 minutos, com a pessoa dizendo o que estava errado.

![Queixo na grade: referência, modelo e argila, com o mesmo contorno azul](imagens/rosto-na-grade.jpg)

A mesma grade nos três: referência, modelo com cor e argila.

O método começou neste busto masculino, de meia-idade, em argila e com a pele pintada:

![Busto masculino em argila e com a pele pintada](imagens/busto-masculino.jpg)

**O que ainda falta:** de lado, o alto do cabelo está um pouco mais escuro que na referência, e alguns fios ainda clareiam na ponta. Em fio, ele tem perto de 100 MB, pesado demais para jogo. A luz da foto fica presa na pele. O passo a passo e as ferramentas de medir estão em [ROSTO.md](plugins/escultor-3d/kit/ROSTO.md); os bustos e as referências não vêm no pacote.

## Corpo em partes: como foi

![Corpo inteiro desenhado na grade, de frente, de lado e de costas: borda em azul, profundidade em laranja com os centímetros](imagens/corpo-na-grade.png)

O desenho que guiou o corpo, de frente, de lado e de costas, numa grade de 2 cm. Ele foi traçado por cima da borda de uma imagem de referência, que não aparece aqui. Novo na versão 0.6.

**Como se lê**
- **Azul cheio:** a borda do corpo, como a imagem mostra.
- **Azul tracejado:** dedução. A roupa ou o braço tapava, e quem desenhou completou.
- **Azul claro:** braços e perna de trás.
- **Laranja:** profundidade, em centímetros. Menos afunda, mais estufa. Etiqueta cheia foi medida; etiqueta branca é estimativa.

**O que aprendemos fazendo:**
- **Uma parte de cada vez.** Gerado de uma vez, o corpo saía com pés e mãos tortos. Feitos sozinhos e encaixados depois, os dois deram certo: o pé em uns 7 minutos, a mão em três voltas.
- **O azul se traça em cima da imagem, nunca de cabeça.** Uma linha de lado com 1,6 cm de erro deixou a frente do quadril chapada, e a argila obedeceu direitinho ao erro.
- **A borda não mostra o volume.** Foi daí que nasceu o laranja: ele diz onde a forma afunda e quanto.
- **Emenda é uma faixa, não um corte.** Uns 5 cm em que uma parte vira a outra. E um programa prova que o resto do corpo não mudou.
- **Formato antes do detalhe.** A mão só acertou quando deixamos unha e linha da palma de lado e medimos uma mão de verdade.

O corpo ficou aprovado em argila, na décima quarta versão. Ele não vem no pacote; o método, as medidas e as ferramentas vêm.

## O que faz e o que não faz

Faz:
- item, arma, armadura e peça de cenário, com cor, relevo, brilho e metal;
- criatura e gente, com esqueleto e pesos;
- a medição do modelo contra o desenho, com números.

Não faz:
- animação. O esqueleto sai pronto para animar em outro programa, com os pesos provados em poses, não em movimento;
- cópia instantânea. Um item leva minutos. Criatura e rosto levam várias voltas e horas;
- edição de modelo feito em outro lugar. Ele julga, mas não conserta.

Tudo roda no seu computador. O desenho só vai para o Claude, como em qualquer conversa.

O que já foi provado e o que não:

| Parte | Situação |
|---|---|
| Itens, elmos e armas | bem provado |
| Roupa, mãos, rosto e cabelo curto | provado em personagens vestidos, com nota 8 |
| Criatura grande | provado, com várias voltas |
| Rosto em close, com referência realista | provado em dois bustos, com muitas voltas; pesado para jogo |
| Argila de rosto pela receita automática | três testes de argila; ainda sem um busto levado até a cor |
| Corpo por partes, em argila | provado num corpo adulto, em catorze versões; ainda sem esqueleto nem cor |
| As perguntas de método e as ferramentas de `kit/corpo/` | testadas em exemplos; ainda sem um corpo novo feito do zero com elas |
| Pesos calculados nas poses, roupa que segue a pele | provado num personagem e no exemplo do kit |
| Pelo de bicho | provisório |
| Mac e Linux | deve funcionar; só foi testado no Windows |

## O que você precisa

1. **Claude Code**, com um plano pago ou uma chave de API.
2. **Node.js 22.15 ou mais novo.** Baixe a versão LTS em https://nodejs.org. Com o Node 18 funcionam itens, fotos e medições; criatura com esqueleto não.
3. **Um navegador:** Chrome, Edge, Brave ou Chromium.
4. **ffmpeg.**
   - Windows: `winget install Gyan.FFmpeg`
   - Mac: `brew install ffmpeg`
   - Linux: `sudo apt install ffmpeg`

Depois de instalar, feche e abra o terminal.

## Instalar

1. Abra o terminal na pasta do seu jogo e escreva `claude`.
2. Dentro do Claude Code, escreva:
   ```
   /plugin marketplace add FelisbertoJPG/escultor-3d
   ```
3. Depois:
   ```
   /plugin install escultor-3d@escultor-3d
   ```
4. Por fim:
   ```
   /reload-plugins
   ```
5. Escreva `/esculpir`. Se `/escultor-3d:esculpir` aparecer na lista, está instalado.

Prefere pelo terminal, sem abrir o Claude Code? São os mesmos dois passos:
```
claude plugin marketplace add FelisbertoJPG/escultor-3d
claude plugin install escultor-3d@escultor-3d
```

## Primeiro teste, em 5 minutos

Ainda não usa desenho seu, e gasta pouco.

1. No Claude Code, escreva:
   ```
   /escultor-3d:esculpir teste
   ```
2. Ele vai pedir licença para rodar `node`. Aceite.
3. Olhe a pasta `teste`, que apareceu no seu projeto:
   - `frasco.glb` e `frasco.png`: um frasco pronto e as fotos dele;
   - `cogumelo.glb` e `folha.png`: uma criatura com esqueleto;
   - `grade/frente.png` e `grade/medidas.txt`: a medição. Plantamos um erro de 14% no chapéu do cogumelo, e a lista tem de acusar.

Se faltar um programa, ele diz qual e como instalar. Para conferir o kit inteiro, com o Node 22.15: `node plugins/escultor-3d/kit/prova-do-kit.mjs`, a partir de uma cópia do repositório.

Para ver um `.glb`, arraste para https://gltf-viewer.donmccurdy.com ou abra no Blender.

## Com o seu desenho

1. **Prepare a imagem.** O melhor é uma folha com frente, lado e três quartos do mesmo personagem, de corpo inteiro, em fundo liso e com luz suave. Quanto maior, melhor: pelo menos 1.500 pontos de altura por figura. Veja os detalhes no [GUIA](GUIA.md#1-o-desenho).
2. **Ponha a imagem na pasta do projeto,** por exemplo em `conceitos/goblin.png`.
3. **Peça:**
   ```
   /escultor-3d:esculpir conceitos/goblin.png leve, goblin de 1,2 m para Unity
   ```
4. **Responda às perguntas.** São no máximo quatro: motor, altura, limite de triângulos e esqueleto. Em gente e criatura ele pergunta também como fazer (veja abaixo).
5. **Veja o barro.** Antes de pintar, ele mostra a forma sem cor, ao lado do desenho. É a melhor hora para pedir mudança.
6. **Receba a entrega:** o `.glb` e as fotos ao lado do desenho, em `escultor/goblin/entrega/`.

Comece por um item simples. Você aprende o ritmo gastando pouco.

### Gente e criatura: ele pergunta antes

Ao pedir um corpo, você recebe estas perguntas, todas juntas, e ele espera a resposta:

| Pergunta | Escolha isto quando |
|---|---|
| **1. Por partes ou tudo de uma vez?** | **Por partes:** personagem visto de perto. Cada região sai sozinha, você confere, e só então ela encaixa. **De uma vez:** figurante, protótipo ou bicho pequeno. Você vê o corpo inteiro logo e conserta depois. |
| **2. A grade é do corpo todo ou só da parte?** | **Corpo todo:** você aprova as proporções antes de qualquer argila. **Só a parte:** para começar logo ou refazer um pedaço. |
| **3. Por qual parte começar?** | Não sabe? Tronco e quadril, que dão a proporção. Depois pernas, braços, pés e mãos. |
| **4. O tempo de cada parte serve?** | Ele mostra a estimativa, e você corta ou aumenta. |

Se já souber, diga tudo no pedido, e ele não pergunta de novo:
```
/escultor-3d:esculpir conceitos/guerreira.png leve, por partes, grade do corpo todo, começar pelo tronco
```

**O que acontece depois, em cada parte:**
1. ele desenha a parte na grade, em azul e laranja, e espera o seu sim;
2. esculpe só aquela parte, em argila;
3. encaixa no corpo e prova que o resto não mudou;
4. mostra a parte com a grade por cima, o antes e o depois, e os minutos gastos;
5. só com o seu sim passa para a próxima.

**Tempos que medimos,** num corpo só e num computador só. O seu vai variar, e quase toda parte pede mais de uma volta:

| Parte | Tempo |
|---|---|
| pé e tornozelo | 7 min |
| mão e pulso | 8 min por volta, em três voltas |
| da cintura ao joelho | 16 min |
| tronco, ombro e braço | 11 min |

O método inteiro e os erros já resolvidos estão em [CORPO.md](plugins/escultor-3d/kit/CORPO.md). As medidas de mão, pé e braço, em [ANATOMIA-PARTES.md](plugins/escultor-3d/kit/ANATOMIA-PARTES.md).

### Rápido, leve ou completo

| | Rápido | Leve | Completo |
|---|---|---|---|
| Juízes por volta | nenhum: você julga | 1 | 3 |
| Voltas | uma ou duas por região | até 3 por etapa | até não sobrar defeito provado |
| Bom para | protótipo, criatura de cenário, variação | item, teste, bicho simples | personagem principal, chefe, rosto |
| Gasto | o menor | moderado | **muito maior: pode esgotar o limite do plano** |

### Julgar um modelo que já existe

```
/escultor-3d:julgar modelos/espada.glb conceitos/espada.png
```

Ele diz o que está igual ao desenho, os defeitos com medida e as notas. Serve para modelo de qualquer origem.

### Juiz que não inventa

Juiz que procura defeito até achar faz o escultor estragar o que estava certo. Por isso:
- cada achado leva um selo: `PROVADO` (está no desenho e foi medido), `DÚVIDA` ou `GOSTO`. Só o primeiro vai para o escultor;
- o juiz diz o que vê, não como consertar, e "está certo, não mexa" vale como laudo;
- o escultor não recebe nota, e pode recusar um pedido mostrando o desenho;
- cada acerto e cada alucinação ficam num placar, em `escultor/JUIZES.md`;
- antes de julgar, o juiz passa pelo [treino](plugins/escultor-3d/kit/treino/LEIA-ME.md): quatro exercícios com gabarito, com defeitos plantados e iscas.

### Vestir e dobrar

Com esqueleto, o agente `esqueletista` acha onde a pele estica e recalcula os pesos nas poses do seu jogo. A roupa segue a pele de baixo.

![Um cogumelo de colete com os braços erguidos: em cima a pele e o couro esticam, embaixo não](plugins/escultor-3d/kit/imagens/pesos-antes-e-depois.jpg)

Em cima, os pesos feitos por conta simples; embaixo, os calculados. São 2 segundos de cálculo. O passo a passo está em [ESQUELETO.md](plugins/escultor-3d/kit/ESQUELETO.md) e [VESTIR.md](plugins/escultor-3d/kit/VESTIR.md).

## Levar para o jogo

| Programa | Textura | Como |
|---|---|---|
| Three.js | WebP | `GLTFLoader` |
| Blender | WebP ou PNG | Arquivo, Importar, glTF 2.0 |
| Godot 4 | PNG, se a WebP não aparecer | copie para a pasta do projeto |
| Unity | **PNG** | pacote glTFast (`com.unity.cloud.gltfast`) |
| Unreal | **PNG** | arraste para o Content Browser |

O Unity não lê textura WebP dentro do `.glb`: o modelo chega branco ou não abre. Peça "textura PNG" ou diga o motor no pedido. Three.js e Blender 5.2 foram testados aqui; os outros três, não. Passo a passo no [GUIA](GUIA.md#3-levar-para-o-motor).

## Ensinar o seu gosto

Na primeira peça ele cria a pasta `escultor/` no seu projeto. Estes arquivos são seus:
- `escultor/APRENDIDO.md`: o que não repetir. "Não gosto de armadura brilhante."
- `escultor/ACERTOS.md`: o que deu certo e deve voltar.
- `escultor/JUIZES.md`: quando um juiz acertou, e quando viu o que não havia.
- `escultor/<peça>/APROVADO.md`: o que você já aprovou. Está fechado: ninguém mexe sem perguntar.

O que você aprovar ou recusar na conversa vai para lá. Você também pode escrever à mão. Os agentes leem antes de cada peça, e a sua regra vale mais que a do kit. Atualizar o plugin não mexe nessa pasta.

## Atualizar

Dentro do Claude Code:
1. `/plugin`, aba Marketplaces, escolha `escultor-3d` e "Update marketplace".
2. `/reload-plugins`.

No terminal: `claude plugin marketplace update escultor-3d` e depois `claude plugin update escultor-3d@escultor-3d`.

## Este projeto está em andamento

O escultor aprende com os juízes a cada peça. O que uma peça prova vira lição geral e entra na versão seguinte:
- em `kit/APRENDIDO.md`, o que não errar;
- em `kit/ACERTOS.md`, o que repetir;
- em `kit/tecnicas/`, o código pronto;
- em `kit/treino/`, o exercício que evita repetir o erro.

O que mudou em cada versão está no [CHANGELOG](CHANGELOG.md).

## Outras IAs

O [AGENTS.md](AGENTS.md) traz o mesmo processo para agentes que leem arquivos e rodam comandos, como Codex, Gemini CLI e Cursor. Ainda não foi testado neles, só no Claude Code.

## Perguntas comuns

**Ele pede licença a toda hora.** Quando perguntar, escolha a opção de não perguntar de novo naquele projeto.

**O navegador não abriu.** Diga onde ele está: `CHROME=caminho` antes de abrir o Claude Code. Para o ffmpeg, `FFMPEG=caminho`.

**Tenho só uma vista do desenho.** Funciona, mas o lado e as costas serão invenção. Ele avisa o que supôs.

**Quanto demora e quanto gasta?** Um serviço de escultor levou 13 minutos e 209 mil tokens, na mediana de 59; o de um juiz, 2 minutos e 120 mil. Uma peça pede várias voltas. A tabela inteira, com o disco, está em [CUSTOS.md](plugins/escultor-3d/kit/CUSTOS.md).

**Está gastando muito.** Use o modo leve, uma peça por vez, e pare no barro se a forma não agradar.

**Posso vender um jogo com os modelos?** Sim. A licença daqui é MIT e não pede nada sobre os modelos que você gera. Os direitos do desenho continuam com quem o fez.

Mais respostas no [GUIA](GUIA.md#5-quando-algo-dá-errado).

## Créditos

Projeto, processo e direção de [FelisbertoJPG](https://github.com/FelisbertoJPG), que também criou as etiquetas no código e os kits que crescem com as peças aprovadas. O modo com um escultor só e o medidor de tokens vieram do fork de [SRNOFACEXXXX](https://github.com/SRNOFACEXXXX/escultor-3d). Quem fez o quê está em [ECONOMIA.md](plugins/escultor-3d/kit/ECONOMIA.md).

## Licença

MIT, de FelisbertoJPG. Veja [LICENSE](LICENSE). O three.js, em `kit/vendor/`, é dos autores dele, também com licença MIT.
