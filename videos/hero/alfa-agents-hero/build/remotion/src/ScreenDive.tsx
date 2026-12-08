/* Script v5 preview: the Higgsfield "dive into the texture" move (Mind Fuel 3.6–6.0 s) as a portal (dive-through):
 * the empty desk, the camera dives into the laptop screen, which already shows ALFA's world; a flare + prism fringe
 * at the hand-over; out the other side the camera flies through a 3D purple space past the Research card, then banks
 * toward the 14-day plan. Text in style 5a (StackType). 0 credits: the plate is the existing leave clip. */
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, random, Sequence, staticFile, useCurrentFrame} from 'remotion';

import {JobCard, quadMatrix, Still} from './kit';
import {Cam, Flash, IN, INOUT, ip, MBlur, OUT, Streaks} from './lib';
import {StackType} from './StackType';

export const DIVE_LEN = 156;
const DIVE: [number, number] = [6, 30]; // the push into the screen
const HAND = 30; // the frame where the world takes over from the plate
const PLATE_FROM = 96; // leave-clip.mp4, desk empty
// the laptop screen in the plate (1920×1080), TL TR BR BL, measured on leave-clip 3.4 s
export const SCREEN: [number, number][] = [[1505, 575], [1625, 607], [1485, 985], [1367, 915]];
export const C = {x: 1496, y: 780};

/* ---------- ALFA's world: a deep purple space with 3D cards; `t` = local frame of the flight ---------- */
const Dust: React.FC<{camZ: number}> = ({camZ}) => (
  <>
    {Array.from({length: 70}, (_, i) => {
      const x = (random(`dx${i}`) - 0.5) * 3600;
      const y = (random(`dy${i}`) - 0.5) * 2200;
      const z = -random(`dz${i}`) * 4200 + 600;
      const near = Math.min(1, Math.max(0, (z + camZ + 2600) / 2600));
      return <div key={i} style={{position: 'absolute', left: 0, top: 0, width: 6, height: 6, borderRadius: 3, background: i % 3 ? '#C9AEFF' : '#fff', opacity: 0.25 + 0.6 * near, transform: `translate3d(${x}px, ${y}px, ${z}px)`, boxShadow: '0 0 12px 3px rgba(152,72,254,.6)'}} />;
    })}
  </>
);

