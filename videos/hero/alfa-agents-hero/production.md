# ALFA: one message, a whole marketing team: production notes

## Script v11 (approved 2026-12-06: «تمام جيب الكوت», «yes، 56», «yes، 175», «تمام ALL MONTH»; built as cut v16): the result inside her world
Feedback on cut v15 (frame at 17 s, the morning phone): «هاد السكربت مكسور مع هاي اللقطة», then «نتيجة جوا العالم بدي». Why it breaks: since Script v9 the whole film lives in one lavender studio and there is no night any more, so the warm real room and «BY MORNING.» belong to a story that was cut; it also repeats the replies beat in another place. The phone shot goes; the result happens in the studio, in the same language as every other beat (the outputs float around her), so nothing has to be pinned on a moving phone (a hand-held generated phone drifts; only a locked-off Omni clip holds a screen to ±1 px, lessons/models.md).

| # | Time | Shot | Camera | Graphics | Into it / out of it |
|---|---|---|---|---|---|
| A6 | as v15 | The jump, LIVE. | as v15 | as v15 | unchanged |
| Replies | as v15 | as v15 | as v15 | REPLIES, DRAFTED. | **Out:** the three reply bubbles lift and fly up-right out of frame (0.3 s) as the frame washes from white to lavender |
| **R** | 16.5–19.2 (2.7 s, the phone's slot) | **Result.** The lavender studio, back where she jumped: she rises from the landing crouch, looks up at her post hanging in the air beside her, catches her breath and breaks into a big laugh, hair settling. | Medium-wide, low (chest height), **slow push-in** (the clip's own push, finished with a digital push) | Her post (sahar.studio, the crescent gift-box photo, «The crescent. Handmade in our studio.») drops in from the top beside her at her eyeline, the reply bubbles land under it as «3 replies drafted by ALFA · tap to send», likes count up 0 → 1,282 with a heart pop. Label: **1,282 / LIKES.** (accent on LIKES.) | **In:** the bubbles from Replies arrive into the card (object carry) |
| End | as v15 | as v15 | — | ALFA. lockup | The logo is already moving on the cut (as v15); loop unchanged |

New media (dev, S3 as identity ref, same set words as the A shots: lavender infinity cyc with depth, light falloff, faint haze, glossy floor reflecting her, cream knit):
- **R still** (seedream-5-5 2K 16:9, ~56): low medium-wide, she is rising from a crouch after a landing, one hand on her knee, looking up and to the right above the lens, open-mouthed breath, starting to smile (the still before the emotion, lessons/models.md); empty air on the right for the card.
- **R clip** (magi_2 i2v 5 s 1080p, ~175): «Slow push-in at chest height. She rises from the crouch, looks up at something floating beside her, catches her breath and breaks into a big laugh, hair settling. Natural, no exaggerated expressions.»

About **231 credits**; exact quote before generating.

**A5 label (team, 2026-12-06: «الجدولة مش بس ل 14 يوم»):** «SCHEDULED. 14 DAYS.» undersells it. In adflex-be `plan_content_calendar` plans 7, 14 or 30 days (default 30, `plan/plan-content-calendar.tool.ts`), and `schedule_post` schedules each post on any date. Proposed: «SCHEDULED. ALL MONTH.», and the floor calendar grows from 2 weeks (2×7 cells) to a month (5×7, dates 1–30, the rows past the frame edge fade), so the picture says the same as the label. Free (edit only). Still first, then the clip after the still is checked. The edit keeps 20.5 s and the 123 BPM grid (R takes the phone's 82 frames).

## Edit pass v14 (approved 2026-12-06, «yes، 42 كريدت»): transitions and sound
Feedback on cut v13: «الشوتات حلوة بس بدنا صوت ويمكن في شوتات لازم نزبط الانتقالات بينها نفسه وبين المشاهد». Checked frame by frame around every cut in v13:

| Cut | v13 | Problem | v14 |
|---|---|---|---|
| Composer → A1 | bloom to white | 6 frames of plain white | Shorten the white to 2–3 frames; A1 starts already moving |
| A1 → A2 | her body fills the lens | The site card and BRAND, stay on top of her blurred body | Fade the card and label out before she reaches the lens; darken and blur the last 3 frames (a real foreground wipe) |
| A2 → A3 | hard cut | Unmotivated: she lands running, then is suddenly kneeling | **Whip-pan cut** in her running direction (left → right), A3 lands mid-slide |
| A3 → A4 | whip | Works | Keep |
| A4 → A5 | hard cut | Spin to a top-down face with nothing joining them | **Spin blur**: the end of her spin smears (a rotational blur), A5 resolves out of it |
| A5 → A6 | hard cut | Overhead to floor level with no move | **Drop**: A5 shoots up out of frame with vertical blur, A6 falls in from above (the camera plunges from the ceiling to the floor) |
| A6 → replies | hard cut | Jarring: studio jump to the old white set | **Flare wash**: tilt up into the white ceiling light at the top of her jump, bloom to white, replies come out of the white |
| Replies → phone | 4-frame dissolve | Too fast for a jump to the morning | 10-frame dissolve with a warm light wash |
| Phone → end card | hard cut | Empty frames before the logo | The logo is already moving on the cut |

Sound (ElevenLabs sound effects v2, 6 credits each, 7 effects = **42 credits**), mixed under the music: fast whoosh (A2→A3, A3→A4, A4→A5), drop whoosh with a thud (A5→A6), rising whoosh with shimmer (composer→A1, A6→replies), impact hit (A1 foreground wipe), digital shatter (A2 site), four camera flashes (A3 ads), floor skid (A3 slide). The Send tap keeps `audio/click.wav`. Operation ids: whoosh `250a7227-6050-4bf1-9d4d-a755968dbb03`, drop `3e0ca5a0-c30e-4c3a-bfed-c08066ae9a4a`, rise `869911c4-e8cb-4874-9e64-71776a1868d9`, impact `666496e8-d1db-42e5-9b05-fe8f79dff43c`, shatter `f0877486-321a-4b1a-957d-b52fd25e6d81`, flashes `d06cf014-90b6-47b4-abaa-4ca7b333d235`, skid `ad91d10d-6fa9-4e4f-b5a8-859d58aa8d9f`.

## Script v10 (approved 2026-12-06 with the quotes: «yes، 336 كريدت», «yes، 1,050 كريدت»; built as cut v13): an action sequence, the cuts hidden in her moves
Feedback on cut v12: «اللقطات تبعت البنت وهي بتجري وبتتحرك زبالة جدا بدي اشي افضل», then «بدي الجري والانتقالات وحركات البنت نفسها يكون فيها اكشن». Why the v11 clips fail: locked-off wide camera, she is small in frame, her back is to the lens, the spin is a dot seen from straight above, and a cream outfit on a white void has no contrast or depth. The team asked for action, so this goes past the house "one bold transition" rule on purpose: every cut is carried by her body or the camera (motion-match-cut, foreground-wipe, whip-pan-cut), with speed ramps at the peaks.

Kept from v12: the intro, the composer, the replies, the phone and the end card. New set for every clip: a lavender infinity studio with depth (a deeper lavender cyc, light falloff, faint haze, a glossy floor that reflects her). Same woman and cream knit (stills made from S3 as the reference). The camera is the prompt's first sentence (MAGI-2 obeys it, lessons/models.md).

| # | Time | Her move | Camera | Cut into the next shot | Graphics |
|---|---|---|---|---|---|
| A1 | 1.2 s | Right after Send she bursts into a sprint **straight at the lens** | Low angle at waist height, dolly rolling back, then she outruns it and her body fills the lens | **Foreground wipe**: her shoulder blacks out the lens for 2 frames | BRAND, PULLED: her site flies at her |
| A2 | 1.8 s | Side-on sprint, then a big **leap** through her site card as it shatters | Side tracking dolly at her speed, long lens, a light panel streaking past in the foreground | **Speed ramp** at the top of the leap (0.25× for 0.4 s, then 2×) | The site shatters into the Brand Kit around her mid-air |
| A3 | 1.2 s | She lands into a **slide** on the glossy floor, spins round to face the camera | Low ground-level camera, she slides past it | **Whip-pan cut** off her turn | SHOTS: flashes like paparazzi, ads hang in the air |
| A4 | 1.2 s | A fast **spin** with her arms out, hair flying | A fast 180° orbit round her at chest height | **Motion match cut**: the spin carries into the next shot | STORIES. REELS. whip round her |
| A5 | 2 s | She looks up and jumps toward the lens | Starts close from above, then **cranes up fast** to top-down; her jump carries the camera up | Hard cut on the landing | SCHEDULED. 14 DAYS.: the calendar floor appears |
| A6 | 1.4 s | A huge **jump**, arms up, hair flying | Low angle from the floor, close, handheld tilt up | **Speed ramp** at the top (a near-freeze), then she drops out of frame → replies | LIVE.: posts shoot up past her |

Sound: a whoosh on every whip and wipe, an impact on the landing (gen_sound_effect, quoted separately), on the 123 BPM grid.

The movement section goes from 7.1 s to about 8.8 s; the film stays about 16 s. Cost: 6 stills × 56 (seedream-5-5 2K) + 6 clips × 175 (MAGI-2 5 s 1080p) = **1,386 credits**, plus the sound effects. Exact quote before generating. Stills first, so the angles get checked before any clip.

Quoted 2026-12-06 (dev, seedream-5-5 2K 16:9, S3 as identity ref): 6 stills × 56 = **336**. Operation ids: A1 sprint-at-lens `532d321c-9538-4b8b-a596-7dc1e60783b1`, A2 side sprint `0dc80fb8-ed62-4760-8f32-179dc9191511`, A3 slide `0c44035d-1b86-4b17-9452-ad355af783a9`, A4 spin `feed2472-0445-43c0-82ea-b84bb715b8e7`, A5 top-down face `a60044ec-10bb-4a25-b700-d2c4e46b4093`, A6 crouch-to-jump `9a0d4307-3bcf-4f46-977c-d70d354bdddf`.

Clips quoted 2026-12-06 (dev, magi_2 image-to-video 5 s 1080p 16:9, 175 each = **1,050**). Operation ids: A1 `8cee1f82-f89d-4ace-80ef-8592b55a5165`, A2 leap `9a513cc5-4cc5-49b6-98a1-be9b57e37ced`, A3b slide `526fc6ab-2384-48da-abec-6ab87493e4c7`, A4 spin-orbit `da1f82b2-7850-4657-a00c-6cbb5674e283`, A5 crane `f16df652-f7cf-4adf-88d1-f388c3793bd4`, A6 jump `a46553d6-b905-4022-be92-e9e78257dfef`.

## Script v9 (approved 2026-12-06: «تمام يلا ابنيه»; built as cut v12): one world from the first frame
Team on v11: «الهوك مش عاجبني خليه الفا زي ما كان وابطا شوية وبعدها خلي البنت هاي تكمل الشوتات بس بالاول السكربت حاسو مكسور».

**What broke:** the film started in a dark night room with a dark UI, then jumped into the bright lavender world. Two worlds and two looks in 4 seconds. The cold open added a third jump.

**The fix:** the cold open and the night room go. After the ALFA intro, we are in her world and stay there. She talks to ALFA right there, on a floating composer, and everything happens around her. The morning phone stays as the result in the real world.

About 15.2 s on the 123 BPM grid (14.63 frames a beat). The end card cuts in on the music's final hit. 0 credits: all of it is existing footage.

| # | Beats | Picture | Camera | Label | Source |
|---|---|---|---|---|---|
| 1 | 3 (1.5 s) | **ALFA intro, as in v9 but a bit slower.** Archivo ALFA rises, breathes open from condensed to wide, "by AdFlex" wipes in. The letters become windows onto **her in the lavender world**, looking around, and the camera pushes through the L into her. | push into the L | ALFA · by AdFlex | Stretch intro, the tap clip in the letters |
| 2 | 4 (2 s) | **She asks ALFA.** A light ALFA composer floats beside her at chest height. Her line types in: *"Launch my brand: sahar.studio"*. She taps Send with her finger (the clip's tap at 2.2 s), and a lavender ring bursts from the button. | slow push-in (the clip's own) | — | tap clip 0.3–2.5 s |
| 3 | 6 (2.9 s) | **She runs into it.** Her site breaks into her Brand Kit, then flashes leave her ads in the air. | runs with her | BRAND, PULLED. → SHOTS. | run clip |
| 4 | 2 (1 s) | **Stories and reels** rise around her as she bounces, excited | low wide | STORIES. REELS. | jump clip 0–1 s |
| 5 | 4 (2 s) | **She spins on the calendar floor,** and the posts drop into the 14 days | crane up to top-down | SCHEDULED. 14 DAYS. | spin clip |
| 6 | 2.5 (1.2 s) | **She jumps,** and the posts shoot up live | low wide | LIVE. | jump clip 1–2 s (the same take as beat 4, after the cutaway) |
| 7 | 2.5 (1.2 s) | Comments come in with ALFA's draft replies; she smiles | slow push | REPLIES, DRAFTED. | tap clip 3.3–5.2 s (the same set-up as beat 2: the film's bookend) |
| 8 | 4 (2 s) | Morning, her phone: the reel live, likes counting, "3 replies drafted by ALFA · tap to send" | slow push | BY MORNING. | phone.jpg |
| 9 | 3 (1.5 s) | End card on the final hit: AdFlex, ALFA, "Your marketing team, in one message.", Start at adflex.ai, "Works with the AI you already use" · Claude · ChatGPT · MCP | still | — | — |

