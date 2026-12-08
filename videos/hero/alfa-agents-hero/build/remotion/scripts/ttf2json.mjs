// One-time: convert a TTF into three.js typeface JSON (for 3D text). Usage: node scripts/ttf2json.mjs in.ttf out.json
import {readFile, writeFile} from 'node:fs/promises';
import {TTFLoader} from './TTFLoaderNode.mjs';
const [i, o] = process.argv.slice(2);
const b = await readFile(i);
const json = new TTFLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
delete json.original_font_information;
await writeFile(o, JSON.stringify(json));
console.log('glyphs', Object.keys(json.glyphs).length);
