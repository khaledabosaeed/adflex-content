/*
 * avatar6-hero v24 (2026-12-03). Team on v23: «السكربت هيك مكسور ... نخلي نفس الهوك الي قبل الي بتبلش وهي بتجري ونعمل
 * الشوتات بعده». v23 told two beginnings (the hook, then the body from its start); v24 tells one story:
 *   0 – 7.7      the v22 opening: phone reminder (+ AdFlex · HeyGen Avatar 6 lockup) → run → upload photo + voice note.
 *                The photo is the real source still of the first talking shot (C2, sea); at 6.8 s it comes alive as that
 *                Avatar 6 clip (m1) and starts talking in the card, which grows to full frame on the drop (7.7)
 *   7.7 – 18.5   the four talking shots: m1 carries on full frame (no cut), then match cuts on her eyes (Hook.tsx's
 *                Placed / CutSettle): m2 rooftop ES, m3 studio EN, h4 night AR; the last one pushes through into her eye
 *   18.5 – 24.2  the v22 ending from the eye macro (body 14.0 s): dive → out of the laptop → her smile → end card
 * Cut: the "ANY CHARACTER / VOICE / VIDEO" intro, the mid "AVATAR 6" lockup, the silent rooftop / sea outputs and
 * "Same face. Same voice." (all were in v22 / v23).
 * Music: music_v24.wav (v22's arrangement, no gap) played here, not in the Video segments, under one ducking envelope. The talk section is 10.8 s (≡ 0.3 mod 0.5 s) because body
 * 14.0 sits 0.3 s after a kick: so the kicks stay on x.2 / x.7 s across both joins.
 */
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CutSettle, LINES, Placed, VOICE_GAIN, type Line } from "./Hook";

/**
 * Shot order. v24 joins (2026-12-03), team: «حط لقطة العربي التانية ولقطة الفرنس الاخيرة» (the Spanish one: there is no
 * French clip, and v22 dropped French): sea EN → night AR → studio EN → rooftop ES.
 */
const ORDER = ["m1", "h4", "m3", "m2"];
const SHOTS: Line[] = ORDER.map((c) => LINES.find((l) => l.clip === c)!);
/** The last shot (pushes into her eye): its right eye (screen left) on the placed frame, measured. */
const LAST_EYE: Record<string, { x: number; y: number }> = {
  h4: { x: 875, y: 315 },
  m2: { x: 835, y: 352 },
};
import { IN, INOUT, ip, OUT } from "./lib";
import type { Opener } from "./Opener";
import {
  M1_AT,
  Subtitle,
  T,
  TOTAL_S as BODY_S,
  TypeCap,
  Video,
  Whip,
  ZoomBlur,
} from "./Video";

const OPEN_S = 7.7; // body time of the drop: the avatar fills the frame
const END_FROM = T.eye; // body time the ending starts from (14.0)
/**
 * Each talking shot's length on screen from the drop; speech ends by 2.68 s in every clip. Shot 1 (m1) already started in
 * the upload card at M1_AT (6.8 s: the photo comes alive and talks), so it shows its last 2.0 s full frame. The last runs
 * longer for the push-through. The total, 10.8 s, is ≡ 0.3 mod 0.5 s so the music's kicks meet body 14.0 in phase.
 */
const DURS = [2.0, 2.8, 2.85, 3.15];
const TALK_S = DURS.reduce((a, b) => a + b, 0); // 10.8
const PUSH_S = 0.45;
/** h4: her right eye (screen left) on the placed frame, and the eye macro's pupil (Video.tsx PUPIL): the push carries one onto the other. */
const EYE_FROM = LAST_EYE[ORDER[ORDER.length - 1]];
const EYE_TO_MACRO = { x: 935, y: 500 };
const MUSIC_FULL = 1.4; // Video.tsx MUSIC_VOL
const MUSIC_DUCK = 0.45; // −10 dB under her voice
const starts = DURS.reduce<number[]>(
  (acc, _d, i) => [...acc, i === 0 ? OPEN_S : acc[i - 1] + DURS[i - 1]],
  [],
);
/**
 * The eye → pupil → laptop transition sound (v24: the team didn't like v22's whooshes + stab). Three generated options
 * (elevenlabs-sound-effects-v2, devAdflex), each placed so its loudest point lands where the pupil opens onto the laptop
 * (body T.react → OPEN_S + TALK_S + (T.react − T.eye)). `peak` = seconds into the file of its loudest 50 ms.
 */
