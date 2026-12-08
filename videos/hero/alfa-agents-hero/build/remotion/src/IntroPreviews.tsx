/* Three intro options to replace the 1.4 s title card (team: «الانترو تبع الفا وطريقتها بدي انترو اقوى وافضل»).
 * Each runs straight into T1, with no fade to black. Frame 0 is already moving (lessons/editing.md, Higgsfield openings).
 *   A "Window": ALFA builds huge on the brand aurora; its letters turn into windows onto her night room; the camera
 *     pushes into the L until the room fills the frame, and that's T1.
 *   B "In the room": T1 from frame 0; ALFA hangs in the air between the camera and her laptop, lit by the screen;
 *     T1's own push carries the camera through the letters.
 *   C "The team builds it": ~170 cards (her ads, job chips, glass) fly in from depth and lock into the shape of ALFA,
 *     then the mosaic turns into the wordmark; the camera goes through the word into T1.
 * House motion: one spring (mass 0.6, stiffness 140, damping 12), stagger ≤ 50 ms, ease-in exits of 0.2 s. */
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

import {ADV, AlfaLetters, BrandBg, ByLockup, LINE, OFF, TOTAL, UNBOUNDED} from './alfaType';
import {Still} from './kit';
import {Cam, IN, INOUT, ip, OUT} from './lib';
import {Dust, P, Space, SPACE_BG} from './v6';

const SPRING = {mass: 0.6, stiffness: 140, damping: 12};
const TAIL = 45; // T1 after the intro, so the hand-over can be judged
const useSpring = (f: number, at: number) => {
  const {fps} = useVideoConfig();
  return spring({frame: f - at, fps, config: SPRING});
};
/** T1 (composition frames) at 1× until `slow`, easing to 1.5× (the v7 cut's speed) by `slow + 20`. */
const t1Frame = (f: number, slow: number) => {
  let x = 0;
  for (let i = 0; i < f; i++) x += ip(i + 0.5, [slow, slow + 20], [1, 1.5], INOUT);
  return Math.min(155, x);
};
const T1: React.FC<{f: number; slow: number}> = ({f, slow}) => <Still src="t1-clip.mp4" frame={Math.round(t1Frame(f, slow))} style={{width: 1920, height: 1080, objectFit: 'cover'}} />;

/** Plain ALFA glyphs in one colour, laid out exactly like AlfaLetters (for masks). */
const FlatAlfa: React.FC<{size: number; cx: number; cy: number; color: string; pose?: (i: number) => {y?: number; scale?: number; opacity?: number}}> = ({size, cx, cy, color, pose}) => (
  <div style={{position: 'absolute', left: cx - (TOTAL * size) / 2, top: cy - (LINE / 2) * size, width: `${TOTAL}em`, height: `${LINE}em`, fontSize: size, fontFamily: UNBOUNDED, fontWeight: 900, lineHeight: `${LINE}em`, whiteSpace: 'pre', color}}>
    {'ALFA'.split('').map((ch, i) => {
      const p = pose ? pose(i) : {};
      return (
        <div key={i} style={{position: 'absolute', left: `${OFF[i]}em`, top: 0, width: `${ADV[i]}em`, height: `${LINE}em`, transformOrigin: `${ADV[i] / 2}em ${LINE / 2}em`, transform: `translateY(${p.y ?? 0}px) scale(${p.scale ?? 1})`, opacity: p.opacity ?? 1}}>
          {ch}
        </div>
      );
    })}
  </div>
);

