/* Cut v11 = production.md "Script v8b" (faster, music, she runs, spins and jumps, a flash-forward cold open), built on
 * cut v10 = "Script v8": she walks into ALFA, and ALFA does the job around her, at full scale, in fast
 * motion. Night: she sends one line → Send opens into a door of light → she walks into ALFA's lavender space (C1):
 * her website flies at her and breaks into her Brand Kit; flashes leave finished ads in the air → stories and reels
 * rise around her (C3) → the camera cranes up (C2): the floor is a 14-day calendar and posts drop into the days →
 * she taps (C3): the posts go live; comments come in with ALFA's drafted replies → morning, her phone → end card.
 * She is cut out with a local matte (scripts/matte.mjs → *-fg.webm), so the graphics sit between the set and her.
 * Labels: Archivo caps in ink, the last line in the accent; light palette from brand.md. Local frames at 30 fps. */
import React from 'react';
import {AbsoluteFill, Audio, Freeze, Img, interpolate, OffthreadVideo, random, Sequence, spring, staticFile, useCurrentFrame} from 'remotion';

import {quadMatrix, Still} from './kit';
import {cond, IN, INOUT, ip, OUT} from './lib';
import {Ask, askSend} from './scenes';
import {IntroStretch, t1Frame, Tm} from './IntroLight';

const INK = '#1C1824';
const ACCENT = '#8738F5';
const LAVC = '#D9C1FB';
const PAGE = '#F5F5FA';
const OUTFIT = 'Outfit, sans-serif';
const SPR = {mass: 0.6, stiffness: 140, damping: 12};
export const sp = (f: number) => spring({frame: f, fps: 30, config: SPR});

/* ---------- timeline: on the music's beat grid (123 BPM: one beat = 14.63 frames; music.mp3 from 11.754 s puts a
 * beat on frame 0 and its final hit at frame 424, where the end card cuts in) ---------- */
const BEAT = (60 / 123) * 30;
const MUSIC_FROM = Math.round(11.754 * 30) + 4; // +4: measured on the v11 mix, the beats sat 4 frames after the cuts
const LINE10 = 'Launch my brand: sahar.studio';
const SEND10 = askSend(LINE10);
const ASK_K = 2;
const TM11: Tm = {len: 29, breathe: [3, 10], win: [10, 15], push: [13, 28], stagger: 1, by: [3, 9], r1: 4, t1From: 46};
const T1_LEN = (() => {
  let n = 0;
  while (46 + t1Frame(TM11.len + n, TM11.len, TM11.r1) < 155) n++;
  return n + 1;
})();
const X = {t1Ask: 6, phone: 4};
const LEN = {cold: 29, title: TM11.len, t1: T1_LEN, ask: 29 + X.t1Ask, walk: 88, stories: 29, crane: 59, live: 37, replies: 37, phone: 57 + X.phone, end: 45};
type Key = keyof typeof LEN;
const T = (() => {
  const t = {} as Record<Key, [number, number]>;
  let c = 0;
  const put = (k: Key, overlap = 0) => {
    c -= overlap;
    t[k] = [c, c + LEN[k]];
    c += LEN[k];
  };
  put('cold');
  put('title');
  put('t1');
  put('ask', X.t1Ask);
  put('walk');
  put('stories');
  put('crane');
  put('live');
  put('replies');
  put('phone', X.phone);
  put('end');
  return {t, total: c};
})();
export const DURATION11 = T.total;

/* ---------- pieces ---------- */
/** A Magi clip (25 fps) and its matte, in step. `from` and `rate` in composition frames. */
export const Plate: React.FC<{src: string; from?: number; rate?: number; fg?: boolean}> = ({src, from = 0, rate = 1, fg}) => (
  <OffthreadVideo
    src={staticFile(fg ? src.replace('-clip.mp4', '-fg.webm') : src)}
    muted
    transparent={fg}
    trimBefore={from}
    playbackRate={rate}
    style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}}
  />
);

/** The light ALFA page (brand.md): #F5F5FA, slow lavender and a little blue light. */
export const LightBg: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{background: PAGE}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 55% at ${30 + 6 * Math.sin(0.9 * t)}% ${35 + 5 * Math.cos(0.7 * t)}%, rgba(217,193,251,.85), rgba(217,193,251,0) 70%)`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 50% at ${76 + 5 * Math.cos(0.8 * t)}% ${70 + 4 * Math.sin(0.6 * t)}%, rgba(191,217,255,.6), rgba(191,217,255,0) 70%)`}} />
    </AbsoluteFill>
  );
};

/** One label per beat: Archivo caps in ink, the last line in the accent; lines rise out of a mask, exit 0.2 s ease-in. */
export const Label10: React.FC<{lines: string[]; at: number; out: number; x?: number; y: number; size?: number; align?: 'left' | 'right'}> = ({lines, at, out, x = 110, y, size = 132, align = 'left'}) => {
  const f = useCurrentFrame();
  const ex = ip(f, [out, out + 6], [0, 1], IN);
  if (f < at || ex >= 1) return null;
  return (
    <div style={{position: 'absolute', [align]: x, top: y, textAlign: align, opacity: 1 - ex, translate: `0 ${-24 * ex}px`}}>
      {lines.map((l, i) => {
        const p = sp(f - at - i * 1.5);
        return (
          <div key={i} style={{overflow: 'hidden', paddingBottom: size * 0.04}}>
            <div style={{...cond(820, 68), fontSize: size, lineHeight: 0.92, letterSpacing: size * 0.01, textTransform: 'uppercase', whiteSpace: 'pre', color: i === lines.length - 1 ? ACCENT : INK, translate: `0 ${(1 - p) * 105}%`}}>{l}</div>
          </div>
        );
      })}
    </div>
  );
};

