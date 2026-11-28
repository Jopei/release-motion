#!/usr/bin/env bash
# Uso: tools/assistir.sh <link-ou-arquivo> [quadros_por_segundo=2] [largura=540]
# Link: baixa com yt-dlp. Arquivo local (ex.: exemplos/video.mp4): copia.
# Gera em videos/<nome>/: quadros, folhas de contato, áudio e transcrição por palavra.
# SAIDA=/outra/pasta muda o destino (usado em testes).
set -euo pipefail
BASE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SAIDA="${SAIDA:-$BASE/videos}"
SRC="$1"; FPS="${2:-2}"; W="${3:-540}"
[ -f "$SRC" ] && SRC="$(realpath "$SRC")"
source "$BASE/tools/env.sh"
COOKIES=(); [ -f "$BASE/tools/cookies.txt" ] && COOKIES=(--cookies "$BASE/tools/cookies.txt")

if [ -f "$SRC" ]; then
  N="$(basename "$SRC")"; NAME="$(printf '%s' "${N%.*}" | tr -cs 'A-Za-z0-9._-' '_' | sed 's/^_*//;s/_*$//')"
  OUT="$SAIDA/exemplo_${NAME:-video}"; mkdir -p "$OUT"
  VIDEO="$OUT/video.${N##*.}"; cp -f "$SRC" "$VIDEO"
  [ -f "${SRC%.*}.txt" ] && cp -f "${SRC%.*}.txt" "$OUT/prompt.txt"
elif [[ "$SRC" =~ ^https?://([^/]*\.)?prompt-motion\.com(/|$) ]]; then
  echo "prompt-motion.com bloqueia robôs da Anthropic no robots.txt."
  echo "Baixe o vídeo pelo navegador, salve em $BASE/exemplos/ e rode com o arquivo."
  exit 2
elif [[ "$SRC" =~ ^https?:// ]]; then
  ID="$(yt-dlp "${COOKIES[@]}" --print "%(extractor)s_%(id)s" -- "$SRC" | head -1)"
  OUT="$SAIDA/$ID"; mkdir -p "$OUT"
  yt-dlp "${COOKIES[@]}" --no-progress -f "bv*[height<=1080]+ba/b" --merge-output-format mp4 \
    --write-info-json -o "$OUT/video.%(ext)s" -- "$SRC"
  yt-dlp "${COOKIES[@]}" --skip-download --write-subs --write-auto-subs --sub-langs "pt,pt-BR,en,en-orig" \
    --convert-subs srt -o "$OUT/video.%(ext)s" -- "$SRC" >/dev/null 2>&1 || echo "(legendas indisponíveis)"
  VIDEO="$OUT/video.mp4"
else
  echo "Arquivo não encontrado: $SRC"; exit 1
fi

Q="$OUT/quadros_${FPS}fps"; mkdir -p "$Q"
ffmpeg -loglevel error -y -i "$VIDEO" -vf "fps=$FPS,scale=$W:-2" -q:v 3 "$Q/f_%05d.jpg"
i=0
for f in "$Q"/f_*.jpg; do
  t=$(LC_ALL=C awk -v n="$i" -v fps="$FPS" 'BEGIN{printf "%07.2f", n/fps}')
  mv -f "$f" "$Q/t${t}s.jpg"; i=$((i+1))
done
ffmpeg -loglevel error -y -i "$VIDEO" -vf "fps=$FPS,scale=300:-2,drawtext=text='%{pts\:hms}':fontsize=18:fontcolor=yellow:box=1:boxcolor=black:x=4:y=4,tile=6x3" "$Q/folha_%02d.jpg"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$VIDEO" > "$OUT/duracao.txt"

if [ -n "$(ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$VIDEO")" ]; then
  ffmpeg -loglevel error -y -i "$VIDEO" -vn -ac 1 -ar 16000 "$OUT/audio.wav"
  (cd "$OUT" && hyperframes transcribe audio.wav --engine parakeet 2>&1 | tail -1) || echo "(sem fala reconhecida)"
else
  echo "(vídeo sem áudio)"
fi
ffprobe -v error -select_streams v -show_entries stream=width,height,r_frame_rate -of compact "$VIDEO"
echo "PRONTO: $OUT ($i quadros, $(cat "$OUT/duracao.txt")s)"
