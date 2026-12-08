/* Cut v6 = production.md "Script v5" (Higgsfield motion): one continuous camera journey, transitions inside the picture.
 * Her room → into the laptop screen → ALFA's composer → purple flood → the room, she leaves → dive into the laptop →
 * ALFA's world (Research → Plan → through Thursday → the ads fly at the lens → the reel floods open → into the gold) →
 * out of the gold at her bench → whip → ALFA's world again → pull out through the screen → the room builds itself in
 * morning light → her phone → end line. Text: style 5a (StackType). Times: local frames at 30 fps. */
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, random, Sequence, staticFile, useCurrentFrame} from 'remotion';

import {AlfaTitle} from './alfaType';
import {JobCard, LAV, quadMatrix, Still, WAKE} from './kit';
import {Cam, Flash, IN, INOUT, ip, MBlur, OUT, Streaks, UI, whipIn, whipOut} from './lib';
import {Ask, ASK_SEND, EMPTY_AT, End, PHONE_AT, PhoneShot} from './scenes';
import {At, C, PlanCard, SCREEN} from './ScreenDive';
import {StackType} from './StackType';

export const T6 = {
  title: [0, 42],
  push: [42, 84],
  ask: [84, 136],
  leave: [136, 176],
  world: [176, 360], // the dive through Thursday lands at 176 + TH = 288 (9.6 s, 48 %)
  bench: [360, 408],
  world2: [408, 460],
  result: [460, 576],
  end: [576, 600],
} as const;
export const DURATION6 = 600;

/** A Magi clip (25 fps, generated audio), muted. `from` = composition frames to skip. */
const Clip: React.FC<{src: string; from?: number; pos?: string; rate?: number}> = ({src, from = 0, pos = '50% 50%', rate}) => (
  <OffthreadVideo src={staticFile(src)} muted trimBefore={from} playbackRate={rate} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}} />
);

/** Two tinted, sideways-offset copies of a layer: the prism fringe Higgsfield puts on every dive. */
const Fringe: React.FC<{amt: number; children: React.ReactNode}> = ({amt, children}) =>
  amt > 0.5 ? (
    <>
      {(['rgba(255,40,120,.55)', 'rgba(60,140,255,.55)'] as const).map((tint, i) => (
        <AbsoluteFill key={i} style={{translate: `${i ? amt : -amt}px 0`, opacity: 0.4, mixBlendMode: 'screen'}}>
          {children}
          <AbsoluteFill style={{background: tint, mixBlendMode: 'multiply'}} />
        </AbsoluteFill>
      ))}
    </>
  ) : null;

/* ================= ALFA's world: a deep purple space; the camera is a pose {x, y, z, yaw, roll} ================= */
export const P = 1100; // perspective
export type Pose = {x: number; y: number; z: number; yaw?: number; roll?: number};
export const SPACE_BG = 'radial-gradient(ellipse 80% 70% at 50% 45%, #3a1680 0%, #1a0a3d 45%, #07030f 100%)';

export const Dust: React.FC<{cam: Pose; seed: string; near?: number; far?: number}> = ({cam, seed, near = 900, far = -5200}) => (
  <>
    {Array.from({length: 90}, (_, i) => {
      const x = (random(`${seed}x${i}`) - 0.5) * 3600;
      const y = (random(`${seed}y${i}`) - 0.5) * 2200;
      const z = far + random(`${seed}z${i}`) * (near - far);
      const depth = z - cam.z;
      if (depth > P - 60) return null;
      const o = Math.min(1, Math.max(0, (depth + 2600) / 2600));
      return <div key={i} style={{position: 'absolute', left: 0, top: 0, width: 6, height: 6, borderRadius: 3, background: i % 3 ? '#C9AEFF' : '#fff', opacity: 0.25 + 0.6 * o, transform: `translate3d(${x}px, ${y}px, ${z}px)`, boxShadow: '0 0 12px 3px rgba(152,72,254,.6)'}} />;
    })}
  </>
);

