/* astra-mcp-hero animatic (script v4, "She asks for a horse").
 * Placeholders only: the footage is drawn with flat SVG shapes and tagged "PLACEHOLDER". The motion, timing and
 * transitions are the real plan (production.md, Script v4). All times are in seconds. */
import React from 'react';
import {AbsoluteFill, Img, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {COND, cond, IN, INOUT, ip, MBlur} from './lib';

export const ASTRA_S = 18.5;

const K = {
  mid: '#14163A',
  gold: '#D9A441',
  cream: '#F3EAD8',
  purple: '#8337F1',
  purple2: '#6730D4',
  ink: '#1F1F1F',
  page: '#F7F7F8',
  dusk: '#C9772F',
};
const SANS = "'Inter', 'Helvetica Neue', Arial, sans-serif";

/* House spring (motion-styles/README.md): mass 0.6, stiffness 140, damping 12. */
const useT = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {f, fps, t: f / fps};
};
const sp = (t: number, at: number, fps: number) =>
  t < at ? 0 : spring({frame: (t - at) * fps, fps, config: {mass: 0.6, stiffness: 140, damping: 12}});
const decay = (t: number, at: number, tau: number) => (t < at ? 0 : Math.exp(-(t - at) / tau));
const mix = (a: string, b: string, p: number) => {
  const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const [x, y] = [h(a), h(b)];
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * p)).join(',')})`;
};
const win = (t: number, a: number, b: number) => t >= a && t < b;

/* ---------- placeholder figures ---------- */
const Woman: React.FC<{x: number; y: number; s?: number; fill: string; t: number; phone?: number; hairFill?: string}> = ({x, y, s = 1, fill, t, phone = 0, hairFill}) => {
  const w = Math.sin(t * 2.2) * 10;
  const w2 = Math.sin(t * 2.2 + 1) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -16 -232 C -42 -150 -72 -64 ${-98 + w} 0 L ${100 + w2} 0 C ${70 + w2 * 0.4} -64 42 -150 16 -232 Z`} fill={fill} />
      <path d={`M -16 -232 L 16 -232 L 13 -250 L -13 -250 Z`} fill={fill} />
      <path d={`M -16 -228 C -34 -190 -40 -160 -36 -128`} stroke={fill} strokeWidth={9} fill="none" strokeLinecap="round" />
      {phone > 0 ? (
        <>
          <path d={`M 16 -228 C ${34 + 6 * phone} ${-220 - 30 * phone} ${40} ${-250 - 40 * phone} ${30} ${-262 - 50 * phone}`} stroke={fill} strokeWidth={9} fill="none" strokeLinecap="round" />
          <rect x={20} y={-300 - 50 * phone} width={20} height={34} rx={4} fill="#222" stroke="#666" strokeWidth={1.5} opacity={phone} />
        </>
      ) : (
        <path d={`M 16 -228 C 34 -190 40 -160 36 -128`} stroke={fill} strokeWidth={9} fill="none" strokeLinecap="round" />
      )}
      <circle cx={0} cy={-272} r={23} fill={fill} />
      <path d={`M -14 -290 C 30 -300 ${70} ${-280 + w} ${130} ${-262 + w * 1.4} C 80 ${-250 + w} 40 -258 12 -252 Z`} fill={hairFill ?? fill} />
    </g>
  );
};

const Horse: React.FC<{x: number; y: number; s?: number; fill: string; t: number; gallop?: number}> = ({x, y, s = 1, fill, t, gallop = 0}) => {
  const ph = t * 11;
  const sw = (o: number) => gallop * 32 * Math.sin(ph + o);
  const bob = gallop * 8 * Math.sin(ph * 2);
  const wv = Math.sin(t * 3) * 10;
  const leg = (lx: number, ang: number) => (
    <rect x={lx - 9} y={-140} width={18} height={140} rx={9} fill={fill} transform={`rotate(${ang} ${lx} -140)`} />
  );
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      {leg(-120, sw(0))}
      {leg(-95, sw(1.4))}
      {leg(95, sw(3.1))}
      {leg(122, sw(4.4))}
      <ellipse cx={0} cy={-172} rx={150} ry={60} fill={fill} />
      <ellipse cx={-112} cy={-178} rx={62} ry={60} fill={fill} />
      <ellipse cx={112} cy={-168} rx={56} ry={58} fill={fill} />
      <path d="M 96 -205 L 150 -222 L 222 -330 L 172 -352 Z" fill={fill} />
      <ellipse cx={232} cy={-336} rx={56} ry={24} fill={fill} transform="rotate(32 232 -336)" />
      <path d="M 186 -366 L 196 -392 L 204 -362 Z" fill={fill} />
      <path d={`M 176 -356 C 140 ${-320 + wv} 118 ${-260 + wv} 96 ${-214 + wv} L 132 -228 C 150 -270 166 -320 196 -350 Z`} fill={fill} opacity={0.85} />
      <path d={`M -168 -200 C -230 ${-190 + wv} -268 ${-140 + wv} ${-282} ${-96 + wv * 1.5} C -240 -130 -210 -160 -160 -176 Z`} fill={fill} />
    </g>
  );
};

