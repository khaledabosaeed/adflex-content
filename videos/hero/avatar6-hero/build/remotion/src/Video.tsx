/*
 * avatar6-hero v4: script v2 in ../../production.md (13 s, 11 shots, 0.5–2.7 s each, one idea and one line of text per shot).
 * Hook → problem → answer (title) → three outputs → pull back out of the laptop → reaction → the result full screen → loop.
 * Text: accent-word-headline (one accent word per line), every text in/out with letter-blur-scatter, same spot every time.
 * Transitions: hard cuts in the hook, whip-pan-cut from the problem through the title and the three outputs,
 * reverse dive-through out of the laptop (the one bold move), card-to-fullbleed to the result, crossfade for the loop.
 * All clips: MAGI-2 1920x1080 25 fps 5.2 s, square pixels (public/clips, listed in media.tsv).
 */
import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  random,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { cond, IN, INOUT, ip, MBlur, OUT } from "./lib";
import { centroid, lerpQuad, Pt, quadMatrix } from "./geom";

export const FPS = 24;
export const TOTAL_S = 13;

/** Shot starts, seconds (script v2). */
const T = {
  hook: 0,
  her: 0.8,
  due: 1.6,
  title: 2.6,
  a: 3.6,
  b: 4.6,
  c: 5.6,
  pull: 6.6,
  pullDur: 0.6,
  e: 7.3,
  full: 9.8,
  fullDur: 0.5,
  loop: 12.5,
};

const clip = (n: string) => staticFile(`clips/${n}.mp4`);
const W = 1920;
const H = 1080;
const FULL: Pt[] = [
  [0, 0],
  [W, 0],
  [W, H],
  [0, H],
];

/** The laptop screen in D and E (measured on frames 0–4.5 s of both clips, steady to ±2 px), pushed 2 px out so no bezel line shows. */
const QUAD: Pt[] = [
  [1177, 378],
  [1794, 417],
  [1731, 869],
  [1118, 769],
];

/** Generate purple (brand.md), lightened at the start so it reads on night footage. */
const ACCENT_FROM = [0xa4, 0x6b, 0xff];
const ACCENT_TO = [0x83, 0x37, 0xf1];
const accentColour = (k: number, n: number) => {
  const p = n <= 1 ? 0 : k / (n - 1);
  const c = ACCENT_FROM.map((v, i) => Math.round(v + (ACCENT_TO[i] - v) * p));
  return `rgb(${c.join(",")})`;
};
const ACCENT_GLOW = "0 0 26px rgba(201,90,197,.45), 0 2px 18px rgba(0,0,0,.35)";
const BASE_SHADOW = "0 2px 22px rgba(0,0,0,.45), 0 1px 3px rgba(0,0,0,.35)";

/** House entrance spring (motion-styles/README.md). */
const houseSpring = (frame: number, fps: number) =>
  spring({ frame, fps, config: { mass: 0.6, stiffness: 140, damping: 12 } });

/** A clip on its own timeline: trimBefore in seconds. */
const Footage: React.FC<{
  src: string;
  trim?: number;
  style?: React.CSSProperties;
}> = ({ src, trim = 0, style }) => {
  const { fps } = useVideoConfig();
  return (
    <OffthreadVideo
      src={src}
      trimBefore={Math.round(trim * fps)}
      muted
      style={{ width: W, height: H, position: "absolute", ...style }}
    />
  );
};

/* ---------------- text: accent-word-headline + letter-blur-scatter ---------------- */

const STAGGER_S = 0.015; // per letter, in and out (house stagger ≤ 50 ms per item)

/**
 * One run of letters. In: each letter rises out of a blur from a small random offset on the house spring.
 * Out (letter-blur-scatter): each letter drifts 40–120 px, blurs to 12 px and fades in 0.2 s ease-in.
 * `k0` is the run's first letter index in its group, so the stagger continues across runs and lines.
 */
