# Editing lessons

## Arabic text
- This ffmpeg's libass shapes Arabic badly. Render text to PNG with Pillow + raqm, or use ASS with `shaping=complex` and separate RTL lines.
- Cairo comes from npm `@fontsource/cairo`. The Arabic subset has no ASCII digits or punctuation, so set times like 8:00 in the Latin font.
- Wrap mixed Arabic/Latin captions in RTL embedding.
- Time captions to the measured speech in each clip (speech bursts at -22 dB from peak), not to the whole shot. Split two-part lines into phrases.

## Timing
- Use `librosa.beat_track` for beat sync. Raw spectral-flux autocorrelation picked a 3/4-beat subdivision.
- Trim dead air at both ends of every talking clip, and let a last line's audio tail run into the next shot.
- A 0.22 s dissolve with an audio crossfade works well at narrated joins. Hero videos use hard cuts.

## Audio
- Target about -14 LUFS for social and -16 LUFS for voice-led reels, with a limiter at 48 kHz.
- Duck music under the voice with sidechaincompress (threshold 0.025, ratio 5, attack 25 ms, release 350 ms).
- To offset a voice track, **prepend silence** (anullsrc concat). `adelay` silently failed on a pre-rendered track.
- Pre-render voice trims into separate WAVs. One big inline filter graph deadlocked ffmpeg.
- If one word is mispronounced, splice a good take of that word in from another clip.
- Place a sound effect by its loudest frame, not its start: measure where each file peaks (RMS per 1/30 s) and start its `<Sequence>` that many frames before the hit (`from = at - peak`). Remotion's `<Audio volume>` may go above 1 for a quiet file. See `videos/hero/alfa-agents-hero/build/remotion/src/sfx14.tsx`.

## Layout
- Screen demo over a talking head: a floating rounded box (720×440 layer at y=770, white border, shadow), with captions at y=762. Shrink close-ups to 0.76 on a blurred fill.
- In a mosaic or grid, every cell must be a different asset. A still and the video made from it count as the same asset.
- Protect the product with a box mask when luminance-keying.

## Performance
Render heavy composites one at a time. Two in parallel ran out of memory.

## Remotion
- Edited videos are built in Remotion now (first: `videos/hero/workflow-hero/build/remotion/`). Start new ones with `bash templates/remotion-video/setup.sh videos/<type>/<slug>`.
- Git ignores clips, audio and images, so a build that lives only on one laptop can't be rebuilt. List every file it uses in `media.tsv`; images by their original CDN link (size/crop them in code, never re-upload a resize), frames of clips via `<Still src frame>` rather than saved PNGs; `tools/fetch_media.sh` restores them. Paint out names, avatars and chat history in screen recordings **before** uploading. Preview with `npx remotion studio --port 3003` (port 3000 is the local AdFlex FE), render with `npx remotion render <Comp> out.mp4 --concurrency=8 --crf=16`.
- **Clips must have square pixels.** Chrome honours a video's sample aspect ratio (SAR) and letterboxes the frame, but ffmpeg-extracted stills ignore it, so a still and its video drew ~57 px apart. Re-encode every clip with `setsar=1`. The screen recorder now writes `setsar=1` too.
- Use `OffthreadVideo` (wrapped in `<Sequence from layout="none">`) for exact frames; give recordings full 1920x1080 frames and crop in the composition, not with odd ffmpeg crop sizes.
- Lift a UI part out of a floating window by rendering the same clip a second time inside a clipped box that sits in the window's `preserve-3d` overlay, then `translateZ` it toward the camera. Never put `filter`, `opacity < 1` or `overflow: hidden` on an ancestor of the lifted part: they flatten 3D.
- When you freeze a frame of a screen recording, grab that exact frame with ffmpeg first: layouts shift mid-recording (alfa-plan.mp4 slides its chat left at 3.55 s when the Results panel opens), so a crop measured at 3.6 s was wrong at 3.58 s.
- In a shell `while read` loop, ffmpeg eats stdin and truncates the next names (`knockout` → `nockout`). Use `ffmpeg -nostdin` inside loops.
- A generated laptop clip with "locked-off camera on a tripod … screen plain bright white" (Gemini Omni Flash 1.2, image-to-video) held the screen to ±1 px for 5 s, so a real screen recording can be corner-pinned (`matrix3d`) with fixed corners, no tracking (alfa-hero G1, C1).
- Parallel `remotion still` calls can crash the bundler; run them one after another or render the whole video once at `--scale=0.5`.
- Hard transitions in Remotion (workflow-hero v3):
  - Put a 2D camera wrapper (scale, roll, shake, blur) *outside* the `perspective` layer. A transform or filter there acts on the projected image and doesn't flatten the 3D lift-outs inside.
  - Dive *through* an element: give the camera's `transformOrigin` the element's on-screen point, then use `scale = Math.pow(10, p)` with an ease-in. This accelerates the zoom far better than a linear zoom.
  - Hide the cut under a light flash (~10 frames) plus speed streaks from the same point. Land the next scene out of a 2–3× zoom with blur, so the motion keeps going forward.
  - Fade the outgoing scene to 0 right after the flash peaks, or it lingers behind the next one.
  - Use the real logo: `brand/adflex-logo-1820.png`. The FE's `landing-logo*.png` files are not the brand logo.
