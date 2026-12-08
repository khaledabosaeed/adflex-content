/* Cut v12 = production.md "Script v9": one world from the first frame. The team didn't like v11's cold open and found
 * the start broken (night room → light world), so: the ALFA Stretch intro is back, a little slower, and its letters
 * open onto her, in the lavender world. We push through the L, and she is beside a floating ALFA composer: her line
 * types in and she taps Send with her finger → she runs (brand pulled, shots) → stories and reels rise as she
 * bounces → the calendar floor (spin) → she jumps, the posts go live → replies drafted → her phone, by morning → end
 * card on the music's final hit. 0 credits: every clip is from v10/v11. Beats reused from v11 are imported from it. */
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';

import {IntroStretch, Tm} from './IntroLight';
import {IN, INOUT, ip, OUT} from './lib';
import {card, Crane, End10, Label10, LightBg, LIVE_POSTS, Phone10, Photo, Plate, Replies, sp, STORIES, StoryFrame, Walk} from './v11';

const INK = '#1C1824';
const ACCENT = '#8738F5';
const PAGE = '#F5F5FA';
const OUTFIT = 'Outfit, sans-serif';

/* ---------- timeline: on the music's beat grid (123 BPM, one beat = 14.63 frames) ---------- */
export const TM12: Tm = {len: 44, breathe: [6, 18], win: [18, 25], push: [23, 43], stagger: 1.2, by: [8, 16], r1: 1};
const X = {phone: 4};
const LEN = {intro: TM12.len, ask: 58, walk: 88, stories: 29, crane: 59, live: 37, replies: 37, phone: 57 + X.phone, end: 45};
type Key = keyof typeof LEN;
const T = (() => {
  const t = {} as Record<Key, [number, number]>;
  let c = 0;
  (Object.keys(LEN) as Key[]).forEach((k) => {
    if (k === 'phone') c -= X.phone;
    t[k] = [c, c + LEN[k]];
    c += LEN[k];
  });
  return {t, total: c};
})();
export const DURATION12 = T.total;
/* music.mp3's final hit is at its frame 780 (measured on the v11 mix): put it on the end card's cut */
const MUSIC_FROM = 780 - T.t.end[0];

/* ---------- her, in the lavender world: the tap clip's matte over the light page ---------- */
const TAP_RATE = 0.85;
const DX = 400; // she sits right of centre and a little lower, so the composer fits on her left
const DY = 110;
const TAP_SRC = 2.4; // the tap: her fingertip reaches Send (measured on the v12 draft)
const TIP = {x: 370 + DX, y: 300 + DY}; // her fingertip at the tap
const Her: React.FC<{from: number; purple?: number}> = ({from, purple = 0}) => (
  <AbsoluteFill>
    <LightBg />
    {purple > 0 ? <AbsoluteFill style={{opacity: purple, background: 'radial-gradient(ellipse 75% 70% at 42% 38%, #A673FA, #7A2CE8 55%, #4E17A8)'}} /> : null}
    <AbsoluteFill style={{translate: `${DX}px ${DY}px`}}>
      <Plate src="tap-clip.mp4" from={from} rate={TAP_RATE} fg />
    </AbsoluteFill>
  </AbsoluteFill>
);
/* in the intro the letters open onto her over the accent, so the word reads; the accent gives way to the page as we
 * push through the L */
export const IntroView: React.FC<{f: number}> = ({f}) => <Her from={0} purple={ip(f, [TM12.push[0] + 6, TM12.push[1] - 2], [1, 0], INOUT)} />;

/* ---------- the composer: her line types in, she taps Send ---------- */
const ASK_FROM = Math.round(LEN.intro * TAP_RATE); // the tap clip carries on from the intro
export const SEND = Math.round((TAP_SRC * 30 - ASK_FROM) / TAP_RATE); // local frame of her tap
const LINE = 'Launch my brand: sahar.studio';
const TYPE = [6, SEND - 7];
const BOX = {x: 60, y: 120, w: TIP.x + 62 - 60, h: TIP.y + 62 - 120};
/** bloomMax: how white the page gets before the next beat (v14 keeps a little of the scene: 0.7).
 * bloomAt: the local frames the bloom runs over (v17 cuts to A1 7 frames after Send). */
