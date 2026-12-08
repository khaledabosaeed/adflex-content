/* Cut v21 = cut v20 opening on the big ALFA word again (team, 2026-12-07: «خلي الفيديو ببلش بكلمة الفا كبيرة زي ما كان
 * والتحدي بعدها ونفس الاشي من بعد ما تكتب الرسالة»): v17's ALFA intro (the word slams in, its letters become windows
 * onto four peaks of the film, the camera pushes through the L) for 4 beats, then the 60:00 challenge lands on the kick,
 * then v20 unchanged. Everything after the intro moves 4 beats later, so the music is music19.wav (1 bar repeated at
 * a kick): its final hit (828.5) still lands on the end card. 30.4 s.
 * Cut v20 = cut v19 without the VO (team, 2026-12-07: «ما بدي صوت يخو بس اغنيه وانتقالات»): the song carries it.
 * music.mp3 as delivered (no repeated bars), from its start, so the kicks fall on 1 + n·BEAT and its final hit (770)
 * lands on the end card; the script's lines stay as on-screen text on the beats. 28.5 s.
 * Cut v19 = cut v18, shorter (35.7 → 31.5 s) with the captions raised (team, 2026-12-07: «ارفع الكابشن والفيديو طويل
 * حاول تقصره شوية»): the VO 8 % faster (vo19.wav, atempo, pitch kept), «Minute two» and «Comments?» dropped, no
 * shorter splits (the empty-board split stays: the VO sets the opening's length anyway), 1 bar of music repeated (music19.wav), the split panels end above the caption band.
 * Cut v18 = production.md "Script v14: the one-hour launch, with VO" (team, 2026-12-07: «بدي صوت حماسي وايقاع مرتب،
 * مثلا الاطلاق يكون خلال ساعة ... تقسم الشاشة للعداد وكيف البراند بطلع ... كل شوية ترجع للساعة», «انتقالات فاقعة»,
 * then «بدي سكربت اقوى» → the hook «No agency. No team. One hour to launch a brand.» and its VO).
 * A launch clock. The rhythm: a split (the clock on ink, left; the launch board filling up, right) for 3 beats, then an
 * action shot for about 4 beats, on the 123 BPM grid. Each split ends on one VO word that closes the beat (Done. Shot.
 * Cut. Planned. Live!). Burned-in captions replace the v17 labels (most social video plays muted).
 * Joins, a different bold one each time:
 *   - the opening 60:00 flies into the split's clock panel as the panels slam in (object carry);
 *   - split → whip → the composer, where a ticking chip starts on «now»;
 *   - A1's body-in-the-lens → panels slam; split → dive into the slot → the next shot opens out of it (card → full bleed);
 *   - a whip-out into the next whip-in (one pan); A4's spin into a spinning split; A5's drop into a split rising from
 *     below, which leaves upward as A6 arrives from below.
 * The music is music18.wav (make_music.sh: music.mp3 with 3 bars repeated), so its final hit lands on the end card.
 * The VO is one take (assets.md), cut into its phrases and placed on the cuts. */
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';

import {cond, IN, INOUT, ip, MBlur, OUT, whipIn, whipOut} from './lib';
import {LightBg, Photo, sp, SWATCH} from './v11';
import {Composer, SEND} from './v12';
import {A1, A2, A3, A3_ADS, A4, A5, A6, LabelsOn, RepliesIn, ResultR, SHATTER} from './v17';
import {End10} from './v11';
import {SFX} from './sfx14';
import {IntroStretch, Tm} from './IntroLight';
import {Plate} from './v11';

const INK = '#1C1824';
const ACCENT = '#8738F5';
const LAV = '#B996FF';
const PAGE = '#F5F5FA';
const OUTFIT = 'Outfit, sans-serif';
const BEAT = 14.634; // 123 BPM at 30 fps; music18's kicks fall on 1 + n·BEAT
const B = (n: number) => Math.round(n * BEAT);
const PORTAL = 8; // frames the next shot opens out of the board slot

/* ---------- timeline (frames) ---------- */
type Span = [number, number];
const H = (n: number) => Math.round(n * BEAT); // the same as B, for half beats
const O = B(4); // the ALFA intro
const T = {
  intro: [0, O] as Span,
  open: [O + 0, O + B(3)] as Span, // 60:00 slams in on the first kick
  s0: [O + B(3), O + B(6)] as Span, // the empty board: 6 jobs, 1 hour
  ask: [O + B(6) - 5, O + B(9)] as Span, // the composer; Send on the kick at B(8)
  a1: [O + B(9), O + B(9) + 59] as Span,
  s1: [O + B(9) + 59, O + B(15)] as Span, // brand kit; dives into its slot
  a2: [O + B(15) - PORTAL, O + B(15) - PORTAL + 66] as Span,
  s2: [O + B(15) - PORTAL + 62, O + B(21)] as Span, // ads; whip in, whip out
  a3: [O + B(21) - 5, O + B(21) + 52] as Span,
  s3: [O + B(21) + 48, O + H(26.5)] as Span, // reels
  a4: [O + H(26.5) - 5, O + H(26.5) + 44] as Span,
  s4: [O + H(26.5) + 44, O + H(31.5)] as Span, // month: spins in, dives out
  a5: [O + H(31.5) - PORTAL, O + H(31.5) - PORTAL + 72] as Span,
  s5: [O + H(31.5) - PORTAL + 72, O + H(31.5) - PORTAL + 103] as Span, // live: rises in, leaves upward over A6
  a6: [O + H(31.5) - PORTAL + 98, O + H(31.5) - PORTAL + 155] as Span,
  replies: [O + H(31.5) - PORTAL + 155, O + H(44.5)] as Span,
  s6: [O + H(44.5), O + H(47.5)] as Span, // the clock stops: launched
  r: [O + H(47.5) - PORTAL, O + 770] as Span, // out of the Live slot
  end: [O + 770, O + 854] as Span, // the song's final hit → the end card, to the end of the song
};
export const DURATION21 = T.end[1];
const len = (s: Span) => s[1] - s[0];

