# AdFlex MCP × GPT-6.2 Astra: production notes

## Reference timing (Higgsfield "GPT-6.2 Astra is LIVE", 18.5 s, measured 2026-11-20)
| Time | What happens |
|---|---|
| 0–2.4 s | Symmetric shot: a figure in a black coat floats between two dark scalloped walls under an orange sky. 0.12 s: lightning turns the frame cold white, and the title "GPT-6.2 ASTRA" smears in from both sides on a horizontal light streak (RGB split). 0.25–0.45 s: it resolves and settles by scaling down. The lockup "Higgsfield · ChatGPT" resolves above it. 0.6 s: a glowing lime pill "UP TO 65% OFF" pops in. 0.75–2.0 s: hold, with a slow push, the sky going warm again and the figure rising in slow motion. 2.1 s: the title pushes toward the camera with bloom, then at 2.25 s a hard cut to white, where the small "GPT-6.2 Astra" label resolves from blur at the same centre point (a text match-cut). 2.9 s: it moves up and a status line types under it with a blue wake. |
| 2.5–5.0 s | White. OpenAI mark + "GPT-6.2 Astra", then status lines roll up: spinner → ✓ "Market analyzed", "Content plan ready", then a `Marketing_strategy.pdf` file card. |
| 5.0–7.2 s | "Connecting to Higgsfield" → a black "✓ Connected" pill punches in big and settles (the bold moment, ~30 %), then "Making a cinematic with Higgsfield". |
| 7.5–9.3 s | A "Generating…" card on white turns into the finished film (fire fight + title). |
| 9.5–13.3 s | Lifestyle: he's asleep, then at a party, with the phone on the table. A ChatGPT bubble over the footage counts up ("Booking 27 → 40 promo posts", "Sending 16 → 24 → 32 collab offers"), and the phone screen cycles outputs. |
| 13.5–16.3 s | White line "Generate ads in any language with **Ads Multiplier**" (lime accent), then the poster on a building. |
| 16.5–18.5 s | He smiles at his phone. Bubble: "Your game is on top! Ready to run it back?" |

## Script v4 (not approved): "She asks for a horse" (the prompt builds the scene)
**The idea:** Sama starts **alone, with no horse**. In ChatGPT (GPT-6.2 Astra, AdFlex connected) she attaches her selfie and asks for a film: "me on a white Arabian horse, galloping through the desert at night". The words of her prompt build the scene around her, one phrase at a time: first she steps out of her photo, then the horse forms beside her and she touches its neck, then the white floor turns into dunes under a night sky in her brand's colours. Then the render sweep turns the build into the real AdFlex film: her galloping on the horse. The rest of the prompt (ads, posts) follows. Nothing is said; the motion explains it.

**The brand:** **LAYL** («ليل»), an invented evening-wear label with no logo on any clothes. Brand kit: midnight #14163A, gold #D9A441, cream #F3EAD8.

### Cast (new; each gets a `characters/<name>.md` sheet once the look is approved)
| Who | Look |
|---|---|
| **Sama** (lead, LAYL founder) | 26, tall, long glossy dark-brown hair loose in soft waves, warm golden-tan skin, hazel-green eyes, sharp brows, a bright wide smile, fine gold jewellery. A flowing cream silk dress with long sleeves (LAYL, no logo) that catches the wind. |
| **Lea, Dana, Maya** (her friends, end beat) | Lea: copper-red curls, freckles, green eyes. Dana: sleek black bob with a fringe, red lips. Maya: big natural curls, deep brown skin with a glow. All in midnight/gold/cream evening looks. |
| The horse | A white Arabian horse with a long flowing mane and plain tack (no branding). |

