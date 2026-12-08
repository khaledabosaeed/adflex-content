import {Composition, Still} from 'remotion';
import {Cover, CoverReel} from './Cover';
import {Video, FPS, TOTAL_S} from './Video';
import {HookPreview, HOOK_S} from './Hook';
import {Cut, CUT_TOTAL_S} from './Cut';
import {CutV24, V24_TOTAL_S} from './CutV24';

// avatar6-hero: 16:9 site hero. render.sh renders "Video": since v24 that's CutV24.tsx (v22 opening → the four talking
// shots → v22 ending). "CutV23" is the hook + body cut; "Body" is the v22 cut on its own; "HookPreview" is the v23 hook.
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Video" component={CutV24} defaultProps={{sfx: "dive" as const, join: "mix" as const, opener: "stamp" as const, music: "clean" as const}} durationInFrames={Math.round(V24_TOTAL_S * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="Cover" component={Cover} defaultProps={{look: "night" as const}} width={1920} height={1080} />
    <Still id="CoverReel" component={CoverReel} defaultProps={{guides: false}} width={1080} height={1920} />
    <Composition id="CutV23" component={Cut} durationInFrames={Math.round(CUT_TOTAL_S * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Body" component={Video} durationInFrames={Math.round(TOTAL_S * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="HookPreview" component={HookPreview} durationInFrames={Math.round((HOOK_S + 2.6) * FPS)} fps={FPS} width={1920} height={1080} />
  </>
);
