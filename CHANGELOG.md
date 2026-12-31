# Mudanças

## 0.6.0 (31/12/2026)
Corpo por partes, e a escolha é de quem usa. Vem de um corpo inteiro levado à argila aprovada em catorze versões. O processo é de FelisbertoJPG.
- **O agente pergunta antes de esculpir gente ou criatura:** por partes ou tudo de uma vez; o desenho na grade do corpo todo ou só da parte; por qual parte começar; e mostra o tempo estimado de cada uma.
- `kit/CORPO.md`: o método, os tempos medidos, e os erros de virilha, axila, emenda e proporção, com o certo de cada um.
- `kit/ANATOMIA-PARTES.md`: mão, pé e braço, com medidas e a ordem de esculpir.
- `kit/contorno-azul.mjs`: o escondido em tracejado, a profundidade em laranja com os centímetros, e grade para corpo inteiro.
- `kit/corpo/borda.mjs`: acusa o azul que não está encostado na foto. `kit/corpo/confere.mjs`: mede a argila contra o azul e o laranja, e prova que o resto do corpo não mudou.
- `kit/tecnicas/corpo-liso.js`: silhueta por tabela, dobra e osso sem borda, emenda de partes e polimento.

## 0.5.0 (29/12/2026)
O rosto passa a sair do desenho azul, por programa. Vem de nove argilas em três rostos, em testes de FelisbertoJPG: o rosto feito do zero ganhou do molde nos três.
- `kit/rosto/novo.mjs` e `kit/rosto/oficina/`: a receita do zero. Ela tira as medidas do azul e gera a primeira argila em uns 10 segundos.
- `anatomia.mjs`: mede fundura e três quartos, que a grade de frente não vê, e descobre foto de lado virada. `desgira` corrige a fundura quando não há outra foto.
- `azul.mjs`: recusa desenho incompleto. Entram dorso do nariz, maçã, sulco, queixo, sobrancelha e expressão.
- `na-grade.mjs`: a folha da entrega, com grade, azul e tempo gasto, sem abrir navegador. `furo.mjs`: fresta na malha.
- `kit/rosto/ARGILA.md` e `kit/rosto/ANATOMIA.md`: a ordem, as doses e a anatomia do rosto com números.
- `kit/exemplos/rosto/`: o desenho de um rosto inventado, para testar.

## 0.4.0 (29/12/2026)
Rosto com menos retrabalho. Saiu da medição de um busto inteiro: 22 minutos de cor em forma ainda não aprovada, e dez de treze defeitos que um programa acharia antes da pessoa.
- `kit/rosto/confere.mjs`: uma conferência só antes de cada foto. O `fotografar.mjs` recusa a forma que não passou, quando há `confere.json`.
- `kit/rosto/forma-aprovada.mjs`: guarda o sim da pessoa na forma. Mudou a forma, o sim vence.
- `kit/rosto/FICHA.md`: o pedido em uma página, para um escultor novo a cada serviço.
- `kit/ROSTO.md`: regras juntas, com as travas no lugar do texto repetido.

## 0.3.1 (29/12/2026)
- `kit/ROSTO.md`: cor e brilho do cabelo preto, com medida, e o estouro branco no verso do fio.
- README: imagens do busto com o cabelo refeito.

## 0.3.0 (29/12/2026)
Rosto detalhado e modo rápido.

### Rosto
- `kit/ROSTO.md`: a ordem para sair de uma referência realista e chegar ao busto pintado e com cabelo, com os erros de dois bustos. Processo de FelisbertoJPG.
- `kit/contorno-azul.mjs`: a grade com o contorno azul por cima da imagem, ideia de FelisbertoJPG.
- `kit/rosto/`: `mudou.mjs`, `borda.mjs`, `perfil-da-foto.mjs`, `invalidos.mjs` e a tela de riscar, `riscar.mjs`.
- README: como foi fazer o primeiro rosto feminino detalhado.

