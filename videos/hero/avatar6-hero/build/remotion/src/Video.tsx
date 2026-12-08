/*
 * avatar6-hero v12: v10's picture (Script v6, 19.7 s) with the v11 music bed and SFX re-arranged to its cuts.
 * The phone (n1b: she reads the reminder mid-mask and her face falls; real speed, a snap punch-in on the reaction) → push-through into the run → warm light bloom into the
 * laptop → upload a photo + voice note (pixel-square burst as the voice flows in) → the photo comes alive behind a light
 * line and grows to full frame → the same light line sweeps her into a new outfit → a whip-pan to a seaside terrace → push-through into
 * the eye macro → dive into her pupil → pull back out of her laptop screen: Lana alone in her mask, sipping → cut-in on
 * her small smile at 9:00 → loop.
 * Text: like the reference reel: sentence case, white, centred low, each word blurs in.
 * Clips: MAGI-2 1920x1080 25 fps 5.2 s, square pixels (public/clips, listed in media.tsv). Their audio is muted.
 */
import React from "react";
import {
  Easing,
  AbsoluteFill,
  Audio,
  Freeze,
  Img,
  OffthreadVideo,
  random,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { cond, IN, INOUT, ip, OUT, UI } from "./lib";
import { homography, lerpQuad, type Pt } from "./geom";
import { loadFont } from "@remotion/fonts";
import { OpenerText, type Opener } from "./Opener";

for (const w of [500, 600, 700, 800])
  loadFont({
    family: "Outfit",
    url: staticFile(`Outfit-${w}.ttf`),
    weight: String(w),
  });

export const FPS = 24;
export const TOTAL_S = 19.7;

/** Shot starts, seconds. */
export const T = {
  phone: 0,
  rush: 2.6,
  laptop: 4.1,
  b: 9.7,
  c: 12.1,
  eye: 14.0,
  react: 15.3,
  loop: 19.2,
};
const SWEEP = 0.45; // light-sweep reveal between the outputs
const N1_RATE = 1; // the opening shot at its real speed

/** Where each shot starts in its clip (seconds). n7 from 0.5 so the dive into her pupil ends (clip 1.8 s) before she blinks. */
export const TRIM = {
  n1: 1.7,
  n2: 0.2,
  n3: 0.3,
  b: 0.6,
  c2: 0.0,
  n7: 0.5,
  d: 0.75,
};

/** Upload beat, seconds from T.laptop. */
const U = {
  photoIn: 0.4,
  voiceIn: 0.7,
  gather: 1.8, // the footage dims, the cards fly to the centre
  gatherDur: 0.6,
  merge: 2.4, // the voice card flows into the photo
  sweep: 2.7, // the photo comes alive behind a light line
  sweepDur: 0.4,
  grow: 3.1, // card → full frame
  growDur: 0.5,
};

const clip = (n: string) => staticFile(`clips/${n}.mp4`);
const W = 1920;
const H = 1080;
/** Her face in A (between the eyes), measured on the 1920 frame. B is shifted so its eyes land on the same line. */
const FACE_A = { x: 945, y: 360 };
/**
 * v24: the uploaded photo is the real source still of the first talking shot (C2, sea terrace, white linen shirt), and it
 * comes alive as that Avatar 6 clip (m1), which then carries on full frame as talking shot 1 (CutV24.tsx). The team on
 * v24: «النقلة الي بضيف فيها الصوت والصورة مش نفس البنت بالملامح والاواعي» (the card was A, the next shot m1).
 * C2_SHIFT: the still's eyes sit 55 px left / 22 px lower than m1's first frame (same scale, measured), so it is moved onto it.
 * M1_END: the grow lands on Hook.tsx's Placed framing for m1 (scale Z 1.18 with eye (940, 300) on (960, 290)).
 */
const FACE_M1 = { x: 935, y: 330 };
const C2_SHIFT = { x: 55, y: -22 };
const M1_END = { k: 1.18, tx: 960 - 940 * 1.18, ty: 290 - 300 * 1.18 };
/** v24: absolute time m1 starts playing inside the card (the light sweep). */
export const M1_AT = 4.1 + 2.7; // T.laptop + U.sweep

const house = (frame: number, fps: number) =>
  spring({ frame, fps, config: { mass: 0.6, stiffness: 140, damping: 12 } });

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** A clip on its own timeline: trimBefore in seconds. */
const Footage: React.FC<{
  src: string;
  trim?: number;
  rate?: number;
  style?: React.CSSProperties;
}> = ({ src, trim = 0, rate, style }) => {
  const { fps } = useVideoConfig();
  return (
    <OffthreadVideo
      src={src}
      trimBefore={Math.round(trim * fps)}
      playbackRate={rate}
      muted
      style={{ width: W, height: H, position: "absolute", ...style }}
    />
  );
};

/* ---------------- text: the reference reel's captions ---------------- */

const SANS = (wght: number): React.CSSProperties => cond(wght, 100);
/** Arabic lines: Cairo (variable), no tracking. */
const ARABIC = (wght: number): React.CSSProperties => ({
  fontFamily: UI,
  fontWeight: wght,
  fontVariationSettings: `'wght' ${wght}`,
  letterSpacing: 0,
});
const isArabic = (s: string) => /[\u0600-\u06FF]/.test(s);
const TEXT_SHADOW = "0 2px 18px rgba(0,0,0,.55), 0 1px 3px rgba(0,0,0,.4)";
/** The accent word: light lavender into the brand purple, readable on the dark scrim. */
const ACCENT_FILL =
  "linear-gradient(100deg, #F1E8FF 0%, #C9A8FF 45%, #A46BFF 100%)";

/** A word rising 12 px out of a blur (p 0→1), leaving in a blur (out 0→1). Accent words get the lavender gradient. */
const wordStyle = (
  w: string,
  size: number,
  wght: number,
  p: number,
  out: number,
  accent = false,
): React.CSSProperties => {
  const blur = (1 - p) * 8 + out * 8;
  return {
    ...(isArabic(w)
      ? ARABIC(wght)
      : {
          fontFamily: "Outfit, system-ui, sans-serif",
          fontWeight: wght >= 650 ? 700 : 500,
        }),
    fontSize: size,
    lineHeight: 1.1,
    opacity: p * (1 - out),
    translate: `0 ${(1 - p) * 12}px`,
    ...(accent
      ? {
          backgroundImage: ACCENT_FILL,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          filter: `drop-shadow(0 2px 14px rgba(0,0,0,.5)) drop-shadow(0 0 18px rgba(164,107,255,.35))${blur > 0.02 ? ` blur(${blur}px)` : ""}`,
        }
      : {
          color: "#fff",
          textShadow: TEXT_SHADOW,
          filter: blur > 0.02 ? `blur(${blur}px)` : undefined,
        }),
  };
};

/* ---------------- caption helpers ---------------- */

const eio = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
const prog = (t: number, t0: number, t1: number) =>
  Math.max(0, Math.min(1, (t - t0) / (t1 - t0)));
/** Caption left edge (bottom-left captions). */
const CAP_X = 96;

/* ---------------- captions: typed caps with a pink wake ----------------
 * From the Higgsfield "Ad Multiplier" launch (references/hero/README.md): heavy condensed caps, one or two lines low
 * left, typed on very fast (about 55 letters a second); the newest letters arrive in hot pink and cool to white, so a
 * pink wake runs behind the typing. Words in `keep` stay pink (the one that matters). Exit: a quick fade and lift.
 */
const TYPE_PER = 0.018; // seconds per letter
const WAKE_S = 0.09; // how long a new letter stays pink
const COOL_S = 0.08; // pink → white
const PINK = "#F83AAE";
const mixHex = (a: string, b: string, p: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * p)).join(",")})`;
};
/** `low` (v24): bottom centre instead of bottom left (the first shot is all centred). */
export const TypeCap: React.FC<{
  lines: string[];
  startS: number;
  endS: number;
  keep?: string[];
  size?: number;
  centre?: boolean;
  low?: boolean;
}> = ({
  lines,
  startS,
  endS,
  keep = [],
  size = 80,
  centre = false,
  low = false,
}) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence
      name={`Text: ${lines.join(" / ")}`}
      from={Math.round(startS * fps)}
      durationInFrames={Math.round((endS - startS) * fps)}
    >
      <TypeCapInner
        lines={lines}
        dur={endS - startS}
        keep={keep}
        size={size}
        centre={centre}
        low={low}
      />
    </Sequence>
  );
};
const TypeCapInner: React.FC<{
  lines: string[];
  dur: number;
  keep: string[];
  size: number;
  centre: boolean;
  low?: boolean;
}> = ({ lines, dur, keep, size, centre, low = false }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const out = eio(prog(t, dur - 0.16, dur));
  const t0 = 0.04;
  const colorAt = (i: number, kept: boolean) => {
    const age = t - (t0 + i * TYPE_PER);
    if (kept) return PINK;
    return age < WAKE_S
      ? PINK
      : mixHex(PINK, "#FFFFFF", prog(age, WAKE_S, WAKE_S + COOL_S));
  };
  let idx = 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: Math.min(1, t / 0.2) * (1 - out),
          background: centre
            ? "radial-gradient(ellipse 1000px 420px at 50% 50%, rgba(8,5,20,.45) 0%, transparent 100%)"
            : low
              ? "radial-gradient(ellipse 1100px 380px at 50% 100%, rgba(8,5,20,.6) 0%, rgba(8,5,20,.3) 46%, transparent 100%)"
              : "radial-gradient(ellipse 1500px 420px at 0% 100%, rgba(8,5,20,.6) 0%, rgba(8,5,20,.3) 46%, transparent 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          ...(centre
            ? { left: "50%", top: "50%" }
            : low
              ? { left: "50%", bottom: 104 }
              : { left: CAP_X, bottom: 104 }),
          opacity: 1 - out,
          transform: centre
            ? `translate(-50%, calc(-50% - ${out * 12}px))`
            : low
              ? `translate(-50%, ${-out * 12}px)`
              : `translateY(${-out * 12}px)`,
          textAlign: centre || low ? "center" : undefined,
          ...cond(860, 82),
          fontSize: size,
          lineHeight: 0.98,
          letterSpacing: -0.004 * size,
          textTransform: "uppercase",
          whiteSpace: "pre",
          textShadow: "0 2px 16px rgba(4,2,14,.5)",
        }}
      >
        {lines.map((line, li) => (
          <div
            key={li}
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: centre || low ? "center" : undefined,
              minHeight: size * 0.98,
            }}
          >
            {line.split(/( )/).map((w, wi) => {
              const kept = keep.includes(w);
              if (isArabic(w)) {
                const first = idx;
                idx += w.length;
                const n = Math.max(
                  0,
                  Math.min(
                    w.length,
                    Math.floor((t - t0 - first * TYPE_PER) / TYPE_PER) + 1,
                  ),
                );
                if (n <= 0) return null;
                return (
                  <span
                    key={wi}
                    style={{
                      ...ARABIC(900),
                      fontSize: size * 0.88,
                      color: colorAt(first + n - 1, kept),
                    }}
                  >
                    {w.slice(0, n)}
                  </span>
                );
              }
              return w.split("").map((ch, ci) => {
                const i = idx++;
                if (t < t0 + i * TYPE_PER) return null;
                return (
                  <span key={`${wi}-${ci}`} style={{ color: colorAt(i, kept) }}>
                    {ch}
                  </span>
                );
              });
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/**
 * What she is saying, as a speech subtitle in her language: a small dark glass pill above the caption, a language tag
 * (ES, AR) and the line typed word by word in reading order (Arabic runs right to left in Cairo). Absolute seconds.
 */
export const Subtitle: React.FC<{
  text: string;
  lang: string;
  startS: number;
  endS: number;
  bottom?: number;
}> = ({ text, lang, startS, endS, bottom = 218 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence
      name={`Subtitle ${lang}: ${text}`}
      from={Math.round(startS * fps)}
      durationInFrames={Math.round((endS - startS) * fps)}
    >
      <SubtitleInner
        text={text}
        lang={lang}
        outS={endS - startS - 0.22}
        bottom={bottom}
      />
    </Sequence>
  );
};
const SubtitleInner: React.FC<{
  text: string;
  lang: string;
  outS: number;
  bottom: number;
}> = ({ text, lang, outS, bottom }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pill = ip(f, [0, 0.25 * fps], [0, 1], OUT);
  const out = ip(f, [outS * fps, (outS + 0.2) * fps], [0, 1], IN);
  const rtl = isArabic(text);
  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "flex-start",
        paddingBottom: bottom,
        paddingLeft: CAP_X,
      }}
    >
      <div
        style={{
          display: "flex",
          direction: rtl ? "rtl" : "ltr",
          alignItems: "center",
          gap: 16,
          padding: rtl ? "6px 16px 10px 26px" : "8px 26px 10px 16px",
          borderRadius: 16,
          background: "rgba(12,10,22,.62)",
          border: "1px solid rgba(255,255,255,.14)",
          backdropFilter: "blur(14px)",
          opacity: pill * (1 - out),
          scale: `${0.96 + 0.04 * pill}`,
          transformOrigin: "0 50%",
        }}
      >
        <span
          style={{
            ...SANS(700),
            fontSize: 24,
            letterSpacing: 1.5,
            color: "#C9A8FF",
            border: "1.5px solid rgba(201,168,255,.6)",
            borderRadius: 7,
            padding: "3px 8px 2px",
            direction: "ltr",
          }}
        >
          {lang}
        </span>
        <div style={{ display: "flex", gap: 11, alignItems: "baseline" }}>
          {text.split(" ").map((w, i) => {
            const p = ip(
              f,
              [(0.12 + i * 0.07) * fps, (0.12 + i * 0.07 + 0.35) * fps],
              [0, 1],
              OUT,
            );
            return (
              <span
                key={i}
                style={{
                  ...wordStyle(w, 48, rtl ? 600 : 520, p, out),
                  textShadow: "none",
                }}
              >
                {w}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** A quiet clock in the top right: the deadline closing in. Local seconds. */
export const Clock: React.FC<{
  inS: number;
  outS: number;
  startMin: number;
  perMinS: number;
  endMin?: number;
  /** v24: top centre (team: «ليه الفريم الاول جايب نص ع اليمين خليه كله في النص») */
  centre?: boolean;
}> = ({ inS, outS, startMin, perMinS, endMin = 24 * 60, centre = false }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pin = house(f - inS * fps, fps);
  const pout = ip(f, [outS * fps, (outS + 0.2) * fps], [0, 1], IN);
  if (f < inS * fps) return null;
  const m = Math.min(
    endMin,
    startMin + Math.floor(Math.max(0, f / fps - inS) / perMinS),
  );
  return (
    <div
      style={{
        position: "absolute",
        ...(centre ? { left: "50%", translate: "-50% 0" } : { right: 90 }),
        top: 70,
        display: "flex",
        alignItems: "center",
        gap: 12,
        opacity: Math.min(1, pin) * (1 - pout),
        filter:
          pin < 0.98 || pout > 0
            ? `blur(${Math.max(0, 1 - pin) * 6 + pout * 8}px)`
            : undefined,
      }}
    >
      <span
        style={{
          width: 11,
          height: 11,
          borderRadius: 6,
          background: "#FF4D5E",
          boxShadow: "0 0 12px rgba(255,77,94,.8)",
          opacity: 0.55 + 0.45 * Math.abs(Math.sin((f / fps) * 7)),
        }}
      />
      <span
        style={{
          ...SANS(560),
          fontSize: 46,
          color: "#fff",
          textShadow: TEXT_SHADOW,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {Math.floor(m / 60)}:{String(m % 60).padStart(2, "0")}
        <span style={{ ...SANS(500), fontSize: 26, marginLeft: 6 }}>AM</span>
      </span>
    </div>
  );
};

/* ---------------- shot 1: the reminder on her phone ---------------- */

/** When she reads the reminder on her phone: the caption lands, a snap punch-in on her reaction. Local seconds. */
const REMIND_AT = 0.3;
const REACT_AT = 0.85;

/**
 * The model-name lockup: AdFlex first (logo), then a big "HeyGen Avatar 6", on a soft darkening, optionally with a
 * line under it. The words rise out of a blur 70 ms apart, like the captions; it all leaves at outS (blur, fade, a small
 * push forward). Used as the intro over shot 1 (centred over her) and again as the end card over Lana's smile (right
 * of her face, so the smile stays clear). Local seconds.
 */
const TITLE_IN = 0.05;
const TITLE_OUT = 1.3;
const TitleLockup: React.FC<{
  inS: number;
  outS: number;
  cx?: number;
  size?: number;
  sub?: boolean;
}> = ({ inS, outS, cx = W / 2, size = 140, sub }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const out = ip(f, [outS * fps, (outS + 0.25) * fps], [0, 1], IN);
  const logo = ip(f, [inS * fps, (inS + 0.35) * fps], [0, 1], OUT);
  const scrim =
    ip(f, [Math.max(0, inS - 0.05) * fps, (inS + 0.3) * fps], [0, 1], OUT) *
    (1 - out);
  const words = ["HeyGen", "Avatar", "6"];
  const subIn = inS + 0.12 + words.length * 0.07 + 0.12;
  const ps = ip(f, [subIn * fps, (subIn + 0.4) * fps], [0, 1], OUT);
  const k = size / 140;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: scrim,
          background: sub
            ? // end card: a soft grade from the right over the bright window, so the lockup reads and her face stays clear
              `radial-gradient(ellipse ${760 * k}px 420px at ${cx}px 46%, rgba(10,8,18,.38), transparent 100%), linear-gradient(90deg, transparent 34%, rgba(10,8,18,.32) 50%, rgba(10,8,18,.5) 100%)`
            : `radial-gradient(ellipse ${900 * k}px 380px at ${cx}px 46%, rgba(0,0,0,.42), rgba(0,0,0,.14) 60%, transparent 100%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: cx - W / 2,
          top: 0,
          width: W,
          height: H,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 18 * k,
          paddingBottom: 60,
          scale: String(1 + 0.06 * out),
          opacity: 1 - out,
          filter: out > 0.01 ? `blur(${out * 12}px)` : undefined,
        }}
      >
        <Img
          src={staticFile("adflex-logo.png")}
          style={{
            width: 230 * k,
            opacity: logo,
            translate: `0 ${(1 - logo) * 10}px`,
            filter: `drop-shadow(0 2px 14px rgba(0,0,0,.45))${logo < 0.98 ? ` blur(${(1 - logo) * 8}px)` : ""}`,
          }}
        />
        <div style={{ display: "flex", gap: 34 * k }}>
          {words.map((w, i) => {
            const t0 = inS + 0.12 + i * 0.07;
            const p = ip(f, [t0 * fps, (t0 + 0.45) * fps], [0, 1], OUT);
            return (
              <span
                key={w}
                style={{
                  ...SANS(620),
                  fontSize: size,
                  lineHeight: 1,
                  color: "#fff",
                  letterSpacing: -1.5 * k,
                  textShadow:
                    "0 2px 30px rgba(0,0,0,.45), 0 1px 3px rgba(0,0,0,.35)",
                  opacity: p,
                  translate: `0 ${(1 - p) * 16}px`,
                  filter: p < 0.98 ? `blur(${(1 - p) * 10}px)` : undefined,
                }}
              >
                {w}
              </span>
            );
          })}
        </div>
        {sub ? (
          <div
            style={{
              display: "flex",
              gap: 14,
              alignItems: "baseline",
              marginTop: 6 * k,
              opacity: ps,
              translate: `0 ${(1 - ps) * 12}px`,
              filter: ps < 0.98 ? `blur(${(1 - ps) * 8}px)` : undefined,
            }}
          >
            <span
              style={{
                ...SANS(560),
                fontSize: 50,
                color: "#fff",
                letterSpacing: -0.4,
                textShadow: TEXT_SHADOW,
              }}
            >
              Available on
            </span>
            <span
              style={{
                ...SANS(780),
                fontSize: 50,
                letterSpacing: -0.4,
                backgroundImage: ACCENT_FILL,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                filter:
                  "drop-shadow(0 2px 14px rgba(0,0,0,.5)) drop-shadow(0 0 18px rgba(164,107,255,.35))",
              }}
            >
              AdFlex.ai
            </span>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- the upload beat: photo + voice note → the avatar ---------------- */

type Rect = { x: number; y: number; w: number; h: number };
const rectLerp = (a: Rect, b: Rect, p: number): Rect => ({
  x: lerp(a.x, b.x, p),
  y: lerp(a.y, b.y, p),
  w: lerp(a.w, b.w, p),
  h: lerp(a.h, b.h, p),
});
const centred = (cx: number, cy: number, w: number, h: number): Rect => ({
  x: cx - w / 2,
  y: cy - h / 2,
  w,
  h,
});

/** Photo card positions: rises out of the laptop lid, sits right of her face, then centre, then full frame. */
const PHOTO_FROM = centred(1620, 760, 200, 266);
const PHOTO_SIDE = centred(1500, 420, 300, 400);
const PHOTO_MID = centred(960, 520, 390, 520);
const FULL: Rect = { x: 0, y: 0, w: W, h: H };
const VOICE_SIDE = centred(1500, 700, 340, 104);
const VOICE_MID = centred(960, 860, 360, 104);

/** The voice-note card: a mic, a live waveform and its length. */
const VoiceCard: React.FC<{ r: Rect; o: number; s?: number }> = ({
  r,
  o,
  s = 1,
}) => {
  const f = useCurrentFrame();
  const bars = 26;
  return (
    <div
      style={{
        position: "absolute",
        left: r.x,
        top: r.y,
        width: r.w,
        height: r.h,
        borderRadius: r.h / 2,
        background: "rgba(24,22,30,.78)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 16px 40px rgba(0,0,0,.35)",
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "0 26px 0 18px",
        opacity: o,
        scale: String(s),
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 32,
          background: "linear-gradient(135deg,#A46BFF,#8337F1)",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* mic glyph */}
        <div style={{ position: "relative", width: 22, height: 34 }}>
          <div
            style={{
              position: "absolute",
              left: 5,
              top: 0,
              width: 12,
              height: 22,
              borderRadius: 6,
              background: "#fff",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 10,
              width: 22,
              height: 16,
              borderRadius: "0 0 11px 11px",
              border: "3px solid #fff",
              borderTop: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 9.5,
              top: 26,
              width: 3,
              height: 7,
              background: "#fff",
            }}
          />
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          flex: 1,
          height: 56,
        }}
      >
        {Array.from({ length: bars }).map((_, i) => {
          const a =
            0.25 +
            0.75 *
              Math.abs(
                Math.sin(i * 1.7 + f * 0.35) * Math.cos(i * 0.6 - f * 0.21),
              );
          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: 8 + a * 44,
                borderRadius: 3,
                background: "rgba(255,255,255,.9)",
              }}
            />
          );
        })}
      </div>
      <div
        style={{
          ...SANS(560),
          fontSize: 26,
          color: "rgba(255,255,255,.8)",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        0:07
      </div>
    </div>
  );
};

