/*
 * Cold-open hook v5 (2026-12-03), "output first" like the Higgsfield launches (lessons/editing.md, "How Higgsfield
 * launch films open"): frame 0 is already moving, the name lands by 0.7 s, the "how" comes second.
 *   0–1.3 s     Lana at the sea, full frame, mid-laugh. "AVATAR 6" builds huge over her, "AdFlex × HeyGen" small above.
 *   1.3–1.65 s  The frame shrinks into a card while the clip rewinds fast to its first frame: the photo it came from.
 *   1.65–2.3 s  ONE PHOTO + ONE VOICE NOTE: the frozen photo card with a voice-note pill under it.
 *   2.3–3.0 s   = A FULL VIDEO: the card grows to full bleed and the photo wakes up.
 *   3.0–4.5 s   ANY PLACE: the frame shrinks into the top-left cell of a 2×2 grid, three more places pop in.
 *   4.5–5.55 s  EVERY EXPRESSION: three 0.35 s punch-ins with expression tags.
 *   5.55–7.55 s ANY LANGUAGE: close-up, she speaks Arabic.
 * PLACEHOLDERS: every clip is MAGI-2 (silent). The wake-up and Arabic shots get replaced by Avatar 6 generations.
 * The v4 hook (calm photo-card start) is kept in HookV4.tsx.
 */
import React from "react";
import { AbsoluteFill, Audio, Freeze, Img, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { INOUT, IN, ip, OUT, cond } from "./lib";
import { Subtitle, TypeCap, Video } from "./Video";

const W = 1920;
const H = 1080;
const BG = "#0B0912";
const PINK = "#F83AAE";
const HERO = "c2"; // the clip the hook is built on, and its source photo (frame 0)
const OPEN_AT = 2.55; // hero clip time at frame 0 (laughs at ~3.6 s)
const T_SHRINK = 1.3;
const SHRINK1 = 0.35;
const T_GROW = 2.3;
const GROW = 0.4;
const T_GRID = 3.0;
const SHRINK2 = 0.35;
const T_EXPR = 4.5;
const FAST = 0.35;
const T_AR = T_EXPR + 3 * FAST;
const AR_S = 2.0;
export const HOOK_S = T_AR + AR_S;

type R = { x: number; y: number; w: number; h: number };
const FULL: R = { x: 0, y: 0, w: W, h: H };
const CARD_W = 1000;
const CARD: R = { x: (W - CARD_W) / 2, y: 440 - (CARD_W * H) / W / 2, w: CARD_W, h: (CARD_W * H) / W };
const GAP = 10;
const CELL_W = (W - GAP * 3) / 2;
const CELL_H = (H - GAP * 3) / 2;
const cellRect = (i: number): R => ({ x: GAP + (i % 2) * (CELL_W + GAP), y: GAP + Math.floor(i / 2) * (CELL_H + GAP), w: CELL_W, h: CELL_H });
const lerpRect = (a: R, b: R, p: number): R => ({ x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, w: a.w + (b.w - a.w) * p, h: a.h + (b.h - a.h) * p });

type Shot = { clip: string; at: number; origin: string; zoom: number; tag?: string };
const GRID_REST: Shot[] = [
  { clip: "a", at: 1.0, origin: "50% 30%", zoom: 1.3 }, // studio
  { clip: "b", at: 1.0, origin: "50% 32%", zoom: 1.3 }, // rooftop
  { clip: "c", at: 1.0, origin: "50% 35%", zoom: 1.3 }, // night street
];
const EXPR: Shot[] = [
  { clip: "a", at: 0.35, origin: "50% 28%", zoom: 1.35, tag: "Surprised" },
  { clip: "b", at: 2.9, origin: "50% 30%", zoom: 1.4, tag: "Smiles" },
  { clip: "c2", at: 3.7, origin: "45% 30%", zoom: 1.4, tag: "Laughs" },
];
const AR_SHOT: Shot = { clip: "a", at: 2.2, origin: "50% 30%", zoom: 1.2 };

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

const InRect: React.FC<{ r: R; radius: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ r, radius, style, children }) => {
  const k = Math.max(r.w / W, r.h / H);
  return (
    <div style={{ position: "absolute", left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: radius, overflow: "hidden", ...style }}>
      <div style={{ position: "absolute", width: W, height: H, left: (r.w - W * k) / 2, top: (r.h - H * k) / 2, transform: `scale(${k})`, transformOrigin: "0 0" }}>
        {children}
      </div>
    </div>
  );
};

/**
 * Lana through shots 1–4, one continuous object: full frame playing → shrinks to a card while rewinding to frame 0
 * (the photo) → holds frozen → grows and plays from frame 0 → shrinks into the grid's first cell.
 */
