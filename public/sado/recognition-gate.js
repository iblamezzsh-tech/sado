/* Time-based evidence gate. Stability is not a model confidence score. */
(()=>{
"use strict";
class RecognitionGate{
 constructor({maxGap=420,minSamples=4}={}){this.maxGap=maxGap;this.minSamples=minSamples;this.reset()}
 reset(){this.label="";this.first=0;this.last=-Infinity;this.samples=0;this.emitted=false}
 update(label,now,holdMs=900){
  if(!Number.isFinite(now)||now<=this.last)return {label:"",progress:0,ready:false,duplicate:true};
  if(typeof label!=="string"||!label||label==="Erkin qo'l ishorasi"){this.reset();this.last=now;return {label:"",progress:0,ready:false}}
  if(label!==this.label||now-this.last>this.maxGap){this.reset();this.label=label;this.first=now}
  this.last=now;this.samples++;
  const duration=Math.max(300,Math.min(2000,Number(holdMs)||900)),progress=Math.min(1,(now-this.first)/duration,this.samples/this.minSamples);
  const stable=progress>=1,ready=stable&&!this.emitted;if(ready)this.emitted=true;
  return {label,progress,ready,stable,samples:this.samples};
 }
}
globalThis.SadoRecognitionGate=Object.freeze({RecognitionGate});
})();
