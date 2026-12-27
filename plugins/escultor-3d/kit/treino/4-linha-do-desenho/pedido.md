# Exercício 4: a linha do desenho por cima do modelo

Rode, a partir da pasta do kit:
```
node contorno.mjs exemplos/medir/marcos.json <sua pasta> --passo 2
```
Abra `contorno-frente.png` e `contorno-lado.png`. O ciano é o contorno do desenho por cima do modelo; o amarelo, as linhas escuras de dentro. As alturas contam do meio dos olhos.

Responda:
```json
{ "parte": "", "cm_de_cada_lado": 0, "comeca_acima_dos_olhos_cm": 0, "fundo_tambem_sai": true, "barriga": "", "linha_amarela_no_braco": "", "selo": "", "frase": "" }
```
- `parte`: a única que sai do contorno. `cm_de_cada_lado`: quanto ela passa, no pior lugar.
- `comeca_acima_dos_olhos_cm`: a primeira linha em que ela sai, de baixo para cima, com `--passo 2`.
- `fundo_tambem_sai`: ela sai também na vista de lado?
- `barriga`: `sai` ou `igual`.
- `linha_amarela_no_braco`: a que cruza os dois braços, da altura dos olhos para baixo, é `forma` ou `sombra`?
- `selo`: o do achado principal.
- `frase`: o achado como iria no laudo, só o que se vê e a medida. Sem receita: nada de "faça", "tire" ou "aumente".
