/* Cut v22 (preview) = cut v17 + ideas 1 and 2 (team, 2026-12-07: «yes، اعمل الـ preview لـ 1 + 2»):
 *   1. Acceleration. The opening through A3 (site, brand kit, ads) is v17 unchanged. Then the shots get shorter, each
 *      cut on a kick, 2 beats each (team on preview22: «خليها beatين»): reels → month → live → replies, with a one-word
 *      label instead of «Verb your X», smash cuts with a scale punch and a louder hit each time. Then a hard cut into R,
 *      slowed down: her laugh at the live post.
 *   2. The message comes back. The composer card from the opening flies in beside her post («That's all / she
 *      typed.»), the scene whitens to the end card, and the card shrinks into its «Start at adflex.ai» button on the
 *      song's final hit, with the Send click.
 * The music stays anchored on the end card (track frame 780); the cut is 5 beats shorter than v17, so the opening keeps
 * its place on the kicks. */
import React from 'react';
import {AbsoluteFill, Audio, interpolateColors, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';

import {IntroStretch} from './IntroLight';
import {cond, INOUT, ip, OUT} from './lib';
import {card, End10, LightBg, Photo, Replies, sp} from './v11';
import {Composer, SEND} from './v12';
import {A1, A2, A3, A3_ADS, A4, A5, A6, ASK_SHIFT, BLOOM, Lab, LabelsOn, OpenView, R_REPLIES, R_SRC0, R_SRC1, SHATTER, T as T17, Tagline, TM17} from './v17';

const INK = '#1C1824';
const ACCENT = '#8738F5';
const PAGE = '#F5F5FA';
const OUTFIT = 'Outfit, sans-serif';
const C = (n: number) => n * 1.2;

/* ---------- timeline. Kicks fall on 1 + n·BEAT (as in v17): 264, 294, 323, 352 are kicks 18, 20, 22, 24. ---------- */
const t17 = T17.t;
const FAST0 = t17.a3[1] - 5; // reels arrive under A3's whip, where v17's A4 did
const T = {
  intro: t17.intro,
  ask: t17.ask,
  a1: t17.a1,
  a2: t17.a2,
  a3: t17.a3,
  reels: [FAST0, 264] as [number, number],
  month: [264, 294] as [number, number],
  live: [294, 323] as [number, number],
  replies: [323, 352] as [number, number],
  outro: [352, 505] as [number, number], // R, the message, the end card
};
const HIT = 460; // the song's final hit (track 780) = v17's end card minus 5 beats
const HIT_L = HIT - T.outro[0]; // 108
export const DURATION22 = T.outro[1];
const MUSIC_FROM = 780 - HIT;

/* ---------- the fast shots: a window of a v17 shot, its own label off, one word slammed in ---------- */
const Slam: React.FC<{lines: string[]; y?: number; size?: number}> = ({lines, y = 700, size = 200}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 100, top: y}}>
      {lines.map((l, i) => {
        const p = ip(f, [i * 2, i * 2 + 4], [0, 1], OUT);
        return (
          <div key={i} style={{overflow: 'hidden', paddingBottom: size * 0.04}}>
            <div style={{...cond(820, 68), fontSize: size, lineHeight: 0.9, letterSpacing: size * 0.01, textTransform: 'uppercase', whiteSpace: 'pre', color: i === lines.length - 1 ? ACCENT : INK, translate: `0 ${(1 - p) * 105}%`, textShadow: '0 0 40px rgba(245,245,250,.8)'}}>{l}</div>
          </div>
        );
      })}
    </div>
  );
};
/** start: the v17 shot's local frame this window opens on. punch: a smash cut (white flash, scale settles). */
const Fast: React.FC<{start: number; lines: string[]; y?: number; punch?: boolean; children: React.ReactNode}> = ({start, lines, y, punch = true, children}) => {
  const f = useCurrentFrame();
  const k = punch ? ip(f, [0, 10], [1.08, 1], OUT) : 1;
  return (
    <AbsoluteFill style={{background: PAGE}}>
      <AbsoluteFill style={{scale: String(k)}}>
        <LabelsOn.Provider value={false}>
          <Sequence from={-start} layout="none">{children}</Sequence>
        </LabelsOn.Provider>
      </AbsoluteFill>
      {punch ? <AbsoluteFill style={{background: '#fff', opacity: ip(f, [0, 3], [0.8, 0])}} /> : null}
      <Sequence from={punch ? 1 : 6} layout="none"><Slam lines={lines} y={y} /></Sequence>
    </AbsoluteFill>
  );
};