const Rider: React.FC<{x: number; y: number; s?: number; fill: string; t: number}> = ({x, y, s = 1, fill, t}) => {
  const w = Math.sin(t * 9) * 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -10 -230 C -40 -200 -120 ${-190 + w} -200 ${-170 + w * 1.5} C -130 -160 -60 -160 -20 -150 Z`} fill={fill} opacity={0.9} />
      <path d="M -24 -232 L 12 -236 L 30 -150 L -30 -150 Z" fill={fill} />
      <circle cx={8} cy={-256} r={20} fill={fill} />
      <path d={`M -6 -270 C -50 -272 -100 ${-258 + w} -150 ${-240 + w} C -100 -246 -50 -250 -4 -246 Z`} fill={fill} />
    </g>
  );
};

const Walls: React.FC<{fill?: string}> = ({fill = '#0E0907'}) => {
  const bumps = (side: 1 | -1) =>
    Array.from({length: 18}, (_, i) => {
      const y = i * 64 + 10;
      const xi = 430 + (1080 - y) * 0.22;
      return <circle key={`${side}${i}`} cx={side === 1 ? xi : 1920 - xi} cy={y} r={30} fill={fill} />;
    });
  return (
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <path d={`M 0 0 L ${430 + 1080 * 0.22} 0 L 430 1080 L 0 1080 Z`} fill={fill} />
      <path d={`M 1920 0 L ${1920 - 430 - 1080 * 0.22} 0 L 1490 1080 L 1920 1080 Z`} fill={fill} />
      {bumps(1)}
      {bumps(-1)}
    </svg>
  );
};

const Tag: React.FC<{text: string; o?: number; dark?: boolean}> = ({text, o = 1, dark}) => (
  <div
    style={{
      position: 'absolute',
      right: 28,
      bottom: 24,
      padding: '6px 12px',
      borderRadius: 8,
      fontFamily: 'monospace',
      fontSize: 18,
      color: dark ? '#333' : '#fff',
      background: dark ? 'rgba(0,0,0,.06)' : 'rgba(0,0,0,.45)',
      border: `1px dashed ${dark ? 'rgba(0,0,0,.25)' : 'rgba(255,255,255,.45)'}`,
      opacity: o,
    }}
  >
    PLACEHOLDER · {text}
  </div>
);

/** Corner label: Archivo uppercase, fixed at the bottom left, smears in, leaves before the move. */
const CornerLabel: React.FC<{text: string; at: number; out: number; t: number; dark?: boolean}> = ({text, at, out, t, dark}) => {
  if (t < at || t > out + 0.2) return null;
  const pin = ip(t, [at, at + 0.25], [0, 1]);
  const pout = ip(t, [out, out + 0.2], [0, 1], IN);
  return (
    <MBlur id={`cl${text.length}${at}`} x={(1 - pin) * 18 + pout * 30}>
      <div
        style={{
          position: 'absolute',
          left: 72,
          bottom: 64,
          ...cond(860, 72),
          fontSize: 54,
          letterSpacing: 1,
          color: dark ? K.ink : '#fff',
          opacity: pin * (1 - pout),
          transform: `translateX(${(1 - pin) * -60 - pout * 80}px)`,
        }}
      >
        {text}
      </div>
    </MBlur>
  );
};

/* ---------- 1. the opening (Higgsfield Astra opening, rebuilt) ---------- */
const OpenScene: React.FC<{t: number; fps: number; still?: boolean}> = ({t, fps, still}) => {
  const tt = still ? 0 : t;
  const strike = decay(tt, 0.12, 0.05);
  const flicker = 0.35 * decay(tt, 1.1, 0.04) + 0.25 * decay(tt, 1.5, 0.04);
  const skyTop = mix('#3A1E10', K.mid, ip(tt, [0.8, 2.2], [0, 0.6], INOUT));
  const skyLow = mix(K.dusk, '#8A5A3A', ip(tt, [0.8, 2.2], [0, 0.5], INOUT));
  const push = 1 + 0.035 * (tt / 2.25);
  const phone = sp(tt, 1.6, fps);
  const rise = -10 * ip(tt, [0, 2.2], [0, 1], INOUT);
  const bolt = (seed: string, x0: number) => {
    let d = `M ${x0} 0`;
    let x = x0;
    for (let i = 1; i <= 9; i++) {
      x += (random(`${seed}${i}`) - 0.5) * 90;
      d += ` L ${x} ${i * 60}`;
    }
    return d;
  };
  return (
    <AbsoluteFill style={{transform: `scale(${push})`}}>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${skyTop} 0%, ${skyLow} 78%)`}} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d={bolt('b', 860)} stroke="#EAF2FF" strokeWidth={4} fill="none" opacity={strike + flicker} />
        <path d={bolt('c', 1080)} stroke="#EAF2FF" strokeWidth={2} fill="none" opacity={flicker} />
        <Woman x={960} y={1130 + rise} s={1.9} fill="#120C0A" t={tt} phone={phone} />
      </svg>
      <Walls />
      <AbsoluteFill style={{background: '#DCE8FF', opacity: 0.75 * strike + 0.18 * flicker, mixBlendMode: 'screen'}} />
      {!still ? <Tag text="Sama alone on a rooftop between old-city walls, gold dusk, slow motion" o={ip(tt, [0.6, 0.9], [0, 0.9])} /> : null}
    </AbsoluteFill>
  );
};

