/* Pure domain helpers, independently testable. */
(()=>{
 "use strict";
 const object=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
 const normalizeUz=value=>String(value??"").replace(/([oOgG])[‘’ʻʼ]/g,"$1'");
 const cleanText=(value,max=600)=>typeof value==="string"?normalizeUz(value).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,"").trim().slice(0,max):"";
 function parseAI(raw){
  if(typeof raw!=="string"||raw.length>48000)throw new Error("G_PARSE");
  let parsed;try{parsed=JSON.parse(raw.replace(/^\x60{3}(?:json)?\s*|\s*\x60{3}$/g,"").trim())}catch{throw new Error("G_PARSE")}
  if(!object(parsed))throw new Error("G_PARSE");return parsed;
 }
 function validateSigns(value){
  if(!Array.isArray(value))return [];
  return value.filter(s=>object(s)&&typeof s.word==="string"&&s.word.trim().length>0&&s.word.length<=40&&Array.isArray(s.vec)&&s.vec.length===63&&s.vec.every(v=>typeof v==="number"&&Number.isFinite(v)&&Math.abs(v)<=30)&&typeof s.thr==="number"&&s.thr>=.1&&s.thr<=.7).slice(0,20).map(s=>({word:cleanText(s.word,40),vec:s.vec.slice(),thr:s.thr}));
 }
 function validateCalibration(value,defaults){
  if(!object(value))return null;
  const ranges={extStraight:[90,180],extRatio:[1,3],curlStraight:[45,170],curlRatio:[.5,2.5],thumbAway:[.1,2]};
  const result={...defaults};
  for(const [k,[min,max]] of Object.entries(ranges)){if(!Number.isFinite(value[k])||value[k]<min||value[k]>max)return null;result[k]=value[k]}
  return result;
 }
 const validHand=h=>Array.isArray(h)&&h.length===21&&h.every(p=>object(p)&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&(p.z===undefined||Number.isFinite(p.z)));
 const adaptiveDelay=(previous,elapsed)=>Math.max(70,Math.min(300,Math.round(previous*.8+Math.max(80,elapsed*1.2)*.2)));
 function combineSignals(signals){if(typeof AbortSignal.any==="function")return AbortSignal.any(signals);const c=new AbortController();const abort=()=>{for(const s of signals)s.removeEventListener("abort",abort);c.abort()};for(const s of signals){if(s.aborted){abort();break} s.addEventListener("abort",abort,{once:true})}return c.signal;}
 const timeoutSignal=ms=>{if(typeof AbortSignal.timeout==="function")return AbortSignal.timeout(ms);const c=new AbortController();setTimeout(()=>c.abort(),ms);return c.signal;};
 globalThis.SadoCore=Object.freeze({combineSignals,timeoutSignal,normalizeUz,cleanText,parseAI,validateSigns,validateCalibration,validHand,adaptiveDelay});
})();