## Script v8b (approved 2026-12-05: «اه» to the 615.5 quote; built as cut v11): faster, music, she runs and jumps, a new opening
Team on v10: «الحركة بدها تكون اسرع شوي وضيف موسيقى اخوي وخلي البنت تنط وتتحرك وتجري، واللقطة الاولى مملة كتير».

About 15 s, down from 17.9. Every beat is about 20 % shorter (1.1–1.5 s), and the cuts land on the music's beats.

| # | Was (v10) | Now | Camera | Source |
|---|---|---|---|---|
| 0 | — | **Flash-forward cold open** ([flash-forward-cold-open](../../../motion-styles/flash-forward-cold-open.md)), 1.2 s, on the music's first hits: the top of her jump (C5) → the calendar floor (C2) → the stories round her → a hard cut to the intro | each shot 6–10 frames, a punch-in on each cut | reuse + new C5 |
| 1–3 | The intro 1.2 s, then T1's slow over-the-shoulder typing (about 1.6 s), the composer | Intro 0.9 s → T1 only from the push into the screen (2.5×) → the composer at 2× → Send. Opening to Send in about 3.4 s, from 4.4 s | faster push, no slow part | reuse |
| 4–5 | She walks into ALFA (C1) | **She runs in (C1b)**: from behind she breaks into a run with a small skip-jump. The brand and the shots happen around her at running speed. | the camera runs with her | new C1b |
| 6 | Stories (C3) | Same, 1.1 s | — | reuse |
| 7 | Crane, she stands | **Crane, she spins with her arms wide (C2b)** while the posts drop into the calendar | fast crane up | new C2b |
| 8 | She taps → LIVE | She taps → **she jumps for joy (C5)**, full body, as the posts shoot up | low angle, wide | new still S4 + C5 |
| 9–11 | Replies, phone, end card | Same, tighter | — | reuse |

**Music:** 18 s instrumental electronic pop at 124 BPM, with a short filtered intro, the drop at about 2 s, a lift at about 9 s and a final hit on the end card (ElevenLabs Music v2.5). The cuts move onto its beats. Check the peak and the loudness after the mix.

**Credits (dev, quoted 2026-12-05):**

| Item | Credits |
|---|---|
| Music | 34.5 |
| Still S4 (front, full body, about to jump; seedream-5-5 2K, S3 as identity ref) | 56 |
| C1b run (Magi 2 from S1) | 175 |
| C2b spin (Magi 2 from S2) | 175 |
| C5 jump (Magi 2 from S4) | 175 |
| **Total** | **615.5** |

## Script v8 (approved 2026-12-05: «تمام يلا جيب الquote»; built as cut v10): she walks into ALFA, and ALFA does the job around her
Team on Script v7: «بدي سكربت شو الالفا بيعمل نفسه من الجدولة والشوتات والقصص هاي بمشاهد حركة سريعة وشخص مثلا بيفوت الفا بيصير انو بينشر المحتوى وبيعملو وبيسحب البراند». The video now shows **what ALFA does**. She literally walks into ALFA: a bright lavender space. Each job happens around her, at full scale, in fast motion. She is filmed on a plain light set and cut out with a local matte (`@remotion/video-matting`, 0 credits). The jobs are built in motion with her real outputs.

About 18 s, 30 fps. Each beat runs 1.4–1.8 s. Bold moment at 9.2 s (51 %): the crane up over the calendar floor.

| # | Time | Picture | Camera | Label | ALFA tool |
|---|---|---|---|---|---|
| 1 | 0–1.2 | ALFA Stretch intro, "by AdFlex" | push into the L | ALFA · by AdFlex | — |
| 2 | 1.2–2.6 | Night, at her laptop. In the composer she types `sahar.studio`: **"Launch my brand."** Send. | T1 push through the screen, then onto Send | — | — |
| 3 | 2.6–3.8 | **She walks into ALFA.** Send opens like a door of light. From behind, she steps through into a bright, empty lavender space. | tracks behind her at shoulder height, walking pace, ramped 1.5× | — | — |
| 4 | 3.8–5.4 | **Pulls the brand.** Her website comes at her as big tiles and breaks apart as she walks: the logo, colour swatches, fonts and products snap onto a wall beside her, and the wall becomes her Brand Kit. | the same tracking shot continues | BRAND, PULLED. | `scan_brand_url`, `update_brand_kit` |
| 5 | 5.4–7.0 | **Shots.** A ring of flashes pops around her. Each flash leaves a finished ad image (ad1–ad4) hanging in the air. | orbits 90° around her | SHOTS. | `gen_image` |
| 6 | 7.0–8.6 | **Stories & reels.** Tall 9:16 frames rise from the floor like doors. Stories flip in them, and the reel plays in one. She walks between them. | low angle, pushes forward between the frames | STORIES. REELS. | `gen_video`; story and reel formats |
| 7 | 8.6–10.4 | **Scheduling. Bold moment.** The camera cranes straight up. The floor is a giant 14-day calendar and she stands on one day. Posts drop into each day with times: MON 9:00, THU 18:30… | crane to top-down, fast then easing | SCHEDULED. 14 DAYS. | `plan_content_calendar`, `schedule_post` |
| 8 | 10.4–12.0 | **Publish.** She taps the air. The posts lift off the calendar and shoot up out of frame. | top-down, the camera follows them up | LIVE. | `publish_post` |
| 9 | 12.0–13.6 | **Replies.** Comment bubbles stream in around her, and a drafted reply appears under each one. She taps send on one. | medium on her face, slow push | REPLIES, DRAFTED. | `list_inbox_comments` (drafts; she sends) |
| 10 | 13.6–16.4 | **Result.** Morning, back at her desk, phone up. Her post is live, likes count up, and the stories ring sits on her avatar. She smiles. | slow push until the phone fills the frame | — | `get_post_insights` |
| 11 | 16.4–18.0 | End card: the AdFlex logo first, then "ALFA: your marketing team, in one message." Small: "Works with the AI you already use", with Claude · ChatGPT · MCP at equal weight. CTA: Start at adflex.ai | still | — | — |

**Reused:** the intro, T1, ad1–ad4, the reel and the composer.

**New footage** on dev, with the night still as the identity reference. Quote exactly before running.

| What | Cost |
|---|---|
| Stills (seedream-5-5 2K, ~56 each) | ~168 |
| Magi 2 clips (5 s 1080p, 175 each) | 525 |
| Optional phone clip | 175 |
| **Total** | **~693, or ~868 with the phone clip** |

Stills:
- S1: from behind, walking into a bright empty lavender-white studio.
- S2: top-down, standing in the middle of a plain light floor, looking up.
- S3: medium shot, she looks around amazed and reaches out to tap.

Clips:
- C1 from S1: a tracking walk; this one shot covers beats 3–5.
- C2 from S2: the crane up.
- C3 from S3: she looks around, taps and smiles.

## Script v7 (superseded by v8): stakes, bigger proof, a real payoff
Team on v9: «تمام السكربت والشوتات بحاجة تكون افضل واقوى». What was weak in v9:
1. **No stakes.** After the title she just types. Nothing says why tonight matters.
2. **ALFA's work reads small.** Floating CSS cards in a purple space look like motion graphics, not like output.
3. **No result.** The morning shot ends on her face. The hero rules want the real result in the last 3–5 s.
4. **A weak end card.** "ALFA · AVAILABLE ON ADFLEX.AI" breaks CLAUDE.md: AdFlex first, and it must say AdFlex works with the AI you already use.

The fix keeps the approved pieces (the Stretch intro, T1, T2, T3 and the crescent match) and rebuilds the rest. Every ALFA beat now shows **one real output, full frame**, under one label. The specific line and the deadline set up a payoff we actually show.

About 18.6 s at 30 fps. Bold moment at 9.3 s (50 %). Result 15.2–18.6 s.