const TitleBlock: React.FC<{t: number; fps: number}> = ({t, fps}) => {
  if (t < 0.12 || t > 2.3) return null;
  const smear = ip(t, [0.12, 0.28], [1, 0]);
  const settle = 1.12 - 0.12 * sp(t, 0.25, fps);
  const scaleX = 1 + 0.6 * smear;
  const rgb = 26 * ip(t, [0.12, 0.32], [1, 0]);
  const lock = ip(t, [0.2, 0.36], [0, 1]);
  const pill = sp(t, 0.5, fps);
  const bloom = decay(t, 0.5, 0.12);
  const push = ip(t, [2.0, 2.25], [0, 1], IN);
  const streak = decay(t, 0.12, 0.08);
  const title = (color: string, dx: number, op: number, blend?: React.CSSProperties['mixBlendMode']) => (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 300,
        textAlign: 'center',
        ...cond(900, 112),
        fontSize: 176,
        lineHeight: 1,
        letterSpacing: -2,
        transform: `translateX(${dx}px) scaleX(${scaleX})`,
        opacity: op,
        mixBlendMode: blend,
        ...(color === 'grad'
          ? {background: 'linear-gradient(180deg, #FFFFFF 30%, #C9C9D2 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 6px 24px rgba(0,0,0,.45))'}
          : {color}),
      }}
    >
      ADFLEX MCP
    </div>
  );
  return (
    <AbsoluteFill style={{transform: `scale(${settle * (1 + 0.15 * push)})`, filter: push > 0.01 ? `blur(${push * 14}px)` : undefined, opacity: 1 - ip(t, [2.18, 2.25], [0, 1])}}>
      <AbsoluteFill style={{opacity: streak}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 380, height: 6 + 30 * streak, background: 'linear-gradient(90deg, transparent, #fff 20%, #fff 80%, transparent)', filter: 'blur(6px)'}} />
      </AbsoluteFill>
      <MBlur id="tsmear" x={smear * 70}>
        {rgb > 0.5 ? title('#FF3B5C', -rgb, 0.7, 'screen') : null}
        {rgb > 0.5 ? title('#3BE0FF', rgb, 0.7, 'screen') : null}
        {title('grad', 0, ip(t, [0.12, 0.18], [0, 1]))}
      </MBlur>
      <div style={{position: 'absolute', left: 0, right: 0, top: 240, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14, opacity: lock, filter: `blur(${(1 - lock) * 8}px)`}}>
        <Img src={staticFile('adflex-logo.png')} style={{height: 34}} />
        <span style={{color: 'rgba(255,255,255,.7)', fontSize: 30, fontFamily: SANS}}>·</span>
        <span style={{display: 'flex', alignItems: 'center', gap: 8, color: '#fff', fontFamily: SANS, fontSize: 26, fontWeight: 600}}>
          <span style={{width: 24, height: 24, borderRadius: 12, border: '3px solid #fff', display: 'inline-block'}} />
          ChatGPT
        </span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center'}}>
        <div
          style={{
            transform: `scale(${0.6 + 0.4 * pill}) skewX(-8deg)`,
            opacity: Math.min(1, pill * 1.5),
            padding: '10px 26px',
            borderRadius: 999,
            background: `linear-gradient(90deg, ${K.purple}, ${K.purple2})`,
            color: '#fff',
            ...cond(800, 100),
            fontStyle: 'italic',
            fontSize: 34,
            letterSpacing: 1,
            boxShadow: `0 0 ${20 + 80 * bloom}px rgba(201,90,197,${0.45 + 0.5 * bloom}), 0 0 ${40 * bloom}px rgba(85,170,255,${0.6 * bloom})`,
          }}
        >
          NOW ON GPT-6.2 ASTRA
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 2. ChatGPT composer and the prompt ---------- */
type Seg = {s: string; key?: boolean};
const SEGS: Seg[] = [
  {s: 'A film for our new collection: '},
  {s: 'me', key: true},
  {s: ' on '},
  {s: 'a white Arabian horse', key: true},
  {s: ', galloping through '},
  {s: 'the desert at night', key: true},
  {s: '. Plus '},
  {s: 'ads in Arabic and English', key: true},
  {s: ' and '},
  {s: 'a week of posts', key: true},
  {s: '.'},
];
const PREFIX_AT = 2.85;
const TYPE_AT = 3.15;
const CPS = 65;
/** When each character appears: the first clause rises in word by word, the rest types with a wake. */
const charTimes = () => {
  const out: number[] = [];
  let k = 0;
  let word = 0;
  SEGS.forEach((seg, si) => {
    [...seg.s].forEach((ch) => {
      if (si === 0) {
        out.push(PREFIX_AT + word * 0.05);
        if (ch === ' ') word++;
      } else {
        out.push(TYPE_AT + k / CPS);
        k++;
      }
    });
  });
  return out;
};
const TIMES = charTimes();
export const SEND_AT = TIMES[TIMES.length - 1] + 0.12;

const BOX = {cx: 960, cy: 540, w: 1420, h: 420};
const BL = BOX.cx - BOX.w / 2;
const BT = BOX.cy - BOX.h / 2;

const PromptText: React.FC<{t: number; staticAll?: boolean; size?: number}> = ({t, staticAll, size = 36}) => {
  let i = 0;
  return (
    <div style={{fontFamily: SANS, fontSize: size, lineHeight: 1.4, color: K.ink}}>
      {SEGS.map((seg, si) => {
        const start = i;
        const chars = [...seg.s].map((ch) => {
          const at = TIMES[i++];
          const age = t - at;
          if (!staticAll && age < 0) return null;
          const wake = staticAll ? 1 : ip(age, [0, 0.15], [0, 1]);
          const rise = si === 0 && !staticAll ? ip(age, [0, 0.2], [0, 1]) : 1;
          return (
            <span
              key={i}
              style={{
                color: mix(K.purple, K.ink, wake),
                opacity: rise,
                filter: rise < 1 ? `blur(${(1 - rise) * 8}px)` : undefined,
                display: 'inline',
                whiteSpace: 'pre-wrap',
              }}
            >
              {ch}
            </span>
          );
        });
        if (!seg.key) return <React.Fragment key={si}>{chars}</React.Fragment>;
        const done = TIMES[start + seg.s.length - 1];
        const hp = staticAll ? 1 : ip(t, [done + 0.02, done + 0.17], [0, 1]);
        return (
          <span
            key={si}
            style={{
              backgroundImage: `linear-gradient(rgba(131,55,241,.16), rgba(131,55,241,.16))`,
              backgroundSize: `${hp * 100}% 100%`,
              backgroundRepeat: 'no-repeat',
              borderRadius: 8,
              padding: '0 3px',
              fontWeight: 600,
            }}
          >
            {chars}
          </span>
        );
      })}
    </div>
  );
};

const SelfieCard: React.FC<{w: number; h: number; t: number; radius?: number}> = ({w, h, t, radius = 14}) => (
  <div style={{width: w, height: h, borderRadius: radius, overflow: 'hidden', position: 'relative', background: `linear-gradient(180deg, #3A1E10, ${K.dusk})`}}>
    <svg viewBox="0 0 400 500" width={w} height={h} style={{position: 'absolute'}}>
      <Woman x={200} y={620} s={1.25} fill="#120C0A" t={t} />
    </svg>
  </div>
);

const KitChip: React.FC<{t: number; fps: number; at: number; pulses?: number[]}> = ({t, fps, at, pulses = []}) => {
  const pulse = pulses.reduce((m, p) => Math.max(m, decay(t, p, 0.12) * (t >= p ? 1 : 0)), 0);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', background: '#fff', borderRadius: 999, boxShadow: '0 4px 18px rgba(0,0,0,.12)', transform: `scale(${1 + 0.04 * pulse})`}}>
      {[K.mid, K.gold, K.cream].map((c, i) => (
        <span key={c} style={{width: 26, height: 26, borderRadius: 13, background: c, border: '1px solid rgba(0,0,0,.12)', transform: `scale(${sp(t, at + i * 0.04, fps)})`}} />
      ))}
      <span style={{...cond(900, 110), fontSize: 24, color: K.mid, letterSpacing: 3, opacity: ip(t, [at + 0.14, at + 0.3], [0, 1])}}>LAYL</span>
    </div>
  );
};

