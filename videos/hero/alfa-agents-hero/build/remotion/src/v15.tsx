/* Cut v15 = cut v14 with every shot one beat longer and the clips slower, so the labels can be read (team, 2026-12-06:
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
import {AbsoluteFill, Audio, interpolate, random, Sequence, staticFile, useCurrentFrame} from 'remotion';

import {SFX} from './sfx14';

import {IntroStretch} from './IntroLight';
import {IN, INOUT, ip, MBlur, OUT, whipIn, whipOut, cond} from './lib';
import {Calendar, card, End10, ItemView, Item, KIT, LIVE_POSTS, Phone10, Photo, Plate, Replies, Scrim, SiteCard, sp, StoryFrame, SWATCH} from './v11';
import {Composer, IntroView, SEND, TM12} from './v12';

const INK = '#1C1824';
const ACCENT = '#8738F5';
const PAGE = '#F5F5FA';
const OUTFIT = 'Outfit, sans-serif';
const C = (n: number) => n * 1.2; // a 25 fps source frame in composition frames

/* ---------- timeline: lengths on the 123 BPM grid (one beat = 14.63 frames) ---------- */
/* overlaps: the incoming shot starts this many frames before the outgoing one ends, under it (whips, drop), or
 * over it (the phone's dissolve) */
const X = {a3: 5, a4: 5, a6: 5, phone: 10};
// v15: each shot after the composer is one beat (≈15 frames) longer than in v14
const LEN = {intro: TM12.len, ask: 58, a1: 59, a2: 65, a3: 52 + X.a3, a4: 49, a5: 72, a6: 52 + X.a6, replies: 51, phone: 72 + X.phone, end: 45};
type Key = keyof typeof LEN;
const T = (() => {
  const t = {} as Record<Key, [number, number]>;
  let c = 0;
  (Object.keys(LEN) as Key[]).forEach((k) => {
    if (k in X) c -= X[k as keyof typeof X];
    t[k] = [c, c + LEN[k]];
    c += LEN[k];
  });
  return {t, total: c};
})();
export const DURATION15 = T.total;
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

/** Label lines rise out of a mask, each at its own frame; the last line is the accent. */
const Lab: React.FC<{lines: string[]; ats: number[]; out: number; x?: number; y: number; size?: number; align?: 'left' | 'right'}> = ({lines, ats, out, x = 110, y, size = 132, align = 'left'}) => {
  const f = useCurrentFrame();
  const ex = ip(f, [out, out + 6], [0, 1], IN);
  if (f < Math.min(...ats) || ex >= 1) return null;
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
const A1: React.FC = () => {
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
      <Lab lines={['Brand,', '']} ats={[3, 3]} out={LEN.a1 + 30} y={720} />
    </AbsoluteFill>
  );
};

/* ---------- A2: side-on sprint, a split leap; at its top her site shatters into the Brand Kit ---------- */
const A2_SEGS: Seg[] = [
  {len: 21, rate: (C(85) - C(50)) / 21}, // the sprint, fast (the light panel streaks past)
  {len: 24, rate: (C(95) - C(85)) / 24}, // the leap's top, slowed down (0.5×: slower judders)
  {len: 20, rate: (C(112) - C(95)) / 20}, // the drop
];
const SHATTER = 30; // 9 frames into the leap's top
const PEAK = {x: 760, y: 470}; // her centre at the top of the leap (measured)
const A2: React.FC = () => {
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
      <Lab lines={['Brand,', 'pulled.']} ats={[-40, SHATTER]} out={LEN.a2 + 10} y={720} />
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
const A3_ADS = [
  // the flashes start once the whip in has settled
  {src: 'ad1.jpg', x: 130, y: 70, at: X.a3 + 4, r: -5},
  {src: 'ad2.jpg', x: 1530, y: 60, at: X.a3 + 10, r: 4},
  {src: 'ad4.jpg', x: 1580, y: 470, at: X.a3 + 16, r: -3},
  {src: 'ad3.jpg', x: 100, y: 400, at: X.a3 + 22, r: 5},
];
const AD = {w: 250, h: 333};
const A3: React.FC = () => {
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
      <Layered src="a3-clip.mp4" from={C(10)} segs={[{len: LEN.a3, rate: (C(70) - C(10)) / LEN.a3}]} mid={mid} top={<Lab lines={['Shots.']} ats={[X.a3 + 1]} out={LEN.a3 - 8} y={830} />} />
    </MBlur>
  );
};

