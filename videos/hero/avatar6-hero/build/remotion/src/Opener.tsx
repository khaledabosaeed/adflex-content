/*
 * Shot 1 text, v24: the team asked for «الشوت الاول والنص تبعه بستايل كبير ومختلف وانو مشكله» (big, different from the
 * other captions, and reading as a problem). Three options, each over shot 1 (0 – T.rush = 2.6 s, local seconds):
 *   countdown  a giant clock races 8:52 → 8:59 (slot-rolling minutes), turning from white to alarm red, with a red
 *              alarm pulse on the frame edges; "LAUNCH VIDEO. ON CAMERA." under it        (slot-list / proof-numbers)
 *   glitch     "LAUNCH VIDEO AT 9:00." / huge "ON CAMERA." with an RGB split glitch-in, letters jumping, a red
 *              glitch blip on her reaction                                                (glitch-split-whip title)
 *   stamp      "LAUNCH VIDEO AT 9:00." rises out of a line mask, then a huge wide "ON CAMERA." in pink stamps in on
 *              her reaction (scale 1.6 → 1 on a spring, blur clearing)                    (accent-word-headline)
 * Her reaction punch-in is at REACT_AT (0.85 s) in Video.tsx.
 */
import React from "react";
import {
  AbsoluteFill,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";
import { cond, IN, ip, OUT } from "./lib";

loadFont({
  family: "Unbounded",
  url: staticFile("Unbounded-900.ttf"),
  weight: "900",
});

export const OPENERS = ["countdown", "glitch", "stamp"] as const;
export type Opener = (typeof OPENERS)[number];

const PINK = "#F83AAE";
const RED = "#FF3B4E";
const REACT = 0.85;
const SHOT_S = 2.6;
const SHADOW = "0 4px 30px rgba(4,2,14,.55)";

/** The shot's text exits together: a quick fade and lift over the last 0.18 s. */
const useExit = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return ip(f, [(SHOT_S - 0.28) * fps, (SHOT_S - 0.1) * fps], [0, 1], IN);
};

const Scrim: React.FC<{ o: number; y?: string }> = ({ o, y = "50%" }) => (
  <AbsoluteFill
    style={{
      opacity: o,
      background: `radial-gradient(ellipse 1150px 520px at 50% ${y}, rgba(8,4,14,.62), rgba(8,4,14,.25) 60%, transparent 100%)`,
    }}
  />
);

/* ---------------- countdown ---------------- */

/** One minute digit that rolls: the old digit slides up and out with blur, the new one comes up from below. */
const RollDigit: React.FC<{
  from: number;
  to: number;
  p: number;
  size: number;
  color: string;
}> = ({ from, to, p, size, color }) => (
  <span
    style={{
      position: "relative",
      display: "inline-block",
      width: size * 0.5,
      height: size * 0.92,
      overflow: "hidden",
      verticalAlign: "top",
    }}
  >
    <span
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        textAlign: "center",
        translate: `0 ${-p * size * 0.9}px`,
        filter:
          p > 0.02 && p < 0.98
            ? `blur(${Math.sin(p * Math.PI) * 6}px)`
            : undefined,
        color,
      }}
    >
      {from}
    </span>
    <span
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        textAlign: "center",
        translate: `0 ${(1 - p) * size * 0.9}px`,
        filter:
          p > 0.02 && p < 0.98
            ? `blur(${Math.sin(p * Math.PI) * 6}px)`
            : undefined,
        color,
      }}
    >
      {to}
    </span>
  </span>
);

