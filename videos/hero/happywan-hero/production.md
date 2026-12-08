# HappyWan hero: production notes

## Script v1 (2026-12-08, awaiting approval)
Card 900×600, 24 fps, ~24.5 s, silent loop. Every label uses the MAGI card's system: a bold uppercase label (Archivo 860) with a small subline under it, bottom left, typed on after the shot settles and gone 0.2 s before the cut. Clips are generated 16:9 at 720p and cropped to 3:2 in the edit.

**Cast:** Dalia, a new striking heroine: late 20s, dark wavy shoulder-length hair, a long camel trench coat over a black slip dress, gold hoops. **Product:** an unlabelled faceted amber glass perfume bottle with a gold cap.

| # | Time | Label / subline | Picture | Camera | Clip | Join in |
|---|---|---|---|---|---|---|
| 0 | 0.0–2.6 | **HAPPYWAN** big and centred, "on AdFlex" under it (MAGI lockup) | Night market in the rain, lanterns behind. Dalia close-up, wet hair; she turns from the lanterns to the lens and holds it | slow push-in | C1 0–3 s | loop from 7 (cross-fade) |
| 1 | 2.6–5.6 | **UP TO 45 SECONDS** / One take, one generation | REC frame corners + a real timecode. The camera follows her through the crowd, past the stalls, into a small lit perfume shop. Speed-ramped 2× with 2 jumps so the timecode runs 00:00:03 → 00:00:19 | steadicam follow behind her shoulder | C1 3–20 s | hard cut, blur settle |
| 2 | 5.6–9.0 | **50 REFERENCES** / Same face. Same bottle. New scene. | 4 reference chips fly in and stack at top left (her face, the bottle, the coat, a rooftop), "REFERENCE · 4 OF 50", then the new scene: a sunny rooftop, Dalia in the same coat lifts the same bottle into the sun | slow drift left | C2 (references) | comet chips → card to full bleed |
| 3 | 9.0–13.0 **bold moment** (37–53 %) | **SEVERAL EDITS. ONE PASS.** / Three changes, one generation | C2 at the same framing; 3 region boxes type on, one after the other: COAT → RED · DAY → GOLDEN HOUR · + FALLING PETALS. A diagonal light sweep with an accent pixel burst crosses the frame and C3 plays with all three changes | locked (C2's framing) | C3 = edit of C2 | before/after diagonal + pixel burst (the one bold transition) |
| 4 | 13.0–16.4 | **SPEAKS ANY LANGUAGE** / Dialogue with native sound | Close-up at the perfume shop counter; she says the tagline to the lens. 3 cuts at the same framing, ~1.1 s each: EN → العربية → ES, with a subtitle line, a small language pill and a waveform | slow push-in | C4-en, C4-ar, C4-es | hard cut, blur settle |
| 5 | 16.4–19.4 | **FIRST + LAST FRAME** / You set both ends | Two frame chips: A (the bottle alone on wet black marble, neon reflections) and B (her hand sprays it, the mist catching the neon). The chips slide apart and the clip plays from A to B | macro slow dolly right | C5 (frames I5 → I6) | card to full bleed |
| 6 | 19.4–22.0 | **EXTEND ANY CLIP** / +20 s, same take | Back on the long take at 00:00:19. A timeline bar under the shot: 0–20 s grey, a +20 s purple segment fills. She walks out of the shop into the rain and looks up as it gets heavier; the timecode runs to 00:00:38 | steadicam leading her, walking backwards | C1-ext 20–40 s | whip push |
| 7 | 22.0–24.5 | End card: **HAPPYWAN** on AdFlex / Up to 45 s · 1080p · native sound / [price line, TBD] / `Try it now →` + a small chip "HappyWan Prime · faster" | The take's last wide: Dalia in the rain in the street, lanterns | slow push-in | C1-ext end | type on; the last 0.5 s cross-fades to shot 0 for the loop |

**Lines (beat 4):** EN "Some nights stay with you." · AR «في ليالي بتضل معك.» · ES "Hay noches que se quedan contigo." The subtitles show them; the card stays silent.

### Generation plan (HappyWan, dev, 720p = 95 cr/s, audio on; quote each call before running it)
| Id | Mode | Inputs | Length | Est. credits |
|---|---|---|---|---|
| I1 | still | Dalia portrait (identity reference) | 1 image | quoted at generation |
| I2 | still | the amber bottle, product shot (reference) | 1 image | quoted |
| I3 | still | shot 0 opening frame: Dalia at the rain-lit night market | 1 image | quoted |
| I5, I6 | still | first and last frame for shot 5 | 2 images | quoted |
| C1 | first frame (I3) | one take: turn to the lens → steadicam follow through the market into the shop → counter | 20 s | 1,900 |
| C1-ext | extend C1 | she walks out into the rain and looks up | +20 s (40 s total) | 1,900 |
| C2 | references | I1, I2, a C1 frame (the coat), + text: rooftop | 5 s | 475 |
| C3 | edit C2 | coat red, golden hour, falling petals | 5 s (source length) | 475 |
| C4 ×3 | first frame (a C1 counter frame, free with extract_video_frame) | the line in EN / AR / ES | 3 × 4 s | 1,140 |
| C5 | first + last frame | I5 → I6 | 5 s | 475 |
| | | | **video total** | **≈ 6,365 + stills** |

Cheaper option: the long take as 15 s + extend 15 s (−950), or C1 at 480p (−1,800, softer on the card).

### Open questions
1. **The price line on the end card.** The MAGI card's "Official price ~~$0.08/s~~ from $0.04/s" doesn't work for HappyWan (AdFlex ≈ Runware's list price). Options: (a) "from 50 credits/s" without a strike-through, (b) drop the price and keep "Up to 45 s · 1080p · native sound", (c) a price the team gives.
2. **Format:** only the 900×600 card (like MAGI), or a 16:9 1920×1080 hero as well from the same edit?
3. **Model for the clips:** HappyWan (95 cr/s at 720p, ~12–17 min per clip), or HappyWan Prime (135 cr/s, ~2.4× faster).

## Current cut
None yet.

## Credits
Quote first, get a yes to the amount, then log it here and update `cost_credits` in `brief.md`.
| Date | What | Credits | Approved by |
|---|---|---|---|

## Versions and feedback
- Script v1 (2026-12-08): first draft from the MAGI-2 card v10's structure and HappyWan's feature list.

## Lessons
Anything worth copying into `lessons/`.