export const Space: React.FC<{cam: Pose; children: React.ReactNode; bg?: string}> = ({cam, children, bg = SPACE_BG}) => (
  <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, perspective: P, perspectiveOrigin: '50% 50%'}}>
      <div style={{position: 'absolute', left: 960, top: 540, transformStyle: 'preserve-3d', transform: `rotateZ(${cam.roll ?? 0}deg) rotateY(${cam.yaw ?? 0}deg) translate3d(${-cam.x}px, ${-cam.y}px, ${-cam.z}px)`}}>
        {children}
      </div>
    </div>
  </AbsoluteFill>
);

/** Shows a world object only while it's in front of the camera (CSS 3D flips anything past the lens). */
export const visible = (z: number, cam: Pose) => z - cam.z < P - 80;

/* ---------- shot 5a: Research → Plan → through Thursday ---------- */
export const TH = 112; // local frame the camera reaches Thursday's cell
export const PLAN = {x: 700, y: -40, z: -2600};
export const PLAN_H = 452;
export const THU = {x: PLAN.x, y: PLAN.y + 181 - PLAN_H / 2}; // Thursday = the middle column, first row
const poseA = (t: number): Pose => ({
  x: ip(t, [60, TH], [0, THU.x], INOUT),
  y: ip(t, [60, TH], [0, THU.y], INOUT),
  // rush out of the screen and brake, drift past Research, then accelerate into Thursday (the cell fills the frame at d = 0.92 P)
  z: 900 - 1020 * ip(t, [0, 22], [0, 1], OUT) - 420 * ip(t, [22, 70], [0, 1], INOUT) - (900 - 1440 - (PLAN.z - 0.92 * P)) * ip(t, [70, TH], [0, 1], IN),
  yaw: ip(t, [50, 80], [0, -10], INOUT) + ip(t, [80, 106], [0, 10], INOUT),
  roll: ip(t, [60, 90], [0, -3], INOUT) + ip(t, [90, TH], [0, 3], INOUT),
});
export const WorldA: React.FC<{t: number}> = ({t}) => {
  const cam = poseA(t);
  const rz = -500;
  return (
    <Space cam={cam}>
      <Dust cam={cam} seed="A" />
      {visible(rz, cam) ? (
        <At x={640} y={60} z={rz} ry={-16} w={1040} h={420} o={ip(rz - cam.z, [560, 820], [1, 0])}>
          {/* JobCard reads the Sequence frame: the shot starts at world t 0 */}
          <JobCard job="Research" x={0} y={0} doneAt={52} rows={[{t: 'Scanning 3 competitor sites', at: 4, done: 24}, {t: 'Comparing them with SAHAR', at: 10, done: 34}, {t: '4 gaps your brand can own', at: 16, done: 44}]} />
        </At>
      ) : null}
      <At x={PLAN.x} y={PLAN.y} z={PLAN.z} ry={ip(t, [70, 104], [-24, 0], INOUT)} w={1240} h={PLAN_H}>
        <PlanCard />
      </At>
    </Space>
  );
};

