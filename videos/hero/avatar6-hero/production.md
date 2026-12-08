# HeyGen Avatar 6 hero: production notes

## Script v2 (2026-12-01, approved 2026-12-02: «تمام، ركّبه هيك»)
Team on cut v3: «مشكلة الفيديو ما في سكربت واضح للقطات وكيف بتبلش وبطيئة». So: a written shot-by-shot script first, every shot 0.7–1.8 s, 13 s total, one idea per shot. Free: it re-cuts the clips we already have.

Story in one line: **the avatar looks perfect → that's not her, she's in a face mask and the launch video is due at 9 → HeyGen Avatar 6 on AdFlex → her avatar films it in any outfit, any place → we pull out of the laptop: she's still in the mask → her friend can't believe it → the result, full screen.**

| # | Time (s) | Length | Picture (clip, from) | On-screen text | Transition out |
|---|---|---|---|---|---|
| 1 | 0.0–0.8 | 0.8 | **Hook.** Her avatar on the rooftop, smiling at camera (B, 2.8) | THIS ISN'T **HER.** | hard cut |
| 2 | 0.8–1.6 | 0.8 | **The problem.** The real Lana at the mirror: rollers, green mask, brush (S1, 1.0) | THIS IS **HER.** | hard cut on the freeze |
| 3 | 1.6–2.6 | 1.0 | She freezes and stares down at her phone; push-in on her face; clock racing 8:52 → 8:59 top right (S1, 1.8) | LAUNCH VIDEO DUE AT **9.** | whip-pan |
| 4 | 2.6–3.6 | 1.0 | **The answer.** Title over a dark blur of the same frame: AdFlex logo, HEYGEN **AVATAR 6**, NOW ON ADFLEX | (the title) | whip-pan |
| 5 | 3.6–4.6 | 1.0 | Her avatar, studio, cream blazer, talking (A, 0.5) | **ONE PHOTO.** | whip-pan |
| 6 | 4.6–5.6 | 1.0 | Same framing, rooftop, satin slip (B, 0.6) | **ANY OUTFIT.** | whip-pan |
| 7 | 5.6–6.6 | 1.0 | Same framing, neon street, leather jacket (C, 0.3) | **ANY PLACE.** | the bold move |
| 8 | 6.6–7.3 | 0.7 | **Bold move (51 %).** The camera pulls back out of the laptop screen: the real Lana, still in the mask, sipping coffee (C → D) | | hard cut |
| 9 | 7.3–9.8 | 2.5 | **Reaction.** Maya leans in, looks at the screen, turns to Lana's mask, looks back (E, 1.0; double take at ~7.9–9.0). Her avatar on the laptop (A, 0) | SHE DIDN'T **FILM IT.** | card-to-fullbleed |
| 10 | 9.8–12.5 | 2.7 | **The result.** The laptop screen grows to full frame: her avatar talking (A) | HEYGEN AVATAR 6 · AVAILABLE ON **ADFLEX.AI** | crossfade |
| 11 | 12.5–13.0 | 0.5 | Fades into shot 1's first frame (loop) | | |

- One text per shot, typed on the cut and gone before the next one, so the text reads as the script: «THIS ISN'T HER. → THIS IS HER. → LAUNCH VIDEO DUE AT 9. → HEYGEN AVATAR 6 → ONE PHOTO. → ANY OUTFIT. → ANY PLACE. → SHE DIDN'T FILM IT. → AVAILABLE ON ADFLEX.AI».
- Text in the same spot every time (bottom left, big), accent purple on the word that matters, in and out with letter-blur-scatter.
- Whip-pans only between the problem, the title and the three outputs (team pick); the one bold move is the pull-back.
- The real AdFlex UI beat (button-press, pixel-square-burst) goes between shots 4 and 5 once Avatar 6 is on prod (+1 s).

## Script v1 (2026-12-01, not approved)
~17 s, 16:9, 24 fps, silent loop. The name is on screen by 0.3 s, the bold move falls at 8.0–9.8 s (47–58 %), and the result plus the reaction take the last 7 s.