const Lana: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const s1 = ip(f, [T_SHRINK * fps, (T_SHRINK + SHRINK1) * fps], [0, 1], INOUT);
  const g = ip(f, [T_GROW * fps, (T_GROW + GROW) * fps], [0, 1], INOUT);
  const s2 = ip(f, [T_GRID * fps, (T_GRID + SHRINK2) * fps], [0, 1], INOUT);
  let r: R;
  let radius: number;
  if (t < T_GROW) {
    // A small breath on the held card so the photo isn't dead still.
    const hold = ip(f, [(T_SHRINK + SHRINK1) * fps, T_GROW * fps], [1, 1.025], (x) => x);
    const c = lerpRect(FULL, CARD, s1);
    const k = t > T_SHRINK + SHRINK1 ? hold : 1;
    r = { x: c.x + (c.w * (1 - k)) / 2, y: c.y + (c.h * (1 - k)) / 2, w: c.w * k, h: c.h * k };
    radius = 22 * s1;
  } else if (t < T_GRID) {
    r = lerpRect(CARD, FULL, g);
    radius = 22 * (1 - g);
  } else {
    r = lerpRect(FULL, cellRect(0), s2);
    radius = 18 * s2;
  }
  // Clip time: playing from OPEN_AT, then a fast rewind to 0 during the shrink, frozen, then playing from 0.
  const src = staticFile(`clips/${HERO}.mp4`);
  const video = <OffthreadVideo src={src} muted style={{ width: W, height: H }} />;
  let content: React.ReactNode;
  if (t < T_SHRINK) {
    content = <Freeze frame={Math.round(OPEN_AT * fps) + f}>{video}</Freeze>;
  } else if (t < T_GROW) {
    const from = (OPEN_AT + T_SHRINK) * fps;
    content = <Freeze frame={Math.round(from * (1 - ip(f, [T_SHRINK * fps, (T_SHRINK + SHRINK1) * fps], [0, 1], (x) => x)))}>{video}</Freeze>;
  } else {
    content = <Freeze frame={f - Math.round(T_GROW * fps)}>{video}</Freeze>;
  }
  const shadow = t > T_SHRINK && t < T_GROW + GROW ? `0 30px 80px rgba(0,0,0,${0.55 * Math.min(s1, 1 - g)})` : undefined;
  return (
    <InRect r={r} radius={radius} style={{ boxShadow: shadow }}>
      <AbsoluteFill style={{ transform: `scale(${1.08 - 0.08 * s1 + 0.06 * s2})`, transformOrigin: "45% 32%" }}>{content}</AbsoluteFill>
    </InRect>
  );
};

/** "AVATAR 6", huge, letters landing one after another, with the AdFlex × HeyGen lockup above. */
const Title: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const word = "AVATAR 6";
  const out = ip(f, [(T_SHRINK - 0.12) * fps, (T_SHRINK + 0.1) * fps], [0, 1], IN);
  const lock = spring({ frame: f - Math.round(0.42 * fps), fps, config: { mass: 0.6, stiffness: 140, damping: 12 } });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 70, opacity: 1 - out, transform: `scale(${1 + 0.25 * out})`, filter: `blur(${out * 14}px)` }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 1400px 460px at 50% 82%, rgba(8,5,20,.6) 0%, rgba(8,5,20,.2) 60%, transparent 100%)", opacity: Math.min(1, f / 4) }} />
      <div style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 6, opacity: Math.min(1, lock * 1.5), transform: `translateY(${(1 - lock) * 16}px)` }}>
        <Img src={staticFile("adflex-logo.png")} style={{ height: 52, filter: "drop-shadow(0 2px 12px rgba(0,0,0,.45))" }} />
        <span style={{ fontFamily: "Outfit", fontWeight: 600, fontSize: 40, color: "rgba(255,255,255,.75)", marginTop: 4 }}>×</span>
        <span style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 44, color: "#fff", marginTop: 2, textShadow: "0 2px 12px rgba(0,0,0,.45)" }}>HeyGen</span>
      </div>
      <div style={{ display: "flex", ...cond(900, 112), fontSize: 300, lineHeight: 0.9, letterSpacing: -6, whiteSpace: "pre" }}>
        {word.split("").map((ch, i) => {
          const p = spring({ frame: f - Math.round((0.06 + i * 0.035) * fps), fps, config: { mass: 0.5, stiffness: 190, damping: 14 } });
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
  );
};

const VoiceNote: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const inP = spring({ frame: f, fps, config: { mass: 0.6, stiffness: 140, damping: 12 } });
  const dur = T_GROW - (T_SHRINK + SHRINK1);
  const out = ip(f, [dur * fps, (dur + 0.15) * fps], [0, 1], OUT);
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
          const played = i / N < (t - 0.05) / 0.55;
          return <div key={i} style={{ width: 5, height: h, borderRadius: 3, background: played ? PINK : "rgba(255,255,255,.55)" }} />;
        })}
      </div>
      <span style={{ ...cond(700, 90), fontSize: 30, color: "rgba(255,255,255,.8)" }}>0:03</span>
    </div>
  );
};

