#!/usr/bin/env bash
# v18 (the VO cut, ~36 s) is longer than music.mp3 (28.5 s). Make public/audio/music18.wav by repeating 3 bars
# (12 beats at 123 BPM) before a kick at 15.64 s, so the beat grid holds and the final hit (track 25.67 s) moves
# 5.85 s later, onto v18's end card. 0 credits; re-made only when music.mp3 changes.
set -euo pipefail
cd "$(dirname "$0")"
IN=public/audio/music.mp3
# v19 (31.5 s): the same, with 1 bar repeated → music19.wav; and the VO 8 % faster, pitch kept (atempo) → vo19.wav.
if [ ! -f public/audio/vo19.wav ] || [ public/audio/vo18.mp3 -nt public/audio/vo19.wav ]; then
  ffmpeg -v error -y -i public/audio/vo18.mp3 -af atempo=1.08 -ar 48000 public/audio/vo19.wav
fi
for BARS in 3 1; do
OUT=public/audio/music$([ $BARS = 3 ] && echo 18 || echo 19).wav
[ -f "$OUT" ] && [ "$OUT" -nt "$IN" ] && continue
B=$(python3 -c 'print(60/123)')
P=$(python3 -c "print(1/30 + 32*$B)")   # a kick: the track's kicks fall on 1/30 s + n beats
L=$(python3 -c "print(4*$BARS*$B)")    # whole bars
ffmpeg -v error -y -i "$IN" -filter_complex "
  [0:a]atrim=0:$P,asetpts=N/SR/TB[a];
  [0:a]atrim=$(python3 -c "print($P-$L)"):$P,asetpts=N/SR/TB[r];
  [0:a]atrim=$P,asetpts=N/SR/TB[b];
  [a][r]acrossfade=d=0.012:c1=tri:c2=tri[ar];
  [ar][b]acrossfade=d=0.012:c1=tri:c2=tri[o]" -map "[o]" -ar 48000 "$OUT"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
done