/* ---------- A4: she spins, the camera orbits; stories and reels orbit with her ---------- */
const ORBIT = ['ad2.jpg', 'reel', 'ad1.jpg', 'reel'];
const A4: React.FC = () => {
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
            <Lab lines={['Stories.', 'Reels.']} ats={[3, 5]} out={LEN.a4 - 3} x={80} y={700} size={118} />
          </>
        }
      />
    </MBlur>
    </AbsoluteFill>
  );
};

/* ---------- A5: she jumps at the lens, the camera cranes up to top-down; the calendar is the floor ---------- */
const A5_FROM = C(15);
const A5_RATE = (C(105) - C(15)) / LEN.a5;
const n5 = (f: number) => (A5_FROM + A5_RATE * f) / 1.2; // local frame → source frame
const SPAN: [number, number][] = [[75, 900], [80, 876], [90, 730], [100, 584], [110, 495], [120, 480]]; // her arm span, measured
const span = (n: number) => interpolate(n, SPAN.map((s) => s[0]), SPAN.map((s) => s[1]), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const A5_CENTRE = {x: 955, y: 520};
const A5: React.FC = () => {
  const f = useCurrentFrame();
  const n = n5(f);
  const k = span(n) / 450;
  const show = ip(n, [72, 84], [0, 1]);
  const mid = show > 0 ? (
    <AbsoluteFill style={{mixBlendMode: 'multiply', opacity: show}}>
      <div style={{position: 'absolute', left: A5_CENTRE.x, top: A5_CENTRE.y, transformOrigin: '0 0', transform: `scale(${k})`}}>
        <Calendar f={Math.max(0, f - 32)} />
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
          <Lab lines={['Scheduled.', '14 days.']} ats={[30, 32]} out={LEN.a5 - 3} y={90} />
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
const A6: React.FC = () => {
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
      <Lab lines={['Live.']} ats={[X.a6 + 3]} out={LEN.a6 - 10} y={760} size={170} />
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
const RepliesIn: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Replies />
      <AbsoluteFill style={{background: '#fff', opacity: ip(f, [0, 8], [1, 0], OUT)}} />
    </AbsoluteFill>
  );
};
const PhoneIn: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{opacity: ip(f, [0, X.phone], [0, 1], INOUT)}}>
      <Phone10 />
      {/* a warm morning light washes over the dissolve */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 70% 30%, rgba(255,214,160,.9), rgba(255,190,120,0) 70%)', mixBlendMode: 'screen', opacity: ip(f, [0, 6, X.phone + 10], [0, 0.6, 0])}} />
    </AbsoluteFill>
  );
};
export const Video15: React.FC = () => (
  <AbsoluteFill style={{background: PAGE}}>
    <S name="1 Intro" t={T.t.intro}><IntroStretch tm={TM12} view={IntroView} /></S>
    <S name="2 Composer: she taps Send" t={T.t.ask}><Composer bloomMax={0.7} /></S>
    <S name="A1 sprint at the lens: brand" t={T.t.a1}><A1 /></S>
    {/* overlaps: each incoming shot sits under the outgoing one while it whips or drops away */}
    <S name="A4 spin: stories, reels" t={T.t.a4}><A4 /></S>
    <S name="A3 knee slide: shots" t={T.t.a3}><A3 /></S>
    <S name="A2 leap: brand pulled" t={T.t.a2}><A2 /></S>
    <S name="A6 jump: live" t={T.t.a6}><A6 /></S>
    <S name="A5 crane: calendar" t={T.t.a5}><A5 /></S>
    <S name="Replies (out of the flare)" t={T.t.replies}><RepliesIn /></S>
    <S name="Morning phone (warm dissolve)" t={T.t.phone}><PhoneIn /></S>
    <S name="End card (on the final hit)" t={T.t.end}>
      <Sequence from={-4} layout="none"><End10 /></Sequence>
    </S>
    <Audio src={staticFile('audio/music.mp3')} trimBefore={MUSIC_FROM} volume={(f) => 0.55 * interpolate(f, [0, 3], [0.4, 1], {extrapolateRight: 'clamp'})} />
    <SFX t={T.t} send={SEND} shatter={SHATTER} ads={A3_ADS.map((a) => a.at)} skid={21} />
  </AbsoluteFill>
);