| # | Time | Picture | Motion / transition | Label |
|---|---|---|---|---|
| 1 | 0.0–2.5 | **Cold open.** 8 a.m., Lana at her bathroom mirror: velcro rollers, green clay mask, robe. Her phone buzzes on the counter ("Launch video · today"), and she freezes mid-mask, eyes wide. | Slow push-in. The title lands at 0.3 s and holds to 2.2 s: a small AdFlex logo, a big **HEYGEN AVATAR 6**, small caps "NOW ON ADFLEX". [hard-cut-blur-settle](../../../transitions/hard-cut-blur-settle.md) out. | (the title) |
| 2 | 2.5–4.5 | **Real AdFlex UI** (prod recording, big in the centre third): Avatar 6 picked, her glam photo + a voice note attached, a short direction prompt, then Generate. | [button-press](../../../motion-styles/button-press.md) + [pixel-square-burst](../../../transitions/pixel-square-burst.md) on Generate. The result tile grows to full frame ([card-to-fullbleed](../../../transitions/card-to-fullbleed.md)). | ONE PHOTO. ONE VOICE. |
| 3 | 4.5–6.5 | **Output A:** Lana's avatar, flawless, talking to camera in a bright studio, cream blazer, hand gestures. | Slow push-in. | IT'S STILL HER |
| 4 | 6.5–8.0 | **Output B, the same framing:** golden-hour rooftop, satin dress. | [style-swap-cut](../../../transitions/style-swap-cut.md): only the outfit and the place change. | ANY OUTFIT |
| 5 | 8.0–9.8 | **Output C, the same framing:** a night street of neon shopfronts, leather jacket. The **bold move**: the camera pulls back out of her laptop screen to reveal the real Lana at her desk, still in rollers and mask, watching herself. | Reverse [dive-through](../../../transitions/dive-through.md) (a generated first/last-frame clip, with the avatar clip corner-pinned on the screen). | ANY PLACE |
| 6 | 9.8–14.5 | **The reaction.** Maya leans in over her shoulder and looks at the screen (the avatar still talking, big in the frame), then at Lana's mask, then back. Lana shrugs and sips her coffee. | Slow drift. The screen stays readable: the result keeps most of the frame. | HER AVATAR. HER VOICE. |
| 7 | 14.5–17.0 | Output A full frame again (the laptop screen fills to full bleed), the end line in small caps: **HEYGEN AVATAR 6 · AVAILABLE ON ADFLEX.AI**. | Fades to shot 1's first frame for the loop. | (the end line) |

Labels: Archivo uppercase, one per beat, bottom left ([corner-type-labels](../../../motion-styles/corner-type-labels.md)). Accent purple only on the Generate click and the result frame.

### Sound
No voice. The site file plays silent, and the music cut has music only (team, 2026-12-01: «ما في صوت رح يكون بس موسيقى فمش مهم اللغة»). The avatar still talks to camera, so only the lips need to read; no line or language to lock.

