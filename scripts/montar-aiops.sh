#!/usr/bin/env bash
# Monta public/telas/aiops-painel.* a partir do vídeo demonstrativo da Central de Atendimento.
# Uso: scripts/montar-aiops.sh atendimento-agentes-painel-sem-grok.mp4
# (cópia do vídeo demonstrativo com os textos "Grok" trocados; tempos iguais aos do original)
# Fica o trecho entre as duas vistas gerais do painel (sem o cartão final); os 0,6 s do fim
# se fundem com os que antecedem o começo, então o vídeo repete sem salto.
# (Fusão com overlay: o xfade do ffmpeg 4.4 dobra a duração neste arquivo.)
set -euo pipefail
V="$1"; D="$(dirname "$0")/../public/telas"
ffmpeg -nostdin -v error -y -i "$V" -filter_complex "
  [0:v]split[a][b];
  [a]trim=3.35:20.9,setpts=PTS-STARTPTS,fps=30[m];
  [b]trim=2.75:3.35,setpts=PTS-STARTPTS,format=yuva420p,fade=t=in:st=0:d=0.6:alpha=1,setpts=PTS+16.95/TB[c];
  [m][c]overlay=eof_action=pass,scale=1600:900:flags=lanczos,format=yuv420p" \
  -an -c:v libx264 -preset medium -crf 28 -movflags +faststart -map_metadata -1 "$D/aiops-painel.mp4"
ffmpeg -nostdin -v error -y -i "$D/aiops-painel.mp4" -frames:v 1 -c:v libwebp -quality 82 "$D/aiops-painel.webp"
ffmpeg -nostdin -v error -y -i "$D/aiops-painel.mp4" -frames:v 1 -vf scale=800:-1 -c:v libwebp -quality 80 "$D/aiops-painel-800.webp"
