/* Cut v17 = cut v16 with production.md "Opening v17" (team, 2026-12-06: «بدي سكربت ولقطة افتتاحية سريعة وقوية في نفس
 * الوقت»): the action starts at 2.2 s instead of 3.4 s. ALFA slams in on the first kick; its letters turn into windows
 * onto four of the film's own peaks, one per half-beat (A2 split leap, A3 knee slide, A6 jump, A5 crane top-down);
 * the camera pushes through the L onto her composer as the line finishes typing, and she taps Send on the kick.
 * Everything from A1 on is v16 (the music is still anchored on the end card, so A1 keeps its place in the track).
 * Cut v16 = cut v15 + production.md "Script v11" (team, 2026-12-06: «هاد السكربت مكسور مع هاي اللقطة», «نتيجة جوا العالم
 * بدي», «الجدولة مش بس ل 14 يوم»):
 *   - the morning phone (a real room and «By morning.» from a night the film no longer has) is replaced by R: back in the
 *     lavender studio she catches her breath and laughs at her post hanging in the air beside her; the reply bubbles fly
 *     into its «3 replies drafted by ALFA» row, likes count up to 1,282 (label «1,282 / likes.»).
 *   - A5: «Scheduled. / All month.» over a month on the floor (plan_content_calendar plans 7, 14 or 30 days, default 30).
 * Cut v15 = cut v14 with every shot one beat longer and the clips slower, so the labels can be read (team, 2026-12-06:
 * «الشوتات بدها تبطئ شوية مشان النصوص تصير مقرءوى»).
 * Cut v14 = cut v13 + production.md "Edit pass v14": every cut gets a move (whip, spin, drop, flare) and sound.
 * Cut v13 = production.md "Script v10": the action sequence. v12's intro and composer, then six new MAGI-2 clips in
 * a lavender studio with depth, each cut carried by her body or the camera:
 *   A1 she sprints at the lens, brand pieces fly off her site at us; her body fills the lens (foreground wipe) →
 *   A2 side-on sprint and a split leap; at the top (speed ramp to 0.5×) her site shatters into the Brand Kit →
 *   A3 knee slide, flashes leave ads in the air; she twists → whip →
 *   A4 a spin while the camera orbits; stories and reels orbit with her →
 *   A5 she jumps at the lens, the camera cranes up to top-down: the 14-day calendar is the floor →
 *   A6 a huge jump (ramp to 0.6× at the top), posts shoot up: LIVE → replies, phone, end card (as v12).
 * Clips are 25 fps: C(n) turns a source frame into composition frames. Mattes: scripts/matte.mjs → *-fg.webm. */
import React from 'react';
import {AbsoluteFill, Audio, Freeze, interpolate, OffthreadVideo, random, Sequence, staticFile, useCurrentFrame} from 'remotion';

import {SFX} from './sfx14';

import {IntroStretch} from './IntroLight';
import {IN, INOUT, ip, MBlur, OUT, whipIn, whipOut, cond} from './lib';
import {card, End10, ItemView, Item, KIT, LIVE_POSTS, Photo, Plate, Replies, Scrim, SiteCard, sp, StoryFrame, SWATCH} from './v11';
import {Composer, SEND} from './v12';
import {Tm} from './IntroLight';

const INK = '#1C1824';
const ACCENT = '#8738F5';
const PAGE = '#F5F5FA';
const OUTFIT = 'Outfit, sans-serif';
const C = (n: number) => n * 1.2; // a 25 fps source frame in composition frames
export const R_SRC0 = 45, R_SRC1 = 122; // r-clip source frames (25 fps): 1.8–4.9 s, from her catching her breath to the peak of the laugh (≈1.13×)

/* ---------- timeline: lengths on the 123 BPM grid (one beat = 14.63 frames) ---------- */
/* overlaps: the incoming shot starts this many frames before the outgoing one ends, under it (whips, drop), or
 * over it (the phone's dissolve) */
export const X = {a3: 5, a4: 5, a6: 5, r: 10};
// v15: each shot after the composer is one beat (≈15 frames) longer than in v14
export const LEN = {intro: 44, ask: 22, a1: 59, a2: 65, a3: 52 + X.a3, a4: 49, a5: 72, a6: 52 + X.a6, replies: 51, r: 72 + X.r, end: 45};
type Key = keyof typeof LEN;
export const T = (() => {
  const t = {} as Record<Key, [number, number]>;
  let c = 0;
  (Object.keys(LEN) as Key[]).forEach((k) => {
    if (k in X) c -= X[k as keyof typeof X];
    t[k] = [c, c + LEN[k]];
    c += LEN[k];
  });
  return {t, total: c};
})();
export const DURATION17 = T.total;
const MUSIC_FROM = 780 - T.t.end[0]; // the music's final hit on the end card

