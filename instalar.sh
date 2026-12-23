#!/usr/bin/env bash
# Instala a skill para o seu usuário. Uso: bash instalar.sh
set -e
origem="$(cd "$(dirname "$0")" && pwd)/skills/video-manifesto"
base="${CLAUDE_CONFIG_DIR:-$HOME/.claude}"; destino="$base/skills/video-manifesto"
if [ -e "$destino" ]; then copia="$base/video-manifesto-anterior-$(date +%Y%m%d-%H%M%S)"; mv "$destino" "$copia"; echo "Versão anterior guardada em $copia"; fi
mkdir -p "$base/skills"; cp -R "$origem" "$destino"; echo "Skill instalada em $destino"
if command -v node >/dev/null; then node "$destino/motor/manifesto.mjs" verificar || true; else echo "Falta o Node 22 ou mais novo: https://nodejs.org"; fi
echo 'Abra o Claude Code e peça: "crie um vídeo manifesto para a minha marca".'