/* ---------- the VO: one take, cut into phrases (seconds in vo18.mp3, measured with silencedetect) ---------- */
type Phrase = {at: number; text: string; group: number; accent?: string; dur?: number};
/* The script's lines as on-screen text, each on a beat (no VO). */
const VO: (Phrase & {dur: number})[] = (
  [
    {at: O + 2, text: 'No agency.', group: 1},
    {at: O + 16, text: 'No team.', group: 1, accent: 'No team.'},
    {at: T.s0[0] + 4, text: 'One hour to launch a brand.', group: 2, accent: 'brand.'},
    {at: T.ask[0] + 10, text: 'Clock starts…', group: 3},
    {at: O + B(8) - 2, text: 'now.', group: 3, accent: 'now.'},
    {at: T.a1[0] + 4, text: 'It reads her whole site.', group: 4, accent: 'site.'},
    {at: T.s1[0] + 2, text: 'Brand kit?', group: 5},
    {at: T.s1[0] + 13, text: 'Done.', group: 5, accent: 'Done.'},
    {at: T.s2[0] + 13, text: 'Four ads.', group: 6},
    {at: T.s2[0] + 24, text: 'Shot.', group: 6, accent: 'Shot.'},
    {at: T.s3[0] + 13, text: 'Reels?', group: 7},
    {at: T.s3[0] + 22, text: 'Cut.', group: 7, accent: 'Cut.'},
    {at: T.s4[0] + 6, text: '30 days of posts.', group: 8},
    {at: T.s4[0] + 17, text: 'Planned.', group: 8, accent: 'Planned.'},
    {at: T.s5[0] + 12, text: '9 minutes left…', group: 9},
    {at: T.a6[0] + 10, text: "she's live!", group: 9, accent: 'live!'},
    {at: T.replies[0] + 4, text: 'Replies, drafted.', group: 10, accent: 'drafted.'},
    {at: T.s6[0] + 14, text: 'Done.', group: 11},
    {at: T.s6[0] + 24, text: '8 minutes early.', group: 11, accent: '8 minutes early.'},
    {at: T.r[0] + 18, text: 'That used to take a whole team.', group: 12, accent: 'whole team.'},
  ] as Phrase[]
).map((p) => ({...p, dur: p.dur ?? 24}));
const voAt = (text: string, n = 0) => VO.filter((p) => p.text === text)[n].at;
const SEND_AT = O + B(8); // she taps Send on the kick

