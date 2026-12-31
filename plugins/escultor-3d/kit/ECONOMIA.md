# Modo rápido: um escultor, poucas voltas

Para quem quer o modelo em minutos e julga ele mesmo. Serve para item, protótipo, criatura de cenário e variação de um corpo pronto. **Personagem principal e rosto de perto:** avise a pessoa de que há mais risco e pergunte se ela prefere o modo completo.

**De quem é cada ideia**
- **[FelisbertoJPG](https://github.com/FelisbertoJPG)**, autor do Escultor 3D: as etiquetas no código, os kits que crescem com as peças aprovadas, a meta de 5 minutos, ensinar a causa do erro em vez de só consertar, o corpo base liso com a roupa como peça solta, e a pessoa no lugar dos juízes.
- **[SRNOFACEXXXX](https://github.com/SRNOFACEXXXX/escultor-3d)**, num fork deste projeto (licença MIT): um escultor só, poucas imagens com tudo junto, vários consertos por volta e o medidor de tokens.

## Regras
1. **Um escultor só, do começo ao fim,** sem subagentes. Cada agente novo relê tudo.
   Corpo de gente ou criatura: as perguntas da seção 1 do `CORPO.md` valem aqui também. Por partes, é uma parte por serviço.
2. **Procure antes de escrever:** corpo, mão, pé, cabeça ou pano parecidos, em `tecnicas/` e nos kits do projeto (`escultor/kits/`). Copie e escreva só o que muda.
3. **Rascunho grosso primeiro** (passo dobrado, textura pequena), só para a forma. A geração fina sai uma vez, no fim.
4. **Uma folha por volta, com tudo junto:** desenho e modelo na mesma escala, e os recortes de perto. Poucas imagens não é nenhuma: toda foto tirada se abre.
5. **Vários consertos por volta, num script só.** Se um estragar outro, desfaça e separe os dois.
6. **Com desenho, a grade roda antes da cor,** e a forma se aprova antes da tinta. Pular isso é a economia que sai cara.
7. **A pessoa julga.** Diga os defeitos que você mesmo viu, do maior para o menor. Defeito novo que a volta criou vem primeiro.
8. **Saída longa vai para arquivo;** na tela, só o tamanho, os triângulos e os erros.
9. **Relógio:** marque o começo e o fim. Passou de 5 minutos numa região, pare, mostre e diga em que o tempo foi.

## Onde o tempo vai embora
Medido num rosto refeito em 10 minutos.
- **Meça a receita antes da geração fina.** A conta das larguras leva 1 segundo; descobrir depois custou uma geração inteira, 74 s.
- **Gere só a parte que mudou,** também na fina. O corpo inteiro só na entrega.
- **Lasca em peça fina: confira a ferramenta antes da forma.** Pálpebra e pele solta pedem `ep` pequeno (veja o `APRENDIDO.md`), e não peça própria. Olho e dente, sim, são peças próprias.
- **Cor se testa sem refazer a forma:** guarde a malha pronta e só repinte. Poupou mais de 2 minutos em quatro provas de cor.
- **Troca automática de texto que não achou o alvo tem de parar tudo,** e não seguir com a versão velha.
- **Abra o desenho antes de escrever a receita,** senão ele só confere o que já foi feito.
- **Não mande recado no meio de um comando:** quem recebe relê e reescreve. Junte tudo no pedido.
- **O juiz mede a forma também do que manda não mexer.**

## Etiquetas no código
Ideia de FelisbertoJPG. Todo modelo nasce etiquetado, em qualquer modo. É por elas que a volta seguinte acha a linha certa sem reler o arquivo.

```js
// @guia unidade: metros (a cabeça, em cm) | eixos: x esquerda, y alto, z frente; no braço, s ao longo, v dorso, w polegar
// @guia ordem: tronco, depois braços, depois feridas: o que entra por último tapa o que se cavou antes
// @guia quem usa: perna() também serve de molde para a calça; ferida() também serve à tinta | triângulos: em PARTES
// @parte coxa.frente | y 0.56..0.92 | quadríceps em faixas | mexa: COXA_F
```

- O nome vai do maior para o menor: `cabeca`, `tronco`, `costas`, `braco`, `mao`, `quadril`, `coxa`, `joelho`, `canela`, `pe`, `tinta`. Use os mesmos em todo corpo.
- `grep -n "@parte" *.js` lista o corpo inteiro.
- Em "mexa", cite o **nome** da tabela ou da função. Número muda, e a etiqueta envelhece.
- Etiquetar código pronto não pode mudar o modelo: compare o arquivo gerado antes e depois.

## Kits do projeto
Parte aprovada pela pessoa vira kit em `escultor/kits/<nome>/`: a forma e a tinta num arquivo que não depende da pasta de origem, com as medidas que se podem mudar escritas no alto, e uma foto pequena. Só entra o que foi aprovado: defeito guardado em kit se espalha. Dois corpos do mesmo kit têm de diferir na silhueta, e não só na cor.

## O que medimos
Um computador só, sempre com o mesmo tipo de peça. Não é promessa, e não prova economia: ninguém fez a mesma peça pelos dois modos.

| Trabalho | Minutos | Tokens escritos |
|---|---:|---:|
| criatura magra, do zero, forma e cor, três correções | 13 | 68 mil |
| seis variações de um corpo pronto, duas correções | 11 | 45 mil |
| refazer uma região do corpo já etiquetado, uma correção | 3 | 10 mil |
| refino de vários pontos por um escultor que nunca viu o código, só com as etiquetas | 6 | 31 mil |

Meça o seu: `python medir-tokens.py SESSAO.jsonl [INICIO] [FIM]`.
