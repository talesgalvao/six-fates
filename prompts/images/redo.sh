#!/bin/zsh
# Desenha (ou redesenha, por cima) uma imagem com o prompt dela em image-list.json, pelo Codex CLI.
# Uso:  prompts/images/redo.sh src/assets/images/diagrams/alvos.png
#       prompts/images/redo.sh --index 12        (a posição na lista; é o que o generate.sh usa)
# Antes de redesenhar, ajuste o prompt em image-list.json. O Codex roda na raiz do repositório,
# e os caminhos dos prompts partem dela.
set -e
HERE="${0:A:h}"
ROOT="${HERE:h:h}"
cd "$ROOT"
if [[ "$1" == "--index" ]]; then SEL="$2"; else SEL="$1"; fi
read -r A < <(node -e '
const list = require("./prompts/images/image-list.json");
const s = process.argv[1];
const e = /^\d+$/.test(s) ? list[+s] : list.find((x) => x.file === s);
if (!e || !e.prompt) { console.error("sem prompt para " + s); process.exit(1); }
console.log(e.file);
' "$SEL")
P=$(node -e '
const list = require("./prompts/images/image-list.json");
const s = process.argv[1];
const e = /^\d+$/.test(s) ? list[+s] : list.find((x) => x.file === s);
process.stdout.write(e.prompt);
' "$SEL")
mkdir -p "$HERE/logs" "${A:h}"
T=$(stat -f %m "$A" 2>/dev/null || echo 0)
codex exec -s workspace-write -C "$ROOT" --skip-git-repo-check "$P" < /dev/null > "$HERE/logs/${${A#src/assets/images/}//\//-}.txt" 2>&1 || true
N=$(stat -f %m "$A" 2>/dev/null || echo 0)
[[ "$N" != "$T" ]] && echo "ok  $A" || echo "FALHOU $A (veja prompts/images/logs/)"
