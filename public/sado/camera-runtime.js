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
// Stable IDs and labels are separate from smoothing. Never fabricate missing landmarks.
function createIdentityTracker(){
 let tracks=[],nextId=1,last=null;
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const valid=h=>Array.isArray(h)&&h.length===21&&h.every(p=>Number.isFinite(p?.x)&&Number.isFinite(p?.y)&&Number.isFinite(p?.z));
 function reset(){tracks=[];last=null;nextId=1}
 function update(result,now){
  if(!Number.isFinite(now)||last!==null&&(now<=last||now-last>600))reset();
  last=now;tracks=tracks.filter(t=>now-t.at<=350);
  const items=(result.multiHandLandmarks||[]).map((points,i)=>({points,label:result.handedness?.[i]||"",confidence:result.handScores?.[i]??1})).filter(i=>valid(i.points)).slice(0,2);
  const pose=result.poseLandmarks||[];
  const candidates=items.map(item=>{
   const left=pose[15],right=pose[16],p=item.points[0];
   if(left&&right&&(left.visibility??0)>.65&&(right.visibility??0)>.65){
    const l=distance(p,left),r=distance(p,right);
    if(Math.min(l,r)<.12&&Math.abs(l-r)>.08&&(!item.label||item.confidence<.8))item.label=l<r?"Left":"Right";
   }
   if(item.label!=="Left"&&item.label!=="Right")item.label="";
   return item;
  });
  let best=[],bestCost=Infinity;
  function assign(i,used,cost,ids){
   if(cost>=bestCost)return;
   if(i===candidates.length){bestCost=cost;best=ids;return}
   assign(i+1,used,cost+.19,[...ids,-1]);
   for(let j=0;j<tracks.length;j++){
    if(used.has(j))continue;
    const t=tracks[j],p=candidates[i],dt=Math.min(180,Math.max(0,now-t.at));
    const d=distance(p.points[0],{x:t.wrist.x+t.vx*dt,y:t.wrist.y+t.vy*dt});
    if(d>.24||p.label&&t.label&&p.label!==t.label)continue;
    const u=new Set(used);u.add(j);assign(i+1,u,cost+d,[...ids,j]);
   }
  }
  assign(0,new Set(),0,[]);
  const matched=new Set(),out=candidates.map((p,i)=>{
   const old=tracks[best[i]],dt=old?Math.max(1,now-old.at):1;
   if(old)matched.add(old.id);
   return {id:old?.id??nextId++,points:p.points,label:p.label||old?.label||"",wrist:p.points[0],at:now,vx:old?(p.points[0].x-old.wrist.x)/dt:0,vy:old?(p.points[0].y-old.wrist.y)/dt:0};
  });
  tracks=[...out,...tracks.filter(t=>!matched.has(t.id)&&!out.some(o=>o.label&&o.label===t.label))].slice(0,4);
  const labels=out.map(t=>t.label),ambiguous=labels.some(x=>!x)||new Set(labels).size!==labels.length;
  return {...result,multiHandLandmarks:out.map(t=>t.points),handedness:labels,handTrackIds:out.map(t=>t.id),identityAmbiguous:ambiguous};
 }
 return {update,reset};
}
root.SadoCameraRuntime={acquire,play,stopStream,constraints,createFrameStats,createIdentityTracker};
})(typeof self!=="undefined"?self:window);
