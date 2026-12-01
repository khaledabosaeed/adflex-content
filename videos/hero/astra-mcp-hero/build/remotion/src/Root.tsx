import {Composition} from 'remotion';
import {Astra, ASTRA_S} from './Astra';

// astra-mcp-hero animatic (script v4): 16:9 hero, 24 fps like the Higgsfield reference.
export const RemotionRoot: React.FC = () => (
  <Composition id="AstraHero" component={Astra} durationInFrames={Math.round(ASTRA_S * 24)} fps={24} width={1920} height={1080} />
);