const PixelBurst: React.FC<{t: number; at: number; x: number; y: number; color: string; seed: string; n?: number}> = ({t, at, x, y, color, seed, n = 16}) => {
  const p = (t - at) / 0.3;
  if (p <= 0 || p >= 1) return null;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: n}, (_, i) => {
        const a = random(`${seed}a${i}`) * Math.PI * 2;
        const d = (60 + random(`${seed}d${i}`) * 140) * ip(p, [0, 1], [0, 1]);
        const sz = (8 + random(`${seed}s${i}`) * 8) * (1 - 0.6 * ip(p, [0.5, 1], [0, 1]));
        const snap = (v: number) => Math.round(v / 6) * 6;
        return <rect key={i} x={snap(x + Math.cos(a) * d)} y={snap(y + Math.sin(a) * d)} width={sz} height={sz} fill={color} opacity={1 - ip(p, [0.5, 1], [0, 1])} />;
      })}
    </svg>
  );
};

const ChatScene: React.FC<{t: number; fps: number}> = ({t, fps}) => {
  // model label: resolves at centre (the match-cut), then becomes the composer chip
  const lab = ip(t, [2.25, 2.42], [0, 1]);
  const move = ip(t, [2.45, 2.75], [0, 1], INOUT);
  const lx = ip(move, [0, 1], [960, BL + 150]);
  const ly = ip(move, [0, 1], [540, BT + BOX.h - 40]);
  const ls = ip(move, [0, 1], [1.5, 0.62]);
  const box = sp(t, 2.48, fps);
  // the composer sinks away when "me" starts
  const sink = ip(t, [SEND_AT + 0.35, SEND_AT + 0.9], [0, 1], IN);
  const hop = ip(t, [4.0, 4.12], [0, 1], INOUT);
  const hopBlur = t > 4.0 && t < 4.14 ? 6 : 0;
  const thumbIn = sp(t, 2.5, fps);
  const press = t >= SEND_AT ? 1 - 0.03 * Math.sin(Math.min(1, (t - SEND_AT) / 0.18) * Math.PI) : 1;
  const tool = ip(t, [SEND_AT + 0.05, SEND_AT + 0.25], [0, 1]);
  return (
    <AbsoluteFill style={{background: K.page}}>
      <AbsoluteFill style={{transform: `translate(${-40 * hop}px, ${-24 * hop + 140 * sink}px)`, filter: hopBlur || sink > 0.01 ? `blur(${hopBlur + sink * 10}px)` : undefined, opacity: 1 - sink}}>
        <div
          style={{
            position: 'absolute',
            left: BL,
            top: BT,
            width: BOX.w,
            height: BOX.h,
            borderRadius: 36,
            background: '#fff',
            border: '1px solid #E3E3E6',
            boxShadow: '0 24px 70px rgba(0,0,0,.10)',
            opacity: Math.min(1, box * 1.4),
            transform: `scale(${0.96 + 0.04 * box})`,
          }}
        />
        {/* attachment slot: the frozen selfie drops in from the flash */}
        <div style={{position: 'absolute', left: BL + 36, top: BT + 30 + (1 - thumbIn) * -260, transform: `scale(${1 + (1 - thumbIn) * 2.2})`, transformOrigin: 'top left', opacity: Math.min(1, thumbIn * 2)}}>
          {t < SEND_AT + 0.35 ? <SelfieCard w={104} h={130} t={1.6} radius={14} /> : null}
        </div>
        <div style={{position: 'absolute', left: BL + 166, top: BT + 70, opacity: t > 2.7 ? 1 : 0}}>{t > 2.7 && t < SEND_AT + 0.4 ? <KitChip t={t} fps={fps} at={2.72} /> : null}</div>
        <div style={{position: 'absolute', left: BL + 40, top: BT + 186, width: BOX.w - 150}}>
          <PromptText t={t} size={42} />
        </div>
        <div style={{position: 'absolute', left: BL + BOX.w - 92, top: BT + BOX.h - 88, width: 60, height: 60, borderRadius: 30, background: K.ink, transform: `scale(${press})`, opacity: box, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 30}}>↑</div>
        <div style={{position: 'absolute', left: BL + 30, top: BT + BOX.h + 34, opacity: tool, fontFamily: SANS, fontSize: 28, color: '#666', display: 'flex', alignItems: 'center', gap: 12}}>
          <span style={{width: 22, height: 22, borderRadius: 11, border: '3px solid #bbb', borderTopColor: K.purple, transform: `rotate(${t * 540}deg)`, display: 'inline-block'}} />
          Talking to AdFlex…
        </div>
      </AbsoluteFill>
      <PixelBurst t={t} at={2.75} x={BL + 88} y={BT + 95} color={K.gold} seed="att" />
      <PixelBurst t={t} at={SEND_AT} x={BL + BOX.w - 62} y={BT + BOX.h - 58} color={K.purple} seed="snd" />
      {/* the model label */}
      <div
        style={{
          position: 'absolute',
          left: lx,
          top: ly,
          transform: `translate(-50%, -50%) scale(${ls * (1.25 - 0.25 * lab)})`,
          opacity: lab * (1 - sink),
          filter: lab < 1 ? `blur(${(1 - lab) * 14}px)` : undefined,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          fontFamily: SANS,
          fontWeight: 600,
          fontSize: 46,
          color: K.ink,
          whiteSpace: 'nowrap',
        }}
      >
        <span style={{width: 42, height: 42, borderRadius: 21, border: `5px solid ${K.ink}`, display: 'inline-block'}} />
        GPT-6.2 Astra
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 3. the prompt builds the scene: me → horse → desert → render sweep ---------- */
const ME_AT = SEND_AT + 0.35;
const HORSE_AT = ME_AT + 0.7;
const DESERT_AT = HORSE_AT + 0.9;
const SWEEP_AT = DESERT_AT + 0.7;
const FILM_AT = SWEEP_AT + 0.4;
const WIPE_AT = 9.7;

const DuneLayer: React.FC<{color: string; rise: number; t: number; lit?: boolean}> = ({color, rise, t, lit}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', transform: `translateY(${(1 - rise) * 520}px)`}}>
    <path d={`M 0 760 C 420 ${680 - 6 * Math.sin(t)} 820 820 1240 740 S 1920 700 1920 700 L 1920 1080 L 0 1080 Z`} fill={lit ? '#B9832F' : color} />
    <path d={`M 0 880 C 500 800 900 940 1400 850 S 1920 860 1920 860 L 1920 1080 L 0 1080 Z`} fill={lit ? '#D9A441' : color} opacity={lit ? 1 : 0.92} />
  </svg>
);

/** The finished film (placeholder): richer light, a galloping rider. */
const FilmArt: React.FC<{t: number; drift?: number}> = ({t, drift = 0}) => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: `radial-gradient(40% 50% at 70% 26%, rgba(243,234,216,.35), transparent 70%), linear-gradient(180deg, #0B0D2A 0%, ${K.mid} 45%, #2B2F6B 75%)`}} />
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      {Array.from({length: 90}, (_, i) => (
        <circle key={i} cx={random(`sx${i}`) * 1920} cy={random(`sy${i}`) * 560} r={0.8 + random(`sr${i}`) * 1.8} fill="#fff" opacity={0.3 + 0.7 * random(`so${i}`) * (0.7 + 0.3 * Math.sin(t * 3 + i))} />
      ))}
      <circle cx={1350} cy={260} r={70} fill={K.cream} />
      <circle cx={1350} cy={260} r={130} fill={K.cream} opacity={0.12} />
    </svg>
    <DuneLayer color={K.gold} rise={1} t={t} lit />
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <g transform={`translate(${drift} 0)`}>
        <Horse x={960} y={830} s={1.05} fill="#F4F1EA" t={t} gallop={1} />
        <Rider x={975} y={830} s={1.0} fill={K.cream} t={t} />
        {Array.from({length: 14}, (_, i) => {
          const p = ((t * 1.6 + random(`dp${i}`)) % 1 + 1) % 1;
          return <circle key={i} cx={760 - p * 380 + random(`dx${i}`) * 80} cy={830 - p * 60 - random(`dy${i}`) * 40} r={6 + p * 18} fill={K.gold} opacity={(1 - p) * 0.45} />;
        })}
      </g>
    </svg>
  </AbsoluteFill>
);

