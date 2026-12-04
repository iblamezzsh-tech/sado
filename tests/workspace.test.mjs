import test from "node:test";import assert from "node:assert/strict";import fs from "node:fs";import vm from "node:vm";
const js=fs.readFileSync("public/sado/workspace.js","utf8");const markup=fs.readFileSync("features/legacy/markup.ts","utf8");
test("legacy scripts parse",()=>{new vm.Script(js);new vm.Script(fs.readFileSync("public/sado/motion.js","utf8"));});
test("draft is not auto-spoken",()=>{const b=js.slice(js.indexOf("async function buildAndExplainSentence"),js.indexOf("function buildContextPhrases"));assert.match(b,/showDraft/);assert.doesNotMatch(b,/speakText\(/);});
test("camera candidate requires confirmation",()=>{assert.match(js,/setCandidate\(detected\)/);assert.doesNotMatch(js,/addWordFromCamera\(detected\)/);assert.match(markup,/acceptGesture/);});
test("provider keys not in browser",()=>{assert.doesNotMatch(js,/generativelanguage\.googleapis\.com|service\.muxlisa\.uz/);assert.match(js,/DEFAULT_GEM_KEY = ""/);});
test("private history opt-in and cleanup",()=>{assert.match(js,/if\(!byId\("historyConsent"\)\.checked\)return/);assert.match(js,/pagehide/);});
