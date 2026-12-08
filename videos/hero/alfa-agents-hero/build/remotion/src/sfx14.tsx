/* Cut v14's sound effects, under the music. Each effect is placed so its measured peak lands on its frame:
 * `at` is the comp frame of the hit, `pk` the effect's own peak frame (RMS per 1/30 s, measured on download).
 * The generated "whoosh" came back near-silent (one click, then −86 dB), so the fast whooshes are the "rise"
 * played at 1.7×: the same build and peak, a third of the length. */
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';

type Hit = {src: string; at: number; pk: number; vol: number; rate?: number; name: string};
type Times = Record<'ask' | 'a1' | 'a2' | 'a3' | 'a4' | 'a5' | 'a6' | 'replies', [number, number]>;

/** Peak frames of each file (at 1×). */
const PK = {click: 0, rise: 12, impact: 4, shatter: 2, flashes: 0, skid: 14, drop: 4};
const FAST = 1.7;

export const SFX: React.FC<{t: Times; send: number; shatter: number; ads: number[]; skid?: number}> = ({t, send, shatter, ads, skid = 16}) => {
  const hits: Hit[] = [
    {name: 'Send tap', src: 'click.wav', at: t.ask[0] + send, pk: PK.click, vol: 0.45},
    {name: 'rise into A1', src: 'sfx-rise.mp3', at: t.a1[0] + 1, pk: PK.rise, vol: 0.45},
    {name: 'A1 body wipe: impact', src: 'sfx-impact.mp3', at: t.a1[1], pk: PK.impact, vol: 1.6},
    {name: 'A2 site shatters', src: 'sfx-shatter.mp3', at: t.a2[0] + shatter, pk: PK.shatter, vol: 1.4},
    {name: 'whip A2→A3', src: 'sfx-rise.mp3', at: t.a3[0] + 3, pk: PK.rise / FAST, vol: 0.35, rate: FAST},
    {name: 'A3 skid', src: 'sfx-skid.mp3', at: t.a3[0] + skid, pk: PK.skid, vol: 0.22},
    ...ads.map((a, i) => ({name: `A3 flash ${i + 1}`, src: 'sfx-flashes.mp3', at: t.a3[0] + a, pk: PK.flashes, vol: 0.28})),
    {name: 'whip A3→A4', src: 'sfx-rise.mp3', at: t.a3[1] - 2, pk: PK.rise / FAST, vol: 0.35, rate: FAST},
    {name: 'spin A4→A5', src: 'sfx-rise.mp3', at: t.a4[1] - 1, pk: PK.rise / FAST, vol: 0.4, rate: FAST},
    {name: 'drop A5→A6', src: 'sfx-drop.mp3', at: t.a5[1] - 2, pk: PK.drop, vol: 0.3},
    {name: 'flare A6→replies', src: 'sfx-rise.mp3', at: t.replies[0], pk: PK.rise, vol: 0.45},
  ];
  return (
    <>
      {hits.map((h, i) => (
        <Sequence key={i} name={`sfx: ${h.name}`} from={Math.round(h.at - h.pk)} layout="none">
          <Audio src={staticFile(`audio/${h.src}`)} volume={h.vol} playbackRate={h.rate ?? 1} />
        </Sequence>
      ))}
    </>
  );
};
