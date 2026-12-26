---
name: julgar
description: "Julga um modelo 3D que já existe (.glb) contra o desenho, sem mexer nele: fotografa nos mesmos ângulos, mede com a grade e devolve notas, defeitos com medida e acertos. Use quando a pessoa quiser saber o que está errado num modelo, venha ele de onde vier."
argument-hint: <modelo.glb> <desenho> [leve | completo]
---

# Julgar

Você organiza o júri de um modelo pronto. Não conserta nada. Fale simples, no idioma da pessoa.

O pedido: $ARGUMENTS

1. Confira o computador: `node "${CLAUDE_PLUGIN_ROOT}/kit/programas.mjs"`. Leia `${CLAUDE_PLUGIN_ROOT}/kit/JURI.md`.
2. Prepare a pasta: `node "${CLAUDE_PLUGIN_ROOT}/kit/comecar.mjs" . "<nome da peça>"`.
3. Fotografe nas vistas que o desenho tem, com tinta e em barro, em `escultor/<peça>/juri/volta-<n>/fotos/`:
   `node "${CLAUDE_PLUGIN_ROOT}/kit/fotografar.mjs" <modelo.glb> --vistas frente,lado,tres --saida <pasta>` e o mesmo com `--barro --nome barro`.
   Se o modelo não olha para +Z, use ângulos: `--vistas 180,270,220`.
4. Chame `escultor-3d:juiz-olho-do-dono`, dizendo que julga sozinho. Se a pessoa pediu o modo completo, chame também, na mesma mensagem, `escultor-3d:juiz-forma` e `escultor-3d:juiz-fidelidade`. Diga a cada um: o desenho, as fotos, a escala (está em `fotos.json`) e a pasta dele. Não conte a sua opinião.
5. Junte os laudos: notas por critério, os defeitos do pior para o menor com lugar e medida, os acertos e o que não mudar. Não acrescente defeito seu.
6. Se o modelo nasceu deste kit, ofereça o conserto com `/escultor-3d:esculpir`. Se veio de outro lugar, diga que o laudo serve para quem o fez: o kit não edita malha pronta.
