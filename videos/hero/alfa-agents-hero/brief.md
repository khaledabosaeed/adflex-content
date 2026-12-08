---
title: "ALFA: one message, a whole marketing team"
slug: "alfa-agents-hero"
status: "editing: cut v22 = v17 + acceleration + the message becoming the end card (16.8 s); cut v17 = the base (silent hero, 19.3 s; team 2026-12-07 prefers it to the clock cuts); parked: cut v21 = the one-hour launch opening on the big ALFA word, song only, lines on screen (30.4 s, ad/social; v19 has the VO)"            # idea / script approved / stills / animating / editing / done / published
type: "hero"
format: "20 s, 16:9, 1920×1080, 30 fps, silent loop"
language: "English (on-screen labels only)"
adflex_account: "devAdflex for generation (prod balance is 0)"
characters: ""            # new cast, sheet in characters/ once the look is approved
motion_styles: [status-line-zoom, deliverables-parade, output-in-context]
cta: ""                   # hero: the page carries the button; end line only
production_chat: ""
cost_credits: 5939
final_url: ""
published: false
---

# ALFA: one message, a whole marketing team

## Goal
- **Why this video exists:** a website hero for ALFA that shows the agent working as a whole marketing team, from one message to a finished, posted campaign.
- **Audience:** founders and marketers who run a brand's marketing themselves.
- **Where it runs:** adflex.ai (ALFA page or home hero), autoplay, muted, looping. TODO: confirm which page, and whether it replaces [alfa-hero](../alfa-hero/brief.md).
- **Success metric:** TODO.

## Idea
A founder at her desk at night sends ALFA one message. ALFA splits it into a team's jobs (research, plan, create, post, reply), and each job writes its own status line while the real outputs pile up. At the same framing, night becomes morning: her campaign is live, and she's reading the comments.

## Reference
OpenAI dots × Higgsfield "Always-on agents" (60 s, 2.0M views): https://whatships.com/videos/dots-higgsfield/ · mp4 https://video.twimg.com/amplify_video/2104988742406844416/vid/avc1/1920x1080/wR269YSJgZMcTFCx.mp4

What we take: a real person types one line at night → the agent splits it into named jobs, each with a self-typing status line → real outputs fly past as stacks and grids → back to the person → a clean loop to the opening lockup. Cut down from 60 s to the 18 s hero length (hero rules).

What we don't take: their mascots, their look, their story (an app), their music.

## Honesty note
The team chose motion-built UI over a new recording (2026-12-05), an exception to the "real chat recordings" rule in CLAUDE.md. The composer comes from workflow-hero's real recording; every job and status line must still name something ALFA really does.

## Motion styles
- [status-line-zoom](../../../motion-styles/status-line-zoom.md): one giant status line per job, then the real log at reading size.
- [deliverables-parade](../../../motion-styles/deliverables-parade.md): the real outputs of the run, each with a small label.
- [output-in-context](../../../motion-styles/output-in-context.md): the result in a social feed on her phone.
- Transitions: [pixel-square-burst](../../../transitions/pixel-square-burst.md) on send, [dive-through](../../../transitions/dive-through.md) as the one bold move, [render-reveal](../../../transitions/render-reveal.md) for night → morning at the same framing, [hard-cut-blur-settle](../../../transitions/hard-cut-blur-settle.md) everywhere else.

## What ALFA really does (checked in adflex-be, 2026-12-05)
Every job label must be one of these tools: `scan_brand_url` / `sync_verified_instagram_style` (learns the brand), `scan_competitor_url` and `web_search` (research), `plan_content_calendar` (plan), the gen tools (images, video, voice, music), `draft_post` / `schedule_post` / `publish_post` (post), `list_inbox_comments` (reads comments and **drafts** replies; the person sends them), `get_post_insights` (results). Meta ad campaigns (`build_ad_campaign`, `launch_ad_campaign`) exist only on the `staging` branch, not on prod, so they stay out.

## Files
- [production.md](production.md): script, shot list, versions, feedback
- [assets.md](assets.md): full links to every asset
- `build/`: editing scripts (Remotion builds: `build/remotion/`, from `templates/remotion-video`)
