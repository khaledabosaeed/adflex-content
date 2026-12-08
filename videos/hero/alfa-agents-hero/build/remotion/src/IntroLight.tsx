/* Intro options, round 2 (team: «شوف خط تاني وطريقة عرض والوان اخف اشعاع تانية»): a different typeface, a different
 * presentation and the light ALFA palette from brand.md (lavender #D9C1FB → #F5F5FA, accent #8738F5, ink #1C1824),
 * with soft shadows instead of neon glow. Each one runs straight into T1 (her night room), so light → night is the cut.
 *   1 Stretch: ALFA in Archivo (wght 900) rises, then breathes open from condensed to wide (width axis); the letters
 *     become windows onto her room and the camera pushes into the L.
 *   2 Roll: ALFA in Outfit rolls into place letter by letter like a counter; a purple bar draws under it and opens
 *     into the frame, with her room inside it.
 *   3 Doors: ALFA frame-high in condensed Archivo; the page splits between AL and FA and the halves slide apart
 *     onto her room. */
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, Img, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

import {Still} from './kit';
import {COND, IN, INOUT, ip, OUT} from './lib';

const INK = '#1C1824';
const ACCENT = '#8738F5';
const SPRING = {mass: 0.6, stiffness: 140, damping: 12};
const TAIL = 45;
const useSp = () => {
  const {fps} = useVideoConfig();
  return (frame: number) => spring({frame, fps, config: SPRING});
};
export const t1Frame = (f: number, slow: number, r1 = 1.5) => {
  let x = 0;
  for (let i = 0; i < f; i++) x += ip(i + 0.5, [slow, slow + 20], [1, r1], INOUT);
  return Math.min(155, x);
};
const T1: React.FC<{f: number; slow: number; r1?: number; from?: number}> = ({f, slow, r1, from = 0}) => <Still src="t1-clip.mp4" frame={Math.min(155, Math.round(from + t1Frame(f, slow, r1)))} style={{width: 1920, height: 1080, objectFit: 'cover'}} />;

/** The light ALFA page: #F5F5FA with slow lavender and a little blue light, no grain, no neon. */
const LightBg: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{background: '#F5F5FA'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 55% at ${30 + 6 * Math.sin(0.9 * t)}% ${35 + 5 * Math.cos(0.7 * t)}%, rgba(217,193,251,.85), rgba(217,193,251,0) 70%)`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 50% at ${76 + 5 * Math.cos(0.8 * t)}% ${70 + 4 * Math.sin(0.6 * t)}%, rgba(191,217,255,.6), rgba(191,217,255,0) 70%)`}} />
    </AbsoluteFill>
  );
};

/** "by [AdFlex]" in ink on the light page; q wipes the logo in. */
const By: React.FC<{cx: number; cy: number; q: number; o?: number; w?: number}> = ({cx, cy, q, o = 1, w = 300}) => {
  const h = (w * 524) / 1820;
  const by = 0.2 * w;
  const left = cx - (by * 1.15 + w) / 2;
  return (
    <div style={{position: 'absolute', left, top: cy - h / 2, height: h, display: 'flex', alignItems: 'center', gap: by * 0.15, opacity: o}}>
      <div style={{fontFamily: 'Outfit, sans-serif', fontWeight: 500, fontSize: by, color: INK, opacity: 0.6 * Math.min(1, q * 2)}}>by</div>
      <Img src={staticFile('adflex-logo.png')} style={{width: w, height: h, clipPath: `inset(0 ${(1 - q) * 100}% 0 0)`}} />
    </div>
  );
};