const BuildScene: React.FC<{t: number; fps: number}> = ({t, fps}) => {
  // "me": she steps out of her photo onto the white
  const out = ip(t, [ME_AT, ME_AT + 0.5], [0, 1], INOUT);
  const cardFade = ip(t, [ME_AT + 0.35, ME_AT + 0.6], [1, 0]);
  const cardX = ip(out, [0, 1], [BL + 88, 760]);
  const cardY = ip(out, [0, 1], [BT + 95, 600]);
  const cardS = ip(out, [0, 1], [0.25, 1]);
  // "a white Arabian horse": the key flies over, dissolves, particles gather into the horse
  const keyFly = ip(t, [HORSE_AT, HORSE_AT + 0.35], [0, 1], INOUT);
  const keyGone = ip(t, [HORSE_AT + 0.35, HORSE_AT + 0.45], [1, 0]);
  const gather = ip(t, [HORSE_AT + 0.35, HORSE_AT + 0.75], [0, 1], INOUT);
  const horseO = ip(t, [HORSE_AT + 0.6, HORSE_AT + 0.9], [0, 1]);
  // "the desert at night": the kit dots fly out and fill the regions
  const dotT = (i: number) => ip(t, [DESERT_AT + i * 0.1, DESERT_AT + i * 0.1 + 0.3], [0, 1], INOUT);
  const sky = ip(t, [DESERT_AT + 0.25, DESERT_AT + 0.55], [0, 1], INOUT);
  const dunes = sp(t, DESERT_AT + 0.35, fps);
  const creamP = ip(t, [DESERT_AT + 0.45, DESERT_AT + 0.6], [0, 1]);
  const chipIn = ip(t, [ME_AT, ME_AT + 0.4], [0, 1], INOUT);
  const sweep = ip(t, [SWEEP_AT, SWEEP_AT + 0.4], [0, 100], INOUT);
  const push = 1 + 0.025 * Math.max(0, t - ME_AT);
  const targets: [number, number][] = [
    [960, 150],
    [960, 900],
    [760, 560],
  ];
  const chipPos: [number, number] = [ip(chipIn, [0, 1], [BL + 166, 70]), ip(chipIn, [0, 1], [BT + 94, 64])];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${push})`}}>
        <AbsoluteFill style={{background: '#FFFFFF'}} />
        <AbsoluteFill style={{background: K.mid, clipPath: `inset(0 0 ${100 - sky * 100}% 0)`}} />
        {dunes > 0 ? <DuneLayer color={K.gold} rise={dunes} t={t} /> : null}
        {dunes > 0 ? (
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <circle cx={1350} cy={260} r={70 * dunes} fill={K.gold} />
          </svg>
        ) : null}
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <ellipse cx={1140} cy={842} rx={260} ry={18} fill="rgba(0,0,0,.08)" opacity={horseO} />
          <ellipse cx={760} cy={842} rx={110} ry={14} fill="rgba(0,0,0,.08)" opacity={out} />
          <g opacity={horseO} style={{filter: horseO < 1 ? `blur(${(1 - horseO) * 10}px)` : undefined}}>
            <Horse x={1120} y={840} s={0.95} fill={mix('#D9D6CF', '#F4F1EA', sky)} t={t} />
          </g>
          {t >= ME_AT + 0.25 ? <Woman x={760} y={840} s={1.18} fill={mix('#2A2320', K.cream, creamP)} hairFill={mix('#2A2320', '#3A2418', creamP)} t={t} /> : null}
          {/* particles */}
          {t >= HORSE_AT + 0.35 && horseO < 1
            ? Array.from({length: 70}, (_, i) => {
                const sx = 960 + (random(`px${i}`) - 0.5) * 360;
                const sy = 560 + (random(`py${i}`) - 0.5) * 60;
                const a = random(`pa${i}`) * Math.PI * 2;
                const rr = Math.sqrt(random(`pr${i}`));
                const tx = 1120 + Math.cos(a) * 190 * rr + 30;
                const ty = 840 - 200 + Math.sin(a) * 110 * rr;
                return <circle key={i} cx={sx + (tx - sx) * gather} cy={sy + (ty - sy) * gather} r={3 + 3 * random(`ps${i}`)} fill="#B9B4AA" opacity={1 - horseO} />;
              })
            : null}
        </svg>
        {/* the selfie card she steps out of */}
        {t >= ME_AT && cardFade > 0 ? (
          <div style={{position: 'absolute', left: cardX, top: cardY, transform: `translate(-50%, -50%) scale(${cardS})`, opacity: cardFade}}>
            <SelfieCard w={420} h={525} t={1.6} radius={28} />
          </div>
        ) : null}
        {/* the flying key */}
        {t >= HORSE_AT && keyGone > 0 ? (
          <div
            style={{
              position: 'absolute',
              left: ip(keyFly, [0, 1], [900, 1150]),
              top: ip(keyFly, [0, 1], [620, 470]),
              transform: `translate(-50%, -50%) scale(${1 + 0.6 * keyFly})`,
              opacity: keyGone,
              padding: '2px 10px',
              borderRadius: 10,
              background: 'rgba(131,55,241,.16)',
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: 34,
              color: K.ink,
              whiteSpace: 'nowrap',
            }}
          >
            a white Arabian horse
          </div>
        ) : null}
        {/* the three kit dots fly to their regions */}
        {[K.mid, K.gold, K.cream].map((c, i) => {
          const p = dotT(i);
          if (t < DESERT_AT || p >= 1) return null;
          const [x0, y0] = chipPos;
          const [x1, y1] = targets[i];
          const mx = (x0 + x1) / 2 + 300;
          const my = Math.min(y0, y1) - 120;
          const bx = (1 - p) * (1 - p) * x0 + 2 * (1 - p) * p * mx + p * p * x1;
          const by = (1 - p) * (1 - p) * y0 + 2 * (1 - p) * p * my + p * p * y1;
          return <div key={c} style={{position: 'absolute', left: bx - 16, top: by - 16, width: 32, height: 32, borderRadius: 16, background: c, border: '2px solid rgba(255,255,255,.8)', boxShadow: `0 0 24px ${c}`}} />;
        })}
        {/* the real film arrives behind the sweep */}
        {t >= SWEEP_AT ? (
          <AbsoluteFill style={{clipPath: `inset(0 ${100 - sweep}% 0 0)`}}>
            <FilmArt t={t} />
          </AbsoluteFill>
        ) : null}
        {t >= SWEEP_AT && sweep < 100 ? (
          <div style={{position: 'absolute', top: 0, bottom: 0, left: `${sweep}%`, width: 8, marginLeft: -4, background: '#FFF6E0', boxShadow: `0 0 40px 18px rgba(217,164,65,.8), 0 0 120px 40px rgba(243,234,216,.5)`}} />
        ) : null}
      </AbsoluteFill>
      <div style={{position: 'absolute', left: chipPos[0], top: chipPos[1] - 24}}>
        <KitChip t={t} fps={fps} at={-1} pulses={[FILM_AT + 0.1]} />
      </div>
      <Tag text={t < SWEEP_AT ? 'motion design from the real output’s first frame' : 'the real AdFlex film: Sama galloping on a white horse'} dark={t < DESERT_AT + 0.4} o={0.9} />
    </AbsoluteFill>
  );
};

const FilmScene: React.FC<{t: number; fps: number}> = ({t, fps}) => {
  const push = 1 + 0.025 * (t - ME_AT) + 0.03 * ip(t, [FILM_AT, WIPE_AT], [0, 1]);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${push})`}}>
        <FilmArt t={t} drift={ip(t, [FILM_AT, WIPE_AT], [0, 120], INOUT)} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 70, top: 40}}>
        <KitChip t={t} fps={fps} at={-1} pulses={[FILM_AT + 0.1]} />
      </div>
      <CornerLabel text="A FILM" at={FILM_AT + 0.3} out={WIPE_AT - 0.2} t={t} />
      <Tag text="the real AdFlex film: Sama galloping on a white horse" o={0.9} />
    </AbsoluteFill>
  );
};

