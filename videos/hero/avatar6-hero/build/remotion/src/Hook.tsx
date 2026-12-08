/*
 * Cold-open hook v6 (2026-12-03). The team: «اي شخصية واي صوت بتعمل اي فيديو... نص في البداية وبعدها شوتات اربعه
 * ... ولازم الشخصية تحكي», then «خلينا ع شخصية لانا بس اعمل الها فيديو بالعربي في الشوتات الاولى الاربعة».
 *   0–1.5 s  ANY CHARACTER. / ANY VOICE. / ANY VIDEO. over the four clips playing (muted), dimmed. Team: «الشوتات في
 *            الاول لازم تكون فيدوهات وبتتحرك».
 *   1.5 s →  four real HeyGen Avatar 6 clips (photo + Arabic voice line), one sentence relayed across four places,
 *            match-cut: every clip is scaled so her eyes land on the same point.
 *              m1 sea      EN "Hi! I never filmed this video."
 *              m2 rooftop  ES "Todo salió de una sola foto…"
 *              m3 studio   EN "…and just one little voice note."
 *              h4 night    AR «وبطلع بأي مكان، وبأي لغة!»
 *            Team: «ليه كله عملته بالعربي» — Arabic in one shot only (h1–h3 were all-Arabic, kept in assets.md).
 *            Arabic subtitle pill (what she says) + the English line as a wake-typed caption (the site file is silent).
 *   end      "AVATAR 6" with the AdFlex × HeyGen lockup over her last frame, then the Video.
 * The v4 and v5 hooks are kept in HookV4.tsx and HookV5.tsx.
 */
