import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const source=path=>fs.readFileSync("public/sado/"+path,"utf8");
const hand=x=>Array.from({length:21},(_,i)=>({x:x+i*.001,y:.4+i*.002,z:0}));
test("camera scripts parse",()=>{for(const path of ["vision.js","vision-worker.js","workspace.js","uzslr-bridge.js"])new vm.Script(source(path));});
test("hand smoothing tracks reordered hands, resets on disappearance and long gaps",()=>{
 const window={};vm.runInNewContext(source("vision.js"),{window});
 const smoother=window.SadoVision.createHandSmoother();
 smoother.push([hand(.2),hand(.8)],100);
 const reordered=smoother.push([hand(.79),hand(.21)],150);
 assert.ok(reordered[0][0].x>.7);assert.ok(reordered[1][0].x<.3);
 assert.equal(smoother.push([],170).length,0);
 assert.equal(smoother.push([hand(.5)],180)[0][0].x,.5);
 assert.equal(smoother.push([hand(.55)],1000)[0][0].x,.55);
});
test("frame capture locks before async bitmap creation and rejects concurrent sends",async()=>{
 let worker,finishCapture,closed=0;
 class WorkerMock {
  constructor(){worker=this}
  postMessage(m){if(m.type==="init")queueMicrotask(()=>this.onmessage({data:{type:"ready",name:"mock",models:["hands"]}}));else queueMicrotask(()=>this.onmessage({data:{type:"result",id:m.id,result:{updated:"hands"},elapsed:3}}))}
  terminate(){}
 }
 const window={Worker:WorkerMock,OffscreenCanvas:class{},createImageBitmap:()=>new Promise(resolve=>{finishCapture=()=>resolve({close(){closed++}})})};
 vm.runInNewContext(source("vision.js"),{window,Worker:WorkerMock,performance,setTimeout,clearTimeout,AbortController});
 const model=await window.SadoVision.create({lite:true});
 const first=model.send({image:{width:640,height:480}});
 await assert.rejects(model.send({image:{width:640,height:480}}),/busy/);
 finishCapture();assert.equal(await first,3);
 const second=model.send({image:{width:640,height:480}});
 model.close();finishCapture();await assert.rejects(second,/Cancelled/);assert.equal(closed,1);
 assert.ok(worker);
});
test("UzSLR rejects duplicate, missing and stale hand identities",()=>{
 const self={};vm.runInNewContext(source("uzslr-bridge.js"),{self,URL,Float32Array});
 const {pack}=self.SadoUzSLRProtocol;const multiHandLandmarks=[hand(.2),hand(.8)];
 assert.equal(pack({multiHandLandmarks,handedness:["Left","Right"],handAge:50}).usable,true);
 for(const handedness of [[],["Left","Left"],["","Right"]])assert.equal(pack({multiHandLandmarks,handedness}).usable,false);
 assert.equal(pack({multiHandLandmarks,handedness:["Left","Right"],handAge:551}).usable,false);
});
test("camera lifecycle includes bounded recovery and capture-age filtering",()=>{
 const w=source("workspace.js");assert.match(w,/visionRecoveryCount<1/);assert.match(w,/arrived-results\.captureTime>1500/);assert.match(w,/track\.addEventListener\("ended"/);assert.match(w,/document\.hidden/);
});

test("scheduler skips duplicate frames, respects backpressure and cancels callbacks",async()=>{
 const window={};vm.runInNewContext(source("vision.js"),{window});
 let pending,handle=0,cancelled=0,release,count=0;
 const video={readyState:2,currentTime:0,requestVideoFrameCallback(fn){pending=fn;return ++handle},cancelVideoFrameCallback(){cancelled++;pending=null}};
 const scheduler=window.SadoVision.createFrameScheduler(video,()=>{count++;return new Promise(r=>release=r)});
 const flush=()=>new Promise(r=>setImmediate(r));
 const fire=t=>pending(t,{mediaTime:t});
 scheduler.start();fire(1);await flush();assert.equal(count,1);fire(2);await flush();assert.equal(count,1);
 release();await flush();fire(3);await flush();assert.equal(count,2);release();await flush();fire(3);await flush();assert.equal(count,2);scheduler.stop();assert.equal(cancelled,1);
});
test("metrics window is bounded and P95 uses nearest rank",()=>{const window={};vm.runInNewContext(source("vision.js"),{window});const m=window.SadoVision.createMetrics(4);for(const n of [1,2,3,4,100])m.push(n);assert.equal(m.summary().count,4);assert.equal(m.summary().p95,100);assert.equal(m.summary().p50,3);m.reset();assert.equal(m.summary().count,0)});
test("point smoothing resets immediately on missing or stale detections",()=>{const window={};vm.runInNewContext(source("vision.js"),{window});const m=window.SadoVision.createPointSmoother();m.push(hand(.2),100);const p=m.push(hand(.21),140);assert.ok(p[0].x>.2&&p[0].x<.21);assert.equal(m.push([],150).length,0);assert.equal(m.push(hand(.7),160)[0].x,.7);assert.equal(m.push(hand(.1),1000)[0].x,.1)});

test("recognition source is deterministic; manual capture overrides cloud and auto falls back locally",()=>{
 const window={};vm.runInNewContext(source("vision.js"),{window});const route=window.SadoVision.recognitionRoute;
 assert.equal(route({cloud:true,cloudReady:true,local:true}),"cloud");
 assert.equal(route({cloud:true,cloudReady:false,local:true}),"local");
 assert.equal(route({cloud:true,cloudReady:true,manual:true}),"local");
 assert.equal(route({mode:"local",cloud:true,cloudReady:true}),"local");
 assert.equal(route({mode:"cloud",cloud:false,cloudReady:true}),"waiting");
 assert.equal(route({mode:"cloud",cloud:true,cloudReady:false}),"waiting");
 assert.equal(route({guided:true,cloud:true,cloudReady:true}),"guided");
 assert.equal(route({busy:true,manual:true}),"none");
 assert.equal(route({}),"static");
});
test("quality control has hysteresis and never reduces full frame below 384 pixels",()=>{
 const window={};vm.runInNewContext(source("vision.js"),{window});const q=window.SadoVision.createQualityController();
 for(let i=0;i<5;i++)assert.equal(q.push(200),480);assert.equal(q.push(200),432);
 for(let i=0;i<100;i++)q.push(200);assert.equal(q.edge,384);
 for(let i=0;i<29;i++)q.push(40);assert.equal(q.edge,384);assert.equal(q.push(40),432);
 for(let i=0;i<300;i++)q.push(40);assert.equal(q.edge,640);q.reset();assert.equal(q.edge,480);
});
test("hand association honors handedness during order reversal and preserves raw detections",()=>{
 const window={};vm.runInNewContext(source("vision.js"),{window});const m=window.SadoVision.createHandSmoother();
 const a=hand(.25),b=hand(.75);m.push([a,b],100,["Left","Right"]);
 const next=[hand(.73),hand(.27)],before=JSON.stringify(next);
 const points=m.push(next,145,["Right","Left"]);assert.ok(points[0][0].x>.7);assert.ok(points[1][0].x<.3);assert.equal(JSON.stringify(next),before);
});
test("scheduler reports inference exceptions instead of silently discarding them",async()=>{
 const window={};vm.runInNewContext(source("vision.js"),{window});let cb,err;
 const video={readyState:2,currentTime:1,requestVideoFrameCallback(fn){cb=fn;return 1},cancelVideoFrameCallback(){}};
 const scheduler=window.SadoVision.createFrameScheduler(video,()=>{throw Error("fixture")},()=>true,e=>err=e);
 scheduler.start();cb(100,{mediaTime:1});await new Promise(r=>setImmediate(r));assert.equal(err.message,"fixture");scheduler.stop();
});
