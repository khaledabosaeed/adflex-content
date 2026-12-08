import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";

// Site cover (posterImage) in the house style of public/videos/landing/*.webp on the FE (ai-influencer.webp,
// magi2-hero-v10.webp, genjutsu.webp): one frame of the film, darkened, AdFlex logo, a huge title with a gradient
// accent, a small spaced line and a pill. Frames come straight from the clips (no saved PNGs).
loadFont({ family: "Unbounded", url: staticFile("Unbounded-900.ttf"), weight: "900" });
loadFont({ family: "Outfit", url: staticFile("Outfit-700.ttf"), weight: "700" });

const GRAD = "linear-gradient(90deg, #F83AAE 0%, #C95AC5 45%, #8337F1 100%)";

type Look = { clip: string; at: number; title: "centre" | "bottom"; shade: string; pos?: string };
export const COVER_LOOKS = {
  // the AI Influencer cover: dark neon street, everything centred over a darkened frame
  night: {
    clip: "h4",
    at: 1.5,
    title: "centre",
    shade: "radial-gradient(ellipse at 50% 50%, rgba(8,6,16,.38) 0%, rgba(8,6,16,.62) 75%)",
  },
  // the MAGI-2 cover: her face big, the title low over a dark fade
  sunset: {
    clip: "m2",
    at: 1.0,
    title: "bottom",
    shade: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(6,4,12,.55) 68%, rgba(6,4,12,.88) 100%)",
  },
  // the sea shot she comes alive in
  sea: {
    clip: "m1",
    at: 1.5,
    title: "bottom",
    shade: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(6,4,12,.55) 68%, rgba(6,4,12,.88) 100%)",
  },
} satisfies Record<string, Look>;
export type CoverLook = keyof typeof COVER_LOOKS;

const Pill: React.FC = () => (
  <div
    style={{
      background: GRAD,
      color: "white",
      fontFamily: "Outfit",
      fontWeight: 700,
      fontSize: 26,
      letterSpacing: 1.5,
      padding: "14px 38px",
      borderRadius: 999,
      boxShadow: "0 8px 30px rgba(200,70,200,.45)",
    }}
  >
    TRY IT NOW
  </div>
);

export const Cover: React.FC<{ look?: CoverLook }> = ({ look = "night" }) => {
  const L: Look = COVER_LOOKS[look];
  const bottom = L.title === "bottom";
  return (
    <AbsoluteFill style={{ background: "#08060f" }}>
      <OffthreadVideo
        src={staticFile(`clips/${L.clip}.mp4`)}
        trimBefore={Math.round(L.at * 24)}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <AbsoluteFill style={{ background: L.shade }} />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: bottom ? "flex-end" : "center",
          paddingBottom: bottom ? 64 : 0,
          gap: bottom ? 12 : 18,
        }}
      >
        <Img
          src={staticFile("adflex-logo.png")}
          style={{ height: bottom ? 50 : 66, filter: "drop-shadow(0 2px 14px rgba(0,0,0,.5))" }}
        />
        <div
          style={{
            fontFamily: "Unbounded",
            fontWeight: 900,
            fontSize: bottom ? 160 : 210,
            lineHeight: 0.95,
            color: "white",
            letterSpacing: -4,
            textShadow: "0 6px 40px rgba(0,0,0,.45)",
            whiteSpace: "nowrap",
          }}
        >
          AVATAR{" "}
          <span style={{ background: GRAD, WebkitBackgroundClip: "text", color: "transparent", textShadow: "none" }}>
            6
          </span>
        </div>
        <div
          style={{
            fontFamily: "Outfit",
            fontWeight: 700,
            fontSize: 26,
            letterSpacing: 9,
            color: "rgba(255,255,255,.88)",
            marginTop: 4,
          }}
        >
          HEYGEN · ONE PHOTO · ANY LANGUAGE
        </div>
        <div style={{ marginTop: 14 }}>
          <Pill />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Reel cover, 1080×1920 (team: «الصورة غلاف مفروض تكون للريلز»). A new 9:16 still (seedream-5-5, from the S1 mask
 * still + the A studio still): Lana in rollers and mask holds up her phone with her glam avatar talking on it.
 * The title block sits low over the robe, inside the 3:4 grid crop (y 240–1680) and clear of the face and phone.
 */
export const CoverReel: React.FC<{ guides?: boolean }> = ({ guides = false }) => (
  <AbsoluteFill style={{ background: "#08060f" }}>
    <Img
      src={staticFile("stills/cover-reel.jpg")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(8,6,16,.6) 70%, rgba(8,6,16,.9) 100%)",
      }}
    />
    <AbsoluteFill
      style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 290, gap: 12 }}
    >
      <Img
        src={staticFile("adflex-logo.png")}
        style={{ height: 52, filter: "drop-shadow(0 2px 14px rgba(0,0,0,.5))" }}
      />
      <div
        style={{
          fontFamily: "Unbounded",
          fontWeight: 900,
          fontSize: 142,
          lineHeight: 0.95,
          color: "white",
          letterSpacing: -3,
          textShadow: "0 6px 40px rgba(0,0,0,.45)",
          whiteSpace: "nowrap",
        }}
      >
        AVATAR{" "}
        <span style={{ background: GRAD, WebkitBackgroundClip: "text", color: "transparent", textShadow: "none" }}>
          6
        </span>
      </div>
      <div
        style={{
          fontFamily: "Outfit",
          fontWeight: 700,
          fontSize: 24,
          letterSpacing: 6,
          color: "rgba(255,255,255,.9)",
          marginTop: 4,
        }}
      >
        HEYGEN · ONE PHOTO · ANY LANGUAGE
      </div>
      <div style={{ marginTop: 12 }}>
        <Pill />
      </div>
    </AbsoluteFill>
    {guides ? (
      <>
        <div style={{ position: "absolute", left: 0, right: 0, top: 240, borderTop: "3px dashed yellow" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1680, borderTop: "3px dashed yellow" }} />
      </>
    ) : null}
  </AbsoluteFill>
);