### Modo rápido
- `kit/ECONOMIA.md`: um escultor só, sem juízes, com rascunho grosso, vários consertos por volta e a pessoa como juiz. O escultor único, os consertos juntos e o `kit/medir-tokens.py` vêm do fork de SRNOFACEXXXX; a meta de 5 minutos e a pessoa como juiz são de FelisbertoJPG.
- Etiquetas no código (`@guia` e `@parte`), ideia de FelisbertoJPG, em todos os modos: a volta seguinte acha cada parte do corpo sem reler a receita.
- Kits do projeto, ideia de FelisbertoJPG: a parte aprovada fica guardada para a próxima peça.

### Consertado
- `tecnicas/massa.js`: peça fina (pálpebra, borda de pele, dente) saía com lascas, porque a ferramenta lia o outro lado dela. `enxuga` e `conserta` ganham `ep`, e `pintaQuadro` ganha `raso`. Quem não usa continua igual.

### Lições novas
- `APRENDIDO.md`: erros comuns de corpo, com a causa e o jeito certo, e a ordem para fazer um rosto.

## 0.2.0 (27/12/2026)
O júri mudou, e o kit ganhou treino, esqueleto e roupa.

### O júri
- O juiz não esculpe e não caça nota. Cada achado leva um selo (`PROVADO`, `DÚVIDA`, `GOSTO`), e só o provado vai para o escultor, sem receita e sem nota.
- Julga-se do grande para o pequeno, e para-se no primeiro degrau que falha.
- O escultor pode recusar um pedido que contraria o desenho.
- Placar dos juízes no projeto (`escultor/JUIZES.md`) e o que já foi aprovado (`APROVADO.md`), que ninguém reabre.
- A peça passa quando não há defeito provado em aberto e a pessoa gostou. Antes, passava com 9 em tudo.

### Treino
- `kit/treino/`: quatro exercícios com gabarito e correção automática. Anatomia, defeito plantado, de onde veio o furo e linha do desenho por cima do modelo.

### Textos novos
- `ANATOMIA.md`, `ESQUELETO.md`, `VESTIR.md` e `CUSTOS.md`.

### Agente novo
- `esqueletista`: confere juntas, mede a pele nas poses e recalcula os pesos.

### Ferramentas novas
- `contorno.mjs`, `previa.mjs`, `giro.mjs`, `regua-sulcos.mjs`, `furos.mjs`, `reduz.mjs`, `prova-de-pose.mjs`, `pesos-nas-poses.mjs` e `prova-do-kit.mjs`.
- Exemplo novo: `exemplos/colete.js`, uma peça vestida no cogumelo.

### Mudou
- O navegador sem janela não baixa mais componentes e não deixa sobra na pasta temporária.
- O `.glb` de criatura guarda o nome e o lugar de cada parte (`extras.pecas`).
- `fotografar.mjs`: `--folha nao`, e a vista `lado-direito`. O nome antigo dela, `lado-esquerdo`, ainda vale, mas estava trocado: mostra a direita do personagem.
- Imagens novas no README: uma criatura completa, o desenho ao lado do modelo.

### Ainda não provado
- `prova-de-pose.mjs` e `pesos-nas-poses.mjs` leem `.glb` de uma malha só e poses escritas à mão. Não leem animação.
- O exercício 2 do treino foi feito uma vez por um agente sem acesso ao gabarito: ele achou os três defeitos plantados e não inventou nenhum. Falta medir quanto ele melhora um juiz.
- O processo novo inteiro, com os sete agentes, instalado como plugin.

## 0.1.0 (26/12/2026)
Primeira versão pública.
- Seis agentes: escultor, texturizador, cartógrafo e três juízes (forma, fidelidade, olho do dono).
- Duas habilidades: `esculpir` e `julgar`.
- O kit: exportador de itens e de criaturas com esqueleto, fotos em escala, grade de forma, régua de cor, 17 técnicas prontas e três exemplos.
- Textura WebP ou PNG (`--textura png`).

### Ainda não provado
- Uso em Unity, Godot e Unreal: o arquivo segue o padrão glTF, mas não foi aberto neles.
- Mac e Linux: os caminhos estão previstos, mas só o Windows foi testado.
- O processo inteiro, com os seis agentes, instalado como plugin.
- Outras IAs, pelo `AGENTS.md`.

### Próximos passos
- Um teste padrão, para comparar o resultado de IAs diferentes com o mesmo desenho.
- Técnica própria para a tinta de rosto a partir do mapa.
