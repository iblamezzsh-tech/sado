/* Off-main-thread MediaPipe inference. Only one frame is accepted at a time. */
"use strict";
const cdn="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35";
const base="https://storage.googleapis.com/mediapipe-models/";
let task=null,mode="holistic",busy=false,last=-1;
const normalize=(a,n)=>{a=Array.isArray(a?.[0])?a[0]:a;return Array.isArray(a)&&a.length===n&&a.every(p=>Number.isFinite(p?.x)&&Number.isFinite(p?.y)&&Number.isFinite(p?.z))?a.map(p=>({x:p.x,y:p.y,z:p.z,visibility:Number.isFinite(p.visibility)?p.visibility:1})):[]};
self.onmessage=async({data:m})=>{
  if(m.type==="init"){
    try{
      mode=m.lite?"hands":"holistic";
      const mp=await import(cdn+"/vision_bundle.mjs");
      const files=await mp.FilesetResolver.forVisionTasks(cdn+"/wasm");
      const modelAssetPath=base+(m.lite?"hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task":"holistic_landmarker/holistic_landmarker/float16/1/holistic_landmarker.task");
      const canvas=new OffscreenCanvas(2,2);
      const common={canvas,baseOptions:{modelAssetPath,delegate:m.delegate},runningMode:"VIDEO"};
      task=m.lite?await mp.HandLandmarker.createFromOptions(files,{...common,numHands:2,minHandDetectionConfidence:.65,minHandPresenceConfidence:.6,minTrackingConfidence:.6}):await mp.HolisticLandmarker.createFromOptions(files,{...common,minFaceDetectionConfidence:.55,minFacePresenceConfidence:.55,minPoseDetectionConfidence:.55,minPosePresenceConfidence:.55,minHandLandmarksConfidence:.6,outputFaceBlendshapes:false,outputPoseSegmentationMasks:false});
      self.postMessage({type:"ready",name:(m.lite?"Hands":"Holistic")+" · "+m.delegate+" · Worker"});
    }catch(e){self.postMessage({type:"error",message:String(e?.message||e)})}
    return;
  }
  if(m.type!=="frame")return;
  const image=m.image;
  if(!task||busy){image?.close();self.postMessage({type:"error",id:m.id,message:"Worker not ready"});return;}
  busy=true;
  try{
    const start=performance.now();last=Math.max(m.time,last+.01);
    const r=task.detectForVideo(image,last);
    let result;
    if(mode==="hands")result={multiHandLandmarks:(r.landmarks||[]).map(a=>normalize(a,21)).filter(a=>a.length),faceLandmarks:[],poseLandmarks:[]};
    else {const left=normalize(r.leftHandLandmarks,21),right=normalize(r.rightHandLandmarks,21);result={multiHandLandmarks:[left,right].filter(a=>a.length),faceLandmarks:normalize(r.faceLandmarks,478),poseLandmarks:normalize(r.poseLandmarks,33)};}
    self.postMessage({type:"result",id:m.id,result,elapsed:performance.now()-start});
  }catch(e){self.postMessage({type:"error",id:m.id,message:String(e?.message||e)})}
  finally{image?.close();busy=false;}
};
