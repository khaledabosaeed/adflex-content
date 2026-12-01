#!/usr/bin/env bash
# Derived clips (git ignores clips; render.sh runs this, and it skips itself when up to date).
# public/t3-slow.mp4: the airborne part of T3 (thrown off the bike, 0.35–1.05 s of t3-dune-desk.mp4) at 0.45×, with
# motion-interpolated in-between frames so the slow motion stays smooth (HeroV22 v25 «اخر لقطة لما تقع… اطول ثانية»).
set -euo pipefail
cd "$(dirname "$0")"
IN=public/t3-dune-desk.mp4; OUT=public/t3-slow.mp4
[ -f "$OUT" ] && [ "$OUT" -nt "$IN" ] && [ "$OUT" -nt "$0" ] && exit 0
ffmpeg -v error -y -i "$IN" -vf "trim=0.30:1.10,setpts=PTS-STARTPTS,minterpolate=fps=53.3333:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,setpts=PTS/0.45,fps=24,trim=start=0.1111,setpts=PTS-STARTPTS" \
  -an -c:v libx264 -crf 14 -preset slow -pix_fmt yuv420p "$OUT"
echo "slow motion -> $OUT"