| # | Time | Picture | Camera | Text | Source |
|---|---|---|---|---|---|
| 1 | 0–1.2 | ALFA Stretch intro, "by AdFlex" | push into the L | ALFA · by AdFlex | reuse |
| 2 | 1.2–2.4 | **Stakes.** ECU of her eyes, the laptop reflected in them, tired. | locked, slow creep in | 11:48 PM. / LAUNCH IS / TOMORROW. | eyes-clip 0–1.2 s, reuse |
| 3 | 2.4–4.0 | Over her shoulder, through the screen, onto the composer | T1's push | — | T1, reuse |
| 4 | 4.0–5.2 | She types: **"Launch my new collection by morning. Do everything."** Send. | slow drift, eased onto Send | — | Ask, new line (edit) |
| 5 | 5.2–6.2 | She stands and walks out. The laptop keeps glowing. | wide, locked | SHE LOGS OFF. / *ALFA logs on.* | leave-clip, reuse |
| 6 | 6.2–7.6 | Through the screen | T2's dolly | — | T2, reuse |
| 7 | 7.6–8.9 | **RESEARCH.** Three competitor feeds (invented, logo-free jewellery brands) fill the frame as tall columns scrolling fast. ALFA's purple box locks on what works in each one. | lateral track left to right, constant speed | RESEARCH | 3 new stills |
| 8 | 8.9–10.4 | **PLAN.** A 14-day calendar fills the frame edge to edge. Its cells fill with her ads in a 2-frame stagger. **Bold moment (9.3 s):** the camera dives into Thursday. | top-down, then the dive | PLAN · 14 DAYS | edit (ad1–ad4) |
| 9 | 10.4–11.8 | **CREATE.** Out of Thursday, her four ads hit full frame on the beat, 6 frames each. Then the reel opens full bleed and pushes into the crescent. | a punch per ad, then a push | CREATE | edit (ad1–ad4 and the reel) |
| 10 | 11.8–13.2 | Crescent match: the same pendant in her hands at the bench | ease back to her | YOU DO / THE CRAFT. | bench, reuse |
| 11 | 13.2–15.2 | Night to sunrise; she walks back in and sits | T3, locked | BY MORNING. | T3, reuse |
| 12 | 15.2–17.4 | **Result.** Morning, the phone up to camera. Her post is live on screen: the reel plays, likes count up, and a row says "3 replies drafted · tap to send". | slow push until the phone fills the frame | LIVE. | new clip from phone.jpg, with the screen pinned in the edit |
| 13 | 17.4–18.6 | End card on light lavender. AdFlex logo first, then "ALFA: your marketing team, in one message." Under it, small: "Works with the AI you already use" and Claude · ChatGPT · MCP at equal weight. CTA: Start at adflex.ai | still | — | edit |

Claims check (adflex-be `src/modules/alfa`):
- RESEARCH uses `scan_competitor_url` and `web_search`.
- PLAN uses `plan_content_calendar`.
- CREATE uses the gen tools.
- LIVE uses `schedule_post` and `publish_post`.
- Drafted replies use `list_inbox_comments`. ALFA drafts the replies and she sends them, which is why the row says "tap to send".

New credits (dev; get exact quotes before running):
- 3 competitor stills, seedream-5-5 1K 3:4: about 78 (26 each).
- 1 Magi 2 clip from phone.jpg, 5 s 1080p: 175. She holds the phone still, the screen stays plain white, and her smile grows.

About 253 in all. If we skip the clip, a slow push on the phone still costs 0, but it looks static.

## Script v1 (awaiting approval)
18 s, 1920×1080, 24 fps, silent, loops. Bold moment at 8.0 s (44 %). Result in the last 4 s. Labels in Archivo, uppercase, bottom-left, one per beat.

| # | Time | Picture | Camera / motion | Label |
|---|---|---|---|---|
| 1 | 0–1.8 | **Name.** Lavender ALFA background. Small AdFlex logo over a big **ALFA** (60 % of the width), a small-caps line under it. | Slow push-in. At 1.5 s the lockup lifts and the input bar rises from under it. | ALFA · *THE MARKETING AGENT* |
| 2 | 1.8–4.4 | **Input.** Night. She sits at her laptop in a dark studio, lit by the screen, city lights in the window. The ALFA composer (motion, over the existing recording), big in the centre third, types her line. | Medium shot over her shoulder, handheld, slow push. Hard cut at 3.4 s to an ECU of her eyes lit by the screen. Send: [pixel-square-burst](../../../transitions/pixel-square-burst.md). | — |
| 3 | 4.4–6.6 | **Research.** A giant status line: "Reading your competitors…". It snaps back to a job card with its rows typing in, 0.15 s apart (motion). | Whip in with blur, slow sideways drift ([status-line-zoom](../../../motion-styles/status-line-zoom.md)). | RESEARCH |
| 4 | 6.6–9.0 | **Plan.** "Planning 14 days…" → a 14-day calendar card (motion), filled with her real outputs. **Bold moment (8.0 s):** the camera dives through one day's card. | Dive-through, 0.8 s, the only bold move. | PLAN |
| 5 | 9.0–11.6 | **Create.** Out the other side: the real images and video ALFA made in the run, as a floating stack, one card expanding to full frame. | Slow drift; card-to-fullbleed. | CREATE |
| 6 | 11.6–14.0 | **Post & reply.** Schedule rows ticking ✓ (motion), then comments with ALFA's drafted replies waiting for her to send (motion). | Push-in on the rows; hard cut with blur settle. | POST & REPLY |
| 7 | 14.0–17.2 | **Result.** Back at her desk, **the exact framing of shot 2**, and night turns to morning ([render-reveal](../../../transitions/render-reveal.md)). She picks up her phone: her post in the feed, comments coming in. ECU on her smile. | Locked during the reveal, then handheld push to the phone screen. | — |
| 8 | 17.2–18 | End line in small caps: ALFA · AVAILABLE ON ADFLEX.AI. Fades to the lavender of shot 1 (loop). | — | — |