- Sound in Remotion (workflow-hero v6):
  - Place each cue as `<Sequence from={frame} durationInFrames layout="none"><Audio src volume /></Sequence>`.
  - Re-cut music on bar lines with the same pattern plus `trimBefore` (in frames).
  - Remotion's AAC mix can peak above 0 dBFS. Re-mux with `-c:v copy -af alimiter=limit=0.84` and check `ebur128=peak=true`. Aim for about −15 LUFS on the web.

## Talking-head reel with a 3D overlay (Nov 2026)
Full recipes are in `motion-styles/3d-icon-pops.md`, `word-synced-captions.md` and `talking-head-punch.md`, and the code is in `tools/talking-head-reel/`.
- Remotion's headless Chrome uses the Intel iGPU unless you set `__EGL_VENDOR_LIBRARY_FILENAMES=/usr/share/glvnd/egl_vendor.d/10_nvidia.json` with `--gl=angle-egl`.
  - `--gl=angle` and `--gl=egl` fail with a WebGL context error.
  - `render.sh` (template and builds made from it) now sets both by default; `GL=swangle` forces the CPU path. Measured on a 3 s DOM-only preview: CPU (swangle) 20 s, angle-egl on the RTX 3060 10.7 s.
  - `npx remotion gpu` fails; check the renderer with a one-frame composition that prints `WEBGL_debug_renderer_info`.
- Render a 3D layer only at the size of the box it lives in, as transparent ProRes 4444, and overlay it with ffmpeg. That's faster than a full-frame 3D render, and it can't leave the box.
- Motion blur for WebGL: render at 120 fps, then `premultiply → tmix=frames=2 → select every 4th → unpremultiply`, which gives a 180° shutter at 30 fps. `<HtmlInCanvasMotionBlur>` is for HTML, not WebGL.
- Whisper word starts after a pause are early, by up to 1 s, so snap them to `silencedetect` ends. Use Whisper as the clock, never as the caption text.
- Fluent 3D emoji (github.com/microsoft/fluentui-emoji, MIT) look far better than system emoji next to 3D objects. Recolour near-black ones for dark clothes.
- Unify motion: one spring and one exit curve for every element (see "House motion rules" in `motion-styles/README.md`). Run the `12-principles-of-animation` skill on animation code before a final render.

## House taste (workflow-hero v7 → v8 feedback)
- Don't add made-up UI (fake tool windows, file chips, icons) to "explain" a point. Show real AdFlex UI, the real footage, and text.
- Keep motion calm: flat windows with a slow push-in, whips only between scenes, and fade-in/settle entrances. Tilts, orbits, follow-cams and depth fly-ins read as "too much motion".

## Swapping media inside a real UI screenshot (workflow-hero v10)
- To show "same workflow, new product" without re-running or mocking the UI: keep the real canvas screenshot and replace only the media inside each node. Measure each node's image rect in the screenshot (threshold the bright pixels with PIL), draw the new media there with the node's corner radius, and leave the real play icons visible through a `radial-gradient` mask hole.
- Swap in the order of the wires (input → brief → story → final node), a 12-frame top-to-bottom wipe each, a few frames apart. It reads as the workflow running without any made-up UI.
- Readable UI text that describes the old product must change too. Re-type it in the node's own font and size (the AdFlex canvas uses Cairo, ~9 px at 1×) over the node's background colour.
- Photo → node "becomes the workflow" move: animate the photo rect from the full frame to the node's on-screen rect, and move the canvas camera so the node stays centred under it at the same height (`scale = R.h / T.h`). Hand off to the in-canvas overlay on the landing frame, so it needs no cut.
- If `remotion render` times out on a frame, lower the concurrency: `CONC=4 bash render.sh vN --timeout=120000`.

