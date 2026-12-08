import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
import vm from "node:vm";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
function load(path){const exports={};const src=ts.transpileModule(fs.readFileSync(path,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;vm.runInNewContext(src,{exports,require,process,Date,Request,Response,Buffer,TextDecoder,AbortSignal,Uint8Array,URL,fetch});return exports;}
const quota=load("lib/cloud-quota.ts"),policy=load("lib/cloud-policy.ts");
test("denied traffic cannot exhaust global quota",()=>{for(let i=0;i<12;i++)assert.equal(quota.reserveLocal("ip-a","day-a",13),true);for(let i=0;i<50;i++)assert.equal(quota.reserveLocal("ip-a","day-a",13),false);assert.equal(quota.reserveLocal("ip-b","day-a",13),true);assert.equal(quota.reserveLocal("ip-c","day-a",13),false);});
test("bounded stream refuses excessive response and honors abort",async()=>{assert.equal((await policy.boundedStream(new Response("123").body,3)).length,3);await assert.rejects(policy.boundedStream(new Response("1234").body,3),/size/);await assert.rejects(policy.boundedStream(new Response("x").body,3,AbortSignal.abort()),/aborted/);});
