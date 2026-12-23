#!/usr/bin/env bash
# Recorta do vídeo da Central de Atendimento os sons usados na abertura (public/sons).
# Uso: scripts/recortar-sons.sh atendimento-agentes-16x9-audio.mp4
set -euo pipefail
V="$1"; D="$(dirname "$0")/../public/sons"; mkdir -p "$D"
FIM=(-ar 44100 -ac 2 -c:a libmp3lame -b:a 96k -map_metadata -1)
cortar() { ffmpeg -nostdin -v error -y -ss "$1" -t "$2" -i "$V" -vn -af "$3" "${FIM[@]}" "$D/$4.mp3"; }
# Os efeitos tocam por cima do fundo no vídeo: o filtro tira os graves do fundo de cada recorte.
cortar 2.98 0.9 "highpass=f=700,highpass=f=700,afade=t=in:d=0.02,afade=t=out:st=0.5:d=0.4,volume=6dB" transicao
cortar 6.58 0.4 "highpass=f=800,highpass=f=800,highpass=f=800,afade=t=in:d=0.01,afade=t=out:st=0.2:d=0.2,volume=6dB" bipe
cortar 15.07 2.05 "highpass=f=200,afade=t=in:d=0.01,afade=t=out:st=0.9:d=1.15" aprovado
# Fundo: um trecho de 6,8 s emendado consigo mesmo três vezes com fusão de 0,4 s. O laço do site
# (de 0,8 s a 7,2 s) cai dentro do material já fundido e não estala.
ffmpeg -nostdin -v error -y -ss 8 -t 6.8 -i "$V" -vn -filter_complex \
  "[0:a]lowpass=f=650,lowpass=f=650,asplit=3[a][b][c];[a][b]acrossfade=d=0.4:c1=qsin:c2=qsin[x];[x][c]acrossfade=d=0.4:c1=qsin:c2=qsin" \
  "${FIM[@]}" "$D/fundo.mp3"