/* ---------- shot 5b: out of Thursday among the ads flying at the lens; the reel card floods open; into the gold ---------- */
const ADS = [
  {src: 'ad1.jpg', x: 0, y: 0, z: 860, ry: 0}, // the Thursday cell's ad, filling the frame as we come out of it
  {src: 'ad2.jpg', x: 600, y: -90, z: -700, ry: -18},
  {src: 'ad3.jpg', x: -640, y: 250, z: -1500, ry: 18},
  {src: 'ad4.jpg', x: 620, y: 140, z: -2300, ry: -14},
];
export const REEL = {z: -3100, w: 360, h: 640};
const REEL_STOP = 36;
const FLOOD = 38;
const OPEN: [number, number] = [42, 54];
const GOLD: [number, number] = [56, 72];
export const GLINT = {x: 1090, y: 670}; // the crescent pendant in the full-bleed reel (pos 50% 64%)
export const B_LEN = 72;
const poseB = (u: number): Pose => ({x: 0, y: -10, z: (REEL.z + 300) * ip(u, [0, REEL_STOP], [0, 1], OUT)});
export const WorldB: React.FC = () => {
  const u = useCurrentFrame();
  const cam = poseB(u);
  const v = Math.abs(poseB(u).z - poseB(u - 1).z);
  const o = ip(u, OPEN, [0, 1], INOUT);
  const flood = ip(u, [FLOOD, FLOOD + 5], [0, 1], OUT) * ip(u, [OPEN[1] - 4, OPEN[1] + 4], [1, 0]);
  const gold = ip(u, GOLD, [0, 1], IN);
  const reelScale = P / (P - 300); // the reel card at rest, 300 px in front of its plane
  const card = {w: REEL.w * reelScale, h: REEL.h * reelScale};
  return (
    <AbsoluteFill>
      {u < FLOOD + 2 ? (
        <MBlur id="adsrush" y={Math.min(20, v * 0.12)}>
          <Space cam={cam}>
            <Dust cam={cam} seed="B" near={1000} far={-4200} />
            {ADS.map((a, i) =>
              visible(a.z, cam) ? (
                <At key={i} x={a.x} y={a.y} z={a.z} ry={a.ry} w={420} h={560}>
                  <Img src={staticFile(a.src)} style={{width: 420, height: 560, objectFit: 'cover', borderRadius: 16, boxShadow: '0 40px 90px rgba(0,0,0,.55), 0 0 0 1.5px rgba(255,230,190,.25)'}} />
                </At>
              ) : null,
            )}
            <At x={0} y={-10} z={REEL.z} w={REEL.w} h={REEL.h}>
              <div style={{width: REEL.w, height: REEL.h, borderRadius: 18, overflow: 'hidden', boxShadow: '0 0 0 2px rgba(185,150,255,.5), 0 0 80px rgba(131,55,241,.6)'}}>
                <Clip src="reel-clip.mp4" />
              </div>
            </At>
          </Space>
        </MBlur>
      ) : null}
      {u >= FLOOD ? (
        // card → colour flood → full bleed (Omni 19.3–20.5 s): the reel card, now flat, floods purple, pixel-blurs and opens
        <AbsoluteFill style={{background: SPACE_BG}}>
          <Cam s={Math.pow(5, gold)} ox={GLINT.x} oy={GLINT.y} blur={gold * 10}>
            <div style={{position: 'absolute', left: (960 - card.w / 2) * (1 - o), top: (530 - card.h / 2) * (1 - o), width: card.w + (1920 - card.w) * o, height: card.h + (1080 - card.h) * o, borderRadius: 24 * (1 - o), overflow: 'hidden'}}>
              <AbsoluteFill style={{filter: flood > 0.05 ? `blur(${flood * 14}px)` : undefined}}>
                <Clip src="reel-clip.mp4" pos={`50% ${50 + 14 * o}%`} />
              </AbsoluteFill>
              <AbsoluteFill style={{background: `linear-gradient(160deg, ${WAKE}, #4b1fa8)`, opacity: flood}} />
            </div>
          </Cam>
          {/* the gold flare: the glint blooms to white-gold */}
          <AbsoluteFill style={{background: `radial-gradient(circle at ${GLINT.x}px ${GLINT.y}px, rgba(255,250,235,1) 0%, rgba(255,215,140,.95) ${10 + 40 * gold}%, rgba(214,150,60,.6) ${30 + 60 * gold}%, rgba(214,150,60,0) 100%)`, opacity: gold}} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

/* ---------- shot 7 world: Post + draft replies; the camera pulls back fast, out through the laptop screen ---------- */
const REPLIES = [
  {h: '@layla.m', r: '18k solid gold, handmade in our studio.', x: 600, y: 250, z: -900},
  {h: '@nour_k', r: 'Yes! 3–5 days to Amman.', x: 380, y: 420, z: -1300},
];
const poseC = (t: number): Pose => ({x: 260, y: 40, z: 200 - 260 * ip(t, [0, 30], [0, 1], OUT) + 900 * ip(t, [30, 52], [0, 1], IN), yaw: ip(t, [0, 52], [6, -4], INOUT)});
export const WorldC: React.FC<{t: number}> = ({t}) => {
  const cam = poseC(t);
  return (
    <Space cam={cam}>
      <Dust cam={cam} seed="C" />
      <At x={560} y={-120} z={-600} ry={-12} w={1040} h={460}>
        <JobCard
          job="Post"
          x={0}
          y={0}
          doneAt={30}
          rows={[
            {t: 'Instagram · Reel · Mon 9:00', at: 2, done: 12},
            {t: 'TikTok · Video · Mon 19:00', at: 5, done: 17},
            {t: 'Facebook · Post · Tue 9:00', at: 8, done: 22},
            {t: 'LinkedIn · Post · Wed 10:00', at: 11, done: 27},
          ]}
        />
      </At>
      {REPLIES.map((r, i) => {
        const p = ip(t, [10 + i * 6, 20 + i * 6], [0, 1], OUT);
        return (
          <At key={i} x={r.x} y={r.y} z={r.z} ry={-10} w={760} h={120}>
            <div style={{opacity: p, translate: `0 ${(1 - p) * 30}px`, display: 'flex', alignItems: 'center', gap: 18, fontFamily: UI}}>
              <div style={{borderRadius: 18, padding: '14px 22px', background: 'linear-gradient(180deg, rgba(131,55,241,.32), rgba(131,55,241,.18))', boxShadow: 'inset 0 0 0 1.5px rgba(185,150,255,.5), 0 0 60px rgba(131,55,241,.35)'}}>
                <div style={{fontSize: 21, fontWeight: 800, color: LAV, letterSpacing: 1}}>ALFA · DRAFT REPLY to {r.h}</div>
                <div style={{fontSize: 30, fontWeight: 600, color: '#efe8fb'}}>{r.r}</div>
              </div>
            </div>
          </At>
        );
      })}
    </Space>
  );
};

/* ================= the shots ================= */

/* 1. title: its own exit already flies the letters past the lens */
export const Title6: React.FC = () => <AlfaTitle at={0} />;

/* 2. NEW clip: the fast push from behind her shoulder into the screen; we finish the dive into the screen */
export const PUSH_FROM = 48; // 1.6 s: she's typing; at 2× the clip reaches 4.4 s, the screen nearly fills the frame
const PUSH_RATE = 2;
const PUSH_SCREEN = {x: 1150, y: 560}; // the screen centre at 4.2–4.4 s of the push clip
const PUSH_DIVE: [number, number] = [30, 42];
export const Push: React.FC = () => {
  const f = useCurrentFrame();
  const d = ip(f, PUSH_DIVE, [0, 1], IN);
  const cam = {s: Math.pow(3, d), x: (960 - PUSH_SCREEN.x) * d, y: (540 - PUSH_SCREEN.y) * d, ox: PUSH_SCREEN.x, oy: PUSH_SCREEN.y};
  const plate = <Clip src="push-clip.mp4" from={PUSH_FROM} rate={PUSH_RATE} />;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Cam {...cam} blur={d * 12}>{plate}</Cam>
      <Cam {...cam} blur={d * 12}>
        <Fringe amt={ip(f, [PUSH_DIVE[1] - 8, PUSH_DIVE[1]], [0, 22])}>
          <Still src="push-clip.mp4" frame={PUSH_FROM + PUSH_RATE * f} style={{width: 1920, height: 1080, objectFit: 'cover'}} />
        </Fringe>
      </Cam>
      {/* the screen's blue glow takes the frame */}
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(150,200,255,.9), rgba(100,90,230,.6) 50%, rgba(40,20,90,0) 100%)', opacity: ip(f, [PUSH_DIVE[1] - 6, PUSH_DIVE[1]], [0, 1], IN), mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{background: 'linear-gradient(200deg, rgba(5,3,12,.6) 0%, rgba(5,3,12,.25) 35%, rgba(5,3,12,0) 55%)'}} />
      <StackType lines={['One', 'message.']} accent="that's all it takes." at={1} exitAt={34} x={900} y={90} size={124} />
    </AbsoluteFill>
  );
};

/* 3. out of the screen into ALFA's composer; Send floods the frame purple */
export const Ask6: React.FC = () => {
  const f = useCurrentFrame();
  const enter = ip(f, [0, 9], [0, 1], OUT);
  const r = 2300 * ip(f, [ASK_SEND, ASK_SEND + 4], [0, 1], IN);
  return (
    <AbsoluteFill style={{background: '#0B0912'}}>
      <Cam s={1.5 - 0.5 * enter} blur={14 * (1 - enter)}>
        <Ask />
      </Cam>
      <AbsoluteFill style={{background: 'rgba(150,200,255,.8)', opacity: 1 - enter, mixBlendMode: 'screen'}} />
      {r > 0 ? <div style={{position: 'absolute', left: 1240 - r, top: 580 - r, width: 2 * r, height: 2 * r, borderRadius: '50%', background: `radial-gradient(circle, #a56bff 0%, ${WAKE} 55%, #3b138f 100%)`, boxShadow: '0 0 120px 40px rgba(131,55,241,.7)'}} /> : null}
    </AbsoluteFill>
  );
};

/* 4. out of the purple: the wide room, she leaves (speed ramp), then the camera dives into the laptop she left */
const LEAVE_DIVE: [number, number] = [18, 40];
const leaveFrame = (l: number) => {
  if (l >= 20) return 96 + (l - 20);
  const x = l / 20;
  return 33 + 63 * (0.476 * x + 0.524 * x * x); // 1.5× → 4.8×
};
export const Leave6: React.FC = () => {
  const f = useCurrentFrame();
  const d = ip(f, LEAVE_DIVE, [0, 1], IN);
  const cam = {s: 1.04 * Math.pow(20, d), r: -6 * d, x: (960 - C.x) * d, y: (540 - C.y) * d, ox: C.x, oy: C.y};
  const blur = ip(f, [LEAVE_DIVE[0] + 10, LEAVE_DIVE[1]], [0, 16], IN);
  const iris = 2300 * ip(f, [0, 10], [0, 1], OUT);
  const plate = <Still src="leave-clip.mp4" frame={Math.round(leaveFrame(f))} style={{width: 1920, height: 1080, objectFit: 'cover'}} />;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Cam {...cam} blur={blur * 0.5}>
        {plate}
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: quadMatrix(1920, 1080, SCREEN)}}>
          <WorldA t={0} />
          <AbsoluteFill style={{background: 'rgba(120,190,255,.25)', opacity: 1 - d, mixBlendMode: 'screen'}} />
        </div>
      </Cam>
      <Cam {...cam} blur={blur * 0.5}>
        <Fringe amt={ip(f, [LEAVE_DIVE[1] - 8, LEAVE_DIVE[1]], [0, 22])}>{plate}</Fringe>
      </Cam>
      {/* the purple flood from Send opens like an iris around the laptop */}
      {iris < 2290 ? <AbsoluteFill style={{background: WAKE, WebkitMaskImage: `radial-gradient(circle at ${C.x}px ${C.y}px, transparent ${iris}px, #000 ${iris + 60}px)`, maskImage: `radial-gradient(circle at ${C.x}px ${C.y}px, transparent ${iris}px, #000 ${iris + 60}px)`}} /> : null}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,3,12,.55) 0%, rgba(5,3,12,.2) 40%, rgba(5,3,12,0) 60%)', opacity: 1 - d}} />
      <StackType lines={['You log', 'off.']} accent="ALFA logs on." at={2} exitAt={30} x={560} y={80} size={130} />
    </AbsoluteFill>
  );
};

