/* Timestamp-aware, identity-preserving two-hand tracker. No DOM, no camera pixels. */
(()=>{
"use strict";
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const center=h=>({x:(h[0].x+h[5].x+h[9].x+h[13].x+h[17].x)/5,y:(h[0].y+h[5].y+h[9].y+h[13].y+h[17].y)/5});
const valid=h=>Array.isArray(h)&&h.length===21&&h.every(p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=-.5&&p.x<=1.5&&p.y>=-.5&&p.y<=1.5&&(p.z===undefined||Number.isFinite(p.z)&&Math.abs(p.z)<=4))&&dist(h[0],h[9])>.018;
const usableHand=h=>valid(h)&&dist(h[0],h[9])>=.035&&h.every(p=>p.x>=-.025&&p.x<=1.025&&p.y>=-.025&&p.y<=1.025);
const copy=h=>h.map(p=>({x:p.x,y:p.y,z:p.z||0}));
function observations(results){
 const list=Array.isArray(results?.multiHandLandmarks)?results.multiHandLandmarks:[];
 return list.slice(0,2).flatMap((h,i)=>{
  if(!valid(h))return [];
  const raw=results.multiHandedness?.[i],meta=raw?.classification?.[0]||raw;
  const label=meta?.score>=.75&&["Left","Right"].includes(meta.label)?meta.label:"";
  return [{points:copy(h),center:center(h),label}];
 });
}
class HandTracker{
 constructor(){this.reset()}
 reset(){this.tracks=[];this.nextId=1;this.lastTime=-Infinity;}
 update(results,now){
  if(!Number.isFinite(now))return {hands:[],rawHands:[],ids:[],changed:true};
  if(now<=this.lastTime)return {hands:this.tracks.map(t=>t.points),rawHands:this.tracks.map(t=>t.raw),ids:this.tracks.map(t=>t.id),changed:false};
  const old=this.tracks,obs=observations(results);
  this.lastTime=now;
  // Global matching over at most 2 observations. Do not rely on left-to-right ordering.
  const cost=(t,o)=>{
   const dt=clamp(now-t.time,0,250);
   if(now-t.time>350)return Infinity;
   const expected={x:t.center.x+t.vx*dt,y:t.center.y+t.vy*dt};
   const d=dist(expected,o.center);
   if(d>.25)return Infinity;
   return d+(t.label&&o.label&&t.label!==o.label?0.18:0);
  };
  let best={score:Infinity,match:[]};
  function assign(i,used,match,score){
   if(score>=best.score)return;
   if(i===obs.length){best={score,match:match.slice()};return;}
   assign(i+1,used,[...match,-1],score+.28);
   old.forEach((t,k)=>{if(!used.has(k)){const c=cost(t,obs[i]);if(Number.isFinite(c)){const next=new Set(used);next.add(k);assign(i+1,next,[...match,k],score+c)}}});
  }
  assign(0,new Set(),[],0);
  const tracks=obs.map((o,i)=>{
   const prev=old[best.match[i]];
   if(!prev)return {id:this.nextId++,points:o.points,raw:o.points,center:o.center,vx:0,vy:0,label:o.label,time:now};
   const dt=clamp(now-prev.time,8,250),speed=dist(o.center,prev.center)/dt;
   // Small tremor gets filtered; fast movement gets a shorter time constant.
   const tau=clamp(85-speed*17000,15,85),alpha=1-Math.exp(-dt/tau);
   const points=o.points.map((p,k)=>{const q=prev.points[k];const local=dist(p,q);const a=Math.max(alpha,clamp(local*8,.18,.94));return {x:q.x+(p.x-q.x)*a,y:q.y+(p.y-q.y)*a,z:q.z+(p.z-q.z)*a}});
   return {id:prev.id,points,raw:o.points,center:o.center,vx:clamp((o.center.x-prev.center.x)/dt,-.003,.003),vy:clamp((o.center.y-prev.center.y)/dt,-.003,.003),label:o.label||prev.label,time:now};
  }).sort((a,b)=>a.id-b.id);
  this.tracks=tracks;
  const ids=tracks.map(t=>t.id),changed=ids.length!==old.length||ids.some((id,i)=>id!==old[i]?.id);
  return {hands:tracks.map(t=>t.points),rawHands:tracks.map(t=>t.raw),ids,changed};
 }
}
globalThis.SadoTracking=Object.freeze({HandTracker,observations,usableHand});
})();