## Production plan and estimate (not approved, no credits spent)
| Step | Model | Credits (est.) |
|---|---|---|
| Lana + Maya character sheets, photoreal (team: «واقعيين», Seedream; there's no "5.5 Pro", so Seedream 5.5 at its top 2K tier) | seedream-5-5, 2K, 2 × 45 | 90 |
| Stills (first/last frames): cold open, glam photo (= output A), outputs B and C (edits of the glam photo), desk reveal, Maya reaction | gpt-image-2-6-sunburst, 6 × 70 | 420 |
| Six clips: outputs A, B, C (her avatar talking to camera), cold open, pull-back reveal (first → last frame), reaction | **MAGI-2**, 1080p, 5 s, `generate_audio: false`, 6 × 175 | 1,050 |
| Music, ~20 s, cut to 17 s | ElevenLabs Music v2.5 | ~40 |
| **Total** | | **~1,600** |

MAGI-2 (`magi_2`, live on prod, released 2026-11-24): 35 cr/s, 1080p only (no upscale needed), 4–30 s, 140 cr minimum, takes a first **and** last frame (it honours the end frame), up to 10 reference images, audio is a toggle.

Each step gets its own exact quote and a yes before it runs.

**Model choice (team, 2026-12-01):** the outputs don't need Avatar 6 («المهم الفكرة انو موجود»), so everything is made now with models already on prod; the team picked **MAGI-2** for every clip (2026-12-01). Only the 2 s UI beat (shot 2) needs Avatar 6 in the prod picker; if the deploy is late, drop it.

## Current cut
**Cut v4 (2026-12-02), Remotion, `build/remotion/`, 13.0 s, 24 fps, silent.** Built exactly to Script v2 above. `SILENT=1 bash render.sh v4` → `renders/avatar6-hero-v4.mp4`.

- Shot 3 is a punch-in (1.22 → 1.32) on S1 from 2.2 s, so she freezes 0.3 s into it; the clock races 8:52 → 8:59 (a minute every 0.12 s).
- Shot 4 is S1 from 3.2 s under blur 22 px, brightness 0.42, with the title centred (AdFlex logo, HEYGEN **AVATAR 6**, NOW ON ADFLEX).
- Every line of text: bottom left, 96–104 px, letter stagger 6 ms, in 0.04 s after the cut, scattered out before the next cut.
- Whip-pans at 2.6, 3.6, 4.6, 5.6 s; the pull-back at 6.6–7.2 s (51 %); D from 0.6 s; E from 1.0 s (double take 7.9–9.0 s).
- A on the laptop and full screen plays at 0.9× so its 5.2 s cover 7.3–13.0 s.
- Not done yet: music (quote first), webm for the site; the UI beat when Avatar 6 is on prod.

### Earlier cuts
- v3 (2026-12-01, 17.1 s): flash-forward hook, racing clock, whip-pans; shots 1.4–4.1 s. Team: «ما في سكربت واضح للقطات وكيف بتبلش وبطيئة» → Script v2 and v4.
- v2 (2026-12-01, 16.0 s): script transitions (hard-cut-blur-settle, style-swap, dive-through, card-to-fullbleed), accent-word captions. Team: «ما في انتقالات ولا في سناريو للمشكلة اصلا» → v3 adds the hook and the whips.
- v1 (2026-12-01, 16.0 s): plain typed labels, hard cuts, no full-bleed ending. Team: «وين السكربت والانتقالات والموشن… والنص وكيف يطلع هي عندك مراجع نقي واحد من هم».

## Credits
Quote first, get a yes to the amount, then log it here and update `cost_credits` in `brief.md`.
| Date | What | Credits | Approved by |
|---|---|---|---|
| 2026-12-01 | Lana + Maya character sheets (seedream-5-5 2K, devAdflex, ops `avatar6-dev-sheet-lana-v1`, `avatar6-dev-sheet-maya-v1`) | 90 | team: «اعملهم على ديف، آه 90» |
| 2026-12-01 | Six stills S1, A, D (+ Lana sheet, 3 × 56), B, C (edits of A, 2 × 56), E (edit of D + Maya sheet, 67); seedream-5-5 2K, devAdflex. Price with references is 56 / 67, not the 45 first quoted | 347 | team: «آه 347» |
| 2026-12-01 | Still fixes on seedream-5-5 2K, devAdflex: S1 v2, D v2, B v2, C v2 (4 × 56) + E v2 (D v2 + Maya sheet, 67) | 291 | team: «آه 291» |
| 2026-12-01 | S1 v3 (eyes on the phone, 56) + E v3 (Maya re-placed, 67); seedream-5-5 2K, devAdflex | 123 | team: «آه الثنتين بـ 123» |
| 2026-12-01 | Six clips S1, A, B, C, D, E (MAGI-2, image-to-video, 5 s 1080p, no audio, 6 × 175), devAdflex. Tool calls: S1 `mcp_direct_c186f334a8d9dcff8ca6eec6`, A `mcp_direct_9bc3126f5ffa92ab01868599`, B `mcp_direct_283880105bf5e14337eb745c`, C `mcp_direct_38eefe5fe6753847ef54de91`, D `mcp_direct_dffa84d87fd430224e5c154a`, E `mcp_direct_f86068262590a6bdd341b7a5` | 1,050 | team: «اعمل يلا» to «بولّد الـ 6 كليبات بـ 1,050؟» |
| 2026-12-01 | E v2 clip, a simpler prompt for Maya's double take (MAGI-2 5 s 1080p), devAdflex, record `6b0f32602d10a9a11add2ca4`, tool call `mcp_direct_7f979f0f031fcb1cfae3c72f` | 175 | team: «آه عيد E بـ 175» |

## Versions and feedback
- Script v1 (2026-12-01): first pitch, from the ElevenLabs × HeyGen Avatar 6 reel. Team: «عنا الفيتشر الي في الفيديو، المودل الاخير», so the hero is about Avatar 6 itself.

## Lessons