/* 5. ALFA's world, one camera move */
export const World6: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      {f < TH ? (
        <MBlur id="worldA" y={ip(f, [0, 10], [18, 0])}>
          <WorldA t={f} />
        </MBlur>
      ) : (
        <Sequence from={TH}>
          <WorldB />
        </Sequence>
      )}
      <Sequence from={14} durationInFrames={50}>
        <StackType lines={['Reading', 'your', 'competitors.']} accent="while you're away." at={0} exitAt={42} x={130} y={300} size={124} />
      </Sequence>
      <Sequence from={62} durationInFrames={48}>
        <StackType lines={['Planning', '14 days.']} accent="every channel." at={0} exitAt={36} x={130} y={300} size={124} />
      </Sequence>
      <Sequence from={TH + 4} durationInFrames={40}>
        <StackType lines={['Making', 'your ads.']} accent="images + a reel." at={0} exitAt={32} x={130} y={300} size={124} />
      </Sequence>
    </AbsoluteFill>
  );
};

/* 6. NEW clip: out of the gold, an orbit around her at the bench; whip out */
export const BENCH2_FROM = 75; // 2.5 s: the pendant's glint, then the orbit to her front and the smile (to 4.1 s)
const PENDANT = {x: 600, y: 740}; // the pendant at 2.5 s
export const Bench6: React.FC = () => {
  const f = useCurrentFrame();
  const out = ip(f, [0, 10], [1, 0], OUT);
  const w = whipOut(f, 40, 8);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <MBlur id="benchwhip" x={w.blur}>
        <AbsoluteFill style={{translate: `${w.x}px 0`}}>
          <Cam s={1.04 + 0.8 * out * out + 0.002 * f} blur={out * 10} ox={PENDANT.x} oy={PENDANT.y}>
            <Clip src="bench2-clip.mp4" from={BENCH2_FROM} />
          </Cam>
          <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,3,12,.55) 0%, rgba(5,3,12,.2) 38%, rgba(5,3,12,0) 60%)'}} />
        </AbsoluteFill>
      </MBlur>
      <AbsoluteFill style={{background: `radial-gradient(circle at ${PENDANT.x}px ${PENDANT.y}px, rgba(255,250,235,1) 0%, rgba(255,215,140,.95) ${20 + 40 * out}%, rgba(214,150,60,.6) ${50 + 50 * out}%, rgba(214,150,60,0) 100%)`, opacity: out}} />
      <StackType lines={['You do', 'the craft.']} accent="ALFA does the rest." at={3} exitAt={38} x={110} y={70} size={124} />
    </AbsoluteFill>
  );
};

