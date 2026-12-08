/* The shots of production.md "Script v1", one component per shot. Times are local frames at 30 fps. */
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';

import {AlfaTitle, BrandBg} from './alfaType';
import {Cam, cond, INOUT, IN, ip, OUT, springAt, Streaks, UI} from './lib';
import {CornerLabel, JobCard, LAV, Mark, PixelBurst, quadMatrix, Settle, StatusLine, Still, WAKE, WakeType} from './kit';

export const LINE = 'Launch my brand this week. Do everything.';

/** A Magi clip (25 fps, generated audio), muted: the hero is silent. `from` = composition frames to skip. */
const Clip: React.FC<{src: string; from?: number; pos?: string}> = ({src, from = 0, pos = '50% 50%'}) => (
  <OffthreadVideo src={staticFile(src)} muted trimBefore={from} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}} />
);

/* ---------- 1. name ---------- */
export const Title: React.FC = () => <AlfaTitle at={0} />;

/* ---------- 2a. her, at night: Magi clip from 0.5 s (she types; the clip pushes in itself) ---------- */
/** The night still (shot 2/7), cover-fitted: the first frame of the night → morning sweep. */
export const NightImg: React.FC = () => <Img src={staticFile('night.jpg')} style={{width: 1920, height: 1080, objectFit: 'cover'}} />;
export const Night: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Cam s={1.02 + 0.001 * f} ox={1150} oy={420}>
      <Clip src="night-clip.mp4" from={15} />
    </Cam>
  );
};

/* ---------- 2a'. ECU of her eyes, the screen reflected (hard cut, slow push) ---------- */
export const Eyes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Cam s={1.04 + 0.002 * f} ox={820} oy={420}>
      {/* 1.0 to 1.7 s of the clip: her eyes read along the line, before the blink at 2 s */}
      <Clip src="eyes-clip.mp4" from={30} />
    </Cam>
  );
};

/* ---------- 2c. she gets up and leaves; the laptop keeps glowing (Magi clip, same framing as 2a) ---------- */
export const LEAVE_FROM = 33; // 1.1 s into leave-clip.mp4: she's rising; at 1.7× she's out of frame by the cut (clip 2.7 s)
export const LEAVE_RATE = 1.7;
export const EMPTY_AT = 120; // 4.0 s, the desk empty: a frame of leave-clip.mp4 with the desk empty: the first frame of the night → morning sweep
export const Leave: React.FC = () => (
  <AbsoluteFill>
    <OffthreadVideo src={staticFile('leave-clip.mp4')} muted trimBefore={LEAVE_FROM} playbackRate={LEAVE_RATE} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
  </AbsoluteFill>
);

/* ---------- 2b. the line typed into ALFA's real composer (alfa.mp4 frame 0, workflow-hero) ---------- */
const FIELD = {x: 495, y: 376, w: 420, h: 40, bg: 'rgb(27,29,37)'};
const TEXT = {x: 499, y: 389, size: 20.6};
const SENDBTN = {x: 1492, y: 444};
export const TYPE_AT = 6;
const CPS = 34;
export const ASK_SEND = TYPE_AT + Math.ceil((LINE.length * 30) / CPS) + 5;

/** intro: frames to ease in from the whole UI at 1:1 (T1's last frame); calm: an eased move onto Send instead of the
 *  punch, and no pixel burst (v7). */
