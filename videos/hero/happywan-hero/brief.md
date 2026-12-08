---
title: "HappyWan on AdFlex: a whole ad film in one generation"
slug: "happywan-hero"
status: "idea"            # idea / script approved / stills / animating / editing / done / published
type: "hero"
format: "~24.5 s, landing card 900×600 (3:2, master 1800×1200), 24 fps, silent loop; webm + webp poster like the MAGI-2 card"
language: "English on-screen labels; the dialogue beat speaks EN / AR / ES with subtitles"
adflex_account: "devAdflex (HappyWan is on adflex-be `development`, not on prod yet, checked 2026-12-08)"
characters: "new cast: dalia (the heroine of the ad film)"
motion_styles: [corner-type-labels, region-box-restyle, before-after-diagonal, pixel-square-burst, card-to-fullbleed, comet-chips, hard-cut-blur-settle, whip-push]
cta: "HAPPYWAN · AVAILABLE ON ADFLEX.AI"
production_chat: ""
cost_credits: 0           # running total; each spend is listed in production.md "Credits"
final_url: ""             # where the approved final lives (Drive / CDN)
published: false
---

# HappyWan hero: "A whole ad film in one generation"

## Goal
- **Why this video exists:** HappyWan and HappyWan Prime (Alibaba, released 2026-12-07) are coming to AdFlex. The landing page gets a model card like the MAGI-2 one.
- **Audience:** marketers and creators who make ad films and short dramas.
- **Where it runs:** the landing hero carousel (`adflex/src/data/landing-hero.ts`, `public/videos/landing/`), next to the MAGI-2 and Wan 3.0 Prime cards. TODO: confirm with the team.
- **Success metric:** TODO

## Idea
One invented perfume ad film, starring one new heroine (Dalia), shows HappyWan's features one beat at a time: a 40-second single take, the same face and bottle in a new scene from references, several edits to a clip in one pass, the same line in three languages, a first-to-last-frame shot, and an extension of the take. It ends on a price/try-it card over the last shot and loops.

## Reference
Our own MAGI-2 landing card v10 (`adflex/public/videos/landing/magi2-hero-v10.webm`, 24.2 s, 900×600): big "MAGI-2 on AdFlex" lockup over a hero close-up, then one feature per beat with a bold label and a small subline at bottom left (NATIVE SOUND, COMPLEX ACTION, UP TO 30 SECONDS with a REC timecode frame, SHARP 1080P, 6 ASPECT RATIOS, ANY STYLE wipe, UP TO 20 REFERENCES with a reference thumbnail), ending on the lockup + price + "Try it now →" over the opening's world. We keep its format, label system and end card, and swap in HappyWan's features. Every beat shows the model's real output.

## HappyWan's features (checked in adflex-be `video-models.ts` + Runware docs, 2026-12-08)
| Feature | Fact | Beat |
|---|---|---|
| Long clips | 2–45 s in one pass | 1 |
| References | up to 50 images + 10 videos + 10 audio clips, in any mix | 2 |
| Consistency | "consistent characters and products over a longer runtime" (vendor) | 2 |
| Edit | "several targeted edits to a clip in one pass" (vendor); output keeps the source length | 3 (bold moment) |
| Dialogue | native audio; "dialogue and on-screen text in dozens of languages" (vendor) | 4 |
| First + last frame | 1 or 2 frame images | 5 |
| Extend | continues a clip; the full video comes back, only the added seconds are billed; 45 s total | 6 |
| Quality | 480p / 720p / 1080p, 6 aspect ratios (16:9, 4:3, 1:1, 3:4, 9:16, 21:9) | end card |
| HappyWan Prime | the same inputs and modes, faster (~2.4× by Runware's example times) | end card chip |
| Use case | "ad films and short drama series" (vendor) | the whole video |

## Honesty constraints
- Every clip on screen is a real HappyWan output (dev account). The REC timecode shows the clip's real time.
- The dialogue beat claims only the languages we show and that came back right. If a language comes back wrong, drop it.
- **Price:** AdFlex's HappyWan price is about Runware's list price (50 cr/s ≈ $0.054/s at 480p, 190 cr/s ≈ $0.20/s at 1080p vs $0.05 / $0.20), so the MAGI-style "official price ~~$X~~" strike-through would not be true. The end card's price line is TBD (see production.md).
- Invented, logo-free perfume (an unlabelled amber bottle), no real shop signs.

## Motion styles
`corner-type-labels` (the MAGI label system: bold label + small subline, bottom left), `comet-chips` (reference chips), `region-box-restyle` + `before-after-diagonal` + `pixel-square-burst` (the bold edit beat), `card-to-fullbleed` (frame chips into the clip), `hard-cut-blur-settle` and `whip-push` (the calm joins).

## Files
- [production.md](production.md): script, shot list, versions, feedback
- [assets.md](assets.md): full links to every asset
- `build/`: editing scripts (Remotion builds: `build/remotion/`, from `templates/remotion-video`)