/** A soft page-coloured pool behind a label, so ink reads over busy picture. */
export const Scrim: React.FC<{side?: 'left' | 'right'; o?: number}> = ({side = 'left', o = 1}) => (
  <AbsoluteFill style={{opacity: o, background: `linear-gradient(${side === 'left' ? 90 : 270}deg, rgba(245,245,250,.9) 0%, rgba(245,245,250,.6) 26%, rgba(245,245,250,0) 46%)`}} />
);

export const Photo: React.FC<{src: string; style?: React.CSSProperties}> = ({src, style}) => <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block', ...style}} />;
export const card: React.CSSProperties = {position: 'absolute', background: '#fff', borderRadius: 18, overflow: 'hidden', boxShadow: '0 30px 60px -20px rgba(40,20,80,.35), 0 0 0 1px rgba(28,24,36,.06)'};

/* ---------- 2. T1 (reused, the v9 speed) ---------- */
const T1After: React.FC = () => {
  const f = useCurrentFrame();
  return <Still src="t1-clip.mp4" frame={Math.min(155, Math.round(46 + t1Frame(f + TM11.len, TM11.len, TM11.r1)))} style={{width: 1920, height: 1080, objectFit: 'cover'}} />;
};

/* ---------- 3. the composer: her line, Send, and Send opens into a door of light ---------- */
const SEND_AT = {x: 1250, y: 584}; // Send on screen at the end of Ask (calm move)
const Ask10: React.FC = () => {
  const f = useCurrentFrame();
  const send = SEND10 / ASK_K; // local frame of Send
  const door = ip(f, [send + 1, LEN.ask - 1], [0, 1], INOUT);
  const w = 52 + (2200 - 52) * door;
  const h = 52 + (1400 - 52) * door;
  const x = SEND_AT.x + (960 - SEND_AT.x) * door;
  const y = SEND_AT.y + (540 - SEND_AT.y) * door;
  return (
    <AbsoluteFill style={{opacity: ip(f, [0, X.t1Ask], [0, 1])}}>
      <Freeze frame={f * ASK_K}>
        <Ask intro={22} calm line={LINE10} />
      </Freeze>
      {door > 0 ? (
        <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: 26 + 60 * door, background: PAGE, boxShadow: `0 0 ${60 + 140 * door}px ${20 + 60 * door}px rgba(217,193,251,.9)`}} />
      ) : null}
    </AbsoluteFill>
  );
};