/**
 * Upload → avatar, from T.laptop to T.b. n3 plays behind; the photo card (A's first frame, held) and the voice-note card
 * rise out of the laptop; the footage dims; both cards fly to the centre under the AdFlex lockup; the voice card flows
 * into the photo with a purple pulse; a light line sweeps across the photo and behind it the photo moves (A plays);
 * then the card grows to full frame (card-to-fullbleed) and A carries on as the next shot.
 */
const UploadToAvatar: React.FC<{ v24?: boolean }> = ({ v24 = false }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;

  // Background: n3 comes out of the warm light bloom, then dims and blurs once the cards gather.
  const bloomIn = ip(f, [0, BLOOM_S * fps], [1, 0], OUT);
  const dim = ip(f, [U.gather * fps, (U.gather + 0.5) * fps], [0, 1], INOUT);

  // Photo card rect.
  const pIn = house(f - U.photoIn * fps, fps);
  const gather = ip(
    f,
    [U.gather * fps, (U.gather + U.gatherDur) * fps],
    [0, 1],
    INOUT,
  );
  const grow = ip(f, [U.grow * fps, (U.grow + U.growDur) * fps], [0, 1], INOUT);
  const card = rectLerp(
    rectLerp(PHOTO_FROM, PHOTO_SIDE, Math.min(1, pIn)),
    PHOTO_MID,
    gather,
  );
  const r = rectLerp(card, FULL, grow);
  const photoO = Math.min(1, pIn * 1.5);

  // Content inside the card: A's frame scaled so her face sits at the card's centre. During the grow the content's screen
  // transform eases from that card framing to the identity (full frame), independent of the growing window.
  const kc = card.w / 520;
  const face = v24 ? FACE_M1 : FACE_A;
  const end = v24 ? M1_END : { k: 1, tx: 0, ty: 0 };
  const sx0 = card.x + card.w / 2 - face.x * kc;
  const sy0 = card.y + card.h * 0.46 - face.y * kc;
  const k = lerp(kc, end.k, grow);
  const tx = lerp(sx0, end.tx, grow) - r.x;
  const ty = lerp(sy0, end.ty, grow) - r.y;

  // Voice card.
  const vIn = house(f - U.voiceIn * fps, fps);
  let vr = rectLerp(centred(1620, 820, 260, 80), VOICE_SIDE, Math.min(1, vIn));
  vr = rectLerp(vr, VOICE_MID, gather);
  const merge = ip(f, [U.merge * fps, (U.merge + 0.3) * fps], [0, 1], IN);
  const pc = {
    x: PHOTO_MID.x + PHOTO_MID.w / 2,
    y: PHOTO_MID.y + PHOTO_MID.h / 2,
  };
  vr = rectLerp(vr, centred(pc.x, pc.y, vr.w, vr.h), merge);
  const voiceO = Math.min(1, vIn * 1.5) * (1 - merge);
  const pulse = ip(
    f,
    [(U.merge + 0.25) * fps, (U.merge + 0.35) * fps, (U.merge + 0.9) * fps],
    [0, 1, 0],
    OUT,
  );

  // Sweep: the still shows only ahead of the line.
  const sw = ip(
    f,
    [U.sweep * fps, (U.sweep + U.sweepDur) * fps],
    [0, 1],
    INOUT,
  );
  const lineX = sw * r.w;
  const alive = t >= U.sweep;

  // Lockup over the gathered cards.
  const lock =
    ip(f, [(U.gather + 0.15) * fps, (U.gather + 0.55) * fps], [0, 1], OUT) *
    ip(f, [(U.grow - 0.05) * fps, (U.grow + 0.2) * fps], [1, 0], IN);

  const radius = lerp(22, 0, grow);
  const border = lerp(5, 0, grow);
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          scale: String(
            lerp(
              1,
              1.04,
              ip(f, [0, (U.grow + U.growDur) * fps], [0, 1], (x) => x),
            ),
          ),
          filter:
            dim > 0.01
              ? `brightness(${1 - 0.6 * dim}) blur(${dim * 12}px)`
              : undefined,
        }}
      >
        <Footage src={clip("n3")} trim={TRIM.n3} />
      </AbsoluteFill>
      <Bloom p={bloomIn} />

      {/* AdFlex first, then the model: logo, "HeyGen Avatar 6", small "now on AdFlex". */}
      <AbsoluteFill
        style={{ alignItems: "center", paddingTop: 92, opacity: lock }}
      >
        <Img
          src={staticFile("adflex-logo.png")}
          style={{
            width: 170,
            filter: "drop-shadow(0 2px 12px rgba(0,0,0,.4))",
          }}
        />
        <div
          style={{
            ...SANS(560),
            fontSize: 64,
            color: "#fff",
            textShadow: TEXT_SHADOW,
            marginTop: 8,
          }}
        >
          HeyGen Avatar 6
        </div>
      </AbsoluteFill>

      {/* photo card */}
      <div
        style={{
          position: "absolute",
          left: r.x,
          top: r.y,
          width: r.w,
          height: r.h,
          borderRadius: radius,
          overflow: "hidden",
          opacity: photoO,
          rotate: `${(1 - Math.min(1, pIn)) * -8}deg`,
          boxShadow:
            grow < 0.99
              ? `0 0 0 ${border}px rgba(255,255,255,.95), 0 24px 60px rgba(0,0,0,.45), 0 0 ${80 * pulse}px ${30 * pulse}px rgba(164,107,255,${0.85 * pulse})`
              : undefined,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: tx,
            top: ty,
            width: W,
            height: H,
            scale: String(k),
            transformOrigin: "0 0",
          }}
        >
          {alive ? (
            <Sequence
              from={Math.round(U.sweep * fps)}
              layout="none"
              name="A plays"
            >
              <Footage src={clip(v24 ? "m1" : "a")} trim={0} />
            </Sequence>
          ) : null}
          {sw < 1 ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                clipPath: `inset(0 0 0 ${Math.max(0, (lineX - tx) / k)}px)`,
              }}
            >
              {v24 ? (
                <Img
                  src={staticFile("stills/c2.jpg")}
                  style={{
                    position: "absolute",
                    width: W,
                    height: H,
                    transform: `translate(${C2_SHIFT.x}px, ${C2_SHIFT.y}px)`,
                  }}
                />
              ) : (
                <Freeze frame={0}>
                  <Footage src={clip("a")} trim={0} />
                </Freeze>
              )}
            </div>
          ) : null}
        </div>
        {sw > 0 && sw < 1 ? (
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: lineX - 40,
              width: 80,
              background:
                "linear-gradient(90deg, rgba(255,255,255,0), rgba(228,214,255,.55) 40%, #fff 50%, rgba(228,214,255,.55) 60%, rgba(255,255,255,0))",
              filter: "blur(2px)",
            }}
          />
        ) : null}
      </div>

      {voiceO > 0.01 ? (
        <VoiceCard r={vr} o={voiceO} s={lerp(1, 0.3, merge)} />
      ) : null}
      <PixelBurst at={U.merge + 0.28} x={pc.x} y={pc.y} />
    </AbsoluteFill>
  );
};

