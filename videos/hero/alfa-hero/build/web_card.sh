#!/usr/bin/env bash
# Landing hero-carousel card for the adflex FE (public/videos/landing/alfa-hero.webm).
# The carousel cards are 900x600 (3:2) VP9 + Opus and play with object-cover, so a
# 16:9 file would be centre-cropped by the browser and cut the ALFA title.
# We crop here instead: centre window everywhere except the title shot
# (4.08–6.83 s in v27), where the window moves to the left edge to keep the
# whole title and her face. The window only changes on cuts, so it never pans.
#   bash build/web_card.sh [renders/alfa-hero-v27.mp4] [renders/web/alfa-hero-card.webm]
set -euo pipefail
cd "$(dirname "$0")/.."
IN=${1:-renders/alfa-hero-v27.mp4}
OUT=${2:-renders/web/alfa-hero-card.webm}
TITLE_FROM=${TITLE_FROM:-4.06}
TITLE_TO=${TITLE_TO:-6.82}
VBR=${VBR:-1200k}
mkdir -p "$(dirname "$OUT")"
VF="crop=1620:1080:x='if(between(t,$TITLE_FROM,$TITLE_TO),0,150)':y=0,scale=900:600:flags=lanczos:in_range=${IN_RANGE:-pc}:out_range=tv,format=yuv420p,setsar=1"
# Browsers (Chrome hardware VP9 on Linux) can refuse full-range VP9: always write TV range (bt601 matrix, as the source and the other cards).
COLOR="-color_range tv -colorspace bt470bg"
LOG=$(mktemp -d)/vp9
ffmpeg -v error -y -i "$IN" -vf "$VF" -c:v libvpx-vp9 -b:v "$VBR" -row-mt 1 -deadline good -cpu-used 2 $COLOR \
  -pass 1 -passlogfile "$LOG" -an -f null /dev/null
ffmpeg -v error -y -i "$IN" -vf "$VF" -c:v libvpx-vp9 -b:v "$VBR" -row-mt 1 -deadline good -cpu-used 2 $COLOR \
  -pass 2 -passlogfile "$LOG" -c:a libopus -b:a 96k "$OUT"
rm -rf "$(dirname "$LOG")"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height -of compact "$OUT"