/* ---------- pieces ---------- */
/** A clip (and its matte) through a speed ramp: consecutive segments, each with its own rate. */
type Seg = {len: number; rate: number};
const Ramp: React.FC<{src: string; from: number; segs: Seg[]; fg?: boolean}> = ({src, from, segs, fg}) => {
  let t = from;
  let at = 0;
  return (
    <>
      {segs.map((s, i) => {
        const el = (
          <Sequence key={i} from={at} durationInFrames={s.len} layout="none">
            <Plate src={src} from={Math.round(t)} rate={s.rate} fg={fg} />
          </Sequence>
        );
        at += s.len;
        t += s.len * s.rate;
        return el;
      })}
    </>
  );
};
/** The plate, the graphics between the set and her, her matte, and graphics over her. */
const Layered: React.FC<{src: string; from: number; segs: Seg[]; mid?: React.ReactNode; top?: React.ReactNode}> = ({src, from, segs, mid, top}) => (
  <AbsoluteFill style={{background: PAGE}}>
    <Ramp src={src} from={from} segs={segs} />
    {mid}
    <Ramp src={src} from={from} segs={segs} fg />
    {top}
  </AbsoluteFill>
);

/** v18 (the VO cut) has burned-in captions instead: it turns these labels off. */
export const LabelsOn = React.createContext(true);
/** Label lines rise out of a mask, each at its own frame; the last line is the accent. */
export const Lab: React.FC<{lines: string[]; ats: number[]; out: number; x?: number; y: number; size?: number; align?: 'left' | 'right'}> = ({lines, ats, out, x = 110, y, size = 132, align = 'left'}) => {
  const f = useCurrentFrame();
  const on = React.useContext(LabelsOn);
  const ex = ip(f, [out, out + 6], [0, 1], IN);
  if (!on || f < Math.min(...ats) || ex >= 1) return null;
  return (
    <div style={{position: 'absolute', [align]: x, top: y, textAlign: align, opacity: 1 - ex, translate: `0 ${-24 * ex}px`}}>
      {lines.map((l, i) => {
        const p = sp(f - ats[i]);
        return (
          <div key={i} style={{overflow: 'hidden', paddingBottom: size * 0.04}}>
            <div style={{...cond(820, 68), fontSize: size, lineHeight: 0.92, letterSpacing: size * 0.01, textTransform: 'uppercase', whiteSpace: 'pre', color: i === lines.length - 1 ? ACCENT : INK, translate: `0 ${(1 - p) * 105}%`}}>{l}</div>
          </div>
        );
      })}
    </div>
  );
};

/** The flash that leaves a finished ad in the air: a white bloom and one thin lavender ring. */
const Bloom: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) =>
  t > 0 ? (
    <>
      <div style={{position: 'absolute', left: x - 260, top: y - 260, width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,.7) 30%, rgba(255,255,255,0) 70%)', opacity: t}} />
      <div style={{position: 'absolute', left: x - 40 - 160 * (1 - t), top: y - 40 - 160 * (1 - t), width: 80 + 320 * (1 - t), height: 80 + 320 * (1 - t), borderRadius: '50%', boxShadow: `0 0 0 3px rgba(135,56,245,${0.6 * t})`}} />
    </>
  ) : null;

/* ---------- A1: she sprints at the lens; brand pieces fly off her site at us ---------- */
const SITE_W = 640;
const SITE_H = 430;
const PIECES: {kind: Item['kind']; v: string; w: number; h: number; dx: number; dy: number}[] = [
  {kind: 'logo', v: 'SAHAR', w: 200, h: 48, dx: -1.0, dy: -0.7},
  ...SWATCH.map((c, i) => ({kind: 'swatch' as const, v: c, w: 60, h: 60, dx: 0.6 + 0.25 * i, dy: -0.6 + 0.35 * i})),
  {kind: 'font', v: 'Display', w: 196, h: 84, dx: 1.1, dy: 0.5},
  {kind: 'product', v: 'ad1.jpg', w: 128, h: 150, dx: -0.4, dy: 0.9},
  {kind: 'product', v: 'ad3.jpg', w: 128, h: 150, dx: 1.3, dy: -0.1},
];
export const A1: React.FC = () => {
  const f = useCurrentFrame();
  const p = ip(f, [0, LEN.a1], [0, 1], IN);
  const k = 0.55 + 0.9 * p; // the site comes at us with her
  const sx = 1330 + 260 * p;
  const sy = 330 - 40 * p;
  const mid = (
    <div style={{position: 'absolute', left: sx - (SITE_W * k) / 2, top: sy - (SITE_H * k) / 2, width: SITE_W, height: SITE_H, transformOrigin: '0 0', transform: `scale(${k}) perspective(1200px) rotateY(-16deg)`, opacity: ip(f, [0, 6], [0, 1])}}>
      <SiteCard />
    </div>
  );
  const top = (
    <>
      {PIECES.map((it, i) => {
        const t = ip(f, [6 + i * 2, 24 + i * 2], [0, 1], IN);
        if (t <= 0) return null;
        const s = 1 + 4 * t;
        const x = sx + it.dx * 900 * t - (it.w * s) / 2;
        const y = sy + it.dy * 700 * t - (it.h * s) / 2;
        const item: Item = {kind: it.kind, v: it.v, from: [0, 0, 0, 0], to: [0, 0, 0, 0]};
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, rotate: `${(random(`p${i}`) - 0.5) * 60 * t}deg`, filter: t > 0.45 ? `blur(${(t - 0.45) * 22}px)` : undefined}}>
            <ItemView it={item} w={it.w * s} h={it.h * s} />
          </div>
        );
      })}
      {/* out of the composer's bloom (it stops at 0.7 white, so the cut keeps a little of both) */}
      <AbsoluteFill style={{background: PAGE, opacity: ip(f, [0, 5], [0.7, 0], OUT)}} />
    </>
  );
  const ex = ip(f, [LEN.a1 - 11, LEN.a1 - 5], [1, 0]); // the site and pieces leave before she reaches the lens
  const wipe = ip(f, [LEN.a1 - 5, LEN.a1], [0, 1], IN); // her body fills the lens: blur and darken
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: wipe > 0 ? `blur(${16 * wipe}px) brightness(${1 - 0.5 * wipe})` : undefined}}>
        <Layered src="a1-clip.mp4" from={C(75)} segs={[{len: LEN.a1, rate: (C(128) - C(75)) / LEN.a1}]} mid={<AbsoluteFill style={{opacity: ex}}>{mid}</AbsoluteFill>} top={<AbsoluteFill style={{opacity: Math.max(ex, f < 10 ? 1 : 0)}}>{top}</AbsoluteFill>} />
      </AbsoluteFill>
      <Lab lines={['It reads', 'your site.']} ats={[3, 9]} out={LEN.a1 - 4} y={720} />
    </AbsoluteFill>
  );
};