/* ================= 1 Stretch → windows ================= */
export const S_LEN = 64;
const S_SIZE = 300;
const S_CY = 470;
/** zoom: the word's base scale about its centre (v17: 1.4, so the windows are big enough to read the footage). */
export type Tm = {len: number; breathe: [number, number]; win: [number, number]; push: [number, number]; stagger: number; by: [number, number]; r1: number; t1From?: number; zoom?: number};
const TM: Tm = {len: S_LEN, breathe: [12, 30], win: [30, 38], push: [36, 62], stagger: 1.5, by: [18, 28], r1: 1.5};
/** v9 (team: «الانترو بطئ وبدو سرعة»): the same moves in 1.2 s, and T1 then runs at 2×. */
export const TM_FAST: Tm = {len: 36, breathe: [5, 14], win: [14, 20], push: [18, 35], stagger: 1, by: [7, 14], r1: 2};
const StretchWord: React.FC<{f: number; color: string; lRef?: React.Ref<HTMLSpanElement>; final?: boolean; tm?: Tm}> = ({f, color, lRef, final, tm = TM}) => {
  const sp = useSp();
  const BREATHE = tm.breathe;
  const wd = final ? 125 : ip(f, BREATHE, [62, 125], INOUT);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: S_CY - S_SIZE * 0.62, height: S_SIZE * 1.24, overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: COND, fontWeight: 900, fontVariationSettings: `'wght' 900, 'wdth' ${wd}`, fontSize: S_SIZE, lineHeight: 1, letterSpacing: `${final ? 0 : ip(f, BREATHE, [0.04, 0], INOUT)}em`, color}}>
      {'ALFA'.split('').map((c, i) => {
        const q = final ? 1 : sp(f - i * tm.stagger);
        return (
          <span key={i} ref={i === 1 ? lRef : undefined} style={{display: 'inline-block', transform: `translateY(${(1 - q) * S_SIZE * 1.1}px)`}}>
            {c}
          </span>
        );
      })}
    </div>
  );
};
/** Where the L's upright sits once the word is wide (measured in the browser, after the font has loaded). */
const useLUpright = () => {
  const [x, setX] = useState<number | null>(null);
  const [handle] = useState(() => delayRender('measure L'));
  const ref = React.useRef<HTMLSpanElement>(null);
  useEffect(() => {
    document.fonts.ready.then(() => {
      const el = ref.current;
      if (el) setX(el.offsetLeft + 0.17 * S_SIZE);
      continueRender(handle);
    });
  }, [handle]);
  return {x: x ?? 960, ref};
};
/** view: what the letter windows open onto (default: T1, her night room). */
export const IntroStretch: React.FC<{tm?: Tm; view?: React.FC<{f: number}>}> = ({tm = TM, view: View}) => {
  const f = useCurrentFrame();
  const L = useLUpright();
  const {win: S_WIN, push: S_PUSH, len: LEN_, r1} = tm;
  const win = ip(f, S_WIN, [0, 1], INOUT);
  const s = Math.exp(Math.log(42) * ip(f, S_PUSH, [0, 1], INOUT));
  const sure = ip(f, [S_PUSH[1] - 6, S_PUSH[1]], [0, 1]); // safety: the room takes the frame for the last frames
  const z = tm.zoom ?? 1;
  const lx = 960 + (L.x - 960) * z; // the L after the zoom
  const cam = (c: React.ReactNode) => (
    <AbsoluteFill style={{transformOrigin: `${lx}px ${S_CY}px`, transform: `scale(${s})`}}>
      {z === 1 ? c : <AbsoluteFill style={{transformOrigin: `960px ${S_CY}px`, transform: `scale(${z})`}}>{c}</AbsoluteFill>}
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* hidden: the wide word, to find the L */}
      <AbsoluteFill style={{visibility: 'hidden'}}>
        <StretchWord f={f} color={INK} lRef={L.ref} final />
      </AbsoluteFill>
      <AbsoluteFill style={{isolation: 'isolate'}}>
        {View ? <View f={f} /> : <T1 f={f} slow={LEN_} r1={r1} from={tm.t1From} />}
        <AbsoluteFill style={{background: '#000', mixBlendMode: 'multiply'}}>{cam(<StretchWord f={f} color="#fff" tm={tm} />)}</AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{isolation: 'isolate', mixBlendMode: 'screen'}}>
        <LightBg />
        <AbsoluteFill style={{background: '#fff', mixBlendMode: 'multiply'}}>{cam(<StretchWord f={f} color="#000" tm={tm} />)}</AbsoluteFill>
      </AbsoluteFill>
      {/* the ink word on top, giving way to the windows */}
      {win < 1 ? <AbsoluteFill style={{opacity: 1 - win}}>{cam(<StretchWord f={f} color={INK} tm={tm} />)}</AbsoluteFill> : null}
      {/* a soft shadow under the word while it's ink */}
      <By cx={960} cy={S_CY + 250 + 120 * ((tm.zoom ?? 1) - 1)} q={ip(f, tm.by, [0, 1], INOUT)} o={ip(f, [S_PUSH[0] - 4, S_PUSH[0] + 2], [1, 0], IN)} />
      {sure > 0 ? <AbsoluteFill style={{opacity: sure}}>{View ? <View f={f} /> : <T1 f={f} slow={LEN_} r1={r1} from={tm.t1From} />}</AbsoluteFill> : null}
    </AbsoluteFill>
  );
};