/* ================= A: the letters become windows onto her room ================= */
export const A_LEN = 62;
const A_SIZE = 400;
const A_CY = 470;
const L_STROKE = {x: 960 - (TOTAL * A_SIZE) / 2 + (OFF[1] + 0.2) * A_SIZE, y: A_CY}; // inside the L's upright
const WIN: [number, number] = [22, 34]; // the gradient fill dissolves into the room
const PUSH: [number, number] = [34, 60]; // into the L, eased in log scale
const A_END_S = 40;
export const IntroA: React.FC = () => {
  const f = useCurrentFrame();
  const rise = (i: number) => useSpring(f, 1 + i * 1.5);
  const sp = [0, 1, 2, 3].map(rise);
  const pose = (i: number) => ({y: (1 - sp[i]) * A_SIZE * 0.3, scale: 0.92 + 0.08 * sp[i], opacity: Math.min(1, sp[i] * 2.5)});
  const s = f >= PUSH[1] ? A_END_S : Math.exp(Math.log(A_END_S) * ip(f, PUSH, [0, 1], INOUT)) * (1 + 0.04 * ip(f, [0, PUSH[0]], [0, 1]));
  const win = ip(f, WIN, [0, 1], INOUT);
  const lock = ip(f, [PUSH[0] - 4, PUSH[0] + 2], [1, 0], IN); // the by-AdFlex lockup leaves
  const tint = ip(f, [PUSH[0] + 2, PUSH[0] + 14], [1, 0], IN); // the glow over the windows stays into the push
  const letters = (color: string) => (
    <Cam s={s} ox={L_STROKE.x} oy={L_STROKE.y}>
      <FlatAlfa size={A_SIZE} cx={960} cy={A_CY} color={color} pose={pose} />
    </Cam>
  );
  if (f >= PUSH[1]) {
    return (
      <AbsoluteFill>
        <T1 f={f} slow={A_LEN} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* the room inside the letters + the aurora outside them; at each pixel one of the two is black, so screen = pick */}
      <AbsoluteFill style={{isolation: 'isolate'}}>
        <AbsoluteFill style={{filter: `brightness(${1 + 0.5 * tint})`}}>
          <T1 f={f} slow={A_LEN} />
        </AbsoluteFill>
        <AbsoluteFill style={{background: '#000', mixBlendMode: 'multiply'}}>{letters('#fff')}</AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{isolation: 'isolate', mixBlendMode: 'screen'}}>
        <BrandBg />
        <AbsoluteFill style={{background: '#fff', mixBlendMode: 'multiply'}}>{letters('#000')}</AbsoluteFill>
      </AbsoluteFill>
      {/* the gradient wordmark on top, dissolving into the windows */}
      {/* the wordmark: full, then a glowing tint over the windows (screen), gone as the push starts */}
      {tint > 0 ? (
        <Cam s={s} ox={L_STROKE.x} oy={L_STROKE.y} o={(1 - 0.72 * win) * tint}>
          <AbsoluteFill style={{mixBlendMode: win > 0 ? 'screen' : 'normal'}}>
            <AlfaLetters size={A_SIZE} cx={960} cy={A_CY} shift={0.3 * (f / 30)} sweep={f >= 12 && f <= 24 ? (f - 12) / 12 : null} pose={pose} />
          </AbsoluteFill>
        </Cam>
      ) : null}
      <AbsoluteFill style={{opacity: lock}}>
        <ByLockup cy={A_CY + 290} qBy={ip(f, [10, 16], [0, 1], OUT)} qLogo={ip(f, [12, 20], [0, 1], INOUT)} spark={ip(f, [18, 28], [0, 1])} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ================= B: ALFA hangs in her room; T1's push carries the camera through it ================= */
export const B_LEN = 64;
const B_SIZE = 300;
const B_CY = 380;
const SCREEN_PT = {x: 1430, y: 640}; // the laptop screen in T1's first second
const B_PASS: [number, number] = [32, 62];
export const IntroB: React.FC = () => {
  const f = useCurrentFrame();
  const sp = [0, 1, 2, 3].map((i) => useSpring(f, 2 + i * 1.5));
  // the letters hang about 1.6 m in front of the camera: as the camera moves forward they grow hyperbolically and pass
  const d = ip(f, B_PASS, [0, 0.93], IN);
  const sc = (1 + 0.05 * ip(f, [0, B_PASS[0]], [0, 1])) / (1 - d);
  const vel = sc - (1 + 0.05 * ip(f - 1, [0, B_PASS[0]], [0, 1])) / (1 - ip(f - 1, B_PASS, [0, 0.93], IN));
  const gone = ip(sc, [5, 9], [1, 0]);
  const dark = ip(f, [0, 30, 50], [0.55, 0.45, 0]);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <T1 f={f} slow={B_LEN} />
      <AbsoluteFill style={{background: '#05030c', opacity: dark}} />
      {/* the letters' light falling into the room */}
      <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 40% at 50% ${(B_CY / 1080) * 100}%, rgba(120,80,255,.45), rgba(60,120,255,.12) 55%, rgba(0,0,0,0) 75%)`, mixBlendMode: 'screen', opacity: Math.min(1, sp[3]) * gone}} />
      <AbsoluteFill style={{opacity: gone, filter: vel > 0.15 ? `blur(${Math.min(18, vel * 6)}px)` : undefined}}>
        <Cam s={sc} ox={SCREEN_PT.x} oy={SCREEN_PT.y}>
          <AlfaLetters
            size={B_SIZE}
            cx={960}
            cy={B_CY}
            shift={0.3 * (f / 30)}
            sweep={f >= 14 && f <= 26 ? (f - 14) / 12 : null}
            pose={(i) => ({y: (1 - sp[i]) * B_SIZE * 0.3, scale: 0.92 + 0.08 * sp[i], opacity: Math.min(1, sp[i] * 2.5), blur: (1 - Math.min(1, sp[i])) * 10})}
          />
        </Cam>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: ip(f, [B_PASS[0] - 4, B_PASS[0] + 2], [1, 0], IN)}}>
        <ByLockup cy={B_CY + 230} qBy={ip(f, [12, 18], [0, 1], OUT)} qLogo={ip(f, [14, 22], [0, 1], INOUT)} spark={ip(f, [20, 30], [0, 1])} logoW={380} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ================= C: the team's work flies in and builds ALFA ================= */
export const C_LEN = 78;
const C_SIZE = 400;
const C_CY = 470;
const CELL = 30;
type Tile = {x: number; y: number; k: number};
const useAlfaTiles = () => {
  const [tiles, setTiles] = useState<Tile[] | null>(null);
  const [handle] = useState(() => delayRender('ALFA tiles'));
  useEffect(() => {
    document.fonts.load(`900 ${C_SIZE}px Unbounded`).then(() => {
      const c = document.createElement('canvas');
      c.width = 1920;
      c.height = 1080;
      const g = c.getContext('2d')!;
      g.font = `900 ${C_SIZE}px Unbounded`;
      g.fillStyle = '#fff';
      const cap = g.measureText('A').actualBoundingBoxAscent;
      const left = 960 - (TOTAL * C_SIZE) / 2;
      'ALFA'.split('').forEach((ch, i) => g.fillText(ch, left + OFF[i] * C_SIZE, C_CY + cap / 2));
      const img = g.getImageData(0, 0, 1920, 1080).data;
      const out: Tile[] = [];
      for (let y = 0; y < 1080; y += CELL)
        for (let x = 0; x < 1920; x += CELL) {
          let on = 0;
          for (let dy = 4; dy < CELL; dy += 8) for (let dx = 4; dx < CELL; dx += 8) on += img[((y + dy) * 1920 + x + dx) * 4 + 3] > 128 ? 1 : 0;
          if (on >= 9) out.push({x: x + CELL / 2, y: y + CELL / 2, k: out.length});
        }
      setTiles(out);
      continueRender(handle);
    });
  }, [handle]);
  return tiles;
};
const ADS = ['ad1.jpg', 'ad2.jpg', 'ad3.jpg', 'ad4.jpg'];
const CHIP = ['#9848FE', '#3292FF', '#6730D4', '#B57BFF'];
const BUILD: [number, number] = [0, 34]; // tiles land left to right
const TURN: [number, number] = [38, 48]; // the mosaic becomes the wordmark
const THROUGH: [number, number] = [58, 78];
export const IntroC: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tiles = useAlfaTiles();
  const turn = ip(f, TURN, [0, 1], INOUT);
  const thr = ip(f, THROUGH, [0, 1], IN);
  const cam = {x: 0, y: 0, z: 0};
  const minX = 960 - (TOTAL * C_SIZE) / 2;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: 1 - ip(f, [THROUGH[0] + 6, THROUGH[1]], [0, 1])}}>
        <AbsoluteFill style={{background: SPACE_BG}} />
        <Space cam={{...cam, z: -260 * ip(f, [0, THROUGH[1]], [0, 1])}}>
          <Dust cam={{...cam, z: -260 * ip(f, [0, THROUGH[1]], [0, 1])}} seed="intro" />
        </Space>
      </AbsoluteFill>
      {/* T1 comes up through the word */}
      <AbsoluteFill style={{opacity: ip(f, [THROUGH[0] + 4, THROUGH[1] - 2], [0, 1], INOUT)}}>
        <T1 f={Math.max(0, f - THROUGH[0])} slow={C_LEN - THROUGH[0]} />
      </AbsoluteFill>
      <Cam s={Math.exp(Math.log(6) * thr) * (1 + 0.05 * ip(f, [0, THROUGH[0]], [0, 1]))} o={1 - ip(f, [THROUGH[0] + 8, THROUGH[1] - 2], [0, 1])} ox={960} oy={C_CY}>
        {tiles && turn < 1 ? (
          <AbsoluteFill style={{perspective: P, opacity: 1 - turn}}>
            {tiles.map((t) => {
              const at = BUILD[0] + ((t.x - minX) / (TOTAL * C_SIZE)) * (BUILD[1] - BUILD[0] - 14) + random(`d${t.k}`) * 4;
              const q = spring({frame: f - at, fps, config: SPRING});
              if (q <= 0.001) return null;
              const fx = (random(`x${t.k}`) - 0.5) * 2600;
              const fy = (random(`y${t.k}`) - 0.5) * 1600;
              const fz = 600 + random(`z${t.k}`) * 500; // they come from behind the camera, past the lens, and land
              const kind = random(`k${t.k}`);
              const rot = (random(`r${t.k}`) - 0.5) * 140;
              const style: React.CSSProperties =
                kind < 0.42
                  ? {backgroundImage: `url(${staticFile(ADS[t.k % 4])})`, backgroundSize: `${CELL * 6}px auto`, backgroundPosition: `${-random(`px${t.k}`) * CELL * 5}px ${-random(`py${t.k}`) * CELL * 6}px`}
                  : kind < 0.75
                    ? {background: `linear-gradient(135deg, ${CHIP[t.k % 4]}, #2a1660)`}
                    : {background: 'rgba(200,180,255,.16)', boxShadow: 'inset 0 0 0 1.5px rgba(210,190,255,.45)'};
              return (
                <div
                  key={t.k}
                  style={{
                    position: 'absolute',
                    left: t.x - CELL / 2 + 1.5,
                    top: t.y - CELL / 2 + 1.5,
                    width: CELL - 3,
                    height: CELL - 3,
                    borderRadius: 6,
                    ...style,
                    transform: `translate3d(${fx * (1 - q)}px, ${fy * (1 - q)}px, ${fz * (1 - q)}px) rotateY(${rot * (1 - q)}deg) rotateX(${-rot * 0.6 * (1 - q)}deg)`,
                    opacity: Math.min(1, q * 3),
                    boxShadow: kind < 0.75 ? '0 0 14px rgba(152,72,254,.45)' : style.boxShadow,
                  }}
                />
              );
            })}
          </AbsoluteFill>
        ) : null}
        {turn > 0 ? <AlfaLetters size={C_SIZE} cx={960} cy={C_CY} shift={0.3 * (f / 30)} sweep={f >= TURN[0] && f <= TURN[1] + 6 ? (f - TURN[0]) / (TURN[1] + 6 - TURN[0]) : null} opacity={turn} /> : null}
        <AbsoluteFill style={{opacity: ip(f, [THROUGH[0] - 4, THROUGH[0] + 2], [1, 0], IN)}}>
          <ByLockup cy={C_CY + 290} qBy={ip(f, [42, 48], [0, 1], OUT)} qLogo={ip(f, [44, 52], [0, 1], INOUT)} spark={ip(f, [50, 60], [0, 1])} />
        </AbsoluteFill>
      </Cam>
    </AbsoluteFill>
  );
};

