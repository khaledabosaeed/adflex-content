/*
 * Covers for the ALFA video in the team's AdFlex cover style. The numbers come from the Genjutsu cover scripts
 * (~/Videos/adflex-plan/slate2-motion/work/make_cover_solo.py, slate3-auntie/scripts/make_cover.py; 2026-11-23,
 * «زبط غلاف ALFA متلهم»):
 *   - pill: violet gradient rgb(152,72,254) → rgb(120,52,236), solid white rim, violet glow, white logo | divider | word
 *     in Archivo 900 wdth 125 sheared 0.18, the whole pill turned 3.2° up;
 *   - headline: Archivo 900 wdth 125, 2 px tracking, sheared 0.20; line 1 white, line 2 rgb(152,72,254) → rgb(196,110,220)
 *     at 55 % → rgb(240,160,150);
 *   - yellow line rgb(245,197,66) in Archivo 900 wdth 110 with a 👇 (Noto Emoji, outlined in the same yellow);
 *   - a deep violet-black rgb(16,10,34) gradient under the copy.
 * v3 (2026-11-23 «احدف ادفلكس من تحت، وخلي النص سطر واحد ونزل البادج», «تاكد تاخد نفس ستايل البادج الوانو والشادو»):
 * no "AdFlex.ai", the headline on one line, and everything as on the 9:16 Auntie cover (make_cover.py, which overrides
 * the notes above): its badge (solid violet, white rim, glow, 1.5°) at its position, Montserrat Black Italic for the
 * headline with its gradient, Montserrat ExtraBold Italic for the yellow line, its dark text shadow and its shading.
 * Photo: A3 "Leen rides the DUNE crest" (assets.md), read from its CDN link and cropped here (no image copy in the repo).
 * AlfaCover (1080x1920) and AlfaCoverWide (1920x1080) share one layout; only the numbers in SPEC differ.
 * Render: npx remotion still <bundle> AlfaCover ../../renders/alfa-hero-cover-v4.png
 *         npx remotion still <bundle> AlfaCoverWide ../../renders/alfa-hero-cover-wide-v4.png
 */
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';


const PHOTO = 'https://cdn-dev.adflex.ai/ai-content/images/1d3ac2af-1bff-4264-98c6-5fb116a25d8d.jpg'; // A3b: A3 with her helmet off and the suit top tied at the waist (2026-11-24 «خلي البنت شالحة اكتر»), 1536x864
const SRC_W = 1536, SRC_H = 864;

const YELLOW = 'rgb(245,197,66)';
const NIGHT = (a: number) => `rgba(16,10,34,${a})`;

/** Montserrat Black Italic / ExtraBold Italic (system fonts, as in make_cover.py), 1 px tracking. */
const mont = (size: number, wght = 900): React.CSSProperties => ({
  fontFamily: 'Montserrat, sans-serif',
  fontWeight: wght,
  fontStyle: 'italic',
  fontSize: size,
  lineHeight: 1,
  letterSpacing: 1,
  whiteSpace: 'pre',
});
/** make_cover.py put(): a dark rgb(8,4,20) shadow at 170/255, blur 14, 6 px down. */
const TEXT_SHADOW = 'drop-shadow(0 6px 10px rgba(8,4,20,.67))';

export const COVER = {
  badge: 'ALFA',
  line1: 'SAME DESK.',
  line2: 'NEW WORLD.',
  sub: 'ONE PROMPT TO ALFA',
};

type Spec = {
  k: number; // source px -> cover px
  photoX: number; // photo left edge in cover px
  photoY: number;
  shades: string[]; // legibility gradients
  pill: {left: number; top: number};
  head: {left: number; top: number; size: number; sub: number; subGap: number};
};