/* ---------- A2: side-on sprint, a split leap; at its top her site shatters into the Brand Kit ---------- */
const A2_SEGS: Seg[] = [
  {len: 21, rate: (C(85) - C(50)) / 21}, // the sprint, fast (the light panel streaks past)
  {len: 24, rate: (C(95) - C(85)) / 24}, // the leap's top, slowed down (0.5×: slower judders)
  {len: 20, rate: (C(112) - C(95)) / 20}, // the drop
];
export const SHATTER = 30; // 9 frames into the leap's top
const PEAK = {x: 760, y: 470}; // her centre at the top of the leap (measured)
export const A2: React.FC = () => {
  const f = useCurrentFrame();
  // the site hangs in her path; the tracking camera slides it left until she meets it
  const cx = 1500 - (1500 - PEAK.x - 140) * ip(f, [0, SHATTER], [0, 1], INOUT);
  const kitP = sp(f - SHATTER - 1);
  const mid = (
    <>
      {f < SHATTER ? (
        <div style={{position: 'absolute', left: cx - SITE_W / 2, top: PEAK.y - SITE_H / 2 - 40, width: SITE_W, height: SITE_H, transform: 'perspective(1200px) rotateY(-10deg)'}}>
          <SiteCard />
        </div>
      ) : null}
      {f >= SHATTER
        ? Array.from({length: 18}, (_, i) => {
            const t = ip(f, [SHATTER, SHATTER + 18], [0, 1], OUT);
            const a = random(`a${i}`) * Math.PI * 2;
            const d = 250 + 600 * random(`d${i}`);
            return <div key={i} style={{position: 'absolute', left: cx + Math.cos(a) * d * t - 30, top: PEAK.y - 40 + Math.sin(a) * d * t - 20, width: 40 + 60 * random(`w${i}`), height: 26 + 44 * random(`h${i}`), borderRadius: 6, background: '#fff', boxShadow: '0 10px 20px -8px rgba(40,20,80,.3)', opacity: 1 - t, rotate: `${(random(`q${i}`) - 0.5) * 400 * t}deg`}} />;
          })
        : null}
    </>
  );
  const top = (
    <>
      {f >= SHATTER ? (
        <div style={{...card, left: KIT.x + 60, top: KIT.y - 40, width: KIT.w, height: KIT.h, opacity: Math.min(1, kitP * 1.4), transform: `translateY(${(1 - kitP) * 40}px) perspective(1200px) rotateY(-8deg)`, fontFamily: OUTFIT}}>
          <div style={{padding: '24px 30px 0', fontSize: 22, fontWeight: 700, color: '#7a7286', letterSpacing: 1}}>Brand Kit · sahar.studio</div>
          {(
            [
              {kind: 'logo', v: 'SAHAR', r: [30, 70, 200, 48]},
              ...SWATCH.map((c, i) => ({kind: 'swatch', v: c, r: [30 + i * 84, 170, 64, 64]})),
              {kind: 'font', v: 'Display', r: [30, 290, 196, 84]},
              {kind: 'font', v: 'Body', r: [244, 290, 196, 84]},
              {kind: 'product', v: 'ad1.jpg', r: [30, 410, 128, 150]},
              {kind: 'product', v: 'ad3.jpg', r: [171, 410, 128, 150]},
              {kind: 'product', v: 'ad4.jpg', r: [312, 410, 128, 150]},
            ] as {kind: Item['kind']; v: string; r: number[]}[]
          ).map((it, i) => {
            const q = sp(f - SHATTER - 2 - i * 1.2);
            return (
              <div key={i} style={{position: 'absolute', left: it.r[0], top: it.r[1], opacity: Math.min(1, q * 1.5), scale: String(0.6 + 0.4 * q)}}>
                <ItemView it={{kind: it.kind, v: it.v, from: [0, 0, 0, 0], to: [0, 0, 0, 0]}} w={it.r[2]} h={it.r[3]} />
              </div>
            );
          })}
        </div>
      ) : null}
      <Bloom x={cx} y={PEAK.y - 40} t={ip(f, [SHATTER - 1, SHATTER, SHATTER + 8], [0, 1, 0])} />
      <Lab lines={['Builds your', 'brand kit.']} ats={[4, SHATTER]} out={LEN.a2 + 10} y={720} />
    </>
  );
  const w = whipOut(f, LEN.a2 - X.a3, X.a3);
  const inK = ip(f, [0, 6], [1, 0], OUT); // out of A1's dark blur
  return (
    <MBlur id="a2whip" x={w.blur} style={{translate: `${w.x}px 0`}}>
      <AbsoluteFill style={{filter: inK > 0 ? `blur(${14 * inK}px) brightness(${1 - 0.45 * inK})` : undefined}}>
        <Layered src="a2-clip.mp4" from={C(50)} segs={A2_SEGS} mid={mid} top={top} />
      </AbsoluteFill>
    </MBlur>
  );
};

