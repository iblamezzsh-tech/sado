import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const c=vm.createContext({console,Promise,navigator:{hardwareConcurrency:8},setTimeout,clearTimeout});
for(const name of ["tracking","camera","recognition-gate"])vm.runInContext(fs.readFileSync("public/sado/"+name+".js","utf8"),c);
const {HandTracker}=c.SadoTracking,{CameraEngine}=c.SadoCamera;
const tick=async()=>{for(let i=0;i<30;i++)await Promise.resolve();};
const hand=x=>Array.from({length:21},(_,i)=>({x:x+(i%4)*.008,y:.3+i*.012,z:0}));
const obs=(xs,labels)=>({multiHandLandmarks:xs.map(hand),multiHandedness:labels.map(label=>({label,score:.99}))});
test("hand identity survives detector reordering and crossing",()=>{
 const t=new HandTracker(),a=t.update(obs([.3,.7],["Left","Right"]),0);
 const b=t.update(obs([.56,.44],["Right","Left"]),80);
 const d=t.update(obs([.36,.64],["Right","Left"]),160);
 assert.deepEqual(Array.from(a.ids),[1,2]);assert.deepEqual(Array.from(b.ids),[1,2]);assert.deepEqual(Array.from(d.ids),[1,2]);assert.equal(d.changed,false);assert.ok(d.hands[0][0].x>d.hands[1][0].x);
});
test("tracker rejects invalid input, resets on hand loss, keeps fast movements responsive",()=>{
 const t=new HandTracker();t.update(obs([.2],["Left"]),0);
 const r=t.update(obs([.33],["Left"]),40);assert.ok(r.hands[0][0].x>.31);
 const bad=hand(.3);bad[3].x=NaN;
 assert.equal(t.update({multiHandLandmarks:[bad]},80).hands.length,0);
 assert.equal(t.update(obs([.3],["Left"]),120).changed,true);
});
function deferred(){let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return {promise,resolve,reject}}
function stream(facing="user"){
 const handlers=new Set();const track={stops:0,stop(){this.stops++},getSettings:()=>({facingMode:facing}),addEventListener(n,f){handlers.add(f)},removeEventListener(n,f){handlers.delete(f)},end(){for(const f of [...handlers])f()}};
 return {track,getTracks:()=>[track],getVideoTracks:()=>[track]};
}
function harness(media,makeModel){
 let now=0,seq=0;const frames=new Map(),timers=new Map(),states=[],tracking=[],received=[],metrics=[],videoStates=[];
 const clock={now:()=>now,setTimeout:(f,ms)=>{const id=++seq;timers.set(id,{f,at:now+ms});return id},clearTimeout:id=>timers.delete(id),raf:f=>{const id=++seq;frames.set(id,f);return id},caf:id=>frames.delete(id)};
 const video={srcObject:null,videoWidth:1280,videoHeight:720,currentTime:0,readyState:3,play:async()=>{},pause(){},requestVideoFrameCallback:f=>clock.raf(f),cancelVideoFrameCallback:id=>clock.caf(id)};
 const ctx={clearRect(){},beginPath(){},moveTo(){},arc(){},fill(){}};
 const canvas={width:640,height:480,getContext:()=>ctx};
 const stage={dataset:{},classList:{remove(){},toggle(){}}};
 const engine=new CameraEngine({video,canvas,stage,media,makeModel,clock,lowPower:false,onState:s=>states.push(s),onTracking:s=>tracking.push(s),onVideoState:s=>videoStates.push(s),onResults:(h,i)=>received.push({h,i}),onMetrics:m=>metrics.push(m)});
 function advance(ms,frame=true){now+=ms;for(const [id,t] of [...timers])if(t.at<=now){timers.delete(id);t.f()}if(frame){video.currentTime+=.1;const callbacks=[...frames.values()];frames.clear();for(const f of callbacks)f(now,{mediaTime:video.currentTime});}}
 return {engine,video,canvas,stage,frames,states,tracking,received,metrics,videoStates,advance};
}
test("pending permission is deduplicated and late streams are stopped",async()=>{
 const request=deferred(),cam=stream();let calls=0;const h=harness({getUserMedia:()=>{calls++;return request.promise}},async()=>{throw Error()});
 const a=h.engine.start(),b=h.engine.start();assert.equal(calls,1);h.engine.stop();request.resolve(cam);assert.equal(await a,false);assert.equal(await b,false);assert.equal(cam.track.stops,1);assert.equal(h.video.srcObject,null);assert.equal(h.frames.size,0);
});
test("native frame scheduler never overlaps detector sends; stale callbacks cannot cross camera switches",async()=>{
 const cameras=[stream(),stream("environment")],models=[];let active=0,max=0;
 const h=harness({getUserMedia:async()=>cameras.shift()},async()=>{const model={closeCount:0,onResults(f){this.cb=f},send(){active++;max=Math.max(active,max);const d=deferred();this.finish=()=>{active--;d.resolve()};return d.promise},close(){this.closeCount++}};models.push(model);return model});
 assert.equal(await h.engine.start(),true);await tick();assert.equal(h.canvas.width,960);assert.equal(h.canvas.height,540);assert.equal(h.stage.dataset.mirror,"true");
 h.advance(100);await tick();const old=models[0];h.advance(200);await tick();assert.equal(max,1);old.cb(obs([.3],["Left"]));assert.equal(h.received.length,1);
 const first=h.engine.stream;await h.engine.start("environment");await tick();assert.equal(first.track.stops,1);assert.equal(h.stage.dataset.mirror,"false");assert.equal(models.length,1);old.cb(obs([.4],["Left"]));assert.equal(h.received.length,1);old.finish();await tick();assert.equal(old.closeCount,1);assert.equal(models.length,2);
 h.advance(200);await tick();models[1].cb(obs([.4],["Right"]));assert.equal(h.received.length,2);models[1].finish();await tick();h.engine.stop();await tick();assert.equal(h.frames.size,0);assert.equal(models[1].closeCount,1);assert.equal(max,1);
});
test("hung detector degrades to native video and does not spawn unlimited models",async()=>{
 let count=0;const d=deferred(),cam=stream();const h=harness({getUserMedia:async()=>cam},async()=>{count++;return {onResults(){},send:()=>d.promise,close(){}}});
 await h.engine.start();await tick();h.advance(100);await tick();h.advance(21000);await tick();assert.equal(h.engine.tracking,"failed");assert.equal(h.engine.state,"active");assert.equal(cam.track.stops,0);h.engine.restartTracking();await tick();h.advance(6000);await tick();assert.equal(h.engine.tracking,"failed");assert.equal(count,1);h.engine.stop();d.resolve();await tick();
});
test("camera track ending releases the session and reports a blocked camera",async()=>{
 const cam=stream();const h=harness({getUserMedia:async()=>cam},async()=>({onResults(){},close(){}}));
 await h.engine.start();await tick();cam.track.end();assert.equal(h.engine.state,"blocked");assert.equal(h.video.srcObject,null);assert.equal(h.frames.size,0);
});