/* ---------------- outputs, eye, reaction ---------------- */

/* ---------------- transitions (from transitions/) ---------------- */

const BLOOM_S = 0.35;
const PUSH_S = 0.35;

/** colour-wash-cut, bloom flavour, in the scene's own warm window light (never white, one colour per video). */
const Bloom: React.FC<{ p: number }> = ({ p }) =>
  p > 0.01 ? (
    <AbsoluteFill
      style={{
        opacity: p,
        mixBlendMode: "screen",
        background:
          "radial-gradient(80% 80% at 50% 45%, #FFE7CC 0%, #F6CFA6 55%, #E9B98E 100%)",
      }}
    />
  ) : null;

/** Radial zoom blur: a few larger, fainter copies of the same layer (flare-fly-in recipe). `amt` 0 → none. */
export const ZoomBlur: React.FC<{
  amt: number;
  origin: string;
  children: React.ReactNode;
}> = ({ amt, origin, children }) => (
  <AbsoluteFill>
    <AbsoluteFill>{children}</AbsoluteFill>
    {amt > 0.01
      ? [1, 2, 3].map((i) => (
          <AbsoluteFill
            key={i}
            style={{
              scale: String(1 + amt * 0.06 * i),
              transformOrigin: origin,
              opacity: 0.32 / i,
            }}
          >
            {children}
          </AbsoluteFill>
        ))
      : null}
  </AbsoluteFill>
);