/* ---------- 4. horse wipe → ads ---------- */
const ADS_AT = 9.9;
const POSTS_AT = 12.4;
const AdCard: React.FC<{t: number; ar?: boolean}> = ({t, ar}) => (
  <div style={{width: 500, height: 625, borderRadius: 22, overflow: 'hidden', position: 'relative', background: K.mid}}>
    <div style={{position: 'absolute', left: -(960 * 0.62 - 250) - 40, top: 0, width: 1920, height: 1080, transform: 'scale(.62)', transformOrigin: 'top left'}}>
      <FilmArt t={t} />
    </div>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(11,13,42,.85) 0%, rgba(11,13,42,0) 45%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 28, textAlign: 'center', ...cond(900, 125), fontSize: 24, letterSpacing: 8, color: K.cream}}>LAYL</div>
    <div
      style={{
        position: 'absolute',
        left: 24,
        right: 24,
        top: 76,
        textAlign: 'center',
        color: K.gold,
        ...(ar ? {fontFamily: 'CairoV', fontWeight: 900, fontSize: 54, lineHeight: 1.2, direction: 'rtl' as const} : {...cond(900, 100), fontSize: 60, lineHeight: 0.95}),
      }}
    >
      {ar ? 'المجموعة الجديدة' : 'NEW COLLECTION'}
    </div>
  </div>
);

const AdsScene: React.FC<{t: number; fps: number}> = ({t, fps}) => {
  const out = ip(t, [POSTS_AT, POSTS_AT + 0.2], [0, 1], IN);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: 'blur(8px) brightness(.45)', transform: `scale(${1.08 + 0.02 * (t - ADS_AT)})`}}>
        <FilmArt t={t} drift={120} />
      </AbsoluteFill>
      <MBlur id="adsw" x={out * 60}>
        <AbsoluteFill style={{transform: `translateX(${-2300 * out}px)`}}>
          {[0, 1].map((i) => {
            const p = sp(t, ADS_AT + 0.05 + i * 0.05, fps);
            const flash = decay(t, ADS_AT + 0.2 + i * 0.05, 0.15);
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: 960 + (i === 0 ? -290 : 290) - 250,
                  top: 540 - 312,
                  transform: `translateY(${(1 - p) * 140}px) scale(${0.9 + 0.1 * p})`,
                  opacity: Math.min(1, p * 1.6),
                  borderRadius: 24,
                  boxShadow: `0 30px 80px rgba(0,0,0,.5), 0 0 0 ${3 + 4 * flash}px rgba(217,164,65,${0.35 + 0.65 * flash})`,
                }}
              >
                <AdCard t={t} ar={i === 1} />
              </div>
            );
          })}
        </AbsoluteFill>
      </MBlur>
      <div style={{position: 'absolute', left: 70, top: 40}}>
        <KitChip t={t} fps={fps} at={-1} pulses={[ADS_AT + 0.2]} />
      </div>
      <CornerLabel text="ADS IN ANY LANGUAGE" at={ADS_AT + 0.4} out={POSTS_AT - 0.2} t={t} />
      <Tag text="the real EN + AR ads from the run" o={0.9} />
    </AbsoluteFill>
  );
};