test("stalled frame delivery clears old overlays without forcing a camera restart",async()=>{
 const cam=stream();let calls=0;
 const h=harness({getUserMedia:async()=>{calls++;return cam}},async()=>({onResults(f){this.cb=f},async send(){this.cb(obs([.3],["Left"]))},close(){}}));
 await h.engine.start();await tick();h.advance(100);await tick();assert.equal(h.received.length,1);
 h.advance(2200,false);await tick();assert.equal(h.videoStates.at(-1),"stalled");assert.equal(h.engine.state,"active");
 h.advance(100);await tick();assert.equal(h.videoStates.at(-1),"flowing");assert.equal(calls,1);h.engine.stop();assert.equal(h.frames.size,0);
});

test("permission timeout never opens a second permission prompt; late tracks are released",async()=>{
 const d=deferred(),cam=stream();let calls=0;
 const h=harness({getUserMedia:()=>{calls++;return d.promise}},async()=>{throw Error()});
 const open=h.engine.start();h.advance(31000,false);await tick();assert.equal(await open,false);
 assert.equal(h.engine.state,"blocked");assert.equal(await h.engine.start(),false);assert.equal(calls,1);
 d.resolve(cam);await tick();assert.equal(cam.track.stops,1);assert.equal(h.video.srcObject,null);
});
test("raw recognition coordinates remain independent of smoothed display coordinates",()=>{
 const t=new HandTracker();t.update(obs([.2],["Left"]),0);
 const r=t.update(obs([.24],["Left"]),40);
 assert.equal(r.rawHands[0][0].x,.24);assert.ok(r.hands[0][0].x<.24);assert.ok(r.hands[0][0].x>.2);
});
test("stable evidence uses elapsed time, rejects unknown gestures, duplicates and gaps",()=>{
 const g=new c.SadoRecognitionGate.RecognitionGate();
 for(const at of [0,100,200,300,400,500,600,700,800])assert.equal(g.update("Salom",at).ready,false);
 assert.equal(g.update("Salom",900).ready,true);
 assert.equal(g.update("Salom",900).duplicate,true);assert.equal(g.update("Salom",1000).ready,false);
 assert.equal(g.update("Salom",1500).stable,false);
 assert.equal(g.update("Erkin qo'l ishorasi",1600).label,"");
 for(const at of [1700,2000,2300])assert.equal(g.update("Salom",at).ready,false);
 assert.equal(g.update("Salom",2600).ready,true);
});
test("stale results are discarded rather than shown as fresh evidence",async()=>{
 const cam=stream(),h=harness({getUserMedia:async()=>cam},async()=>({onResults(f){this.cb=f},send(){const d=deferred();this.finish=()=>{this.cb(obs([.3],["Left"]));d.resolve()};return d.promise},close(){}}));
 await h.engine.start();await tick();h.advance(100);await tick();
 const model=h.engine.session.model;model.finish();await tick();assert.equal(h.received.length,1);
 h.advance(200);await tick();h.advance(1000);model.finish();await tick();assert.equal(h.received.filter(r=>r.h.length>0).length,1);assert.equal(h.received.at(-1).h.length,0);assert.equal(h.engine.session.hands.length,0);h.engine.stop();
});
test("camera overlay is not redrawn for identical presentation frames",async()=>{
 const cam=stream(),h=harness({getUserMedia:async()=>cam},async()=>({onResults(f){this.cb=f},async send(){this.cb(obs([.3],["Left"]))},close(){}}));
 await h.engine.start();await tick();
 let paints=0;h.engine.ctx.clearRect=()=>{paints++};
 h.advance(100);await tick();assert.equal(paints,1);
 h.advance(10);await tick();h.advance(10);await tick();assert.equal(paints,1);h.engine.stop();
});

test("slow warm-up frames never appear as live gesture evidence",async()=>{
 const cam=stream(),h=harness({getUserMedia:async()=>cam},async()=>({onResults(f){this.cb=f},send(){const d=deferred();this.finish=()=>{this.cb(obs([.3],["Left"]));d.resolve()};return d.promise},close(){}}));
 await h.engine.start();await tick();h.advance(100);await tick();
 const model=h.engine.session.model;h.advance(600);model.finish();await tick();
 assert.equal(h.received.filter(r=>r.h.length>0).length,0);assert.equal(h.engine.session.stale,1);
 h.advance(400);await tick();model.finish();await tick();assert.equal(h.received.filter(r=>r.h.length>0).length,1);h.engine.stop();
});