/**
 * One real-world shot with its joins:
 * - pushOut: push-through: the camera accelerates into `origin` over the last PUSH_S (ease-in, zoom blur rising);
 * - pushIn: the next shot arrives still moving forward (scale 1.3 → 1, expo-out, zoom blur falling), so one forward
 *   move carries across the cut;
 * - bloomOut: the shot pushes into its brightest area while the warm bloom floods (the cut hides at its peak);
 * - punch: a snap punch-in (+6 % in 0.15 s) at `punch` seconds, held;
 * - settleOnBlink etc. are plain cuts: nothing extra.
 */
const Cam: React.FC<{
  src: string;
  trim: number;
  durS: number;
  rate?: number;
  to?: number;
  origin?: string;
  pushOut?: boolean;
  pushIn?: boolean;
  bloomOut?: boolean;
  punch?: number;
  children?: React.ReactNode; // pinned to the footage: moves with the camera
}> = ({
  src,
  trim,
  durS,
  rate,
  to = 1.03,
  origin = "50% 45%",
  pushOut,
  pushIn,
  bloomOut,
  punch,
  children,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slow = ip(f, [0, durS * fps], [1, to], (x) => x);
  const pin = pushIn ? ip(f, [0, PUSH_S * 1.4 * fps], [1, 0], OUT) : 0;
  const tail =
    pushOut || bloomOut
      ? ip(f, [(durS - PUSH_S) * fps, durS * fps], [0, 1], IN)
      : 0;
  const pp =
    punch !== undefined
      ? ip(f, [punch * fps, (punch + 0.15) * fps], [0, 1], OUT)
      : 0;
  const scale =
    slow *
    (1 + 0.3 * pin) *
    (1 + 0.06 * pp) *
    (1 + (pushOut ? 0.9 : 0.35) * tail * tail);
  const zb = pushOut ? tail : pushIn ? pin : bloomOut ? tail * 0.5 : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ scale: String(scale), transformOrigin: origin }}>
        <ZoomBlur amt={zb} origin={origin}>
          <Footage src={src} trim={trim} rate={rate} />
          {children}
        </ZoomBlur>
      </AbsoluteFill>
      {bloomOut ? <Bloom p={tail} /> : null}
    </AbsoluteFill>
  );
};

