# AdFlex Content

The working repo for AdFlex's social reels, ads and website hero videos: ideas, scripts, characters, references and links to every generated asset. AI assistants should start with [CLAUDE.md](CLAUDE.md).

## Layout
```
CLAUDE.md               instructions for AI assistants (AGENTS.md links to it)
brand/                  colours, logo, tone, end-card rules; fonts/, marks/ (ALFA, Claude), sfx/
characters/             recurring characters: look, reference links, voice, prompts
references/<type>/      viral videos we adapted and where to search, by type
motion-styles/          reusable motion styles copied from references, by type
transitions/            reusable shot-to-shot transitions, each with its reference link and recipe
videos/
  ad/                   paid ads: presenter/narrator demos AdFlex, ad CTA
  social/               no-dialogue viral comedy reels ending on an AdFlex card
  hero/                 16:9 website heroes and product promos; hero/README.md holds the hero rules
  <type>/<slug>/
    brief.md            goal, audience, idea, reference, status (frontmatter)
    production.md       script/timeline, versions, feedback, lessons
    assets.md           full links to every image, clip and audio file
    build/              editing scripts; build/remotion/ for Remotion builds (media.tsv lists git-ignored clips)
    renders/            outputs (git-ignored)
templates/new-video/    copy this to start a video
templates/remotion-video/  starter Remotion build (setup.sh, lib.tsx, Sound, render.sh)
templates/motion-style.md  copy this to add a motion style
lessons/                model and editing lessons
tools/                  reusable scripts (fetch_media.sh, talking-head-reel, ...)
```

## Videos
Status as of 2026-11-20.

### Ads (`videos/ad/`)
| Slug | Video | Format | Status |
|---|---|---|---|
| [mcp-reel](videos/ad/mcp-reel/brief.md) | Adnan talks, ads pop around him, chat demo, connect in one click | 45 s, 9:16, Arabic | v12 done |
| [ugc-reel](videos/ad/ugc-reel/brief.md) | "Claude + AdFlex = UGC machine" | 48 s, 9:16, Arabic | v7 done |
| [alfa-agent-reel](videos/ad/alfa-agent-reel/brief.md) | ALFA: a full campaign from one line | 24 s, 9:16, Arabic | v3 done |
| [hayla-launch-reel](videos/ad/hayla-launch-reel/brief.md) | «الإطلاق بكرا»: Saudi family launches the «هيلة» can overnight | 40 s / 35 s, 9:16 | v16 + v6 done |
| [zaatar-cat-reel](videos/ad/zaatar-cat-reel/brief.md) | Zaatar the cat: "I made this ad in one chat" | 42 s, 9:16, Arabic | v4 done; re-record screens on prod |
| [snail-ads](videos/ad/snail-ads/brief.md) | Three snail ads: «شغلك ماشي على حلزونة», content machine, AdFlex + Claude; price end card | 3 × 11.5–12.8 s, 9:16 + 16:9, Gulf Arabic | v1 rendered, awaiting review |

### Social (`videos/social/`)
| Slug | Video | Format | Status |
|---|---|---|---|
| [hajja-cheetah-reel](videos/social/hajja-cheetah-reel/brief.md) | الحجة with a cheetah: "where does the money come from?" | 13 s, 9:16 | v4 done |
| [hajja-construction-reel](videos/social/hajja-construction-reel/brief.md) | الحجة out-works the men on a building site | ~44 s, 9:16 | Draft; 6 shots + music to go |
| [mammoth-wash-reel](videos/social/mammoth-wash-reel/brief.md) | Stone Age mammoth wash | 20 s, 9:16 | Re-cut; realistic re-shoot pending |

