/*
 * avatar6-hero v23 (2026-12-03): the cold-open hook (Hook.tsx, real Avatar 6 clips in EN / ES / EN / AR) + the v22 body
 * without what the hook already shows. Team: «آه ادمجه بالفيديو كـ v23».
 *   0 – HOOK_S            the hook (ends on the AVATAR 6 lockup)
 *   body 0 – 9.0          phone → run → upload photo + voice → the avatar fills the frame ("Same face. Same voice.");
 *                         a push-through on her face over the last PUSH_S
 *   body 14.0 – 19.7      eye macro → dive into her pupil → out of the laptop → her smile → end card
 * Cut out of the body: B "Any outfit" (rooftop) and C2 "Any place" (sea), both now in the hook, plus (afterHook) the
 * intro lockup, the "Any language" caption and the loop into the phone shot.
 * The jump is exactly 5.0 s (10 beats at 120 BPM: kicks at x.2 / x.7 s) so the v22 music, which plays inside each body
 * segment, cuts on the beat and stays in sync with the picture after it.
 * The v22 whoosh into the eye (13.92 s) lands on the cut by itself (its loudest point is 0.08 s in).
 * Music under the hook: the raw v11 bed (music2.mp3) low under her voice, faded out into the lockup.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Hook, HOOK_S } from "./Hook";
import { IN, ip } from "./lib";
import { T, TOTAL_S as BODY_S, Video } from "./Video";

const CUT_A = 9.0; // body time where the first segment ends (A full frame)
const CUT_B = T.eye; // body time where the second segment starts (14.0)
const PUSH_S = 0.35;
const FACE = "945px 360px"; // her face in A at full frame
export const CUT_TOTAL_S = HOOK_S + CUT_A + (BODY_S - CUT_B);

/** The first body segment's last PUSH_S: the camera accelerates into her face with a rising blur, into the eye macro. */
const PushThrough: React.FC<{ durS: number; children: React.ReactNode }> = ({ durS, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tail = ip(f, [(durS - PUSH_S) * fps, durS * fps], [0, 1], IN);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: String(1 + 0.9 * tail * tail), transformOrigin: FACE, filter: tail > 0.01 ? `blur(${tail * 10}px)` : undefined }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Cut: React.FC = () => {
  const { fps } = useVideoConfig();
  const F = (s: number) => Math.round(s * fps);
  const hookF = F(HOOK_S);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Sequence name="hook" durationInFrames={hookF}>
        <Hook />
      </Sequence>
      <Sequence name="music under the hook (raw v11 bed, low)" durationInFrames={hookF}>
        <Audio
          src={staticFile("audio/music2.mp3")}
          trimBefore={F(0.358)}
          volume={(f) => 0.3 * ip(f, [0, F(0.4)], [0, 1]) * ip(f, [hookF - F(0.6), hookF], [1, 0], (x) => x)}
        />
      </Sequence>

      <Sequence name="body 0–9.0: phone → run → upload → the avatar" from={hookF} durationInFrames={F(CUT_A)}>
        <PushThrough durS={CUT_A}>
          <Video afterHook />
        </PushThrough>
      </Sequence>
      <Sequence name="body 14.0–19.7: eye dive → laptop → smile → end card" from={hookF + F(CUT_A)} durationInFrames={F(BODY_S - CUT_B)}>
        <Sequence from={-F(CUT_B)} layout="none">
          <Video afterHook />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
