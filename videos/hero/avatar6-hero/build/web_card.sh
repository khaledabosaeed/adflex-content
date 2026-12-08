#!/usr/bin/env bash
# Landing hero-carousel card for the adflex FE (public/videos/landing/avatar6-hero.webm), same recipe as
# videos/hero/alfa-hero/build/web_card.sh: the carousel cards are 900x600 (3:2) VP9 + Opus played with object-cover,
# so we crop a 1620x1080 window here instead of letting the browser centre-crop. The window only moves on cuts:
#   0–4.1 s     centre (x=150): the stamped problem and the lockup over the run are centred
#   4.1–22.0 s  x=45: the captions start 96 px from the left and the upload's photo card + voice note end at 1660 px
#   22.0 s–end  x=250: the end card lockup ("HeyGen Avatar 6", 1016–1786 px) and her profile
# VP9 has no NVENC on this card, so this runs on the CPU (accepted by the team for WebM).
#   bash build/web_card.sh [renders/v24-music/music-drive.mp4] [renders/web/avatar6-hero-card.webm]
set -euo pipefail
cd "$(dirname "$0")/.."
IN=${1:-renders/v24-music/music-drive.mp4}
OUT=${2:-renders/web/avatar6-hero-card.webm}
VBR=${VBR:-1200k}
mkdir -p "$(dirname "$OUT")"
VF="crop=1620:1080:x='if(lt(t,4.1),150,if(lt(t,21.98),45,250))':y=0,scale=900:600:flags=lanczos:in_range=${IN_RANGE:-pc}:out_range=tv,format=yuv420p,setsar=1"
# Chrome's hardware VP9 can refuse full-range VP9: always write TV range, bt601 matrix, like the cards that play.
COLOR="-color_range tv -colorspace bt470bg"
LOG=$(mktemp -d)/vp9
ffmpeg -v error -y -i "$IN" -vf "$VF" -c:v libvpx-vp9 -b:v "$VBR" -row-mt 1 -deadline good -cpu-used 2 $COLOR \
  -pass 1 -passlogfile "$LOG" -an -f null /dev/null
ffmpeg -v error -y -i "$IN" -vf "$VF" -c:v libvpx-vp9 -b:v "$VBR" -row-mt 1 -deadline good -cpu-used 2 $COLOR \
  -pass 2 -passlogfile "$LOG" -c:a libopus -b:a 96k "$OUT"
rm -rf "$(dirname "$LOG")"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,color_range -of compact "$OUT"
ffmpeg -hide_banner -nostats -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