- **Corner-pinning onto a generated white laptop screen:** a `>225` brightness threshold finds the corners to ±1 px, but it misses the screen's anti-aliased rim, so a thin white line shows around the pinned UI. Push each corner ~8 px (at 1920) out from the quad's centre. Check by drawing the quad on a frame and by a full-res still crop (alfa-hero v2).
- **Shell loops over "name url" pairs:** the Bash tool runs zsh, where `set -- $pair` does not split words. Wrap the loop in `bash -c '…'` (and keep `ffmpeg -nostdin`). A failed run had already appended bad lines to `media.tsv`, so clean it before retrying.

- **Rendering on the GPU (Remotion, RTX 3060, measured 2026-11-18 in an isolated cgroup):** Chrome on `--gl=vulkan` with `--concurrency=4` draws with about half the CPU of `angle-egl` ×8 at the same wall time, with matching frames (mean diff < 1/255). Render JPEG frames (`--sequence`) and encode with `h264_nvenc` (5 s CPU vs ~37 s for x264 per 96 frames). The 3060 has no VP9/AV1 encoder, so WebM is CPU-only (opt in). Remotion still decodes source clips on the CPU. Measure CPU per cgroup (`systemd-run --user --scope`), not system-wide: another job on the machine skews `/proc/stat`. `--chromium-flags` wants JSON and failed both ways; not needed.
- **Typing Arabic with Latin words (2026-11-18, alfa-hero v7):** never split a Latin word (a brand name) across two spans while it's being typed, e.g. to colour the newest letters. Each span is its own LTR island inside the RTL line, and the islands swap places: «VOLT» half-typed showed as «OLTV». Keep each Latin run in one span (`unicode-bidi: isolate`); splitting Arabic runs across spans is fine (the letters still join in Chrome). See `alfa-hero/build/remotion/src/PromptBox.tsx` (`Typed`).

## Web files for a hero (alfa-hero, Nov 2026)
- `tools/web_hero.sh <silent master>` makes the site files on the GPU: H.264 NVENC with `-multipass fullres -spatial-aq 1 -temporal-aq 1` at a 3 Mbps VBR target is 6.8 MB for 18 s of heavy generated footage at SSIM 0.986 (no visible difference in crops). Constant quality (`-cq 24`) came out at 12 MB, so cap the bitrate instead.
- Make the poster from frame 0, not a later frame, so the poster-to-video swap doesn't jump. Strip the audio (`-an`) on the site files.
- **WebM can't be made on this machine's GPUs** (checked 2026-11-18): the RTX 3060 (Ampere) NVENC encodes only H.264/HEVC (no NVIDIA card encodes VP9; AV1 encode starts with RTX 40). The Intel Tiger Lake-H GT1 iGPU, even with RPM Fusion's full `intel-media-driver`, exposes H.264/HEVC (incl. low-power VDEnc) but no VP9 or AV1 encode entrypoint. WebM here means a CPU encode (libvpx-vp9 / SVT-AV1), or a machine with an RTX 40 / Intel Arc GPU (AV1 in WebM).

## A first/last-frame transition clip often runs on into the next world: cut on matching action there (alfa-hero v24, 2026-11-23)
- A generated transition (first frame = the end of shot A, last frame = the start of shot B) usually keeps going after the moment you meant to cut on, and it keeps going in shot B's world with shot B's framing. In alfa-hero, T1 lands Leen on the ropes and then plays its own take of the fight.
- Cutting at the landing straight into B's clip read as a jump («مبين انها مقصوصة»). Play the transition clip on, and find the frame where it and clip B show the same action from about the same angle; here it was the opponent cocking the hook, at T1 4.75 s and KNOCKOUT 2.0 s. Cut there with no landing zoom: it reads as one take.
- To find it, put the transition's tail and clip B's head side by side at 8 fps.