### Motion language
- **Camera:** one continuous camera that never stops: a slow push (2–4 % scale per second).
- **Motion tokens:** the house spring (mass 0.6, stiffness 140, damping 12), 0.2 s ease-in exits, staggers ≤ 50 ms, 180° motion blur on anything fast.
- **Two worlds:** ChatGPT white, then the LAYL desert night. The white of the chat **becomes** the scene: it is the floor the horse stands on, before it turns into sand.
- **Colours:** purple (#8337F1) only for actions (the typing wake, Send, pixel squares). LAYL's colours only in the kit chip and the outputs.
- **Labels:** Archivo uppercase, 2–4 words, at the bottom left.
- **The keys:** each phrase of the prompt gets a soft highlight when it finishes typing. Each key later lifts out of the prompt and does what it says.

| # | Time | Picture and motion | Text |
|---|---|---|---|
| 1 | 0–0.12 s | **Open (Higgsfield Astra opening, rebuilt).** A symmetric, centred shot: Sama alone in her cream dress on a rooftop edge, framed between two dark silhouettes of old-city walls with scalloped crenellations, under a warm gold dusk sky. She's in slow motion, hair and dress lifting in the wind. Hard back-light. | |
| 2 | 0.12–0.5 s | **The strike.** Heat lightning flashes across the sky: the frame goes cold blue-white for 2–3 frames, and a horizontal light streak crosses the middle. The title **slams in on the streak**: it smears in from both sides with horizontal motion blur and a slight RGB split, resolves by 0.25 s, then **settles by scaling down** (1.12× → 1.0×, house spring) by 0.45 s. The lockup "[AdFlex mark] AdFlex · [ChatGPT mark] ChatGPT" (small, AdFlex first) resolves above it 1–2 frames later. Title: **ADFLEX MCP**, Archivo 900 at wdth ~110, filling 55–65 % of the width, white-to-light-grey vertical gradient with a soft glow, centred over her. | ADFLEX MCP |
| 3 | 0.5–0.75 s | **The pill.** The purple pill "NOW ON GPT-6.2 ASTRA" (Archivo italic, white on #8337F1 → #6730D4, with a sparkle-gradient glow) pops in under the title with a bloom flash that decays in about 0.12 s, then sits steady. | NOW ON GPT-6.2 ASTRA |
| 4 | 0.75–2.0 s | **Hold, alive.** Very slow push. The sky drifts from the cold flash back to warm gold, then toward LAYL midnight. Faint lightning flickers twice far off. Sama raises her phone for a selfie at about 1.6 s. Nothing else moves; the title holds. | |
| 5 | 2.0–2.25 s | **The exit.** Her phone flash fires. The whole title block pushes toward the camera (1.0× → 1.15×) with bloom and zoom blur as the flash floods the frame white. | |
| 6 | 2.25–2.7 s | **Match-cut to the UI.** On white, at the same centre point, the real ChatGPT model label "GPT-6.2 Astra" (with its mark) resolves from zoom blur (the big name hands off to the small one). It slides down-left into its place as the chip at the bottom left of the ChatGPT composer, which builds around it (scale 0.96 → 1, opacity 0 → 1). The frozen selfie flies in as the attachment, gold pixel squares bloom out of it ([pixel-square-burst](../../../transitions/pixel-square-burst.md)), and the LAYL kit chip pops in beside it (the midnight, gold and cream dots 40 ms apart, then the logo). | |
| 7 | 2.7–4.3 s | **The prompt types** ([accent-typed-prompt](../../../motion-styles/accent-typed-prompt.md)): "A film for our new collection: **me** on **a white Arabian horse**, galloping through **the desert at night**. Plus **ads in Arabic and English** and **a week of posts**." The first clause rises in word by word (blur → sharp). The keys type at about 40 characters per second with a purple wake: the newest 3–4 letters are purple and cool to black in 0.15 s (Higgsfield uses blue here). Each key gets its highlight sweep (0.15 s) as it finishes. Mid-sentence the camera hops sideways about 15 % (3 frames, motion blur) to follow the caret. | Her real prompt |
| 8 | 4.3–4.6 s | **Send.** The button squashes to 0.97× and back, and purple pixel squares burst out ([button-press](../../../motion-styles/button-press.md)). The real "AdFlex" tool line (spinner) fades in under the box. | |
| 9 | 4.6–5.4 s | **"me".** The composer falls away (blur 10 px, 40 % opacity, sinking). The selfie thumbnail grows, and Sama **steps out of the photo** as a full figure standing on the white, her dress moving. (Made from the real output's first frame, cut out in the edit.) | |
| 10 | 5.4–6.4 s | **"a white Arabian horse".** The key flies out of the prompt to the space beside her and dissolves into white particles that gather into the horse, mane first. She turns and lays a hand on its neck, and the horse lowers its head. | |
| 11 | 6.4–7.3 s | **"the desert at night".** The three kit dots fly out of the chip on curved paths with trails: midnight floods the sky from the top, gold rolls the white floor into dunes and a low moon, and cream lights her dress. The scene now stands as flat, posterised colour (the draft). | |
| 12 | 7.3–7.8 s | **Bold moment (≈ 42 %): the render sweep.** A bright gold-white line sweeps left to right ([render-reveal](../../../transitions/render-reveal.md)). Behind it is the real AdFlex film at the same framing: Sama on the horse breaking into a gallop through the dunes, dress and mane flying. | |
| 13 | 7.8–9.6 s | **The film plays.** The horse gallops toward the lens. Slow push. "A FILM" smears in at the bottom left, and the kit chip pins at the top left and pulses once. | A FILM |
| 14 | 9.6–9.8 s | **Horse wipe.** The horse passes the lens and its white body fills the frame for 2–3 frames ([foreground-wipe](../../../transitions/foreground-wipe.md)). | |
| 15 | 9.8–12.4 s | **Ads.** Out of the white: the EN and AR ads (4:5) spring in side by side (50 ms apart) over the darkened film. They show the same scene and the same gold type and logo as the input, and each frame flashes gold as it lands while the chip pulses. | ADS IN ANY LANGUAGE |
| 16 | 12.4–15.4 s | **Posts.** A whip left (0.2 s, motion blur), then "a week of posts" scatters into seven tiles (Mon → Sun) landing 40 ms apart: Sama and the horse at sunrise, a close-up of the silk in the wind, the dress on a rail, her laughing with her friends. The tiles tip into a phone feed that flicks up and settles ([deliverables-parade](../../../motion-styles/deliverables-parade.md)). | A WEEK OF POSTS |
| 17 | 15.4–16.6 s | **People.** The camera pulls out of the screen: it's Sama's phone, back on the rooftop of 0 s, with Lea, Dana and Maya leaning over her shoulder, all laughing at the feed (the screen is corner-pinned, so it's one move). | |
| 18 | 16.6–18.0 s | **The thread.** The screen glows and becomes the real ChatGPT thread full frame: her prompt with the keys at the top, and the film, ads and posts below. End line in small caps: "ADFLEX · WORKS WITH THE AI YOU ALREADY USE". | End line |
| 19 | 18.0–18.5 s | **Loop.** The white fades to the night rooftop of 0 s, the reverse of the flash. | |

**Transitions, one per join:** the lightning strike (title in) · the title push + phone flash + match-cut to the model label (night → chat) · out of the photo + the horse forms + the colour fill + the render sweep (chat → film, **the one bold sequence**) · the horse wipe (film → ads) · the whip (ads → posts) · the screen pull-back (posts → people) · the screen glow (people → thread) · the fade (→ loop).

**Honesty:** the horse film, the ads and the posts are the real outputs of one real ChatGPT + AdFlex MCP run. The build-up in beats 6–8 is motion design made from that output's first frame (cut-out, particles, posterised colour), and the sweep lands on the real film.

## What it takes
1. **Cast sheets:** Sama (+ the three friends for the end beat). Check `lessons/models.md`, then quote.
2. **The real run (prod):** one ChatGPT chat on GPT-6.2 Astra with AdFlex MCP connected and a LAYL business with its brand kit on prod. The prompt above, with Sama's selfie attached, makes the horse film, the AR/EN ads and 7 post drafts. Screen-record it. The run's generations cost prod credits: quote before the run. Test first that the outputs keep her face and the LAYL colours, and that the horse holds up in motion.
3. **Rooftop footage:** 2 shots (Sama alone taking the selfie; Sama with her friends laughing at the phone) = 2 stills + 2 clips.
4. **The motion** is all Remotion (no credits): the flash, the typed prompt, the step-out, the horse particles, the colour fill, the sweep, the wipe, the feed.

## Current cut
**Animatic v1 (2026-11-20, no credits):** `renders/astra-mcp-hero-animatic-v1.mp4`, 18.5 s, 1920x1080, 24 fps, silent. Built in `build/remotion/src/Astra.tsx` (composition `AstraHero`). The footage is flat SVG placeholders tagged "PLACEHOLDER"; the motion, timing and transitions are the plan. Re-render: `cd build/remotion && npx remotion render AstraHero ../../renders/astra-mcp-hero-animatic-v1.mp4`.
- Timing changes from the script table: the prompt is long (118 characters), so it types at 65 characters per second, and Send lands at about 5.1 s. "me", the horse, the desert and the sweep each shift about 0.5 s later: sweep 7.95–8.35 s (≈ 43 %), film 8.35–9.7 s. Everything after the horse wipe (9.7 s) is as scripted.

## Credits
Quote first, get a yes to the amount, then log it here and update `cost_credits` in `brief.md`.
| Date | What | Credits | Approved by |
|---|---|---|---|

## Versions and feedback
- v0 (2026-11-20): script draft from the Higgsfield Astra card. The team chose the MCP angle (ChatGPT + AdFlex MCP) over "Astra inside ALFA".
- v1 script (2026-11-20): feedback on v0: «بدي فكرة اقوى من هيك ويكون فيها حركة وكيف الانبوت بيطلع بنفس الستايلات تبعتنا… والبرومت بتحول للفيديوهات والمشاهد». New idea: the prompt's phrases turn into the outputs, and the brand colours travel from the input into every scene.
- v2 script (2026-11-20): feedback on v1: «ابعد عن الشمع خلينا مع البشر والاشيائ الي زي هيك». Lama's candles out. Reem (VOLT running shoes) in: every output is people (a night-run crew), and VOLT orange travels from the input into the scenes.
- v3 script (2026-11-20): «مش ضروري تلتزم في الشخصيات الي في الملف… روح لشخصيات تاني وناس تانية، وي حبذا تكون البنات حلوين… وملفتين». A new cast and brand: Sama + crew (Lea, Dana, Maya), LAYL night-run activewear in coral. Reem/VOLT dropped.
- v4 script (2026-11-20): «ليه بدك تبلش تخلي البنت مع الحصان… ولما تبعت لجي بي تي تقول بدي حصان وهيك وتكمل السكربت». (In v3, "ponytail" was read as a horse.) New: she starts alone, asks ChatGPT for a white horse in the desert, and the prompt builds the scene around her. LAYL becomes an evening-wear label (midnight/gold/cream).

## Lessons
