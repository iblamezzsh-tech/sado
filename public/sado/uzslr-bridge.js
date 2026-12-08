/* Independently implemented client for the documented UzSLR inference protocol.
   No upstream model weights or implementation are bundled. */
(function(root){
"use strict";
const labels="assalomu_alaykum bahor birga bo'sh bosh_kiyim boshlanishi bozor eshik futbol iltimos internet javob jismoniy_tarbiya karam kartoshka kichik kitob ko'prik likopcha maktab mehmonxona mehribon metro musiqa o'simlik_yog'i o'ynash ochish ot ovqat_tayyorlash oxiri poezd pomidor qidirish qish qo'ziqorin qor qorong'i quyon restoran sariyog' shokolad sovun stakan televizor tosh toza turish yomg'ir yopish yordam_berish".split(" ");
const vocabulary=new Set(labels);
const HOSTED="wss://akkomron-uzslr.hf.space/ws/infer";
const display=s=>s.replaceAll("_"," ").replaceAll("'","‘");
function address(raw){
 try{const u=new URL(raw.trim());const local=["localhost","127.0.0.1","[::1]"].includes(u.hostname);if(u.username||u.password||u.search||u.hash||u.pathname!=="/ws/infer"||!(u.protocol==="wss:"||local&&u.protocol==="ws:"))return null;return u.href}catch{return null}
}
const point=p=>p&&[p.x,p.y,p.z].every(Number.isFinite);
function pack(result){
 const face=result.faceLandmarks||[],pose=result.poseLandmarks||[],hands=result.multiHandLandmarks||[],sides=result.handedness||[];
 const out=new Float32Array(1662);
 function put(points,offset,count,stride){for(let i=0;i<count;i++){const p=points[i];if(!point(p))continue;out[offset+i*stride]=p.x;out[offset+i*stride+1]=p.y;out[offset+i*stride+2]=p.z;if(stride===4)out[offset+i*stride+3]=Number.isFinite(p.visibility)?p.visibility:0}}
 const freshFace=(result.faceAge??Infinity)<1500&&face.length>=468;
 const freshPose=(result.poseAge??Infinity)<1500&&pose.length===33;
 if(freshFace)put(face,0,468,3);if(freshPose)put(pose,1404,33,4);
 let right=hands[sides.indexOf("Right")],left=hands[sides.indexOf("Left")];
 // Reject ambiguous identity instead of guessing from screen position.
 const both=!!((result.handAge??0)<=550&&right?.length===21&&left?.length===21&&right.every(point)&&left.every(point));
 if(both){put(right,1536,21,3);put(left,1599,21,3)}
 return {landmarks:Array.from(out),hasBothHands:both,usable:both};
}
function validResponse(msg){return !!msg&&Number.isInteger(msg.bufferSize)&&msg.bufferSize>=0&&msg.bufferSize<=32&&(typeof msg.inferenceActive==="boolean"||typeof msg.bufferFull==="boolean"&&typeof msg.handsVisible==="boolean")&&(msg.prediction===null||vocabulary.has(msg.prediction))&&(msg.confidence===null||Number.isFinite(msg.confidence)&&msg.confidence>=0&&msg.confidence<=1)}
function prediction(msg,threshold=.85){return (msg?.bufferFull===true||msg?.inferenceActive===true)&&vocabulary.has(msg.prediction)&&Number.isFinite(msg.confidence)&&msg.confidence>=threshold&&msg.confidence<=1?display(msg.prediction):""}
function createGate(){let prev="",count=0;return {reset(){prev="";count=0},push(msg){const candidate=prediction(msg,.80);if(!candidate){prev="";count=0;return ""}count=candidate===prev?count+1:1;prev=candidate;if(count>=2){prev="";count=0;return candidate}return ""}}}
root.SadoUzSLRProtocol={labels,display,address,pack,prediction,validResponse,HOSTED,createGate};
if(typeof document==="undefined")return;
const $=id=>document.getElementById(id);
let socket=null,timer=null,pending=false,request=null,epoch=0,latched=false,neutral=0,needsNeutral=false,lastSend=0,latestBoth=false,latestHandsAt=0,gestureEpoch=0,previousWrists=null,neutralSince=0;
const gate=createGate();let retryAt=0,manualStop=false,failures=0;
function status(s){root.sadoLiveStatus?.(s);const el=$("uzslrStatus");if(el&&el.textContent!==s)el.textContent=s;const summary=$("uzslrSummaryState");if(summary)summary.textContent=socket?.readyState===1?"Model ulangan":socket?"Ulanmoqda":"Model ulanmagan"}
function stop(message="Model ulanmagan. Shaxsiy ishoralar mavjud bo‘lsa, mahalliy tanish ishlaydi."){
 epoch++;retryAt=performance.now()+Math.min(30000,2500*2**Math.min(failures,4));clearTimeout(timer);timer=null;pending=false;request=null;latched=false;neutral=0;needsNeutral=false;lastSend=0;latestBoth=false;latestHandsAt=0;gestureEpoch++;previousWrists=null;neutralSince=0;gate.reset();root.sadoLivePrediction?.("",null);root.sadoCloudCandidate?.("");
 const old=socket;socket=null;if(old){old.onopen=old.onmessage=old.onerror=old.onclose=null;try{old.close()}catch{}}
 if($("uzslrConnect")){$("uzslrConnect").disabled=false;$("uzslrDisconnect").disabled=true;status(message)}
}
function failed(message){failures++;stop(message)}
function requireNeutral(){gestureEpoch++;needsNeutral=true;latched=false;neutral=0;neutralSince=0;previousWrists=null;gate.reset();root.sadoLivePrediction?.("",null);root.sadoCloudCandidate?.("");status("Qo‘llarni qisqa muddat tushiring — yangi tanish sessiyasi.");}
function connect(){
 if(socket)return;
 manualStop=false;
 if(!$("uzslrConsent").checked){status("Avval koordinatalarni serverga yuborishga rozilik bering.");return}
 const url=address($("uzslrEndpoint").value);if(!url){status("Model serverining xavfsiz wss://…/ws/infer manzilini kiriting.");return}
 if(!root.sadoUzSLRCameraReady?.()){status("Avval kamerani va to‘liq kuzatuv rejimini yoqing.");return}
 stop("UzSLR serveriga ulanmoqda…");
 const generation=epoch;
 try{
  const s=new WebSocket(url);socket=s;$("uzslrConnect").disabled=true;$("uzslrDisconnect").disabled=false;
  timer=setTimeout(()=>{if(generation===epoch)failed("Server javob bermadi. Qayta ulanishni sinang.")},20000);
  s.onopen=()=>{if(generation!==epoch)return;clearTimeout(timer);timer=null;status("Ulandi. Ikkala qo‘l bilan ishorani bajaring.")};
  s.onerror=()=>{if(generation===epoch)failed("Ulanish xatosi. Server manzili va ruxsatini tekshiring.")};
  s.onclose=()=>{if(generation===epoch)failed("Server bilan aloqa uzildi.")};
  s.onmessage=event=>{
   if(generation!==epoch||!pending||!request)return;
   clearTimeout(timer);timer=null;pending=false;const sent=request;request=null;
   let msg;try{if(typeof event.data!=="string"||event.data.length>8192)throw Error();msg=JSON.parse(event.data)}catch{stop("Server javobi noto‘g‘ri.");return}
   if(!validResponse(msg)){failed("UzSLR protokoliga mos kelmadi.");return}
   failures=0;if(!root.sadoUzSLRCameraReady?.()||sent.gestureEpoch!==gestureEpoch||performance.now()-sent.at>1500){gate.reset();return;}
   if(!sent.both){if(++neutral>=6&&neutralSince&&performance.now()-neutralSince>=420){root.sadoLivePrediction?.("",null);latched=false;needsNeutral=false;gate.reset();status("UzSLR tayyor. Ikkala qo‘l bilan ishorani bajaring.")}return}
   neutral=0;if(root.sadoRecognitionOwner?.()!=="cloud"||needsNeutral||latched||!sent.usable||!latestBoth||sent.gestureEpoch!==gestureEpoch||performance.now()-sent.at>1500||performance.now()-latestHandsAt>1500){gate.reset();return;}
   if(msg.prediction!==null&&Number.isFinite(msg.confidence))root.sadoLivePrediction?.(display(msg.prediction),msg.confidence);else root.sadoLivePrediction?.("",null);const word=gate.push(msg);if(word){
    latched=true;
    if($("sequenceAuto")?.checked)root.sadoSequenceWrite?.(word);else root.sadoCloudCandidate?.(word);
    status("UzSLR taxmini: "+word+". Matnni tekshiring.")
   }else if(msg.bufferFull||msg.prediction!==null)status("Ishora ishonchli aniqlanmadi. Qayta urinib ko‘ring.");
   else status("UzSLR tahlili: "+msg.bufferSize+" / 32 kadr · ishorani davom ettiring");
  };
 }catch{stop("Serverga ulanib bo‘lmadi.")}
}
function feed(result,neutralOnly=false){
 if(!socket||socket.readyState!==1)return false;
 if(!$("uzslrConsent").checked){stop("Ulanish to‘xtatildi.");return false}
 if((!neutralOnly&&root.sadoRecognitionOwner?.()!=="cloud")||!root.sadoUzSLRCameraReady?.())return true;
 if(result.updated!=="hands")return true;
 const data=pack(neutralOnly?{}:result);const now=performance.now();
 if(latestBoth!==data.hasBothHands){gestureEpoch++;neutral=0;gate.reset();}
 if(data.hasBothHands){neutralSince=0;const wrists=["Left","Right"].map(side=>result.multiHandLandmarks[result.handedness.indexOf(side)][0]);if(previousWrists&&wrists.some((p,i)=>Math.hypot(p.x-previousWrists[i].x,p.y-previousWrists[i].y)>.30)){gestureEpoch++;gate.reset();root.sadoLivePrediction?.("",null);}previousWrists=wrists;}else{previousWrists=null;if(!neutralSince)neutralSince=now;}
 latestBoth=data.hasBothHands;latestHandsAt=now;
 if(!latestBoth){gate.reset();root.sadoLivePrediction?.("",null);}
 if(pending||performance.now()-lastSend<45)return true;
 // Upstream supports zero-filled missing face/pose groups. Never fabricate landmarks.
 if(!data.hasBothHands){data.landmarks.fill(0);if(!neutralOnly)status("UzSLR: ikkala qo‘lni kameraga ko‘rsating.")}
 if(needsNeutral&&data.hasBothHands){status("Qo‘llarni qisqa muddat tushiring.");return true;}
 if(latched&&data.hasBothHands)return true;
 if(socket.bufferedAmount>32768)return true;
 const both=data.hasBothHands;pending=true;request={both,usable:data.usable,gestureEpoch,at:Math.min(performance.now(),result.captureTime??performance.now())};lastSend=performance.now();const generation=epoch;
 try{socket.send(JSON.stringify({landmarks:data.landmarks,hasBothHands:both}));timer=setTimeout(()=>{if(generation===epoch)failed("Model javobi kechikdi. Qayta ulaning.")},5000)}catch{stop("Ma’lumot yuborilmadi.")}
 return true;
}
root.SadoUzSLR={feed,feedNeutral:result=>feed(result,true),stop,requireNeutral,ready:()=>socket?.readyState===1,active:()=>!!socket,ensure(){if(!manualStop&&performance.now()>=retryAt&&$("uzslrConsent")?.checked&&!socket&&root.sadoUzSLRCameraReady?.())connect()},init(){
 const list=$("uzslrVocabulary");if(!list)return;
 for(const label of labels){const item=document.createElement("span");item.textContent=display(label);list.append(item)}
 $("uzslrEndpoint").addEventListener("input",()=>{if(socket)stop("Server manzili o‘zgardi.");$("uzslrConsent").checked=false});$("uzslrConnect").addEventListener("click",connect);$("uzslrDisconnect").addEventListener("click",()=>{manualStop=true;stop("Model uzildi.")});$("uzslrConsent").addEventListener("change",()=>{if(!$("uzslrConsent").checked)stop("Rozilik bekor qilindi.");else connect()});
}};
})(typeof self!=="undefined"?self:window);