/* ---------- the outro: R slowed down, her message comes back, the card becomes the end card's button ---------- */
const R_LEN = 100; // the clip runs until the scene has whitened
const R_RATE = (C(R_SRC1) - C(R_SRC0)) / R_LEN;
const POST = {x: 1240, y: 100, w: 540};
const LINE = 'Launch my brand: sahar.studio';
const MSG = {w: 772, h: 352}; // v12's composer card
const REST = {x: 1332, y: 560, s: 0.58}; // under the post, once it has shrunk
const MID = {x: 960 - (MSG.w * 0.7) / 2, y: 700 - (MSG.h * 0.7) / 2, s: 0.7}; // centred over where the button will be
const PILL = {x: 803, y: 650, w: 313, h: 73}; // End10's «Start at adflex.ai», measured on its render
const MsgFace: React.FC = () => (
  <div style={{position: 'absolute', left: 0, top: 0, width: MSG.w, height: MSG.h, fontFamily: OUTFIT}}>
    <div style={{position: 'absolute', left: 30, top: 30, display: 'flex', alignItems: 'center', gap: 12, fontSize: 24, fontWeight: 800, letterSpacing: 3, color: ACCENT}}>
      <div style={{width: 18, height: 18, borderRadius: '50%', background: `radial-gradient(circle at 35% 35%, #C9A6FF, ${ACCENT})`}} />
      ALFA
    </div>
    <div style={{position: 'absolute', left: 36, right: 36, top: 84, fontSize: 60, fontWeight: 600, lineHeight: 1.12, color: INK}}>{LINE}</div>
    <div style={{position: 'absolute', left: 36, bottom: 32, display: 'flex', gap: 12}}>
      {['Brand', 'Posts', 'Reels'].map((c) => (
        <div key={c} style={{borderRadius: 999, padding: '8px 20px', fontSize: 24, fontWeight: 700, color: '#6b6478', background: 'rgba(28,24,36,.06)'}}>{c}</div>
      ))}
    </div>
    <div style={{position: 'absolute', left: 666, top: 246, width: 88, height: 88, borderRadius: '50%', background: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <svg width={38} height={38} viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>
  </div>
);
/** Her message card: it flies back in (40), rests under the post, glides to the centre (84–98), then shrinks into the
 * end card's button, landing on the hit. */
const Message: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 38) return null;
  const inP = sp(f - 40);
  const glide = ip(f, [84, 98], [0, 1], INOUT);
  const m = ip(f, [98, HIT_L], [0, 1], INOUT);
  // the box: fly in → rest → centre (scaled box), then morph its rectangle into the pill
  const s = REST.s + (MID.s - REST.s) * glide;
  const bx = -700 + (REST.x + 700) * inP + (MID.x - REST.x) * glide;
  const by = 900 + (REST.y - 900) * inP + (MID.y - REST.y) * glide;
  const box = {x: bx + (PILL.x - bx) * m, y: by + (PILL.y - by) * m, w: MSG.w * s + (PILL.w - MSG.w * s) * m, h: MSG.h * s + (PILL.h - MSG.h * s) * m};
  const rot = -10 * (1 - inP);
  const land = f >= HIT_L ? 1 + 0.08 * Math.exp(-(f - HIT_L) / 3) * Math.cos((f - HIT_L) / 1.6) : 1; // a small bounce on the hit
  return (
    <div style={{...card, left: box.x, top: box.y, width: box.w, height: box.h, borderRadius: 36 * s + (box.h / 2 - 36 * s) * m, rotate: `${rot}deg`, scale: String(land), background: interpolateColors(m, [0.4, 0.9], ['#ffffff', ACCENT]), boxShadow: `0 40px 80px -30px rgba(60,20,120,.45), 0 0 0 1.5px rgba(135,56,245,.3)`}}>
      <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', scale: String(box.w / MSG.w), opacity: ip(m, [0, 0.45], [1, 0])}}>
        <MsgFace />
      </div>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: OUTFIT, fontWeight: 700, fontSize: 30, color: '#fff', whiteSpace: 'nowrap', opacity: ip(m, [0.6, 1], [0, 1])}}>Start at adflex.ai</div>
    </div>
  );
};
const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const white = ip(f, [82, 100], [0, 1], INOUT); // the scene gives way to the page
  const drop = sp(f - 2);
  const likes = Math.round(ip(f, [10, 40], [0, 1282], OUT));
  const heart = ip(f, [38, 42, 50], [0, 1, 0]);
  const row = sp(f - 14);
  const drift = Math.sin(f / 14) * 6;
  const shrink = sp(f - 38); // the post makes room for the message
  return (
    <AbsoluteFill style={{background: PAGE}}>
      <LightBg />
      {white < 1 ? (
        <AbsoluteFill style={{opacity: 1 - white}}>
          <OffthreadVideo src={staticFile('r-clip.mp4')} muted trimBefore={Math.round(C(R_SRC0))} playbackRate={R_RATE} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
          <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${POST.x + POST.w}px ${POST.y}px`, scale: String(1 - 0.28 * shrink), translate: `0 ${-60 * shrink}px`}}>
            <div style={{...card, left: POST.x, top: POST.y + (1 - drop) * -900 + drift, width: POST.w, borderRadius: 26, overflow: 'hidden', background: '#fff', rotate: `${2 - 2 * drop}deg`, fontFamily: OUTFIT, boxShadow: '0 40px 80px -30px rgba(40,20,80,.45)'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '16px 22px'}}>
                <div style={{width: 50, height: 50, borderRadius: '50%', padding: 3, background: `conic-gradient(${ACCENT}, #F83AAE, #FFB86B, ${ACCENT})`}}>
                  <div style={{width: '100%', height: '100%', borderRadius: '50%', background: 'linear-gradient(135deg,#e9cf9a,#a77b3f)', boxShadow: '0 0 0 3px #fff'}} />
                </div>
                <div style={{fontSize: 26, fontWeight: 800, color: '#111'}}>sahar.studio</div>
                <div style={{marginLeft: 'auto', borderRadius: 8, padding: '3px 10px', fontSize: 16, fontWeight: 800, color: '#fff', background: ACCENT}}>● LIVE</div>
              </div>
              <div style={{height: 420, position: 'relative'}}>
                <Photo src="ad3.jpg" />
              </div>
              <div style={{padding: '14px 22px 4px', fontSize: 30, fontWeight: 800, color: '#111'}}>
                <span style={{color: '#e0245e', display: 'inline-block', scale: String(1 + 0.5 * heart)}}>♥</span> {likes.toLocaleString('en-US')} likes
              </div>
              <div style={{padding: '0 22px', fontSize: 21, color: '#333'}}><b>sahar.studio</b> The crescent. Handmade in our studio.</div>
              <div style={{margin: '14px 18px 18px', borderRadius: 16, padding: '12px 16px', background: '#F1E9FE', fontSize: 20, fontWeight: 700, color: ACCENT, opacity: row, translate: `0 ${(1 - row) * 16}px`}}>3 replies drafted by ALFA · tap to send</div>
            </div>
          </div>
          {/* the reply bubbles from the replies shot fly into the «3 replies drafted» row */}
          {R_REPLIES.map((it, i) => {
            const q = ip(f, [1 + i * 2, 14 + i * 2], [0, 1], INOUT);
            if (q >= 1) return null;
            const x0 = 1250, y0 = 90 + i * 320;
            const x1 = POST.x + 40, y1 = POST.y + 640;
            return (
              <div key={i} style={{position: 'absolute', left: x0 + (x1 - x0) * q, top: y0 + (y1 - y0) * q, width: 560, transformOrigin: '0 0', scale: String(1.15 * (1 - 0.8 * q)), opacity: 1 - q, fontFamily: OUTFIT}}>
                <div style={{background: '#fff', borderRadius: 18, padding: '10px 18px', boxShadow: '0 14px 30px -14px rgba(40,20,80,.35)'}}>
                  <div style={{fontSize: 17, fontWeight: 700, color: '#7a7286'}}>{it.h}</div>
                  <div style={{fontSize: 24, fontWeight: 600, color: INK}}>{it.c}</div>
                </div>
              </div>
            );
          })}
          <Lab lines={["That's all", 'she typed.']} ats={[50, 54]} out={80} x={140} y={790} size={84} align="right" />
        </AbsoluteFill>
      ) : null}
      {/* the end card rises around the card as it lands (End10 starts its logo 6 frames before the hit) */}
      <Sequence from={HIT_L - 6} layout="none"><End10 cta={false} bg={false} /></Sequence>
      <Message />
      {/* the white flash of the hard cut in */}
      <AbsoluteFill style={{background: '#fff', opacity: ip(f, [0, 4], [0.85, 0])}} />
    </AbsoluteFill>
  );
};