export const SFX_OPTIONS = {
  dive: { file: "sfx_dive.mp3", peak: 0.65, vol: 0.5 }, // airy whoosh inward, glassy tail
  swell: { file: "sfx_swell.mp3", peak: 1.9, vol: 0.55 }, // reverse cymbal into a soft chime (starts under the push into the eye)
  shimmer: { file: "sfx_shimmer.mp3", peak: 0.0, vol: 2.0 }, // digital sparkle sweep out of the screen (quiet file, −11.6 dB peak)
} as const;
export type SfxOption = keyof typeof SFX_OPTIONS;
export const V24_TOTAL_S = OPEN_S + TALK_S + (BODY_S - END_FROM);

/**
 * The last talking shot's final PUSH_S: the camera accelerates into her right eye (×4, rising blur) while the eye drifts
 * to where the macro's pupil sits, so the cut lands eye on eye.
 */
const PushIntoEye: React.FC<{ durS: number; children: React.ReactNode }> = ({
  durS,
  children,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tail = ip(
    f,
    [(durS - PUSH_S) * fps, durS * fps],
    [0, 1],
    Easing.bezier(0.5, 0, 0.75, 0.4),
  );
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translate(${(EYE_TO_MACRO.x - EYE_FROM.x) * tail}px, ${(EYE_TO_MACRO.y - EYE_FROM.y) * tail}px) scale(${1 + 3 * tail * tail})`,
          transformOrigin: `${EYE_FROM.x}px ${EYE_FROM.y}px`,
          filter: tail > 0.01 ? `blur(${tail * 12}px)` : undefined,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** The bed's volume at composition time t (s): full, eased down under her voice, eased back up over the push into the eye. */
const duckAt = (t: number) => {
  const down = ip(t, [M1_AT - 0.3, M1_AT + 0.1], [0, 1], INOUT);
  const up = ip(
    t,
    [OPEN_S + TALK_S - PUSH_S - 0.2, OPEN_S + TALK_S],
    [0, 1],
    INOUT,
  );
  return down * (1 - up);
};
const bed = (t: number) =>
  MUSIC_FULL - (MUSIC_FULL - MUSIC_DUCK) * duckAt(t);

/**
 * How the talking shots join (team: «وين الانتقالات بين المقاطع ؟», the 4-frame settle read as plain cuts). From transitions/:
 *   settle  hard-cut-blur-settle (what v24 had)
 *   whip    whip-pan-cut: the camera whips right out of one place into the next (horizontal blur, cut on the peak)
 *   push    whip-push, forward: the camera rushes at her eyes and lands still moving in the next place (eyes are aligned)
 *   wash    colour-wash-cut: the shot floods with the next place's light and clears out of it
 */
export const JOINS = ["settle", "whip", "push", "wash"] as const;
export type JoinKind = (typeof JOINS)[number];
export type JoinMode = JoinKind | "mix";
/** Each place's light, for the wash: sea noon, night neon, studio daylight, rooftop sunset. */
const LIGHT: Record<string, string> = {
  m1: "#BFE3FF",
  h4: "#FF4FB8",
  m3: "#FFE7CC",
  m2: "#FFB070",
};
const WASH = ORDER.map((c) => LIGHT[c]);
const OUT_S = 0.25;
const IN_S = 0.35;

/** The look of one side of a join on a shot: `p` 0..1 (1 at the cut), `dir` out (last frames) or in (first frames). */
const Side: React.FC<{
  kind: JoinKind;
  dir: "in" | "out";
  durS: number;
  i: number;
  colour: string;
  children: React.ReactNode;
}> = ({ kind, dir, durS, i, colour, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (kind === "settle")
    return dir === "in" ? <CutSettle>{children}</CutSettle> : <>{children}</>;
  if (kind === "whip")
    return (
      <Whip dir={dir} durS={durS} id={`talk-${dir}-${i}`}>
        {children}
      </Whip>
    );
  const p =
    dir === "out"
      ? ip(f, [(durS - OUT_S) * fps, durS * fps - 1], [0, 1], IN)
      : ip(f, [0, IN_S * fps], [1, 0], OUT);
  if (kind === "push") {
    const origin = "960px 290px";
    const scale = dir === "out" ? 1 + 0.45 * p * p : 1 + 0.3 * p;
    return (
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <AbsoluteFill style={{ scale: String(scale), transformOrigin: origin }}>
          <ZoomBlur amt={p} origin={origin}>
            {children}
          </ZoomBlur>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          filter:
            p > 0.01
              ? `brightness(${1 + 0.35 * p}) saturate(${1 + 0.3 * p})`
              : undefined,
        }}
      >
        {children}
      </AbsoluteFill>
      {p > 0.01 ? (
        <AbsoluteFill
          style={{
            background: colour,
            mixBlendMode: "screen",
            opacity: 0.9 * p,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

/**
 * The three joins between the four talking shots. One kind for all, or "mix" (team: «اعمل مكس بين الانتقالات بالانس»):
 * each kind once, building up: sea → rooftop push (carries the card's forward grow on), rooftop → studio whip,
 * (with ORDER) sea → night push, night → studio whip, studio → rooftop wash in sunset orange.
 */
const MIX: JoinKind[] = ["push", "whip", "wash"];
const joinsFor = (join: JoinMode): JoinKind[] =>
  join === "mix" ? MIX : [join, join, join];

/** One talking shot with its joins: in (from the join before it) and out (into the next shot's light). */
const Joined: React.FC<{
  kinds: JoinKind[];
  durS: number;
  i: number;
  last: boolean;
  children: React.ReactNode;
}> = ({ kinds, durS, i, last, children }) => {
  let el = <>{children}</>;
  if (!last)
    el = (
      <Side kind={kinds[i]} dir="out" durS={durS} i={i} colour={WASH[i + 1]}>
        {el}
      </Side>
    );
  if (i > 0)
    el = (
      <Side kind={kinds[i - 1]} dir="in" durS={durS} i={i} colour={WASH[i]}>
        {el}
      </Side>
    );
  return el;
};

/** Measured loudest moments of the new SFX files (s). */
const SFX_PEAK = { stamp: 0, whoosh: 0.075, alive: 0, eyedive: 1.5 }; // eyedive: the bubble pop (the rush runs 0–1.0 s)

const JOIN = OPEN_S + TALK_S; // 18.5: where the ending (body 14.0) starts
const XF_S = 0.4;
/** Equal-power crossfade gain across JOIN ± XF_S / 2: `into` = the ending's piece. */
const xf = (t: number, into: boolean) => {
  const p = Math.min(1, Math.max(0, (t - (JOIN - XF_S / 2)) / XF_S));
  return into ? Math.sin((p * Math.PI) / 2) : Math.cos((p * Math.PI) / 2);
};

/**
 * v24 new sound (team: «الموسيقى والساوند افكت مش عاجبني بالمرة», then «آه ولّد الثلاثة بـ 162»). Three generated beds
 * (ElevenLabs Music v2.5, composition plans timed to this cut: problem 0–3 s, build to 6.8, groove under her voice,
 * resolve from 18.5) and one new SFX set. Each bed plays straight through (no splice), moved so its main section lands
 * on the drop (7.7 s), under the same ducking envelope as before; `gain` evens out their loudness, `intro` lifts their
 * quiet intros.
 */
export const MUSIC = {
  v22: { file: "", at: 0, gain: 1, intro: 1, duck: 0.32 },
  // minimal electronic, main section from 8.25 s. Team: «رايقة كتير بدي شوية حماس» → m24_clean_hype.wav (make_music.sh:
  // more low end and air, compressed) and a lighter duck under her voice, so the beat keeps driving the talking shots
  clean: { file: "m24_clean_hype.wav", at: 7.7 - 8.25, gain: 0.65, intro: 1.7, duck: 0.6 },
  cine: { file: "m24_cine.mp3", at: 7.7 - 7.0, gain: 2.0, intro: 3.0, duck: 0.32 }, // cinematic, swells in at 7.0 s
  funk: { file: "m24_funk.mp3", at: 0, gain: 1.0, intro: 1.3, duck: 0.32 }, // funky house, as generated
  // Team: «الموسيقى ما بتشد اليوزر بدي اشي حماسي اكتر من هيك بنفس النمط». Same clean electronic style, planned to the cut
  // (drop at 7.7 s), so no shift. drive: 128 BPM four-on-the-floor, full from the first beat; punch: 130 BPM hard claps
  // and sub, builds from 7.6 s, short break at 13.6–14.6 s
  drive: { file: "m24_drive.mp3", at: 0, gain: 1.35, intro: 1.0, duck: 0.6 },
  punch: { file: "m24_punch.mp3", at: 0, gain: 0.94, intro: 1.8, duck: 0.6 },
} as const;
export type MusicKind = keyof typeof MUSIC;
/** The new SFX: file, its loudest moment (s into the file, measured), level, and where that moment lands. */
const NEW_SFX = (kinds: JoinKind[]) => [
  { file: "sfx24_stamp.wav", peak: SFX_PEAK.stamp, vol: 0.5, at: [0.85] }, // "ON CAMERA." stamps in
  {
    file: "sfx24_whoosh.wav",
    peak: SFX_PEAK.whoosh,
    vol: 0.3,
    at: [
      T.rush,
      ...starts.slice(1).filter((_, k) => kinds[k] !== "wash"),
      OPEN_S + TALK_S,
    ],
  },
  {
    file: "sfx24_alive.wav",
    peak: SFX_PEAK.alive,
    vol: 0.35,
    at: [M1_AT],
  }, // the photo comes alive
  {
    file: "sfx24_eyedive.wav",
    peak: SFX_PEAK.eyedive,
    vol: 0.45,
    at: [OPEN_S + TALK_S + (T.react - END_FROM)],
  }, // out of the screen
];
const NewSound: React.FC<{ music: MusicKind; kinds: JoinKind[] }> = ({
  music,
  kinds,
}) => {
  const { fps } = useVideoConfig();
  const F = (x: number) => Math.round(x * fps);
  const m = MUSIC[music];
  const trim = Math.max(0, -m.at);
  return (
    <>
      <Sequence
        name={`music: ${music}`}
        from={F(Math.max(0, m.at))}
        layout="none"
      >
        <Audio
          src={staticFile(`audio/${m.file}`)}
          trimBefore={F(trim)}
          volume={(f) => {
            const t = Math.max(0, m.at) + f / fps;
            // the generated intros are quiet (−23 to −26 LUFS): lift them to sit near the rest, easing off into the duck;
            // the endings came out ~2.5 dB hot: trim them
            const lift =
              1 + (m.intro - 1) * ip(t, [M1_AT - 0.6, M1_AT], [1, 0], (x) => x);
            const end = ip(
              t,
              [OPEN_S + TALK_S, OPEN_S + TALK_S + 0.5],
              [1, 0.75],
              (x) => x,
            );
            return m.gain * lift * end * (1 - (1 - m.duck) * duckAt(t));
          }}
        />
      </Sequence>
      {NEW_SFX(kinds).flatMap((x) =>
        x.at.map((t, k) => (
          <Sequence
            key={`${x.file}${k}`}
            name={`sfx ${x.file} @${t.toFixed(2)}`}
            from={F(Math.max(0, t - x.peak))}
            durationInFrames={F(3)}
            layout="none"
          >
            <Audio
              src={staticFile(`audio/${x.file}`)}
              trimBefore={F(Math.max(0, x.peak - t))}
              volume={x.vol}
            />
          </Sequence>
        )),
      )}
    </>
  );
};

export const CutV24: React.FC<{
  sfx?: SfxOption;
  join?: JoinMode;
  opener?: Opener;
  music?: MusicKind;
}> = ({ sfx = "dive", join = "mix", opener = "stamp", music = "clean" }) => {
  const newSound = music !== "v22";
  const kinds = joinsFor(join);
  const { fps } = useVideoConfig();
  const F = (s: number) => Math.round(s * fps);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Sequence
        name="body 0–7.7: phone → run → upload → the avatar fills the frame"
        durationInFrames={F(OPEN_S)}
      >
        <Video v24 opener={opener} noSfx={newSound} />
      </Sequence>

      {SHOTS.map((l, i) => {
        const dur = DURS[i];
        const last = i === SHOTS.length - 1;
        // shot 1 carries on from the card (no cut, no settle), from where the card left it
        const fromS = i === 0 ? OPEN_S - M1_AT : 0;
        const clipEndF = Math.floor((2.84 - fromS) * fps) - 1;
        const placed = (
          <Placed
            l={l}
            durS={dur}
            fromS={fromS}
            holdFrom={i === 0 || last ? clipEndF : undefined}
          />
        );
        const shot = (
          <Joined kinds={kinds} durS={dur} i={i} last={last}>
            {placed}
          </Joined>
        );
        return (
          <Sequence
            key={l.clip}
            name={`talk: ${l.clip} ${l.lang} «${l.said}»`}
            from={F(starts[i])}
            durationInFrames={F(starts[i] + dur) - F(starts[i])}
          >
            {last ? <PushIntoEye durS={dur}>{shot}</PushIntoEye> : shot}
          </Sequence>
        );
      })}
      {SHOTS.map((l, i) => {
        const a = i === 0 ? M1_AT : starts[i];
        const end = starts[i] + DURS[i] - (i === SHOTS.length - 1 ? PUSH_S : 0);
        return (
          <React.Fragment key={`t${i}`}>
            <Sequence
              name={`voice: ${l.clip}`}
              from={F(a)}
              durationInFrames={F(starts[i] + DURS[i]) - F(a)}
              layout="none"
            >
              <Audio
                src={staticFile(`clips/${l.clip}.mp4`)}
                volume={l.vol * VOICE_GAIN}
              />
            </Sequence>
            {l.lang !== "EN" && (
              <Subtitle
                lang={l.lang}
                text={l.said}
                startS={a + 0.04}
                endS={end}
                bottom={292}
              />
            )}
            <TypeCap lines={l.en} keep={l.keep} startS={a + 0.04} endS={end} />
          </React.Fragment>
        );
      })}
      {/*
        The bed: music_v24.wav (v22's arrangement without the gap) in two pieces, 0–18.5 from its start and the ending from
        body 14.0 (in phase), under one volume envelope. v24 fix 3, team: «الي غيرتها لما قطعت الصوت فجاة وكملت فجاة»: the
        drop used to hit at full and fall 12 dB within 0.2 s under her voice, then jump back at the push. Now it eases
        down before her first word (6.5–6.9 s), the drop arrives already under her voice, and it eases back up over the push.
      */}
      {!newSound && (
        <>
          {/* the two pieces are in phase; an equal-power crossfade over XF_S hides the track's own quiet 14.0–14.1 s after a sustained bar */}
          <Sequence
            name="music: 0 → end of talk"
            durationInFrames={F(JOIN + XF_S / 2)}
            layout="none"
          >
            <Audio
              src={staticFile("audio/music_v24.wav")}
              volume={(f) => bed(f / fps) * xf(f / fps, false)}
            />
          </Sequence>
          <Sequence
            name="music: the ending (body 14.0 →)"
            from={F(JOIN - XF_S / 2)}
            layout="none"
          >
            <Audio
              src={staticFile("audio/music_v24.wav")}
              trimBefore={F(END_FROM - XF_S / 2)}
              volume={(f) =>
                bed(JOIN - XF_S / 2 + f / fps) *
                xf(JOIN - XF_S / 2 + f / fps, true)
              }
            />
          </Sequence>

          {starts.slice(1).map((t, k) =>
            kinds[k] === "whip" || kinds[k] === "push" ? (
              <Sequence
                key={`jw${k}`}
                name={`join whoosh ${k + 1}`}
                from={F(t - 0.08)}
                durationInFrames={F(1)}
                layout="none"
              >
                <Audio src={staticFile("audio/whoosh.mp3")} volume={0.3} />
              </Sequence>
            ) : null,
          )}
          {(() => {
            const o = SFX_OPTIONS[sfx];
            const at = OPEN_S + TALK_S + (T.react - END_FROM) - o.peak;
            return (
              <Sequence
                name={`transition sound: ${sfx}`}
                from={F(at)}
                durationInFrames={F(3)}
                layout="none"
              >
                <Audio src={staticFile(`audio/${o.file}`)} volume={o.vol} />
              </Sequence>
            );
          })()}
        </>
      )}
      {newSound && <NewSound music={music} kinds={kinds} />}

      <Sequence
        name="body 14.0–19.7: eye dive → laptop → smile → end card"
        from={F(OPEN_S + TALK_S)}
        durationInFrames={F(BODY_S - END_FROM)}
      >
        <Sequence from={-F(END_FROM)} layout="none">
          <Video
            afterHook
            v24
            noSfx={newSound}
            neonEye={ORDER[ORDER.length - 1] === "h4"}
          />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
