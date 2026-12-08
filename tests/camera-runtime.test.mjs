import test from "node:test";import assert from "node:assert/strict";import fs from "node:fs";import vm from "node:vm";
const source=p=>fs.readFileSync("public/sado/"+p,"utf8");
function runtime(){const self={};vm.runInNewContext(source("camera-runtime.js"),{self,performance,Promise,setTimeout,clearTimeout});return self.SadoCameraRuntime;}
test("camera acquisition aborts promptly and disposes late tracks",async()=>{
 const R=runtime();let resolve,stopped=0;const c=new AbortController();
 const opening=R.acquire({devices:{getUserMedia:()=>new Promise(r=>resolve=r)},signal:c.signal,timeout:1000});
 await new Promise(r=>setImmediate(r));c.abort();await assert.rejects(opening,{name:"AbortError"});
 resolve({getTracks:()=>[{stop(){stopped++}}]});await new Promise(r=>setImmediate(r));assert.equal(stopped,1);
});
test("camera acquisition retries constraints but never retries permission denial",async()=>{
 const R=runtime();let calls=0;const stream={getTracks:()=>[]};
 assert.equal(await R.acquire({devices:{getUserMedia:async()=>{if(++calls===1)throw Object.assign(Error(),{name:"OverconstrainedError"});return stream}},timeout:1000}),stream);
 assert.equal(calls,2);calls=0;await assert.rejects(R.acquire({devices:{getUserMedia:async()=>{calls++;throw Object.assign(Error(),{name:"NotAllowedError"})}},timeout:1000}),{name:"NotAllowedError"});assert.equal(calls,1);
});
test("camera deadline and video playback timeout are bounded",async()=>{
 const R=runtime();await assert.rejects(R.acquire({devices:{getUserMedia:()=>new Promise(()=>{})},timeout:10}),{name:"TimeoutError"});
 await assert.rejects(R.play({play:()=>new Promise(()=>{})},undefined,10),{name:"TimeoutError"});
});
test("frame statistics separate presented frames, intentional skips, stale results and errors",()=>{
 const s=runtime().createFrameStats(3);s.present({presentedFrames:2});s.present({presentedFrames:5});s.skip();s.stale();s.fail();[2,4,6,9].forEach(x=>s.complete(x));
 const v=s.snapshot();assert.equal(v.received,4);assert.equal(v.skipped,1);assert.equal(v.stale,1);assert.equal(v.failed,1);assert.equal(v.processed,4);assert.equal(v.p95,9);s.reset();assert.equal(s.snapshot().processed,0);
});
test("gesture arbiter keeps local ownership through neutral clip completion, then switches to cloud",()=>{
 const window={};vm.runInNewContext(source("vision.js"),{window});const a=window.SadoVision.createRecognitionArbiter();
 const config={cloud:true,cloudReady:true,local:true};
 assert.equal(a.select({...config,hands:1,now:0}),"local");
 assert.equal(a.select({...config,hands:0,now:100}),"local");
 assert.equal(a.select({...config,hands:0,now:550}),"local");
 assert.equal(a.select({...config,hands:2,now:560}),"cloud");
 assert.equal(a.select({...config,hands:1,now:600}),"cloud");
 assert.equal(a.select({...config,hands:1,now:860}),"local");
 assert.equal(a.select({...config,hands:2,now:900,mode:"cloud"}),"cloud");
 assert.equal(a.select({...config,hands:2,now:950,mode:"local"}),"local");
});
test("parallel CPU sessions use one capture timestamp, merge model groups and release every worker",async()=>{
 let workers=[],closed=0;
 class WorkerMock{
  constructor(){workers.push(this)}
  postMessage(m){if(m.type==="init"){this.kind=m.kind;queueMicrotask(()=>this.onmessage({data:{type:"ready",name:this.kind,models:[this.kind]}}));return}
   const kind=this.kind, result={captureTime:m.time,updated:"hands",multiHandLandmarks:kind==="hands"?[[{x:1}]]:[],faceLandmarks:kind==="face"?[{x:2}]:[],poseLandmarks:kind==="pose"?[{x:3}]:[],modelMs:{[kind]:2}};
   queueMicrotask(()=>this.onmessage({data:{type:"result",id:m.id,result,elapsed:2}}));
  }
  terminate(){closed++}
 }
 const bitmap=()=>({width:480,height:360,close(){}});
 const window={Worker:WorkerMock,OffscreenCanvas:class{},createImageBitmap:async()=>bitmap(),navigator:{hardwareConcurrency:8,deviceMemory:8}};
 vm.runInNewContext(source("vision.js"),{window,Worker:WorkerMock,performance,setTimeout,clearTimeout,AbortController});
 const m=await window.SadoVision.create({prefer:"CPU"});assert.equal(m.parallel,true);
 let result;m.onResults(r=>result=r);await m.send({image:{width:640,height:480}});
 assert.equal(result.multiHandLandmarks[0][0].x,1);assert.equal(result.faceLandmarks[0].x,2);assert.equal(result.poseLandmarks[0].x,3);assert.equal(result.synchronized,true);
 m.close();assert.equal(workers.length,3);assert.equal(closed,3);
});
test("experimental motion segmentation emits once at a pause and does not repeat a held pose",()=>{
 const self={};vm.runInNewContext(source("sequence.js"),{self});const stream=self.SadoSequence.createMotionStream();
 const f=(t,on=true,x=0)=>{const a=Array(156).fill(0);if(on){a[0]=1;for(let i=1;i<66;i++)a[i]=x;}return {t,x:a}};
 stream.push(f(0,false));stream.push(f(450,false));
 for(let i=0;i<10;i++)assert.equal(stream.push(f(500+i*100,true,i*.06)),null);
 let found=0;for(let i=0;i<10;i++)if(stream.push(f(1500+i*100,true,.54)))found++;
 assert.equal(found,1);
});

test("identity tracker survives short occlusion and order reversal without inventing hidden hands",()=>{
 const t=runtime().createIdentityTracker();const hand=x=>Array.from({length:21},(_,i)=>({x:x+i*.001,y:.4+i*.002,z:0}));
 const first=t.update({multiHandLandmarks:[hand(.2),hand(.8)],handedness:["Left","Right"]},100);
 const next=t.update({multiHandLandmarks:[hand(.79)],handedness:["Right"]},160);
 assert.equal(next.handTrackIds[0],first.handTrackIds[1]);assert.equal(next.multiHandLandmarks.length,1);
 const back=t.update({multiHandLandmarks:[hand(.78),hand(.21)],handedness:["Right",""]},230);
 assert.equal(back.handTrackIds[0],first.handTrackIds[1]);assert.equal(back.handTrackIds[1],first.handTrackIds[0]);assert.equal(back.handedness[1],"Left");assert.equal(back.identityAmbiguous,false);
 t.update({multiHandLandmarks:[],handedness:[]},600);
 const unknown=t.update({multiHandLandmarks:[hand(.21)],handedness:[""]},650);assert.equal(unknown.identityAmbiguous,true);
});
test("identity tracker rejects duplicate handedness rather than making up a second label",()=>{
 const t=runtime().createIdentityTracker();const hand=x=>Array.from({length:21},()=>({x,y:.4,z:0}));
 assert.equal(t.update({multiHandLandmarks:[hand(.2),hand(.8)],handedness:["Left","Left"]},100).identityAmbiguous,true);
});