const GridRest: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      {GRID_REST.map((s, i) => {
        const sp = spring({ frame: f - Math.round((0.12 + i * 0.06) * fps), fps, config: { mass: 0.6, stiffness: 140, damping: 12 } });
        return (
          <InRect key={i} r={cellRect(i + 1)} radius={18} style={{ transform: `scale(${0.88 + 0.12 * sp})`, opacity: Math.min(1, sp * 1.5) }}>
            <Clip s={s} durS={T_EXPR - T_GRID} push={0.04} />
          </InRect>
        );
      })}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 900px 380px at 50% 50%, rgba(8,5,20,.5) 0%, rgba(8,5,20,.15) 55%, transparent 100%)" }} />
    </>
  );
};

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
      <Sequence name="hook 1–4: Lana (playing → rewind to photo → alive → grid cell)" durationInFrames={F(T_EXPR)}>
        <Lana />
      </Sequence>
      <Sequence name="hook 1: AVATAR 6 title" durationInFrames={F(T_SHRINK + 0.12)}>
        <Title />
      </Sequence>
      <Sequence name="hook 3: voice note" from={F(T_SHRINK + SHRINK1)} durationInFrames={F(T_GROW - T_SHRINK - SHRINK1 + 0.2)}>
        <VoiceNote />
      </Sequence>
      <Sequence name="hook 5: grid, other places" from={F(T_GRID)} durationInFrames={F(T_EXPR - T_GRID)}>
        <GridRest />
      </Sequence>
      {EXPR.map((s, i) => (
        <Sequence key={i} name={`hook 6: ${s.tag}`} from={F(T_EXPR + i * FAST)} durationInFrames={F(FAST)}>
          <Clip s={s} durS={FAST} push={0.05} />
          <Tag text={s.tag!} />
        </Sequence>
      ))}
      <Sequence name="hook 7: she speaks Arabic (PLACEHOLDER for the Avatar 6 shot)" from={F(T_AR)} durationInFrames={F(AR_S)}>
        <Clip s={AR_SHOT} durS={AR_S} push={0.05} />
      </Sequence>

      <TypeCap lines={["One photo.", "+ one voice note."]} startS={T_SHRINK + SHRINK1 - 0.05} endS={T_GROW + 0.05} />
      <TypeCap lines={["= A full video."]} keep={["video."]} startS={T_GROW + 0.1} endS={T_GRID} />
      <TypeCap lines={["Any place."]} keep={["place."]} startS={T_GRID + 0.2} endS={T_EXPR} size={130} centre />
      <TypeCap lines={["Every", "expression."]} keep={["expression."]} startS={T_EXPR + 0.03} endS={T_AR} />
      <Subtitle lang="AR" text="أهلاً! أنا لانا، وهاد إطلاقنا الجديد." startS={T_AR + 0.1} endS={HOOK_S} />
      <TypeCap lines={["Any language."]} keep={["language."]} startS={T_AR + 0.05} endS={HOOK_S} />

      <Sequence from={0} durationInFrames={F(1.2)}>
        <Audio src={staticFile("audio/stab.mp3")} volume={0.45} />
      </Sequence>
      <Sequence from={F(T_SHRINK - 0.05)} durationInFrames={F(1)}>
        <Audio src={staticFile("audio/whoosh.mp3")} volume={0.4} playbackRate={1.3} />
      </Sequence>
      <Sequence from={F(T_GROW - 0.05)} durationInFrames={F(1)}>
        <Audio src={staticFile("audio/whoosh.mp3")} volume={0.5} />
      </Sequence>
      {[0, 1, 2].map((i) => (
        <Sequence key={i} from={F(T_GRID + 0.12 + i * 0.06)} durationInFrames={F(0.6)}>
          <Audio src={staticFile("audio/pop.mp3")} volume={0.35} />
        </Sequence>
      ))}
      {EXPR.map((_, i) => (
        <Sequence key={`c${i}`} from={F(T_EXPR + i * FAST)} durationInFrames={F(0.3)}>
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