const SPEC: Record<'tall' | 'wide', Spec> = {
  // 9:16: a 486 px wide window of the photo starting at source x 505 (she sits in the middle of it)
  tall: {
    k: 1920 / SRC_H,
    photoX: -505 * (1920 / SRC_H),
    photoY: 0,
    shades: [
      // make_cover.py: a light top for the pill, a dark bottom for the copy
      `linear-gradient(180deg, ${NIGHT(0.27)} 0%, ${NIGHT(0.12)} 6%, ${NIGHT(0)} 14%, ${NIGHT(0)} 58%, ${NIGHT(0.35)} 70%, ${NIGHT(0.59)} 82%, ${NIGHT(0.69)} 100%)`,
    ],
    pill: {left: 78, top: 310}, // where the pill sits on the Auntie cover
    head: {left: 70, top: 1434, size: 63, sub: 42, subGap: 20}, // one line, bottom near 1500 like the Auntie cover
  },
  // 16:9: the whole photo, zoomed 1.2x and pushed right so Leen sits right of centre and the copy gets the left side
  wide: {
    k: 1.2 * (1920 / SRC_W),
    photoX: -40,
    photoY: -40,
    shades: [
      `linear-gradient(90deg, ${NIGHT(0.82)} 0%, ${NIGHT(0.6)} 30%, ${NIGHT(0)} 56%)`,
      `linear-gradient(180deg, ${NIGHT(0)} 62%, ${NIGHT(0.7)} 100%)`,
    ],
    pill: {left: 64, top: 64},
    head: {left: 72, top: 404, size: 60, sub: 36, subGap: 16},
  },
};

/** AdFlex | ALFA, exactly the badge of the Auntie cover (make_cover.py badge()): solid violet rgb(106,46,236), a 3 px white
 * rim, radius 16, a violet glow rgb(104,43,235) at 170/255 blurred 16 and 12 px down, white logo 150 px wide, a 2 px divider,
 * the word in Montserrat Black Italic 54, the pill turned 1.5° up. */
const Pill: React.FC<{left: number; top: number}> = ({left, top}) => (
  <div style={{position: 'absolute', left, top, transform: 'rotate(-1.5deg)', transformOrigin: '0 50%'}}>
    <div
      style={{
        height: 92,
        display: 'flex',
        alignItems: 'center',
        padding: '0 34px 0 30px',
        borderRadius: 16,
        background: 'rgb(106,46,236)',
        boxShadow: '0 0 0 3px #fff, 0 12px 32px rgba(104,43,235,.67)',
      }}
    >
      <Img src={staticFile('adflex-logo.png')} style={{width: 150, height: (150 * 524) / 1820, filter: 'brightness(0) invert(1)', marginTop: 4}} />
      <div style={{width: 2, height: 44, background: 'rgba(255,255,255,.86)', margin: '0 16px 0 15px'}} />
      <div style={{...mont(54), color: '#fff'}}>{COVER.badge}</div>
    </div>
  </div>
);

const Layout: React.FC<{s: Spec}> = ({s}) => {
  const h = s.head;
  return (
    <AbsoluteFill style={{background: 'rgb(13,6,36)', overflow: 'hidden'}}>
      <Img src={PHOTO} style={{position: 'absolute', left: s.photoX, top: s.photoY, width: SRC_W * s.k, height: SRC_H * s.k}} />
      {s.shades.map((bg) => (
        <AbsoluteFill key={bg} style={{background: bg}} />
      ))}

      <Pill {...s.pill} />

      {/* headline on one line (2026-11-23 «خلي النص سطر واحد»), like the Auntie cover: white, then the gradient words.
          Each part is sheared on its own, like the scripts' text_layer. */}
      <div style={{position: 'absolute', left: h.left, top: h.top, filter: TEXT_SHADOW}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: h.size * 0.28}}>
          <div style={{...mont(h.size), color: '#fff'}}>{COVER.line1}</div>
          <div
            style={{
              ...mont(h.size),
              // the Auntie cover's gradient (GR in make_cover.py)
              backgroundImage: 'linear-gradient(90deg, rgb(112,60,244) 0%, rgb(190,110,230) 60%, rgb(245,160,190) 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              paddingRight: 8,
            }}
          >
            {COVER.line2}
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: h.subGap}}>
          <div style={{...mont(h.sub, 800), color: YELLOW}}>{COVER.sub}</div>
          <div style={{fontFamily: "'Noto Emoji'", fontSize: h.sub * 0.92, lineHeight: 1, color: YELLOW, WebkitTextStroke: `2px ${YELLOW}`}}>👇</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const AlfaCover: React.FC = () => <Layout s={SPEC.tall} />;
export const AlfaCoverWide: React.FC = () => <Layout s={SPEC.wide} />;
