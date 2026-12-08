---
name: "Fast-typed caps with a colour wake"
slug: "wake-typed-caps"
type: "graphics"
fits: [hero, ad, social]
source: "Higgsfield Ad Multiplier launch, 27.2–28.2 s (\"WINNING IN MARKETS / YOU'VE NEVER TOUCHED\") and 12.2–13 s (\"NEW CHARACTER\"): https://video.twimg.com/amplify_video/2092348961063677952/vid/avc1/1920x1080/wHHfzAMUzERqzJ0f.mp4"
used_in: [avatar6-hero]
---

# Fast-typed caps with a colour wake

## What it looks like
A short label in heavy condensed caps types on very fast, low left. The newest few letters arrive in a hot accent colour and cool to the base colour as the next ones land, so a coloured "wake" runs behind the typing. One word that matters can stay in the accent.

## Breakdown
- **Text and graphics:**
  - Font: a heavy condensed grotesk in caps, tight tracking, one or two lines stacked and left aligned. The second line wraps the sentence; it isn't a smaller subline.
  - Position: low left, the same spot in every shot. In the reference it's black on white UI; on footage we use white with a soft dark pool behind it.
  - Speed: about 5–6 letters per frame at 12 fps in the reference (≈ 55–70 letters a second), so a two-line label is fully typed in about 0.5 s.
  - Wake: the last 4–5 letters typed are in the accent (reference: magenta on black text). Each letter holds the accent for about 0.09 s, then cools to the base colour over about 0.08 s.
  - Exit: gone quickly before the cut (we fade it over 0.16 s and lift it 12 px).
- **Sound cues:** none in the reference beyond the music. A soft keyboard tick would fit if a video has SFX.

## How to make it
- **Model:** none.
- **Edit recipe (Remotion):** `TypeCap` in `videos/hero/avatar6-hero/build/remotion/src/Video.tsx`.
  - Each letter is a span that appears at `t0 + i × 0.018 s`. Its colour is the accent while its age is < 0.09 s, then mixes to white over 0.08 s.
  - `keep={["word"]}` leaves one word in the accent (avatar6: «العربية»).
  - Arabic words type as growing substrings (`word.slice(0, n)`) in Cairo, so the letters stay joined.
  - Font: `cond(860, 82)` (Archivo variable) at 80 px with line height 0.98. Accent: the brand pink `#F83AAE`.

## Watch out for
- Too slow reads as a typewriter. Keep it at 50+ letters a second; the wake is the effect, not the typing.
- On bright footage, white caps need the dark pool (a radial gradient from the bottom left at about 60 %).
- Keep labels to two lines of a few words each.

## Examples
- avatar6-hero v22 (2026-12-03): every caption, plus "ANY LANGUAGE. / ENGLISH. ESPAÑOL. العربية" with Arabic left in pink.