/* ---------- 5. a week of posts → into the phone feed ---------- */
const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const TILE_GRADS = [
  [K.mid, K.gold],
  ['#2B2F6B', K.cream],
  [K.gold, '#7A4E1F'],
  [K.cream, K.gold],
  ['#0B0D2A', '#3A3F8A'],
  [K.gold, K.mid],
  ['#2B2F6B', K.gold],
];
const PHONE = {w: 440, h: 900};
const PostTile: React.FC<{i: number; w: number; h: number; t: number}> = ({i, w, h, t}) => (
  <div style={{width: w, height: h, borderRadius: 18, overflow: 'hidden', position: 'relative', background: `linear-gradient(160deg, ${TILE_GRADS[i][0]}, ${TILE_GRADS[i][1]})`}}>
    <svg viewBox="0 0 200 250" width={w} height={h} style={{position: 'absolute'}}>
      {i % 2 === 0 ? <Horse x={100} y={235} s={0.32} fill="#F4F1EA" t={t} gallop={i === 0 ? 1 : 0} /> : <Woman x={100} y={250} s={0.62} fill={K.cream} t={t} />}
    </svg>
    <div style={{position: 'absolute', left: 10, top: 10, padding: '3px 10px', borderRadius: 999, background: 'rgba(255,255,255,.9)', ...cond(800, 90), fontSize: Math.max(14, w * 0.08), color: K.ink}}>{DAYS[i]}</div>
  </div>
);

const PostsScene: React.FC<{t: number; fps: number}> = ({t, fps}) => {
  const toPhone = ip(t, [13.35, 13.85], [0, 1], INOUT);
  const phoneIn = sp(t, 13.3, fps);
  const scrollP = ip(t, [13.95, 14.4], [0, 1], IN);
  const settle = sp(t, 14.4, fps);
  const colH = 470;
  const scroll = -(scrollP * 0.85 + settle * 0.15) * colH * 4;
  const scrollBlur = t > 13.95 && t < 14.5 ? Math.min(40, Math.abs(scroll - (-(ip(t - 1 / fps, [13.95, 14.4], [0, 1], IN) * 0.85 + sp(t - 1 / fps, 14.4, fps) * 0.15) * colH * 4)) * 0.6) : 0;
  return (
    <AbsoluteFill style={{background: `radial-gradient(70% 70% at 50% 45%, #23265A, ${K.mid} 60%, #090A1E)`}}>
      <AbsoluteFill style={{transform: `scale(${1 + 0.02 * (t - POSTS_AT)})`}}>
        <div
          style={{
            position: 'absolute',
            left: 960 - PHONE.w / 2 - 14,
            top: 540 - PHONE.h / 2 - 14,
            width: PHONE.w + 28,
            height: PHONE.h + 28,
            borderRadius: 64,
            background: '#050505',
            boxShadow: '0 40px 120px rgba(0,0,0,.6)',
            opacity: Math.min(1, phoneIn * 1.4),
            transform: `scale(${0.9 + 0.1 * phoneIn})`,
          }}
        />
        <div style={{position: 'absolute', left: 960 - PHONE.w / 2, top: 540 - PHONE.h / 2, width: PHONE.w, height: PHONE.h, borderRadius: 52, overflow: toPhone > 0.98 ? 'hidden' : 'visible'}}>
          <MBlur id="feed" y={scrollBlur}>
            {DAYS.map((_, i) => {
              const land = sp(t, POSTS_AT + 0.2 + i * 0.04, fps);
              const rowX = -(960 - PHONE.w / 2) + 960 + (i - 3) * 236 - 105;
              const rowY = -(540 - PHONE.h / 2) + 540 - 130;
              const colX = 20;
              const colY = 20 + i * colH + scroll;
              const x = ip(toPhone, [0, 1], [rowX + (1 - land) * 700, colX]);
              const y = ip(toPhone, [0, 1], [rowY, colY]);
              const w = ip(toPhone, [0, 1], [210, PHONE.w - 40]);
              const h = ip(toPhone, [0, 1], [262, colH - 20]);
              return (
                <div key={i} style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, land * 1.5)}}>
                  <PostTile i={i} w={w} h={h} t={t} />
                </div>
              );
            })}
          </MBlur>
        </div>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 70, top: 40}}>
        <KitChip t={t} fps={fps} at={-1} pulses={[POSTS_AT + 0.35]} />
      </div>
      <CornerLabel text="A WEEK OF POSTS" at={POSTS_AT + 0.5} out={15.2} t={t} />
      <Tag text="7 real post drafts from the run" o={0.9} />
    </AbsoluteFill>
  );
};