/* ---------------- into her eye, out of the laptop screen ---------------- */

/** Her pupil in n7 (1920 frame), measured at clip 1.1–1.8 s; radius ~56 px. */
const PUPIL = { x: 935, y: 500, r: 56 };
const DIVE_AT = 0.6; // local seconds in the eye shot when the dive starts
/** Her avatar (clip A) on the laptop: what the pupil shows, then the screen we come out of. A's time runs on from A_AT. */
const A_AT = 1.0; // A's clip time when the pupil starts to show it
/** D's laptop display (1920 frame, steady over the whole clip): [TL, TR, BR, BL]. */
const D_SCREEN: Pt[] = [
  [1178, 380],
  [1772, 417],
  [1712, 832],
  [1124, 770],
];
/** A cropped to the display's 16:10. */
const A_CROP = { x: (W - H * 1.6) / 2, w: H * 1.6 };
/** The cut-in on Lana's face as she lowers her cup and smiles (absolute seconds); D runs on continuously across it. */
const CUT_IN = 17.5;
/** The cut-in's framing: scale about an origin that puts her face (~620, 430) left of centre, looking at the laptop. */
const CUT_IN_SCALE = 1.5;
const CUT_IN_ORIGIN = "340px 390px";
/** The end card (the intro's lockup again) lands right after "She didn't film it." leaves. */
const END_CARD = T.react + 2.75;

/** The laptop display seen from just behind its glass: RGB sub-pixels, scan lines and a glass sheen. 0..1 strength. */
const ScreenGlass: React.FC<{ amt: number; sheen?: number }> = ({
  amt,
  sheen = 0,
}) => (
  <AbsoluteFill style={{ opacity: amt, pointerEvents: "none" }}>
    <AbsoluteFill
      style={{
        mixBlendMode: "multiply",
        background:
          "repeating-linear-gradient(90deg, rgba(255,120,120,1) 0 2px, rgba(120,255,140,1) 2px 4px, rgba(130,150,255,1) 4px 6px)",
        opacity: 0.55,
      }}
    />
    <AbsoluteFill
      style={{
        background:
          "repeating-linear-gradient(0deg, rgba(0,0,0,.22) 0 1px, transparent 1px 4px)",
      }}
    />
    <AbsoluteFill
      style={{
        mixBlendMode: "screen",
        background: `linear-gradient(115deg, transparent ${20 + sheen * 50}%, rgba(200,220,255,.28) ${30 + sheen * 50}%, transparent ${42 + sheen * 50}%)`,
      }}
    />
  </AbsoluteFill>
);

/** Her avatar playing full frame behind the screen glass (inside the pupil, and the first frame out of the screen). */
const ScreenWorld: React.FC<{ aTime: number }> = ({ aTime }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Footage src={clip("a")} trim={aTime} />
    <ScreenGlass amt={1} />
  </AbsoluteFill>
);

/**
 * The eye macro, arriving still moving (push-through in), then the dive (dive-through): from DIVE_AT the camera
 * accelerates into her pupil (scale 10^(1.35·p), ease-in, zoom blur rising) while the pupil lights up with the next
 * world: her avatar seen through the laptop's screen glass. The portal is the pupil itself (it stays fixed on
 * screen because it is the zoom origin), so by the end it covers the frame; a short violet-white bloom hides the seam.
 */
