# O kit

As ferramentas que os agentes usam. Também dá para usar à mão, de qualquer pasta. Nada sai do computador.

| Arquivo | O que faz | Pede |
|---|---|---|
| `programas.mjs` | diz se este computador tem tudo o que o kit pede | Node 18 |
| `comecar.mjs` | cria a pasta `escultor/` num projeto, sem apagar nada | Node 18 |
| `exportar.mjs` | roda um arquivo de itens, grava cada `.glb` e fotografa | Node 18, navegador |
| `exportar-criatura.mjs` | roda uma receita com esqueleto e grava o `.glb` | Node 22.15, ffmpeg |
| `fotografar.mjs` | fotografa qualquer `.glb` nos mesmos ângulos e na mesma escala | Node 18, navegador |
| `grade.mjs` | mede a forma: desenho e modelo na mesma grade, com a lista do que está grande ou pequeno demais | Node 18, ffmpeg |
| `grade-textura.mjs` | mede a tinta: o que está claro, vermelho ou liso demais, casa a casa | Node 18, ffmpeg |
| `prova-da-regua.mjs` | prova que a régua de tinta diz a verdade com o seu desenho | Node 18, ffmpeg |
| `progresso.mjs` | guarda em que etapa está cada peça, para uma página mostrar | Node 18 |
| `escultor.js` | a oficina: formas, escultura por volumes, tintas e o fechamento do `.glb` | |
| `tecnicas/` | código pronto do que deu certo, um arquivo por assunto, com o uso no alto | |
| `tecnicas/conferir.mjs` | testa todas as técnicas, sem navegador (uns 40 s) | Node 22.15 |
| `exemplos/` | uma chave, um frasco, um cogumelo com esqueleto e um caso medido | |
| `vendor/` | o three.js r170, de outros autores, com a licença MIT dele | |

O uso de cada ferramenta está nas primeiras linhas do arquivo. Rodar sem nada também mostra.

Dentro de uma receita, em qualquer pasta, importe assim:

```js
import { tubo, torno, metal } from 'escultor';
import { pele, haste } from 'kit/tecnicas/massa.js';
```

Item sem esqueleto: comece por `exemplos/primeiro-item.js`. Criatura: comece por `exemplos/cogumelo.js`.

Antes de cada peça: `APRENDIDO.md` (o que não errar), `ACERTOS.md` (o que repetir) e `JURI.md` (como se julga). Depois os do projeto, em `escultor/`. Quando os dois discordam, vale o do projeto.
