import {createHash} from "node:crypto";
import {readFile,readdir,writeFile} from "node:fs/promises";
import {join} from "node:path";
const hash=createHash("sha256");
async function scan(dir){for(const x of (await readdir(dir,{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))){if(x.name==="vendor")continue;const p=join(dir,x.name);if(x.isDirectory())await scan(p);else hash.update(p).update(await readFile(p));}}
for(const dir of ["app","components","features","public/sado","lib"])await scan(dir);
for(const path of ["package.json","next.config.ts","scripts/sw-template.js"])hash.update(await readFile(path));
const version=process.env.VERCEL_GIT_COMMIT_SHA?.match(/^[a-f0-9]{40}$/)?.[0]||hash.digest("hex").slice(0,24);
const template=await readFile("scripts/sw-template.js","utf8");
await writeFile("public/sw.js",template.replace("__SADO_BUILD__",version));