/* ---------- A3: knee slide; flashes leave finished ads in the air; she twists → whip ---------- */
export const A3_ADS = [
  // the flashes start once the whip in has settled
  {src: 'ad1.jpg', x: 130, y: 70, at: X.a3 + 4, r: -5},
  {src: 'ad2.jpg', x: 1530, y: 60, at: X.a3 + 10, r: 4},
  {src: 'ad4.jpg', x: 1580, y: 470, at: X.a3 + 16, r: -3},
  {src: 'ad3.jpg', x: 100, y: 400, at: X.a3 + 22, r: 5},
];
const AD = {w: 250, h: 333};
export const A3: React.FC = () => {
  const f = useCurrentFrame();
  const wo = whipOut(f, LEN.a3 - X.a4, X.a4);
  const wi = whipIn(f, 0, X.a3 + 4);
  const w = {x: wo.x + wi.x, blur: Math.max(wo.blur, wi.blur)};
  const mid = (
    <>
      {A3_ADS.map((s, i) => {
        if (f < s.at - 2) return null;
        const p = sp(f - s.at);
        const age = f - s.at;
        const k = 1 + 0.015 * age;
        const cx = s.x + AD.w / 2;
        const cy = s.y + AD.h / 2;
        return (
          <React.Fragment key={i}>
            <div style={{...card, borderRadius: 8, border: '7px solid #fff', left: cx - (AD.w * k) / 2, top: cy - (AD.h * k) / 2, width: AD.w * k, height: AD.h * k, rotate: `${s.r * (2 - p)}deg`, scale: String(0.55 + 0.45 * p), opacity: Math.min(1, p * 2)}}>
              <Photo src={s.src} />
              <AbsoluteFill style={{background: '#fff', opacity: ip(age, [0, 6], [1, 0])}} />
            </div>
            <Bloom x={cx} y={cy} t={ip(f, [s.at - 2, s.at, s.at + 7], [0, 1, 0])} />
          </React.Fragment>
        );
      })}
    </>
  );
  return (
    <MBlur id="a3whip" x={w.blur} style={{translate: `${w.x}px 0`}}>
      <Layered src="a3-clip.mp4" from={C(10)} segs={[{len: LEN.a3, rate: (C(70) - C(10)) / LEN.a3}]} mid={mid} top={<Lab lines={['Shoots', 'your ads.']} ats={[X.a3 + 1, X.a3 + 5]} out={LEN.a3 - 8} y={770} size={120} />} />
    </MBlur>
  );
};