/* ---------- sound ---------- */
const PK = {click: 0, rise: 12, impact: 4, shatter: 2, flashes: 0, skid: 14, drop: 4};
const FAST = 1.7;
type Hit = {src: string; at: number; pk: number; vol: number; rate?: number; name: string};
const HITS: Hit[] = [
  {name: 'Send tap', src: 'click.wav', at: T.ask[0] + SEND - ASK_SHIFT, pk: PK.click, vol: 0.45},
  {name: 'rise into A1', src: 'sfx-rise.mp3', at: T.a1[0] + 1, pk: PK.rise, vol: 0.45},
  {name: 'A1 body wipe: impact', src: 'sfx-impact.mp3', at: T.a1[1], pk: PK.impact, vol: 1.6},
  {name: 'A2 site shatters', src: 'sfx-shatter.mp3', at: T.a2[0] + SHATTER, pk: PK.shatter, vol: 1.4},
  {name: 'whip A2→A3', src: 'sfx-rise.mp3', at: T.a3[0] + 3, pk: PK.rise / FAST, vol: 0.35, rate: FAST},
  {name: 'A3 skid', src: 'sfx-skid.mp3', at: T.a3[0] + 21, pk: PK.skid, vol: 0.22},
  ...A3_ADS.map((a, i) => ({name: `A3 flash ${i + 1}`, src: 'sfx-flashes.mp3', at: T.a3[0] + a.at, pk: PK.flashes, vol: 0.28})),
  {name: 'whip A3→reels', src: 'sfx-rise.mp3', at: T.a3[1] - 2, pk: PK.rise / FAST, vol: 0.35, rate: FAST},
  // the smash cuts: one hit per kick, getting louder into R
  {name: 'smash: month', src: 'sfx-impact.mp3', at: T.month[0], pk: PK.impact, vol: 0.7},
  {name: 'plunge: month→live', src: 'sfx-drop.mp3', at: T.live[0] - 2, pk: PK.drop, vol: 0.3},
  {name: 'smash: replies', src: 'sfx-impact.mp3', at: T.replies[0], pk: PK.impact, vol: 1.0},
  {name: 'hard cut: R', src: 'sfx-impact.mp3', at: T.outro[0], pk: PK.impact, vol: 1.3},
  {name: 'the message flies back', src: 'sfx-rise.mp3', at: T.outro[0] + 46, pk: PK.rise / FAST, vol: 0.3, rate: FAST},
  {name: 'into the end card', src: 'sfx-rise.mp3', at: HIT - 2, pk: PK.rise, vol: 0.35},
  {name: 'the card lands: Send click', src: 'click.wav', at: HIT, pk: PK.click, vol: 0.55},
];

