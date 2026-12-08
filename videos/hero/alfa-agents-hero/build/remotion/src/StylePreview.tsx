/* Text-style previews for the team (2026-12-05: «بدي حركة واكشن وستايل للنص افضل»).
 * The same 4 s of action in each: ALFA's job line over live footage (the empty desk, then her bench), a handheld push,
 * a whip pan between the two shots. Only the text style changes: A accent-word headline, B scramble bar, C ALFA box caption. */
import React from 'react';
import {AbsoluteFill, OffthreadVideo, random, Sequence, staticFile, useCurrentFrame} from 'remotion';

import {BoxCaption, OUTFIT, Sparkle} from './alfaType';
import {WrapText} from './WrapText';
import {Cam, cond, DISP, IN, ip, MBlur, OUT, springAt, Streaks, whipIn, whipOut} from './lib';

export const PREVIEW_LEN = 120;
const CUT = 60;
const GRAD = 'linear-gradient(90deg, #B98CFF 0%, #9848FE 45%, #6730D4 100%)';

type Beat = {a: string; b: string; job: string; sub: string};
const BEATS: Beat[] = [
  {a: 'READING YOUR', b: 'COMPETITORS', job: 'RESEARCH', sub: 'Scanning 3 competitor sites'},
  {a: 'PLANNING', b: '14 DAYS', job: 'PLAN', sub: '14 posts · 4 channels'},
];

/** The footage under every variant: empty desk (laptop working) → whip → her bench. Handheld push and a kick on each cut. */
const Footage: React.FC = () => {
  const f = useCurrentFrame();
  const shake = (k: number) => ({x: Math.sin(f / 3.1) * k + Math.sin(f / 1.7) * k * 0.4, y: Math.cos(f / 2.6) * k * 0.7});
  const out = whipOut(f, CUT - 6, 6);
  const inn = whipIn(f, CUT, 10);
  const kick = (at: number) => 0.06 * Math.exp(-Math.max(0, f - at) / 5) * (f >= at ? 1 : 0);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {f < CUT ? (
        <MBlur id="w1" x={out.blur}>
          <Cam s={1.12 + 0.0035 * f + kick(0)} x={out.x + shake(4).x} y={shake(4).y} ox={1500} oy={520}>
            <OffthreadVideo src={staticFile('leave-clip.mp4')} muted trimBefore={96} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </Cam>
        </MBlur>
      ) : (
        <MBlur id="w2" x={inn.blur}>
          <Cam s={1.1 + 0.003 * (f - CUT) + kick(CUT + 8)} x={inn.x + shake(3).x} y={shake(3).y} ox={760} oy={560}>
            <Sequence from={CUT} layout="none">
              <OffthreadVideo src={staticFile('bench-clip.mp4')} muted trimBefore={84} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </Sequence>
          </Cam>
        </MBlur>
      )}
      {/* a dark pool low left so white type reads on the footage */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 60% at 12% 92%, rgba(6,4,14,.72) 0%, rgba(6,4,14,0) 70%)'}} />
      <Streaks at={CUT - 5} dur={14} x={960} y={540} n={40} seed="pv" max={0.7} />
    </AbsoluteFill>
  );
};