/* 7. ALFA's world again (whip in), then the camera pulls back out through the laptop screen into the night room */
const PULL: [number, number] = [32, 52];
export const World2: React.FC = () => {
  const f = useCurrentFrame();
  const w = whipIn(f, 0, 12);
  const q = ip(f, PULL, [0, 1], OUT); // 0 = the screen fills the frame, 1 = the room at rest
  const s = 1.04 * Math.pow(20, 1 - q);
  const cam = {s, r: -6 * (1 - q), x: (960 - C.x) * (1 - q), y: (540 - C.y) * (1 - q), ox: C.x, oy: C.y};
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {f < PULL[0] ? (
        <MBlur id="w2whip" x={w.blur}>
          <AbsoluteFill style={{translate: `${w.x}px 0`}}>
            <WorldC t={f} />
          </AbsoluteFill>
        </MBlur>
      ) : (
        <Cam {...cam} blur={(1 - q) * 8}>
          <Still src="leave-clip.mp4" frame={EMPTY_AT} style={{width: 1920, height: 1080, objectFit: 'cover'}} />
          <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: quadMatrix(1920, 1080, SCREEN)}}>
            <WorldC t={f} />
          </div>
        </Cam>
      )}
      <Streaks at={PULL[0] - 4} dur={18} x={960} y={540} n={50} seed="pull" max={0.8} />
      <Flash at={PULL[0]} len={8} x={960} y={540} max={0.8} />
      <StackType lines={['Scheduling', 'your posts.']} accent="replies drafted for you." at={6} exitAt={44} x={130} y={300} size={124} />
    </AbsoluteFill>
  );
};

