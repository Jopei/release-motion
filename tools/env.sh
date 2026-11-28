# uso: source tools/env.sh  -> mantém binários, caches e modelos dentro da pasta do projeto
M="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
export PATH="$M/node_modules/.bin:$M/tools/node/bin:$M/tools/ffmpeg/bin:$M/tools:/usr/local/bin:/usr/bin:/bin"
export HOME="$M/tools/home"
export XDG_CACHE_HOME="$HOME/.cache" XDG_CONFIG_HOME="$HOME/.config" XDG_DATA_HOME="$HOME/.local/share"
export npm_config_cache="$HOME/.npm" PUPPETEER_CACHE_DIR="$HOME/.cache/puppeteer"
export HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1 DISABLE_TELEMETRY=1 HYPERFRAMES_NO_AUTO_INSTALL=1 HYPERFRAMES_NO_UPDATE_CHECK=1
export HYPERFRAMES_CACHE_DIR="$HOME/.cache/hyperframes" HYPERFRAMES_CONFIG_DIR="$HOME/.hyperframes"
export HYPERFRAMES_EXTRACT_CACHE_DIR="$HOME/.cache/hyperframes/extract"
export TMPDIR="$HOME/tmp"
mkdir -p "$HYPERFRAMES_EXTRACT_CACHE_DIR" "$TMPDIR"
