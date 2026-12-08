/* Transitions from CapCut × ARQ "Spectrum" (2026): the picture carries the cut, nothing is laid on top.
 * A. match cut on light (Spectrum 1:34.9–1:38.9): Send's glow → the laptop's glow at the same spot in the room;
 *    then through the light (1:38.4): a slow push, the screen over-exposes, ~0.15 s of white, and ALFA's world
 *    comes out of the haze (1:22.5–1:23.5).
 * B. match cut on shape (Spectrum 13.6 s): the crescent in the reel → the same crescent in her hands, same spot and
 *    size, then the camera eases back to show her (the daisy → the woman beyond it, 16–18 s).
 * No streaks, no starbursts, no exponential rushes: camera moves are slow and steady. */
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';

import {Cam, INOUT, ip, OUT} from './lib';
import {Ask, ASK_SEND} from './scenes';
import {C} from './ScreenDive';
import {WorldA} from './v6';

const Clip: React.FC<{src: string; from?: number; pos?: string}> = ({src, from = 0, pos = '50% 50%'}) => (
  <OffthreadVideo src={staticFile(src)} muted trimBefore={from} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}} />
);

/** A soft light at (x, y): the source itself over-exposing, not a graphic flash. */
const Bloom: React.FC<{x: number; y: number; k: number; tint?: string}> = ({x, y, k, tint = '200,170,255'}) =>
  k > 0.01 ? (
    <AbsoluteFill
      style={{
        mixBlendMode: 'screen',
        background: `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,${k}) 0%, rgba(${tint},${0.9 * k}) ${6 + 40 * k}%, rgba(${tint},${0.35 * k}) ${20 + 60 * k}%, rgba(${tint},0) ${40 + 70 * k}%)`,
      }}
    />
  ) : null;

const SEND = {x: 1250, y: 584}; // Send on screen at the end of Ask (punched in)
const ASK_TAIL = 22; // the last frames of Ask we show
const ROOM = 58; // the room: she gets up and leaves, the slow push, through the screen
const HAZE = 40; // ALFA's world comes out of the haze

/* ---------- A ---------- */
const AskTail: React.FC = () => {
  const f = useCurrentFrame();
  const local = f + (ASK_SEND + 8 - ASK_TAIL); // Ask's own frame
  const k = ip(local, [ASK_SEND, ASK_SEND + 8], [0, 1], INOUT); // Send's glow grows until it is the light we cut on
  // the UI drifts so Send ends exactly where the laptop's screen sits in the next shot
  const drift = ip(local, [ASK_SEND - 14, ASK_SEND + 8], [0, 1], INOUT);
  return (
    <AbsoluteFill style={{background: '#0B0912'}}>
      <AbsoluteFill style={{translate: `${(C.x - SEND.x) * drift}px ${(C.y - SEND.y) * drift}px`}}>
        <Sequence from={-(ASK_SEND + 8 - ASK_TAIL)}>
          <Ask />
        </Sequence>
      </AbsoluteFill>
      <Bloom x={SEND.x + (C.x - SEND.x) * drift} y={SEND.y + (C.y - SEND.y) * drift} k={0.85 * k} />
    </AbsoluteFill>
  );
};

const RoomPush: React.FC = () => {
  const f = useCurrentFrame();
  // wide and steady while she gets up and leaves; then one slow push into the screen
  const push = 1.04 + 0.7 * ip(f, [24, ROOM], [0, 1], INOUT);
  const over = ip(f, [ROOM - 16, ROOM - 2], [0, 1], INOUT); // the screen over-exposes
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Cam s={push} ox={C.x} oy={C.y}>
        <OffthreadVideo src={staticFile('leave-clip.mp4')} muted trimBefore={33} playbackRate={1.7} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Cam>
      {/* Send's light, now the laptop's glow, settling back to the screen */}
      <Bloom x={C.x} y={C.y} k={0.85 * ip(f, [0, 12], [1, 0], OUT)} />
      <Bloom x={C.x} y={C.y} k={over} tint="190,215,255" />
      <AbsoluteFill style={{background: '#f4f2ff', opacity: ip(f, [ROOM - 5, ROOM], [0, 1])}} />
    </AbsoluteFill>
  );
};

const OutOfHaze: React.FC = () => {
  const f = useCurrentFrame();
  const clear = ip(f, [2, HAZE], [0, 1], OUT);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: `blur(${18 * (1 - clear)}px)`}}>
        <WorldA t={22 + f * 0.7} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #ece6ff 50%, #cfc0ff 100%)', opacity: 1 - clear}} />
    </AbsoluteFill>
  );
};

/* ---------- B ---------- */
const REEL_LEN = 34;
const BENCH_LEN = 48;
const GLINT = {x: 1090, y: 670}; // the crescent in the full-bleed reel (pos 50% 64%)
const PENDANT = {x: 640, y: 740}; // the crescent in bench2-clip at 2.4 s
const MATCH_S = 2.4; // reel crescent ≈ 250 px tall, the bench one ≈ 105 px

const ReelEnd: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Cam s={1.0 + 0.004 * f} ox={GLINT.x} oy={GLINT.y}>
      <Clip src="reel-clip.mp4" from={60} pos="50% 64%" />
    </Cam>
  );
};
const BenchOpen: React.FC = () => {
  const f = useCurrentFrame();
  const back = ip(f, [0, 40], [0, 1], INOUT); // ease back from the crescent to her
  const s = MATCH_S + (1.04 - MATCH_S) * back;
  // at the cut the bench pendant sits on the reel's crescent; it drifts to its own place as we pull back
  return (
    <Cam s={s} x={(GLINT.x - PENDANT.x) * (1 - back)} y={(GLINT.y - PENDANT.y) * (1 - back)} ox={PENDANT.x} oy={PENDANT.y}>
      <Clip src="bench2-clip.mp4" from={72} />
    </Cam>
  );
};

export const MATCH_LEN = ASK_TAIL + ROOM + HAZE + 12 + REEL_LEN + BENCH_LEN;
export const PreviewMatch: React.FC = () => {
  let t = 0;
  const at = (n: number) => {
    const s = t;
    t += n;
    return s;
  };
  const a = at(ASK_TAIL);
  const r = at(ROOM);
  const h = at(HAZE);
  at(12); // the world holds a moment before the next pair
  const re = at(REEL_LEN);
  const b = at(BENCH_LEN);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Sequence from={a} durationInFrames={ASK_TAIL}><AskTail /></Sequence>
      <Sequence from={r} durationInFrames={ROOM}><RoomPush /></Sequence>
      <Sequence from={h} durationInFrames={HAZE + 12}><OutOfHaze /></Sequence>
      <Sequence from={re} durationInFrames={REEL_LEN}><ReelEnd /></Sequence>
      <Sequence from={b} durationInFrames={BENCH_LEN}><BenchOpen /></Sequence>
    </AbsoluteFill>
  );
};