const Letters: React.FC<{
  text: string;
  k0: number;
  inS: number;
  outS: number;
  seed: string;
  accent?: boolean;
  stagger?: number;
  style: React.CSSProperties;
}> = ({ text, k0, inS, outS, seed, accent, stagger = STAGGER_S, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <span style={{ whiteSpace: "pre", ...style }}>
      {[...text].map((ch, i) => {
        const k = k0 + i;
        const pin = houseSpring(f - (inS + k * stagger) * fps, fps);
        const pout = ip(
          f,
          [(outS + k * stagger) * fps, (outS + k * stagger + 0.2) * fps],
          [0, 1],
          IN,
        );
        const r1 = random(`${seed}x${k}`) - 0.5;
        const r2 = random(`${seed}y${k}`) - 0.5;
        const dx =
          (1 - pin) * r1 * 70 +
          pout * Math.sign(r1 || 1) * (40 + Math.abs(r1) * 160);
        const dy = (1 - pin) * (18 + r2 * 30) + pout * r2 * 90;
        const blur = Math.max(0, 1 - pin) * 10 + pout * 12;
        const o = Math.min(1, Math.max(0, pin)) * (1 - pout);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              whiteSpace: "pre",
              opacity: o,
              translate: `${dx}px ${dy}px`,
              filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
              color: accent ? accentColour(i, text.length) : undefined,
              textShadow: accent ? ACCENT_GLOW : BASE_SHADOW,
            }}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
};

/** Base and accent type (accent-word-headline, AdFlex version: a width jump, no italic or serif). */
const baseType = (size: number): React.CSSProperties => ({
  ...cond(860, 72),
  fontSize: size,
  color: "#fff",
  letterSpacing: 0.5,
});
const accentType = (size: number): React.CSSProperties => ({
  ...cond(900, 125),
  fontSize: size * 0.92,
  letterSpacing: 0,
});

type Part = { t: string; id?: string };

/**
 * Caption, bottom left (accent-word-headline, rotation variant): stacked lines; a plain string line has the id of its index.
 * The accent sits on the part whose id is `accentId(s)` and switches on the cut frame (nothing tweens). Local seconds.
 */
const Caption: React.FC<{
  lines: (string | Part[])[];
  inS: number;
  outS: number;
  accentId: (s: number) => string | undefined;
  seed: string;
  size?: number;
  stagger?: number;
}> = ({ lines, inS, outS, accentId, seed, size = 66, stagger = STAGGER_S }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const parts: Part[][] = lines.map((l, li) =>
    typeof l === "string" ? [{ t: l, id: String(li) }] : l,
  );
  const n = parts.flat().reduce((m, pt) => m + pt.t.length, 0);
  if (f < inS * fps - 1 || f > (outS + 0.2 + n * stagger) * fps + 1)
    return null;
  const a = accentId(f / fps);
  let k = 0;
  return (
    <div
      style={{
        position: "absolute",
        left: 96,
        bottom: 84,
        display: "flex",
        flexDirection: "column",
        lineHeight: 1.02,
      }}
    >
      {parts.map((line, li) => (
        <div key={li} style={{ whiteSpace: "pre" }}>
          {line.map((pt, pi) => {
            const k0 = k;
            k += pt.t.length;
            const on = pt.id !== undefined && pt.id === a;
            return (
              <Letters
                key={pi}
                text={pt.t}
                k0={k0}
                inS={inS}
                outS={outS}
                seed={seed}
                stagger={stagger}
                accent={on}
                style={on ? accentType(size) : baseType(size)}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** A clock in the top right that races a minute every 0.25 s: the deadline closing in. Local seconds. */
const Clock: React.FC<{
  inS: number;
  outS: number;
  startMin: number;
  perMinS: number;
}> = ({ inS, outS, startMin, perMinS }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pin = houseSpring(f - inS * fps, fps);
  const pout = ip(f, [outS * fps, (outS + 0.2) * fps], [0, 1], IN);
  if (f < inS * fps) return null;
  const m = startMin + Math.floor(Math.max(0, f / fps - inS) / perMinS);
  const hh = Math.floor(m / 60);
  const mm = String(m % 60).padStart(2, "0");
  return (
    <div
      style={{
        position: "absolute",
        right: 96,
        top: 78,
        display: "flex",
        alignItems: "center",
        gap: 16,
        opacity: Math.min(1, pin) * (1 - pout),
        translate: `0 ${(1 - pin) * -16}px`,
        filter:
          pin < 0.98 || pout > 0
            ? `blur(${Math.max(0, 1 - pin) * 8 + pout * 10}px)`
            : undefined,
      }}
    >
      <span
        style={{
          width: 14,
          height: 14,
          borderRadius: 7,
          background: "#FF4D5E",
          boxShadow: "0 0 16px rgba(255,77,94,.8)",
          opacity: 0.55 + 0.45 * Math.abs(Math.sin((f / fps) * 7)),
        }}
      />
      <span
        style={{
          ...cond(860, 100),
          fontSize: 64,
          color: "#fff",
          textShadow: BASE_SHADOW,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {hh}:{mm} <span style={{ ...cond(700, 100), fontSize: 34 }}>AM</span>
      </span>
    </div>
  );
};

/** The opening lockup: AdFlex logo, HEYGEN + accent AVATAR 6, small caps NOW ON ADFLEX. Lower third, so her face stays clear. */
const Title: React.FC<{ inS: number; outS: number }> = ({
  inS: IN_S,
  outS: OUT_S,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoIn = houseSpring(f - IN_S * fps, fps);
  const logoOut = ip(f, [OUT_S * fps, (OUT_S + 0.2) * fps], [0, 1], IN);
  const scrim =
    ip(f, [IN_S * fps, (IN_S + 0.25) * fps], [0, 1]) *
    ip(f, [(OUT_S + 0.1) * fps, (OUT_S + 0.3) * fps], [1, 0], IN);
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: scrim,
          background:
            "radial-gradient(70% 40% at 50% 52%, rgba(8,6,14,.55), rgba(8,6,14,0) 75%)",
        }}
      />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 0,
        }}
      >
        <Img
          src={staticFile("adflex-logo.png")}
          style={{
            width: 230,
            opacity: Math.min(1, logoIn) * (1 - logoOut),
            translate: `0 ${(1 - logoIn) * 20 - logoOut * 10}px`,
            filter: `blur(${Math.max(0, 1 - logoIn) * 8 + logoOut * 10}px) drop-shadow(0 2px 14px rgba(0,0,0,.35))`,
          }}
        />
        <div
          style={{
            marginTop: 14,
            lineHeight: 1.02,
            display: "flex",
            alignItems: "baseline",
            gap: 26,
          }}
        >
          <Letters
            text="HEYGEN"
            stagger={0.006}
            k0={0}
            inS={IN_S + 0.05}
            outS={OUT_S}
            seed="t"
            style={baseType(140)}
          />
          <Letters
            text="AVATAR 6"
            stagger={0.006}
            k0={6}
            inS={IN_S + 0.05}
            outS={OUT_S}
            seed="t"
            accent
            style={accentType(140)}
          />
        </div>
        <div style={{ marginTop: 16 }}>
          <Letters
            text="NOW ON ADFLEX"
            stagger={0.006}
            k0={0}
            inS={IN_S + 0.1}
            outS={OUT_S}
            seed="t2"
            style={{
              ...cond(650, 100),
              fontSize: 30,
              letterSpacing: 12,
              color: "rgba(255,255,255,.9)",
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** End line, small caps, centred near the bottom (hero rules §7); ADFLEX.AI is the accent. Local seconds. */
const EndLine: React.FC<{ atS: number; outS: number }> = ({ atS, outS }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o =
    ip(f, [atS * fps, (atS + 0.4) * fps], [0, 1]) *
    ip(f, [outS * fps, (outS + 0.2) * fps], [1, 0], IN);
  const st: React.CSSProperties = {
    ...cond(700, 100),
    fontSize: 36,
    letterSpacing: 9,
    color: "#fff",
  };
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center" }}>
      <AbsoluteFill
        style={{
          opacity: o,
          background:
            "linear-gradient(to top, rgba(8,6,14,.6), rgba(8,6,14,0) 34%)",
        }}
      />
      <div style={{ marginBottom: 84 }}>
        <Letters
          text="HEYGEN AVATAR 6 · AVAILABLE ON "
          k0={0}
          inS={atS}
          outS={outS}
          seed="end"
          stagger={0.006}
          style={st}
        />
        <Letters
          text="ADFLEX.AI"
          k0={31}
          inS={atS}
          outS={outS}
          seed="end"
          stagger={0.006}
          accent
          style={{ ...st, ...cond(900, 110) }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- shots ---------------- */

/**
 * whip-pan-cut (transitions/whip-pan-cut.md): the outgoing shot smears left over its last 2 frames, the incoming one
 * arrives from the right over 3 frames of heavy directional blur with its highlights blooming, then lands.
 */
const Whip: React.FC<{
  id: string;
  durS: number;
  whipIn?: boolean;
  whipOut?: boolean;
  children: React.ReactNode;
}> = ({ id, durS, whipIn, whipOut, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const last = Math.round(durS * fps) - 1;
  const po = whipOut ? ip(f, [last - 2, last], [0, 1], (x) => x) : 0;
  const pi = whipIn ? ip(f, [0, 3], [1, 0], OUT) : 0;
  const p = Math.max(po, pi);
  return (
    <MBlur
      id={id}
      x={p * 64}
      style={{
        translate: `${-po * 150 + pi * 150}px 0`,
        scale: String(1 + 0.2 * p),
        filter: pi > 0.01 ? `brightness(${1 + 0.7 * pi})` : undefined,
      }}
    >
      {children}
    </MBlur>
  );
};

/** One shot: a clip with a slow push (scale `from` → `to` about `origin`), optional whips and a colour filter. */
const Shot: React.FC<{
  id: string;
  src: string;
  trim: number;
  durS: number;
  from?: number;
  to?: number;
  origin?: string;
  whipIn?: boolean;
  whipOut?: boolean;
  look?: string;
}> = ({
  id,
  src,
  trim,
  durS,
  from = 1,
  to = 1.04,
  origin = "50% 45%",
  whipIn,
  whipOut,
  look,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <Whip id={id} durS={durS} whipIn={whipIn} whipOut={whipOut}>
        <AbsoluteFill
          style={{
            scale: String(ip(f, [0, durS * fps], [from, to], (x) => x)),
            transformOrigin: origin,
            filter: look,
          }}
        >
          <Footage src={src} trim={trim} />
        </AbsoluteFill>
      </Whip>
    </AbsoluteFill>
  );
};

/** C with the neon softened: a blurred copy shows only over the two neon blobs, which still read like script letters. */
const NeonC: React.FC<{ durS: number }> = ({ durS }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mask =
    "radial-gradient(ellipse 125px 105px at 680px 214px, #000 55%, transparent 100%), radial-gradient(ellipse 150px 110px at 1240px 214px, #000 55%, transparent 100%)";
  return (
    <AbsoluteFill
      style={{ width: W, height: H, overflow: "hidden", background: "#000" }}
    >
      <AbsoluteFill
        style={{ scale: String(ip(f, [0, durS * fps], [1, 1.04], (x) => x)) }}
      >
        <Footage src={clip("c")} trim={0.3} />
        <AbsoluteFill style={{ WebkitMaskImage: mask, maskImage: mask }}>
          <Footage
            src={clip("c")}
            trim={0.3}
            style={{ filter: "blur(18px)", scale: "1.02" }}
          />
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Shot 7 + 8: C full frame (whips in), then the bold move (reverse dive-through): the camera pulls back out of the
 * laptop screen into D. Both live in D's space; the camera scales from S0 (the screen fills the frame) to 1 while the
 * content's corners slide from that full-frame rectangle onto the measured screen quad.
 */
const PullBack: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pullAt = T.pull - T.c;
  const p = ip(f, [pullAt * fps, (pullAt + T.pullDur) * fps], [0, 1], INOUT);
  const [px, py] = centroid(QUAD);
  const S0 = 3.15;
  const S = Math.pow(S0, 1 - p);
  const ox = (W / 2 - px) * (1 - p);
  const oy = (H / 2 - py) * (1 - p);
  const full: Pt[] = [
    [px - W / 2 / S0, py - H / 2 / S0],
    [px + W / 2 / S0, py - H / 2 / S0],
    [px + W / 2 / S0, py + H / 2 / S0],
    [px - W / 2 / S0, py + H / 2 / S0],
  ];
  const q = lerpQuad(full, QUAD, p);
  const blur = 2.5 * Math.sin(Math.PI * p);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <Whip id="w-c" durS={T.e - T.c} whipIn>
        <div
          style={{
            position: "absolute",
            width: W,
            height: H,
            transformOrigin: "0 0",
            transform: `translate(${px * (1 - S) + ox}px, ${py * (1 - S) + oy}px) scale(${S})`,
            filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
          }}
        >
          <Sequence from={Math.round(pullAt * fps)} layout="none" name="D desk">
            <Footage src={clip("d")} trim={0.6} />
          </Sequence>
          <div
            style={{
              position: "absolute",
              width: W,
              height: H,
              transformOrigin: "0 0",
              transform: quadMatrix(W, H, q),
            }}
          >
            <NeonC durS={T.e - T.c} />
          </div>
        </div>
      </Whip>
    </AbsoluteFill>
  );
};

/**
 * Shot 9 + 10: E, Maya's double take (clip 1.6–2.7 s; from 1.0 it lands at 0.6 s) with A on the laptop and a slow push.
 * Then card-to-fullbleed: the room dims and blurs while the laptop screen grows to the full frame, and A plays on.
 * A runs at 0.9× so its 5.2 s cover the 5.7 s from shot 9 to the end of the loop crossfade.
 */
const Reaction: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fullAt = T.full - T.e;
  const camS = ip(f, [0, fullAt * fps], [1, 1.06], INOUT);
  const o: Pt = [1180, 560];
  const onScreen: Pt[] = QUAD.map(([x, y]) => [
    o[0] + camS * (x - o[0]),
    o[1] + camS * (y - o[1]),
  ]);
  const p = ip(f, [fullAt * fps, (fullAt + T.fullDur) * fps], [0, 1], INOUT);
  const q = lerpQuad(onScreen, FULL, p);
  const after = ip(
    f,
    [(fullAt + T.fullDur) * fps, (TOTAL_S - T.e) * fps],
    [1, 1.04],
    (x) => x,
  );
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill
        style={{
          scale: String(camS),
          transformOrigin: `${o[0]}px ${o[1]}px`,
          filter:
            p > 0.01
              ? `blur(${p * 10}px) brightness(${1 - p * 0.45})`
              : undefined,
        }}
      >
        <Footage src={clip("e")} trim={1.0} />
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          width: W,
          height: H,
          transformOrigin: "0 0",
          transform: quadMatrix(W, H, q),
          overflow: "hidden",
        }}
      >
        <AbsoluteFill style={{ scale: String(after) }}>
          <OffthreadVideo
            src={clip("a")}
            muted
            playbackRate={0.9}
            style={{ width: W, height: H, position: "absolute" }}
          />
        </AbsoluteFill>
      </div>
    </AbsoluteFill>
  );
};

/** Shot 11: the hook shot (B from 2.3 s) fades in and reaches its first frame (2.8 s) exactly at the loop. */
const LoopIn: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ opacity: ip(f, [0, 0.5 * fps], [0, 1], INOUT) }}>
      <AbsoluteFill style={{ scale: "1.0" }}>
        <Footage src={clip("b")} trim={2.8 - (TOTAL_S - T.loop)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** One line (or two) of text for one shot, in on the cut and scattered out before the next. Absolute seconds. */
const Line: React.FC<{
  lines: (string | Part[])[];
  startS: number;
  endS: number;
  seed: string;
  size?: number;
}> = ({ lines, startS, endS, seed, size = 96 }) => {
  const { fps } = useVideoConfig();
  const n = lines
    .flat()
    .reduce<number>(
      (m, l) => m + (typeof l === "string" ? l.length : l.t.length),
      0,
    );
  const stagger = 0.006;
  const outS = endS - startS - 0.2 - n * stagger - 0.03;
  return (
    <Sequence
      name={`Text: ${seed}`}
      from={Math.round(startS * fps)}
      durationInFrames={Math.round((endS - startS) * fps)}
    >
      <Caption
        lines={lines}
        inS={0.04}
        outS={outS}
        accentId={() => "a"}
        seed={seed}
        size={size}
        stagger={stagger}
      />
    </Sequence>
  );
};

export const Video: React.FC = () => {
  const { fps } = useVideoConfig();
  const fr = (x: number) => Math.round(x * fps);
  const seq = (name: string, a: number, b: number, el: React.ReactNode) => (
    <Sequence name={name} from={fr(a)} durationInFrames={fr(b - a)}>
      {el}
    </Sequence>
  );
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {seq(
        "1 hook: the avatar (B)",
        T.hook,
        T.her,
        <Shot
          id="s-hook"
          src={clip("b")}
          trim={2.8}
          durS={T.her - T.hook}
          from={1.02}
          to={1.05}
        />,
      )}
      {seq(
        "2 the real Lana (S1)",
        T.her,
        T.due,
        <Shot
          id="s-her"
          src={clip("s1")}
          trim={1.0}
          durS={T.due - T.her}
          from={1}
          to={1.04}
          origin="650px 420px"
        />,
      )}
      {seq(
        "3 she freezes, due at 9 (S1)",
        T.due,
        T.title,
        <Shot
          id="s-due"
          src={clip("s1")}
          trim={2.2}
          durS={T.title - T.due}
          from={1.22}
          to={1.32}
          origin="640px 360px"
          whipOut
        />,
      )}
      {seq(
        "4 title over S1, dark blur",
        T.title,
        T.a,
        <Shot
          id="s-title"
          src={clip("s1")}
          trim={3.2}
          durS={T.a - T.title}
          from={1.1}
          to={1.14}
          whipIn
          whipOut
          look="blur(22px) brightness(.42) saturate(.8)"
        />,
      )}
      {seq(
        "5 A studio",
        T.a,
        T.b,
        <Shot
          id="s-a"
          src={clip("a")}
          trim={0.5}
          durS={T.b - T.a}
          whipIn
          whipOut
        />,
      )}
      {seq(
        "6 B rooftop",
        T.b,
        T.c,
        <Shot
          id="s-b"
          src={clip("b")}
          trim={0.6}
          durS={T.c - T.b}
          whipIn
          whipOut
        />,
      )}
      {seq("7–8 C neon → pull back into D", T.c, T.e, <PullBack />)}
      {seq("9–10 E reaction → A full frame", T.e, TOTAL_S, <Reaction />)}
      {seq("11 loop into shot 1", T.loop, TOTAL_S, <LoopIn />)}

      {/* One line per shot, above the cuts. */}
      <Line
        lines={[[{ t: "THIS ISN'T " }, { t: "HER.", id: "a" }]]}
        startS={T.hook}
        endS={T.her}
        seed="t1"
        size={104}
      />
      <Line
        lines={[[{ t: "THIS IS " }, { t: "HER.", id: "a" }]]}
        startS={T.her}
        endS={T.due}
        seed="t2"
        size={104}
      />
      <Line
        lines={["LAUNCH VIDEO", [{ t: "DUE AT " }, { t: "9.", id: "a" }]]}
        startS={T.due}
        endS={T.title}
        seed="t3"
      />
      {seq(
        "3 clock",
        T.due,
        T.title,
        <Clock
          inS={0.02}
          outS={T.title - T.due - 0.22}
          startMin={8 * 60 + 52}
          perMinS={0.12}
        />,
      )}
      {seq(
        "4 title",
        T.title,
        T.a,
        <Title inS={0.06} outS={T.a - T.title - 0.36} />,
      )}
      <Line
        lines={[[{ t: "ONE " }, { t: "PHOTO.", id: "a" }]]}
        startS={T.a}
        endS={T.b}
        seed="t5"
      />
      <Line
        lines={[[{ t: "ANY " }, { t: "OUTFIT.", id: "a" }]]}
        startS={T.b}
        endS={T.c}
        seed="t6"
      />
      <Line
        lines={[[{ t: "ANY " }, { t: "PLACE.", id: "a" }]]}
        startS={T.c}
        endS={T.pull}
        seed="t7"
      />
      <Line
        lines={[[{ t: "SHE DIDN'T " }, { t: "FILM IT.", id: "a" }]]}
        startS={T.e + 0.1}
        endS={T.full}
        seed="t9"
      />
      {seq(
        "10 end line",
        T.full,
        TOTAL_S,
        <EndLine atS={T.fullDur + 0.05} outS={T.loop - T.full - 0.05} />,
      )}
    </AbsoluteFill>
  );
};