/* ---------- the ALFA intro (v17's): the word slams in on the first kick, its letters show four peaks, push through the L ---------- */
const TM21: Tm = {len: B(4), breathe: [2, 9], win: [6, 9], push: [44, B(4) - 1], stagger: 0.6, by: [3, 10], r1: 1, zoom: 1.4};
const C25 = (n: number) => n * 1.2; // a 25 fps source frame in composition frames
const BURST = [
  {src: 'a2-clip.mp4', at: 0, from: C25(79), x: 790, y: 400, k: 1.35}, // the split across the word
  {src: 'a3-clip.mp4', at: 15, from: C25(82), x: 1035, y: 180, k: 1.3}, // her laugh in the L
  {src: 'a6-clip.mp4', at: 22, from: C25(77), x: 896, y: 230, k: 1.25}, // arms up, her face in the F
  {src: 'a5-clip.mp4', at: 29, from: C25(16), x: 860, y: 720, k: 1}, // her face at the lens
];
const WORD = {x: 960, y: 450}; // the word's centre once zoomed
const IntroView: React.FC<{f: number}> = () => (
  <AbsoluteFill style={{background: PAGE}}>
    <LightBg />
    {BURST.map((b, i) => (
      <Sequence key={i} from={b.at} durationInFrames={(BURST[i + 1]?.at ?? TM21.push[0]) - b.at} layout="none">
        <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${WORD.x - b.x * b.k}px, ${WORD.y - b.y * b.k}px) scale(${b.k})`, filter: 'contrast(1.18) saturate(1.1) brightness(0.9)'}}>
          <Plate src={b.src} from={Math.round(b.from)} />
        </AbsoluteFill>
      </Sequence>
    ))}
  </AbsoluteFill>
);

/* ---------- burned-in captions: one group at a time, its accent words in the accent ---------- */
const CAPTION_BOTTOM = 120; // the caption band: the split's panels end above it
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const groups = [...new Set(VO.filter((p) => p.group > 0).map((p) => p.group))];
  return (
    <>
      {groups.map((g) => {
        const ps = VO.filter((p) => p.group === g);
        const next = VO.find((p) => p.group > g);
        const from = ps[0].at - 2; // the eye arrives just before the ear
        const to = Math.min(ps[ps.length - 1].at + ps[ps.length - 1].dur + 8, next ? next.at - 3 : 99999);
        if (f < from || f >= to) return null;
        const pop = sp(f - from);
        const out = ip(f, [to - 4, to], [0, 1], IN);
        return (
          <div key={g} style={{position: 'absolute', left: 0, right: 0, bottom: CAPTION_BOTTOM, display: 'flex', justifyContent: 'center', opacity: 1 - out}}>
            <div style={{maxWidth: 1500, borderRadius: 22, padding: '14px 30px 10px', background: 'rgba(28,24,36,.88)', boxShadow: '0 20px 40px -20px rgba(28,24,36,.6)', ...cond(860, 72), fontSize: 62, lineHeight: 1.05, textTransform: 'uppercase', color: '#fff', textAlign: 'center', scale: String(0.92 + 0.08 * pop), translate: `0 ${(1 - pop) * 18}px`}}>
              {ps.map((p, i) => {
                if (f < p.at - 2) return null;
                const q = sp(f - p.at + 2);
                const [pre, acc] = p.accent && p.text.includes(p.accent) ? [p.text.slice(0, p.text.indexOf(p.accent)), p.accent] : [p.text, ''];
                const post = acc ? p.text.slice(p.text.indexOf(acc) + acc.length) : '';
                return (
                  <span key={i} style={{display: 'inline-block', opacity: Math.min(1, q * 1.6), translate: `0 ${(1 - q) * 14}px`, marginRight: 18}}>
                    {pre}
                    {acc ? <span style={{color: LAV}}>{acc}</span> : null}
                    {post}
                  </span>
                );
              })}
            </div>
          </div>
        );
      })}
    </>
  );
};

/* ---------- the clock ---------- */
const mmss = (v: number) => {
  const s = Math.max(0, Math.floor(v));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};
/** Fixed-width digit slots, so the time never jitters sideways and the slots are where we expect them. */
const Digits: React.FC<{v: number; size: number; color: string; drop?: boolean; accent?: number}> = ({v, size, color, drop, accent = 0}) => {
  const f = useCurrentFrame();
  return (
    <div style={{display: 'flex', alignItems: 'center', ...cond(900, 100), fontSize: size, lineHeight: 1, color}}>
      {mmss(v)
        .split('')
        .map((ch, i) => {
          const q = drop ? sp(f - i * 1.2) : 1; // each slot drops in on the slam
          return (
            <div key={i} style={{width: ch === ':' ? size * 0.32 : size * 0.62, textAlign: 'center', overflow: 'hidden', height: size * 1.02}}>
              <div style={{translate: `0 ${(1 - q) * -110}%`, color: accent > 0 && ch !== ':' ? ACCENT : color}}>{ch}</div>
            </div>
          );
        })}
    </div>
  );
};
const digitsW = (size: number) => size * (4 * 0.62 + 0.32);
const Ticks: React.FC<{at: number[]; vol?: number}> = ({at, vol = 0.45}) => (
  <>
    {at.map((t, i) => (
      <Sequence key={i} name="sfx: tick" from={Math.round(t)} layout="none">
        <Audio src={staticFile('audio/tick.wav')} volume={vol} />
      </Sequence>
    ))}
  </>
);

/* ---------- 0. the opening: 60:00 slams in on the first kick ---------- */
const BIG = {cx: 960, cy: 540, size: 340};
const Opening: React.FC = () => {
  const f = useCurrentFrame();
  const a = sp(f - 2);
  const slam = 1 + 0.1 * Math.exp(-f / 2.5);
  return (
    <AbsoluteFill>
      <LightBg />
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, opacity: Math.min(1, a * 1.5), translate: `0 ${(1 - a) * 30}px`}}>
        <Img src={staticFile('adflex-logo.png')} style={{width: 250}} />
        <div style={{width: 3, height: 70, background: 'rgba(28,24,36,.2)'}} />
        <div style={{...cond(900, 100), fontSize: 104, lineHeight: 1, color: INK}}>ALFA</div>
      </div>
      <div style={{position: 'absolute', left: BIG.cx - digitsW(BIG.size) / 2, top: BIG.cy - BIG.size / 2, scale: String(slam)}}>
        <Digits v={3600} size={BIG.size} color={INK} drop />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- the split: the clock panel and the launch board ---------- */
const PANEL = {x: 60, y: 60, w: 700, h: 790};
const BOARD = {x: 790, y: 60, w: 1070, h: 790};
const SLOT = {x0: 830, y0: 200, w: 314, h: 299, gap: 22};
const PANEL_DIGITS = {x: PANEL.x + 44, y: PANEL.y + 150, size: 200};
const slotRect = (i: number) => ({x: SLOT.x0 + (i % 3) * (SLOT.w + SLOT.gap), y: SLOT.y0 + Math.floor(i / 3) * (SLOT.h + SLOT.gap), w: SLOT.w, h: SLOT.h});
const STEPS = ['Site', 'Brand kit', 'Ads', 'Reels', 'Month', 'Live'];

const SiteThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#fff'}}>
    <div style={{height: 36, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', fontFamily: OUTFIT, fontWeight: 800, fontSize: 15, letterSpacing: 4, color: INK}}>
      SAHAR<span style={{fontWeight: 600, fontSize: 11, letterSpacing: 1, color: '#7a7286'}}>Shop · Story</span>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 36, bottom: 0}}><Photo src="ad3.jpg" /></div>
  </AbsoluteFill>
);
const KitThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#FBF8F3', padding: 18, fontFamily: OUTFIT}}>
    <div style={{fontWeight: 800, fontSize: 34, letterSpacing: 9, color: INK}}>SAHAR</div>
    <div style={{display: 'flex', gap: 10, marginTop: 22}}>
      {SWATCH.map((c) => <div key={c} style={{width: 48, height: 48, borderRadius: '50%', background: c, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.08)'}} />)}
    </div>
    <div style={{display: 'flex', gap: 22, marginTop: 24, alignItems: 'baseline', color: INK}}>
      <span style={{fontFamily: 'Georgia, serif', fontSize: 52}}>Aa</span>
      <span style={{fontWeight: 600, fontSize: 40}}>Aa</span>
    </div>
    <div style={{position: 'absolute', left: 18, right: 18, bottom: 18, height: 70, borderRadius: 10, overflow: 'hidden'}}><Photo src="ad1.jpg" /></div>
  </AbsoluteFill>
);
const AdsThumb: React.FC = () => (
  <AbsoluteFill style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, padding: 6, background: '#fff'}}>
    {['ad1.jpg', 'ad2.jpg', 'ad4.jpg', 'ad3.jpg'].map((s) => <div key={s} style={{borderRadius: 8, overflow: 'hidden'}}><Photo src={s} /></div>)}
  </AbsoluteFill>
);
const ReelsThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#EFE8FB', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{width: 150, height: 250, borderRadius: 14, overflow: 'hidden', position: 'relative', boxShadow: '0 14px 30px -12px rgba(40,20,80,.4)'}}>
      <Photo src="ad2.jpg" />
      <div style={{position: 'absolute', left: '50%', top: '50%', width: 54, height: 54, margin: '-27px 0 0 -27px', borderRadius: '50%', background: 'rgba(255,255,255,.85)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <svg width={22} height={22} viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill={ACCENT} /></svg>
      </div>
    </div>
  </AbsoluteFill>
);
const MonthThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#fff', padding: 14, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 5}}>
    {Array.from({length: 35}, (_, i) => (
      <div key={i} style={{borderRadius: 5, background: i < 30 ? '#F1E9FE' : 'transparent', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 4}}>
        {i < 30 && i % 4 !== 3 ? <div style={{width: 8, height: 8, borderRadius: '50%', background: ACCENT}} /> : null}
      </div>
    ))}
  </AbsoluteFill>
);
const LiveThumb: React.FC = () => (
  <AbsoluteFill>
    <Photo src="ad3.jpg" />
    <div style={{position: 'absolute', left: 12, top: 12, borderRadius: 8, padding: '4px 10px', fontFamily: OUTFIT, fontSize: 15, fontWeight: 800, color: '#fff', background: ACCENT}}>● LIVE</div>
  </AbsoluteFill>
);
const THUMBS = [SiteThumb, KitThumb, AdsThumb, ReelsThumb, MonthThumb, LiveThumb];

/** One board slot. state: 0 queued, 1 building (p = progress), 2 done (pop = the ✓ landing). */
const Slot: React.FC<{i: number; state: 0 | 1 | 2; p?: number; pop?: number}> = ({i, state, p = 0, pop = 1}) => {
  const f = useCurrentFrame();
  const r = slotRect(i);
  const Th = THUMBS[i];
  const pulse = 0.5 + 0.5 * Math.sin(f / 3);
  return (
    <div style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: 22, background: state === 0 ? '#F4F2F8' : '#fff', boxShadow: state === 1 ? `0 0 0 3px rgba(135,56,245,${0.45 + 0.45 * pulse}), 0 24px 50px -24px rgba(135,56,245,.6)` : state === 2 ? '0 18px 40px -24px rgba(40,20,80,.35), 0 0 0 1px rgba(28,24,36,.06)' : 'inset 0 0 0 2px rgba(28,24,36,.06)', fontFamily: OUTFIT, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 18, top: 16, fontWeight: 700, fontSize: 24, color: state === 0 ? '#a7a1b2' : INK}}>{STEPS[i]}</div>
      <div style={{position: 'absolute', right: 14, top: 14, borderRadius: 999, padding: '5px 12px', fontWeight: 800, fontSize: 14, letterSpacing: 1.5, color: state === 2 ? '#fff' : state === 1 ? ACCENT : '#a7a1b2', background: state === 2 ? ACCENT : state === 1 ? '#F1E9FE' : 'rgba(28,24,36,.05)', scale: String(state === 2 ? 0.6 + 0.4 * pop : 1)}}>
        {state === 2 ? '✓ DONE' : state === 1 ? 'BUILDING' : 'QUEUED'}
      </div>
      {state > 0 ? (
        <div style={{position: 'absolute', left: 14, right: 14, top: 60, bottom: 14, borderRadius: 14, overflow: 'hidden', clipPath: state === 1 ? `inset(0 0 ${(1 - p) * 100}% 0)` : undefined}}>
          <Th />
        </div>
      ) : null}
      {state === 1 ? (
        <div style={{position: 'absolute', left: 14, right: 14, bottom: 14, height: 8, borderRadius: 4, background: 'rgba(135,56,245,.15)'}}>
          <div style={{width: `${p * 100}%`, height: '100%', borderRadius: 4, background: ACCENT}} />
        </div>
      ) : null}
    </div>
  );
};

type Enter = 'carry' | 'slam' | 'whip' | 'spin' | 'rise';
type Exit = 'portal' | 'whip' | 'up' | 'none';
type SplitProps = {
  step: number; // the slot being built (-1: none yet; 6: all done)
  from: number; // clock value coming in
  to: number; // the value it rolls down to
  enter: Enter;
  exit: Exit;
  len: number;
  doneAt?: number; // local frame the step being built turns done (on its VO word)
  freezeAt?: number; // local frame the clock stops (launched)
  still?: boolean; // the clock doesn't run yet
  now?: string[]; // the panel's caption (default: the step's name)
};
const ROLL = 10;
const IN0: Record<Enter, number> = {carry: 10, slam: 0, whip: 12, spin: 6, rise: 12};
/** The clock on a split, frame by frame: roll down after the entrance, then a second a beat; stops at freezeAt. */
const splitClock = (f: number, p: Pick<SplitProps, 'from' | 'to' | 'enter' | 'freezeAt' | 'still'>) => {
  if (p.still) return p.from;
  const in0 = IN0[p.enter];
  const g = p.freezeAt !== undefined ? Math.min(f, p.freezeAt) : f;
  if (g < in0 + 2) return p.from;
  if (g < in0 + 2 + ROLL) return p.from + (p.to - p.from) * ip(g, [in0 + 2, in0 + 2 + ROLL], [0, 1], OUT);
  return p.to - Math.floor((g - in0 - 2 - ROLL) / BEAT);
};
const splitTicks = (start: number, p: SplitProps) => {
  if (p.still) return [];
  const out: number[] = [];
  const end = p.freezeAt ?? p.len;
  for (let k = IN0[p.enter] + 2 + ROLL; k < end; k += BEAT) out.push(start + k);
  return out;
};
const Split: React.FC<SplitProps> = (props) => {
  const {step, enter, exit, len, doneAt, freezeAt, now} = props;
  const f = useCurrentFrame();
  const in0 = IN0[enter];
  const v = splitClock(f, props);
  const rolling = !props.still && f >= in0 + 2 && f < in0 + 2 + ROLL && (freezeAt === undefined || f < freezeAt);
  const rollBlur = rolling ? 14 * (1 - ip(f, [in0 + 2, in0 + 2 + ROLL], [0, 1], OUT)) : 0;
  const stopped = freezeAt !== undefined && f >= freezeAt;
  const stopPop = stopped ? sp(f - freezeAt) : 0;
  // entrances and exits
  const slamLike = enter === 'slam' || enter === 'carry';
  const top = slamLike ? sp(f) : 1;
  const bot = slamLike ? sp(f - 2) : 1;
  const wi = enter === 'whip' ? whipIn(f, 0, 12) : {x: 0, blur: 0};
  const wo = exit === 'whip' ? whipOut(f, len - 9, 9) : {x: 0, blur: 0};
  const ri = enter === 'rise' ? whipIn(f, 0, 12, 1400) : {x: 0, blur: 0};
  const uo = exit === 'up' ? whipOut(f, len - 9, 9, 1400) : {x: 0, blur: 0};
  const si = enter === 'spin' ? ip(f, [0, 7], [1, 0], OUT) : 0;
  const w = {x: wi.x + wo.x, blur: Math.max(wi.blur, wo.blur)};
  const y = {x: ri.x + uo.x, blur: Math.max(ri.blur, uo.blur)};
  const dive = exit === 'portal' ? ip(f, [len - PORTAL, len], [0, 1], IN) : 0;
  const target = Math.min(step, 5);
  const sr = slotRect(Math.max(0, target));
  // the board: the step before turns done as the board lands; this step builds, and turns done on its VO word
  const landed = f >= in0 + 6;
  const stepDone = doneAt !== undefined && f >= doneAt;
  const p = ip(f, [in0 + 8, doneAt ?? len - 2], [0.05, doneAt !== undefined ? 1 : 0.92], INOUT);
  const state = (i: number): 0 | 1 | 2 => {
    if (step < 0) return 0;
    if (i < step - 1) return 2;
    if (i === step - 1) return landed ? 2 : 1;
    if (i === step) return stepDone ? 2 : 1;
    return 0;
  };
  const doneCount = step < 0 ? 0 : Math.min(6, step - 1 + (landed ? 1 : 0) + (stepDone ? 1 : 0));
  const used = 1 - v / 3600;
  const caption = stopped ? ['Launched.'] : now ?? STEPS[Math.max(0, target)].split(' ');
  return (
    <AbsoluteFill style={{background: PAGE}}>
      <LightBg />
      <MBlur id={`split${step}`} x={w.blur} y={y.blur} style={{translate: `${w.x}px ${y.x}px`}}>
        <AbsoluteFill style={{transformOrigin: `${sr.x + sr.w / 2}px ${sr.y + sr.h / 2}px`, scale: String((1 + 1.6 * dive) * (1 + 0.3 * si)), rotate: `${16 * si}deg`, filter: si > 0 ? `blur(${20 * si}px)` : undefined}}>
          {/* the clock panel drops in from the top */}
          <MBlur id={`panel${step}`} y={slamLike ? Math.abs(sp(f) - sp(f - 1)) * 60 : 0} style={{translate: `0 ${(1 - top) * -1100}px`}}>
            <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, width: PANEL.w, height: PANEL.h, borderRadius: 40, background: INK, overflow: 'hidden', boxShadow: `0 40px 80px -30px rgba(28,24,36,.6), 0 0 0 ${6 * stopPop}px rgba(135,56,245,${0.8 * stopPop})`}}>
              <div style={{position: 'absolute', left: 50, top: 50, fontFamily: OUTFIT, fontWeight: 700, fontSize: 24, letterSpacing: 6, color: LAV}}>LAUNCH CLOCK</div>
              <MBlur id={`roll${step}`} y={rollBlur}>
                <div style={{position: 'absolute', left: PANEL_DIGITS.x - PANEL.x, top: PANEL_DIGITS.y - PANEL.y, opacity: enter === 'carry' && f < in0 ? 0 : 1, scale: String(1 + 0.06 * stopPop * Math.exp(-(f - (freezeAt ?? 0)) / 5))}}>
                  <Digits v={v} size={PANEL_DIGITS.size} color={stopped ? LAV : '#fff'} />
                </div>
              </MBlur>
              <div style={{position: 'absolute', left: 50, top: 380, fontFamily: OUTFIT, fontWeight: 700, fontSize: 22, letterSpacing: 5, color: 'rgba(255,255,255,.5)'}}>{stopped ? 'LEFT ON THE CLOCK' : 'TIME LEFT'}</div>
              <div style={{position: 'absolute', left: 50, right: 50, top: 440, height: 10, borderRadius: 5, background: 'rgba(255,255,255,.1)'}}>
                <div style={{width: `${used * 100}%`, height: '100%', borderRadius: 5, background: `linear-gradient(90deg, ${LAV}, ${ACCENT})`}} />
              </div>
              <div style={{position: 'absolute', left: 50, bottom: 60}}>
                <div style={{fontFamily: OUTFIT, fontWeight: 700, fontSize: 22, letterSpacing: 5, color: LAV, marginBottom: 10}}>{stopped ? '✓ ALL 6 DONE' : step < 0 ? 'THE JOB' : 'NOW'}</div>
                <div style={{...cond(860, 72), fontSize: 120, lineHeight: 0.92, color: '#fff', textTransform: 'uppercase'}}>
                  {caption.map((wd, k, all) => <div key={k} style={{color: k === all.length - 1 ? LAV : '#fff'}}>{wd}</div>)}
                </div>
              </div>
            </div>
          </MBlur>
          {/* the board rises from the bottom */}
          <div style={{translate: `0 ${(1 - bot) * 1100}px`}}>
            <div style={{position: 'absolute', left: BOARD.x, top: BOARD.y, width: BOARD.w, height: BOARD.h, borderRadius: 40, background: 'rgba(255,255,255,.72)', boxShadow: '0 40px 80px -30px rgba(40,20,80,.35), inset 0 0 0 1px rgba(255,255,255,.9)'}}>
              <div style={{position: 'absolute', left: 40, top: 44, fontFamily: OUTFIT, fontWeight: 800, fontSize: 34, color: INK}}>sahar.studio</div>
              <div style={{position: 'absolute', left: 40, top: 92, fontFamily: OUTFIT, fontWeight: 700, fontSize: 18, letterSpacing: 5, color: '#7a7286'}}>LAUNCH BOARD · ALFA</div>
              <div style={{position: 'absolute', right: 40, top: 52, fontFamily: OUTFIT, fontWeight: 800, fontSize: 30, color: ACCENT}}>
                {doneCount}/6 <span style={{color: '#7a7286', fontWeight: 600, fontSize: 22}}>done</span>
              </div>
            </div>
            {STEPS.map((_, i) => (
              <Slot key={i} i={i} state={state(i)} p={i === step ? p : 1} pop={i === step - 1 ? sp(f - in0 - 6) : i === step && doneAt !== undefined ? sp(f - doneAt) : 1} />
            ))}
          </div>
        </AbsoluteFill>
      </MBlur>
    </AbsoluteFill>
  );
};
/** The next shot opens out of the board slot, to full frame (its first PORTAL frames). */
const Portal: React.FC<{slot: number; children: React.ReactNode}> = ({slot, children}) => {
  const f = useCurrentFrame();
  const t = ip(f, [0, PORTAL], [0, 1], IN);
  const r = slotRect(slot);
  const k = 1 + 1.6 * t; // the split grows about the slot's centre by the same amount while it dives
  const cx = r.x + r.w / 2;
  const cy = r.y + r.h / 2;
  const x0 = cx - (r.w * k) / 2, y0 = cy - (r.h * k) / 2, x1 = cx + (r.w * k) / 2, y1 = cy + (r.h * k) / 2;
  const o = ip(f, [PORTAL - 3, PORTAL], [0, 1], INOUT); // the last frames open to the full frame
  const L = x0 * (1 - o), T_ = y0 * (1 - o), R = (1920 - x1) * (1 - o), Bm = (1080 - y1) * (1 - o);
  return <AbsoluteFill style={{clipPath: f >= PORTAL ? undefined : `inset(${T_}px ${R}px ${Bm}px ${L}px round ${22 * k * (1 - o)}px)`}}>{children}</AbsoluteFill>;
};

/* ---------- the opening's clock flies into the split's panel while the panels slam in ---------- */
const Carry: React.FC = () => {
  const f = useCurrentFrame();
  const c = ip(f, [0, IN0.carry], [0, 1], INOUT);
  const size = BIG.size + (PANEL_DIGITS.size - BIG.size) * c;
  const x = BIG.cx - digitsW(BIG.size) / 2 + (PANEL_DIGITS.x - (BIG.cx - digitsW(BIG.size) / 2)) * c;
  const y = BIG.cy - BIG.size / 2 + (PANEL_DIGITS.y - (BIG.cy - BIG.size / 2)) * c;
  const vel = Math.abs(c - ip(f - 1, [0, IN0.carry], [0, 1], INOUT)) * 900;
  if (f >= IN0.carry) return null;
  return (
    <MBlur id="carry" x={vel * 0.1} y={vel * 0.05}>
      <div style={{position: 'absolute', left: x, top: y}}>
        <Digits v={3600} size={size} color={c > 0.5 ? '#fff' : INK} />
      </div>
    </MBlur>
  );
};

/* ---------- the composer with the clock chip: 60:00 until «now», then a second a beat ---------- */
const CHIP = {x: 60, y: 520, w: 400, h: 150};
const ASK_K = SEND - (SEND_AT - T.ask[0]); // composer local = frame − ask start + ASK_K, so Send lands on SEND_AT
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const g = f + T.ask[0];
  const w = whipIn(f, 0, 10);
  const pill = sp(f - 8);
  const v = g < SEND_AT ? 3600 : 3600 - 1 - Math.floor((g - SEND_AT) / BEAT);
  const go = ip(g, [SEND_AT, SEND_AT + 1, SEND_AT + 8], [0, 1, 0]);
  const exit = ip(g, [T.ask[1] - 6, T.ask[1]], [0, 1], IN);
  return (
    <MBlur id="askwhip" x={w.blur} style={{translate: `${w.x}px 0`}}>
      <Sequence from={-ASK_K} layout="none"><Composer bloomMax={0.7} bloomAt={[SEND + 2, SEND + 14]} /></Sequence>
      <div style={{position: 'absolute', left: CHIP.x, top: CHIP.y, width: CHIP.w, height: CHIP.h, borderRadius: 32, background: INK, opacity: Math.min(1, pill * 1.4) * (1 - exit), scale: String((0.85 + 0.15 * pill) * (1 + 0.05 * go)), boxShadow: `0 30px 60px -24px rgba(28,24,36,.6), 0 0 0 ${5 * go}px rgba(135,56,245,.7)`}}>
        <div style={{position: 'absolute', left: 30, top: 18, fontFamily: OUTFIT, fontWeight: 700, fontSize: 18, letterSpacing: 4, color: LAV}}>{g < SEND_AT ? 'READY' : 'TIME LEFT'}</div>
        <div style={{position: 'absolute', left: 26, top: 46}}>
          <Digits v={v} size={86} color="#fff" accent={go} />
        </div>
      </div>
    </MBlur>
  );
};

/* ---------- the cut ---------- */
const S: React.FC<{name: string; t: Span; children: React.ReactNode}> = ({name, t, children}) => (
  <Sequence name={name} from={t[0]} durationInFrames={t[1] - t[0]}>
    {children}
  </Sequence>
);
const SPLITS: {name: string; t: Span; p: Omit<SplitProps, 'len'>}[] = [
  {name: 'Split 0: the job (carry in, whip out)', t: T.s0, p: {step: -1, from: 3600, to: 3600, still: true, enter: 'carry', exit: 'whip', now: ['6 jobs.', '1 hour.']}},
  {name: 'Split 1: brand kit (slam in, dive out)', t: T.s1, p: {step: 1, from: 3594, to: 52 * 60 + 10, enter: 'slam', exit: 'portal', doneAt: voAt('Done.') - T.s1[0]}},
  {name: 'Split 2: ads (whip in, whip out)', t: T.s2, p: {step: 2, from: 52 * 60 + 6, to: 41 * 60 + 30, enter: 'whip', exit: 'whip', doneAt: voAt('Shot.') - T.s2[0]}},
  {name: 'Split 3: reels (whip in, whip out)', t: T.s3, p: {step: 3, from: 41 * 60 + 27, to: 33 * 60 + 5, enter: 'whip', exit: 'whip', doneAt: voAt('Cut.') - T.s3[0]}},
  {name: 'Split 4: month (spin in, dive out)', t: T.s4, p: {step: 4, from: 33 * 60 + 2, to: 21 * 60 + 40, enter: 'spin', exit: 'portal', doneAt: voAt('Planned.') - T.s4[0]}},
  {name: 'Split 5: live (rise in, up out)', t: T.s5, p: {step: 5, from: 21 * 60 + 36, to: 9 * 60 + 12, enter: 'rise', exit: 'up'}},
  {name: 'Split 6: launched (slam in, dive out of Live)', t: T.s6, p: {step: 6, from: 9 * 60 + 8, to: 8 * 60 + 47, enter: 'slam', exit: 'portal', freezeAt: voAt('Done.', 1) - T.s6[0]}},
];
const split = (i: number) => {
  const s = SPLITS[i];
  return (
    <S key={s.name} name={s.name} t={s.t}>
      <Split {...s.p} len={len(s.t)} />
    </S>
  );
};
export const Video21: React.FC = () => (
  <LabelsOn.Provider value={false}>
    <AbsoluteFill style={{background: PAGE}}>
      <S name="ALFA: the peaks in its letters, push through the L" t={T.intro}><IntroStretch tm={TM21} view={IntroView} /></S>
      <S name="0 Opening: 60:00" t={T.open}><Opening /></S>
      <S name="1 Composer: Send on «now»" t={T.ask}><Ask /></S>
      {split(0)}
      <S name="0 the clock flies into the panel" t={[T.s0[0], T.s0[0] + IN0.carry]}><Carry /></S>
      <S name="A1 sprint: the site" t={T.a1}><A1 /></S>
      {split(1)}
      <S name="A2 leap: out of the kit slot" t={T.a2}><Portal slot={1}><A2 /></Portal></S>
      <S name="A3 knee slide (under split 2)" t={T.a3}><A3 /></S>
      {split(2)}
      <S name="A4 spin (under split 3)" t={T.a4}><A4 /></S>
      {split(3)}
      {split(4)}
      <S name="A5 crane: out of the month slot" t={T.a5}><Portal slot={4}><A5 /></Portal></S>
      <S name="A6 jump (under split 5)" t={T.a6}><A6 /></S>
      {split(5)}
      <S name="Replies" t={T.replies}><RepliesIn /></S>
      {split(6)}
      <S name="R result: out of the Live slot" t={T.r}><Portal slot={5}><ResultR /></Portal></S>
      <S name="End card (on the final hit)" t={T.end}><End10 /></S>
      <Captions />
      {/* sound: music18 under the VO, the VO phrases, the clock, the cut sounds */}
      <Audio src={staticFile('audio/music19.wav')} volume={0.55} />
      <Sequence name="sfx: ALFA slam" from={0} layout="none"><Audio src={staticFile('audio/sfx-impact.mp3')} trimBefore={3} volume={0.9} /></Sequence>
      <Sequence name="sfx: push through the L" from={TM21.push[1] - 7} layout="none"><Audio src={staticFile('audio/sfx-rise.mp3')} playbackRate={1.7} volume={0.35} /></Sequence>
      <Sequence name="sfx: clock slam" from={T.open[0]} layout="none"><Audio src={staticFile('audio/sfx-impact.mp3')} trimBefore={3} volume={0.8} /></Sequence>
      <Sequence name="sfx: panels slam" from={T.s0[0]} layout="none"><Audio src={staticFile('audio/sfx-impact.mp3')} trimBefore={3} volume={0.6} /></Sequence>
      <Sequence name="sfx: launched" from={voAt('Done.', 1)} layout="none"><Audio src={staticFile('audio/sfx-impact.mp3')} trimBefore={3} volume={0.9} /></Sequence>
      <Ticks at={[SEND_AT, ...SPLITS.flatMap((s) => splitTicks(s.t[0], {...s.p, len: len(s.t)}))]} />
      {SPLITS.slice(1).map((s, i) => (
        <Sequence key={i} name="sfx: clock roll" from={s.t[0] + IN0[s.p.enter] + 2 - 7} layout="none"><Audio src={staticFile('audio/sfx-rise.mp3')} playbackRate={1.7} volume={0.3} /></Sequence>
      ))}
      {[T.s1, T.s4, T.s6].map((t, i) => (
        <Sequence key={i} name="sfx: dive into the slot" from={t[1] - PORTAL - 4} layout="none"><Audio src={staticFile('audio/sfx-rise.mp3')} playbackRate={1.7} volume={0.35} /></Sequence>
      ))}
      <SFX t={{ask: T.ask, a1: T.a1, a2: T.a2, a3: T.a3, a4: T.a4, a5: T.a5, a6: T.a6, replies: T.replies}} send={SEND - ASK_K} shatter={SHATTER} ads={A3_ADS.map((a) => a.at)} />
    </AbsoluteFill>
  </LabelsOn.Provider>
);
