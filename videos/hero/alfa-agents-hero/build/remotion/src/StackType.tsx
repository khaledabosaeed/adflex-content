/* Style 5 (team pick, 2026-12-05), from Higgsfield "Mind Fuel" (0.9–3.6 s, 6.2–9.8 s):
 * tall condensed white caps stacked left, typed letter by letter (~20/s, crisp), then one accent line in pink,
 * a ~1 s hold with a slow drift, and a 3D exit: the stack tilts and the camera flies past it into the next shot. */
import {loadFont} from '@remotion/fonts';
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';

import {Cam, cond, IN, ip, MBlur, OUT} from './lib';

loadFont({family: 'Permanent Marker', url: staticFile('PermanentMarker-Regular.ttf')});

export const PINK = 'linear-gradient(90deg, #F83AAE 0%, #D453C2 100%)'; // the brand's small-sparkle gradient
const CPS = 40; // letters a second: Mind Fuel types "THE MIND / CREATES / THE REALITY." (24) in about 0.5 s

type Accent = 'brush' | 'brand';

/** Types `text` from frame `at`; returns the visible part plus a soft last letter. */
const typed = (f: number, text: string, at: number, cps = CPS) => {
  const n = (f - at) * (cps / 30);
  if (n <= 0) return null;
  const k = Math.min(text.length, Math.floor(n));
  const last = k < text.length ? text[k] : '';
  return {done: text.slice(0, k), last, a: n - Math.floor(n)};
};

export const StackType: React.FC<{
  lines: string[];
  accent?: string;
  accentStyle?: Accent;
  at: number;
  exitAt: number;
  x?: number;
  y?: number;
  size?: number;
  /** calm: a short drift left and a fade over 10 frames instead of the 3D fly-past (v7 transitions) */
  calm?: boolean;
  /** letters a second (default 40) */
  cps?: number;
}> = ({lines, accent, accentStyle = 'brush', at, exitAt, x = 150, y = 300, size = 150, calm = false, cps = CPS}) => {
  const f = useCurrentFrame();
  // 3D exit (Mind Fuel 2.5–2.6 s / 9.2–9.5 s): tilt, scale toward the lens, smear, gone in ~8 frames
  const ex = calm ? 0 : ip(f, [exitAt, exitAt + 8], [0, 1], IN);
  const exV = calm ? 0 : ex - ip(f - 1, [exitAt, exitAt + 8], [0, 1], IN);
  const calmOut = calm ? ip(f, [exitAt, exitAt + 10], [0, 1], IN) : 0;
  const drift = ip(f, [at, exitAt], [0, 1], OUT);
  let start = at;
  const starts = lines.map((l) => {
    const s = start;
    start += Math.ceil((l.length * 30) / cps) + 1;
    return s;
  });
  const accentAt = start + 2;
  const lineStyle: React.CSSProperties = {...cond(720, 62), fontSize: size, lineHeight: 0.98, letterSpacing: size * 0.035, color: '#fff', textTransform: 'uppercase', whiteSpace: 'pre', textShadow: '0 4px 24px rgba(0,0,0,.35)'};
  const accentCss: React.CSSProperties =
    accentStyle === 'brush'
      ? {fontFamily: "'Permanent Marker', cursive", fontSize: size * 0.62, lineHeight: 1.05, letterSpacing: 1, rotate: '-3deg', transformOrigin: 'left center'}
      : {...cond(900, 100), fontSize: size * 0.6, lineHeight: 1.05, letterSpacing: size * 0.02};
  const renderTyped = (text: string, s: number, css: React.CSSProperties, grad?: string) => {
    const t = typed(f, text, s, cps);
    if (!t) return <div style={{...css, opacity: 0}}>{text}</div>;
    const paint: React.CSSProperties = grad ? {background: grad, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', textShadow: 'none', filter: 'drop-shadow(0 4px 18px rgba(248,58,174,.35))'} : {};
    return (
      <div style={{...css, ...paint}}>
        {t.done}
        <span style={{opacity: t.a}}>{t.last}</span>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, perspective: 1100, perspectiveOrigin: `${x + 300}px ${y + 200}px`}}>
      <MBlur id={`stack${at}`} x={exV * 260} y={exV * 60}>
        <div
          style={{
            position: 'absolute',
            left: x,
            top: y,
            transformOrigin: `${300}px ${200}px`,
            transform: `translate3d(${-14 * drift + 380 * ex - 40 * calmOut}px, ${-6 * drift - 140 * ex}px, ${900 * ex * ex}px) rotateY(${-6 * drift + 38 * ex}deg) rotateZ(${-1.5 * drift - 9 * ex}deg) rotateX(${12 * ex}deg)`,
            opacity: calm ? 1 - calmOut : 1 - ip(f, [exitAt + 5, exitAt + 8], [0, 1]),
          }}
        >
          {lines.map((l, i) => (
            <React.Fragment key={i}>{renderTyped(l, starts[i], lineStyle)}</React.Fragment>
          ))}
          {accent ? <div style={{marginTop: size * 0.08}}>{renderTyped(accent, accentAt, {...accentCss, textTransform: 'uppercase', whiteSpace: 'pre'}, PINK)}</div> : null}
        </div>
      </MBlur>
    </div>
  );
};

/* ---------- preview: two beats, the empty desk then her bench, joined by the fly-past exit ---------- */
export const STACK_LEN = 138;
const CUT = 68;
const Beat: React.FC<{accentStyle: Accent}> = ({accentStyle}) => {
  const f = useCurrentFrame();
  const kick = (a: number) => (f >= a ? 0.05 * Math.exp(-(f - a) / 5) : 0);
  const rush = (a: number) => ip(f, [a, a + 8], [0, 1], IN);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {f < CUT ? (
        <Cam s={1.1 + 0.0025 * f + kick(0) + 0.25 * rush(CUT - 8) ** 2} blur={rush(CUT - 8) * 10} ox={1250} oy={560}>
          <OffthreadVideo src={staticFile('leave-clip.mp4')} muted trimBefore={96} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </Cam>
      ) : (
        <Sequence from={CUT}>
          <Cam s={1.12 + 0.0022 * (f - CUT) + kick(CUT)} ox={1500} oy={420}>
            <OffthreadVideo src={staticFile('bench-clip.mp4')} muted trimBefore={84} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </Cam>
        </Sequence>
      )}
      {/* a dark pool on the left keeps white type readable */}
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,3,12,.72) 0%, rgba(5,3,12,.35) 38%, rgba(5,3,12,0) 60%)'}} />
      <StackType lines={['Reading', 'your', 'competitors.']} accent="while you're away." accentStyle={accentStyle} at={4} exitAt={CUT - 8} y={250} />
      <Sequence from={CUT}>
        <StackType lines={['You do', 'the craft.']} accent="ALFA does the rest." accentStyle={accentStyle} at={4} exitAt={STACK_LEN - CUT - 8} y={170} />
      </Sequence>
    </AbsoluteFill>
  );
};
export const Preview5a: React.FC = () => <Beat accentStyle="brush" />;
export const Preview5b: React.FC = () => <Beat accentStyle="brand" />;