/* ---------- A4: she spins, the camera orbits; stories and reels orbit with her ---------- */
const ORBIT = ['ad2.jpg', 'reel', 'ad1.jpg', 'reel'];
export const A4: React.FC = () => {
  const f = useCurrentFrame();
  const w = whipIn(f, 0, 10);
  const cards = ORBIT.map((src, i) => {
    const th = (i / ORBIT.length) * Math.PI * 2 + 0.11 * f;
    const z = Math.cos(th);
    const s = 0.78 + 0.28 * z;
    const x = 960 + 760 * Math.sin(th);
    const y = 300 + 60 * Math.sin(th + 1);
    const appear = sp(f - 2 - i * 2);
    return {z, el: (
      <div key={i} style={{position: 'absolute', left: x - 135 * s, top: y - 240 * s + (1 - appear) * 600, width: 270, height: 480, transformOrigin: '0 0', scale: String(s), opacity: Math.min(1, appear * 1.5) * (0.55 + 0.45 * (z + 1) / 2), filter: Math.abs(Math.cos(th)) < 0.35 ? 'blur(3px)' : undefined}}>
        <StoryFrame src={src} f={f} />
      </div>
    )};
  });
  const so = ip(f, [LEN.a4 - 6, LEN.a4], [0, 1], IN); // the spin carries the cut: rotate, push and smear
  return (
    <AbsoluteFill style={{transform: `rotate(${16 * so}deg) scale(${1 + 0.3 * so})`, filter: so > 0 ? `blur(${20 * so}px)` : undefined}}>
    <MBlur id="a4whip" x={w.blur} style={{translate: `${w.x}px 0`}}>
      <Layered
        src="a4-clip.mp4"
        from={C(0)}
        segs={[{len: LEN.a4, rate: C(60) / LEN.a4}]}
        mid={<>{cards.filter((c) => c.z < 0).map((c) => c.el)}</>}
        top={
          <>
            {cards.filter((c) => c.z >= 0).map((c) => c.el)}
            <Lab lines={['Makes your', 'reels.']} ats={[3, 6]} out={LEN.a4 - 3} x={80} y={700} size={118} />
          </>
        }
      />
    </MBlur>
    </AbsoluteFill>
  );
};

/* ---------- v16: a month on the floor (team: «الجدولة مش بس ل 14 يوم»). 5 weeks from Monday the 1st; she stands in
 * Thursday the 11th (week 2), so weeks run above and below her and past the frame. ---------- */
