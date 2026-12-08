import {mkdir, readdir, copyFile} from "node:fs/promises";
import {join} from "node:path";
const src="node_modules/@mediapipe/hands",dest="public/sado/vendor/hands";
await mkdir(dest,{recursive:true});
const files=(await readdir(src,{withFileTypes:true})).filter(x=>x.isFile()&&(/\.(js|wasm|data|binarypb|tflite|json)$/.test(x.name)||/^LICENSE/.test(x.name)));
if(!files.some(x=>x.name==="hands.js")||!files.some(x=>x.name.endsWith(".wasm")))throw Error("MediaPipe assets missing");
for(const entry of files)await copyFile(join(src,entry.name),join(dest,entry.name));
console.log("Prepared "+files.length+" local vision assets");
