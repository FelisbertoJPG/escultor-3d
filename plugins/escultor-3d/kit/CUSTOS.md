# Quanto custa: tempo, tokens e disco

Medido em 164 serviços de agentes, em cinco dias, num trabalho com itens, armaduras, uma criatura e gente. Um computador só, com Windows. Serve para combinar prazo e reservar espaço, não como promessa.

- **Minutos:** do pedido à entrega, sem o tempo parado à espera de recado. Vários agentes trabalham ao mesmo tempo.
- **Tokens:** contexto novo mais o que foi escrito. O relido do cache fica de fora.
- **Disco:** o que ainda existe foi medido; o que já tinha sido apagado é estimativa. É um piso.
- **Mediana:** metade dos serviços ficou abaixo dela. Com poucos serviços, ela diz pouco.

## Por papel
| Papel | Serviços | Minutos (mediana) | Mil tokens (mediana) | MB (mediana) | MB (9 em cada 10 ficam abaixo) |
|---|---|---|---|---|---|
| escultor | 59 | 12,6 | 209 | 308 | 1.012 |
| juiz | 70 | 1,6 | 120 | 60 | 141 |
| animação | 1 | 13,7 | 425 | 49 | 49 |
| apoio (medir, recortar, comparar) | 26 | 5,9 | 253 | 70 | 291 |

Quem conduz não entra na tabela: sozinho usou 12,4 milhões de tokens e gravou uns 27 GB (estimativa). É quem mais gasta.

## Por tipo de trabalho
| Tipo | Serviços | Minutos (mediana) | Mil tokens (mediana) | MB (mediana) |
|---|---|---|---|---|
| corpo inteiro e tronco | 13 | 9,5 | 166 | 254 |
| armadura e roupa | 30 | 13,3 | 209 | 373 |
| mãos e pernas | 9 | 9,8 | 152 | 411 |
| rosto e cabelo | 5 | 16,2 | 333 | 216 |
| pintura e cor | 4 | 18,3 | 350 | 308 |
| movimento e esqueleto | 4 | 13,7 | 425 | 233 |
| criatura | 1 | 156,8 | 5.204 | 1.012 |
| julgamento | 78 | 2,1 | 131 | 60 |

Um serviço não é uma peça. Uma armadura levou várias voltas; um corpo de gente, mais de dez serviços.

## Para onde foi o disco
| O quê | GB |
|---|---|
| Perfis temporários do navegador, um por foto (estimativa) | 36,6 |
| Malhas guardadas de versões velhas, já apagadas (estimativa) | 17,1 |
| O que ficou: fotos, malhas, modelos e cópias (medido) | 25,9 |

## O que fazer com isso
1. **O maior gasto era sobra, não trabalho.** Cada foto abria um navegador sem janela, e o perfil dele ficava para trás com dezenas de MB. O `navegador.mjs` já desliga o que o navegador baixa sozinho, guarda tudo no perfil temporário e o apaga no fim. Se você abrir o navegador por conta própria, faça o mesmo.
2. **A guarda de malhas (`--guarda`) tem prazo.** Poupa minutos, mas cada versão nova deixa a antiga no disco. Mudou a forma, apague a guarda: ela se refaz.
3. **Copie só os arquivos que vai mudar,** nunca a pasta inteira.
4. **Foto de prova sai sempre com o mesmo nome.** Quadro solto se apaga depois de montar a folha.
5. **Não acorde uma conversa longa para um serviço novo.** Só reler o passado já custou 710 mil tokens. Chame outro agente, com uma página de resumo.
6. **Reserve espaço:** uns 40 GB para um personagem completo sem esses cuidados; bem menos com eles (estimativa).