export const askSend = (line: string) => TYPE_AT + Math.ceil((line.length * 30) / CPS) + 5;
export const Ask: React.FC<{intro?: number; calm?: boolean; line?: string}> = ({intro = 0, calm = false, line = LINE}) => {
  const f = useCurrentFrame();
  const ASK_SEND = askSend(line);
  const punchK = calm ? ip(f, [ASK_SEND - 10, ASK_SEND], [0, 1], INOUT) : f >= ASK_SEND ? 1 : 0;
  const drift = 1 + 0.05 * ip(f, [0, 72], [0, 1], INOUT);
  const follow = ip(f, [TYPE_AT, ASK_SEND], [0, 1], INOUT);
  const a0 = {x: 640 + 300 * follow, y: 395};
  const k = intro ? ip(f, [0, intro], [0, 1], INOUT) : 1;
  const at = {x: 960 + (a0.x + (1400 - a0.x) * punchK - 960) * k, y: 540 + (a0.y + (430 - a0.y) * punchK - 540) * k};
  const z = 1 + ((2.25 + 0.75 * punchK) * drift - 1) * k;
  const tilt = (1 - 0.6 * punchK) * k;
  const press = f < ASK_SEND ? 1 : f < ASK_SEND + 2 ? 0.92 : 1 + 0.05 * Math.exp(-(f - ASK_SEND - 2) / 4);
  const lit = ip(f, [ASK_SEND, ASK_SEND + 2, ASK_SEND + 16], [0, 1, 0.4]);
  return (
    <AbsoluteFill style={{background: '#0B0912', perspective: 1700, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `rotateX(${4 * tilt}deg) rotateY(${-7 * tilt}deg)`, transformStyle: 'preserve-3d'}}>
        <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${960 - at.x * z}px, ${540 - at.y * z}px) scale(${z})`}}>
          <Still src="alfa.mp4" frame={0} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}} />
          {/* the recording's privacy box over the greeting, painted over with the background around it (as in workflow-hero) */}
          <div style={{position: 'absolute', left: 764, top: 154, width: 492, height: 104, background: 'linear-gradient(180deg, rgb(31,27,46), rgb(19,20,29))', filter: 'blur(10px)'}} />
          {/* the recording's image attachment ("Selected: Image" + thumbnail) is covered: her message has none */}
          <div style={{position: 'absolute', left: 482, top: 258, width: 1046, height: 112, borderRadius: '14px 14px 0 0', background: 'linear-gradient(180deg, rgb(37,39,47), rgb(30,32,40) 55%, rgb(28,30,38))'}} />
          <div style={{position: 'absolute', left: FIELD.x, top: FIELD.y, width: FIELD.w, height: FIELD.h, background: FIELD.bg}} />
          <WakeType text={line} at={TYPE_AT} cps={CPS} size={TEXT.size} style={{left: TEXT.x, top: TEXT.y - TEXT.size * 0.62}} />
          <div style={{position: 'absolute', left: SENDBTN.x - 26, top: SENDBTN.y - 26, width: 52, height: 52, borderRadius: '50%', scale: String(press), boxShadow: `0 0 ${34 * lit}px ${10 * lit}px rgba(131,55,241,${0.8 * lit})`}} />
          {calm ? null : <PixelBurst at={ASK_SEND} x={SENDBTN.x} y={SENDBTN.y} n={22} />}
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 3. research ---------- */
const S3 = 14;
export const Research: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={S3} layout="none">
        <StatusLine text="Reading your competitors…" verb="Reading" dur={S3} />
      </Sequence>
      <Sequence from={S3} layout="none">
        <Settle dur={6}>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 30% 40%, #2a1b4a, #0d0b14 70%)'}} />
          <Cam s={1.02 + 0.0016 * f}>
            <JobCard
              job="Research"
              x={440}
              y={250}
              doneAt={44}
              s={1.3}
              rows={[
                {t: 'Scanning 3 competitor sites', at: 2, done: 16},
                {t: 'Comparing them with SAHAR', at: 7, done: 26},
                {t: '4 gaps your brand can own', at: 12, done: 36},
              ]}
            />
          </Cam>
        </Settle>
      </Sequence>
      <CornerLabel text="RESEARCH" at={S3 + 4} out={58} />
    </AbsoluteFill>
  );
};

/* ---------- 4. plan → the dive (the one bold move) ---------- */
const S4 = 12;
export const DIVE = 42; // local frame the dive starts (8.0 s in the film)
const DIVE_LEN = 24;
const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const PLAT = ['Reel', 'Post', 'Story', 'Reel', 'Post', 'Video', 'Story', 'Post', 'Reel', 'Story', 'Post', 'Reel', 'Video', 'Post'];
const CELL = {w: 196, h: 160, gx: 18, gy: 18};
const GRID = {x: 960 - (7 * CELL.w + 6 * CELL.gx) / 2, y: 330};
const TARGET = 3; // Thursday, week 1: the cell we dive through
export const Plan: React.FC = () => {
  const f = useCurrentFrame();
  const l = f - S4;
  const tc = {x: GRID.x + TARGET * (CELL.w + CELL.gx) + CELL.w / 2, y: GRID.y + CELL.h / 2};
  const d = ip(f, [DIVE, DIVE + DIVE_LEN], [0, 1], IN);
  const s = Math.exp(Math.log(14) * d) * (1 + 0.03 * ip(f, [S4, DIVE], [0, 1], INOUT));
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={S4} layout="none">
        <StatusLine text="Planning 14 days…" verb="Planning" dur={S4} />
      </Sequence>
      <Sequence from={S4} layout="none">
        <Settle dur={6}>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 30% 40%, #2a1b4a, #0d0b14 70%)'}} />
          <Cam s={s} ox={tc.x} oy={tc.y} blur={d > 0.5 ? (d - 0.5) * 14 : 0} r={-3 * d}>
            <div style={{position: 'absolute', left: GRID.x - 40, top: GRID.y - 130, width: 7 * CELL.w + 6 * CELL.gx + 80, height: 2 * CELL.h + CELL.gy + 180, borderRadius: 30, background: 'linear-gradient(180deg, rgba(36,31,52,.92), rgba(22,20,32,.94))', boxShadow: '0 60px 120px rgba(0,0,0,.6), 0 0 0 1.5px rgba(185,150,255,.28)'}} />
            <div style={{position: 'absolute', left: GRID.x, top: GRID.y - 100, display: 'flex', alignItems: 'center', gap: 18, fontFamily: UI}}>
              <div style={{position: 'relative', width: 40, height: 40}}>
                <Mark x={20} y={20} s={1} />
              </div>
              <div style={{fontSize: 36, fontWeight: 800, color: '#f2edfb'}}>Content plan · SAHAR</div>
              <div style={{fontSize: 25, fontWeight: 700, color: l > 30 ? '#7CE0B0' : LAV}}>{l > 30 ? '✓  14 days ready' : '•  Planning…'}</div>
            </div>
            {Array.from({length: 14}, (_, i) => {
              const c = i % 7;
              const r = Math.floor(i / 7);
              const p = ip(l, [2 + i * 1.5, 8 + i * 1.5], [0, 1], OUT);
              const tgt = i === TARGET;
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: GRID.x + c * (CELL.w + CELL.gx),
                    top: GRID.y + r * (CELL.h + CELL.gy),
                    width: CELL.w,
                    height: CELL.h,
                    borderRadius: 16,
                    overflow: 'hidden',
                    opacity: p,
                    scale: String(0.9 + 0.1 * p),
                    background: tgt ? 'radial-gradient(ellipse 60% 65% at 50% 45%, #e9cf9a 0%, #a77b3f 45%, #2b1d10 100%)' : `linear-gradient(160deg, hsl(${265 + c * 6} 30% ${22 + r * 4}%), hsl(${255 + c * 4} 28% 14%))`,
                    boxShadow: tgt ? `0 0 0 2px ${LAV}, 0 0 40px rgba(131,55,241,.6)` : 'inset 0 0 0 1.5px rgba(185,150,255,.18)',
                    fontFamily: UI,
                    padding: '14px 16px',
                  }}
                >
                  {tgt ? <Img src={staticFile('ad1.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9}} /> : null}
                  <div style={{position: 'relative', fontSize: 20, fontWeight: 800, letterSpacing: 2, color: tgt ? '#fff' : LAV, textShadow: tgt ? '0 1px 8px rgba(0,0,0,.6)' : undefined}}>{DAYS[c]} {r * 7 + c + 1}</div>
                  <div style={{position: 'relative', fontSize: 24, fontWeight: 700, color: tgt ? '#fff' : '#e9e4f5', marginTop: 6, textShadow: tgt ? '0 1px 8px rgba(0,0,0,.6)' : undefined}}>{PLAT[i]}</div>
                </div>
              );
            })}
          </Cam>
          <Streaks at={DIVE + 4} dur={DIVE_LEN} x={tc.x} y={tc.y} max={0.8} seed="dive" />
        </Settle>
      </Sequence>
      <CornerLabel text="PLAN" at={S4 + 4} out={DIVE - 2} />
    </AbsoluteFill>
  );
};

/* ---------- 5. create: the brand's outputs (4 ads + the Magi reel) as a floating stack, one opens to full frame ---------- */
const OUTPUTS = ['AD · ring on skin', 'AD · gold on linen', 'VIDEO · 9:16 reel', 'AD · the gift box', 'AD · studio macro'];
const OUT_SRC = ['ad1.jpg', 'ad2.jpg', null, 'ad3.jpg', 'ad4.jpg'];
const OPEN_AT = 38;
export const Create: React.FC = () => {
  const f = useCurrentFrame();
  const o = ip(f, [OPEN_AT, OPEN_AT + 16], [0, 1], INOUT);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 65% at 50% 45%, #4a3520 0%, #1b120a 55%, #0a0705 100%)', perspective: 1600, overflow: 'hidden'}}>
      <AbsoluteFill style={{transformStyle: 'preserve-3d', transform: `rotateY(${-14 + 6 * ip(f, [0, 78], [0, 1], INOUT)}deg) rotateX(6deg)`}}>
        {OUTPUTS.map((t, i) => {
          const sp = springAt(f, 2 + i * 1.5, 16);
          const x = 360 + i * 290;
          const z = -i * 40;
          const me = i === 2;
          if (me && o > 0) return null;
          return (
            <div key={t} style={{position: 'absolute', left: x - 150, top: 300 + (i % 2) * 70, width: 300, height: i === 2 ? 480 : 380, borderRadius: 18, overflow: 'hidden', transform: `translateZ(${z + 120 * (1 - sp)}px) translateY(${(1 - sp) * 220}px)`, opacity: Math.min(1, sp * 1.3), boxShadow: '0 50px 100px rgba(0,0,0,.55), 0 0 0 1.5px rgba(255,230,190,.25)'}}>
              {OUT_SRC[i] ? <Img src={staticFile(OUT_SRC[i] as string)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <Clip src="reel-clip.mp4" />}
            </div>
          );
        })}
      </AbsoluteFill>
      {o > 0 ? (
        <div style={{position: 'absolute', left: 940 - 150 * (1 - o) - 790 * o, top: 300 * (1 - o), width: 300 + 1620 * o, height: 480 + 600 * o, borderRadius: 18 * (1 - o), overflow: 'hidden'}}>
          {/* the same reel, still playing: full bleed crops to the pendant */}
          <Clip src="reel-clip.mp4" pos="50% 64%" />
        </div>
      ) : null}
      <CornerLabel text="CREATE" at={6} out={OPEN_AT + 8} />
    </AbsoluteFill>
  );
};

/* ---------- 5b. her bench: match cut from the reel's pendant to the same pendant in her hands ---------- */
export const BENCH_FROM = 90; // 3.0 → 4.1 s of bench-clip.mp4: she turns the pendant and the smile builds
export const Bench: React.FC = () => (
  <AbsoluteFill>
    <Cam s={1.06 + 0.002 * useCurrentFrame()} ox={760} oy={560}>
      <Clip src="bench-clip.mp4" from={BENCH_FROM} />
    </Cam>
  </AbsoluteFill>
);

/* ---------- 6. post & reply ---------- */
const S6 = 36;
export const Post: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 30% 40%, #2a1b4a, #0d0b14 70%)'}}>
      <Sequence durationInFrames={S6} layout="none">
        <Settle dur={6}>
          <Cam s={1.04 + 0.002 * f}>
            <JobCard
              job="Post"
              x={440}
              y={200}
              doneAt={30}
              s={1.3}
              rows={[
                {t: 'Instagram · Reel · Mon 9:00', at: 1, done: 10},
                {t: 'TikTok · Video · Mon 19:00', at: 4, done: 15},
                {t: 'Facebook · Post · Tue 9:00', at: 7, done: 20},
                {t: 'LinkedIn · Post · Wed 10:00', at: 10, done: 25},
              ]}
            />
          </Cam>
        </Settle>
      </Sequence>
      <Sequence from={S6} layout="none">
        <Settle dur={6}>
          <Comments />
        </Settle>
      </Sequence>
      <CornerLabel text="POST & REPLY" at={4} out={56} />
    </AbsoluteFill>
  );
};

const Comments: React.FC = () => {
  const f = useCurrentFrame();
  const items = [
    {h: '@layla.m', c: 'Is the Sahar ring made in gold or plated?', r: '18k solid gold, handmade in our studio. Want your size?'},
    {h: '@nour_k', c: 'Do you ship to Amman?', r: 'Yes! 3–5 days, free over 100 JD.'},
  ];
  return (
    <Cam s={1.04 + 0.002 * f}>
      <div style={{position: 'absolute', left: 430, top: 190, width: 1060, fontFamily: UI}}>
        {items.map((it, i) => {
          const p = springAt(f, 1 + i * 6, 14);
          const rp = ip(f, [8 + i * 6, 16 + i * 6], [0, 1], OUT);
          return (
            <div key={i} style={{marginBottom: 34, opacity: Math.min(1, p * 1.3), translate: `0 ${(1 - p) * 30}px`}}>
              <div style={{display: 'flex', gap: 18, alignItems: 'flex-start'}}>
                <div style={{width: 58, height: 58, borderRadius: '50%', flex: 'none', background: i ? 'linear-gradient(135deg,#7a5a3a,#d9b07a)' : 'linear-gradient(135deg,#5a3a6a,#c98ab0)'}} />
                <div style={{background: 'rgba(255,255,255,.07)', borderRadius: 20, padding: '16px 24px', boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,.08)'}}>
                  <div style={{fontSize: 24, fontWeight: 800, color: '#cfc6e4'}}>{it.h}</div>
                  <div style={{fontSize: 34, fontWeight: 600, color: '#f2edfb'}}>{it.c}</div>
                </div>
              </div>
              <div style={{marginLeft: 120, marginTop: 14, opacity: rp, translate: `0 ${(1 - rp) * 12}px`, display: 'flex', alignItems: 'center', gap: 18}}>
                <div style={{borderRadius: 18, padding: '14px 22px', background: 'linear-gradient(180deg, rgba(131,55,241,.22), rgba(131,55,241,.12))', boxShadow: `inset 0 0 0 1.5px rgba(185,150,255,.45)`}}>
                  <div style={{fontSize: 21, fontWeight: 800, color: LAV, letterSpacing: 1}}>ALFA · DRAFT REPLY</div>
                  <div style={{fontSize: 30, fontWeight: 600, color: '#efe8fb'}}>{it.r}</div>
                </div>
                <div style={{borderRadius: 14, padding: '10px 22px', fontSize: 26, fontWeight: 800, color: '#fff', background: WAKE, boxShadow: '0 0 24px rgba(131,55,241,.6)'}}>Send</div>
              </div>
            </div>
          );
        })}
      </div>
    </Cam>
  );
};

/* ---------- 7. result: night → morning at the same framing (render-reveal), then she sees her post on the phone ---------- */
const SWEEP: [number, number] = [8, 28];
export const PHONE_AT = 44; // the morning clip runs 1.67 → 3.1 s: she's back, leans back and smiles
const SCREEN: [number, number][] = [[1125, 442], [1282, 458], [1238, 790], [1068, 772]];
const SW = 420;
const SH = 890;
export const Result: React.FC = () => {
  const f = useCurrentFrame();
  const p = ip(f, SWEEP, [0, 1], INOUT);
  const edge = -10 + 120 * p;
  const mask = `linear-gradient(100deg, #000 ${edge - 6}%, transparent ${edge + 6}%)`;
  if (f >= PHONE_AT) return <PhoneShot />;
  return (
    <Cam s={1.02 + 0.0015 * f} ox={1150} oy={420}>
      <Still src="leave-clip.mp4" frame={EMPTY_AT} style={{width: 1920, height: 1080, objectFit: "cover"}} />
      <AbsoluteFill style={{WebkitMaskImage: mask, maskImage: mask}}>
        <Clip src="morning-clip.mp4" from={50} />
      </AbsoluteFill>
      {p > 0 && p < 1 ? <div style={{position: 'absolute', top: -100, bottom: -100, left: `${edge}%`, width: 6, background: '#fff', boxShadow: '0 0 40px 18px rgba(255,236,200,.8)', rotate: '10deg'}} /> : null}
    </Cam>
  );
};

/** Her post, pinned onto the phone's blank screen; the like count ticks and a heart pops. */
export const PhoneShot: React.FC = () => {
  const f = useCurrentFrame() - PHONE_AT;
  const scroll = ip(f, [2, 14], [180, 0], OUT);
  const heart = springAt(f, 22, 14);
  return (
    <Settle dur={6}>
      <Cam s={1.0 + 0.0045 * f} ox={1175} oy={610}>
        <Img src={staticFile('phone.jpg')} style={{width: 1920, height: 1080, objectFit: 'cover'}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: SW, height: SH, transformOrigin: '0 0', transform: quadMatrix(SW, SH, SCREEN), overflow: 'hidden', borderRadius: 46, background: '#fff', fontFamily: UI}}>
          <div style={{translate: `0 ${scroll}px`}}>
            <div style={{height: 70}} />
            <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '10px 22px'}}>
              <div style={{width: 46, height: 46, borderRadius: '50%', background: 'linear-gradient(135deg,#e9cf9a,#a77b3f)'}} />
              <div style={{fontSize: 26, fontWeight: 800, color: '#111'}}>sahar.studio</div>
            </div>
            <div style={{height: 520, position: 'relative'}}>
              <Img src={staticFile('ad1.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              {heart > 0 ? <div style={{position: 'absolute', left: '50%', top: '50%', translate: '-50% -50%', fontSize: 170, color: '#fff', opacity: 1 - ip(f, [34, 44], [0, 1]), scale: String(0.4 + 0.6 * heart), textShadow: '0 6px 30px rgba(0,0,0,.35)'}}>♥</div> : null}
            </div>
            <div style={{padding: '16px 22px 6px', fontSize: 30, color: '#e0245e'}}>♥ <span style={{color: '#111', fontWeight: 800, fontSize: 24}}>Liked by your first customers</span></div>
            <div style={{padding: '0 22px', fontSize: 22, color: '#333'}}><b>sahar.studio</b> Handmade in our studio. New drop this week.</div>
          </div>
        </div>
      </Cam>
    </Settle>
  );
};

/* ---------- 8. end line, back to the title's background (loop) ---------- */
export const End: React.FC = () => {
  const f = useCurrentFrame();
  const p = ip(f, [0, 8], [0, 1], OUT);
  const black = ip(f, [20, 24], [0, 1], IN);
  return (
    <AbsoluteFill>
      <BrandBg />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{...cond(700, 110), fontSize: 46, letterSpacing: 10, color: '#efe8fb', opacity: p * (1 - black), translate: `0 ${(1 - p) * 14}px`}}>
          ALFA <span style={{color: LAV}}>·</span> AVAILABLE ON ADFLEX.AI
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#000', opacity: black}} />
    </AbsoluteFill>
  );
};
