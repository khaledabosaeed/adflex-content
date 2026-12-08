/* Helpers for this hero on top of lib.tsx: Still, the ALFA mark, the purple-wake typing, corner labels, the job card,
 * placeholders for shots that are not generated yet. Several are copied from videos/hero/workflow-hero (lib.tsx). */
import React from 'react';
import {AbsoluteFill, Freeze, Img, interpolateColors, OffthreadVideo, random, staticFile, useCurrentFrame} from 'remotion';

import {cond, INOUT, ip, OUT, UI} from './lib';

export const WAKE = '#8337F1'; // the Generate purple: only on ALFA's actions and results
export const LAV = '#D9C1FB';

/** One frame of a clip, held. */
export const Still: React.FC<{src: string; frame: number; style?: React.CSSProperties}> = ({src, frame, style}) => (
  <Freeze frame={frame}>
    <OffthreadVideo src={staticFile(src)} muted style={style} />
  </Freeze>
);

/** ALFA's real mark (the FE favicon) as a small glowing object. */
export const Mark: React.FC<{x: number; y: number; o?: number; s?: number}> = ({x, y, o = 1, s = 1}) => (
  <div style={{position: 'absolute', left: x - 20, top: y - 20, width: 40, height: 40, borderRadius: '50%', opacity: o, scale: String(s), background: '#17131f', boxShadow: '0 0 0 1.5px rgba(200,170,255,.9), 0 0 28px 8px rgba(131,55,241,.75), 0 0 80px 30px rgba(131,55,241,.3)'}}>
    <Img src={staticFile('alfa-mark.png')} style={{position: 'absolute', left: 7, top: 7, width: 26, height: 26}} />
  </div>
);

/** A prompt typed at `cps`; the newest letters are in the Generate purple and cool to the text colour (accent-typed-prompt). */
export const WakeType: React.FC<{text: string; at: number; cps?: number; size: number; color?: string; font?: string; style?: React.CSSProperties}> = ({
  text,
  at,
  cps = 24,
  size,
  color = '#e6e6ea',
  font = "Inter, 'Adwaita Sans', system-ui, sans-serif",
  style,
}) => {
  const f = useCurrentFrame();
  const per = 30 / cps;
  const shown = Math.floor((f - at) / per) + 1;
  return (
    <div style={{position: 'absolute', fontFamily: font, fontSize: size, whiteSpace: 'pre', ...style}}>
      {[...text].map((ch, i) => {
        const age = f - (at + i * per);
        if (age < 0) return null;
        return (
          <span key={i} style={{color: interpolateColors(age, [0, 5], ['#B98CFF', color]), textShadow: age < 5 ? `0 0 ${10 * (1 - age / 5)}px rgba(131,55,241,.9)` : undefined}}>
            {ch}
          </span>
        );
      })}
      {shown > 0 && shown <= text.length + 6 ? <span style={{display: 'inline-block', width: 2, height: size * 1.05, marginLeft: 2, verticalAlign: 'middle', background: '#cdb6ff', opacity: Math.floor(f / 8) % 2 ? 0.3 : 1}} /> : null}
    </div>
  );
};

/** One label per beat, bottom left, typed on letter by letter and erased from the end before the cut (corner-type-labels). */
export const CornerLabel: React.FC<{text: string; at: number; out?: number; per?: number; x?: number; bottom?: number; size?: number}> = ({text, at, out, per = 1.6, x = 84, bottom = 72, size = 58}) => {
  const f = useCurrentFrame();
  const shown = Math.min(text.length, Math.max(0, Math.floor((f - at) / per) + 1));
  const gone = out == null ? 0 : Math.max(0, Math.floor((f - out) / (per * 0.6)) + 1);
  const n = Math.max(0, shown - gone);
  if (f < at || n === 0) return null;
  return (
    <div style={{position: 'absolute', left: x, bottom, ...cond(860, 100), fontSize: size, letterSpacing: 1, color: '#fff', whiteSpace: 'pre', textShadow: '0 2px 18px rgba(0,0,0,.55)'}}>
      {text.slice(0, n)}
    </div>
  );
};

