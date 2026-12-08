/* Cut v7 = production.md "Transitions v7": the hand-overs are real camera moves (three Magi 2 first→last-frame
 * shots, T1–T3) or exact match cuts; no flashes, streaks, prism fringe, whips or pixel bursts. Camera moves are steady.
 * Title → T1 (over her shoulder, through the screen, onto the real composer) → she types and sends → cut on action:
 * she gets up and leaves → T2 (the empty desk, through the screen into a purple space) → ALFA's world, one steady
 * camera: Research → Plan → into Thursday's ad → match on shape: the same ad, the camera slides among the ads to the
 * reel, which opens → match on shape: the reel's crescent → the same crescent in her hands at the bench →
 * T3 (night → morning, she's back) → end line. Text: style 5a (StackType, calm exit). Local frames at 30 fps. */
import React from 'react';
import {AbsoluteFill, Freeze, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';

import {JobCard, Still} from './kit';
import {Cam, INOUT, ip, OUT} from './lib';
import {Ask, ASK_SEND, End} from './scenes';
import {At, PlanCard} from './ScreenDive';
import {IntroStretch, S_LEN, t1Frame, TM_FAST} from './IntroLight';
import {StackType} from './StackType';
import {Dust, P, PLAN, PLAN_H, Pose, REEL, Space, SPACE_BG, THU, Title6, visible} from './v6';

/* ---------- timeline ---------- */
const LEN = {title: 42, t1: 92, ask: ASK_SEND + 10, room: 54, t2: 87, a: 100, b: 76, bench: 48, t3: 89, end: 24};
const X_T1_ASK = 8; // T1's last frames dissolve into the composer
const X_T2_A = 14; // T2's purple space dissolves into ALFA's world
const X_T3_END = 8;
type Len = typeof LEN;
const build = (L: Len) => {
  const t: Record<string, [number, number]> = {};
  let c = 0;
  const put = (k: keyof typeof LEN, overlap = 0) => {
    c -= overlap;
    t[k] = [c, c + L[k]];
    c += L[k];
  };
  put('title');
  put('t1');
  put('ask', X_T1_ASK);
  put('room');
  put('t2');
  put('a', X_T2_A);
  put('b');
  put('bench');
  put('t3');
  put('end', X_T3_END);
  return {t, total: c};
};
const at0 = build(LEN);
export const T7 = at0.t;
export const DURATION7 = at0.total;

/* v8: the light "Stretch" intro (IntroLight.tsx, team pick 2026-12-05) replaces the title; T1 plays inside its letters
 * from frame 0 and simply carries on, easing from 1× to 1.5×. */
const T1_8_LEN = (() => {
  let n = 0;
  while (t1Frame(S_LEN + n, S_LEN) < 155) n++;
  return n + 1;
})();
const LEN8: Len = {...LEN, title: S_LEN, t1: T1_8_LEN};
const at8 = build(LEN8);
export const T8 = at8.t;
export const DURATION8 = at8.total;
const T1After: React.FC<{fast?: boolean}> = ({fast}) => {
  const f = useCurrentFrame();
  const len = fast ? TM_FAST.len : S_LEN;
  const ex = fast ? 28 : 40;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Still src="t1-clip.mp4" frame={Math.round(t1Frame(f + len, len, fast ? TM_FAST.r1 : 1.5))} style={{width: 1920, height: 1080, objectFit: 'cover'}} />
      <AbsoluteFill style={{background: 'linear-gradient(200deg, rgba(5,3,12,.62) 0%, rgba(5,3,12,.25) 35%, rgba(5,3,12,0) 55%)', opacity: ip(f, [0, 8], [0, 1]) * ip(f, [ex, ex + 12], [1, 0])}} />
      <StackType lines={['One', 'message.']} accent="that's all it takes." at={fast ? 2 : 4} exitAt={ex} x={1040} y={70} size={112} calm cps={fast ? 64 : undefined} />
    </AbsoluteFill>
  );
};

/** A Magi clip (25 fps, generated audio), muted. `from` = composition frames to skip. */
const Clip: React.FC<{src: string; from?: number; pos?: string; rate?: number}> = ({src, from = 0, pos = '50% 50%', rate}) => (
  <OffthreadVideo src={staticFile(src)} muted trimBefore={from} playbackRate={rate} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}} />
);

/** Clip frame (composition frames) for a speed that eases from r0 to r1 between local frames f0 and f1. */
const ramp = (f: number, from: number, f0: number, f1: number, r0: number, r1: number) => {
  let x = from;
  for (let i = 0; i < f; i++) x += ip(i + 0.5, [f0, f1], [r0, r1], INOUT);
  return x;
};

