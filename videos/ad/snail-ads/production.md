# Snail ads: production notes

## Script (VO times, from the team)
**snail (12.8 s)**
| Time | Line | On screen |
|---|---|---|
| 0.0–1.8 | ليش شغلك ماشي على حلزونة؟ | hook «بسرعة حلزونة؟» |
| 2.1–4.0 | لأنك ما عندك اشتراك أدفلكس! | caption |
| 4.2–6.3 | أكثر من مية موديل ذكاء اصطناعي، | caption («100» in Outfit) |
| 6.5–8.5 | صور وفيديو وجدولة وإعلانات، | caption |
| 8.7–9.9 | كله باشتراك واحد. | caption |
| 10.2–12.0 | يبدأ من تسعطعش دولار بالشهر. | end card from 10.1 |

**content-machine (11.5 s)**
| Time | Line | On screen |
|---|---|---|
| 0.0–2.1 | لسا تسوي محتواك وتنزله بإيدك؟ | hook «كل بوست بإيدك؟» |
| 2.5–4.4 | أدفلكس مكينة محتوى كاملة: | caption |
| 4.7–8.7 | تسوي الصور والفيديو والكابشن، وتجدولها على كل حساباتك. | caption |
| 9.0–10.7 | يبدأ من تسعطعش دولار بالشهر. | end card from 8.95 |

**claude (11.9 s)**
| Time | Line | On screen |
|---|---|---|
| 0.0–2.7 | لسا تفتح عشر أدوات عشان إعلان واحد؟ | hook «10 أدوات لإعلان واحد؟» |
| 3.1–5.3 | اربط أدفلكس بكلود | caption |
| 5.6–7.9 | واطلب بالكلام: صورة، فيديو، إعلان، جدولة… | caption |
| 8.2–8.9 | ويسويها لك. | caption |
| 9.3–11.0 | يبدأ من تسعطعش دولار بالشهر. | end card from 9.25 |

## Current cut (v1)
- `renders/snail-ads-<ad>-<9x16|16x9>-v1.mp4`, built with `build/remotion` (`COMP=<ad>-<fmt> NAME=snail-ads-<ad>-<fmt> bash render.sh v1`).
- The raw clips are 10.04 s, 1280×720, 24 fps; their own audio is muted. The 9:16 cut crops around x = 45 % of the frame (an upscale from 720p).
- Caption groups inside a line are timed by character share. Swap in word timestamps when faster-whisper is set up.
- End card: logo, «يبدأ من $19 بالشهر», «يشتغل مع» Claude + MCP chips, adflex.ai. No ChatGPT chip until the integration is confirmed (brand.md).
- Music: `music_instrumental.wav` at 0.2 under the VO, 0.8 s fade at the end; click.wav as the logo lands.

## Credits
| Date | What | Credits | Approved by |
|---|---|---|---|

## Versions and feedback
- v0 (2026-12-01): a quick ffmpeg/libass cut outside the repo (yellow captions, Vazirmatn). Rejected: «زبطهم بنفس النمط واستخدم الي موجود من هاي الريبو».
- v1 (2026-12-01): rebuilt in Remotion with the repo styles.

## Open items
- Upload the clips, VOs and music to AdFlex and fill in the URLs in `build/remotion/media.tsv` (paths and sha256 are there).
- Higher-res raw footage would make the 9:16 cuts sharper.