## Transitions v7 (approved 2026-12-05, «yes، 525 كريدت»): AI-generated transitions
Team on the Spectrum preview: «لا مش اوي في افضل من هيك», then chose AI-generated transitions. Each one is a Magi 2 shot from a first frame to a last frame: one continuous camera move between two shots, which the edit can't do. Quoted on dev, 175 each, 525 in all:
| # | Transition | First frame → last frame | Operation id |
|---|---|---|---|
| T1 | Over her shoulder → through the screen → the real ALFA composer | night still → `alfa.mp4` frame 0 (https://cdn-dev.adflex.ai/alfa/video-frame/2120755c-9562-42d8-9b73-ad83e87c0a02.png) | cc718b31-0503-46d1-a062-c4acbb9a145b |
| T2 | Empty desk → dolly through the laptop screen → a purple space (cut into ALFA's world) | leave-clip 3.6 s (https://cdn-dev.adflex.ai/alfa/video-frame/61e6027a-f686-48d1-b978-e5bb441314ae.png) → (none) | b5e8baf3-bb24-4fc9-b48d-aaa94b8f7c32 |
| T3 | Night → sunrise time-lapse, she walks back in and sits | leave-clip 3.6 s → morning still | ae7e731d-9793-41d5-9a8f-64e291793222 |

The flashes, streaks, fringe and whips come out of the edit. Inside ALFA's world the camera stays one continuous move.

## Script v6 (rejected 2026-12-05: «لا مش اوي»): v5's story, transitions from "Spectrum"
Team on v6: «المشكلة الي عنا ضايلة الانتقالات وسرعتها رخيصة، بدي تشوف ريفرنس وتاخد منه الانتقالات». Reference: CapCut × ARQ "Spectrum" (see [references/hero](../../../references/hero/README.md)). v6 hid every cut under a flash, streaks, a prism fringe or a whip, and rushed every dive with exponential speed. That is what reads as cheap. Spectrum lets the picture carry the cut. Preview of A and C/F below: `renders/previews/match-cuts.mp4`.

Rules for v7: no Streaks, Flash, fringe, whip or pixel burst. Camera moves are slow and steady (one ease, 1–2 s). Every cut matches a light or a shape at the same spot on screen. One pass through the light only, at the big moment.

| # | From → to | Transition (Spectrum) | Camera |
|---|---|---|---|
| 1 | Title → night push | **match on light:** the title's purple glow shrinks to a point where the laptop's screen sits in the push clip; cut on the light | the push clip's own move, at 1× (not 2×) |
| 2 | Push → composer | the screen fills the frame in the clip itself; a 0.2 s dissolve through the blue into the composer, which keeps drifting the same way | slow drift, then the punch onto Send |
| 3 | Composer → room | **match on light:** Send's glow grows; the UI drifts so Send sits where the laptop's screen will be; cut to the room on the light (preview A) | the room wide and steady while she gets up and leaves |
| 4 | Room → ALFA's world | **through the light (once):** a slow push into the screen, which over-exposes; about 0.15 s of white; the world comes out of the haze (preview A) | one slow push, INOUT |
| 5 | Research → Plan → ads | one continuous, steady camera (no rush). Thursday's cell holds ad1 → **match on shape:** cut to ad1 full frame at the same spot and size, then the camera eases back among the ads | constant speed |
| 6 | Reel → bench | **match on shape:** the crescent in the reel → the same crescent in her hands at the same spot and size, then the camera eases back to her (preview B) | ease back 1.3 s |
| 7 | Bench → ALFA's world | **match on light:** the pendant's glint (in the clip at 2.5 s) → the ALFA mark's glow on the Post card at the same spot | slow drift |
| 8 | World → morning room | the camera eases back out of the laptop's screen into the night room; then **night → morning through the light:** the screen's glow becomes the morning sun's haze (about 1 s), and she's back | steady |
| 9 | Morning → phone → end | hard cut on her look down at the phone; the end line | slow push |

Text stays 5a. The exit is calmer: a short drift and fade instead of the 3D fly-past.

## Script v5 (approved 2026-12-05 after the screen-dive preview, «عجبني»): Higgsfield motion and transitions
Team: «شوف كيف الحركة والمشاهد والانتقالات في فيديوهات هيجسفيلد بدنا اشي ع نفس الطريقة». Studied frame by frame (8–12 fps) in *Mind Fuel* (Higgsfield, 15 s) and *Gemini Omni 1.1 Flash is live* (77 s). What they do:
1. **The camera never stops.** Every shot has one strong move: a push, an orbit or a crane. Nothing is locked off, and moves carry across cuts.
2. **Transitions happen inside the picture, not between shots** (Mind Fuel 3.6–6.0 s and 9.6–11.2 s): the camera dives *into* something in the shot (a cracking face, the liquid in the bottle), it fills the frame as texture with a lens flare and a prism fringe, and the camera comes out of that texture into the next scene. No dissolves, no hard cuts at the big moments.
3. **The subject breaks out of the frame** (Omni 2.6–4.2 s): she jumps from the title card toward the lens, and the next scene *builds itself around her* (white studio → voxel blocks → Paris rooftop).
4. **Card → colour flood → full bleed** (Omni 19.3–20.5 s): a card on the canvas floods with the accent colour, pixel-blurs, then grows into the full-frame clip that is already playing.
5. **Text (style 5a) is typed in the scene, and the camera flies past it** into the next move.

Applied to ALFA: one continuous camera journey. Her world (the room) → into the laptop screen → ALFA's world (a deep purple space where the jobs float as 3D cards and the camera flies from one to the next) → out through the gold of the pendant into her bench → back through the screen → out into the room, now morning. Text 5a at each stop. 20 s, the bold move (the dive into the plan) at 9.6 s.

| # | Time | Picture | Camera move | Transition out (in the picture) | Text 5a |
|---|---|---|---|---|---|
| 1 | 0–1.2 | ALFA title on lavender | slow push | **flare-fly-in reversed:** the letters rush past the lens and we're in the room | — |
| 2 | 1.2–2.6 | Night, she types | **NEW clip: fast handheld push from behind her shoulder all the way into the laptop screen** | **dive into the screen:** the screen fills the frame, blue glow + flare + prism fringe | ONE / MESSAGE. · *that's all it takes.* |
| 3 | 2.6–4.4 | We come out *inside* the ALFA composer: her line types, Send | punch-in on Send | **shockwave in purple floods the frame** (colour flood, Omni 4) | — |
| 4 | 4.4–5.8 | Out of the purple: the wide room, she stands up and walks out (speed ramp) | locked, a kick on the cut | **dive back into the laptop she left** (the screen grows to full frame) | YOU LOG / OFF. · *ALFA logs on.* |
| 5 | 5.8–12.0 | **ALFA's world, one continuous camera move** (in-world oner): a deep purple space, the job cards float in 3D. The camera flies past the Research card → banks to the 14-day plan → **dives through Thursday (9.6 s)** → comes out among the 4 ads flying at the lens → the reel card floods and opens full bleed | one camera path, no cuts | **into the gold:** push into the pendant's glint, it flares to white-gold | READING YOUR / COMPETITORS. → PLANNING / 14 DAYS. → MAKING / YOUR ADS. |
| 6 | 12.0–13.6 | Out of the gold: the same pendant in her hands at the bench | **NEW clip: an orbit around her at the bench, 60–90°** | **whip pan** with streaks, back into ALFA's world | YOU DO / THE CRAFT. · *ALFA does the rest.* |
| 7 | 13.6–15.4 | ALFA's world: schedule rows ✓ and the draft replies as floating cards | the camera pulls back fast | **pull out through the laptop screen** into the room | SCHEDULING / YOUR POSTS. · *replies drafted for you.* |
| 8 | 15.4–19.2 | The room **builds itself in morning light around the laptop** (pixel/voxel build, Omni 3), she's back and smiles; push into her phone: the post, a heart | push in to the phone | the phone screen fills the frame → end | YOUR BRAND. / LIVE. · *by morning.* |
| 9 | 19.2–20.0 | End line, dip to black (loop) | — | — | ALFA · AVAILABLE ON ADFLEX.AI |

New footage: 2 Magi 2 clips (shot 2 push into the screen from the night still; shot 6 orbit from the bench still), about 350 credits on dev; quoted exactly before running. Everything else (ALFA's world in 3D, the dives, the floods, the build) is edit-only, 0 credits.

## Script v4 (superseded by v5: Higgsfield motion)
Text style chosen by the team: **5a**, from Higgsfield *Mind Fuel* («5»، «5a عجبني اكتر»). Previews: `renders/previews/text-5a.mp4` (chosen), `text-5b.mp4`; rejected: wrapped text behind her (`wrap-behind-her.mp4`), 3D letters in the room (`text-3d-in-scene.mp4`), and A/B/C (`text-styles-ABC.mp4`). Code: `StackType` in `build/remotion/src/StackType.tsx`.
- **Stack:** tall condensed white caps (Archivo wght 720, wdth 62, 150 px), stacked and left aligned, typed letter by letter at about 40 letters a second, crisp.
- **Accent:** one short line under the stack in Permanent Marker (Apache 2.0, `public/PermanentMarker-Regular.ttf`, a new font for this video), in the brand's small-sparkle pink (#F83AAE → #D453C2), typed right after the stack, tilted −3°.
- **Hold and exit:** about 1 s hold with a slow drift, then the stack tilts in 3D and the camera flies past it into the next shot.
- The text goes on the side away from the subject, over a soft dark pool.

The action from Script v3 stays: shockwave + flash + camera kick on Send, a speed ramp on her exit, whip pans with streaks between the jobs, a kick on each cut, the dive at 9.6 s (48 %), and the ads slamming in with a shake. The wrapped and 3D-letter text moves are dropped.

| # | Time | Picture | Stack | Accent (pink brush) |
|---|---|---|---|---|
| 1 | 0–1.4 | ALFA title | — | — |
| 2–3 | 1.4–3.0 | Night, she types → ECU eyes (the stack holds across the cut, on the right, away from her) | ONE / MESSAGE. | that's all it takes. |
| 4 | 3.0–5.0 | Her line typed into ALFA, Send | — (her line is the text) | — |
| 5 | 5.0–6.5 | She stands and walks out (speed ramp) | YOU LOG / OFF. | ALFA logs on. |
| 6 | 6.5–8.1 | Empty desk, the Research card flies in | READING / YOUR / COMPETITORS. | while you're away. |
| 7 | 8.1–10.5 | The 14-day plan, dive through Thursday | PLANNING / 14 DAYS. | every channel. |
| 8 | 10.5–12.5 | The ads slam in, the reel opens | MAKING / YOUR ADS. | images + a reel. |
| 9 | 12.5–14.0 | Her bench, the pendant | YOU DO / THE CRAFT. | ALFA does the rest. |
| 10 | 14.0–15.9 | Schedule rows ✓, draft replies | SCHEDULING / YOUR POSTS. | replies drafted for you. |
| 11 | 15.9–19.2 | Night → morning, she's back and smiles, the phone | YOUR BRAND. / LIVE. | by morning. |
| 12 | 19.2–20.0 | End line | ALFA · AVAILABLE ON ADFLEX.AI | — |

## Script v3 (superseded by v4: text style changed to 5a)
Team: «A مع الأكشن كله … بدي طريقة اقوى لعرض النص شوف كيف فيديوهات هيجسفيلد». Text style A (condensed white caps + one wide word in the gradient), plus three Higgsfield text moves studied frame by frame in *Gemini Omni 1.1 Flash* (11.6–12.2 s, 27 s, 61 s) and *Mind Fuel* (1–3.5 s, 9.5 s):
1. **Wrapped text behind her** ([text-behind-subject](../../../motion-styles/text-behind-subject.md), wrapped variant): huge caps on an invisible cylinder around her, in the sparkle gradient (#C95AC5 → #55AAFF), smearing in from opposite sides; her body covers the middle letters. The matte comes from `@remotion/video-matting` (MODNet) run locally on the RTX 3060: 0 credits.
2. **Type in 3D space, camera flies through it** (Mind Fuel 9.5 s): each job line sits in perspective in the shot, and at the cut the camera rushes past it, the letters blowing past the lens with blur. That's the exit of every job line.
3. **Stacked caps + accent** (style A): white condensed caps slam up out of a mask with motion blur, and the key word lands wide in the purple gradient.

Action on every beat: handheld drift, a camera kick on each cut, whip pans with streaks between jobs, a speed ramp on her exit, and shockwave + flash on Send. 20.0 s, 600 frames at 30 fps. The bold move (the dive) is at 9.6 s (48 %).

| # | Time | Picture | Camera / motion | Text (on screen) |
|---|---|---|---|---|
| 1 | 0–1.4 | ALFA title | as v5 | ALFA by AdFlex |
| 2 | 1.4–2.4 | Night, she types | handheld push over the shoulder | ONE / **MESSAGE.** (A) |
| 3 | 2.4–3.0 | ECU eyes | locked, slow push, hard cut | — |
| 4 | 3.0–5.0 | Her line typed into ALFA, Send | punch-in on Send, **shockwave + flash + camera kick** | her line (as v5) |
| 5 | 5.0–6.5 | She stands and walks out; the laptop keeps glowing | locked wide, **speed ramp** (fast → slow as she exits) | **YOU LOG OFF.** wrapped huge *behind her*: she walks out across the word (1) |
| 6 | 6.5–8.1 | ALFA alone: over the empty desk, a Research card flies in in 3D beside the laptop | whip in, slow push to the laptop | READING YOUR / **COMPETITORS** (3), exit: fly-through (2) |
| 7 | 8.1–10.5 | The 14-day plan grid in 3D over the room; **dive through Thursday at 9.6 s** | whip, then the dive (the one bold move) | PLANNING / **14 DAYS** (3) |
| 8 | 10.5–12.5 | Out of the dive: the 4 ads slam in as 3D cards with blur and a shake on each landing, the reel opens to full bleed | drift, kick per card | MAKING YOUR / **ADS** (3) |
| 9 | 12.5–14.0 | Match cut: the pendant in her hands at her bench, the laptop glowing far behind | low side angle, slow push | **YOU DO THE CRAFT.** wrapped behind her head (1) |
| 10 | 14.0–15.9 | Over the empty desk: 4 schedule rows tick ✓, then 2 comments with ALFA's **draft** replies | whip in, push on the rows | SCHEDULING / **YOUR POSTS** (3), fly-through exit (2) |
| 11 | 15.9–19.2 | Empty desk at night → light sweep → morning, she's back and smiles → her post on the phone, heart pop | locked during the sweep, then the phone shot | YOUR BRAND, / **LIVE.** (3) |
| 12 | 19.2–20.0 | End line, dip to black (loop) | — | ALFA · AVAILABLE ON ADFLEX.AI |

Honest wording: ALFA schedules posts (`schedule_post`) and drafts replies (`list_inbox_comments`); she sends them, so the text says "SCHEDULING", and the reply bubbles keep the DRAFT tag.

## Script v2 (approved 2026-12-05: «yes، 406 كريدت»)
Team feedback on v4: «مفروض بعدا ما بعتت لالفا قامت البنت وراحت مكان تاني وخلصت». After she sends, she gets up and leaves; ALFA does the work without her. Where she goes: her jeweller's bench. She does the craft, ALFA does the marketing. About 20.0 s (599 frames at 30 fps). The dive stays at 9.9 s (50 %).

| # | Time | Picture | Camera / motion | Source |
|---|---|---|---|---|
| 1 | 0–1.4 | ALFA title | slow push | motion (as v4) |
| 2 | 1.4–2.6 | Night, she types | over the shoulder, handheld push | night clip (as v4) |
| 3 | 2.6–3.3 | ECU eyes reading | locked, slow push | eyes clip (as v4) |
| 4 | 3.3–5.4 | Her line typed into ALFA, Send + pixel burst | punch-in on Send | motion (as v4) |
| 5 | 5.4–6.6 | **NEW.** Hard cut back to the wide: she pushes the chair back, stands and walks out of frame. The laptop keeps glowing on the empty desk. | the same over-the-shoulder framing, locked | Magi clip from the night still (175) |
| 6 | 6.6–8.5 | Research: status line → job card | status-line-zoom | motion (trimmed) |
| 7 | 8.5–10.9 | Plan: 14 days, dive through Thursday at 9.9 s | dive-through | motion |
| 8 | 10.9–13.1 | Create: the stack, the reel opens full bleed on the crescent pendant | card-to-fullbleed | reel clip |
| 9 | 13.1–14.3 | **NEW.** Match cut from the reel's pendant to the same pendant in her hands at her jeweller's bench across the studio, night, under a warm task lamp. The laptop glows out of focus far behind her: still working. | low side angle, slow push on her hands | new still (Seedream 5.5, identity ref, 56) + Magi clip (175) |
| 10 | 14.3–16.3 | Post & reply: schedule rows ✓, drafted replies | push-in | motion (trimmed) |
| 11 | 16.3–19.2 | The empty desk at night → light sweep → morning, she's back in the chair, leans back and smiles; then her post on the phone | locked, then the phone shot | last frame of shot 5 + morning clip (as v4) |
| 12 | 19.2–20.0 | End line, dip to black (loop) | — | motion |

New credits: 175 + 56 + 175 = **406** (dev).

### Her line (the spine of the video)
Proposed: **"Launch my brand this week. Do everything."**

### How the UI is made (team, 2026-12-05: «ما بدي تسجيل حقيقي»)
No new ALFA recording. Built the way [workflow-hero](../workflow-hero/production.md) did it, in Remotion motion:
- **The input (shot 2):** the ALFA composer from workflow-hero's existing recording (`alfa.mp4`, sidebar and name already painted out), with the recorded text covered and her line typed over it in motion with the purple wake (`scenes/Ask.tsx` pattern), then the Send punch-in ([ui-punch-in-cut](../../../transitions/ui-punch-in-cut.md)).
- **ALFA working (shots 3–6):** motion-graphics status lines and job cards in ALFA's look (status-line-zoom, as in workflow-hero `scenes/Plan.tsx`, which starts from `alfa-plan.mp4`). The words come from ALFA's real tool list (see brief.md), so nothing claims a job ALFA can't do.
- **The outputs (shots 5–7):** real AdFlex generations for her invented brand (images, one video, the post in a feed), made through the AdFlex MCP. Those, and her footage, are the only paid steps.

## What has to exist before the edit
1. **Her** (new cast, striking; character sheet once approved): stills of night and morning at the same framing (shots 2 and 7), the ECU of her eyes, the phone close-up; then 3–4 short clips (night over-the-shoulder, eyes ECU, morning phone pickup, smile).
2. **Her brand's outputs:** about 4 ad images and 1 short video, invented and logo-free.
3. Credits are quoted per stage and spent only after a yes to the amount.

## Decisions (2026-12-05, team: «انت اعمل كل شي»)
- Her brand: **SAHAR**, handmade gold jewellery; she is the designer. (Sahar = the last hour before dawn, which fits night → morning.)
- The composer stays the real dark recording, as in workflow-hero.

## Open questions
2. Which page is this for, and does it replace [alfa-hero](../alfa-hero/brief.md)?
3. The composer in `alfa.mp4` is the dark dev UI. Keep it dark (matches workflow-hero), or rebuild it in ALFA's light lavender theme in motion?
4. Is a long cut (~40 s, music, closer to dots) wanted later? The hero rules say to plan both together.

## Current cut
**Animatic v1** (`renders/alfa-agents-hero-animatic-v1.mp4`, 18.0 s, 1920×1080, 30 fps, silent, 0 credits). Built in `build/remotion/` (`src/scenes.tsx`, `src/kit.tsx`, timeline in `src/Video.tsx`):
- 0–1.4 s ALFA title (alfa-brand-type `AlfaTitle`); 1.4–2.0 s her night shot (placeholder); 2.0–4.4 s her line typed over the real composer (`alfa.mp4` frame 0 from workflow-hero; greeting privacy box and the recorded image attachment painted over), punch onto Send + pixel burst.
- 4.4–6.6 s Research, 6.6–9.0 s Plan (14-day grid, dive through Thursday's cell from 8.0 s), 9.0–11.6 s Create (stack of 5 outputs, the reel opens to full frame), 11.6–14.0 s Post (4 scheduled rows) then comments with ALFA's draft replies and a Send button for her, 14.0–17.2 s night → morning light sweep at the same framing, then her post on a phone, 17.2–18 s end line and a dip to black (the title fades up from black: loop).
- Placeholders still in: her shots (2, 7, phone), the brand's outputs (5), the post image. The likes count is a placeholder; only real numbers go in the final.

### Animatic v3 (2026-12-05)
`renders/alfa-agents-hero-animatic-v3.mp4`, 18.0 s. Real stills now in: night (shots 2a and 7), eyes ECU (2a', 54–68), morning at the same framing (7, light sweep 428–448), the phone shot with her post pinned onto the blank screen (`quadMatrix` in `kit.tsx`, 466–516), and the 4 SAHAR ads (Create stack, Thursday cell, the post). Still a placeholder: the reel card in Create.

### Cut v4 (2026-12-05)
`renders/alfa-agents-hero-v4.mp4`, 19.0 s (571 frames), silent (−70 LUFS). The 4 Magi clips replace the stills: night typing (2a, now 1.2 s), eyes ECU (2a', 0.7 s), the morning smile under the light sweep (7, the phone comes 6 frames later), and the SAHAR reel in the Create stack and at full bleed. Everything after the eyes moved 31 frames; the dive is at 9.0 s (47 %). No placeholders left. The phone shot stays a still so the screen composite stays aligned.

### Cut v5 (2026-12-05, Script v2)
`renders/alfa-agents-hero-v5.mp4`, 20.0 s (600 frames), silent. After Send she gets up and walks out (new Magi clip at 1.7×). ALFA works alone through Research, Plan and Create. A match cut from the reel's pendant goes to her at her bench, with the laptop glowing far behind. Post & reply follows. The empty desk at night sweeps to morning, she's back in the chair smiling, then the phone. To fit 20 s: Research 60 frames, Create 66 (the reel opens at 38), Post 62, Result 87 (phone at 44).

### Script v14: a stronger script with VO (2026-12-07, approved «yes، 36.5»; built as cut v18)
The team on Script v13: «لا بدي سكربت اقوى» (/viral-hooks). v13's VO read as a feature list, with no stakes and no rising tension. v14 opens on a pain point with numbers (hook #1 of 7) and closes each split on one word.
- VO: "No agency. No team. One hour to launch a brand. Clock starts… now. Minute two: ALFA's already read her whole site. Brand kit? Done. Four ads. Shot. Reels? Cut. Thirty days of posts. Planned. Nine minutes left… and she's live! Comments? Replies drafted before she's even looked. Done. Eight minutes early. That used to take a whole team. AdFlex ALFA. Your marketing team, in one message."
- The numbers match the screen: 4 ads on the board, 30 days (the `plan_content_calendar` default), 09:12 → 08:47 = "eight minutes early". "One hour" and "used to take a whole team" are story claims; the team should confirm them before a public version.
- An A/B alternative, not built: hook #4, opening on A6 frozen at 09:12 left, then a rewind.

### Cut v22 (2026-12-07: preview22 with 2-beat fast shots)
The team on preview22: «خليها beatين وابنيها كاملة».
- `renders/alfa-agents-hero-v22.mp4`: **16.8 s**, −15.8 LUFS, −2.7 dBFS. 0 credits.
- Reels, month, live and replies are now 2 beats each (about 1 s), each cut on a kick. Month ends on A5's plunge, and live comes up out of it (a drop SFX, no punch).
- R and the end card are 3 beats later. The song's final hit (track 780) still lands on the card becoming the button (comp 460).

### Preview v22 (2026-12-07: v17 + acceleration + the message comes back)
The team on v17: «بدنا ع نفس الفيرجن هادا نشوف فكرة او تعديل او ترتيب الو», then picked ideas 1 + 2 («yes، اعمل الـ preview لـ 1 + 2»).
- `build/remotion/src/v22.tsx` (`Video22`), `renders/alfa-agents-hero-preview22.mp4`: **15.4 s** (v17: 19.3), −15.7 LUFS, −1.7 dBFS. 0 credits.
- 0–8.1 s: v17 unchanged (ALFA, the composer, site, brand kit, ads).
- The acceleration, each cut on a kick, with a one-word label instead of «Verb your X»:
  - «Reels.» (2 beats, in on A3's whip).
  - Then smash cuts of 1 beat each, with a white flash, a scale punch and a louder impact each time: «All month.» (A5 top-down), «Live.» (A6 at the top of the jump), «Replies.».
- A hard cut into R, slowed (0.92×). Likes count to 1,282, and the post shrinks to make room.
- Her composer card from the opening flies back in under the post: «That's all / she typed.».
- The scene whitens to the end card. The card glides to the centre and shrinks into «Start at adflex.ai» on the song's final hit, with the Send click.
- Fixed from v17: «Plans your whole month» over the calendar text, and the flying posts over «Posts it».
- `End10` (v11) takes `cta` and `bg`. The defaults keep the older cuts the same.

### Cut v21 (2026-12-07: the big ALFA word first again)
The team on v20: «خلي الفيديو ببلش بكلمة الفا كبيرة زي ما كان والتحدي بعدها ونفس الاشي من بعد ما تكتب الرسالة».
- `build/remotion/src/v21.tsx` (`Video21`), `renders/alfa-agents-hero-v21.mp4`: **30.4 s**, −16.0 LUFS, −1.9 dBFS. 0 credits.
- 0–2.0 s (4 beats): v17's ALFA intro. The word slams in on the first kick, and its letters show four peaks (A2 split, A3 laugh, A6 arms up, A5 at the lens). Then the camera pushes through the L. SFX: impact on the slam, a rise into the push.
- From 2.0 s: v20 unchanged, 4 beats later. 60:00 slams on the kick with «No agency. No team.», then the board, the composer, Send on the kick and the rest.
- Music: `music19.wav` (one bar repeated at a kick), so the song's final hit (828.5) still lands on the end card (829). The video ends with the song.

### Cut v20 (2026-12-07: no VO, the song carries it)
The team on v19: «ما بدي صوت يخو بس اغنيه وانتقالات».
- `build/remotion/src/v20.tsx` (`Video20`), `renders/alfa-agents-hero-v20.mp4`: **28.5 s**, −16.0 LUFS, −2.5 dBFS. 0 credits.
- No VO: the music plays as delivered (`music.mp3`, no repeated bars), from its start, at 0.55.
  - The kicks fall on 1 + n·BEAT. Send lands on the kick at B(8).
  - The song's final hit (frame 770) lands on the end card, and the video ends with the song.
- The script's lines stay as on-screen text in the caption band, one word group per beat: «No agency. No team.» … «Brand kit? Done.» … «Done. 8 minutes early.» … «That used to take a whole team.».
- The transitions, the clock and the board are as in v19.
- The VO take (36.5 cr) is not used. It stays in assets.md if the team wants a VO version later.

### Cut v19 (2026-12-07: shorter, captions raised)
The team on v18: «ارفع الكابشن والفيديو طويل حاول تقصره شوية».
- `build/remotion/src/v19.tsx` (`Video19`), `renders/alfa-agents-hero-v19.mp4`: **31.5 s** (was 35.7), −16.0 LUFS, −2.6 dBFS. 0 credits.
- **Shorter:**
  - The VO plays 8 % faster with the pitch kept (`vo19.wav`, atempo 1.08 in `make_music.sh`).
  - Two phrases are dropped: «Minute two:» and «Comments?».
  - The splits are 2–3 beats (were 3).
  - The music repeats 1 bar instead of 3 (`music19.wav`), so the final hit still lands on the end card (frame 829).
  - The empty-board split stays, because the VO sets the opening's length («No agency. No team. One hour to launch a brand. Clock starts… now.» runs about 5 s).
- **Captions** moved up to 120 px from the bottom. The split's panels are shorter (790 px tall, ending at y 850), so the caption band sits under them and covers nothing.

### Cut v18 (2026-12-07: Script v14)
- `build/remotion/src/v18.tsx` (`Video18`), `renders/alfa-agents-hero-v18.mp4`: 35.7 s, −16.0 LUFS, −2.7 dBFS.
- 16:9 with VO and captions. This is the ad and social cut; the silent website hero stays at cut v17.
- **Rhythm:** each split runs 3 beats, then an action shot of about 4 beats.
- **Joins:**
  - 60:00 flies into the split's clock panel.
  - The split whips out onto the composer, where a ticking chip starts on «now».
  - The panels slam in.
  - The split dives into the slot being built (into the brand kit, the month and Live).
  - A shot's whip-out runs into the next split's whip-in.
  - A spin runs into a spinning split.
  - A drop runs into a split that rises from below and leaves upward.
- **Board:** the slot being built turns ✓ on its VO word. On «Done.» the clock stops at 08:47 with ✓ LAUNCHED.
- **Captions** are burned in, one group at a time, with the closing word in lavender. The v17 labels are off (the `LabelsOn` context in v17).
- **Sound:**
  - The VO is one take, cut into 23 phrases placed on the cuts.
  - The music is `music18.wav`, made by `make_music.sh`: 3 bars repeated at a kick, so the final hit lands on the end card on «AdFlex ALFA».
  - The music ducks about 9 dB under each VO phrase.
  - The clock ticks once a beat (`tick.wav`, made in `render.sh`).
- 36.5 credits (the VO).

### Script v13: the one-hour launch (2026-12-07, approved «yes»; preview built, VO not generated yet)
The team asked for a hype voice and a tidy rhythm, a launch inside one hour from the start of the script, a split screen with the clock and the brand coming together, and regular returns to the clock («بدي صوت حماسي وايقاع مرتب ... الاطلاق يكون خلال ساعة ... تقسم الشاشة للعداد ... كل شوية ترجع للساعة»). Then they asked for bold transitions («انتقالات فاقدة», read as فاقعة).
- **Rhythm:** a 2-beat split (the clock on the left on ink, the launch board on the right) alternates with a 4-beat action shot. Each split rolls the clock down to its time (60:00 → 52:10 → 41:30 → 33:05 → 21:40 → 09:12 → stop at 08:47 ✓ LAUNCHED). It ticks one second a beat, and one more slot on the board is done.
- **The clock times are a story device**, not measured ALFA times. Check with the team before the public version says "in one hour".
- **VO** (ElevenLabs v4, English, hype; quoted at 26.5 cr, not generated): "One hour. One brand. Go! One message to ALFA. It reads her site. Builds the brand kit. Shoots the ads. Cuts the reels. Plans the whole month. And posts it. Live! Comments? Replies, drafted. Brand launched. With time to spare. AdFlex ALFA. Your marketing team, in one message."
- **Joins:**
  - The opening clock flies into a ticking chip beside the composer.
  - A1's lens wipe leads to the panels slamming in.
  - The split dives into the slot being built, and the next shot opens out of it.
  - A shot's whip-out runs into the next split's whip-in.
- **Preview:** `src/v18.tsx` (`Preview18`, 11.2 s: opening → split 3) → `renders/alfa-agents-hero-preview18.mp4`, −15.7 LUFS, −2.4 dBFS. 0 credits. The tick is made locally in `render.sh`.
- The full cut runs about 25.5 s, which is over the hero's 12–20 s.

### Script v12: the on-screen script (2026-12-07, approved «كمل»; built as cut v17)
The team on the opening preview: «ما في سكربت اصلا في الفيديو». The labels were loose words, so each shot now finishes one sentence: ALFA does a whole team's jobs from one message. The text is on screen only, because the hero plays muted. Claims checked against ALFA's tools in adflex-be: `scan_brand_url`, `update_brand_kit`, `gen_image`, `gen_video`, `plan_content_calendar`, `publish_post` and `schedule_post`. ALFA reads comments (`list_inbox_comments`) but has no tool that sends a reply, so the line is "drafts", not "answers".

| Beat | Time | Shot | Line (last line in the accent) |
|---|---|---|---|
| 0 | 0–1.2 s | ALFA, the peaks in its letters | ALFA · by AdFlex · YOUR AI **MARKETING TEAM** |
| 1 | 1.2–2.2 s | composer, Send | ONE / **MESSAGE.** |
| 2 | 2.2–4.2 s | A1 sprint at the lens | IT READS / **YOUR SITE.** |
| 3 | 4.2–6.3 s | A2 split leap, Brand Kit | BUILDS YOUR / **BRAND KIT.** |
| 4 | 6.3–8.0 s | A3 knee slide, ad flashes | SHOOTS / **YOUR ADS.** |
| 5 | 8.0–9.5 s | A4 spin, stories and reels | MAKES YOUR / **REELS.** |
| 6 | 9.5–11.9 s | A5 crane, month calendar | PLANS YOUR / **WHOLE MONTH.** |
| 7 | 11.9–13.7 s | A6 jump, posts go live | POSTS IT / **LIVE.** |
| 8 | 13.7–15.4 s | replies | DRAFTS / **REPLIES.** |
| 9 | 15.4–17.8 s | R, her post at 1,282 likes | YOU SENT / **ONE MESSAGE.** (bottom right, under the card) |
| 10 | 17.8–19.3 s | end card (unchanged) | ALFA. · Your marketing team, in one message. · Works with the AI you already use |

### Cut v17 (2026-12-07: Opening v17 + Script v12)
- `build/remotion/src/v17.tsx` (`Video17`), `renders/alfa-agents-hero-v17.mp4`: 19.27 s, −16.0 LUFS, −2.2 dBFS peak. 0 credits.
- Changes to shared code, with defaults that keep the older cuts the same:
  - `Replies` (v11) takes `label`.
  - `Composer` (v12) takes `bloomAt`.
  - `Tm` (IntroLight) takes `zoom`.
- «Drafts your replies.» and «You sent one message.» first sat behind her hair. The first is now «Drafts / replies.», and the second moved to the bottom right under the post card.

### Opening v17 (2026-12-06, preview; team: «بدي سكربت ولقطة افتتاحية سريعة وقوية في نفس الوقت», picked option A)
- Code: `build/remotion/src/v17.tsx` (`Video17`; the preview is `Open17`, its first 4 s). 0 credits, footage already in the film.
- Plan: ALFA slams in on the first kick (frame 0, impact SFX). The word is 1.4× bigger than v16's, about 76 % of the frame. Its letters turn into windows at 0.2 s and show four peaks from the film, one per half-beat: the A2 split leap, her laugh from A3 in the L, her face from A6 with arms up in the F, and her face at the lens from A5. Then a push through the L (1.17–1.47 s) onto the composer while «sahar.studio» finishes typing. Send lands on the kick at 1.97 s, and the cut to A1 comes at 2.2 s (it was at 3.4 s).
- The music is still anchored on the end card, so A1 and everything after it keep their place in the track. Opening kicks: frames 1, 15, 30, 44 and 59 (MUSIC_FROM 247).
- Kept the light page instead of the black in the proposed script (one world from the first frame, Cut v12).
- Render: `renders/alfa-agents-hero-open17-preview.mp4` (4 s).

### Cut v16 (2026-12-06, Script v11: the result inside her world, «All month.»)
`renders/alfa-agents-hero-v16.mp4`, 20.5 s, composition `Video16` (`src/v16.tsx`): −16.1 LUFS, true peak −2.6 dBTP. Cut v15 with two changes:
- **R replaces the morning phone.** `r-clip.mp4` (MAGI-2 from the R still), source 1.8–4.9 s at ≈1.13×, under a 10-frame dissolve from the replies. Her post card (sahar.studio, ad3 gift box, ● LIVE) drops into the air right of her head; the three reply bubbles fly from where Replies left them into its «3 replies drafted by ALFA · tap to send» row; likes count 0 → 1,282 with a heart pop as she breaks into the laugh; label «1,282 / LIKES.» top left over the light wall. The clip's push-in also arcs her from the left third to the centre, so the card sits at x 1240 and the label went top left (bottom left it sat on her dark hair and the «2» vanished).
- **A5: «SCHEDULED. / ALL MONTH.»** over a month on the floor (`MonthCalendar`: 5 weeks from Monday the 1st, she stands in Thursday the 11th, most days carry a post, scaled to 0.6 so four weeks show and the fifth runs off the frame).

### Cut v15 (2026-12-06, slower so the labels can be read)
`renders/alfa-agents-hero-v15.mp4`, 20.5 s (614 frames), composition `Video15` (`src/v15.tsx`): −16.1 LUFS, true peak −2.6 dBTP. Cut v14 with every shot after the composer one beat (about 15 frames) longer, so the cuts stay on the 123 BPM grid and the music's final hit still lands on the end card. The clips play slower: A1 1.45× → 1.1×, A3 1.7× → 1.3×, A4 2.1× → 1.5×, A5 1.9× → 1.5×. A2's sprint and drop slow down but the leap's top stays at 0.5× (slower judders on a 25 fps clip). A6 hangs longer at the top (source 1.7–2.4 s at 0.58×). Each label now stays on screen about 1.3–1.9 s (v14: 0.8–1.4 s). A3's four flashes are 6 frames apart (v14: 4); the effects follow the cuts.

### Cut v14 (2026-12-06, Edit pass v14: transitions and sound)
`renders/alfa-agents-hero-v14.mp4`, 16.6 s (497 frames), composition `Video14` (`src/v14.tsx`, sound in `src/sfx14.tsx`), with music and effects: −15.9 LUFS, true peak −3.5 dBTP (the first mix hit −0.6 dBTP on the click, flashes and drop; those three were turned down). Same shots as v13; every cut now has a move:
- composer → A1: the composer's bloom stops at 0.7 white and A1 comes out of it (rise whoosh).
- A1 → A2: her body fills the lens, the frame blurs and darkens, A2 comes out of the blur (impact on the cut).
- A2 → A3, A3 → A4: horizontal whips with a 5-frame overlap, so there is never an empty frame (fast whoosh each).
- A4 → A5: spin blur out of A4 (rotate, push, blur), counter-spin into A5 (fast whoosh).
- A5 → A6: the camera plunges (vertical whip) and A6 arrives still falling (drop with a thud).
- A6 → replies: tilt up into the ceiling light, wash to white, replies come out of the white (rise whoosh).
- replies → phone: a 10-frame dissolve with a warm morning light over it.
- Effects on the action: digital shatter at A2's shatter, one camera flash per ad in A3 (the flashes now start after the whip in has settled), floor skid under the knee slide, `click.wav` on the Send tap.
- The generated "whoosh" came back near-silent (one click, then −86 dB). The fast whooshes are the "rise" at 1.7× instead; nothing was regenerated.

### Cut v13 (2026-12-06, Script v10: the action sequence)
`renders/alfa-agents-hero-v13.mp4`, 16.7 s (500 frames), composition `Video13` (`src/v13.tsx`), with music: −15.6 LUFS, peak −3.3 dBFS. Intro, composer, replies, phone and end card as v12. The six new MAGI-2 clips (A1–A6, assets.md) replace run, spin and jump; each is matted locally.
- 102–146 A1: she sprints at the lens (source 3.0–5.1 s at 1.45×), her site comes at us behind her and brand pieces fly off it past the camera; her body fills the lens at the end (foreground wipe), and A2 lands on a short white flash.
- 146–197 A2: side sprint (2.33×), the split leap slowed to 0.55× at the top, the drop at 1.85×. Her site hangs in her path, shatters as she reaches it and the Brand Kit builds on the right. BRAND, / PULLED.
- 197–234 A3: knee slide and twist at 1.95×, flashes leave four ads in the air (SHOTS.), whip out over A4 (5-frame overlap; A4 renders under A3).
- 229–263 A4: the spin with the orbiting camera at 2.1×; four stories/reels orbit her, passing behind and in front of her matte. STORIES. / REELS.
- 263–321 A5: she jumps at the lens, the camera cranes up to top-down (1.86×). The calendar floor (multiplied) fades in from source frame 72, scaled by her measured arm span. SCHEDULED. / 14 DAYS.
- 321–358 A6: take-off at 2×, the top of the jump at 0.6×, a slow push in from the top edge; LIVE posts shoot up behind her.
- Music from frame 325 puts the final hit on the end card (455). Onsets on the mix sit within 3 frames of every cut.
- Not in yet: the whooshes and the landing impact (Script v10 sound), to be quoted.

### Cut v12 (2026-12-06, Script v9: ALFA intro back, one world from the first frame)
`renders/alfa-agents-hero-v12.mp4`, 15.1 s (454 frames), composition `Video12` (`src/v12.tsx`, reuses v11's beats), with music: −15.6 LUFS, peak −4.5 dBFS. 0 credits.
- Feedback that led to it: «الهوك مش عاجبني خليه الفا زي ما كان وابطا شوية وبعدها خلي البنت هاي تكمل الشوتات بس بالاول السكربت ي اخي حاسو مكسور». The cold open, T1 (night room) and the dark composer are gone.
- 0–44: the Stretch intro at 44 frames (v11: 29). Its letters open onto her (tap clip matte at 0.85×) over the accent purple, so the word still reads; the purple gives way to the light page as we push through the L. `IntroStretch` now takes a `view` prop.
- 44–102: the tap clip carries straight on. A floating light ALFA composer sits on her left (she is offset 400 px right and 110 px down). "Launch my brand: sahar.studio" types in, she taps Send with her fingertip (local 41, measured on a draft), a lavender ring runs out and the page blooms white into the run.
- 102–190 run (as v11), 190–219 Stories on the jump clip as she bounces (frames 0–29), 219–278 spin/calendar (as v11), 278–315 Live on the jump clip's first jump (from 26), 315–352 replies, 348–409 phone, 409–454 end card.
- Music from frame 371 puts the final hit on the end card. Onsets on the mix sit within 2 frames of every cut.

### Cut v11 (2026-12-05, Script v8b: faster, music, she runs, spins and jumps)
`renders/alfa-agents-hero-v11.mp4`, 15.6 s, composition `Video11` (`src/v11.tsx`), with music: −15.6 LUFS, peak −4.1 dBFS.

Order: the cold open → the intro → T1 → Send → she runs → stories → she spins → she jumps → the replies → the phone → the end card.
- **Cold open, 1 s:** four half-beat shots from later in the film, with a punch-in on each: the top of her jump with LIVE, the calendar floor, the stories, and her running among the ads.
- **The opening, from 4.4 s to 3.9 s before Send:**
  - Intro 1 s (`TM11`). T1 plays inside its letters from the push into the screen (`t1From` 46) at up to 4×.
  - The composer at 2×, then Send and the door of light.
- **C1b, she runs (2.9 s):** brand, then shots.
- **C2b, she spins** on Thursday while the camera cranes up and the posts drop into the calendar (2 s).
- **C5, she jumps** while the posts shoot up live (1.2 s).
- **The replies** run over the end of the tap clip (1.2 s).
- **The phone** (1.9 s).
- **The end card** cuts in on the music's final hit, frame 423.

Cuts sit on the 123 BPM grid (14.63 frames a beat). `music.mp3` starts at 11.754 s + 4 frames: the offset that puts its beats on the cuts, measured on the first mix with librosa onsets. The track's own ending and tail close the film.

### Cut v10 (2026-12-05, Script v8: she walks into ALFA)
`renders/alfa-agents-hero-v10.mp4`, 17.9 s, composition `Video10` (`src/v10.tsx`). The Stretch intro → T1 → she types "Launch my brand: sahar.studio" and sends → Send opens into a door of light → C1: she walks into ALFA's lavender space; her site flies in and breaks into her Brand Kit (BRAND, PULLED.), and flashes leave her four ads in the air (SHOTS.) → C3: story and reel frames rise around her (STORIES. REELS.) → C2 crane: the floor is a 14-day calendar and the posts drop into the days, with times and formats (SCHEDULED. 14 DAYS.) → C3: she taps, and the posts shoot up live (LIVE.); comments come in with ALFA's draft replies and Send buttons (REPLIES, DRAFTED.) → morning, phone.jpg: the reel live, the likes count up, "3 replies drafted by ALFA · tap to send" (BY MORNING.) → the end card: AdFlex logo, ALFA, "Your marketing team, in one message.", Start at adflex.ai, "Works with the AI you already use" with Claude · ChatGPT · MCP.

How it's built:
- She is cut out with `scripts/matte.mjs` (MODNet, local, 0 credits) into `*-fg.webm`. The graphics sit between the plate and her.
- The tap clip's background (with its dark blobs) is replaced by the light page.
- On the crane, the calendar is multiplied over the floor, so her shadow stays. It is tilted 32° → 0° and scaled 1 → 0.64 to follow the rising camera.
- `render.sh` remakes the mattes when they are missing.

### Cut v9 (2026-12-05, faster)
`renders/alfa-agents-hero-v9.mp4`, 15.3 s (was 21.2), silent. Composition `Video9` in `build/remotion/src/v7.tsx`. Team on v8: «الانترو بطئ وبدو سرعة والمشاهد نفسها بدها سرعة». It is the same cut with every shot faster; the transitions and match cuts stay:
- The intro takes 1.2 s instead of 2.1 s (`TM_FAST` in `IntroLight.tsx`).
- T1 runs at 2× after the intro, the composer at 1.7× (time-remapped with `<Freeze>`), the room at 2×, T2 at 2×, ALFA's world at 1.4×, the bench ease-back in 0.9 s, and T3 at 2.8× → 1.6×.
- Text types at 64 letters a second instead of 40.

### Cut v8 (2026-12-05, the light "Stretch" intro)
`renders/alfa-agents-hero-v8.mp4`, 21.2 s, silent. Composition `Video8` in `build/remotion/src/v7.tsx`. It is v7 with the team's intro pick («1 Stretch, light»). On the light ALFA page (#F5F5FA, lavender and blue light, ink #1C1824), ALFA in Archivo 900 rises and opens from condensed to wide, and "by AdFlex" wipes in. The letters then become windows onto her night room, and the camera pushes into the L. T1 runs inside the letters from frame 0 and carries on, easing from 1× to 1.5×, so the old title, its glitch and the fade to black are gone. "ONE MESSAGE." moves to just after the push. The rest is v7.

### Intro options (2026-12-05; picked: 1 Stretch, light)
Team on the v7 title: «الانترو تبع الفا وطريقتها بدي انترو اقوى وافضل», then «شوف خط تاني وطريقة عرض والوان اخف اشعاع تانية». Previews (0 credits). Each one runs straight into T1, so the old fade to black goes:
- `renders/previews/intro-options-light.mp4` (`src/IntroLight.tsx`): the light ALFA palette (#F5F5FA with lavender and blue light, ink #1C1824, accent #8738F5) and soft shadows, no neon. **1 Stretch:** Archivo 900 rises, then opens from condensed to wide; the letters become windows onto her night room and the camera pushes into the L. **2 Roll:** Outfit 800 letters roll into place like a counter; a purple bar draws under the word and opens into the frame with her room inside it. **3 Doors:** condensed Archivo, frame-high; a purple seam draws down the middle and the page splits between AL and FA onto her room.
- `renders/previews/intro-options.mp4` (`src/IntroPreviews.tsx`, made before the second note): the dark brand look. A: the letters as windows. B: ALFA hanging in her room. C: ~170 cards build ALFA.

### Cut v7 (2026-12-05, Transitions v7: AI-generated hand-overs)
`renders/alfa-agents-hero-v7.mp4`, 21.3 s (640 frames), silent. Code: `build/remotion/src/v7.tsx` (composition `Video7`). There are no flashes, streaks, fringe, whips, pixel burst or purple flood anywhere. Each hand-over is a real camera move or an exact match cut:
- Title; it fades through black into **T1** (1.5×): over her shoulder, through the screen, onto the real composer. The last 8 frames dissolve into the composer, which eases from the whole UI into the field. Her line types; an eased move onto Send.
- **Cut on action**: she pressed Send, and she gets up and leaves (leave clip 0.9 → 3.6 s at 1.5×).
- **T2** (1.35×) starts on the same frame (an invisible cut): the slow dolly through the laptop screen into a purple space, which dissolves (14 frames) into ALFA's world.
- ALFA's world, one steady camera: a slow drift past Research, then one glide eased in log(distance) so the plan grows evenly and settles in Thursday's cell (18×). **Match on shape**: the same ad at the same crop and size; the camera slides among the ads to the reel, which opens full bleed with a slow push.
- **Match on shape**: the reel's crescent (the reel is mirrored so both open the same way), then the same crescent in her hands at the bench, the same spot and size (measured: both at about 840, 646). The camera eases back to her (1.3 s).
- Hard cut to **T3**: the empty desk, night → sunrise time-lapse (speed ramp 2× → 1.2×). She walks back in and sits. It dissolves into the end line.
- Text 5a with the calm exit (drift and fade): ONE MESSAGE. · YOU LOG OFF. · READING YOUR COMPETITORS. · PLANNING 14 DAYS. · MAKING YOUR ADS. · YOU DO THE CRAFT. · YOUR BRAND. LIVE. BY MORNING.
- Cut from v6: the Post / replies beat (SCHEDULING YOUR POSTS) and the phone shot, to keep it near 20 s without speeding the shots up.

### Cut v6 (2026-12-05, Script v5: Higgsfield motion)
`renders/alfa-agents-hero-v6.mp4`, 20.0 s (600 frames), silent. Code: `build/remotion/src/v6.tsx` (composition `Video6`); v5 stays as `Video`. One camera journey with the transitions inside the picture:
- Title (0–1.4 s), then the new push clip at 2× into the laptop screen, with a prism fringe and a flash.
- Out of the screen into the real composer; her line types, and Send floods the frame purple.
- The flood opens like an iris onto the room. She leaves (speed ramp 1.5× → 4.8×, by stills), then the camera dives into the laptop she left (the portal, as in `renders/previews/screen-dive.mp4`).
- ALFA's world in CSS 3D: past the Research card, banking to the 14-day plan, which turns to face the camera. The camera dives through Thursday at 9.6 s (48 %), comes out among the 4 ads flying at the lens, and the reel card floods purple and opens full bleed. The camera then pushes into the crescent pendant until it flares white-gold.
- Out of the gold into the new bench orbit clip, then a whip out.
- ALFA's world again: Post card ✓ and two draft replies. The camera pulls back out through the laptop screen into the night room.
- The room builds itself in morning light tile by tile from the laptop outwards, with her back at the desk; then her phone; then the end line.
- Text 5a at every stop: ONE / MESSAGE. · YOU LOG / OFF. · READING YOUR COMPETITORS. · PLANNING 14 DAYS. · MAKING YOUR ADS. · YOU DO THE CRAFT. · SCHEDULING YOUR POSTS. · YOUR BRAND. / LIVE.

## Credits
Quote first, get a yes to the amount, then log it here and update `cost_credits` in `brief.md`.
| Date | What | Credits | Approved by |
|---|---|---|---|
| 2026-12-05 | dev · still 2/7 night (seedream-5-5 2K) | 45 | team («روح» to the 284 quote) |
| 2026-12-05 | dev · 4 SAHAR ad images (seedream-5-5 1K 3:4) | 104 | team («yes، 239 كريدت») |
| 2026-12-05 | dev · still 2 eyes ECU (seedream-5-5 2K, identity ref: 56, not the quoted 45) | 56 | team («كمل اشوف يلا» to the 168 re-quote) |
| 2026-12-05 | dev · stills 7 morning (edit) + morning phone (seedream-5-5 2K, 56 each) | 112 | team («yes، 112 كريدت») |
| 2026-12-05 | dev · 4 clips on Magi 2, 5 s 1080p image-to-video (night, eyes, morning, SAHAR reel 9:16), 175 each. Records 6b14230f04bf0457a08c6a07, 6b14230f04bf0457a08c6a3c, 6b14231004bf0457a08c6a71, 6b14231104bf0457a08c6aa6 | 700 | team («yes، 700 كريدت») |
| 2026-12-05 | dev · Script v2: Magi clip «she leaves» from the night still (175, record 6b1425a504bf0457a08c82c6), bench still seedream-5-5 2K with the night still as identity ref (56; with the ad3 pendant as a 2nd ref the price was 67, so that ref was dropped), Magi bench clip (175, record 6b1425d204bf0457a08c8452) | 406 | team («yes، 406 كريدت») |
| 2026-12-05 | dev · Script v5: 2 Magi 2 clips, 5 s 1080p image-to-video: shot 2 push from behind her shoulder into the laptop screen (night still, record 6b143d1332ffdc3e8ce7f7e6), shot 6 orbit at the bench (bench still, record 6b143d1432ffdc3e8ce7f819), 175 each | 350 | team («تمام اعملهم» then «يلا روح» to the 350 quote) |
| 2026-12-05 | dev · Transitions v7: 3 Magi 2 first→last-frame shots, 5 s 1080p: T1 shoulder → composer (record 6b145ded32ffdc3e8ce88d88), T2 desk → through the screen (6b145dee32ffdc3e8ce88dbb), T3 night → morning (6b145def32ffdc3e8ce88e0d), 175 each | 525 | team («yes، 525 كريدت») |
| 2026-12-05 | dev · Script v8: 3 stills seedream-5-5 2K 16:9 with the night still as identity ref (S1 walk, S2 top-down, S3 tap), 56 each | 168 | team («yes، 168 كريدت») |
| 2026-12-05 | dev · Script v8: 3 Magi 2 clips, 5 s 1080p image-to-video: C1 walk (S1, record 6b14797e32ffdc3e8ce907df), C2 crane up (S2, 6b14797f32ffdc3e8ce90816), C3 tap (S3, 6b14797f32ffdc3e8ce90849), 175 each | 525 | team («كمل اخوي» to the 525 quote) |
| 2026-12-05 | dev · Script v8b: music (ElevenLabs Music v2.5, 18 s asked, 28.5 s delivered, 34.5), still S4 seedream-5-5 2K (56), 3 Magi 2 clips 5 s 1080p: C1b run (record 6b147e1a32ffdc3e8ce91863), C2b spin (6b147e1b32ffdc3e8ce91896), C5 jump (6b147e2332ffdc3e8ce91967), 175 each | 615.5 | team («اه» to the 615.5 quote) |
| 2026-12-06 | dev · Script v10: 6 stills seedream-5-5 2K 16:9 with S3 as identity ref (A1–A6), 56 each | 336 | team («yes، 336 كريدت») |
| 2026-12-06 | dev · Script v10: A3b knee slide redo, seedream-5-5 2K (A3 came back reclining, static) | 56 | team («yes، 56 كريدت») |
| 2026-12-06 | dev · Script v10: 6 MAGI-2 clips 5 s 1080p: A1 (record 6b15874832ffdc3e8ced2b57, call mcp_direct_fb6ca1a3f225a08f58b62cdf), A2 (6b15874832ffdc3e8ced2b8a, mcp_direct_c23a7df0e303c47d8e9fd3f2), A3b (6b15874932ffdc3e8ced2bbd, mcp_direct_62cbe11769a71c3ef5b092af), A4 (6b15874a32ffdc3e8ced2bf0, mcp_direct_2da0b5521228b497ba0949cf), A5 (6b15874a32ffdc3e8ced2c23, mcp_direct_412f62bbd135bbaa0b3172c7), A6 (6b15874b32ffdc3e8ced2c56, mcp_direct_45baea7abb4712ed64a6d71e), 175 each | 1050 | team («yes، 1,050 كريدت») |
| 2026-12-06 | dev · Edit pass v14: 7 sound effects, elevenlabs-sound-effects-v2: whoosh (record 6b158bf232ffdc3e8ced46fc), drop (…4726), rise (…4754), impact (…477e), shatter (…47a8), flashes (…47d4), skid (…47ff), 6 each | 42 | team («yes، 42 كريدت») |
| 2026-12-06 | dev · Script v11: R still, seedream-5-5 2K 16:9, S3 as identity ref (op aah-v11-r-still-1ref) | 56 | team («yes، 56») |
| 2026-12-06 | dev · Script v11: R still redo (the first came back wide and flat, with a stray floating card), seedream-5-5 2K 16:9 (op aah-v11-r-still-b) | 56 | team («yes، 56») |
| 2026-12-06 | dev · Script v11: R clip, MAGI-2 i2v 5 s 1080p from the R still (op aah-v11-r-clip, record 6b15a7d032ffdc3e8cedbc4f, call mcp_direct_2ba20956a49cd5ea24197859) | 175 | team («yes، 175») |
| 2026-12-07 | dev · Script v14 VO, ElevenLabs v4, 390 chars (op 525749d3-2024-495e-95dc-a1517f50a482) | 36.5 | team («yes، 36.5») |

Planned (quoted on dev 2026-12-05; prod has a 0 balance). Stage 1, stills, 490: night over-the-shoulder (nano-banana-2, 60), morning at the same framing (gpt-image-2-6-sunburst edit, 70), eyes ECU (60), morning phone close-up (60), 4 SAHAR ad images (4 × 60). Stage 2, clips, about 945 (Gemini Omni Flash 1.2, 5 s, 720p, about 315 each): night typing, morning phone pickup + smile, the SAHAR reel. Stage 2 is quoted exactly once the stills are approved.

## Versions and feedback
- 2026-12-07: **cut v22**. Team on preview22: «خليها beatين وابنيها كاملة» → the fast shots are 2 beats each; 16.8 s.
- 2026-12-07: **preview22**: v17 + idea 1 (acceleration into smash cuts) + idea 2 (the message comes back and becomes the end card's button); 15.4 s.
- 2026-12-07: team on v21: «لا مش عاجبني بدي الفيرجن الي قبل ما نضيف العداد» → **cut v17 is the pick again** (the silent hero, no clock). The clock line (preview18 to v21) is parked.
- 2026-12-07: **cut v21**. Team on v20: «خلي الفيديو ببلش بكلمة الفا كبيرة زي ما كان والتحدي بعدها…» → v17's ALFA intro (4 beats), then the 60:00 challenge, then v20 unchanged; 30.4 s.
- 2026-12-07: **cut v20**. Team on v19: «ما بدي صوت يخو بس اغنيه وانتقالات» → no VO, the song and the transitions, the lines as on-screen text; 28.5 s.
- 2026-12-07: **cut v19**. Team on v18: «ارفع الكابشن والفيديو طويل حاول تقصره شوية» → 31.5 s, captions in their own band.
- 2026-12-07: **cut v18** (Script v14). The team on preview18: «بدي سكربت اقوى» → the hook «No agency. No team. One hour to launch a brand.», VO 36.5 cr («yes، 36.5»).
- 2026-12-07: preview18 (Script v13, the one-hour launch: the clock split, board, bold joins). VO quoted (26.5), not generated.
- 2026-12-07: **cut v17** (Opening v17 + Script v12). Team: «بدي سكربت ولقطة افتتاحية سريعة وقوية في نفس الوقت» → option A (ALFA with the film's peaks in its letters, Send on the kick, action from 2.2 s). Then on the preview: «ما في سكربت اصلا في الفيديو» → a line per shot that tells one story, «كمل».
- 2026-12-06: **cut v16** (Script v11). Team on v15: «هاد السكربت مكسور مع هاي اللقطة» (the morning phone), «نتيجة جوا العالم بدي», «الجدولة مش بس ل 14 يوم» → «تمام ALL MONTH». R still redone once (the first was wide and flat, with a stray floating card).
- 2026-12-06: cut v15. On v14 the team asked for slower shots so the labels can be read («الشوتات بدها تبطئ شوية مشان النصوص تصير مقرءوى»): one beat more per shot, 20.5 s.
- 2026-12-06: cut v14 (Edit pass v14). The team liked v13's shots but asked for sound and smoother joins between the shots and the scenes: a move on every cut and 7 generated sound effects under the music.
- 2026-12-06: cut v13 (Script v10). The team called v12's running and movement shots weak («زبالة جدا») and asked for action in the run, the transitions and her moves: six new MAGI-2 clips with a moving camera, speed ramps and cuts carried by her body.
- 2026-12-06: cut v12 (Script v9). The team didn't like v11's cold open and found the start broken; the ALFA intro is back, slower, and opens straight onto her.
- 2026-12-05: no new ALFA recording; the input and ALFA's work are built in motion, as in workflow-hero.
- 2026-12-05: idea and reference chosen (dots × Higgsfield). The team rejected the earlier pitches (a sweets shop, "24 h experiment", split screen, POV) and asked to follow the dots reference, as a 16:9 hero.

## Lessons