/* ---------- A. accent-word headline: condensed white caps slam up, the key word lands wide in the purple gradient ---------- */
const AccentLine: React.FC<{beat: Beat; at: number; out: number}> = ({beat, at, out}) => {
  const f = useCurrentFrame();
  if (f < at || f > out) return null;
  const leave = ip(f, [out - 6, out], [0, 1], IN);
  const word = (txt: string, i: number, accent: boolean) => {
    const sp = springAt(f, at + i * 3, accent ? 14 : 11);
    const v = Math.abs(springAt(f, at + i * 3, accent ? 14 : 11) - springAt(f - 1, at + i * 3, accent ? 14 : 11));
    const pop = accent ? 1 + 0.05 * Math.sin(Math.PI * ip(f, [at + 10, at + 18], [0, 1])) : 1;
    return (
      <div style={{overflow: 'hidden', height: accent ? 180 : 150, marginBottom: -6}}>
        <div
          style={{
            ...cond(accent ? 900 : 860, accent ? 108 : 72),
            fontSize: accent ? 168 : 148,
            lineHeight: accent ? '180px' : '150px',
            letterSpacing: accent ? -4 : -2,
            textTransform: 'uppercase',
            transform: `translateY(${(1 - sp) * 105}%) scale(${pop})`,
            transformOrigin: 'left bottom',
            filter: `blur(${Math.min(14, v * 40)}px)`,
            ...(accent
              ? {background: GRAD, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', fontStyle: 'normal'}
              : {color: '#fff'}),
          }}
        >
          {txt}
        </div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', left: 96, bottom: 84, transform: `translateX(${-leave * 260}px)`, opacity: 1 - leave, filter: leave > 0 ? `blur(${leave * 18}px)` : undefined}}>
      {word(beat.a, 0, false)}
      {word(beat.b, 1, true)}
    </div>
  );
};

/* ---------- B. scramble bar: a purple bar snaps out, breaks into letters that scramble and lock; sub-line + sparkles ---------- */
const GLYPHS = 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789#/<>*';
const ScrambleTitle: React.FC<{beat: Beat; at: number; out: number}> = ({beat, at, out}) => {
  const f = useCurrentFrame() - at;
  if (f < 0 || f > out - at) return null;
  const leave = ip(f, [out - at - 6, out - at], [0, 1], IN);
  const bar = ip(f, [0, 5], [0, 1], OUT);
  const barGone = ip(f, [7, 13], [0, 1], OUT);
  const letters = beat.job.split('');
  const lockAt = (i: number) => 8 + i * 1.2;
  const sub = ip(f, [16, 24], [0, 1], OUT);
  const W = letters.length * 168;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 330, height: 420, opacity: 1 - leave, transform: `scale(${1 + leave * 0.15})`, filter: leave > 0 ? `blur(${leave * 16}px)` : undefined}}>
      {/* the bar */}
      <div style={{position: 'absolute', left: 960 - W / 2, top: 40, width: W, height: 190, borderRadius: 10, background: GRAD, transform: `scaleX(${bar})`, opacity: 1 - barGone, boxShadow: '0 0 60px 10px rgba(131,55,241,.55)'}} />
      {/* the letters */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 20, textAlign: 'center', fontFamily: DISP, fontSize: 230, lineHeight: '230px', letterSpacing: 6, color: '#fff', textShadow: '0 0 40px rgba(152,72,254,.65)'}}>
        {letters.map((ch, i) => {
          if (f < 6 + i * 0.6) return <span key={i} style={{opacity: 0}}>{ch}</span>;
          const locked = f >= lockAt(i);
          const g = locked ? ch : GLYPHS[Math.floor(random(`g${i}-${f}`) * GLYPHS.length)];
          return (
            <span key={i} style={{color: locked ? '#fff' : '#C9AEFF', opacity: locked ? 1 : 0.85, display: 'inline-block', transform: locked ? undefined : `scaleX(${random(`m${i}-${f}`) > 0.5 ? -1 : 1})`}}>
              {g}
            </span>
          );
        })}
      </div>
      {/* sub-line */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', fontFamily: OUTFIT, fontWeight: 600, fontSize: 46, color: '#fff', opacity: sub, transform: `translateY(${(1 - sub) * 18}px)`, filter: `blur(${(1 - sub) * 8}px)`}}>
        <span style={{display: 'inline-block', width: 14, height: 14, borderRadius: 7, background: '#9848FE', marginRight: 16, verticalAlign: 'middle', boxShadow: '0 0 14px 4px rgba(152,72,254,.8)'}} />
        {beat.sub}
      </div>
      {[[-1, -1], [1, -0.6], [0.9, 1]].map(([sx, sy], i) => {
        const s = springAt(f, 12 + i * 1.5, 12);
        return <Sparkle key={i} x={960 + sx * (W / 2 + 40) - 30} y={135 + sy * 120 - 30} size={22 * s * (1 + 0.1 * Math.sin(f / 3 + i))} rot={f * 2} opacity={s} />;
      })}
    </div>
  );
};

