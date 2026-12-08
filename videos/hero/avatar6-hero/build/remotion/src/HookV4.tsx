/*
 * Cold-open hook v4 (2026-12-03). The team: «بدي ياك تفهم المشاهد من المودل ونشدو من اول لقطة» — the first shot has
 * to show what Avatar 6 does (one photo + one voice note → a full talking video) and hook at the same time.
 *   0–0.7 s     ONE PHOTO + ONE VOICE NOTE: Lana's photo as a card on dark, a voice-note pill with a live waveform
 *               under it. Slow push in.
 *   0.7–1.5 s   = A FULL VIDEO: the card grows to full bleed and the photo wakes up mid-word (card-to-fullbleed).
 *   1.5–3.0 s   ANY PLACE: the full frame shrinks into the top-left cell of a 2×2 grid, three more places pop in.
 *   3.0–4.05 s  EVERY EXPRESSION: three 0.35 s punch-ins, each with an expression tag top left.
 *   4.05–6.05 s ANY LANGUAGE: close-up, she speaks Arabic (AR subtitle).
 * PLACEHOLDERS: shots 2 and 5 use MAGI-2 clip A (silent). The real shots are two Avatar 6 generations from photo A
 * with a voice note each (English, Arabic); the voice note in shot 1 is then her real line.
 * HookPreview = the hook, then the first seconds of the current Video.
 */