### Hero (`videos/hero/`)
| Slug | Video | Format | Status |
|---|---|---|---|
| [bloom-hero](videos/hero/bloom-hero/brief.md) | "Bloom · بلوم" coffee-cart GPT Image 2.6 hero | 16:9 + social | v4 final |
| [diner-hero](videos/hero/diner-hero/brief.md) | "Al's Diner" hero | 16:9 + social | Superseded by Bloom |
| [genjutsu-promo](videos/hero/genjutsu-promo/brief.md) | Genjutsu swap tool promo | 20 s, 16:9 | Final |
| [workflow-hero](videos/hero/workflow-hero/brief.md) | "Workflow × ALFA" hero: one sentence to ALFA builds and runs a real workflow | 21.8 s, 16:9, loop with music + SFX | v18 (final quality: ProRes master, new music + SFX, upscaled story) rendered, awaiting review |
| [alfa-hero](videos/hero/alfa-hero/brief.md) | "The bored trip": bored at her desk, Leen asks ALFA to take her somewhere wild and tours the rooftops, a boxing ring and the desert, prompting her way out of each jam until ALFA takes her home | 16 s, 16:9, silent loop | v27 cut (ring-fight hook, rewind transition to the start, tightened, 30.3 s), v26 cut (the ring fight as a hook up front, 31.5 s), v25 cut (longer shots, the ring as one take, hits on every punch, slow-motion fall, 27.47 s), v20 cut with music, SFX on every transition + end card, v18 silent for the site (script v15: no brands, she goes into her screen, Leen carries every transition) |
| [avatar6-hero](videos/hero/avatar6-hero/brief.md) | "She can't film today": HeyGen Avatar 6 on AdFlex. Lana, in rollers and a face mask, gives AdFlex one photo and a voice note, and her avatar does the launch video while outfits and places swap | 24 s, 16:9, silent + music cut | Cut v24: the problem stamped big over shot 1, AdFlex · HeyGen Avatar 6 over the run, upload of the sea photo that comes alive as Avatar 6 and talks, four talking clips (EN / AR / EN / ES) joined by push / whip / wash, then the eye-dive ending, on the new "clean" electronic bed (punched up) with a new SFX set; v23: a cold-open hook before the v22 body; v22: fast-typed condensed caps with a pink wake (from Higgsfield Ad Multiplier), ES/AR speech subtitles, "Any language." ending on العربية; v20: ALFA box captions; v19: more captions, ES/AR speech subtitles and an "Any language." beat landing on العربية; v18: v10's picture + the model-name intro over shot 1, the energetic music bed + SFX, a dive into her pupil, then a pull-back out of the laptop onto Lana alone, sipping, and a cut-in on her smile (Maya cut); clearer captions with an accent word; the intro lockup again as the end card; louder music; "Any place." is now a seaside terrace with a whip-pan in; awaiting review; WebM next |
| [astra-mcp-hero](videos/hero/astra-mcp-hero/brief.md) | "AdFlex MCP × GPT-6.2 Astra": Sama asks ChatGPT for a white horse in the desert, and her prompt builds the scene, then the film, ads and posts | ~18.5 s, 16:9, silent loop | Animatic v1 (placeholders, no credits) awaiting review |
| [alfa-agents-hero](videos/hero/alfa-agents-hero/brief.md) | "One message, a whole marketing team": SAHAR's jewellery designer sends ALFA one line, and ALFA does the whole team's jobs around her in one lavender studio, ending on her post live beside her | 20 s, 16:9, silent loop | **Cut v22** (16.8 s): v17, then the shots speed up into 2-beat cuts (Reels. / All month. / Live. / Replies.), a slow-down on her laugh, and her opening message flying back and turning into the end card's button. It is built on cut v17, which the team prefers to the clock cuts. Parked: cut v21 (30.4 s: opens on the big ALFA word, then the 60:00 challenge, then v20). Cut v20 (28.5 s, song only with the lines on screen; v19 is the VO version: «No agency. No team. One hour to launch a brand.», a launch clock and a board that fills up on a 123 BPM grid; for ads and social). Cut v17 is the silent hero (19.3 s; a fast opening with the film's peaks inside the ALFA letters, the action from 2.2 s, and a line per shot: «One message. It reads your site. Builds your brand kit…»). Before that, cut v16 (Script v11: the morning phone replaced by the result in the studio, she laughs at her live post as likes count to 1,282; «SCHEDULED. ALL MONTH.» over a month on the floor; before that Script v10's action sequence on a 123 BPM grid); 5939 credits on dev (reference: OpenAI dots × Higgsfield) |
| [happywan-hero](videos/hero/happywan-hero/brief.md) | "HappyWan on AdFlex": one invented perfume ad film shows the model feature by feature (45 s take, 50 references, several edits in one pass, any language, first + last frame, extend), MAGI-2 card format | ~24.5 s, 900×600 card, silent loop | Script v1 awaiting approval (no credits) |

**Nothing has been published.** Some posts exist as drafts only.

## Not in the repo
- **Rendered videos** (`*.mp4`, `*.mov`) are git-ignored. Put finals in the shared Drive and link them in `brief.md`.
- **Lost build scripts:** the original editing scripts lived in temporary sessions and are gone. `production.md` describes how each cut was built.

## Setup
See [SETUP.md](SETUP.md) for what to install, and run `bash tools/check_setup.sh` to see what's missing on your machine.

## Getting started
```bash
git clone <repo-url> && cd adflex-content
claude      # or any AI assistant; it reads CLAUDE.md
```
Connect the AdFlex MCP in your own client and sign in with your own AdFlex account (see `.mcp.json`).
