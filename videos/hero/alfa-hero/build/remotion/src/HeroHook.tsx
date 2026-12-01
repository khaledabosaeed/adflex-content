/*
 * ALFA hero with a hook (social cut). Team (2026-11-24): «بدي من ثانية 13 ل 17 بدي ياه اول اشي وعيد الفيديو بعدو عادي، بس هادي
 * الهوك بدي ياه يكون», then «زبط الفيديو والانتقال الاول… اقصر شي بسيطة».
 * v27:
 *   0–3.5 s   the hook: the film's 12.5–16.0 s (the second jab, the match cut into the hook, the hook lands, «Not a fight!»,
 *             she ducks), with its own picture and sound. 12.5 is a bar line of the bed, so the music starts on a downbeat.
 *   3.5–4.1   the first transition, a rewind: the film runs backwards from 16.0 s to its start, accelerating, with a light
 *             VHS treatment (◀◀, scan lines, a tracking band, a little jitter and RGB split) under a rewind sound
 *             (rewind.wav: the bed's drop reversed at 8.33×, make_music.sh). It says "now see how she got there".
 *   4.1–end   the whole film from frame 0; a boom on the cut under the ALFA title.
 * (v26 was a hard cut after a 4 s hook, 13–17 s of the 27.47 s v25.)
 */
import React from 'react';
import {AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {AlfaHeroV22, V22_SECONDS} from './HeroV22';

export const HOOK_FROM = 12.5, HOOK_TO = 16.0;
const HOOK_S = HOOK_TO - HOOK_FROM;
const RW_S = 0.6; // the rewind
const START = HOOK_S + RW_S; // the film's frame 0
export const HOOK_SECONDS = START + V22_SECONDS;

/** The film run backwards from HOOK_TO to its start, accelerating, on tape. */
const Rewind: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const n = Math.round(RW_S * fps);
  const u = (f + 1) / n; // 1/n … 1: the last frame lands just before the film's frame 0
  const t = Math.max(0, HOOK_TO * (1 - Math.pow(u, 1.5))); // film time
  const r = (k: number) => {
    const x = Math.sin((f + 1) * 12.9898 + k * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  const jx = (r(1) - 0.5) * 18; // horizontal jitter
  const band = ((f * 0.37) % 1) * 1180 - 100; // the tracking band rolls up the frame
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {/* RGB split: the frame three times, red and blue nudged sideways */}
      {[
        {dx: jx, tint: 'none', blend: 'normal' as const, o: 1},
        {dx: jx + 9, tint: 'sepia(1) saturate(6) hue-rotate(-50deg)', blend: 'screen' as const, o: 0.35},
        {dx: jx - 9, tint: 'sepia(1) saturate(6) hue-rotate(170deg)', blend: 'screen' as const, o: 0.35},
      ].map((l, i) => (
        <AbsoluteFill key={i} style={{transform: `translateX(${l.dx}px) scale(1.03)`, filter: `${l.tint === 'none' ? '' : l.tint} contrast(1.12) saturate(1.2) blur(0.6px)`, mixBlendMode: l.blend, opacity: l.o}}>
          <Freeze frame={t * fps}>
            <AlfaHeroV22 noSound />
          </Freeze>
        </AbsoluteFill>
      ))}
      {/* scan lines and the tracking band */}
      <AbsoluteFill style={{background: 'repeating-linear-gradient(180deg, rgba(0,0,0,.16) 0px, rgba(0,0,0,.16) 2px, rgba(0,0,0,0) 2px, rgba(0,0,0,0) 5px)'}} />
      <div style={{position: 'absolute', left: 0, top: band, width: 1920, height: 70, background: 'linear-gradient(180deg, rgba(255,255,255,0), rgba(255,255,255,.28) 50%, rgba(255,255,255,0))', transform: `translateX(${(r(2) - 0.5) * 40}px)`}} />
      {/* ◀◀ */}
      <svg width={96} height={48} viewBox="0 0 96 48" style={{position: 'absolute', left: 84, top: 72, filter: 'drop-shadow(0 2px 10px rgba(0,0,0,.5))'}}>
        <path d="M46 4 L6 24 L46 44 Z M90 4 L50 24 L90 44 Z" fill="#fff" />
      </svg>
    </AbsoluteFill>
  );
};

export const AlfaHeroHook: React.FC = () => {
  const {fps} = useVideoConfig();
  const F = (t: number) => Math.round(t * fps);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* the hook: the film starts HOOK_FROM s before frame 0 and stops at HOOK_TO */}
      <Sequence name="hook: the film's 12.5–16.0 s" from={-F(HOOK_FROM)} durationInFrames={F(HOOK_TO)}>
        <AlfaHeroV22 />
      </Sequence>
      <Sequence name="rewind to the start" from={F(HOOK_S)} durationInFrames={F(START) - F(HOOK_S)}>
        <Rewind />
      </Sequence>
      <Sequence from={F(HOOK_S)} durationInFrames={F(0.8)} layout="none">
        <Audio src={staticFile('audio/rewind.wav')} volume={0.9} />
      </Sequence>
      <Sequence name="the film from the start" from={F(START)}>
        <AlfaHeroV22 />
      </Sequence>
      <Sequence from={F(START)} durationInFrames={F(1.6)} layout="none">
        <Audio src={staticFile('audio/gen-boom.mp3')} volume={0.5} />
      </Sequence>
    </AbsoluteFill>
  );
};
