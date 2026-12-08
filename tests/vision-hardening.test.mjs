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