## When a shot needs more time than its clip has, slow only the action, and interpolate (alfa-hero v25, 2026-11-23)
- Extend a shot from unused footage first; the team rejected slowing a whole film («انت بطأت الفيديو»). When the action itself is all the clip has (Leen's fall off the bike was 0.7 s in the air), slow just that stretch (0.45× here) and keep the takeoff and the landing at about 1×.
- Under about 0.8×, repeated frames stutter. Make a derived clip with `minterpolate=fps=<24/rate>:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1`, then `setpts=PTS/<rate>,fps=24` (alfa-hero `build/remotion/make_slowmo.sh`). It holds up on bodies and sky; fast sand smears a little.


## Web WebM must be TV range (2026-11-25, alfa-hero)
Remotion masters come out full range (`yuvj420p`, `color_range=pc`). A VP9 WebM encoded straight from one kept `color_range=pc`, and it did not play in the team's Chrome on Linux (headless Chrome played it; the only difference from the cards that play was the range, so TV range is the likely fix, to confirm). Scale with `out_range=tv`, use `format=yuv420p`, and tag `-color_range tv` (see `videos/hero/alfa-hero/build/web_card.sh`). Check with `ffprobe -show_entries stream=color_range` against a card that already plays.

## Diving into an object that sits on the frame edge (avatar6-hero v5, 2026-12-02)
A zoom about a point on the clip's edge (the phone in S1 sits on the bottom edge, its lit screen a sliver) reads as a zoom into whatever is next to it, not into the object. Tilt instead: lift the clip (`translate` up ~0.5 frame) with vertical `MBlur`, a small push about the object, a fill in the scene's colour under the clip's edge, and the object's own glow growing until it floods the frame; open the next scene from that glow. Check the object's real position on a full-res crop of the source before choosing the move.

## A phone notification belongs on the phone, and its words in a caption (avatar6-hero v9)
- A UI card floating in mid-air next to a real person reads as a graphic, not as part of the scene. Corner-pin it onto the phone's screen instead (`quadMatrix` in a build's `geom.ts`). Track the screen's 4 corners by eye on 2 frames when the camera move is slow and linear, and render the pin inside the shot's camera transform so it rides every zoom.
- In a low-angle shot the phone is seen almost edge-on, so pinned text gets squashed to a few pixels and is unreadable. Defocus the pin like the phone and say its words in a caption. When the lit phone sits on the usual caption line, raise the caption and add a light bottom scrim.
- A blown screen glow can be toned down with a soft multiply over the tracked highlight.

