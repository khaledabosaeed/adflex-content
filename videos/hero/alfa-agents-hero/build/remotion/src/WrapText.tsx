/* Wrapped text behind the subject (Higgsfield Omni 1.1 Flash "START & END FRAME", "VIDEO REFERENCE"):
 * huge caps on an invisible cylinder, in the sparkle gradient, each line smearing in from the opposite side and
 * travelling round the cylinder as it lands. Put it between the plate and the subject's matte. */
import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';

import {IN, ip, MBlur, OUT} from './lib';

const FONT = "ArchivoV, 'Archivo Black', sans-serif";
export const WRAP_GRAD = 'linear-gradient(90deg, #C95AC5 0%, #9848FE 45%, #55AAFF 100%)';

const measure = (text: string, size: number) => {
  const ctx = document.createElement('canvas').getContext('2d') as CanvasRenderingContext2D;
  ctx.font = `900 ${size}px ${FONT}`;
  const ws = text.split('').map((ch) => ctx.measureText(ch).width);
  return {ws, total: ws.reduce((a, b) => a + b, 0)};
};

type Line = {text: string; y: number; from: 1 | -1; at: number};

/** cx: the cylinder's axis on screen; R: its radius (bigger = flatter); tilt: rotateX for the arch. Times in frames. */
export const WrapText: React.FC<{lines: Line[]; size: number; cx: number; R?: number; tilt?: number; dur?: number; out?: number; spin?: number}> = ({
  lines,
  size,
  cx,
  R = 1000,
  tilt = -7,
  dur = 11,
  out,
  spin = 0.0005,
}) => {
  const f = useCurrentFrame();
  const m = useMemo(() => lines.map((l) => measure(l.text, size)), [lines, size]);
  const leave = out == null ? 0 : ip(f, [out - 7, out], [0, 1], IN);
  return (
    <div style={{position: 'absolute', inset: 0, perspective: 1500, perspectiveOrigin: `${cx}px 45%`}}>
      <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateX(${tilt}deg) scale(${1 + leave * 0.5})`, transformOrigin: `${cx}px 40%`, opacity: 1 - leave, filter: leave > 0 ? `blur(${leave * 20}px)` : undefined}}>
        {lines.map((l, li) => {
          const {ws, total} = m[li];
          // slide along the cylinder: from 1.7 × the line width off to one side, braking hard
          const slide = (t: number) => l.from * total * 1.7 * (1 - ip(t, [l.at, l.at + dur], [0, 1], OUT));
          const s = slide(f);
          const v = Math.abs(s - slide(f - 1));
          if (f < l.at) return null;
          let acc = -total / 2;
          const drift = (f - l.at) * spin * R; // the cylinder keeps turning slowly
          return (
            <MBlur key={li} id={`wrap${li}`} x={Math.min(60, v * 0.35)} style={{transformStyle: 'preserve-3d'}}>
              {l.text.split('').map((ch, i) => {
                const u = acc + ws[i] / 2 + s - drift;
                acc += ws[i];
                const th = u / R;
                if (Math.abs(th) > Math.PI / 2.1) return null; // round the back of the cylinder: hidden
                const x = cx + R * Math.sin(th);
                const z = R * (Math.cos(th) - 1);
                return (
                  <span
                    key={i}
                    style={{
                      position: 'absolute',
                      left: x - ws[i] / 2,
                      top: l.y,
                      width: ws[i],
                      fontFamily: FONT,
                      fontWeight: 900,
                      fontSize: size,
                      lineHeight: 1,
                      whiteSpace: 'pre',
                      transform: `translateZ(${z}px) rotateY(${th}rad)`,
                      background: WRAP_GRAD,
                      backgroundSize: `${total}px 100%`,
                      backgroundPosition: `${-(acc - ws[i] + total / 2)}px 0`,
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      color: 'transparent',
                      opacity: Math.min(1, Math.cos(th) * 2.4),
                    }}
                  >
                    {ch}
                  </span>
                );
              })}
            </MBlur>
          );
        })}
      </div>
    </div>
  );
};
