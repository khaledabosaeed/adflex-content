import {Composition} from 'remotion';
import {DURATION, Video} from './Video';
import {AlfaTypeDemo, DEMO_S} from './AlfaTypeDemo';
import {Preview3D, T3D_LEN} from './Text3D';
import {Preview5a, Preview5b, STACK_LEN} from './StackType';
import {DIVE_LEN, PreviewDive} from './ScreenDive';
import {DURATION6, Video6} from './v6';
import {DURATION7, DURATION8, DURATION9, Video7, Video8, Video9} from './v7';
import {DURATION10, Video10} from './v10';
import {DURATION11, Video11} from './v11';
import {DURATION12, Video12} from './v12';
import {DURATION13, Video13} from './v13';
import {DURATION14, Video14} from './v14';
import {DURATION15, Video15} from './v15';
import {DURATION16, Video16} from './v16';
import {DURATION17, Video17} from './v17';
import {DURATION18, Video18} from './v18';
import {DURATION19, Video19} from './v19';
import {DURATION20, Video20} from './v20';
import {DURATION21, Video21} from './v21';
import {DURATION22, Video22} from './v22';
import {INTROS_LEN, IntroOptions} from './IntroPreviews';
import {IntroLightOptions, LIGHT_LEN} from './IntroLight';
import {MATCH_LEN, PreviewMatch} from './MatchPreview';
import {PREVIEW_LEN, PreviewA, PreviewB, PreviewC, PreviewWrap, WRAP_LEN} from './StylePreview';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Video" component={Video} durationInFrames={DURATION} fps={30} width={1920} height={1080} />
    <Composition id="AlfaTypeDemo" component={AlfaTypeDemo} durationInFrames={Math.round(DEMO_S * 30)} fps={30} width={1920} height={1080} />
    <Composition id="PreviewA" component={PreviewA} durationInFrames={PREVIEW_LEN} fps={30} width={1920} height={1080} />
    <Composition id="PreviewB" component={PreviewB} durationInFrames={PREVIEW_LEN} fps={30} width={1920} height={1080} />
    <Composition id="PreviewC" component={PreviewC} durationInFrames={PREVIEW_LEN} fps={30} width={1920} height={1080} />
    <Composition id="PreviewWrap" component={PreviewWrap} durationInFrames={WRAP_LEN} fps={30} width={1920} height={1080} />
    <Composition id="Preview3D" component={Preview3D} durationInFrames={T3D_LEN} fps={30} width={1920} height={1080} />
    <Composition id="Preview5a" component={Preview5a} durationInFrames={STACK_LEN} fps={30} width={1920} height={1080} />
    <Composition id="Preview5b" component={Preview5b} durationInFrames={STACK_LEN} fps={30} width={1920} height={1080} />
    <Composition id="PreviewDive" component={PreviewDive} durationInFrames={DIVE_LEN} fps={30} width={1920} height={1080} />
    <Composition id="Video6" component={Video6} durationInFrames={DURATION6} fps={30} width={1920} height={1080} />
    <Composition id="Video7" component={Video7} durationInFrames={DURATION7} fps={30} width={1920} height={1080} />
    <Composition id="Video8" component={Video8} durationInFrames={DURATION8} fps={30} width={1920} height={1080} />
    <Composition id="Video9" component={Video9} durationInFrames={DURATION9} fps={30} width={1920} height={1080} />
    <Composition id="Video10" component={Video10} durationInFrames={DURATION10} fps={30} width={1920} height={1080} />
    <Composition id="Video11" component={Video11} durationInFrames={DURATION11} fps={30} width={1920} height={1080} />
    <Composition id="Video12" component={Video12} durationInFrames={DURATION12} fps={30} width={1920} height={1080} />
    <Composition id="Video13" component={Video13} durationInFrames={DURATION13} fps={30} width={1920} height={1080} />
    <Composition id="Video14" component={Video14} durationInFrames={DURATION14} fps={30} width={1920} height={1080} />
    <Composition id="Video15" component={Video15} durationInFrames={DURATION15} fps={30} width={1920} height={1080} />
    <Composition id="Video16" component={Video16} durationInFrames={DURATION16} fps={30} width={1920} height={1080} />
    <Composition id="Video17" component={Video17} durationInFrames={DURATION17} fps={30} width={1920} height={1080} />
    <Composition id="Video18" component={Video18} durationInFrames={DURATION18} fps={30} width={1920} height={1080} />
    <Composition id="Video19" component={Video19} durationInFrames={DURATION19} fps={30} width={1920} height={1080} />
    <Composition id="Video20" component={Video20} durationInFrames={DURATION20} fps={30} width={1920} height={1080} />
    <Composition id="Video21" component={Video21} durationInFrames={DURATION21} fps={30} width={1920} height={1080} />
    <Composition id="Video22" component={Video22} durationInFrames={DURATION22} fps={30} width={1920} height={1080} />
    <Composition id="Open17" component={Video17} durationInFrames={120} fps={30} width={1920} height={1080} />
    <Composition id="IntroOptions" component={IntroOptions} durationInFrames={INTROS_LEN} fps={30} width={1920} height={1080} />
    <Composition id="IntroLightOptions" component={IntroLightOptions} durationInFrames={LIGHT_LEN} fps={30} width={1920} height={1080} />
    <Composition id="PreviewMatch" component={PreviewMatch} durationInFrames={MATCH_LEN} fps={30} width={1920} height={1080} />
  </>
);