const EyeDive: React.FC<{ durS: number; neon?: boolean }> = ({
  durS,
  neon = false,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pin = ip(f, [0, PUSH_S * 1.4 * fps], [1, 0], OUT);
  const slow = ip(f, [0, durS * fps], [1, 1.04], (x) => x);
  const p = ip(f, [DIVE_AT * fps, durS * fps], [0, 1], IN);
  const dive = Math.pow(10, 1.35 * p);
  const scale = slow * (1 + 0.3 * pin) * dive;
  const origin = `${PUPIL.x}px ${PUPIL.y}px`;
  // the portal shows only once we're close (a flat disc in a small pupil reads as a sticker)
  const lit = ip(
    f,
    [(DIVE_AT + 0.25) * fps, (DIVE_AT + 0.5) * fps],
    [0, 1],
    INOUT,
  );
  // (the portal's Sequence starts at DIVE_AT + 0.25, so A reaches A_AT + durS − DIVE_AT − 0.25 at the cut)
  const rad = PUPIL.r * scale * 0.95;
  const bloom = ip(f, [(durS - 0.15) * fps, durS * fps], [0, 1], IN);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ scale: String(scale), transformOrigin: origin }}>
        <ZoomBlur amt={Math.max(pin, p * 0.8)} origin={origin}>
          <Footage src={clip("n7")} trim={TRIM.n7} />
          {/* the macro was shot for the neon street: bleach the pink reflections over the iris into warm daylight ones (the eye barely moves, so a fixed ellipse covers it) */}
          {/* v24 (neon): it follows the neon street now, so the pink reflections stay */}
          {neon ? null : (
            <AbsoluteFill
              style={{
                WebkitMaskImage: `radial-gradient(ellipse 270px 200px at ${PUPIL.x + 5}px ${PUPIL.y + 15}px, #000 62%, transparent 100%)`,
                maskImage: `radial-gradient(ellipse 270px 200px at ${PUPIL.x + 5}px ${PUPIL.y + 15}px, #000 62%, transparent 100%)`,
              }}
            >
              <Footage
                src={clip("n7")}
                trim={TRIM.n7}
                style={{ filter: "saturate(0.2) sepia(0.18) brightness(1.04)" }}
              />
            </AbsoluteFill>
          )}
        </ZoomBlur>
      </AbsoluteFill>
      {lit > 0 ? (
        <AbsoluteFill
          style={{
            opacity: lit,
            WebkitMaskImage: `radial-gradient(circle ${rad}px at ${PUPIL.x}px ${PUPIL.y}px, #000 82%, transparent 100%)`,
            maskImage: `radial-gradient(circle ${rad}px at ${PUPIL.x}px ${PUPIL.y}px, #000 82%, transparent 100%)`,
          }}
        >
          <Sequence
            from={Math.round((DIVE_AT + 0.25) * fps)}
            layout="none"
            name="avatar in the pupil"
          >
            <ScreenWorld aTime={A_AT} />
          </Sequence>
        </AbsoluteFill>
      ) : null}
      {lit > 0 ? (
        /* the pupil's rim glows as we pass through it */
        <AbsoluteFill
          style={{
            mixBlendMode: "screen",
            opacity: lit * (0.5 + 0.5 * p),
            background: `radial-gradient(circle at ${PUPIL.x}px ${PUPIL.y}px, transparent ${rad * 0.92}px, rgba(214,190,255,.9) ${rad}px, rgba(164,107,255,.35) ${rad * 1.12}px, transparent ${rad * 1.35}px)`,
          }}
        />
      ) : null}
      <AbsoluteFill
        style={{
          mixBlendMode: "screen",
          opacity: bloom * 0.7,
          background: `radial-gradient(circle at ${PUPIL.x}px ${PUPIL.y}px, rgba(255,250,255,1), rgba(214,190,255,.6) 45%, transparent 80%)`,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Out of the laptop: we start inside the display (her avatar full frame behind the glass, exactly what the pupil showed)
 * and the camera pulls back out of the screen of D's laptop until Lana, alone in her mask, is revealed. The display's
 * corners travel from just outside the frame to their place in D (expo-out); D is warped by the homography that puts its
 * screen on those corners, and A is pinned on them, so the room, the bezel and Lana come in around the screen.
 * The glass fades to a faint screen look. Local seconds from T.react.
 */
/** v24: 1.4 s from rest (was 0.9 s expo-out: the reversal from the dive in to the pull out read as a jump). */
const PULL_S = 1.4;
/** Starts slow, one smooth acceleration, long settle. */
const PULL_EASE = Easing.bezier(0.45, 0, 0.15, 1);
/** A's clip time at T.react: it runs on from where the pupil showed it. */
const A_PULL = A_AT + (T.react - T.eye) - DIVE_AT - 0.25;
const A_RECT: Pt[] = [
  [A_CROP.x, 0],
  [A_CROP.x + A_CROP.w, 0],
  [A_CROP.x + A_CROP.w, H],
  [A_CROP.x, H],
];

/** D (Lana at the desk) warped so its display lands on q, with her avatar (A's centre 16:10) pinned on the display. */
const DeskAvatar: React.FC<{
  q: Pt[];
  dTrim: number;
  aStart: number;
  glass?: number;
  sheen?: number;
  zb?: number;
}> = ({ q, dTrim, aStart, glass = 0, sheen = 0, zb = 0 }) => (
  <AbsoluteFill>
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: W,
        height: H,
        transformOrigin: "0 0",
        transform: homography(D_SCREEN, q),
      }}
    >
      <ZoomBlur amt={zb} origin="50% 50%">
        <Footage src={clip("d")} trim={dTrim} />
      </ZoomBlur>
    </div>
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: W,
        height: H,
        transformOrigin: "0 0",
        transform: homography(A_RECT, q),
        clipPath: `inset(0 ${A_CROP.x}px 0 ${A_CROP.x}px round 6px)`,
      }}
    >
      <Footage src={clip("a")} trim={aStart} />
      {glass > 0.005 ? (
        <AbsoluteFill style={{ left: A_CROP.x, width: A_CROP.w }}>
          <ScreenGlass amt={glass} sheen={sheen} />
        </AbsoluteFill>
      ) : null}
    </div>
  </AbsoluteFill>
);

