/* Camera device lifecycle, independent of the workspace UI. */
(function(root){
"use strict";
const stopStream=stream=>{for(const track of stream?.getTracks?.()||[])try{track.stop()}catch{}};
function error(name,message){const e=new Error(message);e.name=name;return e}
function constraints(facing){return [
 {video:{facingMode:{ideal:facing},width:{ideal:960},height:{ideal:540},frameRate:{ideal:30,max:30}},audio:false},
 {video:{facingMode:{ideal:facing},width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:30}},audio:false},
 {video:true,audio:false}
]}
async function acquire({devices,facing="user",signal,timeout=20000,clock=()=>performance.now()}){
 if(!devices?.getUserMedia)throw error("NotSupportedError","Camera API unavailable");
 const deadline=clock()+timeout;
 let last;
 for(const c of constraints(facing)){
  if(signal?.aborted)throw error("AbortError","Camera cancelled");
  const remaining=deadline-clock();if(remaining<=0)throw error("TimeoutError","Camera deadline exceeded");
  let stale=false,timer,abort;
  try{
   const opening=Promise.resolve().then(()=>{if(signal?.aborted)throw error("AbortError","Camera cancelled");return devices.getUserMedia(c)}).then(stream=>{
    if(stale||signal?.aborted){stopStream(stream);throw error("AbortError","Camera cancelled")}
    return stream
   });
   return await Promise.race([opening,new Promise((_,reject)=>{
    abort=()=>{stale=true;reject(error("AbortError","Camera cancelled"))};
    signal?.addEventListener("abort",abort,{once:true});if(signal?.aborted)abort();
    timer=setTimeout(()=>{stale=true;reject(error("TimeoutError","Camera deadline exceeded"))},remaining);
   })]);
  }catch(e){last=e;if(!["OverconstrainedError","NotFoundError"].includes(e?.name))throw e}
  finally{clearTimeout(timer);signal?.removeEventListener("abort",abort)}
 }
 throw last||error("NotFoundError","Camera unavailable");
}
async function play(video,signal,timeout=5000){
 let timer,abort;
 try{await Promise.race([Promise.resolve().then(()=>{if(signal?.aborted)throw error("AbortError","Playback cancelled");return video.play()}),new Promise((_,reject)=>{
  abort=()=>reject(error("AbortError","Playback cancelled"));signal?.addEventListener("abort",abort,{once:true});if(signal?.aborted)abort();
  timer=setTimeout(()=>reject(error("TimeoutError","Video playback timed out")),timeout)
 })])}finally{clearTimeout(timer);signal?.removeEventListener("abort",abort)}
}
function createFrameStats(limit=180){
 let received=0,processed=0,skipped=0,stale=0,failed=0,lastFrame=null,latencies=[];
 return {reset(){received=processed=skipped=stale=failed=0;lastFrame=null;latencies=[]},present(meta){
  const frame=meta?.presentedFrames;if(Number.isFinite(frame)){if(lastFrame!==null)received+=Math.max(0,frame-lastFrame);else received++;lastFrame=frame}else received++;
 },skip(){skipped++},complete(ms){processed++;if(Number.isFinite(ms)){latencies.push(ms);if(latencies.length>limit)latencies.shift()}},stale(){stale++},fail(){failed++},snapshot(){const a=[...latencies].sort((x,y)=>x-y);return {received,processed,skipped,stale,failed,p95:a.length?a[Math.ceil(a.length*.95)-1]:0}}};
}
root.SadoCameraRuntime={acquire,play,stopStream,constraints,createFrameStats};
})(typeof self!=="undefined"?self:window);
