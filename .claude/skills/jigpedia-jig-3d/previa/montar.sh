#!/usr/bin/env bash
# Empacota a prévia do jig 3D numa pasta (padrão: /tmp/jig3d-previa) com index.html + app.js.
# Uso: bash .claude/skills/jigpedia-jig-3d/previa/montar.sh [pasta-de-saida]
set -e
RAIZ=$(cd "$(dirname "$0")/../../../.." && pwd); SAIDA=${1:-/tmp/jig3d-previa}; mkdir -p "$SAIDA"
cd "$RAIZ"; [ -d node_modules ] || npm ci --no-audit --no-fund
node_modules/.bin/rolldown ./.claude/skills/jigpedia-jig-3d/previa/entrada-previa.js -o "$SAIDA/app.js" -f iife >/dev/null
cat > "$SAIDA/index.html" <<'H'
<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<style>body{margin:0;background:#f4f1ea}#palco{width:100vw;height:100vh;position:relative}canvas{width:100%;height:100%;display:block}</style>
<div id="palco"></div><script src="app.js"></script>
H
echo "prévia em $SAIDA/index.html"
