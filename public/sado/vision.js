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
  function workerSession({lite,delegate,signal}){
    if(!global.Worker||!global.OffscreenCanvas||!global.createImageBitmap)return Promise.reject(new Error("Worker vision unsupported"));
    return new Promise((resolve,reject)=>{
      if(signal?.aborted){reject(new Error("Cancelled"));return;}
      const worker=new Worker("/sado/vision-worker.js",{name:"sado-vision"});
      let closed=false,ready=false,callback=()=>{},pending=null,sequence=0,name="",initTimer;
      const abort=()=>shutdown(new Error("Cancelled"));
      function shutdown(error=new Error("Vision closed")){
        if(closed)return;closed=true;clearTimeout(initTimer);signal?.removeEventListener("abort",abort);
        worker.terminate();if(pending){clearTimeout(pending.timer);pending.reject(error);pending=null;}
        if(!ready)reject(error);
      }
      signal?.addEventListener("abort",abort,{once:true});
      initTimer=setTimeout(()=>shutdown(new Error("Worker initialization timed out")),35000);
      worker.onerror=e=>shutdown(new Error(e.message||"Vision worker error"));
      worker.onmessage=({data:m})=>{
        if(closed)return;
        if(m.type==="ready"&&!ready){ready=true;name=m.name;clearTimeout(initTimer);resolve({
          name,worker:true,lite,models:m.models||[],
          onResults(fn){callback=fn},
          async send({image,maxEdge=480}){
            if(closed||pending)throw new Error("Vision unavailable or busy");
            const w=image.videoWidth||image.width||640,h=image.videoHeight||image.height||480,scale=Math.min(1,maxEdge/Math.max(w,h));
            const bitmap=await createImageBitmap(image,{resizeWidth:Math.max(1,Math.round(w*scale)),resizeHeight:Math.max(1,Math.round(h*scale)),resizeQuality:"low"});
            if(closed){bitmap.close();throw new Error("Cancelled")}
            return new Promise((ok,fail)=>{
              const id=++sequence;const timer=setTimeout(()=>shutdown(new Error("Inference timed out")),id<=4?25000:6500);
              pending={id,timer,resolve:ok,reject:fail};
              try{worker.postMessage({type:"frame",id,image:bitmap,time:performance.now()},[bitmap])}catch(e){bitmap.close();clearTimeout(timer);pending=null;fail(e)}
            })
          },close(){shutdown()}
        });return;}
        if(!ready&&m.type==="error"){shutdown(new Error(m.message));return;}
        if(!pending||m.id!==pending.id)return;
        const p=pending;pending=null;clearTimeout(p.timer);
        if(m.type==="result"){try{callback(m.result);p.resolve(m.elapsed)}catch(e){p.reject(e)}}else p.reject(new Error(m.message||"Inference failed"));
      };
      worker.postMessage({type:"init",lite,delegate});
    });
  }
  async function create({lite=false,signal}={}){
    const options=lite?[[true,"CPU"],[true,"GPU"]]:[[false,"CPU"],[false,"GPU"]];
    for(const [light,delegate] of options){
      if(signal?.aborted)throw new Error("Cancelled");
      try{return await workerSession({lite:light,delegate,signal})}catch(e){if(signal?.aborted)throw e;}
    }
    if(signal?.aborted)throw new Error("Cancelled");
    throw new Error("Local worker unavailable. Continue by text.");
  }
  function dots(ctx,points,w,h,color,radius,filter=()=>true){
    ctx.fillStyle=color;ctx.beginPath();
    for(let i=0;i<points.length;i++){const p=points[i];if(!filter(p,i)||p.x<0||p.x>1||p.y<0||p.y>1)continue;const x=p.x*w,y=p.y*h;ctx.moveTo(x+radius,y);ctx.arc(x,y,radius,0,Math.PI*2)}
    ctx.fill();
  }
  function draw(ctx,face,pose,w,h,hands=[]){
    ctx.save();const s=Math.max(.7,w/640);
    dots(ctx,face,w,h,"rgba(255,255,255,.92)",1.1*s);
    dots(ctx,face,w,h,"#9ddfff",1.9*s,(_,i)=>[33,133,160,158,362,263,385,387,61,291].includes(i));
    dots(ctx,pose,w,h,"#9ddfff",2.7*s,(p,i)=>i>=11&&p.visibility>=.45);
    for(const hand of hands){
      dots(ctx,hand,w,h,"#a5e9ff",3*s,(_,i)=>[0,1,5,9,13,17].includes(i));
      dots(ctx,hand,w,h,"#e5f690",3*s,(_,i)=>![0,1,5,9,13,17].includes(i));
    }
    ctx.restore();
  }
  global.SadoVision={create,normalizeResult,draw};
})(window);
