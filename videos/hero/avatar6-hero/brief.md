---
title: "HeyGen Avatar 6 on AdFlex: she can't film today, her avatar can"
slug: "avatar6-hero"
status: "editing"            # idea / script approved / stills / animating / editing / done / published
type: "hero"
format: "19.7 s, 16:9, 1920x1080, 24 fps, loop; silent site file + a music-only cut"
language: "English on-screen labels + ES/AR speech subtitles and an \"Any language\" beat landing on Arabic; no voice, music only"
adflex_account: "prod Adflex (the UI recording and the avatar outputs); devAdflex is fine for lifestyle stills"
characters: "new cast: lana (founder, the avatar); maya (her friend) was cut in v16"
motion_styles: [wake-typed-caps, colour-wash-cut, pixel-square-burst, render-reveal, card-to-fullbleed, hard-cut-blur-settle, flare-fly-in]
cta: "HEYGEN AVATAR 6 · AVAILABLE ON ADFLEX.AI"
production_chat: ""
cost_credits: 6358           # running total; each spend is listed in production.md "Credits"
final_url: ""             # where the approved final lives (Drive / CDN)
published: false
---

# HeyGen Avatar 6 hero: "She can't film today"

## Goal
- **Why this video exists:** HeyGen Avatar 6 (and Avatar 6 Turbo) is coming to AdFlex: one photo plus one voice becomes a talking video with lip sync, gestures and expressions, in 1080p or 2K. We ride HeyGen's launch with our own hero.
- **Audience:** founders and marketers who need talking-head videos but hate filming themselves.
- **Where it runs:** website hero. TODO: confirm the page with the team (home page or a model/feature page).
- **Success metric:** TODO

## Idea
Lana, the founder of an invented label, has to post her launch video today, and it's 8 a.m.: hair in rollers, a green clay mask on her face. Instead of filming she gives AdFlex one good photo and a voice note. Her avatar talks to camera at the same framing while the outfit and the place change on every cut. The camera then pulls back out of her laptop to show the real Lana, still in her mask, watching herself: she sips her coffee and a small, proud smile comes (cut v16; her friend Maya was cut because her reactions read fake and she was never set up).

## Reference
ElevenLabs "New model · HeyGen Avatar 6 · Eleven Creative" reel (25 s, 9:16): https://www.instagram.com/reel/Df4eOI6pVXX/ (AdFlex copy: https://cdn.adflex.ai/alfa-attachments/6a4e858a12b2fc125b9e380a/050b0edd-a451-4b39-afa2-f31063ed86aa.mp4). Breakdown in [`references/hero/README.md`](../../../references/hero/README.md).

We take the **structure**: a real-life comedy beat wrapped around the outputs, the avatar at the same framing while outfit and place swap, one short line per beat, then back to the real scene for a reaction. We don't take their story (the door bursting open, the bedroom, the toothbrush), their people, their eye macro or their type.

## Honesty constraints
- **The model is not live yet.** `heygen_avatar_6` and `heygen_avatar_6_turbo` are on the backend branch `feat/heygen-avatar-6` (checked 2026-12-01). The prod catalog doesn't have them yet (`get_model_info` says unknown model).
- **Team decision (2026-12-01): the outputs don't have to come from Avatar 6.** «مش ضروري تعمل ع واحد من هاي المودلات اصلا المهم الفكرة انو موجود وخلص». The hero announces that Avatar 6 is on AdFlex, so the talking-avatar shots are generated in AdFlex with **MAGI-2** (team choice, live on prod). No voice: music only. The on-screen labels describe the feature and don't claim a shot was "made with Avatar 6".
- **Real UI.** Record the AdFlex screen on prod with Avatar 6 picked, the photo and voice attached, and the real Generate. No mockups. Only this 2 s beat waits for the deploy; if the deploy is late, the beat is dropped and the cold open cuts straight to output A.
- **What the model really does:** one photo of a person + one speech audio (or one clip of an illustrated character), prompt up to 1,200 characters for direction, 2–120 s that follow the audio length, 1080p or 2K. Every outfit or place change is a new input photo; we don't claim the model swaps clothes by itself.
- **AdFlex comes first.** The AdFlex logo leads the lockup; HeyGen appears in the model's name only, at equal weight to other partners.
- **Logo-free.** The label and every outfit are invented, with no real logos.

## Open questions for the team
1. Where it runs: the home page, or a model/feature page?
2. Title: an AdFlex lockup over a big **HEYGEN AVATAR 6** with a small-caps line under it ("NOW ON ADFLEX") (proposed), or another wording?
3. The cast (Lana, Maya) and the label's name: approve before the character sheets.
4. When does `feat/heygen-avatar-6` ship to prod? (Only the UI beat needs it.)

## Files
- [production.md](production.md): script, shot list, versions, feedback
- [assets.md](assets.md): full links to every asset
- `build/`: editing scripts (Remotion builds: `build/remotion/`, from `templates/remotion-video`)