/** Cubic Hermite from (t0, z0, v0) to (t1, z1, v1): a camera that keeps its speed across a hand-over. */
const herm = (t: number, t0: number, t1: number, z0: number, z1: number, v0: number, v1: number) => {
  const d = t1 - t0;
  const s = Math.min(1, Math.max(0, (t - t0) / d));
  const s2 = s * s;
  const s3 = s2 * s;
  return (2 * s3 - 3 * s2 + 1) * z0 + (s3 - 2 * s2 + s) * d * v0 + (-2 * s3 + 3 * s2) * z1 + (s3 - s2) * d * v1;
};

/* ---------- 2. T1: over her shoulder → through the screen → the composer (Magi, first→last frame) ---------- */
const T1_FROM = 18; // 0.6 s: she's typing
const T1_RATE = 1.5; // 0.6 → 5.2 s in 92 frames
const T1Shot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Clip src="t1-clip.mp4" from={T1_FROM} rate={T1_RATE} />
      <AbsoluteFill style={{background: 'linear-gradient(200deg, rgba(5,3,12,.62) 0%, rgba(5,3,12,.25) 35%, rgba(5,3,12,0) 55%)', opacity: ip(f, [44, 56], [1, 0])}} />
      <StackType lines={['One', 'message.']} accent="that's all it takes." at={6} exitAt={44} x={1040} y={70} size={112} calm />
      <AbsoluteFill style={{background: '#000', opacity: ip(f, [0, 12], [1, 0], OUT)}} />
    </AbsoluteFill>
  );
};

/* ---------- 3. the composer: eases in from the whole UI (T1's last frame), she types, Send ---------- */
const Ask7: React.FC<{k?: number}> = ({k = 1}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{opacity: ip(f, [0, X_T1_ASK], [0, 1])}}>
      {k === 1 ? <Ask intro={22} calm /> : <Freeze frame={f * k}><Ask intro={22} calm /></Freeze>}
    </AbsoluteFill>
  );
};

/* ---------- 4. cut on action: she pressed Send, she gets up and leaves (leave clip 0.9 → 3.6 s) ---------- */
const ROOM_FROM = 27;
const ROOM_RATE = 1.5; // reaches 3.6 s (108) in 54 frames: T2's first frame
const Room: React.FC<{rate?: number}> = ({rate = ROOM_RATE}) => <Clip src="leave-clip.mp4" from={ROOM_FROM} rate={rate} />;

/* ---------- 5. T2: the empty desk → a slow dolly through the laptop screen → a purple space (Magi) ---------- */
const T2_RATE = 1.35;
const T2Shot: React.FC<{rate?: number}> = ({rate = T2_RATE}) => <Clip src="t2-clip.mp4" rate={rate} />;

/* ---------- 6a. ALFA's world: Research → Plan → into Thursday's ad, one steady camera ---------- */
const THU_DY = 21; // the PlanCard's title row is 21 px taller than v6's THU assumes (measured on the v7 render)
const LAND = 0.945; // the cell ends 18× its size: its label and purple ring are off-screen at the cut
const poseA7 = (t: number): Pose => ({
  x: ip(t, [44, LEN.a], [0, THU.x], INOUT),
  y: ip(t, [44, LEN.a], [0, THU.y + THU_DY], INOUT),
  // a slow drift past Research, then one smooth glide that lands in Thursday's cell (it fills the frame at 0.92 P)
  // the glide is eased in log(distance to the plan), so the plan grows at an even, easing rate and settles in the cell
  z: t <= 50 ? -100 - 8 * t : PLAN.z - P + Math.exp(herm(t, 50, LEN.a, Math.log(3200), Math.log(P * (1 - LAND)), -8 / 3200, 0)),
  yaw: ip(t, [30, 60], [0, -7], INOUT) + ip(t, [60, LEN.a - 4], [0, 7], INOUT),
  roll: ip(t, [44, 70], [0, -2], INOUT) + ip(t, [70, LEN.a - 4], [0, 2], INOUT),
});
const WorldA7: React.FC<{k?: number}> = ({k = 1}) => {
  const f = useCurrentFrame();
  const t = f * k; // world time: k > 1 plays the same camera move faster
  const cam = poseA7(t);
  const rz = -500;
  const r = (n: number) => n / k;
  return (
    <AbsoluteFill style={{opacity: ip(f, [0, X_T2_A], [0, 1])}}>
      <Space cam={cam}>
        <Dust cam={cam} seed="A" />
        {visible(rz, cam) ? (
          <At x={520} y={60} z={rz} ry={-16} w={1040} h={420} o={ip(rz - cam.z, [250, 520], [1, 0])}>
            <JobCard job="Research" x={0} y={0} doneAt={r(56)} rows={[{t: 'Scanning 3 competitor sites', at: r(8), done: r(28)}, {t: 'Comparing them with SAHAR', at: r(14), done: r(38)}, {t: '4 gaps your brand can own', at: r(20), done: r(48)}]} />
          </At>
        ) : null}
        <At x={PLAN.x} y={PLAN.y} z={PLAN.z} ry={ip(t, [50, LEN.a - 6], [-24, 0], INOUT)} w={1240} h={PLAN_H}>
          <PlanCard />
        </At>
      </Space>
    </AbsoluteFill>
  );
};

