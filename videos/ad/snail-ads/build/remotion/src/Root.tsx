import {Composition} from 'remotion';
import {AdVideo} from './Ad';
import {ADS} from './data';

// One composition per ad and format: <id>-9x16 (reels, the main cut) and <id>-16x9.
export const RemotionRoot: React.FC = () => (
  <>
    {ADS.flatMap((ad) =>
      [true, false].map((vertical) => (
        <Composition
          key={`${ad.id}-${vertical}`}
          id={`${ad.id}-${vertical ? '9x16' : '16x9'}`}
          component={AdVideo}
          durationInFrames={Math.round(ad.dur * 30)}
          fps={30}
          width={vertical ? 1080 : 1920}
          height={vertical ? 1920 : 1080}
          defaultProps={{ad, vertical}}
        />
      )),
    )}
  </>
);