/* ---------- 6. pull back to people → the thread → loop ---------- */
const PEOPLE_AT = 15.4;
const THREAD_AT = 16.6;
const LOOP_AT = 18.0;
const PH_S = 0.36;
const PeopleScene: React.FC<{t: number; fps: number}> = ({t, fps}) => {
  const back = ip(t, [PEOPLE_AT, PEOPLE_AT + 0.8], [1 / PH_S, 1], INOUT);
  const inAgain = ip(t, [THREAD_AT, THREAD_AT + 0.35], [1, 1 / PH_S], IN);
  const s = t < THREAD_AT ? back : inAgain;
  return (
    <AbsoluteFill style={{transformOrigin: '960px 540px', transform: `scale(${s})`}}>
      <OpenScene t={1.0} fps={fps} still />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <Woman x={700} y={1180} s={1.4} fill="#1A1210" t={t} />
        <Woman x={1230} y={1190} s={1.35} fill="#1A1210" t={t + 1} />
        <Woman x={1450} y={1240} s={1.2} fill="#1A1210" t={t + 2} />
        <Woman x={960} y={1260} s={1.5} fill="#120C0A" t={t + 0.5} />
      </svg>
      <div style={{position: 'absolute', left: 960 - (PHONE.w * PH_S) / 2, top: 540 - (PHONE.h * PH_S) / 2, width: PHONE.w * PH_S, height: PHONE.h * PH_S, borderRadius: 52 * PH_S, overflow: 'hidden', background: K.mid, boxShadow: '0 0 0 5px #050505, 0 0 60px rgba(243,234,216,.5)'}}>
        <div style={{transform: `scale(${PH_S})`, transformOrigin: 'top left', position: 'absolute', left: 0, top: 0, width: PHONE.w, height: PHONE.h}}>
          {[3, 4].map((i, k) => (
            <div key={i} style={{position: 'absolute', left: 20, top: 20 + k * 470 - 60}}>
              <PostTile i={i} w={PHONE.w - 40} h={450} t={t} />
            </div>
          ))}
        </div>
      </div>
      <AbsoluteFill style={{background: '#fff', opacity: ip(t, [THREAD_AT + 0.1, THREAD_AT + 0.35], [0, 1])}} />
      {t < THREAD_AT ? <Tag text="Sama + Lea, Dana, Maya laughing at the feed (rooftop)" o={ip(t, [PEOPLE_AT + 0.6, PEOPLE_AT + 0.8], [0, 0.9])} /> : null}
    </AbsoluteFill>
  );
};

const ThreadScene: React.FC<{t: number; fps: number}> = ({t, fps}) => {
  const a = THREAD_AT + 0.35;
  const item = (i: number) => sp(t, a + 0.1 + i * 0.05, fps);
  const endLine = ip(t, [a + 0.45, a + 0.7], [0, 1]);
  return (
    <AbsoluteFill style={{background: '#fff', transform: `scale(${1.04 - 0.04 * ip(t, [a, LOOP_AT], [0, 1])})`}}>
      <div style={{position: 'absolute', right: 220, top: 70, width: 900, padding: '22px 28px', borderRadius: 28, background: '#F1F1F3', opacity: item(0), transform: `translateY(${(1 - item(0)) * 30}px)`}}>
        <PromptText t={t} staticAll size={26} />
      </div>
      <div style={{position: 'absolute', left: 220, top: 330, display: 'flex', alignItems: 'center', gap: 10, fontFamily: SANS, fontSize: 22, color: '#666', opacity: item(1)}}>
        <Img src={staticFile('adflex-logo.png')} style={{height: 22}} /> used AdFlex
      </div>
      <div style={{position: 'absolute', left: 220, top: 375, display: 'flex', gap: 18}}>
        <div style={{width: 560, height: 315, borderRadius: 18, overflow: 'hidden', position: 'relative', opacity: item(2), transform: `scale(${0.92 + 0.08 * item(2)})`}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${560 / 1920})`, transformOrigin: 'top left'}}>
            <FilmArt t={t} drift={120} />
          </div>
        </div>
        {[0, 1].map((i) => (
          <div key={i} style={{width: 252, height: 315, borderRadius: 18, overflow: 'hidden', opacity: item(3 + i), transform: `scale(${0.92 + 0.08 * item(3 + i)})`}}>
            <div style={{transform: `scale(${252 / 500})`, transformOrigin: 'top left'}}>
              <AdCard t={t} ar={i === 1} />
            </div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 220, top: 710, display: 'flex', gap: 14}}>
        {DAYS.map((_, i) => (
          <div key={i} style={{opacity: item(5 + i), transform: `scale(${0.9 + 0.1 * item(5 + i)})`}}>
            <PostTile i={i} w={156} h={195} t={t} />
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 52, textAlign: 'center', ...cond(700, 100), fontSize: 30, letterSpacing: 6, color: K.ink, opacity: endLine}}>
        ADFLEX · WORKS WITH THE AI YOU ALREADY USE
      </div>
      <Tag text="the real ChatGPT thread (screen recording)" dark o={0.9} />
    </AbsoluteFill>
  );
};

/* ---------- timeline ---------- */
export const Astra: React.FC = () => {
  const {t, fps} = useT();
  const flood = ip(t, [2.0, 2.2], [0, 1], IN) * (t < 2.25 ? 1 : 0);
  const wipeX = ip(t, [WIPE_AT - 0.12, WIPE_AT + 0.14], [2600, -2600], INOUT);
  return (
    <AbsoluteFill style={{background: '#000', fontFamily: COND}}>
      {win(t, 0, 2.25) ? <OpenScene t={t} fps={fps} /> : null}
      {win(t, 0, 2.3) ? <TitleBlock t={t} fps={fps} /> : null}
      {flood > 0 ? <AbsoluteFill style={{background: `radial-gradient(circle at 1018px 450px, #fff ${flood * 120}%, rgba(255,255,255,${flood}) 100%)`, opacity: flood}} /> : null}
      {win(t, 2.25, ME_AT + 1.0) ? <ChatScene t={t} fps={fps} /> : null}
      {win(t, ME_AT, FILM_AT) ? <BuildScene t={t} fps={fps} /> : null}
      {win(t, FILM_AT, WIPE_AT + 0.01) ? <FilmScene t={t} fps={fps} /> : null}
      {win(t, WIPE_AT, POSTS_AT + 0.2) ? <AdsScene t={t} fps={fps} /> : null}
      {win(t, WIPE_AT - 0.12, WIPE_AT + 0.14) ? (
        <MBlur id="hwipe" x={60}>
          <svg width={1920} height={1080} style={{position: 'absolute', transform: `translateX(${wipeX}px)`}}>
            <ellipse cx={960} cy={560} rx={1500} ry={900} fill="#F4F1EA" />
          </svg>
        </MBlur>
      ) : null}
      {win(t, POSTS_AT + 0.15, PEOPLE_AT) ? <PostsScene t={t} fps={fps} /> : null}
      {win(t, PEOPLE_AT, THREAD_AT + 0.36) ? <PeopleScene t={t} fps={fps} /> : null}
      {win(t, THREAD_AT + 0.35, ASTRA_S + 1) ? <ThreadScene t={t} fps={fps} /> : null}
      {t >= LOOP_AT ? (
        <AbsoluteFill style={{opacity: ip(t, [LOOP_AT, ASTRA_S], [0, 1], INOUT)}}>
          <OpenScene t={0} fps={fps} still />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
