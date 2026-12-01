#!/usr/bin/env bash
# The landing "What will you create today?" strip card for the adflex FE (public/videos/landing/alfa-card.webm):
# 480x520 VP9 like mcp-card.webm, silent (the strip plays muted), TV range (Chrome's hardware VP9 can refuse full range).
# Source: the AlfaHeroCard render (COMP=AlfaHeroCard bash build/remotion/render.sh card-v2), already framed for the card.
#   bash build/strip_card.sh [renders/alfa-hero-card-v2.mp4] [renders/web/alfa-strip-card.webm]
set -euo pipefail
cd "$(dirname "$0")/.."
IN=${1:-renders/alfa-hero-card-v2.mp4}
OUT=${2:-renders/web/alfa-strip-card.webm}
VBR=${VBR:-520k}
mkdir -p "$(dirname "$OUT")"
VF="scale=480:520:flags=lanczos:out_range=tv,format=yuv420p,setsar=1"
LOG=$(mktemp -d)/vp9
for P in 1 2; do
  [ $P = 1 ] && DST=(-f null /dev/null) || DST=("$OUT")
  ffmpeg -v error -y -i "$IN" -vf "$VF" -an -c:v libvpx-vp9 -b:v "$VBR" -row-mt 1 -deadline good -cpu-used 2 \
    -color_range tv -colorspace bt470bg -pass $P -passlogfile "$LOG" "${DST[@]}"
done
rm -rf "$(dirname "$LOG")"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,color_range -of compact "$OUT"