/* ---------- 6b. match on shape: Thursday's ad, full frame → the camera slides among the ads to the reel, which opens ---------- */
const CELL = {w: 420, h: 401}; // Thursday's cell is 157 × 150: the same crop, the same size on screen as at the end of 6a
const CELL_Z = P - (P * (1 - LAND) * 420) / 157.14; // 420 px at this depth = the cell at the end of 6a
const ADS7 = [
  {src: 'ad1.jpg', x: 0, y: -10, z: CELL_Z, ry: 0, ...CELL},
  {src: 'ad2.jpg', x: -700, y: -120, z: -900, ry: 18, w: 420, h: 560},
  {src: 'ad3.jpg', x: 760, y: 240, z: -1700, ry: -16, w: 420, h: 560},
  {src: 'ad4.jpg', x: -720, y: 180, z: -2400, ry: 16, w: 420, h: 560},
];
const GLIDE = 42;
const OPEN7: [number, number] = [GLIDE, GLIDE + 14];
/** The reel, mirrored: its crescent then opens the same way as the one in her hands at the bench.
 *  trim = 94 − the shot's real length, so the reel reaches 3.1 s (its crescent at MOON) on the cut to the bench. */
const Reel: React.FC<{pos?: string; trim: number}> = ({pos, trim}) => (
  <AbsoluteFill style={{scale: '-1 1'}}>
    <Clip src="reel-clip.mp4" from={trim} pos={pos} />
  </AbsoluteFill>
);
const MOON = {x: 839, y: 644}; // the mirrored reel's crescent, full bleed (measured on the v7 render)
const poseB7 = (u: number): Pose => ({
  x: ip(u, [0, 18], [0, 300], INOUT) - ip(u, [18, GLIDE], [0, 300], INOUT),
  y: -10,
  z: (REEL.z + 300) * ip(u, [0, GLIDE], [0, 1], INOUT),
});
const WorldB7: React.FC<{k?: number; len?: number}> = ({k = 1, len = LEN.b}) => {
  const u = useCurrentFrame() * k;
  const trim = 94 - len;
  const cam = poseB7(Math.min(u, GLIDE));
  const o = ip(u, OPEN7, [0, 1], INOUT);
  const s0 = P / (P + 300); // the reel card at rest, 300 px beyond its plane
  const card = {w: REEL.w * s0, h: REEL.h * s0};
  const push = 1 + 0.0068 * Math.max(0, u - OPEN7[1]);
  return (
    <AbsoluteFill>
      {u < GLIDE ? (
        <Space cam={cam}>
          <Dust cam={cam} seed="B" near={1000} far={-4200} />
          {ADS7.map((a, i) =>
            visible(a.z, cam) ? (
              <At key={i} x={a.x} y={a.y} z={a.z} ry={a.ry} w={a.w} h={a.h}>
                <Img src={staticFile(a.src)} style={{width: a.w, height: a.h, objectFit: 'cover', borderRadius: 16, boxShadow: '0 40px 90px rgba(0,0,0,.55), 0 0 0 1.5px rgba(255,230,190,.25)'}} />
              </At>
            ) : null,
          )}
          <At x={0} y={-10} z={REEL.z} w={REEL.w} h={REEL.h}>
            <div style={{position: 'relative', width: REEL.w, height: REEL.h, borderRadius: 18, overflow: 'hidden', boxShadow: '0 0 0 2px rgba(185,150,255,.5), 0 0 80px rgba(131,55,241,.6)'}}>
              <Reel trim={trim} />
            </div>
          </At>
        </Space>
      ) : (
        <AbsoluteFill style={{background: SPACE_BG}}>
          <Space cam={cam}>
            <Dust cam={cam} seed="B" near={1000} far={-4200} />
          </Space>
          {/* the card, now flat at exactly its 3D size, opens to full bleed; then a slow push toward the crescent */}
          <Cam s={push} ox={MOON.x} oy={MOON.y}>
            <div style={{position: 'absolute', left: (960 - card.w / 2) * (1 - o), top: (540 - card.h / 2) * (1 - o), width: card.w + (1920 - card.w) * o, height: card.h + (1080 - card.h) * o, borderRadius: 14 * (1 - o), overflow: 'hidden', boxShadow: `0 0 0 ${2 * (1 - o)}px rgba(185,150,255,.5), 0 0 80px rgba(131,55,241,${0.6 * (1 - o)})`}}>
              <Reel trim={trim} pos={`50% ${50 + 14 * o}%`} />
            </div>
          </Cam>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ---------- 7. match on shape: the reel's crescent → the same crescent in her hands; the camera eases back to her ---------- */
const PENDANT = {x: 573, y: 736}; // the crescent in bench2-clip at 2.4 s (measured on the v7 render)
const MATCH_S = 3.2; // reel crescent ≈ 310 × 240 px at the cut, the bench one ≈ 85 × 80
const Bench7: React.FC<{fast?: boolean}> = ({fast}) => {
  const f = useCurrentFrame();
  const back = ip(f, [0, fast ? 28 : 40], [0, 1], INOUT);
  const s = MATCH_S + (1.04 - MATCH_S) * back;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Cam s={s} x={(MOON.x - PENDANT.x) * (1 - back)} y={(MOON.y - PENDANT.y) * (1 - back)} ox={PENDANT.x} oy={PENDANT.y}>
        <Clip src="bench2-clip.mp4" from={72} />
      </Cam>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,3,12,.55) 0%, rgba(5,3,12,.2) 38%, rgba(5,3,12,0) 60%)', opacity: ip(f, [0, 12], [0, 1])}} />
      <StackType lines={['You do', 'the craft.']} accent="ALFA does the rest." at={fast ? 3 : 6} exitAt={fast ? 27 : 40} x={110} y={70} size={124} calm cps={fast ? 64 : undefined} />
    </AbsoluteFill>
  );
};

/* ---------- 8. T3: the empty desk, night → sunrise, she walks back in and sits (Magi); a speed ramp 2× → 1.2× ---------- */
const t3Frame = (f: number) => ramp(f, 15, 30, 50, 2.0, 1.2);
const t3Fast = (f: number) => ramp(f, 15, 18, 32, 2.8, 1.6);
const T3_9_LEN = (() => {
  let n = 0;
  while (t3Fast(n) < 155) n++;
  return n;
})();
const T3Shot: React.FC<{fast?: boolean}> = ({fast}) => {
  const f = useCurrentFrame();
  const len = fast ? T3_9_LEN : LEN.t3;
  const txt = fast ? len - 42 : 42; // the text comes in once it's morning
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Still src="t3-clip.mp4" frame={Math.min(155, Math.round((fast ? t3Fast : t3Frame)(f)))} style={{width: 1920, height: 1080, objectFit: 'cover'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 42% 50% at 80% 26%, rgba(5,3,12,.66) 0%, rgba(5,3,12,.35) 55%, rgba(5,3,12,0) 100%)', opacity: ip(f, [txt - 6, txt + 6], [0, 1])}} />
      <StackType lines={['Your brand.', 'Live.']} accent="by morning." at={txt} exitAt={len - 10} x={1240} y={110} size={108} calm cps={fast ? 64 : undefined} />
    </AbsoluteFill>
  );
};

/* ---------- the cut ---------- */
const S: React.FC<{name: string; t: [number, number]; children: React.ReactNode}> = ({name, t, children}) => (
  <Sequence name={name} from={t[0]} durationInFrames={t[1] - t[0]}>
    {children}
  </Sequence>
);
const FadeIn: React.FC<{len: number; children: React.ReactNode}> = ({len, children}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{opacity: ip(f, [0, len], [0, 1])}}>{children}</AbsoluteFill>;
};