/* ================= 2 Roll + the bar that opens ================= */
export const R_LEN = 62;
const R_SIZE = 240;
const R_CY = 450;
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const R_BAR: [number, number] = [16, 28];
const R_OPEN: [number, number] = [34, 60];
export const IntroRoll: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const lh = R_SIZE * 1.1;
  const barW = 900 * ip(f, R_BAR, [0, 1], INOUT);
  const open = ip(f, R_OPEN, [0, 1], INOUT);
  const barY = R_CY + 170;
  // the bar's rectangle opens to the whole frame
  const top = barY - 5 - (barY - 5) * open;
  const bot = barY + 5 + (1080 - barY - 5) * open;
  const lft = 960 - barW / 2 - (960 - barW / 2) * open;
  const rgt = 960 + barW / 2 + (960 - barW / 2) * open;
  return (
    <AbsoluteFill>
      <LightBg />
      <div style={{position: 'absolute', left: 0, right: 0, top: R_CY - lh / 2, height: lh, display: 'flex', justifyContent: 'center', fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: R_SIZE, lineHeight: `${lh}px`, color: INK, letterSpacing: '-0.02em', translate: `0 ${-120 * open}px`, opacity: 1 - ip(f, [R_OPEN[0] + 4, R_OPEN[0] + 14], [0, 1], IN)}}>
        {'ALFA'.split('').map((c, i) => {
          const q = sp(f - 1 - i * 1.5);
          const col = [GLYPHS[Math.floor(random(`g${i}a`) * 26)], GLYPHS[Math.floor(random(`g${i}b`) * 26)], GLYPHS[Math.floor(random(`g${i}c`) * 26)], c];
          const v = Math.abs(sp(f - 1 - i * 1.5) - sp(f - 2 - i * 1.5));
          return (
            <div key={i} style={{height: lh, overflow: 'hidden'}}>
              <div style={{transform: `translateY(${-(3 * q) * lh}px)`, filter: v > 0.02 ? `blur(${Math.min(8, v * 30)}px)` : undefined}}>
                {col.map((g, k) => (
                  <div key={k} style={{height: lh, textAlign: 'center', color: k === 3 ? INK : 'rgba(28,24,36,.35)'}}>
                    {g}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <By cx={960} cy={barY + 80} q={ip(f, [20, 30], [0, 1], INOUT)} o={ip(f, [R_OPEN[0] - 4, R_OPEN[0] + 2], [1, 0], IN)} w={260} />
      {/* the bar: purple, then a window onto her room as it opens */}
      {barW > 1 ? (
        <AbsoluteFill style={{clipPath: `inset(${top}px ${1920 - rgt}px ${1080 - bot}px ${lft}px round ${5 * (1 - open)}px)`}}>
          <T1 f={f} slow={R_LEN} />
          <AbsoluteFill style={{background: ACCENT, opacity: 1 - ip(f, [R_OPEN[0], R_OPEN[0] + 10], [0, 1], OUT)}} />
        </AbsoluteFill>
      ) : null}
      {open > 0 && open < 1 ? <div style={{position: 'absolute', left: lft, top, width: rgt - lft, height: bot - top, boxShadow: '0 30px 80px rgba(60,30,120,.25)', pointerEvents: 'none'}} /> : null}
    </AbsoluteFill>
  );
};

/* ================= 3 Doors ================= */
export const D_LEN = 62;
const D_SIZE = 760;
const D_CY = 520;
const D_OPEN: [number, number] = [34, 60];
const Half: React.FC<{side: 'l' | 'r'; f: number; e: number}> = ({side, f, e}) => {
  const sp = useSp();
  const txt = side === 'l' ? 'AL' : 'FA';
  const dx = (side === 'l' ? -1 : 1) * 980 * e;
  return (
    <div style={{position: 'absolute', top: 0, bottom: 0, left: side === 'l' ? 0 : 960, width: 960, overflow: 'hidden', transform: `translateX(${dx}px)`, boxShadow: e > 0 ? `${side === 'l' ? 18 : -18}px 0 50px rgba(30,10,70,${0.35 * Math.min(1, e * 4)})` : undefined}}>
      <div style={{position: 'absolute', left: side === 'l' ? 0 : -960, top: 0, width: 1920, height: 1080}}>
        <LightBg />
      </div>
      <div style={{position: 'absolute', top: D_CY - D_SIZE * 0.5, height: D_SIZE, [side === 'l' ? 'right' : 'left']: 10, display: 'flex', overflow: 'hidden', ...{fontFamily: COND, fontWeight: 800, fontVariationSettings: "'wght' 800, 'wdth' 62"}, fontSize: D_SIZE, lineHeight: `${D_SIZE}px`, color: INK, letterSpacing: '-0.01em'}}>
        {txt.split('').map((c, i) => {
          const k = side === 'l' ? i : i + 2;
          const q = sp(f - 1 - k * 1.5);
          return (
            <span key={i} style={{display: 'inline-block', transform: `translateY(${(1 - q) * D_SIZE}px)`}}>
              {c}
            </span>
          );
        })}
      </div>
    </div>
  );
};
export const IntroDoors: React.FC = () => {
  const f = useCurrentFrame();
  const e = ip(f, D_OPEN, [0, 1], INOUT);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <T1 f={f} slow={D_LEN} />
      <Half side="l" f={f} e={e} />
      <Half side="r" f={f} e={e} />
      {/* the seam: a purple line draws down the middle just before the page splits */}
      <div style={{position: 'absolute', left: 959, top: 0, width: 2, height: 1080 * ip(f, [20, 32], [0, 1], INOUT), background: ACCENT, opacity: 1 - ip(f, [D_OPEN[0], D_OPEN[0] + 6], [0, 1])}} />
      <By cx={960} cy={985} q={ip(f, [16, 26], [0, 1], INOUT)} o={ip(f, [D_OPEN[0] - 4, D_OPEN[0] + 2], [1, 0], IN)} w={230} />
    </AbsoluteFill>
  );
};

/* ================= the reel ================= */
const Label: React.FC<{t: string}> = ({t}) => (
  <div style={{position: 'absolute', right: 40, bottom: 34, padding: '8px 18px', borderRadius: 12, background: 'rgba(0,0,0,.55)', color: '#fff', fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 30}}>{t}</div>
);
const GAP = 12;
export const LIGHT_LEN = S_LEN + R_LEN + D_LEN + 3 * TAIL + 2 * GAP;
const Tail: React.FC<{intro: React.FC; len: number}> = ({intro: I, len}) => {
  const f = useCurrentFrame();
  return f < len ? <I /> : <T1 f={f} slow={len} />;
};
export const IntroLightOptions: React.FC = () => {
  const items: [string, React.FC, number][] = [
    ['1 · Stretch', IntroStretch, S_LEN],
    ['2 · Roll', IntroRoll, R_LEN],
    ['3 · Doors', IntroDoors, D_LEN],
  ];
  let t = 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {items.map(([name, I, len]) => {
        const from = t;
        t += len + TAIL + GAP;
        return (
          <Sequence key={name} from={from} durationInFrames={len + TAIL}>
            <Tail intro={I} len={len} />
            <Label t={name} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
