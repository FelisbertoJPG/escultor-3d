# Rosto detalhado, a partir de uma referência realista

Aprendido em dois bustos, um homem e uma mulher. Leia antes de qualquer rosto que vá aparecer de perto. O processo é de FelisbertoJPG: a grade com o contorno azul, a foto como marca para o cabelo, a tela de riscar e a pessoa como juiz.

**O que você precisa:** a mesma pessoa de frente e de perfil reto, em fundo liso, com a mesma altura. No perfil só pode aparecer um olho; se aparecer o outro, a foto está girada e o rosto sai bicudo. Use imagem sua, gerada ou de quem autorizou.

**Medidas:** cm no traçado, metro no `.glb`. Zero no meio dos olhos; x = esquerda da pessoa, y = cima, z = frente. As ferramentas esperam partes com nome começado por `rosto`, `olhos` e `resto` (crânio, pescoço e ombros).

## A ordem
Uma etapa de cada vez: a seguinte não conserta a anterior, só esconde.
1. **Grade e azul.** Grade de 1 cm com letras e números sobre a foto, frente e perfil, e o contorno traçado em azul: rosto, olhos, nariz, boca, sobrancelha; de lado, também o canto do olho, a asa do nariz e a orelha. A grade e o traçado saem de `node contorno-azul.mjs medidas.json <pasta>`; o perfil sai medido: `node rosto/perfil-da-foto.mjs`.
2. **Argila até o azul fechar,** sem cor e sem cabelo. A pessoa aprova aqui.
3. **Volume, que o azul não vê.** Bochecha e osso do olho podem estar chapados com o contorno perfeito. Olhe a 40 graus com luz de lado, junto da referência.
4. **Cor.** Só então a foto entra.
5. **Cabelo,** em fio 3D, por cima das marcas da foto.
6. **Peça a opinião da pessoa** com três quadros na mesma escala: referência, modelo, e um por cima do outro. E mais dois virados e um de perfil.

## Forma
- **A linha azul é obrigatória e não basta.** Um rosto liso com textura boa parece jogo antigo com textura nova: os olhos saltam e a expressão some.
- **Mexa pouco por vez:** até 2 mm na região, com raio de até 1,5 cm, e 1 mm fora dela. Confira com `node rosto/mudou.mjs antes.glb depois.glb bochecha`.
- **Nunca corrija a bochecha com a linha do meio do rosto.** Uma conta que alisava ondas tirou 3,3 mm da bochecha sem o contorno mudar.
- **Moveu o olho, meça a maçã e a bochecha de novo contra ele.**
- **A abertura do olho na argila é a pintada na foto, a até 1 mm.** Maior que isso, pálpebra e cílio caem pintados em cima do globo e o olhar fica parado.
- **Queixo e mandíbula são uma curva só.** Meça no arquivo final, não na receita: `node rosto/borda.mjs azul-frente.json final.glb`.
- **Depois de deformar:** `node rosto/invalidos.mjs final.glb`.

## Cor tirada da referência
- Projetada como luz própria da pele, a foto traz textura, cor, luz e sombra de uma vez. O preço: a luz fica presa nela, e no escuro o rosto não escurece. Em jogo, ligue esse brilho à luz da cena.
- Sombra forte da foto vira mancha quando o rosto gira. Tire da pele e deixe a luz fazê-la: degradê limpo vale mais que o brilho igual ao da foto.
- Mecha sobre a pele ou o olho sai da pintura e vira cabelo de verdade. Apague a área inteira de uma vez, com o outro lado do rosto espelhado; remendo pequeno deixa mancha.
- O olho leva material próprio, córnea lisa, brilho fraco e cílio em fio.
- Narina, orelha e umbigo: degradê da cor da pele até um marrom de carne, nunca preto.

## Cabelo
- Meça antes o crânio careca contra o alto do cabelo da foto. Crânio grande parece cabelo gordo.
- Trace no azul, de frente e de lado: silhueta, risca, cada mecha que cai no rosto, rabo, nuca e fios soltos.
- A mecha nasce espalhada na raiz e se junta numa ponta só, curva, com comprimentos diferentes. Pontas retas e iguais parecem um pente.
- Franja e cabelo puxado para trás nascem do mesmo ponto da risca.
- Fio solto: poucos, abertos, de tamanhos diferentes, deitados. Arcos fechados e iguais parecem mola.
- Compare escuro, média e claro do cabelo com a foto, por quadrado da grade. Preto que sai cinza e chapado pede brilho em faixa (anisotropia) e base mais escura, não só outra cor.
- Fio em fita: uma face só, com material de dois lados. Duas faces na mesma malha estouram em branco no verso.
- Mantenha o especular baixo e meça o brilho em volta da cabeça toda: 99% dos pontos do cabelo até uns 110 de 255. De frente o estouro não aparece.
- Consertou o lado, olhe a frente; depois gire a cabeça inteira.

## Quando a pessoa não consegue explicar o defeito
`node rosto/riscar.mjs foto.jpg riscos` abre uma tela no navegador, só neste computador. Ela risca de vermelho o que está errado e de azul como quer. Ofereça; não abra sem perguntar.

## Limites
- Só dois rostos passaram por aqui. Criança, velho e gordo ainda não.
- O resultado é modelo de olhar de perto. O cabelo em fio tem perto de 100 MB: para jogo, reduza ou troque por mechas chatas.
- O código dos dois bustos não vem no kit, só o método e as ferramentas de medir. As imagens de referência também não.
