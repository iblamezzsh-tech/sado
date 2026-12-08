/* Independent lightweight models; staggered inference in a dedicated worker. */
"use strict";
const cdn="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35";
const base="https://storage.googleapis.com/mediapipe-models/";
const paths={hands:"hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",face:"face_landmarker/face_landmarker/float16/1/face_landmarker.task",pose:"pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task"};
const tasks={},cache={hands:[],face:[],pose:[]},seen={hands:-Infinity,face:-Infinity,pose:-Infinity};
let schedule=[],index=0,busy=false,last=-1,handedness=[],initialized=false;
const ttl={hands:550,face:1100,pose:1100};
const normalize=(a,n)=>Array.isArray(a)&&a.length===n&&a.every(p=>Number.isFinite(p?.x)&&Number.isFinite(p?.y)&&Number.isFinite(p?.z))?a.map(p=>({x:p.x,y:p.y,z:p.z,visibility:Number.isFinite(p.visibility)?p.visibility:1})):[];
self.onmessage=async({data:m})=>{
 if(m.type==="init"){
  if(initialized)return;initialized=true;
  try{
   const mp=await import(cdn+"/vision_bundle.mjs"),files=await mp.FilesetResolver.forVisionTasks(cdn+"/wasm");
   const kinds=m.lite?["hands"]:["hands","face","pose"];
   for(const kind of kinds){
     const common={canvas:new OffscreenCanvas(2,2),baseOptions:{modelAssetPath:base+paths[kind],delegate:m.delegate},runningMode:"VIDEO"};
     tasks[kind]=kind==="hands"?await mp.HandLandmarker.createFromOptions(files,{...common,numHands:2,minHandDetectionConfidence:.55,minHandPresenceConfidence:.5,minTrackingConfidence:.5}):kind==="face"?await mp.FaceLandmarker.createFromOptions(files,{...common,numFaces:1,minFaceDetectionConfidence:.45,minFacePresenceConfidence:.45,minTrackingConfidence:.5,outputFaceBlendshapes:false,outputFacialTransformationMatrixes:false}):await mp.PoseLandmarker.createFromOptions(files,{...common,numPoses:1,minPoseDetectionConfidence:.45,minPosePresenceConfidence:.45,minTrackingConfidence:.5,outputSegmentationMasks:false});
   }
   schedule=m.lite?["hands"]:["hands","face","hands","pose"];
   self.postMessage({type:"ready",name:(m.lite?"Hands":"Sado Multi")+" · "+m.delegate+" · Worker",models:Object.keys(tasks)});
  }catch(e){for(const task of Object.values(tasks)){try{task.close()}catch{}}self.postMessage({type:"error",message:String(e?.message||e)})}
  return;
 }
 if(m.type!=="frame")return;
 const image=m.image;
 if(!schedule.length||busy){image?.close();self.postMessage({type:"error",id:m.id,message:"Worker not ready"});return}
 busy=true;
 try{
  const start=performance.now(),kind=schedule[index++%schedule.length],task=tasks[kind];
  if(!Number.isFinite(m.time))throw new Error("Invalid capture timestamp");last=Math.max(m.time,last+.01);
  const r=task.detectForVideo(image,last);
  if(kind==="hands"){
    const sides=r.handedness||r.handednesses||[];
    const pairs=(r.landmarks||[]).map((a,i)=>({points:normalize(a,21),side:sides[i]?.[0]?.categoryName||""})).filter(a=>a.points.length);
    cache.hands=pairs.map(a=>a.points);handedness=pairs.map(a=>a.side);
  }else cache[kind]=normalize(kind==="face"?r.faceLandmarks?.[0]:r.landmarks?.[0],kind==="face"?478:33);
  seen[kind]=performance.now();
  const now=performance.now(),fresh=k=>now-seen[k]<=ttl[k]?cache[k]:[];
  const hands=fresh("hands");
  self.postMessage({type:"result",id:m.id,result:{multiHandLandmarks:hands,faceLandmarks:fresh("face"),poseLandmarks:fresh("pose"),handedness:hands.length?handedness:[],handAge:now-seen.hands,faceAge:now-seen.face,poseAge:now-seen.pose,updated:kind,captureTime:m.time},elapsed:now-start});
 }catch(e){self.postMessage({type:"error",id:m.id,message:String(e?.message||e)})}
 finally{image?.close();busy=false}
};