export const Composer: React.FC<{bloomMax?: number; bloomAt?: [number, number]}> = ({bloomMax = 1, bloomAt = [SEND + 5, LEN.ask - 1]}) => {
  const f = useCurrentFrame();
  const inP = sp(f - 1);
  const n = Math.floor(ip(f, TYPE, [0, LINE.length]));
  const press = f < SEND ? 1 : f < SEND + 2 ? 0.86 : 1 + 0.06 * Math.exp(-(f - SEND - 2) / 4);
  const lit = ip(f, [SEND, SEND + 2, SEND + 14], [0, 1, 0.5]);
  const ring = ip(f, [SEND, LEN.ask], [0, 1], OUT);
  const bloom = bloomMax * ip(f, bloomAt, [0, 1], INOUT);
  return (
    <AbsoluteFill style={{background: PAGE}}>
      <LightBg />
      {/* the composer floats beside her, behind her hand */}
      <div style={{...card, left: BOX.x, top: BOX.y, width: BOX.w, height: BOX.h, borderRadius: 36, fontFamily: OUTFIT, opacity: Math.min(1, inP * 1.5), transformOrigin: `${BOX.w}px ${BOX.h}px`, scale: String(0.9 + 0.1 * inP), translate: `0 ${(1 - inP) * 30}px`, boxShadow: `0 40px 80px -30px rgba(60,20,120,.45), 0 0 0 1.5px rgba(135,56,245,${0.15 + 0.5 * lit})`}}>
        <div style={{position: 'absolute', left: 30, top: 30, display: 'flex', alignItems: 'center', gap: 12, fontSize: 24, fontWeight: 800, letterSpacing: 3, color: ACCENT}}>
          <div style={{width: 18, height: 18, borderRadius: '50%', background: `radial-gradient(circle at 35% 35%, #C9A6FF, ${ACCENT})`}} />
          ALFA
        </div>
        <div style={{position: 'absolute', left: 36, right: 36, top: 84, fontSize: 60, fontWeight: 600, lineHeight: 1.12, color: INK}}>
          {[...LINE.slice(0, n)].map((ch, i) => {
            const age = f - (TYPE[0] + ((i + 1) * (TYPE[1] - TYPE[0])) / LINE.length);
            return <span key={i} style={{color: age < 4 ? '#B98CFF' : INK}}>{ch}</span>;
          })}
          {f < SEND ? <span style={{display: 'inline-block', width: 4, height: 62, marginLeft: 4, verticalAlign: '-8px', background: ACCENT, opacity: n < LINE.length || Math.floor(f / 8) % 2 ? 1 : 0.25}} /> : null}
        </div>
        <div style={{position: 'absolute', left: 36, bottom: 32, display: 'flex', gap: 12}}>
          {['Brand', 'Posts', 'Reels'].map((c) => (
            <div key={c} style={{borderRadius: 999, padding: '8px 20px', fontSize: 24, fontWeight: 700, color: '#6b6478', background: 'rgba(28,24,36,.06)'}}>{c}</div>
          ))}
        </div>
        <div style={{position: 'absolute', left: TIP.x - BOX.x - 44, top: TIP.y - BOX.y - 44, width: 88, height: 88, borderRadius: '50%', background: ACCENT, scale: String(press), display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${40 * lit}px ${12 * lit}px rgba(135,56,245,${0.7 * lit})`}}>
          <svg width={38} height={38} viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </div>
      <AbsoluteFill style={{translate: `${DX}px ${DY}px`}}>
        <Plate src="tap-clip.mp4" from={ASK_FROM} rate={TAP_RATE} fg />
      </AbsoluteFill>
      {/* Send: a thin lavender ring runs out from her fingertip and the page blooms into the next beat */}
      {f >= SEND ? (
        <>
          <div style={{position: 'absolute', left: TIP.x - 40 - 1500 * ring, top: TIP.y - 40 - 1500 * ring, width: 80 + 3000 * ring, height: 80 + 3000 * ring, borderRadius: '50%', boxShadow: `0 0 0 ${4 + 10 * ring}px rgba(135,56,245,${0.55 * (1 - ring)}), inset 0 0 120px rgba(217,193,251,${0.8 * (1 - ring)})`}} />
          <div style={{position: 'absolute', left: TIP.x - 300, top: TIP.y - 300, width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,.6) 35%, rgba(255,255,255,0) 70%)', opacity: lit}} />
          <AbsoluteFill style={{background: PAGE, opacity: bloom}} />
        </>
      ) : null}
    </AbsoluteFill>
  );
};

/* ---------- stories and reels rise as she bounces (C5 jump clip, before the jump) ---------- */
const Stories12: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: PAGE}}>
      <Plate src="jump-clip.mp4" />
      <AbsoluteFill style={{perspective: 1200}}>
        {STORIES.map((s, i) => {
          const p = sp(f - 2 - s.d);
          return (
            <div key={i} style={{position: 'absolute', left: s.x, top: s.y + (1 - p) * 900, transform: `rotateY(${s.ry}deg) translateY(${-10 * (f / 30)}px)`}}>
              <StoryFrame src={s.src} f={f - s.d} />
            </div>
          );
        })}
      </AbsoluteFill>
      <Plate src="jump-clip.mp4" fg />
      <Label10 lines={['Stories.', 'Reels.']} at={1} out={LEN.stories - 3} x={80} y={700} size={118} />
    </AbsoluteFill>
  );
};

/* ---------- she jumps (the clip's first jump), the posts go live ---------- */
const JUMP_FROM = 26;
const Live12: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: PAGE}}>
      <Plate src="jump-clip.mp4" from={JUMP_FROM} />
      {LIVE_POSTS.map((src, i) => {
        const t0 = 2 + i * 2;
        if (f < t0) return null;
        const q = ip(f, [t0, t0 + 16], [0, 1], IN);
        const x = [560, 1240, 360, 1460, 1080, 700][i];
        const y0 = [900, 860, 1000, 960, 1080, 1120][i];
        return (
          <div key={i} style={{...card, borderRadius: 10, border: '5px solid #fff', left: x, top: y0 - 1600 * q, width: 190, height: 250, rotate: `${(i % 2 ? 1 : -1) * 5}deg`, filter: q > 0.25 ? `blur(${(q - 0.25) * 10}px)` : undefined}}>
            <Photo src={src} />
            <div style={{position: 'absolute', left: 8, top: 8, borderRadius: 8, padding: '3px 9px', fontFamily: OUTFIT, fontSize: 15, fontWeight: 800, color: '#fff', background: ACCENT}}>● LIVE</div>
          </div>
        );
      })}
      <Plate src="jump-clip.mp4" from={JUMP_FROM} fg />
      <Label10 lines={['Live.']} at={3} out={LEN.live - 3} y={760} size={170} />
    </AbsoluteFill>
  );
};

/* ---------- the cut ---------- */
const S: React.FC<{name: string; t: [number, number]; children: React.ReactNode}> = ({name, t, children}) => (
  <Sequence name={name} from={t[0]} durationInFrames={t[1] - t[0]}>
    {children}
  </Sequence>
);
export const Video12: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <S name="1 Intro: ALFA, the letters open onto her" t={T.t.intro}><IntroStretch tm={TM12} view={IntroView} /></S>
    <S name="2 Composer: she taps Send" t={T.t.ask}><Composer /></S>
    <S name="3 Run: brand, shots" t={T.t.walk}><Walk /></S>
    <S name="4 Stories, reels (jump clip)" t={T.t.stories}><Stories12 /></S>
    <S name="5 Spin: calendar" t={T.t.crane}><Crane /></S>
    <S name="6 Jump: live" t={T.t.live}><Live12 /></S>
    <S name="7 Replies" t={T.t.replies}><Replies /></S>
    <S name="8 Morning phone" t={T.t.phone}><Phone10 /></S>
    <S name="9 End card (on the final hit)" t={T.t.end}><End10 /></S>
    <Audio src={staticFile('audio/music.mp3')} trimBefore={MUSIC_FROM} volume={(f) => 0.6 * interpolate(f, [0, 3], [0.4, 1], {extrapolateRight: 'clamp'})} />
  </AbsoluteFill>
);