const MC = {cw: 250, ch: 300, cols: 7, rows: 5, me: 10, k: 0.6};
const MDAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const MPOSTS = ['ad1.jpg', 'reel', 'ad2.jpg', 'ad3.jpg', 'ad4.jpg'];
const MKIND = ['Post', 'Reel', 'Story', 'Post', 'Story'];
const MTIMES = ['9:00', '18:30', '12:00', '19:00', '10:00', '20:00', '13:00', '17:30'];
const MonthCalendar: React.FC<{f: number}> = ({f}) => (
  // scaled about her feet so all five weeks fit in the frame: it has to read as a month
  <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', scale: String(MC.k)}}>
  <div style={{position: 'absolute', left: -(3 + 0.5) * MC.cw, top: -(1 + 0.62) * MC.ch, width: MC.cw * MC.cols, height: MC.ch * MC.rows, fontFamily: OUTFIT}}>
    {Array.from({length: MC.cols * MC.rows}, (_, i) => {
      const c = i % MC.cols;
      const r = Math.floor(i / MC.cols);
      const date = i + 1;
      const inMonth = date <= 30;
      const me = i === MC.me;
      const has = inMonth && !me && random(`m${i}`) > 0.12; // most days carry a post
      const order = Math.floor(random(`o${i}`) * 34);
      const p = sp(f - 4 - order * 0.55);
      const src = MPOSTS[(i * 3) % MPOSTS.length];
      return (
        <div key={i} style={{position: 'absolute', left: c * MC.cw, top: r * MC.ch, width: MC.cw, height: MC.ch, boxSizing: 'border-box', border: '1.5px solid rgba(28,24,36,.14)', background: me ? 'rgba(135,56,245,.08)' : 'transparent', opacity: inMonth ? 1 : 0.35}}>
          <div style={{position: 'absolute', left: 14, top: 10, fontSize: 20, fontWeight: 800, letterSpacing: 2, color: me ? ACCENT : 'rgba(28,24,36,.55)'}}>{MDAYS[c]} {String(inMonth ? date : date - 30).padStart(2, '0')}</div>
          {has && f > 2 + order * 0.55 ? (
            <div style={{position: 'absolute', left: 34, top: 48, width: MC.cw - 68, height: MC.ch - 96, borderRadius: 10, overflow: 'hidden', background: '#fff', boxShadow: `0 ${18 * (1 - p) + 6}px ${30 * (1 - p) + 12}px -8px rgba(40,20,80,${0.25 + 0.25 * (1 - p)})`, scale: String(1 + 0.35 * (1 - p)), opacity: Math.min(1, p * 2)}}>
              {src === 'reel' ? <Freeze frame={60}><OffthreadVideo src={staticFile('reel-clip.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Freeze> : <Photo src={src} />}
            </div>
          ) : null}
          {has && p > 0.5 ? (
            <div style={{position: 'absolute', left: 14, bottom: 10, display: 'flex', gap: 6, opacity: ip(p, [0.5, 1], [0, 1])}}>
              <div style={{borderRadius: 8, padding: '3px 9px', fontSize: 16, fontWeight: 800, color: '#fff', background: ACCENT}}>{MTIMES[i % MTIMES.length]}</div>
              <div style={{borderRadius: 8, padding: '3px 9px', fontSize: 16, fontWeight: 700, color: INK, background: 'rgba(28,24,36,.08)'}}>{MKIND[(i * 3) % MKIND.length]}</div>
            </div>
          ) : null}
        </div>
      );
    })}
  </div>
  </div>
);

/* ---------- A5: she jumps at the lens, the camera cranes up to top-down; the calendar is the floor ---------- */
const A5_FROM = C(15);
const A5_RATE = (C(105) - C(15)) / LEN.a5;
const n5 = (f: number) => (A5_FROM + A5_RATE * f) / 1.2; // local frame → source frame
const SPAN: [number, number][] = [[75, 900], [80, 876], [90, 730], [100, 584], [110, 495], [120, 480]]; // her arm span, measured
const span = (n: number) => interpolate(n, SPAN.map((s) => s[0]), SPAN.map((s) => s[1]), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const A5_CENTRE = {x: 955, y: 520};
export const A5: React.FC = () => {
  const f = useCurrentFrame();
  const n = n5(f);
  const k = span(n) / 450;
  const show = ip(n, [72, 84], [0, 1]);
  const mid = show > 0 ? (
    <AbsoluteFill style={{mixBlendMode: 'multiply', opacity: show}}>
      <div style={{position: 'absolute', left: A5_CENTRE.x, top: A5_CENTRE.y, transformOrigin: '0 0', transform: `scale(${k})`}}>
        <MonthCalendar f={Math.max(0, f - 32)} />
      </div>
    </AbsoluteFill>
  ) : null;
  const si = ip(f, [0, 7], [1, 0], OUT); // out of A4's spin
  const d = whipOut(f, LEN.a5 - X.a6, X.a6, 1400); // the camera plunges: the frame shoots up
  return (
    <MBlur id="a5drop" y={d.blur} style={{translate: `0 ${d.x}px`}}>
    <AbsoluteFill style={{transform: `rotate(${-16 * si}deg) scale(${1 + 0.3 * si})`, filter: si > 0 ? `blur(${20 * si}px)` : undefined}}>
    <Layered
      src="a5-clip.mp4"
      from={A5_FROM}
      segs={[{len: LEN.a5, rate: A5_RATE}]}
      mid={mid}
      top={
        <>
          <Scrim o={0.9 * show} />
          <Lab lines={['Plans your', 'whole month.']} ats={[30, 33]} out={LEN.a5 - 3} y={90} />
        </>
      }
    />
    </AbsoluteFill>
    </MBlur>
  );
};

/* ---------- A6: a huge jump, slowed at the top; the posts go live and shoot up ---------- */
const A6_SEGS: Seg[] = [
  {len: 15 + X.a6, rate: (C(42) - C(20)) / (15 + X.a6)},
  {len: 37, rate: (C(60) - C(42)) / 37}, // she hangs at the top (1.7–2.4 s), slowed down
];
export const A6: React.FC = () => {
  const f = useCurrentFrame();
  const push = ip(f, [0, LEN.a6], [0, 1], INOUT);
  const mid = (
    <>
      {LIVE_POSTS.map((src, i) => {
        const t0 = X.a6 + 4 + i * 2;
        if (f < t0) return null;
        const q = ip(f, [t0, t0 + 18], [0, 1], IN);
        const x = [560, 1240, 360, 1460, 1080, 700][i];
        const y0 = [900, 860, 1000, 960, 1080, 1120][i];
        return (
          <div key={i} style={{...card, borderRadius: 10, border: '5px solid #fff', left: x, top: y0 - 1700 * q, width: 190, height: 250, rotate: `${(i % 2 ? 1 : -1) * 5}deg`, filter: q > 0.25 ? `blur(${(q - 0.25) * 10}px)` : undefined}}>
            <Photo src={src} />
            <div style={{position: 'absolute', left: 8, top: 8, borderRadius: 8, padding: '3px 9px', fontFamily: OUTFIT, fontSize: 15, fontWeight: 800, color: '#fff', background: ACCENT}}>● LIVE</div>
          </div>
        );
      })}
    </>
  );
  const d = whipIn(f, 0, X.a6 + 6, 1400); // arrives from below, still falling with the camera
  const fl = ip(f, [LEN.a6 - 9, LEN.a6], [0, 1], IN); // tilt up into the ceiling light and wash out to white
  return (
    <MBlur id="a6drop" y={d.blur} style={{translate: `0 ${d.x}px`, background: PAGE}}>
      {/* a push in and up with the jump: the camera follows her */}
      <AbsoluteFill style={{transformOrigin: '960px 0px', scale: String(1 + 0.12 * push + 0.25 * fl), translate: `0 ${320 * fl}px`, filter: fl > 0 ? `blur(${8 * fl}px)` : undefined}}>
        <Layered src="a6-clip.mp4" from={C(20)} segs={A6_SEGS} mid={mid} />
      </AbsoluteFill>
      <Lab lines={['Posts it', 'live.']} ats={[X.a6 + 2, X.a6 + 5]} out={LEN.a6 - 10} y={740} size={140} />
      <AbsoluteFill style={{background: '#fff', opacity: fl}} />
    </MBlur>
  );
};

/* ---------- the cut ---------- */
const S: React.FC<{name: string; t: [number, number]; children: React.ReactNode}> = ({name, t, children}) => (
  <Sequence name={name} from={t[0]} durationInFrames={t[1] - t[0]}>
    {children}
  </Sequence>
);
export const RepliesIn: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Replies label={React.useContext(LabelsOn) ? ['Drafts', 'replies.'] : []} />
      <AbsoluteFill style={{background: '#fff', opacity: ip(f, [0, 8], [1, 0], OUT)}} />
    </AbsoluteFill>
  );
};
/* ---------- v16 R: the result inside her world. She catches her breath and laughs at her post hanging beside her. ---------- */
// r-clip.mp4: MAGI-2 from the R still (assets.md), 25 fps, its own slow push-in. Source window: R_SRC0–R_SRC1.
const R_FROM = C(R_SRC0);
const R_RATE = (C(R_SRC1) - C(R_SRC0)) / LEN.r;
export const R_REPLIES = [
  {h: '@layla.m', c: 'Is the crescent solid gold?', r: '18k solid gold, handmade in our studio.'},
  {h: '@nour_k', c: 'Do you ship to Amman?', r: 'Yes, in 3–5 days. Free over 100 JD.'},
  {h: '@dana.r', c: 'Perfect gift. Sizes?', r: 'Sizes 5–9. Want me to hold one?'},
];
const POST = {x: 1240, y: 100, w: 540}; // the post card, in the lavender air right of her head (the clip arcs her to the centre)
export const ResultR: React.FC = () => {
  const f = useCurrentFrame();
  const fade = ip(f, [0, X.r], [0, 1], INOUT); // over the replies' last frames
  const drop = sp(f - 2); // the post drops in from above
  const likes = Math.round(ip(f, [14, 48], [0, 1282], OUT));
  const heart = ip(f, [46, 50, 58], [0, 1, 0]);
  const row = sp(f - 16); // the bubbles have arrived: «3 replies drafted»
  const drift = Math.sin(f / 14) * 6; // the card floats
  return (
    <AbsoluteFill style={{opacity: fade}}>
      <OffthreadVideo src={staticFile('r-clip.mp4')} muted trimBefore={Math.round(R_FROM)} playbackRate={R_RATE} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
      {/* her post, hanging in the air beside her */}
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
        <div style={{margin: '14px 18px 18px', borderRadius: 16, padding: '12px 16px', background: '#F1E9FE', fontSize: 20, fontWeight: 700, color: ACCENT, opacity: row, translate: `0 ${(1 - row) * 16}px`}}>
          3 replies drafted by ALFA · tap to send
        </div>
      </div>
      {/* the reply bubbles from the last shot fly into that row (object carry) */}
      {R_REPLIES.map((it, i) => {
        const q = ip(f, [2 + i * 2, 16 + i * 2], [0, 1], INOUT);
        if (q >= 1) return null;
        const x0 = 1250, y0 = 90 + i * 320; // where Replies left them
        const x1 = POST.x + 40, y1 = POST.y + 640; // the «3 replies drafted» row
        return (
          <div key={i} style={{position: 'absolute', left: x0 + (x1 - x0) * q, top: y0 + (y1 - y0) * q, width: 560, transformOrigin: '0 0', scale: String(1.15 * (1 - 0.8 * q)), opacity: 1 - q, fontFamily: OUTFIT}}>
            <div style={{background: '#fff', borderRadius: 18, padding: '10px 18px', boxShadow: '0 14px 30px -14px rgba(40,20,80,.35)'}}>
              <div style={{fontSize: 17, fontWeight: 700, color: '#7a7286'}}>{it.h}</div>
              <div style={{fontSize: 24, fontWeight: 600, color: INK}}>{it.c}</div>
            </div>
          </div>
        );
      })}
      <Lab lines={['You sent', 'one message.']} ats={[30, 36]} out={LEN.r} x={130} y={800} size={110} align="right" />
    </AbsoluteFill>
  );
};
/* ---------- the opening (v17): ALFA → four peaks in its letters → push through the L → Send ---------- */
/* On the track (MUSIC_FROM = 247) the kicks fall on frames 1, 15, 30, 44 and 59, with lighter hits on 8, 22 and 37. */
export const TM17: Tm = {len: LEN.intro, breathe: [2, 9], win: [6, 9], push: [35, 44], stagger: 0.6, by: [3, 10], r1: 1, zoom: 1.4};
/* x, y: the point of her (in the clip's frame) that goes to the word's centre; k: the zoom on her */
const BURST = [
  {src: 'a2-clip.mp4', at: 0, from: C(79), name: 'A2 split leap', x: 790, y: 400, k: 1.35}, // the split across the word
  {src: 'a3-clip.mp4', at: 15, from: C(82), name: 'A3 knee slide', x: 1035, y: 180, k: 1.3}, // her laugh in the L
  {src: 'a6-clip.mp4', at: 22, from: C(77), name: 'A6 jump', x: 896, y: 230, k: 1.25}, // arms up, her face in the F
  {src: 'a5-clip.mp4', at: 29, from: C(16), name: 'A5 crane top-down', x: 860, y: 720, k: 1}, // her face at the lens
];
const WORD = {x: 960, y: 450}; // the word's centre once zoomed
const ASK_OFF = 18; // composer local frame = opening frame − 18: the line is half typed when the push lands, Send on 59
const COMPOSER_AT = 35; // the composer replaces the burst inside the letters as the push starts
export const BLOOM: [number, number] = [SEND + 1, SEND + 7];
export const OpenView: React.FC<{f: number}> = () => (
  <AbsoluteFill style={{background: PAGE}}>
    {BURST.map((b, i) => (
      <Sequence key={i} name={b.name} from={b.at} durationInFrames={(BURST[i + 1]?.at ?? COMPOSER_AT) - b.at} layout="none">
        {/* her, centred in the letters and a little crisper than the soft studio, so she reads inside them */}
        <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${WORD.x - b.x * b.k}px, ${WORD.y - b.y * b.k}px) scale(${b.k})`, filter: 'contrast(1.18) saturate(1.1) brightness(0.9)'}}>
          <Plate src={b.src} from={Math.round(b.from)} />
        </AbsoluteFill>
      </Sequence>
    ))}
    <Sequence from={COMPOSER_AT} layout="none">
      <Sequence from={-(COMPOSER_AT - ASK_OFF)} layout="none">
        <Composer bloomMax={0.7} bloomAt={BLOOM} />
      </Sequence>
    </Sequence>
  </AbsoluteFill>
);
export const ASK_SHIFT = LEN.intro - ASK_OFF; // the ask sequence carries the composer on
/** The script's first line, under «by AdFlex»: small caps, the accent on «marketing team». Gone as the push starts. */
export const Tagline: React.FC = () => {
  const f = useCurrentFrame();
  const p = sp(f - 8);
  const o = Math.min(1, p * 1.5) * ip(f, [TM17.push[0] - 3, TM17.push[0] + 2], [1, 0]);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 862, textAlign: 'center', fontFamily: OUTFIT, fontWeight: 700, fontSize: 40, letterSpacing: 8, textTransform: 'uppercase', color: INK, opacity: o, translate: `0 ${(1 - p) * 20}px`}}>
      Your AI <span style={{color: ACCENT}}>marketing team</span>
    </div>
  );
};
export const Video17: React.FC = () => (
  <AbsoluteFill style={{background: PAGE}}>
    <S name="1 Opening: ALFA, the peaks in its letters, push" t={T.t.intro}><IntroStretch tm={TM17} view={OpenView} /></S>
    <S name="2 Composer: she taps Send" t={T.t.ask}>
      <Sequence from={-ASK_SHIFT} layout="none"><Composer bloomMax={0.7} bloomAt={BLOOM} /></Sequence>
    </S>
    <Sequence name="script: tagline" from={0} durationInFrames={LEN.intro}><Tagline /></Sequence>
    {/* «One message.» lands with the push, under the composer, and leaves on the cut to A1 */}
    <Sequence name="script: One message." from={T.t.intro[1] - 4} durationInFrames={T.t.ask[1] - T.t.intro[1] + 4}>
      <Lab lines={['One', 'message.']} ats={[0, 3]} out={T.t.ask[1] - T.t.intro[1] - 2} x={110} y={640} size={132} />
    </Sequence>
    <S name="A1 sprint at the lens: brand" t={T.t.a1}><A1 /></S>
    {/* overlaps: each incoming shot sits under the outgoing one while it whips or drops away */}
    <S name="A4 spin: stories, reels" t={T.t.a4}><A4 /></S>
    <S name="A3 knee slide: shots" t={T.t.a3}><A3 /></S>
    <S name="A2 leap: brand pulled" t={T.t.a2}><A2 /></S>
    <S name="A6 jump: live" t={T.t.a6}><A6 /></S>
    <S name="A5 crane: calendar" t={T.t.a5}><A5 /></S>
    <S name="Replies (out of the flare)" t={T.t.replies}><RepliesIn /></S>
    <S name="R result in the studio (dissolve)" t={T.t.r}><ResultR /></S>
    <S name="End card (on the final hit)" t={T.t.end}>
      <Sequence from={-4} layout="none"><End10 /></Sequence>
    </S>
    <Audio src={staticFile('audio/music.mp3')} trimBefore={MUSIC_FROM} volume={0.55} />
    {/* the slam on the first kick, and a fast rise into the push */}
    <Sequence name="sfx: ALFA slam" from={0} layout="none"><Audio src={staticFile('audio/sfx-impact.mp3')} trimBefore={3} volume={0.9} /></Sequence>
    <Sequence name="sfx: push through the L" from={44 - 7} layout="none"><Audio src={staticFile('audio/sfx-rise.mp3')} playbackRate={1.7} volume={0.35} /></Sequence>
    <SFX t={T.t} send={SEND - ASK_SHIFT} shatter={SHATTER} ads={A3_ADS.map((a) => a.at)} skid={21} />
  </AbsoluteFill>
);
