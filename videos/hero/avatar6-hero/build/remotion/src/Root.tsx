import {Composition} from 'remotion';
import {Video, FPS, TOTAL_S} from './Video';

// avatar6-hero: 16:9 site hero, silent loop. render.sh renders the "Video" composition.
export const RemotionRoot: React.FC = () => (
  <Composition id="Video" component={Video} durationInFrames={Math.round(TOTAL_S * FPS)} fps={FPS} width={1920} height={1080} />
);
