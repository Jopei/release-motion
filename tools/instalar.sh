#!/usr/bin/env bash
# Instala tudo dentro da pasta do projeto (Linux x64 / WSL). Uso: tools/instalar.sh
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."; source tools/env.sh
NODE=v24.22.3; YTDLP=2026.11.23
for c in curl tar xz sha256sum git python3; do command -v $c >/dev/null || { echo "Falta o programa: $c"; exit 1; }; done
FALTA=(); for l in libnss3 libnspr4 libasound; do /sbin/ldconfig -p | grep -q "$l\." || FALTA+=("$l"); done
[ ${#FALTA[@]} -eq 0 ] || { echo "Faltam bibliotecas do Chrome: ${FALTA[*]}"; echo "Rode: sudo apt update && sudo apt install -y libnss3 libnspr4 libasound2t64"; exit 1; }
mkdir -p tools/dl
if [ ! -x tools/node/bin/node ]; then echo "== Node $NODE"; N=node-$NODE-linux-x64.tar.xz
  curl -fsSL -o tools/dl/$N https://nodejs.org/dist/$NODE/$N
  (cd tools/dl && curl -fsSL https://nodejs.org/dist/$NODE/SHASUMS256.txt | grep " $N\$" | sha256sum -c -)
  mkdir -p tools/node && tar -xJf tools/dl/$N -C tools/node --strip-components=1; fi
if [ ! -x tools/yt-dlp ]; then echo "== yt-dlp $YTDLP"; U=https://github.com/yt-dlp/yt-dlp/releases/download/$YTDLP
  curl -fsSL -o tools/dl/yt-dlp_linux $U/yt-dlp_linux
  (cd tools/dl && curl -fsSL $U/SHA2-256SUMS | grep ' yt-dlp_linux$' | sha256sum -c -)
  install -m 755 tools/dl/yt-dlp_linux tools/yt-dlp; fi
if [ ! -x tools/ffmpeg/bin/ffmpeg ]; then echo "== FFmpeg"; U=https://github.com/yt-dlp/FFmpeg-Builds/releases/download/latest; N=ffmpeg-master-latest-linux64-gpl.tar.xz
  curl -fsSL -o tools/dl/$N $U/$N
  (cd tools/dl && curl -fsSL $U/checksums.sha256 | grep " $N\$" | sha256sum -c -)
  mkdir -p tools/ffmpeg && tar -xJf tools/dl/$N -C tools/ffmpeg --strip-components=1; fi
echo "== HyperFrames e Three.js"; npm ci --no-fund --no-audit
echo "== Chrome headless"; hyperframes browser ensure
echo "== Parakeet (transcrição, ~640 MB)"; hyperframes models install parakeet
echo "== Skills do HyperFrames"; npx -y skills add heygen-com/hyperframes --agent claude-code --copy -y --skill hyperframes hyperframes-cli hyperframes-registry media-use >/dev/null
echo "== Efeitos sonoros dos exemplos"; SF=.claude/skills/media-use/audio/assets/sfx
for p in projetos/*/; do for n in $(grep -oh 'assets/sfx/[a-z0-9-]*\.mp3' "$p/index.html" | sort -u); do cp "$SF/$(basename "$n")" "$p$n"; done; done
echo "PRONTO. Os downloads ficaram em tools/dl e podem ser apagados."
