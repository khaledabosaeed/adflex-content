// Separate a clip into base + transparent foreground (MODNet, local GPU, 0 credits).
// Usage: node scripts/matte.mjs public/bench-clip.mp4 public/bench-fg.webm
import {writeFile} from 'node:fs/promises';
import {registerMediabunnyServer} from '@mediabunny/server';
import {canUseVideoMatting, downloadVideoMattingModel, separateVideoLayers, disposeVideoMattingModel} from '@remotion/video-matting';

const [src, out] = process.argv.slice(2);
registerMediabunnyServer();
const model = 'modnet';
const ok = await canUseVideoMatting({model});
console.log('canUse', JSON.stringify(ok));
if (ok && ok.supported === false) process.exit(2);
await downloadVideoMattingModel({model});
const res = await separateVideoLayers({src, model, audio: 'base', onProgress: (p) => process.stdout.write(`\r${JSON.stringify(p).slice(0, 120)}   `)});
console.log('\nkeys', Object.keys(res));
const fg = res.foreground ?? res.layers?.foreground;
await writeFile(out, Buffer.from(await (await fg.getBlob()).arrayBuffer()));
await res.dispose?.();
await disposeVideoMattingModel({model});
console.log('wrote', out);