/* ---------- 4–5. C1: she walks into ALFA. Her site breaks into her Brand Kit; flashes leave finished ads ---------- */
const RUN_FROM = 12; // she breaks into a run at about 0.5 s
const WALK_RATE = (156 - RUN_FROM) / LEN.walk;
const SITE = {x: 210, y: 210, w: 640, h: 430}; // the site card's rest pose
export const KIT = {x: 1330, y: 200, w: 470, h: 600};
export const SWATCH = ['#C9A25E', '#F3EBDD', '#2F4A3A', '#1C1824'];
export type Item = {kind: 'logo' | 'swatch' | 'font' | 'product'; v: string; from: [number, number, number, number]; to: [number, number, number, number]};
const ITEMS: Item[] = [
  {kind: 'logo', v: 'SAHAR', from: [SITE.x + 28, SITE.y + 58, 170, 40], to: [KIT.x + 30, KIT.y + 92, 200, 48]},
  ...SWATCH.map((c, i): Item => ({kind: 'swatch', v: c, from: [SITE.x + 440 + i * 44, SITE.y + 360, 34, 34], to: [KIT.x + 30 + i * 84, KIT.y + 196, 64, 64]})),
  {kind: 'font', v: 'Display', from: [SITE.x + 30, SITE.y + 190, 200, 60], to: [KIT.x + 30, KIT.y + 300, 196, 84]},
  {kind: 'font', v: 'Body', from: [SITE.x + 30, SITE.y + 262, 150, 30], to: [KIT.x + 244, KIT.y + 300, 196, 84]},
  {kind: 'product', v: 'ad1.jpg', from: [SITE.x + 330, SITE.y + 110, 140, 180], to: [KIT.x + 30, KIT.y + 420, 128, 150]},
  {kind: 'product', v: 'ad3.jpg', from: [SITE.x + 480, SITE.y + 110, 140, 180], to: [KIT.x + 171, KIT.y + 420, 128, 150]},
  {kind: 'product', v: 'ad4.jpg', from: [SITE.x + 30, SITE.y + 320, 120, 90], to: [KIT.x + 312, KIT.y + 420, 128, 150]},
];
export const SiteCard: React.FC = () => (
  <div style={{...card, left: 0, top: 0, width: SITE.w, height: SITE.h, fontFamily: OUTFIT}}>
    <div style={{height: 40, background: '#F1EEF6', display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px'}}>
      {[0, 1, 2].map((i) => <div key={i} style={{width: 11, height: 11, borderRadius: '50%', background: '#D8D2E2'}} />)}
      <div style={{marginLeft: 14, flex: 1, height: 24, borderRadius: 12, background: '#fff', fontSize: 15, fontWeight: 600, color: '#6b6478', display: 'flex', alignItems: 'center', paddingLeft: 14}}>sahar.studio</div>
    </div>
    <div style={{padding: '14px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <div style={{fontSize: 32, fontWeight: 800, letterSpacing: 9, color: '#2F4A3A'}}>SAHAR</div>
      <div style={{display: 'flex', gap: 18, fontSize: 15, fontWeight: 600, color: '#7a7286'}}><span>Rings</span><span>Necklaces</span><span>Gifts</span></div>
    </div>
    <div style={{position: 'absolute', left: 30, top: 190, fontSize: 52, fontWeight: 800, lineHeight: 1, color: INK}}>Handmade<br />gold.</div>
    <div style={{position: 'absolute', left: 30, top: 300, fontSize: 16, fontWeight: 500, color: '#7a7286'}}>Made in our studio.</div>
    <div style={{position: 'absolute', left: 330, top: 110, width: 140, height: 180, borderRadius: 10, overflow: 'hidden'}}><Photo src="ad1.jpg" /></div>
    <div style={{position: 'absolute', left: 480, top: 110, width: 140, height: 180, borderRadius: 10, overflow: 'hidden'}}><Photo src="ad3.jpg" /></div>
    <div style={{position: 'absolute', left: 30, top: 320, width: 120, height: 90, borderRadius: 10, overflow: 'hidden'}}><Photo src="ad4.jpg" /></div>
    <div style={{position: 'absolute', left: 440, top: 360, display: 'flex', gap: 10}}>{SWATCH.map((c) => <div key={c} style={{width: 34, height: 34, borderRadius: '50%', background: c, boxShadow: '0 0 0 1px rgba(0,0,0,.08)'}} />)}</div>
  </div>
);
export const ItemView: React.FC<{it: Item; w: number; h: number}> = ({it, w, h}) => {
  if (it.kind === 'swatch') return <div style={{width: w, height: h, borderRadius: '50%', background: it.v, boxShadow: '0 6px 16px -6px rgba(0,0,0,.35), 0 0 0 1px rgba(0,0,0,.06)'}} />;
  if (it.kind === 'product') return <div style={{width: w, height: h, borderRadius: 12, overflow: 'hidden', boxShadow: '0 10px 24px -10px rgba(40,20,80,.45)'}}><Photo src={it.v} /></div>;
  if (it.kind === 'logo') return <div style={{width: w, height: h, fontFamily: OUTFIT, fontSize: h * 0.8, fontWeight: 800, letterSpacing: h * 0.22, color: '#2F4A3A', lineHeight: `${h}px`}}>SAHAR</div>;
  return (
    <div style={{width: w, height: h, borderRadius: 12, background: '#F6F3FA', display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px', boxSizing: 'border-box', fontFamily: OUTFIT}}>
      <div style={{fontSize: h * 0.5, fontWeight: it.v === 'Display' ? 800 : 500, color: INK}}>Aa</div>
      <div style={{fontSize: 17, fontWeight: 600, color: '#7a7286'}}>{it.v}</div>
    </div>
  );
};
const BRAND = {in: [0, 12] as [number, number], burst: 17, land: 32, pass: [36, 48] as [number, number]};
const BrandPull: React.FC = () => {
  const f = useCurrentFrame();
  // the site comes at her out of the depth on the left, holds, and breaks apart
  const cin = ip(f, BRAND.in, [0, 1], OUT);
  const siteZ = -1600 * (1 - cin);
  const siteO = ip(f, [BRAND.burst, BRAND.burst + 3], [1, 0]);
  const kitP = sp(f - BRAND.burst + 2);
  // then we walk on past it all: everything drifts out of frame and grows (it's behind us)
  const pass = ip(f, BRAND.pass, [0, 1], IN);
  const passL = {translate: `${-700 * pass}px ${-80 * pass}px`, scale: String(1 + 0.5 * pass)};
  const passR = {translate: `${700 * pass}px ${-80 * pass}px`, scale: String(1 + 0.5 * pass)};
  if (f < BRAND.in[0] || pass >= 1) return null;
  return (
    <AbsoluteFill style={{perspective: 1100}}>
      {siteO > 0 ? (
        <div style={{position: 'absolute', left: SITE.x, top: SITE.y, transformOrigin: `${SITE.w / 2}px ${SITE.h / 2}px`, transform: `translate3d(${-260 * (1 - cin)}px, ${-40 * (1 - cin)}px, ${siteZ}px) rotateY(${22 * (1 - cin) + 8}deg)`, opacity: siteO * cin}}>
          <SiteCard />
        </div>
      ) : null}
      <AbsoluteFill style={passR}>
        <div style={{...card, left: KIT.x, top: KIT.y, width: KIT.w, height: KIT.h, opacity: Math.min(1, kitP * 1.4), transform: `translateY(${(1 - kitP) * 40}px) rotateY(-8deg)`, fontFamily: OUTFIT}}>
          <div style={{padding: '24px 30px 0', fontSize: 22, fontWeight: 700, color: '#7a7286', letterSpacing: 1}}>Brand Kit · sahar.studio</div>
          <div style={{position: 'absolute', left: 30, top: 168, fontSize: 15, fontWeight: 700, color: '#a39cae', letterSpacing: 2}}>COLOURS</div>
          <div style={{position: 'absolute', left: 30, top: 272, fontSize: 15, fontWeight: 700, color: '#a39cae', letterSpacing: 2}}>FONTS</div>
          <div style={{position: 'absolute', left: 30, top: 392, fontSize: 15, fontWeight: 700, color: '#a39cae', letterSpacing: 2}}>PRODUCTS</div>
        </div>
      </AbsoluteFill>
      {f >= BRAND.burst
        ? ITEMS.map((it, i) => {
            const p = sp(f - BRAND.burst - i * 1.5);
            const [fx, fy, fw, fh] = it.from;
            const [tx, ty, tw, th] = it.to;
            const lift = Math.sin(Math.PI * Math.min(1, p)) * (80 + 30 * (i % 3));
            const spin = (random(`r${i}`) - 0.5) * 50 * (1 - Math.min(1, p));
            return (
              <AbsoluteFill key={i} style={passR}>
                <div style={{position: 'absolute', left: fx + (tx - fx) * p, top: fy + (ty - fy) * p - lift, rotate: `${spin}deg`}}>
                  <ItemView it={it} w={fw + (tw - fw) * p} h={fh + (th - fh) * p} />
                </div>
              </AbsoluteFill>
            );
          })
        : null}
      {/* shards of the site's frame, flying off as it breaks */}
      {f >= BRAND.burst && f < BRAND.burst + 16
        ? Array.from({length: 14}, (_, i) => {
            const t = (f - BRAND.burst) / 16;
            const a = random(`a${i}`) * Math.PI * 2;
            const d = 200 + 500 * random(`d${i}`);
            return (
              <AbsoluteFill key={`s${i}`} style={passL}>
                <div style={{position: 'absolute', left: SITE.x + SITE.w / 2 + Math.cos(a) * d * t - 30, top: SITE.y + SITE.h / 2 + Math.sin(a) * d * t - 20, width: 40 + 50 * random(`w${i}`), height: 26 + 40 * random(`h${i}`), borderRadius: 6, background: '#fff', boxShadow: '0 10px 20px -8px rgba(40,20,80,.3)', opacity: 1 - t, rotate: `${(random(`q${i}`) - 0.5) * 300 * t}deg`}} />
              </AbsoluteFill>
            );
          })
        : null}
    </AbsoluteFill>
  );
};

/* flashes leave finished ads in the air; we walk on, so they slide outward and grow */
const SHOTS = [
  {src: 'ad1.jpg', x: 300, y: 150, at: 40, r: -5},
  {src: 'ad2.jpg', x: 1480, y: 130, at: 44, r: 4},
  {src: 'ad3.jpg', x: 1540, y: 560, at: 48, r: -3},
  {src: 'ad4.jpg', x: 470, y: 470, at: 52, r: 5},
];
const AD = {w: 250, h: 333};
const Shots: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      {SHOTS.map((s, i) => {
        if (f < s.at - 2) return null;
        const p = sp(f - s.at);
        const age = f - s.at;
        const k = 1 + 0.02 * age;
        const cx = 960 + (s.x + AD.w / 2 - 960) * k;
        const cy = 520 + (s.y + AD.h / 2 - 520) * k;
        const flash = ip(f, [s.at - 2, s.at, s.at + 7], [0, 1, 0]);
        return (
          <React.Fragment key={i}>
            <div style={{...card, borderRadius: 8, border: '7px solid #fff', left: cx - (AD.w * k) / 2, top: cy - (AD.h * k) / 2, width: AD.w * k, height: AD.h * k, rotate: `${s.r * (2 - p)}deg`, scale: String(0.55 + 0.45 * p), opacity: Math.min(1, p * 2)}}>
              <Photo src={s.src} />
              <AbsoluteFill style={{background: '#fff', opacity: ip(age, [0, 6], [1, 0])}} />
            </div>
            {/* the flash: a soft white bloom and one thin lavender ring, at the card */}
            {flash > 0 ? (
              <>
                <div style={{position: 'absolute', left: cx - 260, top: cy - 260, width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,.7) 30%, rgba(255,255,255,0) 70%)', opacity: flash}} />
                <div style={{position: 'absolute', left: cx - 40 - 160 * (1 - flash), top: cy - 40 - 160 * (1 - flash), width: 80 + 320 * (1 - flash), height: 80 + 320 * (1 - flash), borderRadius: '50%', boxShadow: `0 0 0 3px rgba(135,56,245,${0.6 * flash})`}} />
              </>
            ) : null}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

export const Walk: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: PAGE}}>
      <Plate src="run-clip.mp4" from={RUN_FROM} rate={WALK_RATE} />
      <BrandPull />
      <Shots />
      <Plate src="run-clip.mp4" from={RUN_FROM} rate={WALK_RATE} fg />
      <Label10 lines={['Brand,', 'pulled.']} at={2} out={34} y={720} />
      <Label10 lines={['Shots.']} at={40} out={LEN.walk - 3} y={830} />
      {/* out of the door of light */}
      <AbsoluteFill style={{background: PAGE, opacity: ip(f, [0, 8], [1, 0], OUT)}} />
    </AbsoluteFill>
  );
};

/* ---------- 6. C3 (first half): stories and reels rise around her ---------- */
const TAP_RATE_A = 1.35;
export const STORY = {w: 270, h: 480};
export const STORIES = [
  {src: 'ad2.jpg', x: 560, y: 250, d: 4, ry: 14},
  {src: 'reel', x: 1290, y: 180, d: 0, ry: -12},
  {src: 'ad1.jpg', x: 1600, y: 330, d: 3, ry: -18},
  {src: 'ad4.jpg', x: 1030, y: 440, d: 6, ry: -8},
];
export const StoryFrame: React.FC<{src: string; f: number}> = ({src, f}) => (
  <div style={{...card, borderRadius: 22, width: STORY.w, height: STORY.h}}>
    {src === 'reel' ? <OffthreadVideo src={staticFile('reel-clip.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <Photo src={src} />}
    <div style={{position: 'absolute', left: 12, right: 12, top: 12, display: 'flex', gap: 5}}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{flex: 1, height: 4, borderRadius: 2, background: 'rgba(255,255,255,.45)', overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${i === 0 ? Math.min(100, f * 4) : 0}%`, background: '#fff'}} />
        </div>
      ))}
    </div>
    <div style={{position: 'absolute', left: 14, top: 26, display: 'flex', alignItems: 'center', gap: 8, fontFamily: OUTFIT, fontSize: 15, fontWeight: 700, color: '#fff', textShadow: '0 1px 6px rgba(0,0,0,.4)'}}>
      <div style={{width: 26, height: 26, borderRadius: '50%', background: 'linear-gradient(135deg,#e9cf9a,#a77b3f)', boxShadow: '0 0 0 2px #fff'}} />
      sahar.studio
    </div>
    <div style={{position: 'absolute', right: 14, bottom: 14, borderRadius: 10, padding: '4px 10px', fontFamily: OUTFIT, fontSize: 14, fontWeight: 800, letterSpacing: 1, color: '#fff', background: 'rgba(28,24,36,.45)'}}>{src === 'reel' ? '▶ REEL' : 'STORY'}</div>
  </div>
);
const Stories: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <LightBg />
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
      <Plate src="tap-clip.mp4" rate={TAP_RATE_A} fg />
      <Label10 lines={['Stories.', 'Reels.']} at={1} out={LEN.stories - 3} x={80} y={700} size={118} />
    </AbsoluteFill>
  );
};

/* ---------- 7. C2: the crane. The floor is a 14-day calendar; posts drop into the days ---------- */
const SPIN_FROM = 8;
const CRANE_RATE = (156 - SPIN_FROM) / LEN.crane;
const FEET = {x0: 960, y0: 690, x1: 960, y1: 520}; // her feet on the spin plate, start → end (measured)
const CAL = {cw: 250, ch: 300, cols: 7, rows: 2, me: 3}; // she stands in Thursday, week 1
const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const POSTS = ['ad1.jpg', 'reel', 'ad2.jpg', '', 'ad3.jpg', 'ad4.jpg', 'reel', 'ad2.jpg', 'ad4.jpg', 'reel', 'ad1.jpg', 'ad3.jpg', 'ad2.jpg', 'reel'];
const TIMES = ['9:00', '18:30', '12:00', '', '19:00', '10:00', '20:00', '9:30', '13:00', '18:00', '9:00', '17:30', '11:00', '19:30'];
const KIND = ['Post', 'Reel', 'Story', '', 'Post', 'Story', 'Reel', 'Post', 'Story', 'Reel', 'Post', 'Story', 'Post', 'Reel'];
export const Calendar: React.FC<{f: number}> = ({f}) => {
  const W = CAL.cw * CAL.cols;
  const H = CAL.ch * CAL.rows;
  return (
    <div style={{position: 'absolute', left: -(CAL.me + 0.5) * CAL.cw, top: -0.62 * CAL.ch, width: W, height: H, fontFamily: OUTFIT}}>
      {Array.from({length: CAL.cols * CAL.rows}, (_, i) => {
        const c = i % CAL.cols;
        const r = Math.floor(i / CAL.cols);
        const me = i === CAL.me;
        const order = [5, 2, 9, 0, 6, 11, 3, 12, 1, 7, 13, 4, 10, 8][i];
        const p = sp(f - 4 - order * 1.3);
        const src = POSTS[i];
        return (
          <div key={i} style={{position: 'absolute', left: c * CAL.cw, top: r * CAL.ch, width: CAL.cw, height: CAL.ch, boxSizing: 'border-box', border: '1.5px solid rgba(28,24,36,.14)', background: me ? 'rgba(135,56,245,.08)' : 'transparent'}}>
            <div style={{position: 'absolute', left: 14, top: 10, fontSize: 20, fontWeight: 800, letterSpacing: 2, color: me ? ACCENT : 'rgba(28,24,36,.55)'}}>{DAYS[c]} {String(8 + i).padStart(2, '0')}</div>
            {src && f > 2 + order * 1.3 ? (
              <div style={{position: 'absolute', left: 34, top: 48, width: CAL.cw - 68, height: CAL.ch - 96, borderRadius: 10, overflow: 'hidden', background: '#fff', boxShadow: `0 ${18 * (1 - p) + 6}px ${30 * (1 - p) + 12}px -8px rgba(40,20,80,${0.25 + 0.25 * (1 - p)})`, scale: String(1 + 0.35 * (1 - p)), opacity: Math.min(1, p * 2)}}>
                {src === 'reel' ? <Freeze frame={60}><OffthreadVideo src={staticFile('reel-clip.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Freeze> : <Photo src={src} />}
              </div>
            ) : null}
            {src && p > 0.5 ? (
              <div style={{position: 'absolute', left: 14, bottom: 10, display: 'flex', gap: 6, opacity: ip(p, [0.5, 1], [0, 1])}}>
                <div style={{borderRadius: 8, padding: '3px 9px', fontSize: 16, fontWeight: 800, color: '#fff', background: ACCENT}}>{TIMES[i]}</div>
                <div style={{borderRadius: 8, padding: '3px 9px', fontSize: 16, fontWeight: 700, color: INK, background: 'rgba(28,24,36,.08)'}}>{KIND[i]}</div>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
export const Crane: React.FC = () => {
  const f = useCurrentFrame();
  const u = ip(f, [0, LEN.crane], [0, 1], INOUT);
  const s = 1.0 + (0.64 - 1.0) * u; // the floor recedes as the camera rises
  const tilt = 32 * (1 - u); // the plate starts at a high angle and ends top-down
  const fx = FEET.x0 + (FEET.x1 - FEET.x0) * u;
  const fy = FEET.y0 + (FEET.y1 - FEET.y0) * u;
  return (
    <AbsoluteFill style={{background: PAGE}}>
      <Plate src="spin-clip.mp4" from={SPIN_FROM} rate={CRANE_RATE} />
      <AbsoluteFill style={{mixBlendMode: 'multiply', perspective: 1400, perspectiveOrigin: `${fx}px ${fy - 300}px`}}>
        <div style={{position: 'absolute', left: fx, top: fy, transformOrigin: '0 0', transform: `rotateX(${tilt}deg) scale(${s})`}}>
          <Calendar f={f} />
        </div>
      </AbsoluteFill>
      <Plate src="spin-clip.mp4" from={SPIN_FROM} rate={CRANE_RATE} fg />
      <Scrim o={0.9} />
      <Label10 lines={['Scheduled.', '14 days.']} at={4} out={LEN.crane - 3} y={90} />
    </AbsoluteFill>
  );
};

/* ---------- 8. C5: she jumps for joy as the posts go live ---------- */
const JUMP_FROM = 80; // the second jump peaks at about 105
const JUMP_RATE = 1.2;
export const LIVE_POSTS = ['ad3.jpg', 'ad1.jpg', 'ad2.jpg', 'ad4.jpg', 'ad3.jpg', 'ad1.jpg'];
const Live: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: PAGE}}>
      <Plate src="jump-clip.mp4" from={JUMP_FROM} rate={JUMP_RATE} />
      {/* the posts lift off the floor around her and shoot up out of frame */}
      {LIVE_POSTS.map((src, i) => {
        const t0 = 2 + i * 2;
        if (f < t0) return null;
        const p = ip(f, [t0, t0 + 16], [0, 1], IN);
        const x = [560, 1240, 360, 1460, 1080, 700][i];
        const y0 = [900, 860, 1000, 960, 1080, 1120][i];
        return (
          <div key={i} style={{...card, borderRadius: 10, border: '5px solid #fff', left: x, top: y0 - 1600 * p, width: 190, height: 250, rotate: `${(i % 2 ? 1 : -1) * 5}deg`, filter: p > 0.25 ? `blur(${(p - 0.25) * 10}px)` : undefined}}>
            <Photo src={src} />
            <div style={{position: 'absolute', left: 8, top: 8, borderRadius: 8, padding: '3px 9px', fontFamily: OUTFIT, fontSize: 15, fontWeight: 800, color: '#fff', background: ACCENT}}>● LIVE</div>
          </div>
        );
      })}
      <Plate src="jump-clip.mp4" from={JUMP_FROM} rate={JUMP_RATE} fg />
      <Label10 lines={['Live.']} at={3} out={LEN.live - 3} y={760} size={170} />
    </AbsoluteFill>
  );
};

/* ---------- 9. C3 (end): comments come in with ALFA's drafted replies; her smile ---------- */
const REPLY_FROM = 100;
const REPLY_RATE = (156 - REPLY_FROM) / LEN.replies;
const REPLIES = [
  {h: '@layla.m', c: 'Is the crescent solid gold?', r: '18k solid gold, handmade in our studio.'},
  {h: '@nour_k', c: 'Do you ship to Amman?', r: 'Yes, in 3–5 days. Free over 100 JD.'},
  {h: '@dana.r', c: 'Perfect gift. Sizes?', r: 'Sizes 5–9. Want me to hold one?'},
];
/** label: the two label lines (v17's script: «Drafts your / replies.»). */
export const Replies: React.FC<{label?: string[]}> = ({label = ['Replies,', 'drafted.']}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <LightBg />
      <Plate src="tap-clip.mp4" from={REPLY_FROM} rate={REPLY_RATE} fg />
      {REPLIES.map((it, i) => {
        const at = i * 4;
        const p = sp(f - at);
        const rp = sp(f - at - 5);
        if (f < at) return null;
        return (
          <div key={i} style={{position: 'absolute', left: 1250, top: 90 + i * 320, width: 560, transformOrigin: '0 0', scale: '1.15', fontFamily: OUTFIT, opacity: Math.min(1, p * 1.4), translate: `${(1 - p) * 60}px 0`}}>
            <div style={{display: 'flex', gap: 12, alignItems: 'flex-start'}}>
              <div style={{width: 46, height: 46, borderRadius: '50%', flex: 'none', background: ['linear-gradient(135deg,#5a3a6a,#c98ab0)', 'linear-gradient(135deg,#7a5a3a,#d9b07a)', 'linear-gradient(135deg,#3a5a6a,#8ab0c9)'][i]}} />
              <div style={{background: '#fff', borderRadius: 18, padding: '10px 18px', boxShadow: '0 14px 30px -14px rgba(40,20,80,.35)'}}>
                <div style={{fontSize: 17, fontWeight: 700, color: '#7a7286'}}>{it.h}</div>
                <div style={{fontSize: 24, fontWeight: 600, color: INK}}>{it.c}</div>
              </div>
            </div>
            <div style={{marginLeft: 58, marginTop: 10, display: 'flex', alignItems: 'center', gap: 12, opacity: Math.min(1, rp * 1.4), translate: `0 ${(1 - rp) * 10}px`}}>
              <div style={{borderRadius: 16, padding: '10px 16px', background: '#F1E9FE', boxShadow: `inset 0 0 0 1.5px ${LAVC}`}}>
                <div style={{fontSize: 14, fontWeight: 800, color: ACCENT, letterSpacing: 1.5}}>ALFA · DRAFT REPLY</div>
                <div style={{fontSize: 21, fontWeight: 600, color: INK}}>{it.r}</div>
              </div>
              <div style={{borderRadius: 12, padding: '8px 16px', fontSize: 19, fontWeight: 800, color: '#fff', background: ACCENT}}>Send</div>
            </div>
          </div>
        );
      })}
      <Label10 lines={label} at={2} out={LEN.replies - 7} y={640} />
    </AbsoluteFill>
  );
};

/* ---------- 10. morning: her phone; the post is live ---------- */
const SCREEN: [number, number][] = [[1125, 442], [1282, 458], [1238, 790], [1068, 772]];
const SW = 420;
const SH = 890;
export const Phone10: React.FC = () => {
  const f = useCurrentFrame();
  const scroll = ip(f, [2, 12], [160, 0], OUT);
  const likes = Math.round(ip(f, [8, 44], [0, 1284], OUT));
  const reply = sp(f - 22);
  return (
    <AbsoluteFill style={{opacity: ip(f, [0, X.phone], [0, 1])}}>
      <AbsoluteFill style={{transformOrigin: '1175px 610px', scale: String(1.0 + 0.0042 * f)}}>
        <Img src={staticFile('phone.jpg')} style={{width: 1920, height: 1080, objectFit: 'cover'}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: SW, height: SH, transformOrigin: '0 0', transform: quadMatrix(SW, SH, SCREEN), overflow: 'hidden', borderRadius: 46, background: '#fff', fontFamily: OUTFIT}}>
          <div style={{translate: `0 ${scroll}px`}}>
            <div style={{height: 70}} />
            <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '8px 22px'}}>
              <div style={{width: 50, height: 50, borderRadius: '50%', padding: 3, background: `conic-gradient(${ACCENT}, #F83AAE, #FFB86B, ${ACCENT})`}}>
                <div style={{width: '100%', height: '100%', borderRadius: '50%', background: 'linear-gradient(135deg,#e9cf9a,#a77b3f)', boxShadow: '0 0 0 3px #fff'}} />
              </div>
              <div style={{fontSize: 26, fontWeight: 800, color: '#111'}}>sahar.studio</div>
            </div>
            <div style={{height: 500, position: 'relative'}}>
              <OffthreadVideo src={staticFile('reel-clip.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
            <div style={{padding: '14px 22px 4px', fontSize: 28, fontWeight: 800, color: '#111'}}>
              <span style={{color: '#e0245e'}}>♥</span> {likes.toLocaleString('en-US')} likes
            </div>
            <div style={{padding: '0 22px', fontSize: 21, color: '#333'}}><b>sahar.studio</b> The crescent. Handmade in our studio.</div>
            <div style={{margin: '14px 18px', borderRadius: 16, padding: '12px 16px', background: '#F1E9FE', fontSize: 20, fontWeight: 700, color: ACCENT, opacity: reply, translate: `0 ${(1 - reply) * 16}px`}}>
              3 replies drafted by ALFA · tap to send
            </div>
          </div>
        </div>
      </AbsoluteFill>
      <Label10 lines={['By', 'morning.']} at={6} out={LEN.phone} x={110} y={90} align="right" size={120} />
    </AbsoluteFill>
  );
};

/* ---------- 11. end card: AdFlex first; works with the AI you already use ---------- */
/** cta: false keeps the button's place but hides it (v22 morphs her message into it); bg: false leaves the page to the caller. */
export const End10: React.FC<{cta?: boolean; bg?: boolean}> = ({cta = true, bg = true}) => {
  const f = useCurrentFrame();
  const a = sp(f);
  const b = sp(f - 4);
  const c = sp(f - 10);
  const d = sp(f - 15);
  const rise = (p: number) => ({opacity: Math.min(1, p * 1.5), translate: `0 ${(1 - p) * 24}px`});
  return (
    <AbsoluteFill>
      {bg ? <LightBg /> : null}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 0}}>
        <Img src={staticFile('adflex-logo.png')} style={{width: 330, ...rise(a)}} />
        <div style={{...cond(860, 72), fontSize: 120, lineHeight: 1, marginTop: 44, color: INK, textTransform: 'uppercase', letterSpacing: 1, ...rise(b)}}>
          ALFA<span style={{color: ACCENT}}>.</span>
        </div>
        <div style={{fontFamily: OUTFIT, fontWeight: 600, fontSize: 40, marginTop: 14, color: INK, ...rise(b)}}>Your marketing team, in one message.</div>
        <div style={{marginTop: 46, borderRadius: 999, padding: '18px 40px', fontFamily: OUTFIT, fontWeight: 700, fontSize: 30, color: '#fff', background: ACCENT, boxShadow: '0 18px 40px -14px rgba(135,56,245,.6)', ...rise(c), ...(cta ? {} : {opacity: 0})}}>Start at adflex.ai</div>
        <div style={{marginTop: 40, display: 'flex', alignItems: 'center', gap: 16, fontFamily: OUTFIT, fontWeight: 500, fontSize: 22, color: '#6b6478', ...rise(d)}}>
          Works with the AI you already use
          <span style={{display: 'flex', gap: 10}}>
            {['Claude', 'ChatGPT', 'MCP'].map((n) => (
              <span key={n} style={{borderRadius: 10, padding: '5px 14px', fontWeight: 700, fontSize: 20, color: INK, background: 'rgba(28,24,36,.06)'}}>{n}</span>
            ))}
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 0. flash-forward cold open: four half-beat shots from later in the film, a punch-in on each ---------- */
const HALF = BEAT / 2;
const COLD: {c: React.FC; at: number}[] = [
  {c: () => <Live />, at: 20}, // the top of her jump
  {c: () => <Crane />, at: 52}, // the calendar floor
  {c: () => <Stories />, at: 18}, // the stories round her
  {c: () => <Walk />, at: 60}, // running among her ads
];
const Cold: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: PAGE}}>
      {COLD.map(({c: C, at}, i) => {
        const a0 = Math.round(i * HALF);
        const a1 = Math.round((i + 1) * HALF);
        if (f < a0 || f >= a1) return null;
        const k = ip(f - a0, [0, a1 - a0], [1.12, 1.0], OUT);
        return (
          <AbsoluteFill key={i} style={{scale: String(k)}}>
            <Sequence from={a0 - at} layout="none">
              <C />
            </Sequence>
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------- the cut ---------- */
const S: React.FC<{name: string; t: [number, number]; children: React.ReactNode}> = ({name, t, children}) => (
  <Sequence name={name} from={t[0]} durationInFrames={t[1] - t[0]}>
    {children}
  </Sequence>
);
export const Video11: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <S name="0 Cold open" t={T.t.cold}><Cold /></S>
    <S name="1 Intro" t={T.t.title}><IntroStretch tm={TM11} /></S>
    <S name="2 T1 push → composer" t={T.t.t1}><T1After /></S>
    <S name="3 Ask → door of light" t={T.t.ask}><Ask10 /></S>
    <S name="4–5 C1b run: brand, shots" t={T.t.walk}><Walk /></S>
    <S name="6 C3a stories, reels" t={T.t.stories}><Stories /></S>
    <S name="7 C2b spin: calendar" t={T.t.crane}><Crane /></S>
    <S name="8 C5 jump: live" t={T.t.live}><Live /></S>
    <S name="9 C3 replies" t={T.t.replies}><Replies /></S>
    <S name="10 Morning phone" t={T.t.phone}><Phone10 /></S>
    <S name="11 End card (on the final hit)" t={T.t.end}><End10 /></S>
    <Audio src={staticFile('audio/music.mp3')} trimBefore={MUSIC_FROM} volume={(f) => 0.6 * interpolate(f, [0, 3], [0.4, 1], {extrapolateRight: 'clamp'})} />
  </AbsoluteFill>
);