const RoomText: React.FC<{room: number; fast?: boolean}> = ({room, fast}) => {
  const f = useCurrentFrame();
  const ex = fast ? room + 6 : room + 26;
  return (
    <>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,3,12,.55) 0%, rgba(5,3,12,.2) 40%, rgba(5,3,12,0) 60%)', opacity: ip(f, [ex, ex + 12], [1, 0])}} />
      <StackType lines={['You log', 'off.']} accent="ALFA logs on." at={fast ? 2 : 4} exitAt={ex} x={560} y={80} size={130} calm cps={fast ? 64 : undefined} />
    </>
  );
};

/* v9 (team: «الانترو بطئ وبدو سرعة والمشاهد نفسها بدها سرعة»): the same cut, every shot faster; the transitions and
 * match cuts stay. Intro 1.2 s, T1 2×, Ask 1.7×, the room 2×, T2 2×, the world 1.4×, the bench ease-back 0.9 s,
 * T3 2.8× → 1.6×, text typed at 64 letters a second. */
const ASK_K = 1.7;
const T1_9_LEN = (() => {
  let n = 0;
  while (t1Frame(TM_FAST.len + n, TM_FAST.len, TM_FAST.r1) < 155) n++;
  return n + 1;
})();
const LEN9: Len = {title: TM_FAST.len, t1: T1_9_LEN, ask: Math.ceil((ASK_SEND + 8) / ASK_K), room: 40, t2: 58, a: 72, b: 56, bench: 36, t3: T3_9_LEN, end: 22};
const at9 = build(LEN9);
export const T9 = at9.t;
export const DURATION9 = at9.total;

