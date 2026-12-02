#!/bin/zsh
# Desenha com o Codex CLI as imagens de image-list.json que ainda não existem, 4 por vez.
# Uso (de qualquer pasta):  prompts/images/generate.sh [filtro]
#   ex.: prompts/images/generate.sh enemies     só as de src/assets/images/enemies/
# Cada imagem é uma sessão do Codex; o registro fica em prompts/images/logs/.
set -e
HERE="${0:A:h}"
ROOT="${HERE:h:h}"
cd "$ROOT"
node -e '
const list = require("./prompts/images/image-list.json");
const f = process.argv[1] || "";
const fs = require("fs");
list.forEach((e, i) => { if (e.prompt && e.file.includes(f) && !fs.existsSync(e.file)) console.log(i); });
' "$1" | xargs -P 4 -n 1 "$HERE/redo.sh" --index
echo "fim: $(find src/assets/images -name '*.png' | wc -l | tr -d ' ') imagens"
