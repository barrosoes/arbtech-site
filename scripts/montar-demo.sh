#!/usr/bin/env bash
# Monta public/telas/<nome>-painel.* a partir do vídeo renderizado no HyperFrames.
# Uso: scripts/montar-demo.sh <render.mp4> <nome>
# Os 0,6 s do fim se fundem com os do começo, então o vídeo repete sem salto.
set -euo pipefail
V="$1"; N="$2"; D="$(dirname "$0")/../public/telas"
T=$(ffprobe -v error -select_streams v -show_entries stream=duration -of csv=p=0 "$V")
F=$(python3 -c "print(round($T-1.2,3))")
ffmpeg -nostdin -v error -y -i "$V" -filter_complex "
  [0:v]split[a][b];
  [a]trim=start=0.6,setpts=PTS-STARTPTS,fps=30[m];
  [b]trim=0:0.6,setpts=PTS-STARTPTS,format=yuva420p,fade=t=in:st=0:d=0.6:alpha=1,setpts=PTS+$F/TB[c];
  [m][c]overlay=eof_action=pass,scale=1600:900:flags=lanczos,format=yuv420p" \
  -an -c:v libx264 -preset medium -crf 27 -movflags +faststart -map_metadata -1 "$D/$N-painel.mp4"
ffmpeg -nostdin -v error -y -i "$D/$N-painel.mp4" -frames:v 1 -c:v libwebp -quality 82 "$D/$N-painel.webp"
ffmpeg -nostdin -v error -y -i "$D/$N-painel.mp4" -frames:v 1 -vf scale=800:-1 -c:v libwebp -quality 80 "$D/$N-painel-800.webp"
