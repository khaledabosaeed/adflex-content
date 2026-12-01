/*
 * The landing "What will you create today?" strip card (2026-11-25, «اعمل نسخة للي هان ومن غير هوامش بيضا»).
 * The strip shows ~0.92:1 cards (480×520 files, object-cover). The other cards letterbox a 16:9 film with blurred bands;
 * this one fills the card: v27 (AlfaHeroHook) seen through a 998×1080 window that follows the action, moving smoothly
 * inside a shot and jumping only on cuts. The title and end card are laid out for 1920 wide, so in card mode (CardCtx)
 * they shrink to fit the window. Render: COMP=AlfaHeroCard bash render.sh card-v1, then build/web_card.sh for the webm.
 */
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig} from 'remotion';
import {AlfaHeroHook} from './HeroHook';

export const CARD_W = 998, CARD_H = 1080;
type Card = {titleScale: number; titleCx: number; endScale: number};
export const CardCtx = createContext<Card | null>(null);
export const useCard = () => useContext(CardCtx);

// [comp s (v27), window centre x in the 1920 frame]. Two keys a frame apart = a jump on a cut.
const K: [number, number][] = [
  [0, 1300], [1.15, 1300], [1.5, 1140], // the hook: the wide ring on her, then the close-up with «Not a fight!»
  [3.5, 1140], [4.06, 960], // the rewind
  [4.1, 1000], [6.8, 1000], // her desk under the ALFA title
  [6.84, 960], [7.2, 700], [7.4, 550], [8.0, 550], [8.25, 960], [8.45, 960], // the macro on ALFA's input: follow the typing, then Send
  [8.5, 650], [9.2, 650], // her screen pulls her in (the laptop is on the left)
  [9.5, 700], [10.5, 900], [11.5, 1100], [12.0, 1330], [13.25, 1330], // the rooftop run, «Get me out of here!»
  [14.0, 1000], [14.5, 920], [15.0, 1050], [15.6, 1300], // the fall onto the ropes
  [17.6, 1300], [18.1, 1140], [19.5, 1140], [20.0, 1150], [21.0, 1100], // the ring, «Not a fight!», the duck into sand
  [21.45, 800], [21.5, 820], [22.0, 1050], [22.6, 1150], [23.2, 1050], [23.5, 750], [24.3, 750], // the dunes, «Take me home!»
  [24.7, 1100], [25.2, 1100], [25.6, 950], [26.2, 950], [26.6, 1100], [27.0, 1150], // thrown off the bike, into her chair
  [28.1, 1150], [28.5, 960], // the end card
];

const Window: React.FC<{children: React.ReactNode}> = ({children}) => {
  const {fps} = useVideoConfig();
  const s = useCurrentFrame() / fps;
  const cx = interpolate(s, K.map((k) => k[0]), K.map((k) => k[1]), {easing: Easing.inOut(Easing.quad), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const x0 = Math.max(0, Math.min(1920 - CARD_W, cx - CARD_W / 2));
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <div style={{position: 'absolute', left: -x0, top: 0, width: 1920, height: 1080}}>{children}</div>
    </AbsoluteFill>
  );
};

export const AlfaHeroCard: React.FC = () => (
  <CardCtx.Provider value={{titleScale: 0.62, titleCx: 960, endScale: 0.8}}>
    <Window>
      <AlfaHeroHook />
    </Window>
  </CardCtx.Provider>
);
