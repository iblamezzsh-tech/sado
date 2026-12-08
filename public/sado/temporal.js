/* Time-based gesture evidence. All results are experimental candidates, never probabilities. */
(()=>{
"use strict";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const mean=a=>a.reduce((s,v)=>s+v,0)/Math.max(1,a.length);
class MotionWindow{
 constructor(){this.reset()}
 reset(){this.points=[];}
 push(p,now){
  if(!Number.isFinite(now)||!Number.isFinite(p?.x)||!Number.isFinite(p?.y))return;
  const last=this.points.at(-1);
  if(last&&now<=last.t)return;
  if(last&&now-last.t>400)this.reset();
  this.points.push({x:p.x,y:p.y,t:now});
  this.points=this.points.filter(p=>now-p.t<=1750).slice(-64);
 }
}
function resample(hist,step=75,window=1500){
 if(!Array.isArray(hist)||hist.length<5)return [];
 const last=hist.at(-1).t,first=Math.max(hist[0].t,last-window);
 if(last-first<300)return [];
 const pts=hist.filter(p=>p.t>=first-400);
 const out=[];let j=0;
 for(let t=first;t<=last;t+=step){
  while(j+1<pts.length&&pts[j+1].t<t)j++;
  const a=pts[j],b=pts[j+1]||a;if(!a||t<a.t||t>b.t||b.t-a.t>400)return [];
  const k=b.t===a.t?0:(t-a.t)/(b.t-a.t);
  out.push({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k,t});
 }
 return out;
}
function countReversals(a,eps){
 let dir=0,ext=a[0],cnt=0;
 for(let i=1;i<a.length;i++){const v=a[i];if(dir===0){if(v-ext>eps){dir=1;ext=v}else if(ext-v>eps){dir=-1;ext=v}}else if(dir===1){if(v>ext)ext=v;else if(ext-v>eps){cnt++;dir=-1;ext=v}}else{if(v<ext)ext=v;else if(v-ext>eps){cnt++;dir=1;ext=v}}}
 return cnt;
}
function analyzeMotion(hist,scale){
 const out={kind:null,rx:0,ry:0,rxRev:0,ryRev:0,angle:0};
 const pts=resample(hist);
 if(pts.length<7||!Number.isFinite(scale)||scale<=0)return out;
 const xs=pts.map(p=>p.x/scale),ys=pts.map(p=>p.y/scale),range=a=>Math.max(...a)-Math.min(...a);
 out.rx=range(xs);out.ry=range(ys);out.rxRev=countReversals(xs,.22);out.ryRev=countReversals(ys,.22);
 const cx=mean(xs),cy=mean(ys),radii=xs.map((x,i)=>Math.hypot(x-cx,ys[i]-cy)),meanR=mean(radii);
 const stdR=Math.sqrt(mean(radii.map(r=>(r-meanR)**2)));
 let total=0,maxStep=0,pos=0,neg=0;
 for(let i=1;i<xs.length;i++){const ax=xs[i-1]-cx,ay=ys[i-1]-cy,bx=xs[i]-cx,by=ys[i]-cy,d=Math.atan2(ax*by-ay*bx,ax*bx+ay*by);total+=d;maxStep=Math.max(maxStep,Math.abs(d));if(d>0)pos++;else if(d<0)neg++;}
 out.angle=total;const dominant=Math.max(pos,neg)/(xs.length-1),aspect=Math.min(out.rx,out.ry)/Math.max(out.rx,out.ry,1e-6);
 if(Math.abs(total)>=1.2*Math.PI&&maxStep<1.4&&dominant>=.75&&meanR>=.2&&stdR/meanR<.45&&aspect>=.45)out.kind="circle";
 else if(out.rxRev>=3&&out.rx>=.8&&out.ry<.75*out.rx)out.kind="wave";
 else if(out.ryRev>=2&&out.ry>=.5&&out.rx<.8*out.ry)out.kind="nod";
 return out;
}
function motionEnergy(hist,scale){
 if(!hist.length||!Number.isFinite(scale)||scale<=0)return 0;
 const last=hist.at(-1).t,pts=hist.filter(p=>last-p.t<=500);let len=0;
 for(let i=1;i<pts.length;i++)len+=Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y)/scale;
 return len;
}
function customMatch(vector,signs,dist){
 const ranked=signs.map(s=>({word:s.word,ratio:dist(vector,s.vec)/s.thr})).filter(s=>Number.isFinite(s.ratio)).sort((a,b)=>a.ratio-b.ratio);
 const [best,second]=ranked;
 if(!best||best.ratio>=1)return {word:"",ambiguous:false};
 if(best.ratio>.85||(second&&second.ratio-best.ratio<.2))return {word:"",ambiguous:true};
 return {word:best.word,ambiguous:false};
}
globalThis.SadoTemporal=Object.freeze({MotionWindow,resample,analyzeMotion,motionEnergy,customMatch});
})();
