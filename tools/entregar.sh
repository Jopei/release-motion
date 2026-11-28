#!/usr/bin/env bash
# Uso: tools/entregar.sh <video.mp4> [nome]  -> copia para D:\Downloads sem sobrescrever (nome, nome_v2, nome_v3...)
set -euo pipefail
DEST="${DEST:-/mnt/d/Downloads}"; SRC="$1"; B="$(basename "$SRC")"; EXT="${B##*.}"; N="${2:-${B%.*}}"
[ -f "$SRC" ] || { echo "Arquivo não encontrado: $SRC"; exit 1; }
[ -d "$DEST" ] || { echo "Pasta de saída indisponível: $DEST"; exit 1; }
OUT="$DEST/$N.$EXT"; v=2
while [ -e "$OUT" ]; do OUT="$DEST/${N}_v$v.$EXT"; v=$((v+1)); done
cp --update=none "$SRC" "$OUT"; cmp "$SRC" "$OUT" && echo "ENTREGUE: $OUT"