/** Hard cut + blur settle: the incoming content arrives blurred and a little low, and is sharp within ~0.3 s. */
export const Settle: React.FC<{children: React.ReactNode; dur?: number}> = ({children, dur = 9}) => {
  const f = useCurrentFrame();
  const p = ip(f, [0, dur], [0, 1], OUT);
  return <AbsoluteFill style={{filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined, translate: `0 ${(1 - p) * 14}px`}}>{children}</AbsoluteFill>;
};

/** status-line-zoom: ALFA's current job as one giant line, typing, drifting left. */
export const StatusLine: React.FC<{text: string; verb: string; dur: number}> = ({text, verb, dur}) => {
  const f = useCurrentFrame();
  const x = ip(f, [0, 4], [260, 0], OUT) + ip(f, [0, dur], [0, -140], INOUT);
  const blur = Math.max(0, ip(f, [0, 4], [26, 0]));
  const n = Math.min(text.length, Math.floor(ip(f, [0, dur * 0.6], [verb.length, text.length], INOUT)));
  const shown = text.slice(0, n);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 30% 40%, #2a1b4a, #0d0b14 70%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 120 + x, top: 445, display: 'flex', alignItems: 'center', gap: 40, whiteSpace: 'pre', filter: blur > 0.3 ? `blur(${blur}px)` : undefined}}>
        <div style={{position: 'relative', width: 130, height: 130, flex: 'none'}}>
          <Mark x={65} y={65} s={2.1} />
        </div>
        <div style={{...cond(700, 78), fontSize: 150, letterSpacing: -2, color: '#ece6f8'}}>
          <span style={{color: '#B98CFF'}}>{shown.slice(0, verb.length)}</span>
          {shown.slice(verb.length)}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export type Row = {t: string; at: number; done?: number};
/** ALFA's job card: mark + job name + "Working → Done", rows that type in one by one (0.15 s apart) and get a ✓. */
export const JobCard: React.FC<{job: string; rows: Row[]; doneAt: number; w?: number; x?: number; y?: number; s?: number}> = ({job, rows, doneAt, w = 1040, x = 440, y = 300, s = 1}) => {
  const f = useCurrentFrame();
  const done = f >= doneAt;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, scale: String(s), transformOrigin: '50% 0', borderRadius: 30, padding: '40px 48px 34px', background: 'linear-gradient(180deg, rgba(36,31,52,.92), rgba(22,20,32,.94))', boxShadow: '0 60px 120px rgba(0,0,0,.6), 0 0 0 1.5px rgba(185,150,255,.28), 0 0 120px rgba(131,55,241,.18)', fontFamily: UI}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, marginBottom: 26}}>
        <div style={{position: 'relative', width: 44, height: 44}}>
          <Mark x={22} y={22} s={1.05} />
        </div>
        <div style={{fontSize: 40, fontWeight: 800, color: '#f2edfb'}}>{job}</div>
        <div style={{fontSize: 27, fontWeight: 700, color: done ? '#7CE0B0' : LAV, marginLeft: 8, opacity: 0.95}}>{done ? '✓  Done' : `•  Working${'.'.repeat(1 + (Math.floor(f / 6) % 3))}`}</div>
      </div>
      {rows.map((r, i) => {
        const p = ip(f, [r.at, r.at + 6], [0, 1], OUT);
        const n = Math.floor(ip(f, [r.at, r.at + 10], [0, r.t.length]));
        const ok = r.done != null && f >= r.done;
        const okP = r.done == null ? 0 : ip(f, [r.done, r.done + 5], [0, 1], OUT);
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, height: 62, opacity: p, translate: `0 ${(1 - p) * 12}px`}}>
            <div style={{width: 34, height: 34, borderRadius: '50%', flex: 'none', display: 'grid', placeItems: 'center', fontSize: 21, fontWeight: 900, color: '#fff', background: ok ? `linear-gradient(135deg, #9b5cff, ${WAKE})` : 'rgba(185,150,255,.14)', boxShadow: ok ? `0 0 ${18 * okP}px rgba(131,55,241,.8)` : 'inset 0 0 0 2px rgba(185,150,255,.35)', scale: String(ok ? 1 + 0.05 * Math.sin(Math.PI * okP) : 1)}}>
              {ok ? '✓' : ''}
            </div>
            <div style={{fontSize: 34, fontWeight: 600, color: ok ? '#e9e4f5' : '#bdb4d3', whiteSpace: 'pre'}}>{r.t.slice(0, n)}</div>
          </div>
        );
      })}
    </div>
  );
};

