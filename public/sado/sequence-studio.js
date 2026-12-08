/* Sado sequence studio. Only feature vectors; no raw video is stored. */
(function(){
"use strict";
const $=id=>document.getElementById(id),engine=window.SadoSequence,key="sado_sequence_v1";
let library=[],draft=[],capture=null,timer=null,analysis=null,epoch=0,trainLabel="",suggestion="",analysisTimer=null,analysisKind="";
let stream=engine.createStream(),workerPool=null,queue=[];
const automatic=() => !!$("sequenceAuto")?.checked;
function autoActive(){return automatic()&&library.length>0&&!draft.length}
function manualActive(){return !!capture||!!suggestion||!!analysis&&analysisKind!=="auto"}
function resetStream(){stream=$( "sequenceMotion")?.checked?engine.createMotionStream():engine.createStream();stream.reset(true)}
function drain(){if(analysis||!queue.length)return;const item=queue.shift();if(performance.now()-item.at<=3500&&window.sadoRecognitionOwner?.()==="local")evaluate("auto",{clip:item.clip,classes:library});else drain();}
function announce(message){const el=$("sequenceStatus");if(el.textContent!==message)el.textContent=message}
function render(){
 $("sequenceCount").textContent=library.length+" / "+engine.MAX_CLASSES;
 $("sequenceProgress").textContent=draft.length+" / 3";
 $("sequenceRecord").disabled=!!capture||!!analysis||draft.length>=3;
 $("sequenceRead").disabled=!!capture||!!analysis||library.length===0;
 $("sequenceFinish").disabled=!capture;
 $("sequenceSave").disabled=!!capture||!!analysis||draft.length!==3;
 $("sequenceCancel").disabled=!capture&&!analysis&&!draft.length&&!suggestion;
 $("sequenceLabel").disabled=!!capture||!!analysis||draft.length>0;
 $("sequenceAutoState").textContent=automatic()?(library.length?"Avtomatik yozish yoqilgan":"Avtomatik · namuna kerak"):"Qo‘lda tasdiqlash";
 const list=$("sequenceLibrary");list.replaceChildren();
 for(const item of library){const row=document.createElement("div"),name=document.createElement("span"),del=document.createElement("button");name.textContent=item.label;del.type="button";del.className="chip-action";del.textContent="O‘chirish";del.disabled=!!capture||!!analysis;del.addEventListener("click",()=>{library=library.filter(x=>x!==item);resetStream();persist();render();announce("Ishora o‘chirildi.")});row.append(name,del);list.append(row)}
}
function persist(){try{if($("sequencePersist").checked)localStorage.setItem(key,JSON.stringify(library));else localStorage.removeItem(key);return true}catch{return false}}
function halt(message="",clearDraft=true){epoch++;clearTimeout(timer);clearTimeout(analysisTimer);analysisTimer=null;timer=null;capture=null;workerPool?.terminate();workerPool=null;analysis=null;queue=[];analysisKind="";suggestion="";resetStream();if(clearDraft){draft=[];trainLabel=""}if(message)announce(message);render()}
function start(kind){
 if(capture||analysis)return;
 if(!window.sadoSequenceCameraReady?.()){announce("Avval kamerani va kuzatuv modelini yoqing.");return}
 if(kind==="train"){
  const label=$("sequenceLabel").value.replace(/[<>&"`]/g,"").trim().slice(0,40);
  if(!label){announce("Ishoraning so‘z yoki iborasini kiriting.");return}
  if(!draft.length){trainLabel=label;if(library.length>=engine.MAX_CLASSES&&!library.some(c=>c.label.toLowerCase()===label.toLowerCase())){announce("15 ta ishora chegarasiga yetdingiz.");return}}
 }else if(!library.length){announce("Avval ishorani uch marta o‘rgating.");return}
 suggestion="";resetStream();window.sadoSequenceCandidate?.("");
 const startAt=performance.now()+1200;
 capture={kind,startAt,frames:[],aspect:1};
 announce("Tayyorlaning… 1 soniyadan keyin ishorani bajaring.");render();
 timer=setTimeout(finish,7200);
}
function feed(result,aspect){
 if(!capture){
  if(!autoActive())return false;
  if(suggestion||analysis&&analysisKind!=="auto")return true;
  if(result.updated!=="hands"||!window.sadoSequenceCameraReady?.())return true;
  const clip=stream.push(engine.frame(result,result.captureTime??performance.now(),aspect));
  if(clip){if(analysis){if(queue.length<3)queue.push({clip,at:performance.now()});else announce("Tahlil band. Keyingi ishorani sekinroq ko‘rsating.");}else evaluate("auto",{clip,classes:library});}
  return true;
 }
 const now=performance.now();if((result.captureTime??now)<capture.startAt)return true;
 if(result.updated==="hands"&&capture.frames.length<engine.MAX_SAMPLES){
  const frame=engine.frame(result,result.captureTime??now,aspect);capture.frames.push(frame);
  if(capture.frames.length%3===1)announce((capture.kind==="train"?"Namuna "+(draft.length+1)+"/3":"Ishora tahlili")+" · "+capture.frames.length+" kadr · Tugagach «Yakunlash»ni bosing.");
 }
 return true;
}
function evaluate(type,payload){
 const token=++epoch;analysisKind=type;
 try{const worker=workerPool||(workerPool=new Worker("/sado/sequence-worker.js"));analysis=worker;render();announce("Harakat ketma-ketligi tekshirilmoqda…");
 analysisTimer=setTimeout(()=>{if(token===epoch){halt("Tahlil vaqti tugadi. Ishorani qayta ko‘rsating.",false)}},5000);
 worker.onmessage=({data:result})=>{if(token!==epoch)return;clearTimeout(analysisTimer);analysisTimer=null;analysis=null;analysisKind="";
  if(type==="train"){if(result.error){draft=[];trainLabel="";announce("Namunalar yetarlicha o‘xshash emas. Uchalasini qaytadan, bir xil ishora bilan yozing.")}else{library=library.filter(c=>c.label.toLowerCase()!==result.label.toLowerCase());library.push(result);draft=[];trainLabel="";resetStream();announce(persist()?"Ishora o‘rgatildi. Endi yangi namuna bilan sinang.":"Ishora sessiyada o‘rgatildi; saqlash muvaffaqiyatsiz.")}}
  else if(type==="auto"){if(result.label&&automatic()&&window.sadoSequenceCameraReady?.()&&window.sadoRecognitionOwner?.()==="local"){window.sadoSequenceWrite?.(result.label);announce("Avtomatik yozildi: "+result.label+". Keyingi ishorani ko‘rsating.")}else announce("Ishora aniq tanilmadi. Qayta ko‘rsating.");}
  else if(result.label){suggestion=result.label;window.sadoSequenceCandidate?.(result.label);announce("Mos namuna: "+result.label+". Natijani tekshirib tasdiqlang.")}
  else announce(result.reason==="ambiguous"?"Ishoralar bir-biriga juda o‘xshash. Qayta ko‘rsating.":result.reason==="quality"?"Kadrlar yetarli emas. Qayta urinib ko‘ring.":"Noma’lum ishora. Taxminiy tarjima berilmadi.");
  render();drain();
 };
 worker.onerror=()=>{if(token===epoch){clearTimeout(analysisTimer);analysisTimer=null;worker.terminate();workerPool=null;analysis=null;queue=[];analysisKind="";announce("Tahlil xatosi. Qayta urinib ko‘ring.");render()}};
 worker.postMessage({type,...payload});
 }catch{clearTimeout(analysisTimer);analysisTimer=null;workerPool?.terminate();workerPool=null;analysis=null;queue=[];analysisKind="";announce("Tahlil worker’i mavjud emas.");render()}
}
function finish(){
 if(!capture)return;
 const item=capture;clearTimeout(timer);timer=null;capture=null;
 if(!engine.quality(item.frames)){announce("Yetarli aniq kadr yo‘q. Kamida 8 kadr kerak; qo‘llarni kadrda ushlab, sekinroq va to‘liq takrorlang.");render();return}
 if(item.kind==="train"){draft.push(item.frames);announce(draft.length===3?"3 ta namuna tayyor. «O‘rgatish»ni bosing.":"Namuna qabul qilindi. Keyingi takrorni yozing.");render()}
 else evaluate("recognize",{clip:item.frames,classes:library});
}
window.SadoSequenceStudio={feed,active:()=>!!capture||!!analysis||!!suggestion,stop:()=>halt("",true),interrupt:()=>halt("Kuzatuv uzildi. Tugallangan namunalar saqlandi.",false),resetAutomatic(){if(!capture){halt("",false)}},autoActive,manualActive,armAfterNeutral(){if(!capture&&!analysis&&!suggestion)stream.reset(false)},autoPending:()=>analysisKind==="auto"||queue.length>0,accepted(){suggestion="";resetStream();render()},init(){
 if(!$("sequenceRecord"))return;
 try{library=engine.sanitize(JSON.parse(localStorage.getItem(key)||"[]"));$("sequencePersist").checked=library.length>0}catch{library=[]}
 resetStream();$("sequenceMotion")?.addEventListener("change",()=>{halt("Ishorani ajratish rejimi o‘zgardi.",false);window.sadoResetGesture?.()});$("sequenceAuto").addEventListener("change",()=>{window.sadoSequenceCandidate?.("");halt(automatic()?"Avtomatik yozish yoqildi. Qo‘llarni tushirib, ishorani ko‘rsating.":"Avtomatik yozish o‘chirildi.");window.sadoResetGesture?.()});
 $("sequenceRecord").addEventListener("click",()=>start("train"));$("sequenceRead").addEventListener("click",()=>start("read"));$("sequenceFinish").addEventListener("click",finish);$("sequenceSave").addEventListener("click",()=>{if(draft.length===3)evaluate("train",{label:trainLabel,clips:draft})});$("sequenceCancel").addEventListener("click",()=>{window.sadoSequenceCandidate?.("");halt("Bekor qilindi.")});$("sequencePersist").addEventListener("change",()=>{announce(persist()?($("sequencePersist").checked?"Faqat belgilangan ishora xususiyatlari shu brauzerda saqlanadi.":"Doimiy saqlangan namunalar o‘chirildi; joriy sessiya saqlanadi."):"Saqlash xatosi.");render()});render()
}};
})();