## Check each section's level after arranging music (avatar6-hero v11, 2026-12-02)
I boosted the low-passed intro (×1.7) to make up for the "missing" highs. Low-pass keeps the bass, which carries most of the energy, so the intro came out 4 dB **louder** than the full drop and the drop felt like a dip. Turn the filtered part down (×0.55–0.6), then measure the RMS per 0.5 s on the rendered mix before calling it done; aim for the drop ≥ 4 dB above the intro, and for a riser that stays under the drop. A `make_music.sh` that `cd`s before checking `"$OUT" -nt "$0"` never rebuilds (the relative `$0` doesn't exist there); resolve it with `realpath` first.

## A side character's big reaction reads fake, and an unset-up character confuses (avatar6-hero v15 → v16, 2026-12-02)
- The team rejected the friend's reactions («مش واقعية»): MAGI-2 gave a frozen open-mouthed "O" from the first frame and a cartoon gasp. Generated reactions overshoot. Prefer small, building ones (a sip, a small smile, a glance), and start the still before the emotion.
- They also asked why she suddenly appears. A person who shows up only at the payoff needs a setup earlier, or should go. Cutting her made the story cleaner: Lana alone, calm, watching her avatar work.
- Free fix: an unused clip of the same set-up (same laptop quad) replaced two clips. Check `assets.md` for clips you already paid for before quoting new ones.
- A cut-in made by cropping the same clip keeps continuity for free (cut on the action, with the clip time running on). Keep any pinned screen content inside the crop too, or the laptop at the frame's edge shows the generated screen again.

## Render on the GPU? Check that it really is (2026-12-02)
- `render.sh` picked NVENC with `ffmpeg -encoders | grep -q h264_nvenc` under `set -o pipefail`. `grep -q` exits early, ffmpeg gets SIGPIPE, the pipeline fails, so every render silently fell back to x264. It now does a real test encode.
- On Fedora with Secure Boot, a kernel update can leave the akmods-built `nvidia` module unloadable ("Loading of module with unavailable key is rejected", `nvidia-smi` fails, nouveau runs instead). Fix: `sudo mokutil --import /etc/pki/akmods/certs/public_key.der`, then reboot and enrol it in MOK Manager.
- Even on the GPU, Remotion decodes clip frames and takes the screenshots on the CPU. Only Chrome's drawing (blurs, transforms) and the encode move to the GPU.

- **Once the driver loads (after the MOK key is enrolled), use `--gl=angle-egl`, not `vulkan`** (avatar6-hero, 2026-12-03). With the PRIME offload variables set, ANGLE on EGL put Chrome on the RTX 3060 (up to 33 % GPU, 123 frames in 23 s). `--gl=vulkan` stayed at 0 % GPU, even with `VK_DRIVER_FILES` pointing at the NVIDIA ICD. `render.sh` now picks angle-egl whenever `nvidia-smi` exists. Check with `nvidia-smi --query-gpu=utilization.gpu --format=csv` while it renders.

## How Higgsfield launch films open: the first 3 s of 29 films (2026-12-03)
Checked frame by frame at 4 fps (every Higgsfield video.twimg.com link in `references/`, `motion-styles/`, `transitions/`).
- **Frame 0 is never black and never still.** Something moves in the first frame: a title building, or footage already mid-action. Only 2 of 29 fade in, and they take about 0.3 s.
- **Name first (about 15/29).** The product name is the first thing you see, huge, heavy and in caps: AD MULTIPLIER, PRODUCTION SKILLS BUNDLE, EXPLAINER, AI MOTION DESIGNER, Shorts Studio, 100 % CASHBACK. It builds in 0.3–0.6 s (letters assemble, a glitch, a scale settle) and is readable by about 0.7 s. The co-brand sits small above it ("Higgsfield × Claude", "powered by Gemini Omni"). Usually on white or cream with lime and pink accents. By 2.5–3 s it hands over to the UI or the output.
- **Output first (about 9/29).** A spectacular generated shot full frame from frame 0 (an arena, a crowd fight, a giant mask, a TV host, a chase). The first cut comes within 1–1.5 s, and the name often slams over the footage by about 1.5–2.5 s ("KLING IS BACK", "GENJUTSU").
- **Statement (2/29).** Kinetic words, one beat each: "Say goodbye to AI slop", "DON'T / LOOK / DOWN".
- **UI first (4/29).** The real app with the output already playing inside it.
- None of them opens by explaining how it works. Name or spectacle comes first, and the "how" (inputs → result) arrives at 3–10 s.
- For AdFlex: open on motion, with AdFlex first in the lockup and the partner small. A small card on a dark frame reads as slow next to these.

## Cut a beat-synced music edit on whole beats (avatar6-hero v23, 2026-12-03)
To drop shots from the middle of a cut whose music is arranged to the picture, jump the picture by a whole number of beats (v23: 5.0 s = 10 beats at 120 BPM) and play the old composition inside two Sequences (the second with `from={-cutB}`). The music then cuts on the beat and stays in sync after the jump, and the SFX that land on later cuts stay in place, with no re-arrangement. A SFX whose loudest point is just after its start (the whoosh) still lands on the new cut if the second segment begins on the old cut.
Also: a hook of TTS voices came out 4–5 LUFS under the music body (−20.9 vs −16.5). Measure the loudness of each section, not only the whole file.

## Dive into a screen in the plate (alfa-agents-hero v6, 2026-12-05)
- Put the world *inside the same `Cam`* as the plate, pinned to the screen with `quadMatrix(1920, 1080, SCREEN)`. If you transform the quad separately, it drifts off the laptop as soon as the camera rotates.
- Push with `s = 1.04 * 20^d` around the screen centre and shift that centre to frame centre by `d`. Exponential scale reads as constant speed, and at `d = 1` the screen covers the frame.
- Cut to the full-frame world under streaks + a flash + a prism fringe (two tinted copies offset ±20 px, `screen` blend). The pull back out of a screen is the same move in reverse.
- CSS 3D worlds: keep each object only while `z − camZ < perspective − 80`, since anything past the lens flips. To dive *through* a card, put the camera at `card.z − 0.92 · perspective`.
- For a tile-by-tile "the room builds itself" reveal, use one `clip-path: path()` holding every tile's rect: one video layer, not one video per tile.
- For speed ramps on a Magi clip, use `<Still frame={f(t)}>` with any time curve instead of `playbackRate`.

## Replace "cheap" transitions with real camera moves and exact match cuts (alfa-agents-hero v7, 2026-12-05)
The team called v6's transitions cheap: every cut was hidden under a flash, streaks, a prism fringe or a whip, and every dive used an exponential rush. v7 fixed this:
- **Make the hard hand-overs with first→last-frame generation.** Magi 2 with `end_frame_url` (175 credits, 5 s, 1080p) gives one continuous camera move between two shots: over her shoulder into the real UI, and an empty desk through the screen. Start the clip on the exact frame the previous shot ends on, and that cut disappears.
- **Measure match cuts on the render, don't estimate them.** Crop the two frames on either side of the cut with an ffmpeg `drawgrid` and read the object's centre and size. Estimates from the source clip were 100–200 px off. Mirror one side when the shapes face opposite ways (a crescent).
- **To land a CSS 3D camera inside a card, ease in log(distance), not in z.** Use a Hermite in log space that ends with zero slope. The card then grows at an even rate and settles, instead of snapping in during the last frames.
- **A rounded card that clips a clip needs `position: relative`.** A clip wrapped in `AbsoluteFill` inside a rounded card needs `position: relative` on the card, or `overflow: hidden` doesn't clip it.


## Put a feature's work around a real person: plain-set clip, local matte, graphics in between (alfa-agents-hero v10, 2026-12-05)
To show a product doing its jobs around a person (her brand pulled into a kit, ads appearing, a calendar floor), generate the person on a **plain, empty, evenly lit set**. Put "no objects, no screens, no text" and "clean silhouette, hair and hands separated from the background" in both the still prompt and the clip prompt. Then:
- Cut her out locally with `@remotion/video-matting` (MODNet, `scripts/matte.mjs`, about 1 minute per 5 s clip on the RTX 3060, 0 credits).
- Layer the frame as: plate → graphics → the matte, with the same `trimBefore` and `playbackRate` on the plate and on the matte (`transparent` on the webm). The graphics sit in the room, behind her.
- Text and UI she should not hide (replies, labels) go above the matte.
- When the plate's background has artefacts (Magi added dark blurry blobs behind her in one clip), replace it with the brand page under the matte instead of regenerating.
- On a crane, `mix-blend-mode: multiply` keeps her shadow on top of a floor graphic. Tilting it 32° → 0° while scaling it 1 → 0.64 followed a Magi crane-up closely enough.
- The matte is derived, so keep it out of `media.tsv` and have `render.sh` rebuild it when it's missing.

## Cut on the music's beat grid, then measure the offset on the mix (alfa-agents-hero v11, 2026-12-05)
For a generated track, get the tempo and beat times with librosa (`beat_track`). Lay every shot length out in beats (at 123 BPM / 30 fps, one beat = 14.63 frames) and choose the music's start so that its final hit lands where the end card cuts in. The beat tracker's phase can be a few frames off: render once, list the strong onsets of the mix (`onset_strength` + `peak_pick`), compare them with the cut frames and shift `trimBefore` by the difference (it was 4 frames here). ElevenLabs Music returned 28.5 s for an 18 s request, at full energy from the first bar, so plan to take the end of the track rather than the start.

## Letter windows onto a light scene need a contrasting fill
When a title's letters become windows onto the next shot (alfa-agents-hero `IntroStretch`), a light shot on a light page makes the word disappear. Put the subject's matte over a saturated brand colour inside the windows, then fade that colour to the real background as the camera pushes through. To land a UI press on a real gesture, measure the fingertip and its frame on a draft render, not on the source: playback rate and trim shift it by a few frames.

## Labels are not a script (alfa-agents-hero v17, 2026-12-07)
- Loose labels per shot («Brand, pulled.», «Shots.», «Live.») read as "no script" to the team, even when every shot works. Write the on-screen text as one sentence that each shot finishes: a subject in the opening ("Your AI marketing team" → "One message."), then one verb per shot ("It reads your site." / "Builds your brand kit." / … / "You sent one message.").
- Check each verb against the agent's real tools before using it. "Drafts replies" is true for ALFA; "answers comments" isn't, because no tool sends a reply.
- Longer lines hit the subject. Render one still per beat and check that no line sits behind her matte (hair).

## VO over generated music (alfa-agents-hero v18, 2026-12-07)
- The ElevenLabs VO came in at −19.5 LUFS, and the music at the volume we used before (0.4) measured −19.1 LUFS, so the voice would have been buried. Duck the music about 9 dB under each phrase (4-frame ramps) and bring it back up between phrases. Measure both stems with `ebur128` before the first render.
- A generated track that is too short can be lengthened for free. Repeat whole bars (12 beats) that start on a kick, with a 12 ms crossfade (`make_music.sh`). The beat grid holds, and the final hit moves later by exactly the length repeated.
- To check a VO without a local Whisper, use `inspect_audio` (0 credits). It transcribes the take and compares it with the script, which also catches a stage direction read aloud. Use `silencedetect` (−38 dB, 0.18 s) for the phrase boundaries.
