/* Sado Vision: actual local landmark inference, not language translation. */
(function(global){
  "use strict";
  const version="0.10.35";
  const cdn="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@"+version;
  const asset="https://storage.googleapis.com/mediapipe-models/holistic_landmarker/holistic_landmarker/float16/1/holistic_landmarker.task";
  const handsCdn="https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240";
  const normalize=(value,count)=>{
    const a=Array.isArray(value?.[0])?value[0]:value;
    if(!Array.isArray(a)||a.length!==count||!a.every(p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&Number.isFinite(p.z)))return [];
    return a.map(p=>({x:p.x,y:p.y,z:p.z,visibility:Number.isFinite(p.visibility)?p.visibility:1}));
  };
  function normalizeResult(result){
    const left=normalize(result.leftHandLandmarks,21),right=normalize(result.rightHandLandmarks,21);
    return {multiHandLandmarks:[left,right].filter(h=>h.length),leftHandLandmarks:left,rightHandLandmarks:right,faceLandmarks:normalize(result.faceLandmarks,478),poseLandmarks:normalize(result.poseLandmarks,33)};
  }
  function timeout(promise,ms,onLate){
    return new Promise((resolve,reject)=>{let expired=false;const timer=setTimeout(()=>{expired=true;reject(new Error("Vision initialization timed out"));},ms);
      Promise.resolve(promise).then(v=>{clearTimeout(timer);if(expired){try{onLate?.(v)}catch{}return;}resolve(v)},e=>{clearTimeout(timer);if(!expired)reject(e)});
    });
  }
  let handsLoad;
  function loadHands(){
    if(global.Hands)return Promise.resolve();
    if(!handsLoad)handsLoad=new Promise((resolve,reject)=>{
      const script=document.createElement("script");script.src=handsCdn+"/hands.js";script.async=true;
      const timer=setTimeout(()=>{script.remove();reject(new Error("Hands script timeout"))},15000);
      script.onload=()=>{clearTimeout(timer);global.Hands?resolve():reject(new Error("Hands unavailable"))};
      script.onerror=()=>{clearTimeout(timer);script.remove();reject(new Error("Hands download failed"))};
      document.head.append(script);
    }).catch(e=>{handsLoad=undefined;throw e});
    return handsLoad;
  }
  function closeTask(task){try{task?.close()}catch{}}
  async function createHolistic(){
    const mp=await timeout(import(cdn+"/vision_bundle.mjs"),15000);
    if(!mp.HolisticLandmarker)throw new Error("Holistic API unavailable");
    const files=await timeout(mp.FilesetResolver.forVisionTasks(cdn+"/wasm"),15000);
    let task,delegate;
    for(const d of ["GPU","CPU"]){
      try{task=await timeout(mp.HolisticLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:asset,delegate:d},runningMode:"VIDEO",minFaceDetectionConfidence:.55,minFacePresenceConfidence:.55,minPoseDetectionConfidence:.55,minPosePresenceConfidence:.55,minHandLandmarksConfidence:.6,outputFaceBlendshapes:false,outputPoseSegmentationMasks:false}),22000,closeTask);delegate=d;break}catch(e){if(d==="CPU")throw e}
    }
    let callback=()=>{},closed=false,last=-1;
    return {name:"Holistic · "+delegate,onResults(fn){callback=fn},async send({image}){
      if(closed)return;const now=Math.max(performance.now(),last+.01);last=now;
      const result=task.detectForVideo(image,now);
      if(!closed)callback(normalizeResult(result));
    },close(){if(closed)return;closed=true;callback=()=>{};closeTask(task)}};
  }
  async function createHands(){
    await loadHands();
    const task=new global.Hands({locateFile:file=>handsCdn+"/"+file});
    task.setOptions({maxNumHands:2,modelComplexity:1,minDetectionConfidence:.7,minTrackingConfidence:.6});
    let closed=false,callback=()=>{};
    task.onResults(result=>{if(!closed)callback({multiHandLandmarks:(result.multiHandLandmarks||[]).map(h=>normalize(h,21)).filter(h=>h.length),faceLandmarks:[],poseLandmarks:[]})});
    return {name:"Hands · zaxira",onResults(fn){callback=fn},send(input){if(!closed)return task.send(input)},close(){if(closed)return;closed=true;callback=()=>{};Promise.resolve(task.close()).catch(()=>{})}};
  }
  async function create({lite=false}={}){
    if(!lite){try{return await createHolistic()}catch(e){console.warn("Sado Vision: Holistic unavailable; using Hands.",e)}}
    return createHands();
  }
  const poseLinks=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24]];
  const faceLinks=[[33,160,158,133,153,144,33],[362,385,387,263,373,380,362],[70,63,105,66,107],[336,296,334,293,300],[61,40,37,0,267,270,291,321,314,17,84,91,61],[168,6,1,2]];
  function draw(ctx,face,pose,w,h){
    ctx.save();ctx.lineWidth=Math.max(1,w/720);ctx.strokeStyle="rgba(119,218,246,.60)";
    function line(points,indices,check=false){const p=indices.map(i=>points[i]);if(p.some(v=>!v||check&&v.visibility<.55))return;ctx.beginPath();p.forEach((v,i)=>i?ctx.lineTo(v.x*w,v.y*h):ctx.moveTo(v.x*w,v.y*h));ctx.stroke()}
    for(const pair of poseLinks)line(pose,pair,true);
    ctx.strokeStyle="rgba(214,242,255,.64)";
    for(const contour of faceLinks)line(face,contour);
    ctx.fillStyle="rgba(222,250,255,.87)";
    const radius=Math.max(.9,w/650);
    for(let i=0;i<face.length;i+=2){const p=face[i];ctx.beginPath();ctx.arc(p.x*w,p.y*h,radius,0,Math.PI*2);ctx.fill()}
    ctx.fillStyle="#9debd4";
    for(const i of [11,12,13,14,15,16,23,24]){const p=pose[i];if(!p||p.visibility<.55)continue;ctx.beginPath();ctx.arc(p.x*w,p.y*h,radius*2.3,0,Math.PI*2);ctx.fill()}
    ctx.restore();
  }
  global.SadoVision={create,normalizeResult,draw};
})(window);