/* ================= the reel: A, B, C, each running into T1, with a small label ================= */
const Label: React.FC<{t: string}> = ({t}) => (
  <div style={{position: 'absolute', right: 40, bottom: 34, padding: '8px 18px', borderRadius: 12, background: 'rgba(0,0,0,.55)', color: '#fff', fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 30}}>{t}</div>
);
const GAP = 12;
export const INTROS_LEN = A_LEN + B_LEN + C_LEN + 3 * TAIL + 2 * GAP;
/** After the intro, T1 carries on from where the intro left it (`t1From` = the intro frame T1 started on). */
const Tail: React.FC<{intro: React.FC; len: number; t1From: number}> = ({intro: I, len, t1From}) => {
  const f = useCurrentFrame();
  return f < len ? <I /> : <T1 f={f - t1From} slow={len - t1From} />;
};
export const IntroOptions: React.FC = () => {
  const items: [string, React.FC, number, number][] = [
    ['A · Window', IntroA, A_LEN, 0],
    ['B · In the room', IntroB, B_LEN, 0],
    ['C · The team builds it', IntroC, C_LEN, THROUGH[0]],
  ];
  let t = 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {items.map(([name, I, len, t1From]) => {
        const from = t;
        t += len + TAIL + GAP;
        return (
          <Sequence key={name} from={from} durationInFrames={len + TAIL}>
            <Tail intro={I} len={len} t1From={t1From} />
            <Label t={name} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
