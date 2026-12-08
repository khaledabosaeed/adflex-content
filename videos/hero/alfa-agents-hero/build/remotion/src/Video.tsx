import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {Ask, Bench, Create, End, Eyes, Leave, Night, Plan, Post, Research, Result, Title} from './scenes';

/*
 * ALFA agents hero, script v1 (production.md). 18 s at 30 fps = 540 frames, silent, loops.
 * Shots of her and her brand's outputs are placeholders until they are generated (quote first).
 */
// v5 (Script v2): after Send she gets up and leaves; ALFA works alone; we see her at her bench; morning she's back. 600 frames = 20.0 s.
export const T = {
  title: [0, 42],
  night: [42, 78],
  eyes: [78, 99],
  ask: [99, 163],
  leave: [163, 196], // NEW: she stands and walks out, the laptop keeps glowing
  research: [196, 256],
  plan: [256, 328], // the dive starts at 298 (9.9 s, 50 %)
  create: [328, 394],
  bench: [394, 427], // NEW: match cut from the reel's pendant to the pendant in her hands
  post: [427, 489],
  result: [489, 576],
  end: [576, 600],
} as const;
export const DURATION = 600;

const S: React.FC<{name: string; t: readonly [number, number]; children: React.ReactNode}> = ({name, t, children}) => (
  <Sequence name={name} from={t[0]} durationInFrames={t[1] - t[0]}>
    {children}
  </Sequence>
);

export const Video: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <S name="1 Title" t={T.title}><Title /></S>
    <S name="2a Night" t={T.night}><Night /></S>
    <S name="2a' Eyes ECU" t={T.eyes}><Eyes /></S>
    <S name="2b Ask" t={T.ask}><Ask /></S>
    <S name="2c She leaves" t={T.leave}><Leave /></S>
    <S name="3 Research" t={T.research}><Research /></S>
    <S name="4 Plan + dive" t={T.plan}><Plan /></S>
    <S name="5 Create" t={T.create}><Create /></S>
    <S name="5b Her bench" t={T.bench}><Bench /></S>
    <S name="6 Post & reply" t={T.post}><Post /></S>
    <S name="7 Result" t={T.result}><Result /></S>
    <S name="8 End line" t={T.end}><End /></S>
  </AbsoluteFill>
);