/* ---------- the cut ---------- */
const S: React.FC<{name: string; t: [number, number]; children: React.ReactNode}> = ({name, t, children}) => (
  <Sequence name={name} from={t[0]} durationInFrames={t[1] - t[0]}>
    {children}
  </Sequence>
);
export const Video22: React.FC = () => (
  <AbsoluteFill style={{background: PAGE}}>
    {/* v17 unchanged up to A3 */}
    <S name="1 Opening: ALFA, the peaks in its letters, push" t={T.intro}><IntroStretch tm={TM17} view={OpenView} /></S>
    <S name="2 Composer: she taps Send" t={T.ask}>
      <Sequence from={-ASK_SHIFT} layout="none"><Composer bloomMax={0.7} bloomAt={BLOOM} /></Sequence>
    </S>
    <Sequence name="script: tagline" from={0} durationInFrames={T.intro[1]}><Tagline /></Sequence>
    <Sequence name="script: One message." from={T.intro[1] - 4} durationInFrames={T.ask[1] - T.intro[1] + 4}>
      <Lab lines={['One', 'message.']} ats={[0, 3]} out={T.ask[1] - T.intro[1] - 2} x={110} y={640} size={132} />
    </Sequence>
    <S name="A1 sprint: reads your site" t={T.a1}><A1 /></S>
    <S name="fast 1: reels (A4, 2 beats)" t={T.reels}><Fast start={0} lines={['Reels.']} punch={false}><A4 /></Fast></S>
    <S name="A3 knee slide: ads" t={T.a3}><A3 /></S>
    <S name="A2 leap: brand kit" t={T.a2}><A2 /></S>
    {/* two beats each, cut on the kicks. Month ends on A5's plunge, and live comes up out of it (no punch) */}
    <S name="fast 2: month (A5 crane to top-down)" t={T.month}><Fast start={42} lines={['All', 'month.']} y={520}><A5 /></Fast></S>
    <S name="fast 3: live (A6 from the plunge to the top of the jump)" t={T.live}><Fast start={4} lines={['Live.']} punch={false}><A6 /></Fast></S>
    <S name="fast 4: replies" t={T.replies}><Fast start={6} lines={['Replies.']}><Replies label={[]} /></Fast></S>
    <S name="R slowed, the message comes back, end card" t={T.outro}><Outro /></S>
    <Audio src={staticFile('audio/music.mp3')} trimBefore={MUSIC_FROM} volume={0.55} />
    <Sequence name="sfx: ALFA slam" from={0} layout="none"><Audio src={staticFile('audio/sfx-impact.mp3')} trimBefore={3} volume={0.9} /></Sequence>
    <Sequence name="sfx: push through the L" from={44 - 7} layout="none"><Audio src={staticFile('audio/sfx-rise.mp3')} playbackRate={1.7} volume={0.35} /></Sequence>
    {HITS.map((h, i) => (
      <Sequence key={i} name={`sfx: ${h.name}`} from={Math.round(h.at - h.pk)} layout="none">
        <Audio src={staticFile(`audio/${h.src}`)} volume={h.vol} playbackRate={h.rate ?? 1} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
