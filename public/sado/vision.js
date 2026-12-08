/* Sado Vision: actual local landmark inference, not language translation. */
(function(global){
  "use strict";
  const normalize=(value,count)=>{
    const a=Array.isArray(value?.[0])?value[0]:value;
    if(!Array.isArray(a)||a.length!==count||!a.every(p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&Number.isFinite(p.z)))return [];
    return a.map(p=>({x:p.x,y:p.y,z:p.z,visibility:Number.isFinite(p.visibility)?p.visibility:1}));
  };
  function normalizeResult(result){
    const left=normalize(result.leftHandLandmarks,21),right=normalize(result.rightHandLandmarks,21);
    return {multiHandLandmarks:[left,right].filter(h=>h.length),leftHandLandmarks:left,rightHandLandmarks:right,faceLandmarks:normalize(result.faceLandmarks,478),poseLandmarks:normalize(result.poseLandmarks,33)};
  }
  function workerSession({lite,delegate,signal,timeout=12000,kind}){
    if(!global.Worker||!global.OffscreenCanvas||!global.createImageBitmap)return Promise.reject(new Error("Worker vision unsupported"));
    return new Promise((resolve,reject)=>{
      if(signal?.aborted){reject(new Error("Cancelled"));return;}
      const worker=new Worker("/sado/vision-worker.js",{name:"sado-vision"});
      let closed=false,ready=false,callback=()=>{},pending=null,capturing=false,sequence=0,name="",initTimer;
      const abort=()=>shutdown(new Error("Cancelled"));
      function shutdown(error=new Error("Vision closed")){
        if(closed)return;closed=true;clearTimeout(initTimer);signal?.removeEventListener("abort",abort);
        worker.terminate();if(pending){clearTimeout(pending.timer);pending.reject(error);pending=null;}
        if(!ready)reject(error);
      }
      signal?.addEventListener("abort",abort,{once:true});
      initTimer=setTimeout(()=>shutdown(new Error("Worker initialization timed out")),timeout);
      worker.onerror=e=>shutdown(new Error(e.message||"Vision worker error"));
      worker.onmessageerror=()=>shutdown(new Error("Vision worker message error"));
      worker.onmessage=({data:m})=>{
        if(closed)return;
        if(m.type==="ready"&&!ready){ready=true;name=m.name;clearTimeout(initTimer);resolve({
          name,worker:true,lite,delegate,models:m.models||[],
          onResults(fn){callback=fn},
          async send({image,maxEdge=480,captureTime}){
            if(closed||pending||capturing)throw new Error("Vision unavailable or busy");
            capturing=true;
            let bitmap;
            const time=Number.isFinite(captureTime)?captureTime:performance.now();
            try{
              const w=image.videoWidth||image.width,h=image.videoHeight||image.height;
              if(!w||!h)throw new Error("Video frame not ready");
              const scale=Math.min(1,Math.max(160,Math.min(960,maxEdge))/Math.max(w,h));
              const options={resizeWidth:Math.max(1,Math.round(w*scale)),resizeHeight:Math.max(1,Math.round(h*scale)),resizeQuality:"low"};
              // A late bitmap must be disposed even if the capture deadline expires.
              let expired=false,captureTimer;
              const capture=global.createImageBitmap(image,options).then(value=>{if(expired){value.close();throw new Error("Cancelled frame")}return value});
              try{bitmap=await Promise.race([capture,new Promise((_,reject)=>{captureTimer=setTimeout(()=>{expired=true;reject(new Error("Frame capture timed out"))},4000)})])}
              finally{clearTimeout(captureTimer)}
              if(closed){bitmap.close();throw new Error("Cancelled")}
            }finally{capturing=false}
            return new Promise((ok,fail)=>{
              const id=++sequence;const timer=setTimeout(()=>shutdown(new Error("Inference timed out")),id<=2?12000:4000);
              pending={id,timer,resolve:ok,reject:fail};
              try{worker.postMessage({type:"frame",id,image:bitmap,time},[bitmap])}catch(e){bitmap.close();clearTimeout(timer);pending=null;fail(e)}
            })
          },close(){shutdown()}
        });return;}
        if(!ready&&m.type==="error"){shutdown(new Error(m.message));return;}
        if(!pending||m.id!==pending.id)return;
        const p=pending;pending=null;clearTimeout(p.timer);
        if(m.type==="result"){try{callback(m.result);p.resolve(m.elapsed)}catch(e){p.reject(e)}}else p.reject(new Error(m.message||"Inference failed"));
      };
      try{worker.postMessage({type:"init",lite,delegate,kind})}catch(e){shutdown(e)}
    });
  }
  async function parallelSession({signal,timeout}){
    const kinds=["hands","face","pose"],sessions=[];
    const settled=await Promise.allSettled(kinds.map(kind=>workerSession({lite:false,delegate:"CPU",kind,signal,timeout})));
    for(const item of settled)if(item.status==="fulfilled")sessions.push(item.value);
    if(sessions.length!==3||signal?.aborted){sessions.forEach(s=>s.close());throw new Error("Parallel model initialization failed")}
    let closed=false,busy=false,callback=()=>{};
    const close=()=>{closed=true;sessions.forEach(s=>s.close())};
    return {name:"Sado Multi · CPU · Parallel",worker:true,lite:false,delegate:"CPU",parallel:true,models:kinds,onResults(fn){callback=fn},close,
      async send({image,maxEdge=480}){
        if(closed||busy)throw new Error("Vision unavailable or busy");
        busy=true;let bitmap,timer,expired=false;
        const time=performance.now(),w=image.videoWidth||image.width,h=image.videoHeight||image.height;
        try{
          if(!w||!h)throw new Error("Video frame not ready");
          const scale=Math.min(1,maxEdge/Math.max(w,h));
          const capture=global.createImageBitmap(image,{resizeWidth:Math.max(1,Math.round(w*scale)),resizeHeight:Math.max(1,Math.round(h*scale)),resizeQuality:"low"}).then(value=>{if(expired||closed){value.close();throw new Error("Cancelled frame")}return value});
          bitmap=await Promise.race([capture,new Promise((_,reject)=>{timer=setTimeout(()=>{expired=true;reject(new Error("Frame capture timed out"))},4000)})]);
          clearTimeout(timer);
          const results=[];
          sessions.forEach((session,i)=>session.onResults(value=>{results[i]=value}));
          const done=await Promise.allSettled(sessions.map(session=>session.send({image:bitmap,maxEdge,captureTime:time})));
          if(closed||done.some(x=>x.status==="rejected")||results.length!==3||results.some(r=>r.captureTime!==time)){close();throw new Error("Parallel worker error")}
          const [hands,face,pose]=results;
          callback({...hands,faceLandmarks:face.faceLandmarks,poseLandmarks:pose.poseLandmarks,faceAge:0,poseAge:0,captureTime:time,synchronized:true,modelMs:{...hands.modelMs,...face.modelMs,...pose.modelMs}});
          return performance.now()-time;
        }finally{clearTimeout(timer);bitmap?.close();busy=false}
      }
    };
  }
  async function create({lite=false,signal,prefer="GPU",parallel=true}={}){
    const delegates=prefer==="CPU"?["CPU","GPU"]:["GPU","CPU"];
    const options=(lite?[true]:[false,true]).flatMap(light=>delegates.map(delegate=>[light,delegate]));
    const deadline=performance.now()+36000,errors=[];
    for(const [light,delegate] of options){
      if(signal?.aborted)throw new Error("Cancelled");
      let remaining=deadline-performance.now();if(remaining<1000)break;
      if(!light&&delegate==="CPU"&&parallel&&(global.navigator?.hardwareConcurrency||0)>=8&&(global.navigator?.deviceMemory||4)>=4){
        try{return await parallelSession({signal,timeout:Math.min(8000,remaining)})}catch(e){if(signal?.aborted)throw e;errors.push("Parallel: "+String(e?.message||e));}
        remaining=deadline-performance.now();if(remaining<1000)break;
      }
      try{return await workerSession({lite:light,delegate,signal,timeout:Math.min(12000,remaining)})}
      catch(e){if(signal?.aborted)throw e;errors.push(delegate+": "+String(e?.message||e));}
    }
    if(signal?.aborted)throw new Error("Cancelled");
    throw new Error("Local worker unavailable: "+errors.join("; "));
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
  // Identity-aware, time-based smoothing for rendering only. Raw model input is unchanged.
  function createHandSmoother(){
    let previous=[],last=0;
    const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
    function match(hands,labels,dt){
      const costs=hands.map((hand,i)=>previous.map(track=>{
        const predicted={x:track.raw[0].x+track.vx*Math.min(dt,180),y:track.raw[0].y+track.vy*Math.min(dt,180)};
        const wrist=dist(hand[0],predicted);
        if(wrist>.25)return Infinity;
        const mismatch=labels[i]&&track.label&&labels[i]!==track.label ? .18 : 0;
        const shape=[5,9,13,17].reduce((sum,k)=>sum+Math.abs(dist(hand[k],hand[0])-dist(track.raw[k],track.raw[0])),0)/4;
        return wrist+mismatch+shape*.35;
      }));
      let best=null,bestCost=Infinity;
      function visit(i,used,total,ids){
        if(total>=bestCost)return;
        if(i===hands.length){bestCost=total;best=ids;return}
        visit(i+1,used,total+.20,[...ids,-1]);
        for(let j=0;j<previous.length;j++)if(!used.has(j)&&Number.isFinite(costs[i][j])){
          const next=new Set(used);next.add(j);visit(i+1,next,total+costs[i][j],[...ids,j]);
        }
      }
      visit(0,new Set(),0,[]);return best||hands.map(()=>-1);
    }
    return {reset(){previous=[];last=0},push(hands,now,labels=[]){
      if(!hands.length){this.reset();return []}
      const dt=last?now-last:Infinity,ids=dt>0&&dt<500?match(hands,labels,dt):hands.map(()=>-1);
      const tracks=hands.map((hand,i)=>{
        const old=previous[ids[i]],label=labels[i]||old?.label||"";
        if(!old)return {raw:hand,points:hand.map(p=>({...p})),label,vx:0,vy:0};
        const d=dist(hand[0],old.raw[0]),alpha=Math.min(1,Math.max(.28,1-Math.exp(-dt/85),d*8));
        const points=hand.map((p,k)=>{const q=old.points[k],a=Math.min(1,Math.max(alpha,dist(p,q)*12));return {...p,x:q.x+(p.x-q.x)*a,y:q.y+(p.y-q.y)*a,z:q.z+(p.z-q.z)*a}});
        return {raw:hand,points,label,vx:(hand[0].x-old.raw[0].x)/dt,vy:(hand[0].y-old.raw[0].y)/dt};
      });
      previous=tracks;last=now;return tracks.map(t=>t.points);
    }};
  }
  // Video-driven scheduling: at most one inference per presented frame and no backlog.
  function createFrameScheduler(video,run,allowed=()=>true,onError=()=>{},stats){
    let active=false,handle=null,kind="",running=false,epoch=0,last=-1;
    function schedule(){
      if(!active||handle!==null)return;
      if(typeof video.requestVideoFrameCallback==="function"){kind="video";handle=video.requestVideoFrameCallback(tick)}
      else{kind="raf";handle=global.requestAnimationFrame(tick)}
    }
    function tick(now,meta){
      handle=null;if(!active)return;schedule();
      const time=meta?.mediaTime??video.currentTime;
      stats?.present(meta);
      if(running||!allowed(now)||video.readyState<2||!Number.isFinite(time)||time===last){stats?.skip();return;}
      last=time;running=true;const token=epoch;
      Promise.resolve().then(()=>{if(active&&epoch===token)return run(now,meta)}).catch(error=>{if(epoch===token)onError(error)}).finally(()=>{if(epoch===token)running=false});
    }
    return {start(){if(active)return;active=true;last=-1;schedule()},stop(){active=false;epoch++;running=false;last=-1;if(handle!==null){if(kind==="video")video.cancelVideoFrameCallback?.(handle);else global.cancelAnimationFrame(handle);handle=null}}};
  }
  function createMetrics(limit=120){
    let values=[];
    return {reset(){values=[]},push(ms){if(Number.isFinite(ms)&&ms>=0){values.push(ms);if(values.length>limit)values.shift()}},summary(){if(!values.length)return {count:0,p50:0,p95:0};const sorted=[...values].sort((a,b)=>a-b);const p=q=>sorted[Math.max(0,Math.ceil(sorted.length*q)-1)];return {count:values.length,p50:p(.5),p95:p(.95)}}};
  }
  function createPointSmoother(){
    let prev=[],last=0;
    return {reset(){prev=[];last=0},push(points,now){const dt=now-last;
      if(!points.length||prev.length!==points.length||dt<=0||dt>500){prev=points.map(p=>({...p}));last=now;return prev}
      const base=Math.max(.25,1-Math.exp(-dt/70));
      prev=points.map((p,i)=>{const o=prev[i],a=Math.min(1,Math.max(base,Math.hypot(p.x-o.x,p.y-o.y)*12));return {...p,x:o.x+(p.x-o.x)*a,y:o.y+(p.y-o.y)*a,z:o.z+(p.z-o.z)*a}});
      last=now;return prev;
    }};
  }
  // Recognition ownership is explicit: only the selected source may publish a result.
  function recognitionRoute({mode="auto",cloud=false,cloudReady=false,local=false,manual=false,guided=false,busy=false}={}){
    if(busy)return "none";if(guided)return "guided";if(manual)return "local";
    if(mode==="local")return "local";
    if(mode==="cloud")return cloud&&cloudReady?"cloud":"waiting";
    if(cloud&&cloudReady)return "cloud";
    return local?"local":"static";
  }
  // Bound frame quality independently from the browser's display frame rate.
  function createQualityController(){
    let edge=480,slow=0,fast=0;
    return {reset(){edge=480;slow=0;fast=0},push(ms){
      if(!Number.isFinite(ms)||ms<0)return edge;
      if(ms>145){slow++;fast=0;if(slow>=6){edge=Math.max(384,edge-48);slow=0}}
      else if(ms<65){fast++;slow=0;if(fast>=30){edge=Math.min(640,edge+48);fast=0}}
      else{slow=0;fast=0}
      return edge;
    },get edge(){return edge}};
  }
  // Keep one engine per isolated gesture; brief occlusions do not switch owners.
  function createRecognitionArbiter(){
    let owner="none",absentAt=null,modeBefore="",manualBefore=false,oneSince=null,safeStart=false;
    function reset(){owner="none";absentAt=null;modeBefore="";manualBefore=false;oneSince=null;safeStart=false}
    function select(input){
      const {mode="auto",manual=false,guided=false,busy=false,cloud=false,cloudReady=false,local=false,hands=0,now=0,localPending=false}=input;
      if(mode!==modeBefore||manual!==manualBefore){owner="none";absentAt=null;oneSince=null;}
      modeBefore=mode;manualBefore=manual;
      safeStart=false;const base=recognitionRoute(input);
      if(mode!=="auto"||manual||guided||busy){owner=base;return owner}
      if(owner==="cloud"&&(!cloud||!cloudReady)){owner=local?"local":"static";oneSince=null;return owner}
      if(owner==="none"||owner==="waiting"||owner==="guided"){
        owner=hands>=2&&cloud&&cloudReady?"cloud":local?"local":"static";
      }
      if(hands===0){
        if(absentAt===null)absentAt=now;
        if(now-absentAt>=420)oneSince=null;
      }else{
        const newGesture=absentAt!==null&&now-absentAt>=420;safeStart=newGesture;absentAt=null;
        if(newGesture&&!localPending){owner=hands>=2&&cloud&&cloudReady?"cloud":local?"local":"static";oneSince=null}
        // A cloud gesture cannot handle one hand; wait out a short occlusion before local fallback.
        if(owner==="cloud"&&hands===1){if(oneSince===null)oneSince=now;if(now-oneSince>=250)owner=local?"local":"static";}
        else oneSince=null;
      }
      return owner;
    }
    return {select,reset,get safeStart(){return safeStart}};
  }
  global.SadoVision={create,normalizeResult,draw,createHandSmoother,createFrameScheduler,createMetrics,createPointSmoother,recognitionRoute,createQualityController,createRecognitionArbiter};
})(window);
