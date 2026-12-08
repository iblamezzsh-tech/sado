/* Camera session, frame scheduler and detector lifecycle. No gesture semantics. */
(()=>{
"use strict";
const stoppedTracks=new WeakSet();
const stopTracks=s=>{for(const t of s?.getTracks?.()||[]){if(stoppedTracks.has(t))continue;stoppedTracks.add(t);try{t.stop()}catch{}}};
const wait=(promise,ms,clock)=>new Promise((resolve,reject)=>{
 const timer=clock.setTimeout(()=>reject(Error("TIMEOUT")),ms);
 Promise.resolve(promise).then(v=>{clock.clearTimeout(timer);resolve(v)},e=>{clock.clearTimeout(timer);reject(e)});
});
let loading;
function loadHands(){
 if(typeof globalThis.Hands==="function")return Promise.resolve(globalThis.Hands);
 if(loading)return loading;
 loading=new Promise((resolve,reject)=>{
  const tag=document.createElement("script");tag.src="/sado/vendor/hands/hands.js";tag.async=true;
  const finish=(ok)=>{clearTimeout(timer);tag.onload=tag.onerror=null;if(ok&&typeof globalThis.Hands==="function")resolve(globalThis.Hands);else{tag.remove();reject(Error("MODEL_LOAD"))}};
  const timer=setTimeout(()=>finish(false),20000);tag.onload=()=>finish(true);tag.onerror=()=>finish(false);document.head.appendChild(tag);
 }).catch(e=>{loading=null;throw e});
 return loading;
}
async function makeHands(lowPower){
 const Hands=await loadHands();
 const model=new Hands({locateFile:file=>"/sado/vendor/hands/"+file});
 try{model.setOptions({maxNumHands:2,modelComplexity:lowPower?0:1,minDetectionConfidence:.7,minTrackingConfidence:.6});return model}
 catch(e){try{await model.close?.()}catch{}throw e}
}
class CameraEngine{
 constructor(o){
  this.video=o.video;this.canvas=o.canvas;this.ctx=o.canvas.getContext("2d");this.stage=o.stage;
  this.onState=o.onState||(()=>{});this.onTracking=o.onTracking||(()=>{});this.onVideoState=o.onVideoState||(()=>{});this.onResults=o.onResults||(()=>{});this.onReset=o.onReset||(()=>{});this.onMetrics=o.onMetrics||(()=>{});
  this.canInfer=o.canInfer||(()=>true);this.media=o.media||navigator.mediaDevices;
  this.clock=o.clock||{now:()=>performance.now(),setTimeout:(f,n)=>setTimeout(f,n),clearTimeout:id=>clearTimeout(id),raf:f=>requestAnimationFrame(f),caf:id=>cancelAnimationFrame(id)};
  this.lowPower=o.lowPower??((navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4);
  this.makeModel=o.makeModel||(()=>makeHands(this.lowPower));this.generation=0;this.stream=null;this.state="idle";this.tracking="idle";this.session=null;
  // Models are serialized through a retirement barrier. A hung send never triggers unlimited replacement models.
  this.retirement=Promise.resolve();this.pendingPermission=null;
 }
 _state(state,detail=""){this.state=state;this.onState(state,detail);}
 _tracking(state,detail=""){this.tracking=state;this.onTracking(state,detail);}
 _active(s){return !!s&&this.session===s&&!s.closed}
 _clear(){this.ctx?.clearRect(0,0,this.canvas.width,this.canvas.height);this.stage.classList.remove("has-hand");}
 _metrics(s,now){
  if(now-s.reportAt<1000)return;
  const dt=Math.max(1,now-s.reportAt);
  this.onMetrics({videoFps:Math.round(s.frames*1000/dt),inferenceFps:Math.round(s.results*1000/dt),latencyMs:Math.round(s.latency||0),p95Ms:s.latencies.length?Math.round([...s.latencies].sort((a,b)=>a-b)[Math.ceil(s.latencies.length*.95)-1]):0,dropped:s.skipped,stale:s.stale,errors:s.errors,intervalMs:Math.round(s.delay),width:this.video.videoWidth||0,height:this.video.videoHeight||0});
  s.frames=s.results=s.skipped=s.errors=s.stale=0;s.latencies=[];s.reportAt=now;
 }
 async _getMedia(s,video){
  if(this.pendingPermission)throw Error("PERMISSION_PENDING");
  const request=Promise.resolve(this.media.getUserMedia({video,audio:false}));this.pendingPermission=request;
  // Browser permission prompts are not abortable. Own the late result even after timeout or cancellation.
  const release=()=>{if(this.pendingPermission===request)this.pendingPermission=null};
  request.then(stream=>{release();if(!this._active(s))stopTracks(stream)},release);
  return wait(request,30000,this.clock);
 }
 _resize(){
  const w=this.video.videoWidth,h=this.video.videoHeight;if(!w||!h)return;
  const k=Math.min(1,960/Math.max(w,h)),cw=Math.max(1,Math.round(w*k)),ch=Math.max(1,Math.round(h*k));
  if(this.canvas.width!==cw)this.canvas.width=cw;if(this.canvas.height!==ch)this.canvas.height=ch;
 }
 _maxAge(s){return Math.max(350,Math.min(850,s.delay*3));}
 _paint(s,now,force=false){
  const oldW=this.canvas.width,oldH=this.canvas.height;this._resize();
  const hands=now-s.landmarkAt<this._maxAge(s)?s.hands:[];
  if(!hands.length&&s.hands.length){s.hands=[];s.tracker.reset();force=true;this.onResults([],{changed:true,ids:[],now});}
  if(!force&&oldW===this.canvas.width&&oldH===this.canvas.height)return;
  this.ctx?.clearRect(0,0,this.canvas.width,this.canvas.height);
  this.stage.classList.toggle("has-hand",hands.length>0);
  if(!this.ctx)return;
  const c=this.ctx,w=this.canvas.width,h=this.canvas.height,r=Math.max(2,Math.min(5,Math.min(w,h)*.006));
  c.fillStyle="#6ce9bd";c.beginPath();for(const hand of hands)for(const pt of hand){const x=pt.x*w,y=pt.y*h;c.moveTo(x+r,y);c.arc(x,y,r,0,Math.PI*2)}c.fill();
 }
 _cancelFrame(s){if(s.frame!==null){if(s.native)this.video.cancelVideoFrameCallback?.(s.frame);else this.clock.caf(s.frame);s.frame=null}}
 _schedule(s){
  if(!this._active(s)||s.frame!==null)return;
  const fn=(now,meta)=>{
   s.frame=null;if(!this._active(s))return;
   const time=Number.isFinite(meta?.mediaTime)?meta.mediaTime:this.video.currentTime;
   if(this.video.readyState>=2&&time!==s.lastTime){
    s.lastTime=time;s.lastVideoAt=now;s.frames++;if(s.stalled){s.stalled=false;this.onVideoState("flowing");}this._paint(s,now);
    if(s.model&&this.tracking!=="failed"&&this.canInfer()){
     if(s.flight||now<s.nextAt)s.skipped++;else this._infer(s,now);
    }
   }
   this._metrics(s,now);this._schedule(s);
  };
  s.native=typeof this.video.requestVideoFrameCallback==="function"&&typeof this.video.cancelVideoFrameCallback==="function";
  s.frame=s.native?this.video.requestVideoFrameCallback(fn):this.clock.raf(fn);
 }
 _watch(s){
  if(!this._active(s))return;
  s.watchTimer=this.clock.setTimeout(()=>{
   if(!this._active(s))return;
   const now=this.clock.now();
   if(now-s.lastVideoAt>1800&&!s.stalled){s.stalled=true;if(s.flight)s.flight.invalid=true;s.hands=[];s.tracker.reset();this._clear();this.onReset();this.onVideoState("stalled");}
   this._paint(s,now);this._metrics(s,now);this._watch(s);
  },1000);
 }
 _retire(s){
  const model=s.model,flight=s.flight,loading=s.loading;s.model=null;s.flight=null;s.loading=null;
  if(flight?.timer!==undefined)this.clock.clearTimeout(flight.timer);
  const prior=this.retirement;
  this.retirement=Promise.allSettled([prior,flight?.promise,loading]).then(async()=>{if(model)try{await model.close?.()}catch{}});
 }
 async _prepare(s){
  if(!this._active(s)||s.loading||s.model)return;
  this._tracking("loading");
  const version=++s.modelVersion;
  const barrier=this.retirement;
  const task=(async()=>{
   await wait(barrier,5000,this.clock);
   if(!this._active(s)||s.modelVersion!==version)return;
   const model=await this.makeModel();
   if(!this._active(s)||s.modelVersion!==version){try{await model.close?.()}catch{}return;}
   s.model=model;s.ready=false;s.failures=0;
   try{model.onResults(results=>{
    const f=s.flight;
    if(!this._active(s)||s.model!==model||s.modelVersion!==version||!f||f.delivered||this.tracking==="failed")return;
    f.delivered=true;
    if(f.invalid||s.stalled){s.stale++;return;}
    const now=this.clock.now(),age=now-f.capturedAt;
    // Warm-up can be slow; do not publish the old warm-up frame as current evidence.
    if(!s.readyBeforeFlight&&age>=this._maxAge(s)){s.ready=true;s.stale++;return;}
    if(age>=this._maxAge(s)){s.stale++;s.hands=[];s.tracker.reset();this._clear();this.onReset();if(++s.failures>=3){this._tracking("failed","MODEL_STALE");++s.modelVersion;this._retire(s)}return;}
    s.ready=true;s.failures=0;
    const tracked=s.tracker.update(results,f.capturedAt);
    s.hands=tracked.hands;s.landmarkAt=f.capturedAt;s.results++;s.latencies.push(age);
    if(this.tracking!=="ready")this._tracking("ready");
    this._paint(s,now,true);try{this.onResults(tracked.rawHands,{changed:tracked.changed,ids:tracked.ids,now:f.capturedAt,age})}catch(e){console.warn('Sado recognition callback failed',e)}
   });}catch(e){s.model=null;try{await model.close?.()}catch{}throw e}
  })();
  s.loading=task;
  try{await wait(task,26000,this.clock)}catch{if(this._active(s)&&s.modelVersion===version){this._tracking("failed","MODEL_LOAD_OR_RETIREMENT");this._clear();this.onReset();++s.modelVersion;this._retire(s);}}
  finally{if(s.loading===task)s.loading=null;}
 }
 _infer(s,now){
  const model=s.model,version=s.modelVersion,f={delivered:false,promise:null,timer:null,capturedAt:now};s.readyBeforeFlight=s.ready;s.flight=f;s.nextAt=now+s.delay;
  f.timer=this.clock.setTimeout(()=>{
   if(!this._active(s)||s.flight!==f)return;
   this._tracking("failed","MODEL_TIMEOUT");s.hands=[];s.tracker.reset();this._clear();this.onReset();
   ++s.modelVersion;this._retire(s);
  },s.ready?3500:20000);
  f.promise=Promise.resolve().then(()=>{if(!this._active(s)||s.model!==model)return;return model.send({image:this.video})});
  f.promise.then(()=>{
   if(!this._active(s)||s.model!==model||s.modelVersion!==version)return;
   if(!f.delivered&&!f.invalid)s.errors++;if(!f.delivered&&!f.invalid&&++s.failures>=3){this._tracking("failed","MODEL_NO_RESULT");s.hands=[];s.tracker.reset();this._clear();this.onReset();++s.modelVersion;this._retire(s);}
  },()=>{
   if(!this._active(s)||s.model!==model||s.modelVersion!==version)return;
   s.errors++;if(++s.failures>=3){this._tracking("failed","MODEL_SEND");s.hands=[];s.tracker.reset();this._clear();this.onReset();++s.modelVersion;this._retire(s);}
  }).finally(()=>{
   this.clock.clearTimeout(f.timer);
   if(!this._active(s)||s.flight!==f)return;
   s.flight=null;const elapsed=Math.max(1,this.clock.now()-now);
   s.latency=s.latency?s.latency*.8+elapsed*.2:elapsed;
   const target=Math.max(this.lowPower?100:55,elapsed*1.2);
   s.delay=Math.max(55,Math.min(350,s.delay*.75+target*.25));s.nextAt=now+s.delay;
  });
 }
 async start(facing="user"){
  if(this.session&&this.session.facing===facing&&(this.state==="opening"||this.state==="active"&&!this.session.stalled))return this.session.opening;
  this.stop(false);
  const s={facing,closed:false,frame:null,native:false,lastTime:-1,lastVideoAt:this.clock.now(),watchTimer:null,stalled:false,nextAt:0,delay:this.lowPower?100:70,latency:0,reportAt:this.clock.now(),frames:0,results:0,skipped:0,errors:0,stale:0,latencies:[],model:null,modelVersion:0,flight:null,loading:null,ready:false,failures:0,hands:[],landmarkAt:-Infinity,tracker:new SadoTracking.HandTracker(),listeners:[]};
  this.session=s;this._state("opening");this._tracking("idle");
  s.opening=this._open(s);return s.opening;
 }
 async _open(s){
  const facing=s.facing,low=this.lowPower;
  const attempts=[{facingMode:{ideal:facing},width:{ideal:low?640:1280},height:{ideal:low?480:720},frameRate:{ideal:low?24:30,max:30}},{facingMode:{ideal:facing},width:{ideal:640},height:{ideal:480}},true];
  let stream,error;
  try{
   if(!this.media?.getUserMedia)throw Error("MEDIA_UNAVAILABLE");
   for(const video of attempts){
    try{stream=await this._getMedia(s,video);break}catch(e){error=e;if(!this._active(s))return false;if(!["OverconstrainedError","NotFoundError"].includes(e?.name))throw e;}
   }
   if(!stream)throw error||Error("NO_CAMERA");
   if(!this._active(s)){stopTracks(stream);return false;}
   this.stream=stream;this.video.srcObject=stream;
   for(const track of stream.getVideoTracks?.()||stream.getTracks()){
    const ended=()=>{if(this._active(s)){this.stop(false);this._state("blocked","TRACK_ENDED")}};
    track.addEventListener?.("ended",ended);s.listeners.push(()=>track.removeEventListener?.("ended",ended));
   }
   await wait(this.video.play(),8000,this.clock);
   if(!this._active(s))return false;
   const actual=stream.getVideoTracks?.()[0]?.getSettings?.()?.facingMode||facing;
   this.stage.dataset.mirror=actual==="environment"?"false":"true";
   this._resize();s.lastVideoAt=this.clock.now();this._state("active");this.onVideoState("flowing");this._schedule(s);this._watch(s);void this._prepare(s);return true;
  }catch(e){
   if(!this._active(s)){stopTracks(stream);return false;}
   this.stop(false);this._state("blocked",e?.message==="TIMEOUT"?"PERMISSION_TIMEOUT":e?.message==="PERMISSION_PENDING"?"PERMISSION_PENDING":e?.name||"CAMERA_FAILED");return false;
  }
 }
 stop(notify=true){
  const s=this.session;this.generation++;this.session=null;
  if(s){s.closed=true;s.modelVersion++;this._cancelFrame(s);this.clock.clearTimeout(s.watchTimer);for(const dispose of s.listeners)dispose();this._retire(s);}
  stopTracks(this.stream);this.stream=null;try{this.video.pause?.()}catch{}this.video.srcObject=null;this._clear();this.onReset();this._tracking("idle");this.onVideoState("idle");this.onMetrics({videoFps:0,inferenceFps:0,latencyMs:0,p95Ms:0,dropped:0,stale:0,errors:0,intervalMs:0,width:0,height:0});if(notify)this._state("paused");else this.state="idle";
 }
 restartTracking(){
  const s=this.session;if(!this._active(s)||this.state!=="active")return;
  ++s.modelVersion;this._retire(s);s.hands=[];s.tracker.reset();this._clear();this.onReset();void this._prepare(s);
 }
}
globalThis.SadoCamera=Object.freeze({CameraEngine});
})();