/* ---------- C. ALFA's own box caption (alfa-brand-type): white word + a gradient box that wipes open ---------- */
const BoxLine: React.FC<{beat: Beat; at: number; out: number}> = ({beat, at, out}) => (
  <Sequence from={at} durationInFrames={out - at} layout="none">
    <BoxCaption w1={beat.a.charAt(0) + beat.a.slice(1).toLowerCase()} w2={beat.b.charAt(0) + beat.b.slice(1).toLowerCase()} at={0} out={(out - at) / 30} size={118} y={720} anchor="l" x={110} />
  </Sequence>
);

const Tag: React.FC<{t: string}> = ({t}) => (
  <div style={{position: 'absolute', right: 48, top: 40, fontFamily: OUTFIT, fontWeight: 700, fontSize: 30, color: 'rgba(255,255,255,.75)', letterSpacing: 3}}>{t}</div>
);

export const PreviewA: React.FC = () => (
  <AbsoluteFill>
    <Footage />
    <AccentLine beat={BEATS[0]} at={4} out={CUT - 4} />
    <AccentLine beat={BEATS[1]} at={CUT + 6} out={PREVIEW_LEN} />
    <Tag t="A · ACCENT WORD" />
  </AbsoluteFill>
);
export const PreviewB: React.FC = () => (
  <AbsoluteFill>
    <Footage />
    <ScrambleTitle beat={BEATS[0]} at={4} out={CUT - 4} />
    <ScrambleTitle beat={BEATS[1]} at={CUT + 6} out={PREVIEW_LEN} />
    <Tag t="B · SCRAMBLE BAR" />
  </AbsoluteFill>
);
export const PreviewC: React.FC = () => (
  <AbsoluteFill>
    <Footage />
    <BoxLine beat={BEATS[0]} at={4} out={CUT - 4} />
    <BoxLine beat={BEATS[1]} at={CUT + 6} out={PREVIEW_LEN + 10} />
    <Tag t="C · ALFA BOX" />
  </AbsoluteFill>
);

/* ---------- Wrapped text behind her (Script v3, move 1): reel pendant → match cut → her bench, "YOU DO / THE CRAFT." ---------- */
export const WRAP_LEN = 96;
const LEAD = 15;
const BenchLayer: React.FC<{src: string; transparent?: boolean}> = ({src, transparent}) => (
  <OffthreadVideo src={staticFile(src)} muted transparent={transparent} trimBefore={72} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
);
export const PreviewWrap: React.FC = () => {
  const f = useCurrentFrame();
  const k = f >= LEAD ? 0.05 * Math.exp(-(f - LEAD) / 5) : 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {f < LEAD ? (
        <Cam s={1.05 + 0.004 * f} ox={960} oy={620}>
          <OffthreadVideo src={staticFile('reel-clip.mp4')} muted trimBefore={60} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 64%'}} />
        </Cam>
      ) : (
        <Sequence from={LEAD}>
          <Cam s={1.06 + 0.0022 * (f - LEAD) + k} x={Math.sin(f / 3.3) * 2.5} y={Math.cos(f / 2.7) * 1.8} ox={640} oy={330}>
            <BenchLayer src="bench-clip.mp4" />
            <div style={{position: 'absolute', inset: 0, filter: 'drop-shadow(0 0 28px rgba(152,72,254,.45))'}}>
              <WrapText
                cx={590}
                size={196}
                R={640}
                tilt={-12}
                lines={[
                  {text: 'YOU DO', y: 70, from: 1, at: 3},
                  {text: 'THE CRAFT.', y: 290, from: -1, at: 7},
                ]}
                out={WRAP_LEN - LEAD}
              />
            </div>
            <BenchLayer src="bench-fg.webm" transparent />
          </Cam>
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
