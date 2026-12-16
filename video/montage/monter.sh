#!/bin/sh
# Monte une vidéo de carte (format téléphone, pas tout à fait 9:16) avec sa fin anim-kit, en 1080×1920, sur une musique.
# Usage : sh video/montage/monter.sh <video.mp4> <fin.mp4> <musique.mp3> <sortie.mp4> [volume=0.8]
# La vidéo est mise à 1080 de large, centrée sur un fond fait d'elle-même, agrandie et floutée ; fondu de 0,5 s vers la fin ;
# le son d'origine est remplacé par la musique (fondu final de 3 s). ffmpeg : celui de canva-video.
FF="${FF:-C:/Users/fxp33/PortableApps/UwAmp/www/canva-video/node_modules/ffmpeg-static/ffmpeg.exe}"
V="$1"; FIN="$2"; MUS="$3"; OUT="$4"; VOL="${5:-0.8}"
D=$("$FF" -hide_banner -i "$V" 2>&1 | sed -n 's/.*Duration: \([0-9:.]*\).*/\1/p' | awk -F: '{print $1*3600+$2*60+$3}')
DF=$("$FF" -hide_banner -i "$FIN" 2>&1 | sed -n 's/.*Duration: \([0-9:.]*\).*/\1/p' | awk -F: '{print $1*3600+$2*60+$3}')
OFF=$(awk "BEGIN{print $D-0.5}"); TOT=$(awk "BEGIN{print $D+$DF-0.5}"); FO=$(awk "BEGIN{print $TOT-3}")
"$FF" -hide_banner -loglevel error -y -i "$V" -i "$FIN" -i "$MUS" -filter_complex "\
[0:v]fps=30,split[a][b];\
[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:2,eq=brightness=-0.04[bg];\
[b]scale=1080:-2[fg];\
[bg][fg]overlay=(W-w)/2:(H-h)/2,setsar=1,format=yuv420p[v0];\
[1:v]fps=30,setsar=1,format=yuv420p[v1];\
[v0][v1]xfade=transition=fade:duration=0.5:offset=$OFF,format=yuv420p[v];\
[2:a]atrim=0:$TOT,asetpts=N/SR/TB,volume=$VOL,afade=t=out:st=$FO:d=3[aud]" \
 -map "[v]" -map "[aud]" -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -t $TOT "$OUT" && echo "✓ $OUT ($TOT s)"