type CutCfg = {T: typeof T7; L: Len; v8?: boolean; fast?: boolean};
const Cut: React.FC<{cfg: CutCfg}> = ({cfg: {T: T7, L, v8, fast}}) => {
  const cps = fast ? 64 : undefined;
  // world text times: [from, length, exitAt] for Reading / Planning (in 6a) and Making (in 6b)
  const tx = fast
    ? {read: [2, 40, 30], plan: [38, L.a - 38, 23], make: [4, 42, 32]}
    : {read: [4, 52, 40], plan: [52, L.a - 52, 30], make: [6, 52, 40]};
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <S name="1 Title" t={T7.title}>{fast ? <IntroStretch tm={TM_FAST} /> : v8 ? <IntroStretch /> : <Title6 />}</S>
      <S name="2 T1 shoulder → composer" t={T7.t1}>{v8 || fast ? <T1After fast={fast} /> : <T1Shot />}</S>
      <S name="3 Ask" t={T7.ask}><Ask7 k={fast ? ASK_K : 1} /></S>
      <S name="4 She leaves" t={T7.room}><Room rate={fast ? 81 / L.room : undefined} /></S>
      <S name="5 T2 desk → through the screen" t={T7.t2}><T2Shot rate={fast ? 2 : undefined} /></S>
      <S name="6a World: Research → Plan → Thursday" t={T7.a}><WorldA7 k={LEN.a / L.a} /></S>
      <S name="6b World: the ads → the reel opens" t={T7.b}><WorldB7 k={LEN.b / L.b} len={L.b} /></S>
      <S name="7 Bench (crescent match)" t={T7.bench}><Bench7 fast={fast} /></S>
      <S name="8 T3 night → morning" t={T7.t3}><T3Shot fast={fast} /></S>
      <S name="9 End line" t={T7.end}><FadeIn len={X_T3_END}><End /></FadeIn></S>
      {/* text that runs across the invisible cut from the room into T2 */}
      <Sequence from={T7.room[0]} durationInFrames={L.room + (fast ? 20 : 40)}>
        <RoomText room={L.room} fast={fast} />
      </Sequence>
      {/* text in ALFA's world */}
      <Sequence from={T7.a[0] + tx.read[0]} durationInFrames={tx.read[1]}>
        <StackType lines={['Reading', 'your', 'competitors.']} accent="while you're away." at={0} exitAt={tx.read[2]} x={130} y={300} size={124} calm cps={cps} />
      </Sequence>
      <Sequence from={T7.a[0] + tx.plan[0]} durationInFrames={tx.plan[1]}>
        <StackType lines={['Planning', '14 days.']} accent="every channel." at={0} exitAt={tx.plan[2]} x={130} y={300} size={124} calm cps={cps} />
      </Sequence>
      <Sequence from={T7.b[0] + tx.make[0]} durationInFrames={tx.make[1]}>
        <StackType lines={['Making', 'your ads.']} accent="images + a reel." at={0} exitAt={tx.make[2]} x={130} y={300} size={124} calm cps={cps} />
      </Sequence>
    </AbsoluteFill>
  );
};
export const Video7: React.FC = () => <Cut cfg={{T: T7, L: LEN}} />;
export const Video8: React.FC = () => <Cut cfg={{T: T8, L: LEN8, v8: true}} />;
export const Video9: React.FC = () => <Cut cfg={{T: T9, L: LEN9, fast: true}} />;
