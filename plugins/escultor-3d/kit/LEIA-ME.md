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
| `contorno-azul.mjs` | grade com o contorno em azul por cima da imagem, o escondido tracejado, a profundidade em laranja, e as linhas em mm | Node 18, ffmpeg, navegador |
| `rosto/novo.mjs` | monta a oficina de um rosto: a receita do zero e as conferências (`rosto/ARGILA.md`); `--exemplo` traz um rosto inventado | Node 18, ffmpeg |
| `rosto/oficina/` | o que o `novo.mjs` copia: `azul.mjs`, `fita.mjs`, `gera.mjs`, `anatomia.mjs`, `furo.mjs`, `na-grade.mjs` e a receita | Node 18, ffmpeg |
| `corpo/borda.mjs` | corpo: o azul está encostado na borda da foto? | Node 18, ffmpeg |
| `corpo/confere.mjs` | corpo: a argila contra o azul e o laranja, e a prova de que o resto não mudou | Node 18 |
| `rosto/confere.mjs`, `rosto/forma-aprovada.mjs` | rosto: a conferência antes de cada foto e o sim antes da cor, com trava (`ROSTO.md`) | Node 18 |
| `contorno.mjs` | põe as linhas do desenho por cima do modelo e diz quanto o contorno sai, sem marcar ponto | Node 18, ffmpeg |
| `previa.mjs` | desenha a forma em barro sem gerar malha | Node 22.15, ffmpeg |
| `giro.mjs` | GIF de 360 graus e prancha de 8 vistas de um `.glb` | Node 18, navegador, ffmpeg |
| `regua-sulcos.mjs` | mede quanto a forma afunda em cada borda de dentro | Node 22.15 |
| `furos.mjs` | acha os furos e diz se vieram da caixa ou da redução | Node 18; com `--corpo`, 22.15 |
| `reduz.mjs` | tira triângulos de um `.glb` pronto, guardando tinta e pesos | Node 18 |
| `prova-de-pose.mjs` | dobra o esqueleto e diz onde a pele estica ou amassa | Node 18 |
| `pesos-nas-poses.mjs` | recalcula os pesos onde a pele estica, e faz a roupa seguir a pele | Node 18 |
| `prova-do-kit.mjs` | roda todas as ferramentas nos exemplos e confere o resultado | Node 22.15, navegador, ffmpeg |
| `medir-tokens.py` | soma os tokens de uma sessão do Claude Code, sem mostrar a conversa | Python 3 |
| `rosto/mudou.mjs` | quanto cada região do rosto mudou entre dois `.glb`, em mm | Node 18 |
| `rosto/borda.mjs` | a mandíbula do arquivo final contra o contorno azul | Node 18 |
| `rosto/perfil-da-foto.mjs` | mede o perfil direto da foto reta de lado | Node 18, ffmpeg |
| `rosto/invalidos.mjs` | acha ponto sem valor em qualquer `.glb` | Node 18 |
| `rosto/riscar.mjs` | tela para riscar o defeito em cima da imagem | Node 18, navegador |
| `progresso.mjs` | guarda em que etapa está cada peça, para uma página mostrar | Node 18 |
| `escultor.js` | a oficina: formas, escultura por volumes, tintas e o fechamento do `.glb` | |
| `tecnicas/` | código pronto do que deu certo, um arquivo por assunto, com o uso no alto | |
| `tecnicas/conferir.mjs` | testa todas as técnicas, sem navegador (uns 40 s) | Node 22.15 |
| `exemplos/` | uma chave, um frasco, um cogumelo com esqueleto, um colete vestido nele e um caso medido | |
| `treino/` | quatro exercícios com gabarito, para quem vai julgar ou esculpir | Node 18 |
| `gancho.mjs`, `glb.mjs`, `pele.mjs`, `navegador.mjs` | peças de uso interno das ferramentas | |
| `vendor/` | o three.js r170, de outros autores, com a licença MIT dele | |

O uso de cada ferramenta está nas primeiras linhas do arquivo. Rodar sem nada também mostra.

Dentro de uma receita, em qualquer pasta, importe assim:

```js
import { tubo, torno, metal } from 'escultor';
import { pele, haste } from 'kit/tecnicas/massa.js';
```

Item sem esqueleto: comece por `exemplos/primeiro-item.js`. Criatura: comece por `exemplos/cogumelo.js`.

Por assunto: `CORPO.md` (corpo por partes ou de uma vez, com as perguntas e os tempos), `ANATOMIA.md` (gente), `ANATOMIA-PARTES.md` (mão, pé e braço, com medidas), `ROSTO.md` (rosto detalhado, com referência realista), `ESQUELETO.md` (juntas e pesos), `VESTIR.md` (roupa e armadura), `CUSTOS.md` (tempo, tokens e disco), `ECONOMIA.md` (o modo rápido, as etiquetas no código e os kits do projeto).

Antes de cada peça: `APRENDIDO.md` (o que não errar), `ACERTOS.md` (o que repetir) e `JURI.md` (como se julga). Depois os do projeto, em `escultor/`. Quando os dois discordam, vale o do projeto.