const Countdown: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const exit = useExit();
  const inP = spring({
    frame: f - Math.round(0.08 * fps),
    fps,
    config: { mass: 0.6, stiffness: 160, damping: 14 },
  });
  // minute ticks: slow at first, racing after her reaction (8:52 → 8:59)
  const ticks = [0.35, 0.7, 1.0, 1.25, 1.5, 1.72, 1.92];
  const n = ticks.filter((x) => t >= x).length;
  const last = n > 0 ? ticks[n - 1] : -1;
  const roll = n > 0 ? ip(t, [last, last + 0.12], [0, 1], OUT) : 1;
  const heat = ip(t, [0.6, 2.0], [0, 1], (x) => x);
  const color = `rgb(255,${Math.round(255 - 196 * heat)},${Math.round(255 - 177 * heat)})`;
  const pulse =
    n >= 3 ? Math.max(0, Math.cos(((t - 1.0) / 0.25) * Math.PI)) ** 4 : 0; // alarm beat every 0.5 s from 1.0
  const size = 330;
  const sub = ip(t, [0.35, 0.6], [0, 1], OUT);
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <Scrim o={Math.min(1, inP)} y="46%" />
      <AbsoluteFill
        style={{
          boxShadow: `inset 0 0 ${180 + 120 * pulse}px ${40 + 50 * pulse}px rgba(255,40,60,${(0.25 + 0.4 * pulse) * heat})`,
        }}
      />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 40,
        }}
      >
        <div
          style={{
            ...cond(900, 70),
            fontSize: size,
            lineHeight: 0.92,
            letterSpacing: -6,
            display: "flex",
            textShadow: SHADOW,
            scale: String((0.85 + 0.15 * inP) * (1 + 0.03 * pulse)),
            opacity: Math.min(1, inP * 1.4),
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <span style={{ color }}>8</span>
          <span
            style={{
              color,
              opacity: 0.4 + 0.6 * (Math.floor(t * 4) % 2 === 0 ? 1 : 0.35),
            }}
          >
            :
          </span>
          <span style={{ color }}>5</span>
          <RollDigit
            from={2 + Math.max(0, n - 1)}
            to={2 + n}
            p={n === 0 ? 0 : roll}
            size={size}
            color={color}
          />
        </div>
        <div
          style={{
            ...cond(860, 82),
            fontSize: 66,
            color: "#fff",
            letterSpacing: 2,
            marginTop: 14,
            opacity: sub,
            translate: `0 ${(1 - sub) * 16}px`,
            textShadow: SHADOW,
          }}
        >
          LAUNCH VIDEO.{" "}
          <span style={{ color: heat > 0.5 ? RED : PINK }}>ON CAMERA.</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- glitch ---------------- */

const GlitchLine: React.FC<{
  text: string;
  size: number;
  font: React.CSSProperties;
  g: number;
  seed: string;
  color?: string;
}> = ({ text, size, font, g, seed, color = "#fff" }) => {
  const f = useCurrentFrame();
  const off = g * 14;
  const jump = (i: number) =>
    g > 0.05 && random(`${seed}${i}-${f}`) > 0.72
      ? (random(`${seed}j${i}-${f}`) - 0.5) * 40 * g
      : 0;
  const letters = (
    c: string,
    dx = 0,
    mix?: React.CSSProperties["mixBlendMode"],
  ) => (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        justifyContent: "center",
        translate: `${dx}px 0`,
        mixBlendMode: mix,
      }}
    >
      {text.split("").map((ch, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            whiteSpace: "pre",
            color: c,
            translate: `0 ${jump(i)}px`,
          }}
        >
          {ch}
        </span>
      ))}
    </div>
  );
  return (
    <div
      style={{
        position: "relative",
        ...font,
        fontSize: size,
        lineHeight: 1,
        height: size,
        width: "100%",
        textShadow: g > 0.05 ? undefined : SHADOW,
      }}
    >
      {g > 0.05 ? letters("rgba(255,40,70,.9)", -off, "screen") : null}
      {g > 0.05 ? letters("rgba(40,220,255,.85)", off, "screen") : null}
      {letters(color)}
    </div>
  );
};

const Glitch: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const exit = useExit();
  // glitch windows: the line in (0.3), "ON CAMERA." in on her reaction (0.85), and a blip at 1.8
  const win = (a: number, d: number) =>
    t >= a && t < a + d ? 1 - (t - a) / d : 0;
  const g1 = win(0.3, 0.22);
  const g2 = Math.max(win(REACT, 0.3), win(1.8, 0.1));
  const in1 = t >= 0.3 ? 1 : 0;
  const in2 = t >= REACT ? 1 : 0;
  const red = Math.max(g2, 0) * 0.35;
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <Scrim o={Math.min(1, ip(t, [0.25, 0.5], [0, 1]))} />
      <AbsoluteFill
        style={{ background: `rgba(255,30,60,${red})`, mixBlendMode: "screen" }}
      />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          paddingBottom: 30,
        }}
      >
        <div style={{ opacity: in1, width: "100%" }}>
          <GlitchLine
            text="LAUNCH VIDEO AT 9:00."
            size={104}
            font={cond(860, 82)}
            g={g1}
            seed="l1"
          />
        </div>
        <div
          style={{ opacity: in2, width: "100%", scale: String(1 + 0.08 * g2) }}
        >
          <GlitchLine
            text="ON CAMERA."
            size={250}
            font={cond(900, 70)}
            g={g2}
            seed="l2"
            color={t > REACT + 0.3 ? "#fff" : RED}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- stamp ---------------- */

const Stamp: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const exit = useExit();
  const rise = ip(t, [0.3, 0.6], [0, 1], OUT);
  const st = spring({
    frame: f - Math.round(REACT * fps),
    fps,
    config: { mass: 0.7, stiffness: 220, damping: 13 },
  });
  const hit = ip(t, [REACT, REACT + 0.25], [1, 0], OUT) * (t >= REACT ? 1 : 0);
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <Scrim o={Math.min(1, rise)} />
      <AbsoluteFill style={{ background: `rgba(10,4,16,${0.35 * hit})` }} />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          paddingBottom: 30,
        }}
      >
        <div style={{ overflow: "hidden", paddingTop: 6 }}>
          <div
            style={{
              ...cond(860, 82),
              fontSize: 96,
              color: "#fff",
              letterSpacing: 1,
              translate: `0 ${(1 - rise) * 110}px`,
              textShadow: SHADOW,
            }}
          >
            LAUNCH VIDEO AT 9:00.
          </div>
        </div>
        {t >= REACT ? (
          <div
            style={{
              fontFamily: "Unbounded",
              fontWeight: 900,
              fontSize: 168,
              lineHeight: 1,
              letterSpacing: -4,
              color: PINK,
              scale: String(1.6 - 0.6 * st),
              opacity: Math.min(1, st * 2),
              filter: st < 0.9 ? `blur(${(1 - st) * 14}px)` : undefined,
              textShadow: "0 6px 40px rgba(4,2,14,.6)",
            }}
          >
            ON CAMERA.
          </div>
        ) : (
          <div style={{ height: 168 }} />
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const OpenerText: React.FC<{ kind: Opener }> = ({ kind }) =>
  kind === "countdown" ? (
    <Countdown />
  ) : kind === "glitch" ? (
    <Glitch />
  ) : (
    <Stamp />
  );