/** A not-yet-generated shot: a graded stand-in with its shot description, so the animatic reads. */
export const Placeholder: React.FC<{label: string; tone?: 'night' | 'morning' | 'brand'; sub?: string; size?: number}> = ({label, tone = 'night', sub = 'PLACEHOLDER · TO GENERATE', size = 64}) => {
  const bg =
    tone === 'night'
      ? 'radial-gradient(ellipse 55% 60% at 46% 58%, #2d3f6e 0%, #141a2e 45%, #07080e 100%)'
      : tone === 'morning'
        ? 'radial-gradient(ellipse 60% 65% at 62% 40%, #ffe2b8 0%, #e0a777 40%, #6b4a3a 100%)'
        : 'radial-gradient(ellipse 60% 65% at 50% 45%, #e9cf9a 0%, #a77b3f 45%, #2b1d10 100%)';
  return (
    <AbsoluteFill style={{background: bg, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{...cond(800, 80), fontSize: size, color: tone === 'night' ? 'rgba(255,255,255,.82)' : 'rgba(30,18,10,.8)', textAlign: 'center', whiteSpace: 'pre', lineHeight: 1.05}}>{label}</div>
      <div style={{...cond(600, 100), fontSize: 24, letterSpacing: 6, marginTop: 22, color: tone === 'night' ? 'rgba(255,255,255,.5)' : 'rgba(30,18,10,.55)'}}>{sub}</div>
    </AbsoluteFill>
  );
};

/** pixel-square-burst: accent squares fly out of a point once (the "AI is working" hit on Send). */
export const PixelBurst: React.FC<{at: number; x: number; y: number; n?: number}> = ({at, x, y, n = 26}) => {
  const f = useCurrentFrame();
  const t = f - at;
  if (t < 0 || t > 16) return null;
  return (
    <>
      {Array.from({length: n}, (_, i) => {
        const a = random(`pa${i}`) * Math.PI * 2;
        const d = (40 + random(`pd${i}`) * 220) * (1 - Math.exp(-t / 4));
        const sz = 8 + random(`ps${i}`) * 14;
        const o = Math.exp(-t / 6);
        return <div key={i} style={{position: 'absolute', left: x + Math.cos(a) * d - sz / 2, top: y + Math.sin(a) * d - sz / 2, width: sz, height: sz, borderRadius: 3, background: random(`pc${i}`) > 0.5 ? '#B98CFF' : WAKE, opacity: o, boxShadow: '0 0 12px rgba(131,55,241,.8)'}} />;
      })}
    </>
  );
};

/** CSS matrix3d that maps a w×h box (origin top-left) onto a quad [tl, tr, br, bl] (screen px): pins content onto a phone screen. */
export const quadMatrix = (w: number, h: number, q: [number, number][]) => {
  const src: [number, number][] = [[0, 0], [w, 0], [w, h], [0, h]];
  const A: number[][] = [];
  const b: number[] = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const [u, v] = q[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(v);
  }
  // Gaussian elimination
  const n = 8;
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    [b[c], b[p]] = [b[p], b[c]];
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const k = A[r][c] / A[c][c];
      for (let j = c; j < n; j++) A[r][j] -= k * A[c][j];
      b[r] -= k * b[c];
    }
  }
  const H = b.map((v, i) => v / A[i][i]);
  const [a, bb, c, d, e, f, g, hh] = H;
  return `matrix3d(${[a, d, 0, g, bb, e, 0, hh, 0, 0, 1, 0, c, f, 0, 1].join(',')})`;
};
