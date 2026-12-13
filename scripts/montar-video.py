# Monta os vídeos de public/telas a partir de quadros PNG (1568x704, f0.png, f1.png...) com transição suave.
# Uso: python3 scripts/montar-video.py <pasta-quadros> <saida-sem-extensao> <dur0,dur1,...>  (TRANSICAO=0.25 opcional)
import subprocess, sys
pasta, saida, durs = sys.argv[1], sys.argv[2], [float(x) for x in sys.argv[3].split(',')]
import os
T = float(os.environ.get("TRANSICAO", "0.45"))  # duração da transição
ent, filtros = [], []
for i, d in enumerate(durs):
    ent += ['-loop', '1', '-t', str(d + T), '-i', f'{pasta}/f{i}.png']
    filtros.append(f'[{i}:v]fps=30,format=yuv420p,setsar=1[v{i}]')
atual, acum = 'v0', 0.0
for i in range(1, len(durs)):
    acum += durs[i - 1]
    filtros.append(f'[{atual}][v{i}]xfade=transition=fade:duration={T}:offset={acum:.2f}[x{i}]')
    atual = f'x{i}'
fc = ';'.join(filtros)
base = ['ffmpeg', '-y', '-loglevel', 'error'] + ent + ['-filter_complex', fc, '-map', f'[{atual}]']
subprocess.run(base + ['-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', saida + '.mp4'], check=True)
subprocess.run(base + ['-c:v', 'libvpx-vp9', '-crf', '36', '-b:v', '0', '-row-mt', '1', '-pix_fmt', 'yuv420p', '-an', saida + '.webm'], check=True)
