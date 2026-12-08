/* Sado sequence recognition: bounded, local example-based DTW, no language claims. */
(function(root){
"use strict";
const N=16,MAX_CLASSES=15,MAX_SAMPLES=96,MIN_SAMPLES=8,D=156;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const valid=(p,n)=>Array.isArray(p)&&p.length===n&&p.every(q=>q&&Number.isFinite(q.x)&&Number.isFinite(q.y)&&Number.isFinite(q.z));
const dist=(a,b,aspect=1)=>Math.hypot((a.x-b.x)*aspect,a.y-b.y,.5*(a.z-b.z));
const mean=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2,z:(a.z+b.z)/2});
const norm=(v)=>clamp(v,-5,5);
function frame(result,t,aspect=1){
 aspect=clamp(aspect,.5,2.5);
 const pose=result.poseLandmarks||[],face=result.faceLandmarks||[];
 const pOk=valid(pose,33)&&[11,12].every(i=>(pose[i].visibility??1)>=.5)&&(result.poseAge??Infinity)<1500;
 const pScale=pOk?Math.hypot((pose[11].x-pose[12].x)*aspect,pose[11].y-pose[12].y):0;
 const body=pOk&&pScale>.035,center=body?mean(pose[11],pose[12]):{x:.5,y:.45,z:0},scale=body?pScale:.28;
 const fOk=valid(face,478)&&(result.faceAge??Infinity)<1500&&dist(face[33],face[263],aspect)>.02;
 const slots=[null,null];
 const pairs=(result.multiHandLandmarks||[]).map((h,i)=>({h,label:result.handedness?.[i]||""})).filter(p=>valid(p.h,21)).slice(0,2);
 const hands=pairs.map(p=>p.h),labels=pairs.map(p=>p.label);
 if(hands.length===1){slots[labels[0]==="Left"?0:labels[0]==="Right"?1:hands[0][0].x<center.x?0:1]=hands[0]}
 else if(hands.length===2){
  if(labels[0]!==labels[1]&&labels.every(x=>x==="Left"||x==="Right")){hands.forEach((h,i)=>slots[labels[i]==="Left"?0:1]=h)}
  else{hands.sort((a,b)=>a[0].x-b[0].x);slots[0]=hands[0];slots[1]=hands[1]}
 }
 const x=[];for(const hand of slots){
  const s=hand?dist(hand[0],hand[9],aspect):0;
  if(!hand||s<.009){x.push(0,...Array(65).fill(0));continue}
  x.push(1,norm((hand[0].x-center.x)*aspect/scale),norm((hand[0].y-center.y)/scale));
  for(const p of hand)x.push(norm((p.x-hand[0].x)*aspect/s),norm((p.y-hand[0].y)/s),norm((p.z-hand[0].z)*.5/s));
 }
 x.push(body?1:0);for(const i of [13,14,15,16,23,24]){const p=pose[i];const usable=body&&p&&(p.visibility??1)>.45;x.push(usable?1:0,usable?norm((p.x-center.x)*aspect/scale):0,usable?norm((p.y-center.y)/scale):0)}
 x.push(fOk?1:0);
 const eye=fOk?dist(face[33],face[263],aspect):1;
 for(const [a,b] of [[13,14],[61,291],[159,145],[386,374]])x.push(fOk?norm(dist(face[a],face[b],aspect)/eye):0);
 // 132 hand dimensions + 19 body dimensions + 5 face dimensions.
 return {t,x};
}
function quality(frames){
 if(!Array.isArray(frames)||frames.length<MIN_SAMPLES||frames.length>MAX_SAMPLES||!frames.every(f=>Number.isFinite(f.t)&&Array.isArray(f.x)&&f.x.length===D&&f.x.every(Number.isFinite)))return false;
 const duration=frames.at(-1).t-frames[0].t;
 return duration>=700&&duration<=8500&&frames.every((f,i)=>i===0||f.t>frames[i-1].t&&f.t-frames[i-1].t<=1500)&&frames.filter(f=>f.x[0]||f.x[66]).length/frames.length>=.75;
}
function resample(frames){
 const duration=frames.at(-1).t-frames[0].t,out=[];let k=0;
 for(let i=0;i<N;i++){const target=frames[0].t+duration*i/(N-1);while(k+1<frames.length-1&&frames[k+1].t<target)k++;
 const a=frames[k],b=frames[Math.min(k+1,frames.length-1)],q=clamp((target-a.t)/Math.max(1,b.t-a.t),0,1);
 const masks=new Set([0,66,132,133,136,139,142,145,148,151]);
 const z=a.x.map((v,i)=>masks.has(i)?(q<.5?v:b.x[i]):+(v+(b.x[i]-v)*q).toFixed(4));
 // Never interpolate absent hand/body/face groups into fictitious points.
 for(const [s,e] of [[0,66],[66,132],[132,151],[151,156]])if(a.x[s]!==b.x[s])for(let h=s;h<e;h++)z[h]=(q<.5?a:b).x[h];
 out.push(z);}
 return {frames:out,duration};
}
function cost(a,b){
 let total=0,weight=0;
 for(const s of [0,66]){
  if(!a[s]&&!b[s])continue;weight+=1;
  if(!a[s]||!b[s]){total+=1.1;continue}
  let sum=0;for(let i=s+3;i<s+66;i++)sum+=(a[i]-b[i])**2;
  total+=Math.sqrt(sum/63)+.45*Math.hypot(a[s+1]-b[s+1],a[s+2]-b[s+2]);
 }
 if(a[132]&&b[132]){let n=0,d=0;for(let i=133;i<151;i+=3)if(a[i]&&b[i]){n++;d+=(a[i+1]-b[i+1])**2+(a[i+2]-b[i+2])**2}if(n){total+=.4*Math.sqrt(d/n);weight+=.4}}
 else if(a[132]!==b[132]){total+=.2;weight+=.4}
 if(a[151]&&b[151]){let d=0;for(let i=152;i<156;i++)d+=(a[i]-b[i])**2;total+=.35*Math.sqrt(d/4);weight+=.35}
 else if(a[151]!==b[151]){total+=.12;weight+=.35}
 return weight?total/weight:0;
}
function distance(a,b){
 const A=a.frames,B=b.frames;let prev=new Float64Array(N+1).fill(Infinity);prev[0]=0;
 for(let i=1;i<=N;i++){const next=new Float64Array(N+1).fill(Infinity);for(let j=Math.max(1,i-3);j<=Math.min(N,i+3);j++){const d=cost(A[i-1],B[j-1]);next[j]=d+Math.min(prev[j-1],prev[j]+.025,next[j-1]+.025)}prev=next}
 return prev[N]/N+.035*Math.abs(Math.log(Math.max(1,a.duration)/Math.max(1,b.duration)));
}
const median=a=>[...a].sort((a,b)=>a-b)[Math.floor(a.length/2)];
function train(label,clips){
 if(typeof label!=="string"||!label.trim()||label.length>40||clips.length!==3||!clips.every(quality))return {error:"quality"};
 const samples=clips.map(resample),pair=[distance(samples[0],samples[1]),distance(samples[0],samples[2]),distance(samples[1],samples[2])];
 if(Math.max(...pair)>.32)return {error:"inconsistent"};
 return {label:label.trim(),samples,threshold:clamp(Math.max(...pair)*1.5+.055,.085,.34)};
}
function recognize(clip,classes){
 if(!quality(clip))return {reason:"quality"};
 const query=resample(clip);const scores=classes.map(c=>({label:c.label,d:median(c.samples.map(s=>distance(query,s))),threshold:c.threshold})).sort((a,b)=>a.d-b.d);
 const best=scores[0],second=scores[1];if(!best||best.d>best.threshold)return {reason:"unknown"};
 if(second&&(second.d-best.d<.045||second.d<best.d*1.22))return {reason:"ambiguous"};
 return {label:best.label,distance:best.d};
}
function sanitize(value){
 if(!Array.isArray(value))return [];
 const labels=new Set();return value.filter(c=>c&&typeof c.label==="string"&&c.label.trim()&&c.label.length<=40&&Number.isFinite(c.threshold)&&c.threshold>=.085&&c.threshold<=.34&&Array.isArray(c.samples)&&c.samples.length===3&&c.samples.every(s=>s&&Number.isFinite(s.duration)&&s.duration>=700&&s.duration<=8500&&Array.isArray(s.frames)&&s.frames.length===N&&s.frames.every(f=>Array.isArray(f)&&f.length===D&&f.every(v=>Number.isFinite(v)&&Math.abs(v)<=5)))).filter(c=>{const key=c.label.toLowerCase();if(labels.has(key))return false;labels.add(key);return true}).slice(0,MAX_CLASSES);
}
// A bounded streaming segmenter. A new gesture requires a fresh neutral interval.
function createStream(){
 let frames=[],neutralAt=null,armed=true,lastTime=null,missingAt=null;
 function reset(requireNeutral=true){frames=[];neutralAt=null;missingAt=null;lastTime=null;armed=!requireNeutral}
 function push(f){
  if(!f||!Number.isFinite(f.t)||!Array.isArray(f.x)||f.x.length!==D||!f.x.every(Number.isFinite)){reset(true);return null;}
  if(lastTime!==null&&(f.t<=lastTime||f.t-lastTime>1500))reset(true);
  lastTime=f.t;const present=!!(f.x[0]||f.x[66]);
  if(!present){
   if(neutralAt===null)neutralAt=f.t;
   if(f.t-neutralAt<420)return null;
   if(frames.length){const clip=frames;frames=[];missingAt=null;armed=true;return quality(clip)?clip:null}
   armed=true;return null;
  }
  if(!armed){neutralAt=null;return null}
  if(neutralAt!==null&&f.t-neutralAt>=420)frames=[];
  neutralAt=null;missingAt=null;
  if(frames.length&&(f.t-frames[0].t>8000||frames.length>=MAX_SAMPLES)){reset(true);return null}
  frames.push(f);return null;
 }
 return {push,reset};
}
// Optional local pause-based segmentation, not a general language model.
function createMotionStream(){
 const normal=createStream();let prev=null,frames=[],moving=false,quietAt=null,blocked=false,anchor=null;
 function reset(requireNeutral=true){normal.reset(requireNeutral);prev=null;frames=[];moving=false;quietAt=null;blocked=requireNeutral;anchor=null}
 function motion(a,b){
  let sum=0,n=0;
  for(const start of [0,66]){
   if(a.x[start]!==b.x[start])return Infinity;
   if(!a.x[start])continue;
   for(let k=start+1;k<start+66;k++){sum+=(a.x[k]-b.x[k])**2;n++}
  }
  return n?Math.sqrt(sum/n):0;
 }
 function push(f){
  if(!f||!Number.isFinite(f.t)||!Array.isArray(f.x)||f.x.length!==D||!f.x.every(Number.isFinite)){reset(true);return null}
  const has=!!(f.x[0]||f.x[66]);
  if(prev&&(f.t<=prev.t||f.t-prev.t>500)){reset(true)}
  if(!has){
   const clip=normal.push(f);prev=null;frames=[];moving=false;quietAt=null;anchor=null;
   if(clip){blocked=false;return clip}
   // neutral intervals also re-arm the optional detector
   if(!has&&f.t!==undefined){if(quietAt===null)quietAt=f.t}
   blocked=false;return null
  }
  const d=prev?motion(prev,f):0;prev=f;
  if(blocked){if(!anchor)anchor=f;if(motion(anchor,f)<.065)return null;blocked=false;frames=[];moving=true;quietAt=null}
  const normalClip=normal.push(f);if(normalClip)return normalClip;
  frames.push(f);
  if(d>.035&&Number.isFinite(d)){moving=true;quietAt=null}
  else if(moving&&quietAt===null)quietAt=f.t;
  if(moving&&quietAt!==null&&f.t-quietAt>=400&&quality(frames)){
   const clip=frames;normal.reset(false);frames=[];moving=false;quietAt=null;blocked=true;anchor=f;return clip;
  }
  if(frames.length>=MAX_SAMPLES||f.t-frames[0].t>8000){frames=[];moving=false;quietAt=null;normal.reset(true);blocked=true;anchor=f}
  return null
 }
 return {push,reset};
}
function recognizeAutomatic(clip,classes){
 const result=recognize(clip,classes);
 if(!result.label)return result;
 const chosen=classes.find(c=>c.label===result.label);
 if(!chosen||result.distance>chosen.threshold*.82)return {reason:"uncertain"};
 return result;
}
root.SadoSequence={frame,quality,resample,distance,train,recognize,recognizeAutomatic,createStream,createMotionStream,sanitize,MAX_CLASSES,MAX_SAMPLES};
})(typeof self!=="undefined"?self:window);