import React from "react";
import { AbsoluteFill, Audio, Freeze, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { INOUT, ip, OUT, cond } from "./lib";
import { Subtitle, TypeCap, Video } from "./Video";

const W = 1920;
const H = 1080;
const BG = "#0B0912";
const PINK = "#F83AAE";
const S1 = 0.7; // photo wakes, card grows
const GROW = 0.4;
const S3 = 1.5; // grid
const SHRINK = 0.35;
const S4 = 3.0; // expressions
const FAST = 0.35;
const S5 = S4 + 3 * FAST; // Arabic
const AR_S = 2.0;
export const HOOK_S = S5 + AR_S;

// The photo card (shot 1) in frame pixels.
const CARD_W = 1000;
const CARD_H = (CARD_W * H) / W;
const CARD = { x: (W - CARD_W) / 2, y: 440 - CARD_H / 2, w: CARD_W, h: CARD_H };
// The grid (shot 3).
const GAP = 10;
const CELL_W = (W - GAP * 3) / 2;
const CELL_H = (H - GAP * 3) / 2;
const cellRect = (i: number) => ({ x: GAP + (i % 2) * (CELL_W + GAP), y: GAP + Math.floor(i / 2) * (CELL_H + GAP), w: CELL_W, h: CELL_H });

type Shot = { clip: string; at: number; origin: string; zoom: number; tag?: string };
const GRID_REST: Shot[] = [
  { clip: "b", at: 1.0, origin: "50% 32%", zoom: 1.3 }, // rooftop
  { clip: "c2", at: 0.6, origin: "45% 32%", zoom: 1.25 }, // sea
  { clip: "c", at: 1.0, origin: "50% 35%", zoom: 1.3 }, // night street
];
const EXPR: Shot[] = [
  { clip: "a", at: 0.35, origin: "50% 28%", zoom: 1.35, tag: "Surprised" },
  { clip: "c2", at: 3.55, origin: "45% 30%", zoom: 1.35, tag: "Laughs" },
  { clip: "b", at: 2.9, origin: "50% 30%", zoom: 1.4, tag: "Smiles" },
];
const AR_SHOT: Shot = { clip: "a", at: 2.2, origin: "50% 30%", zoom: 1.2 };

/** A clip filling a W×H box, zoomed on `origin`, with a slow push. */
const Clip: React.FC<{ s: Shot; push?: number; durS: number }> = ({ s, push = 0.03, durS }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = Math.min(1, f / (durS * fps));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${s.zoom + push * p})`, transformOrigin: s.origin }}>
        <OffthreadVideo src={staticFile(`clips/${s.clip}.mp4`)} trimBefore={Math.round(s.at * fps)} muted style={{ width: W, height: H }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** A W×H scene drawn into a rect (scaled to fit its width, cropped to its height). */
const InRect: React.FC<{ r: { x: number; y: number; w: number; h: number }; radius: number; style?: React.CSSProperties; children: React.ReactNode }> = ({
  r,
  radius,
  style,
  children,
}) => {
  const k = Math.max(r.w / W, r.h / H);
  return (
    <div style={{ position: "absolute", left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: radius, overflow: "hidden", ...style }}>
      <div style={{ position: "absolute", width: W, height: H, left: (r.w - W * k) / 2, top: (r.h - H * k) / 2, transform: `scale(${k})`, transformOrigin: "0 0" }}>
        {children}
      </div>
    </div>
  );
};
const lerpRect = (a: { x: number; y: number; w: number; h: number }, b: typeof a, p: number) => ({
  x: a.x + (b.x - a.x) * p,
  y: a.y + (b.y - a.y) * p,
  w: a.w + (b.w - a.w) * p,
  h: a.h + (b.h - a.h) * p,
});

/** Lana, shots 1–3: the frozen photo, then the same frame waking up, while the card grows and later shrinks into a cell. */
const Lana: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const FULL = { x: 0, y: 0, w: W, h: H };
  // Shot 1: card pops in on the house spring and pushes in slowly.
  const pop = spring({ frame: f, fps, config: { mass: 0.6, stiffness: 140, damping: 12 } });
  const push = 1 + 0.03 * Math.min(1, t / S1);
  const grow = ip(f, [S1 * fps, (S1 + GROW) * fps], [0, 1], INOUT);
  const shrink = ip(f, [S3 * fps, (S3 + SHRINK) * fps], [0, 1], INOUT);
  let r = grow < 1 ? lerpRect(CARD, FULL, grow) : lerpRect(FULL, cellRect(0), shrink);
  if (grow === 0) {
    const s = (0.9 + 0.1 * pop) * push;
    r = { x: W / 2 - (CARD.w * s) / 2, y: CARD.y + CARD.h / 2 - (CARD.h * s) / 2, w: CARD.w * s, h: CARD.h * s };
  }
  const radius = grow < 1 ? 22 * (1 - grow) : 18 * shrink;
  const video = <OffthreadVideo src={staticFile("clips/a.mp4")} muted style={{ width: W, height: H }} />;
  return (
    <InRect r={r} radius={radius} style={{ opacity: Math.min(1, pop * 1.5), boxShadow: grow < 1 ? `0 30px 80px rgba(0,0,0,${0.55 * (1 - grow)})` : undefined }}>
      <AbsoluteFill style={{ transform: `scale(${1 + 0.06 * shrink})`, transformOrigin: "50% 30%" }}>
        {t < S1 ? <Freeze frame={0}>{video}</Freeze> : <Sequence from={Math.round(S1 * fps)}>{video}</Sequence>}
      </AbsoluteFill>
    </InRect>
  );
};

/** The voice note under the photo: a mic dot, a live waveform and its length. Fades as the card grows. */
const VoiceNote: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const inP = spring({ frame: f - Math.round(0.22 * fps), fps, config: { mass: 0.6, stiffness: 140, damping: 12 } });
  const out = ip(f, [S1 * fps, (S1 + 0.15) * fps], [0, 1], OUT);
  const N = 30;
  return (
    <div
      style={{
        position: "absolute",
        left: W / 2,
        top: CARD.y + CARD.h + 30,
        transform: `translateX(-50%) translateY(${(1 - inP) * 24}px) scale(${0.9 + 0.1 * inP})`,
        opacity: Math.min(1, inP * 1.5) * (1 - out),
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "14px 28px 14px 16px",
        borderRadius: 999,
        background: "rgba(22,18,36,.85)",
        border: "1px solid rgba(255,255,255,.14)",
      }}
    >
      <div style={{ width: 44, height: 44, borderRadius: 22, background: PINK, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 0, height: 0, borderTop: "9px solid transparent", borderBottom: "9px solid transparent", borderLeft: "14px solid #fff", marginLeft: 4 }} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 5, height: 44 }}>
        {Array.from({ length: N }).map((_, i) => {
          const h = 8 + 30 * Math.abs(Math.sin(i * 1.7 + t * 9) * Math.sin(i * 0.45 + t * 4.3));
          const played = i / N < (t - 0.25) / 0.6;
          return <div key={i} style={{ width: 5, height: h, borderRadius: 3, background: played ? PINK : "rgba(255,255,255,.55)" }} />;
        })}
      </div>
      <span style={{ ...cond(700, 90), fontSize: 30, color: "rgba(255,255,255,.8)" }}>0:03</span>
    </div>
  );
};

/** Shot 3: the three other places pop into the grid around Lana's cell. */
const GridRest: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      {GRID_REST.map((s, i) => {
        const sp = spring({ frame: f - Math.round((0.12 + i * 0.06) * fps), fps, config: { mass: 0.6, stiffness: 140, damping: 12 } });
        return (
          <InRect key={i} r={cellRect(i + 1)} radius={18} style={{ transform: `scale(${0.88 + 0.12 * sp})`, opacity: Math.min(1, sp * 1.5) }}>
            <Clip s={s} durS={S4 - S3} push={0.04} />
          </InRect>
        );
      })}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 900px 380px at 50% 50%, rgba(8,5,20,.5) 0%, rgba(8,5,20,.15) 55%, transparent 100%)" }} />
    </>
  );
};

/** An expression tag, top left: a pink dot and the word in brackets, popping in. */
const Tag: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = spring({ frame: f - 1, fps, config: { mass: 0.5, stiffness: 180, damping: 13 } });
  return (
    <div
      style={{
        position: "absolute",
        left: 96,
        top: 84,
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "10px 24px 12px 18px",
        borderRadius: 14,
        background: "rgba(12,10,22,.62)",
        border: "1px solid rgba(255,255,255,.16)",
        backdropFilter: "blur(14px)",
        transform: `scale(${0.8 + 0.2 * sp})`,
        transformOrigin: "0 50%",
        opacity: Math.min(1, sp * 1.6),
      }}
    >
      <div style={{ width: 14, height: 14, borderRadius: 7, background: PINK, boxShadow: `0 0 14px ${PINK}` }} />
      <span style={{ ...cond(760, 86), fontSize: 46, color: "#fff", letterSpacing: 0.3 }}>[{text}]</span>
    </div>
  );
};

export const Hook: React.FC = () => {
  const { fps } = useVideoConfig();
  const F = (s: number) => Math.round(s * fps);
  return (
    <AbsoluteFill style={{ background: BG }}>
      <Sequence name="hook 1–3: Lana (photo → alive → grid cell)" durationInFrames={F(S4)}>
        <Lana />
      </Sequence>
      <Sequence name="hook 1: voice note" durationInFrames={F(S1 + 0.2)}>
        <VoiceNote />
      </Sequence>
      <Sequence name="hook 3: grid, other places" from={F(S3)} durationInFrames={F(S4 - S3)}>
        <GridRest />
      </Sequence>
      {EXPR.map((s, i) => (
        <Sequence key={i} name={`hook 4: ${s.tag}`} from={F(S4 + i * FAST)} durationInFrames={F(FAST)}>
          <Clip s={s} durS={FAST} push={0.05} />
          <Tag text={s.tag!} />
        </Sequence>
      ))}
      <Sequence name="hook 5: she speaks Arabic (PLACEHOLDER for the Avatar 6 shot)" from={F(S5)} durationInFrames={F(AR_S)}>
        <Clip s={AR_SHOT} durS={AR_S} push={0.05} />
      </Sequence>

      <TypeCap lines={["One photo.", "+ one voice note."]} startS={0.05} endS={S1 + 0.05} />
      <TypeCap lines={["= A full video."]} keep={["video."]} startS={S1 + 0.1} endS={S3} />
      <TypeCap lines={["Any place."]} keep={["place."]} startS={S3 + 0.2} endS={S4} size={130} centre />
      <TypeCap lines={["Every", "expression."]} keep={["expression."]} startS={S4 + 0.03} endS={S5} />
      <Subtitle lang="AR" text="أهلاً! أنا لانا، وهاد إطلاقنا الجديد." startS={S5 + 0.1} endS={HOOK_S} />
      <TypeCap lines={["Any language."]} keep={["language."]} startS={S5 + 0.05} endS={HOOK_S} />

      <Sequence from={F(S1 - 0.05)} durationInFrames={F(1)}>
        <Audio src={staticFile("audio/whoosh.mp3")} volume={0.5} />
      </Sequence>
      {[0, 1, 2].map((i) => (
        <Sequence key={i} from={F(S3 + 0.12 + i * 0.06)} durationInFrames={F(0.6)}>
          <Audio src={staticFile("audio/pop.mp3")} volume={0.35} />
        </Sequence>
      ))}
      {EXPR.map((_, i) => (
        <Sequence key={`c${i}`} from={F(S4 + i * FAST)} durationInFrames={F(0.3)}>
          <Audio src={staticFile("audio/click.wav")} volume={0.6} />
        </Sequence>
      ))}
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