/* 8. the room builds itself in morning light around the laptop (pixel build), she's back; then her phone */
const TILE = 60;
const COLS = 32;
const ROWS = 18;
const BUILD: [number, number] = [2, 30];
const PHONE6 = 52;
export const Result6: React.FC = () => {
  const f = useCurrentFrame();
  const maxD = Math.hypot(C.x, C.y);
  let path = '';
  const edges: React.ReactNode[] = [];
  let done = true;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cx = c * TILE + TILE / 2;
      const cy = r * TILE + TILE / 2;
      const order = Math.hypot(cx - C.x, cy - C.y) / maxD + random(`t${r}-${c}`) * 0.12;
      const p = ip(f, [BUILD[0] + (BUILD[1] - BUILD[0] - 6) * order, BUILD[0] + (BUILD[1] - BUILD[0] - 6) * order + 6], [0, 1], OUT);
      if (p < 1) done = false;
      if (p <= 0) continue;
      const h = (TILE * p) / 2 + 0.6;
      path += `M${cx - h} ${cy - h}h${2 * h}v${2 * h}h${-2 * h}Z`;
      if (p < 1) edges.push(<div key={`${r}-${c}`} style={{position: 'absolute', left: cx - h, top: cy - h, width: 2 * h, height: 2 * h, boxShadow: `inset 0 0 0 2px rgba(255,236,200,${0.9 * (1 - p)}), 0 0 18px rgba(255,220,160,${0.6 * (1 - p)})`}} />);
    }
  }
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {f < PHONE6 ? (
        <Cam s={1.04 + 0.0012 * f} ox={C.x} oy={C.y}>
          <Still src="leave-clip.mp4" frame={EMPTY_AT} style={{width: 1920, height: 1080, objectFit: 'cover'}} />
          <AbsoluteFill style={{clipPath: done ? undefined : path ? `path('${path}')` : 'inset(50%)'}}>
            <Clip src="morning-clip.mp4" from={40} />
          </AbsoluteFill>
          {edges}
        </Cam>
      ) : (
        <Sequence from={PHONE6 - PHONE_AT}>
          <PhoneShot />
        </Sequence>
      )}
      <Sequence from={PHONE6}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 34% 42% at 84% 30%, rgba(5,3,12,.72) 0%, rgba(5,3,12,.4) 55%, rgba(5,3,12,0) 100%)'}} />
        <StackType lines={['Your brand.', 'Live.']} accent="by morning." at={2} exitAt={56} x={1340} y={180} size={110} />
      </Sequence>
    </AbsoluteFill>
  );
};

