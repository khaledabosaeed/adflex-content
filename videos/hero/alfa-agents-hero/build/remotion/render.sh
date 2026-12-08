#!/usr/bin/env bash
# Render the video and make the site deliverables: MP4 (H.264 on the GPU via NVENC), a poster PNG, and WebM (VP9, CPU) with WEBM=1.
# Usage: bash render.sh v1   -> ../../renders/<slug>-v1{.mp4,.webm,-poster.png}   (COMP=<id> to pick another composition)
#        bash render.sh v1 --scale=0.5  (quick preview; extra args go to `remotion render`)
set -euo pipefail
cd "$(dirname "$0")"
V=${1:?usage: render.sh <version> [remotion args]}; shift
COMP=${COMP:-Video}
NAME=${NAME:-$(basename "$(cd ../.. && pwd)")}
OUT=../../renders/$NAME-$V
mkdir -p ../../renders
bash ../../../../../tools/fetch_media.sh media.tsv
# A build that arranges its music from a raw track does it here (make_music.sh skips itself when up to date).
[ -f make_music.sh ] && bash make_music.sh
# Mattes of her clips (Script v8, Video10): made locally on the GPU from the fetched clips (0 credits), so they are not in media.tsv.
for c in walk crane tap run spin jump a1 a2 a3 a4 a5 a6; do [ -f public/$c-fg.webm ] || node scripts/matte.mjs public/$c-clip.mp4 public/$c-fg.webm; done
# The launch clock's tick (v18): made here, 0 credits. A 2.2 kHz click with a short noise transient, exponential decay.
[ -f public/audio/tick.wav ] || ffmpeg -v error -f lavfi -i "aevalsrc='0.7*sin(2*PI*2200*t)*exp(-t*90)+0.25*(random(0)*2-1)*exp(-t*400)':s=48000:d=0.08" -ac 2 public/audio/tick.wav
# GPU everywhere it's possible on this machine (RTX 3060, measured on alfa-hero, 96 frames):
#  - drawing: Chrome on Vulkan, 4 tabs = 44 s CPU (angle-egl x8 was 87 s, same wall time). GL=angle-egl / swangle to fall back.
#  - encoding: NVENC H.264 = 5 s CPU (x264 was ~37 s). NVENC=0 falls back to x264.
#  - one bundle for every step (each extra bundle costs ~10 s CPU).
if command -v nvidia-smi >/dev/null 2>&1; then
  export __NV_PRIME_RENDER_OFFLOAD=1 __GLX_VENDOR_LIBRARY_NAME=nvidia __EGL_VENDOR_LIBRARY_FILENAMES=/usr/share/glvnd/egl_vendor.d/10_nvidia.json
  # With the NVIDIA driver loaded, Chrome reaches the RTX only through ANGLE on EGL (PRIME offload above): measured on
  # avatar6-hero 2026-12-03, angle-egl 23 s at up to 33 % GPU; vulkan stayed on Intel/llvmpipe (0 % GPU), swangle 30 s.
  GL_DEFAULT=angle-egl
fi
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
npx remotion bundle --out-dir "$TMP/bundle" --log=error >/dev/null
FPS=$(npx remotion compositions "$TMP/bundle" 2>/dev/null | awk -v c="$COMP" '$1==c {print $2; exit}'); FPS=${FPS:-24}
npx remotion render "$TMP/bundle" "$COMP" "$TMP/f" --sequence --image-format=jpeg --jpeg-quality=95 \
  --gl="${GL:-${GL_DEFAULT:-vulkan}}" --concurrency="${CONC:-4}" --log=error "$@"
# Test a real NVENC encode: listing the encoder isn't enough (the driver may not be loaded), and `| grep -q` under
# pipefail fails on SIGPIPE, which silently fell back to x264 every time.
if [ "${NVENC:-1}" = 1 ] && ffmpeg -hide_banner -v error -f lavfi -i color=c=black:s=256x256:d=0.1 -frames:v 1 -c:v h264_nvenc -f null - >/dev/null 2>&1; then
  VENC=(-c:v h264_nvenc -preset p7 -tune hq -rc vbr -cq 16 -b:v 0 -profile:v high)
else
  VENC=(-c:v libx264 -crf 16 -preset medium)
fi
# Audio: rendered alone from the same bundle and peak-limited (LIMIT=<0..1> to change it; check the true peak it prints). SILENT=1 skips it (silent heroes).
AIN=(); AOUT=()
if [ "${SILENT:-0}" != 1 ]; then
  npx remotion render "$TMP/bundle" "$COMP" "$TMP/a.wav" --codec=wav --log=error "$@"
  AIN=(-i "$TMP/a.wav"); AOUT=(-af "alimiter=limit=${LIMIT:-0.7}:attack=2:release=40:level=false" -c:a aac -b:a 192k)
fi
ffmpeg -nostdin -v error -y -framerate "$FPS" -pattern_type glob -i "$TMP/f/*.jpeg" "${AIN[@]}" \
  "${VENC[@]}" -pix_fmt yuv420p "${AOUT[@]}" -shortest -movflags +faststart "$OUT.mp4"
# WebM (VP9) has no GPU encoder on this card (RTX 3060: no AV1/VP9 NVENC), so it's CPU-only: opt in with WEBM=1.
if [ "${WEBM:-0}" = 1 ]; then
  ffmpeg -nostdin -v error -y -i "$OUT.mp4" -c:v libvpx-vp9 -crf 32 -b:v 0 -row-mt 1 -deadline good -cpu-used 2 -pix_fmt yuv420p \
    -c:a libopus -b:a 128k "$OUT.webm"
fi
ffmpeg -v error -y -ss 0.6 -i "$OUT.mp4" -frames:v 1 "$OUT-poster.png"
# loudness check: aim for about -15 LUFS integrated, true peak below -0.5 dBFS
ffmpeg -hide_banner -nostats -i "$OUT.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2 || true
ls -la "$OUT".mp4 "$OUT-poster.png" $( [ -f "$OUT.webm" ] && echo "$OUT.webm" )