const ScreenPullBack: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = ip(f, [0, PULL_S * fps], [0, 1], PULL_EASE);
  // the dive's violet-white bloom carries over the seam and clears, so the cut isn't a one-frame flash
  const bloom = ip(f, [0, 0.3 * fps], [0.7, 0], OUT);
  const m = 0.04; // start just outside the frame, so no bezel shows on the first frame
  const start: Pt[] = [
    [-W * m, -H * m],
    [W * (1 + m), -H * m],
    [W * (1 + m), H * (1 + m)],
    [-W * m, H * (1 + m)],
  ];
  // the glass clears in the first half of the pull (scaled sub-pixels moiré into rainbows)
  const glass = 1 - ip(f, [0, PULL_S * 0.45 * fps], [0, 1], OUT);
  const zb = ip(f, [0, 0.6 * fps], [0.6, 0], OUT);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <DeskAvatar
        q={lerpQuad(start, D_SCREEN, p)}
        dTrim={TRIM.d}
        aStart={A_PULL}
        glass={glass}
        sheen={p}
        zb={zb}
      />
      {bloom > 0.01 ? (
        <AbsoluteFill
          style={{
            mixBlendMode: "screen",
            opacity: bloom,
            background:
              "radial-gradient(circle at 50% 50%, rgba(255,250,255,1), rgba(214,190,255,.6) 45%, transparent 80%)",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

/**
 * The cut-in on Lana (same clip D, continuous time): a tighter frame on her face as she lowers the cup and a small
 * proud smile comes. Her avatar stays pinned on the laptop at the frame's edge. A slow push on top. Local seconds.
 */
const LanaCutIn: React.FC<{ durS: number }> = ({ durS }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const push = ip(f, [0, durS * fps], [0, 0.05], (x) => x);
  const dt = CUT_IN - T.react;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          scale: String(CUT_IN_SCALE + push),
          transformOrigin: CUT_IN_ORIGIN,
        }}
      >
        <DeskAvatar q={D_SCREEN} dTrim={TRIM.d + dt} aStart={A_PULL + dt} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** pixel-square-burst: 16 purple squares out of the photo as the voice flows in ("the AI has started"). Local seconds. */
const PixelBurst: React.FC<{ at: number; x: number; y: number }> = ({
  at,
  x,
  y,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at * fps || f > (at + 0.4) * fps) return null;
  const cols = ["#8337F1", "#A46BFF", "#8337F1", "#C95AC5", "#55AAFF"];
  return (
    <AbsoluteFill>
      {Array.from({ length: 16 }).map((_, i) => {
        const ang = random(`sq-a${i}`) * Math.PI * 2;
        const dist = 170 + random(`sq-d${i}`) * 170;
        const t0 = at + random(`sq-t${i}`) * 0.05;
        const p = ip(f, [t0 * fps, (t0 + 0.32) * fps], [0, 1], OUT);
        const size = 8 + Math.round(random(`sq-s${i}`) * 2) * 4;
        const snap = (v: number) => Math.round(v / 6) * 6;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: snap(x + Math.cos(ang) * dist * p) - size / 2,
              top: snap(y + Math.sin(ang) * dist * p * 0.8) - size / 2,
              width: size,
              height: size,
              background: cols[i % cols.length],
              opacity: p < 0.5 ? 1 : 1 - (p - 0.5) * 2,
              scale: String(1 - 0.6 * Math.max(0, p - 0.5) * 2),
              boxShadow: "0 0 10px rgba(164,107,255,.6)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * An output revealed by the same light line that brought the photo to life (render-reveal, diagonal): over SWEEP seconds
 * a slanted bright line crosses left → right and the new outfit/place shows behind it; her face sits on the same spot,
 * so it reads as the same woman changing. Optional closing push-through into her face.
 */
const SweepIn: React.FC<{
  src: string;
  trim: number;
  durS: number;
  shiftY?: number;
  base?: number;
  pushOut?: boolean;
}> = ({ src, trim, durS, shiftY = 0, base = 1, pushOut }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sw = ip(f, [0, SWEEP * fps], [0, 1], INOUT);
  const slant = 260;
  const x = lerp(-slant - 60, W + slant + 60, sw);
  const slow = ip(f, [0, durS * fps], [0, 0.03], (v) => v);
  const tail = pushOut
    ? ip(f, [(durS - PUSH_S) * fps, durS * fps], [0, 1], IN)
    : 0;
  const origin = `${FACE_A.x}px ${FACE_A.y}px`;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          overflow: "hidden",
          clipPath:
            sw < 1
              ? `polygon(0 0, ${x + slant}px 0, ${x - slant}px ${H}px, 0 ${H}px)`
              : undefined,
        }}
      >
        <AbsoluteFill
          style={{
            scale: String((base + slow) * (1 + 0.9 * tail * tail)),
            transformOrigin: origin,
            translate: shiftY ? `0 ${shiftY}px` : undefined,
          }}
        >
          <ZoomBlur amt={tail} origin={origin}>
            <Footage src={src} trim={trim} />
          </ZoomBlur>
        </AbsoluteFill>
      </AbsoluteFill>
      {sw > 0 && sw < 1 ? (
        <div
          style={{
            position: "absolute",
            top: -40,
            height: H + 80,
            left: x - 60,
            width: 120,
            rotate: `${(Math.atan2(2 * slant, H) * 180) / Math.PI}deg`,
            background:
              "linear-gradient(90deg, rgba(255,255,255,0), rgba(228,214,255,.5) 38%, #fff 50%, rgba(228,214,255,.5) 62%, rgba(255,255,255,0))",
            filter: "blur(3px)",
            mixBlendMode: "screen",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

/* ---------------- whip-pan: the rooftop → the seaside terrace ---------------- */

/** Whip lengths (s): out of the rooftop (ease-in) and into the terrace (ease-out); the cut sits on the peak blur. */
export const WHIP_OUT = 0.18;
export const WHIP_IN = 0.26;
/** The terrace clip's framing: a small scale about an origin that brings her face (between the eyes ~(834, 266) at
 * clip 1.6–1.9 s, where the push-through goes in) nearer A's eye line. */
const C2_BASE = 1.06;
const C2_ORIGIN = { x: 200, y: 0 };
const C2_FACE = {
  x: C2_ORIGIN.x + C2_BASE * (834 - C2_ORIGIN.x),
  y: C2_ORIGIN.y + C2_BASE * 266,
};

/**
 * A whip-pan leg: the camera pans right, so the picture slides left with a horizontal motion blur (an SVG gaussian
 * blur in x only) and a small overscale that keeps the blurred edges off frame. "out" runs over the last WHIP_OUT s
 * of its Sequence (durS), "in" over the first WHIP_IN s.
 */
export const Whip: React.FC<{
  dir: "in" | "out";
  durS?: number;
  id: string;
  children: React.ReactNode;
}> = ({ dir, durS = 0, id, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p =
    dir === "out"
      ? ip(f, [(durS - WHIP_OUT) * fps, durS * fps - 1], [0, 1], IN) // peak blur on the last frame before the cut
      : ip(f, [0, WHIP_IN * fps], [1, 0], OUT);
  const side = dir === "out" ? -1 : 1;
  const x = side * 0.5 * W * p;
  const blur = 110 * p;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter
          id={id}
          x="-150%"
          y="0%"
          width="400%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation={`${blur.toFixed(2)} 0`} />
        </filter>
      </svg>
      <AbsoluteFill
        style={{
          translate: `${x}px 0`,
          scale: String(1 + 0.1 * p),
          filter: blur > 0.5 ? `url(#${id})` : undefined,
        }}
      >
        {children}
        {p > 0.001 ? (
          /* a mirrored copy on the side the pan uncovers: seamless at the seam, invisible under the blur */
          <AbsoluteFill style={{ left: -side * W, transform: "scaleX(-1)" }}>
            {children}
          </AbsoluteFill>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** C2: the seaside terrace, reframed, a slow push, and the closing push-through into her face (into the eye macro). */
const SeaShot: React.FC<{ durS: number }> = ({ durS }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slow = ip(f, [0, durS * fps], [0, 0.03], (v) => v);
  const tail = ip(f, [(durS - PUSH_S) * fps, durS * fps], [0, 1], IN);
  const origin = `${C2_FACE.x}px ${C2_FACE.y}px`;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          scale: String(1 + 0.9 * tail * tail),
          transformOrigin: origin,
        }}
      >
        <ZoomBlur amt={tail} origin={origin}>
          <AbsoluteFill
            style={{
              scale: String(C2_BASE + slow),
              transformOrigin: `${C2_ORIGIN.x}px ${C2_ORIGIN.y}px`,
            }}
          >
            <Footage src={clip("c2")} trim={TRIM.c2} />
          </AbsoluteFill>
        </ZoomBlur>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Loop: the phone shot fades in over the last 0.5 s and reaches its first frame exactly at the loop. */
const LoopIn: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = TOTAL_S - T.loop;
  return (
    <AbsoluteFill style={{ opacity: ip(f, [0, d * fps], [0, 1], (x) => x) }}>
      <Footage src={clip("n1b")} trim={TRIM.n1 - d * N1_RATE} rate={N1_RATE} />
    </AbsoluteFill>
  );
};

/**
 * Sound (the music cut only; the site file renders with SILENT=1). The bed is arranged by make_music.sh on this cut's
 * timing: its kicks shifted to land on x.2 / x.7 s so one hits the drop at 7.7 s (the avatar fills the frame), low-passed
 * before it, silent from the blink cut (15.3) to the next kick (15.7) under the stab. SFX hit on the cuts.
 */
const DROP_S = T.laptop + U.grow + U.growDur; // 7.7
/** `v24Off`: left out of v24 (the eye-dive whooshes + stab, replaced in CutV24.tsx, and the riser). */
const SFX: { at: number; name: string; vol: number; v24Off?: boolean }[] = [
  { at: T.rush - 0.08, name: "whoosh", vol: 0.5 }, // loudest 0.08 s in → on the push-through cut
  { at: T.laptop + U.photoIn, name: "pop", vol: 0.6 },
  { at: T.laptop + U.voiceIn, name: "pop", vol: 0.6 },
  { at: DROP_S - 1.85, name: "riser", vol: 0.2, v24Off: true }, // v24: off (it built under her first line). Builds 1.0–1.8 s in and cuts at 1.85 → cuts on the drop
  { at: T.b - SWEEP / 2 - 0.08, name: "whoosh", vol: 0.3 }, // the light sweeps
  { at: T.c - 0.12, name: "whoosh", vol: 0.45 }, // the whip-pan (loudest ~0.1 s in → on the cut)
  { at: T.eye - 0.08, name: "whoosh", vol: 0.5, v24Off: true },
  { at: T.react - 0.08, name: "whoosh", vol: 0.55, v24Off: true }, // through the pupil
  { at: T.react, name: "stab", vol: 0.8, v24Off: true },
];
/** The team wanted the music a bit louder (v17): +3 dB; render the music cut with LIMIT=0.72 (true peak −1.1 dBFS). */
const MUSIC_VOL = 1.4;
const Sound: React.FC<{ v24?: boolean; noSfx?: boolean }> = ({
  v24 = false,
  noSfx = false,
}) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {/* v24: CutV24 plays the bed itself (one ducking envelope across its segments) */}
      {v24 ? null : (
        <Audio src={staticFile("audio/music_v12.wav")} volume={MUSIC_VOL} />
      )}
      {SFX.filter((c) => !noSfx && !(v24 && c.v24Off)).map((c, i) => (
        <Sequence
          key={i}
          name={`sfx ${c.name}`}
          from={Math.round(c.at * fps)}
          durationInFrames={Math.round(3.1 * fps)}
          layout="none"
        >
          <Audio src={staticFile(`audio/${c.name}.mp3`)} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};

/**
 * `afterHook` (v23): the body plays after the cold-open hook (Cut.tsx), so it drops what the hook now says: the intro
 * lockup over the phone shot, the "Any language" caption and the loop back into the phone shot.
 */
/** `neonEye`: the eye macro keeps its neon reflections (when the night street comes before it). `v24`: the music (music_v24.wav, no gap) and the eye-dive sound are played by CutV24. */
export const Video: React.FC<{
  afterHook?: boolean;
  v24?: boolean;
  neonEye?: boolean;
  /** v24: shot 1's big "problem" text style (Opener.tsx); unset = the wake-typed caption */
  opener?: Opener;
  /** v24 new sound: CutV24 plays every sound effect itself */
  noSfx?: boolean;
}> = ({
  afterHook = false,
  v24 = false,
  neonEye = false,
  opener,
  noSfx = false,
}) => {
  const { fps } = useVideoConfig();
  const fr = (x: number) => Math.round(x * fps);
  const seq = (name: string, a: number, b: number, el: React.ReactNode) => (
    <Sequence name={name} from={fr(a)} durationInFrames={fr(b) - fr(a)}>
      {el}
    </Sequence>
  );
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Sound v24={v24} noSfx={noSfx} />
      {seq(
        "1 the reminder: faster push, snap punch-in, push-through out",
        T.phone,
        T.rush,
        <Cam
          src={clip("n1b")}
          trim={TRIM.n1}
          rate={N1_RATE}
          durS={T.rush}
          to={1.03}
          punch={REACT_AT}
          origin="60% 40%"
          pushOut
        />,
      )}
      {!afterHook &&
        !v24 &&
        seq(
          "1 intro: AdFlex · HeyGen Avatar 6 over her",
          T.phone,
          T.rush,
          <TitleLockup inS={TITLE_IN} outS={TITLE_OUT} />,
        )}
      {seq(
        "2 the run: arrives still moving forward, blooms out on her back",
        T.rush,
        T.laptop,
        <Cam
          src={clip("n2")}
          trim={TRIM.n2}
          durS={T.laptop - T.rush}
          origin="50% 55%"
          pushIn
          bloomOut
        />,
      )}
      {/* v24 (team: «ليه ما تبلش بالمشكلة واللقطة الي بعدها تحط هيجن افاتر ... النص ع مرتين»): shot 1 is the problem only,
          the lockup comes with the run (shot 2) instead of "No crew. No studio." */}
      {v24 &&
        seq(
          "2 the answer: AdFlex · HeyGen Avatar 6 over the run",
          T.rush,
          T.laptop,
          <TitleLockup inS={0.1} outS={T.laptop - T.rush - 0.3} />,
        )}
      {seq(
        "3–5 upload photo + voice → the avatar (A)",
        T.laptop,
        T.b,
        <UploadToAvatar v24={v24} />,
      )}
      {seq(
        "6 B: any outfit (light sweep in, whip-pan out)",
        T.b - SWEEP,
        T.c,
        <Whip dir="out" durS={T.c - T.b + SWEEP} id="whip-out-b">
          <SweepIn
            src={clip("b")}
            trim={TRIM.b - SWEEP}
            durS={T.c - T.b + SWEEP}
            shiftY={40}
            base={1.13}
          />
        </Whip>,
      )}
      {seq(
        "7 C2: any place, the seaside terrace (whip-pan in, push-through into her face)",
        T.c,
        T.eye,
        <Whip dir="in" id="whip-in-c2">
          <SeaShot durS={T.eye - T.c} />
        </Whip>,
      )}
      {seq(
        "8 eye macro: arrives moving, then dives into her pupil (the laptop screen shows inside it)",
        T.eye,
        T.react,
        <EyeDive durS={T.react - T.eye} neon={neonEye} />,
      )}
      {seq(
        "9a out of the laptop screen: Lana alone in her mask, sips (D)",
        T.react,
        CUT_IN,
        <ScreenPullBack />,
      )}
      {seq(
        "9b cut in on Lana: lowers the cup, small proud smile (D)",
        CUT_IN,
        TOTAL_S,
        <LanaCutIn durS={TOTAL_S - CUT_IN} />,
      )}
      {seq(
        "end card: the intro's lockup again, right of her smile, + Available on AdFlex.ai",
        END_CARD,
        TOTAL_S,
        <TitleLockup
          inS={0}
          outS={T.loop + 0.15 - END_CARD}
          cx={1400}
          size={100}
          sub
        />,
      )}
      {!afterHook && seq("loop into shot 1", T.loop, TOTAL_S, <LoopIn />)}

      {opener &&
        seq(
          `shot 1 text: ${opener}`,
          T.phone,
          T.rush,
          <OpenerText kind={opener} />,
        )}
      {opener !== "countdown" &&
        seq(
          "clock 8:52 → 8:58",
          T.phone,
          T.laptop,
          <Clock
            inS={0.15}
            outS={T.laptop - T.phone - 0.3}
            startMin={8 * 60 + 52}
            perMinS={0.6}
            endMin={8 * 60 + 58}
            centre={v24}
          />,
        )}
      {seq(
        "clock 9:00",
        T.react,
        T.loop,
        <Clock
          inS={0.1}
          outS={T.loop - T.react - 0.3}
          startMin={9 * 60}
          perMinS={99}
        />,
      )}

      {!opener && (
        <TypeCap
          lines={["Launch video at 9:00.", "On camera."]}
          startS={REMIND_AT}
          endS={T.rush - 0.1}
          low={v24}
        />
      )}
      {!v24 && (
        <TypeCap
          lines={["No crew.", "No studio."]}
          startS={T.rush + 0.12}
          endS={T.laptop - 0.05}
        />
      )}
      <TypeCap
        lines={["Upload one photo", "+ a voice note."]}
        startS={T.laptop + 0.45}
        endS={T.laptop + U.gather + 0.1}
      />
      {/* v24: she starts talking at the sweep, so her line takes this slot (the lockup above the cards names the model) */}
      {!v24 && (
        <TypeCap
          lines={["Avatar 6 brings it", "to life."]}
          startS={T.laptop + U.gather + 0.2}
          endS={T.laptop + U.grow + U.growDur}
        />
      )}
      <TypeCap
        lines={["Same face.", "Same voice."]}
        startS={T.laptop + U.grow + U.growDur + 0.05}
        endS={T.b - SWEEP + 0.1}
      />
      <TypeCap
        lines={["Any outfit."]}
        startS={T.b + 0.05}
        endS={T.c - WHIP_OUT}
      />
      <Subtitle
        lang="ES"
        text="¡Ya está aquí nuestra nueva colección!"
        startS={T.b + 0.35}
        endS={T.c - WHIP_OUT}
      />
      <TypeCap
        lines={["Any place."]}
        startS={T.c + WHIP_IN - 0.06}
        endS={T.eye - 0.15}
      />
      <Subtitle
        lang="AR"
        text="أطلقنا مجموعتنا الجديدة اليوم!"
        startS={T.c + WHIP_IN + 0.06}
        endS={T.eye - 0.15}
      />
      {!afterHook && (
        <TypeCap
          lines={["Any language.", "English. Español. العربية"]}
          keep={["العربية"]}
          startS={T.eye + 0.02}
          endS={T.react + 0.15}
        />
      )}
      <TypeCap
        lines={["She didn't", "film it."]}
        startS={T.react + 0.5}
        endS={T.react + 2.7}
      />
    </AbsoluteFill>
  );
};