export const PlanCard: React.FC = () => {
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const imgs: Record<number, string> = {0: 'ad2.jpg', 3: 'ad1.jpg', 5: 'ad4.jpg', 8: 'ad3.jpg', 11: 'ad1.jpg', 13: 'ad2.jpg'};
  return (
    <div style={{width: 1240, padding: 34, borderRadius: 30, background: 'linear-gradient(180deg, rgba(36,31,52,.94), rgba(22,20,32,.96))', boxShadow: '0 0 0 1.5px rgba(185,150,255,.3), 0 0 140px rgba(131,55,241,.35)', fontFamily: "CairoV, system-ui, sans-serif"}}>
      <div style={{fontSize: 38, fontWeight: 800, color: '#f2edfb', marginBottom: 22}}>Content plan · SAHAR · 14 days</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 12}}>
        {Array.from({length: 14}, (_, i) => (
          <div key={i} style={{height: 150, borderRadius: 14, overflow: 'hidden', position: 'relative', background: 'rgba(185,150,255,.1)', boxShadow: i === 3 ? '0 0 0 3px #9848FE, 0 0 40px rgba(152,72,254,.8)' : 'inset 0 0 0 1.5px rgba(185,150,255,.25)'}}>
            {imgs[i] ? <Img src={staticFile(imgs[i])} style={{width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9}} /> : null}
            <div style={{position: 'absolute', left: 10, top: 8, fontSize: 18, fontWeight: 800, color: '#fff', textShadow: '0 1px 6px rgba(0,0,0,.6)'}}>{days[i % 7]}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

/** Places a flat child in the 3D world, centred on (x, y, z), turned by ry degrees. */
export const At: React.FC<{x: number; y: number; z: number; ry?: number; w: number; h: number; o?: number; children: React.ReactNode}> = ({x, y, z, ry = 0, w, h, o = 1, children}) => (
  <div style={{position: 'absolute', left: -w / 2, top: -h / 2, width: w, height: h, opacity: o, transformStyle: 'preserve-3d', transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${ry}deg)`}}>{children}</div>
);

const World: React.FC<{t: number}> = ({t}) => {
  // the camera path: rush out of the screen and brake, drift past Research, then bank and accelerate toward the plan
  const z = ip(t, [0, 22], [-900, 120], OUT) + ip(t, [22, 70], [0, 420], INOUT) + ip(t, [70, 122], [0, 1650], IN);
  const yaw = ip(t, [60, 110], [0, -24], INOUT);
  const camX = ip(t, [60, 122], [0, 380], INOUT);
  const roll = ip(t, [60, 95], [0, -3], INOUT) + ip(t, [95, 122], [0, 3], INOUT);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 45%, #3a1680 0%, #1a0a3d 45%, #07030f 100%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, perspective: 1100, perspectiveOrigin: '50% 50%'}}>
        <div style={{position: 'absolute', left: 960, top: 540, transformStyle: 'preserve-3d', transform: `rotateZ(${roll}deg) rotateY(${yaw}deg) translate3d(${-camX}px, 0, ${z}px)`}}>
          <Dust camZ={z} />
          <At x={640} y={60} z={-500} ry={-16} w={1040} h={420} o={ip(z, [560, 820], [1, 0])}>
            {/* JobCard reads the composition frame: rows type in just after the hand-over */}
            <JobCard job="Research" x={0} y={0} doneAt={HAND + 52} rows={[{t: 'Scanning 3 competitor sites', at: HAND + 4, done: HAND + 24}, {t: 'Comparing them with SAHAR', at: HAND + 10, done: HAND + 34}, {t: '4 gaps your brand can own', at: HAND + 16, done: HAND + 44}]} />
          </At>
          <At x={820} y={-40} z={-2800} ry={-20} w={1240} h={420}>
            <PlanCard />
          </At>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const PreviewDive: React.FC = () => {
  const f = useCurrentFrame();
  const d = ip(f, DIVE, [0, 1], IN);
  const s = 1.04 * Math.pow(20, d); // exponential push: at d=1 the screen covers the frame
  const rot = -6 * d; // the camera turns to face the screen as it dives
  const cam = {s, r: rot, x: (960 - C.x) * d, y: (540 - C.y) * d, ox: C.x, oy: C.y};
  const blur = ip(f, [DIVE[0] + 10, HAND], [0, 16], IN);
  const fringe = ip(f, [HAND - 8, HAND, HAND + 8], [0, 22, 0]);
  const worldT = f - HAND + 4;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {f < HAND ? (
        <>
          {/* the plate and the portal share one camera, so the world stays pinned to the laptop screen */}
          <Cam {...cam} blur={blur * 0.5}>
            <OffthreadVideo src={staticFile('leave-clip.mp4')} muted trimBefore={PLATE_FROM} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: quadMatrix(1920, 1080, SCREEN), opacity: ip(f, [0, 8], [0.7, 1])}}>
              <World t={Math.max(0, worldT)} />
              <AbsoluteFill style={{background: 'rgba(120,190,255,.25)', opacity: 1 - d, mixBlendMode: 'screen'}} />
            </div>
          </Cam>
          {/* prism fringe: two tinted copies of the plate offset sideways at the hand-over */}
          {fringe > 0.5
            ? (['rgba(255,40,120,.5)', 'rgba(60,140,255,.5)'] as const).map((tint, i) => (
                <Cam key={i} {...cam} x={cam.x + (i ? fringe : -fringe)} o={0.4} blur={blur * 0.5}>
                  <div style={{position: 'absolute', inset: 0, mixBlendMode: 'screen'}}>
                    <Still src="leave-clip.mp4" frame={PLATE_FROM + f} style={{width: 1920, height: 1080, objectFit: 'cover'}} />
                    <div style={{position: 'absolute', inset: 0, background: tint, mixBlendMode: 'multiply'}} />
                  </div>
                </Cam>
              ))
            : null}
        </>
      ) : (
        <MBlur id="world" y={ip(f, [HAND, HAND + 10], [18, 0])}>
          <World t={worldT} />
        </MBlur>
      )}
      <Streaks at={HAND - 6} dur={22} x={960} y={540} n={60} seed="dive" max={0.9} />
      <Flash at={HAND} len={10} x={960} y={540} max={0.85} />
      {/* style 5a text, typed in the world */}
      <Sequence from={HAND + 18} durationInFrames={70}>
        <StackType lines={['Reading', 'your', 'competitors.']} accent="while you're away." at={0} exitAt={60} x={130} y={300} size={124} />
      </Sequence>
      <Sequence from={HAND + 88}>
        <StackType lines={['Planning', '14 days.']} accent="every channel." at={0} exitAt={200} x={130} y={260} size={124} />
      </Sequence>
      <AbsoluteFill style={{background: '#fff', opacity: ip(f, [DIVE_LEN - 6, DIVE_LEN - 1], [0, 0.9], IN)}} />
    </AbsoluteFill>
  );
};
