/*
 * One snail ad (9:16 or 16:9). Styles: talking-head-punch (camera), accent-word-headline (hook),
 * brand captions (white Cairo ExtraBold on a #8738F5 box), hard-cut-blur-settle into the light AdFlex end card.
 * House motion rules: one spring (mass 0.6, stiffness 140, damping 12), 0.2 s ease-in exits, times in seconds.
 */
import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {UI} from './lib';
import {OUTFIT, prog, eo3, ei3} from './alfaType';
import {Ad, captions} from './data';

const INK = '#1C1824';
const PURPLE = '#8738F5';
const GEN = 'linear-gradient(90deg, #8337F1, #6730D4)';
const SPRING = {mass: 0.6, stiffness: 140, damping: 12};
const EXIT_S = 0.2;
const ANTICIP = 0.06; // graphics land 60 ms before their word

/** House spring 0→1 (overshoots ~7 %) starting at time `at` (s). */
const useSpring = (at: number) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - at * fps, fps, config: SPRING});
};
/** 1 until `out`, then a 0.2 s ease-in exit to 0. */
const exitK = (t: number, out?: number) => (out == null ? 1 : 1 - ei3(prog(t, out, out + EXIT_S)));

/* ---------- rich text: *accent*, Latin runs (digits, $, brand names) isolated in the Latin font ---------- */
const LATIN = /([0-9$][0-9$.,]*|[A-Za-z][A-Za-z.]*)/g;
const Latin: React.FC<{s: string}> = ({s}) => (
  <>
    {s.split(LATIN).map((p, i) =>
      i % 2 === 1 ? (
        <span key={i} dir="ltr" style={{unicodeBidi: 'isolate', fontFamily: OUTFIT, fontWeight: 800, fontSize: '0.92em'}}>
          {p}
        </span>
      ) : (
        <React.Fragment key={i}>{p}</React.Fragment>
      ),
    )}
  </>
);
const Rich: React.FC<{text: string; accent: (s: string, k: number) => React.ReactNode}> = ({text, accent}) => (
  <>
    {text.split('*').map((p, i) => (i % 2 === 1 ? <React.Fragment key={i}>{accent(p, i)}</React.Fragment> : <Latin key={i} s={p} />))}
  </>
);
const gradText = (s: string, k: number) => (
  <span key={k} style={{background: GEN, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', padding: '0 0.04em'}}>
    <Latin s={s} />
  </span>
);

/* ---------- footage with the virtual camera ---------- */
const Footage: React.FC<{ad: Ad; v: boolean}> = ({ad, v}) => {
  const {width: W, height: H, fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const push = 1 + 0.05 * Math.min(1, t / ad.endAt); // slow creep forward
  const punch = 1 + 0.16 * (1 - eo3(prog(t, 0, 0.45))); // opens punched in, settles in 0.45 s
  const bump = ad.bumpAt.reduce((k, b) => k * (1 + 0.07 * Math.sin(Math.PI * prog(t, b - ANTICIP, b - ANTICIP + 0.32))), 1);
  const vw = v ? Math.round((H * 1280) / 720) : W;
  const left = v ? Math.round(W / 2 - 0.45 * vw) : 0; // keep the rider and the snail's head in a 9:16 crop
  const ox = v ? W / 2 : 0.45 * W;
  const oy = H * 0.47;
  return (
    <AbsoluteFill style={{transformOrigin: `${ox}px ${oy}px`, transform: `scale(${push * punch * bump})`}}>
      <OffthreadVideo src={staticFile(ad.clip)} muted trimBefore={2} style={{position: 'absolute', left, top: 0, width: vw, height: H}} />
    </AbsoluteFill>
  );
};

/* ---------- hook headline (accent-word) ---------- */
const Hook: React.FC<{ad: Ad; v: boolean}> = ({ad, v}) => {
  const {width: W, fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const s = useSpring(-0.22); // already landing on frame 0, so a paused feed shows the line
  const k = exitK(t, ad.hook.out);
  if (k <= 0) return null;
  const size = v ? Math.min(112, Math.round(1900 / ad.hook.text.replace(/\*/g, '').length)) : 112;
  return (
    <div
      dir="rtl"
      style={{
        position: 'absolute',
        left: 0,
        width: W,
        top: v ? 230 : 120,
        whiteSpace: 'nowrap',
        textAlign: 'center',
        fontFamily: UI,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 1.15,
        color: INK,
        textShadow: '0 2px 30px rgba(255,255,255,.65)',
        opacity: Math.min(1, s * 1.4) * k,
        transform: `translateY(${(1 - s) * 0.12 * size - (1 - k) * 0.1 * size}px) scale(${0.85 + 0.15 * s})`,
        filter: s < 0.98 || k < 1 ? `blur(${(1 - Math.min(1, s)) * 8 + (1 - k) * 8}px)` : undefined,
      }}
    >
      <Rich text={ad.hook.text} accent={gradText} />
    </div>
  );
};

/* ---------- captions: white Cairo ExtraBold on the purple box ---------- */
const CapBox: React.FC<{text: string; t0: number; t1: number; cut?: boolean; v: boolean}> = ({text, t0, t1, cut, v}) => {
  const {width: W, fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const s = useSpring(t0 - ANTICIP);
  if (t < t0 - ANTICIP) return null;
  if (cut && t >= t1 - ANTICIP) return null; // the next caption takes over on the same frame
  const k = cut ? 1 : exitK(t, t1);
  if (k <= 0) return null;
  const size = v ? 66 : 54;
  const chip = (p: string, i: number) => (
    <span key={i} style={{background: '#fff', color: '#6730D4', borderRadius: 0.22 * size, padding: '0 0.22em', margin: '0 0.06em'}}>
      <Latin s={p} />
    </span>
  );
  return (
    <div style={{position: 'absolute', left: 0, width: W, top: v ? 1420 : 890, display: 'flex', justifyContent: 'center'}}>
      <div
        dir="rtl"
        style={{
          fontFamily: UI,
          fontWeight: 800,
          fontSize: size,
          lineHeight: 1.45,
          color: '#fff',
          background: PURPLE,
          borderRadius: 0.36 * size,
          padding: `${0.06 * size}px ${0.42 * size}px ${0.1 * size}px`,
          boxShadow: '0 14px 40px rgba(103,48,212,.35)',
          whiteSpace: 'nowrap',
          opacity: Math.min(1, s * 1.5) * k,
          transform: `scale(${(0.85 + 0.15 * s) * (1 - 0.06 * (1 - k))})`,
          filter: s < 0.98 ? `blur(${(1 - Math.min(1, s)) * 6}px)` : undefined,
        }}
      >
        <Rich text={text} accent={chip} />
      </div>
    </div>
  );
};

/* ---------- light AdFlex end card ---------- */
const EndCard: React.FC<{ad: Ad; v: boolean}> = ({ad, v}) => {
  const {width: W, height: H} = useVideoConfig();
  const e = 0; // springs run on the end-card Sequence's own clock
  const sLogo = useSpring(e);
  const sPrice = useSpring(e + 0.35);
  const sChips = useSpring(e + 0.7);
  const sUrl = useSpring(e + 0.9);
  const settle = (s: number, rise: number): React.CSSProperties => ({
    opacity: Math.min(1, s * 1.5),
    transform: `translateY(${(1 - s) * rise}px)`,
    filter: s < 0.98 ? `blur(${(1 - Math.min(1, s)) * 8}px)` : undefined,
  });
  const logoW = v ? 860 : 680;
  const chip: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: v ? '14px 30px' : '10px 22px',
    borderRadius: 999,
    background: '#fff',
    border: '1.5px solid rgba(156,71,255,.35)',
    fontFamily: OUTFIT,
    fontWeight: 700,
    fontSize: v ? 46 : 30,
    color: INK,
  };
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(45% 35% at 25% 20%, rgba(217,193,251,.75), transparent 70%),
          radial-gradient(50% 40% at 80% 85%, rgba(217,193,251,.6), transparent 70%), #F7F5FC`,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: v ? 56 : 40, marginTop: v ? -60 : 0}}>
        <Img src={staticFile('adflex-logo.png')} style={{width: logoW, ...settle(sLogo, 30), transform: `scale(${0.85 + 0.15 * sLogo})`}} />
        <div dir="rtl" style={{fontFamily: UI, fontWeight: 900, fontSize: v ? 108 : 72, color: INK, ...settle(sPrice, 24)}}>
          <Rich text="يبدأ من *$19* بالشهر" accent={gradText} />
        </div>
        <div dir="rtl" style={{display: 'flex', alignItems: 'center', gap: 16, ...settle(sChips, 18)}}>
          <span style={{fontFamily: UI, fontWeight: 700, fontSize: v ? 48 : 32, color: '#5b5470'}}>يشتغل مع</span>
          <span style={chip}>
            <Img src={staticFile('claude-mark.svg')} style={{width: v ? 50 : 34, height: v ? 50 : 34}} />
            Claude
          </span>
          <span style={chip}>MCP</span>
        </div>
      </div>
      <div style={{position: 'absolute', bottom: v ? 250 : 70, fontFamily: OUTFIT, fontWeight: 600, fontSize: v ? 54 : 34, color: '#6730D4', letterSpacing: 1, ...settle(sUrl, 12)}}>
        adflex.ai
      </div>
      <div style={{position: 'absolute', inset: 0, width: W, height: H, pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};

/* ---------- sound: VO, music under it, a click as the logo lands ---------- */
const Sound: React.FC<{ad: Ad}> = ({ad}) => {
  const {fps} = useVideoConfig();
  const n = Math.round(ad.dur * fps);
  return (
    <>
      <Audio src={staticFile(ad.vo)} volume={2.6} />
      <Audio
        src={staticFile('audio/music.wav')}
        volume={(f) => 0.3 * interpolate(f, [n - 0.8 * fps, n - 1], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
      />
      <Sequence from={Math.round((ad.endAt + 0.12) * fps)} durationInFrames={Math.round(0.3 * fps)} layout="none">
        <Audio src={staticFile('audio/click.wav')} volume={0.5} />
      </Sequence>
    </>
  );
};

export const AdVideo: React.FC<{ad: Ad; vertical: boolean}> = ({ad, vertical: v}) => {
  const {fps} = useVideoConfig();
  const end = Math.round(ad.endAt * fps);
  return (
    <AbsoluteFill style={{background: '#E9D9C2'}}>
      <Sequence durationInFrames={end} name="footage">
        <Footage ad={ad} v={v} />
        <Hook ad={ad} v={v} />
        {captions(ad).map((c, i) => (
          <CapBox key={i} text={c.text} t0={c.t0} t1={c.t1} cut={c.cut} v={v} />
        ))}
      </Sequence>
      <Sequence from={end} name="end card">
        <EndCard ad={ad} v={v} />
      </Sequence>
      <Sound ad={ad} />
    </AbsoluteFill>
  );
};
