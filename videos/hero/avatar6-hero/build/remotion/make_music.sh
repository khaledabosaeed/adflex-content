#!/usr/bin/env bash
# Arrange the music bed from the raw track (render.sh runs this; it skips itself when up to date).
# Raw: ElevenLabs Music v2.5, 22 s, kick every 0.5 s from 0.058 s (120 BPM), full energy throughout.
# v12 = v10's picture: start the file at 0.358 s so its kicks land on x.2 / x.7 s and one hits the drop at 7.7 (the avatar
# fills the frame). 0–7.7 low-passed (tension) → full → silent 15.3–15.7 under the stab on the blink cut → full → fade over
# the last 0.25 s for the loop.
# Each section is the same track gated with 20 ms ramps, so the beat never drifts (lessons/models.md).
set -euo pipefail
SELF=$(realpath "$0"); cd "$(dirname "$SELF")/public/audio"
IN=music2.mp3; OUT=music_v12.wav; LEN=19.7; START=0.358; DROP=7.7; GAP0=15.3; GAP1=15.7
if [ -f "$OUT" ] && [ -f music_v24.wav ] && [ "$OUT" -nt "$IN" ] && [ "$OUT" -nt "$SELF" ]; then SKIP_BED=1; fi
if [ -z "${SKIP_BED:-}" ]; then
G=$(mktemp); trap 'rm -f "$G"' EXIT
cat > "$G" <<FG
[0:a]atrim=start=$START,asetpts=PTS-STARTPTS,aresample=48000,asetnsamples=n=240,asplit=2[a][b];
[a]lowpass=f=450,lowpass=f=450,volume=0.6,volume='clip(($DROP-0.01-t)/0.02,0,1)':eval=frame[lp];
[b]volume='clip((t-$DROP)/0.02,0,1)*(1-clip((t-$GAP0+0.01)/0.02,0,1)+clip((t-$GAP1+0.01)/0.02,0,1))':eval=frame[full];
[lp][full]amix=inputs=2:normalize=0,atrim=0:$LEN,afade=t=in:d=0.005,volume='clip(($LEN-t)/0.25,0,1)':eval=frame[out]
FG
ffmpeg -nostdin -v error -y -i "$IN" -filter_complex_script "$G" -map "[out]" -c:a pcm_s16le "$OUT"
echo "music: $OUT arranged"
# v24: the same arrangement without the 15.3–15.7 gap (the stab on the blink cut is gone; the music runs through).
sed -e "s/(1-clip((t-$GAP0+0.01)\/0.02,0,1)+clip((t-$GAP1+0.01)\/0.02,0,1))/1/" "$G" > "$G.v24"
ffmpeg -nostdin -v error -y -i "$IN" -filter_complex_script "$G.v24" -map "[out]" -c:a pcm_s16le music_v24.wav; rm -f "$G.v24"
echo "music: music_v24.wav arranged"
fi
# v24 new SFX: some came back very quiet (stamp −28.8, alive −40.5 dB peak), so each gets a peak-normalised copy (−1 dBFS).
for s in stamp alive whoosh eyedive; do
  [ -f "sfx24_${s}.wav" ] && [ "sfx24_${s}.wav" -nt "sfx24_${s}.mp3" ] && continue
  [ -f "sfx24_${s}.mp3" ] || continue
  PK=$(ffmpeg -hide_banner -nostats -i "sfx24_${s}.mp3" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \(-*[0-9.]*\) dB/\1/p')
  ffmpeg -nostdin -v error -y -i "sfx24_${s}.mp3" -af "volume=$(python3 -c "print(-1-($PK))")dB" -c:a pcm_s16le "sfx24_${s}.wav"
done
# v24 clean bed, punchier (team: «رايقة كتير بدي شوية حماس فيها»): more kick and bass, brighter top, glued and louder.
if [ -f m24_clean.mp3 ] && { [ ! -f m24_clean_hype.wav ] || [ m24_clean.mp3 -nt m24_clean_hype.wav ] || [ "$SELF" -nt m24_clean_hype.wav ]; }; then
  ffmpeg -nostdin -v error -y -i m24_clean.mp3 -af "bass=g=5:f=80:w=0.8,equalizer=f=2500:t=q:w=1:g=-1.5,treble=g=4:f=7000,acompressor=threshold=-20dB:ratio=3:attack=8:release=90:makeup=4,alimiter=limit=0.95:level=false" -c:a pcm_s16le m24_clean_hype.wav
  echo "music: m24_clean_hype.wav"
fi