/* ================= the cut ================= */
const S: React.FC<{name: string; t: readonly [number, number]; children: React.ReactNode}> = ({name, t, children}) => (
  <Sequence name={name} from={t[0]} durationInFrames={t[1] - t[0]}>
    {children}
  </Sequence>
);

export const Video6: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <S name="1 Title" t={T6.title}><Title6 /></S>
    <S name="2 Push into the screen" t={T6.push}><Push /></S>
    <S name="3 Ask + flood" t={T6.ask}><Ask6 /></S>
    <S name="4 She leaves + dive" t={T6.leave}><Leave6 /></S>
    <S name="5 ALFA's world" t={T6.world}><World6 /></S>
    <S name="6 Bench orbit" t={T6.bench}><Bench6 /></S>
    <S name="7 World + pull out" t={T6.world2}><World2 /></S>
    <S name="8 Morning + phone" t={T6.result}><Result6 /></S>
    <S name="9 End line" t={T6.end}><End /></S>
    {/* the hand-overs between shots happen inside the picture: light, streaks and a camera kick hide them */}
    <Streaks at={T6.push[1] - 8} dur={18} x={960} y={540} n={50} seed="p" max={0.8} />
    <Flash at={T6.push[1]} len={8} x={960} y={540} max={0.75} />
    <Streaks at={T6.leave[1] - 6} dur={22} x={960} y={540} n={60} seed="dive" max={0.9} />
    <Flash at={T6.leave[1]} len={10} x={960} y={540} max={0.85} />
    <Streaks at={T6.world[0] + TH - 12} dur={20} x={960} y={540} n={60} seed="thu" max={0.9} />
    <Flash at={T6.world[0] + TH} len={8} x={960} y={540} max={0.8} />
    <Streaks at={T6.bench[1] - 8} dur={16} x={960} y={540} n={40} seed="whip" max={0.6} />
  </AbsoluteFill>
);