import React from "react";
import { AbsoluteFill, Audio, Freeze, Img, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { cond, ip, OUT } from "./lib";
import { Subtitle, TypeCap, Video } from "./Video";

const W = 1920;
const H = 1080;
const PINK = "#F83AAE";
const INTRO_S = 1.5;
/** v23: her voice +5 dB so the hook (−20.9 LUFS) sits near the body (−16.5). */
export const VOICE_GAIN = 1.8;
const END_S = 1.3;
// Match cut: each clip is scaled by Z about its eyes and moved so the eyes sit on EYE_TO.
const Z = 1.18;
const EYE_TO = { x: 960, y: 290 };
export type Line = { clip: string; dur: number; eye: { x: number; y: number }; vol: number; lang: "EN" | "ES" | "AR"; said: string; en: string[]; keep: string[] };
export const LINES: Line[] = [
  { clip: "m1", dur: 2.8, eye: { x: 940, y: 300 }, vol: 1, lang: "EN", said: "Hi! I never filmed this video.", en: ["Hi! I never filmed", "this video."], keep: ["never"] },
  { clip: "m2", dur: 2.8, eye: { x: 940, y: 290 }, vol: 1.6, lang: "ES", said: "Todo salió de una sola foto…", en: ["It all came from", "one photo…"], keep: ["photo…"] },
  { clip: "m3", dur: 2.8, eye: { x: 940, y: 282 }, vol: 1, lang: "EN", said: "…and just one little voice note.", en: ["…and just one", "little voice note."], keep: ["voice"] },
  { clip: "h4", dur: 2.8, eye: { x: 947, y: 268 }, vol: 1, lang: "AR", said: "وبطلع بأي مكان، وبأي لغة!", en: ["I show up anywhere.", "In any language."], keep: ["language."] },
];
const starts = LINES.reduce<number[]>((acc, l, i) => [...acc, i === 0 ? INTRO_S : acc[i - 1] + LINES[i - 1].dur], []);
const END_AT = starts[3] + LINES[3].dur;
export const HOOK_S = END_AT + END_S;

/** A clip placed for the match cut, with a slow push on her eyes. `still` freezes it on a frame (the photo). */
export const Placed: React.FC<{ l: Line; push?: number; durS: number; still?: number; fromS?: number; holdFrom?: number }> = ({
  l,
  push = 0.04,
  durS,
  still: stillProp,
  fromS = 0,
  holdFrom,
}) => {
  const f = useCurrentFrame();
  // holdFrom (v24): freeze on that frame once the clip runs out, so a shot can outlast its clip under a push-through.
  const still = holdFrom !== undefined && f > holdFrom ? holdFrom : stillProp;
  const { fps } = useVideoConfig();
  const z = Z + push * Math.min(1, f / (durS * fps));
  const tx = EYE_TO.x - l.eye.x * z;
  const ty = EYE_TO.y - l.eye.y * z;
  const v = <OffthreadVideo src={staticFile(`clips/${l.clip}.mp4`)} trimBefore={Math.round(fromS * fps)} muted style={{ width: W, height: H }} />;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div style={{ position: "absolute", width: W, height: H, transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${z})` }}>
        {still !== undefined ? <Freeze frame={still}>{v}</Freeze> : v}
      </div>
    </AbsoluteFill>
  );
};

/** A 3-frame settle on every cut: a touch of zoom and blur that clears. */
export const CutSettle: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const p = ip(f, [0, 4], [1, 0], OUT);
  return <AbsoluteFill style={{ transform: `scale(${1 + 0.035 * p})`, filter: p > 0.01 ? `blur(${p * 7}px)` : undefined }}>{children}</AbsoluteFill>;
};

/** Intro: the four clips flick by (playing, muted, from 1.2 s so they differ from the shots), dimmed, under the three statements. */
const Intro: React.FC = () => {
  const { fps } = useVideoConfig();
  const each = Math.round((INTRO_S / LINES.length) * fps);
  return (
    <AbsoluteFill style={{ background: "#0B0912" }}>
      {LINES.map((l, i) => (
        <Sequence key={i} from={i * each} durationInFrames={i === LINES.length - 1 ? Math.round(INTRO_S * fps) - i * each : each}>
          <CutSettle>
            <Placed l={l} durS={INTRO_S / LINES.length} push={0.05} fromS={1.2} />
          </CutSettle>
        </Sequence>
      ))}
      <AbsoluteFill style={{ background: "rgba(8,5,20,.5)" }} />
    </AbsoluteFill>
  );
};

/** End lockup over her last frame: "AVATAR 6" landing letter by letter, AdFlex × HeyGen above. */
const EndTitle: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dim = ip(f, [0, 0.3 * fps], [0, 1], OUT);
  const lock = spring({ frame: f - Math.round(0.3 * fps), fps, config: { mass: 0.6, stiffness: 140, damping: 12 } });
  const l = LINES[3];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, filter: `blur(${dim * 10}px)` }}>
        <Placed l={l} durS={END_S} push={0.02} still={Math.round((l.dur - 0.1) * fps)} />
      </div>
      <AbsoluteFill style={{ background: `rgba(8,5,20,${0.55 * dim})` }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 10, opacity: Math.min(1, lock * 1.5), transform: `translateY(${(1 - lock) * 16}px)` }}>
          <Img src={staticFile("adflex-logo.png")} style={{ height: 56, filter: "drop-shadow(0 2px 12px rgba(0,0,0,.45))" }} />
          <span style={{ fontFamily: "Outfit", fontWeight: 600, fontSize: 40, color: "rgba(255,255,255,.75)", marginTop: 4 }}>×</span>
          <span style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 46, color: "#fff", marginTop: 2 }}>HeyGen</span>
        </div>
        <div style={{ display: "flex", ...cond(900, 112), fontSize: 300, lineHeight: 0.9, letterSpacing: -6, whiteSpace: "pre" }}>
          {"AVATAR 6".split("").map((ch, i) => {
            const p = spring({ frame: f - Math.round((0.04 + i * 0.035) * fps), fps, config: { mass: 0.5, stiffness: 190, damping: 14 } });
            return (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  color: ch === "6" ? PINK : "#fff",
                  opacity: Math.min(1, p * 2),
                  transform: `translateY(${(1 - p) * 60}px) scale(${1.35 - 0.35 * p})`,
                  filter: `blur(${Math.max(0, 1 - p) * 10}px)`,
                  textShadow: "0 6px 40px rgba(4,2,14,.55)",
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Hook: React.FC = () => {
  const { fps } = useVideoConfig();
  const F = (s: number) => Math.round(s * fps);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Sequence name="hook: intro, the four photos" durationInFrames={F(INTRO_S)}>
        <Intro />
      </Sequence>
      <TypeCap lines={["Any character."]} keep={["character."]} startS={0.03} endS={0.5} size={150} centre />
      <TypeCap lines={["Any voice."]} keep={["voice."]} startS={0.53} endS={1.0} size={150} centre />
      <TypeCap lines={["Any video."]} keep={["video."]} startS={1.03} endS={INTRO_S} size={150} centre />

      {LINES.map((l, i) => (
        <Sequence key={l.clip} name={`hook: ${l.clip} ${l.lang} «${l.said}»`} from={F(starts[i])} durationInFrames={F(l.dur)}>
          <CutSettle>
            <Placed l={l} durS={l.dur} />
          </CutSettle>
          <Audio src={staticFile(`clips/${l.clip}.mp4`)} volume={l.vol * VOICE_GAIN} />
        </Sequence>
      ))}
      {LINES.map((l, i) => (
        <React.Fragment key={`t${i}`}>
          {l.lang !== "EN" && <Subtitle lang={l.lang} text={l.said} startS={starts[i] + 0.04} endS={starts[i] + l.dur} bottom={292} />}
          <TypeCap lines={l.en} keep={l.keep} startS={starts[i] + 0.04} endS={starts[i] + l.dur} />
        </React.Fragment>
      ))}

      <Sequence name="hook: AVATAR 6 lockup" from={F(END_AT)} durationInFrames={F(END_S)}>
        <EndTitle />
      </Sequence>

      {[0, 1, 2].map((i) => (
        <Sequence key={`k${i}`} from={F(i * 0.5)} durationInFrames={F(0.3)}>
          <Audio src={staticFile("audio/click.wav")} volume={0.7} />
        </Sequence>
      ))}
      <Sequence from={F(END_AT)} durationInFrames={F(1.2)}>
        <Audio src={staticFile("audio/stab.mp3")} volume={0.45} />
      </Sequence>
    </AbsoluteFill>
  );
};

/** Preview: the hook, then the current opening for 2.6 s. */
export const HookPreview: React.FC = () => {
  const { fps } = useVideoConfig();
  const hookF = Math.round(HOOK_S * fps);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Sequence durationInFrames={hookF}>
        <Hook />
      </Sequence>
      <Sequence from={hookF}>
        <Video />
      </Sequence>
    </AbsoluteFill>
  );
};
