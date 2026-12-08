const isObject=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==="object"&&!Array.isArray(v);
const text=(v:unknown,max:number):v is string=>typeof v==="string"&&v.trim().length>0&&v.length<=max;
export function validateJSON(path:string[],value:unknown):boolean{
 if(!isObject(value))return false;
 if(path[0]==="mux"&&path[1]==="tts")return Object.keys(value).every(k=>["text","speaker"].includes(k))&&text(value.text,6000)&&(value.speaker===undefined||text(value.speaker,80)||typeof value.speaker==="number"&&Number.isSafeInteger(value.speaker)&&value.speaker>=0);
 if(path[0]!=="gemini"||Object.keys(value).some(k=>!["contents","generationConfig"].includes(k)))return false;
 const contents=value.contents;
 if(!Array.isArray(contents)||contents.length!==1||!isObject(contents[0]))return false;
 const parts=contents[0].parts;if(!Array.isArray(parts)||parts.length<1||parts.length>3)return false;
 let images=0;
 for(const part of parts){
  if(!isObject(part)||Object.keys(part).length!==1)return false;
  if(text(part.text,24000))continue;
  const inline=part.inline_data;if(!isObject(inline)||inline.mime_type!=="image/jpeg"||!text(inline.data,1600000)||!/^[A-Za-z0-9+/]+={0,2}$/.test(inline.data)||++images>1)return false;
 }
 const gc=value.generationConfig;if(!isObject(gc)||Object.keys(gc).some(k=>!["temperature","maxOutputTokens","responseMimeType","thinkingConfig"].includes(k)))return false;
 if(typeof gc.maxOutputTokens!=="number"||!Number.isInteger(gc.maxOutputTokens)||gc.maxOutputTokens<1||gc.maxOutputTokens>800)return false;
 if(gc.temperature!==undefined&&(typeof gc.temperature!=="number"||!Number.isFinite(gc.temperature)||gc.temperature<0||gc.temperature>1))return false;
 if(gc.responseMimeType!==undefined&&gc.responseMimeType!=="application/json")return false;
 if(gc.thinkingConfig!==undefined){const t=gc.thinkingConfig;if(!isObject(t)||Object.keys(t).length!==1||!(t.thinkingLevel==="low"||t.thinkingBudget===0))return false;}
 return true;
}
export async function validateBody(path:string[],ct:string,body:Uint8Array):Promise<boolean>{
 try{
 if(path[0]==="mux"&&path[1]==="stt"){
  if(!ct.startsWith("multipart/form-data;"))return false;
  const data=await new Response(Buffer.from(body),{headers:{"Content-Type":ct}}).formData();
  const entries=[...data.entries()],audio=data.get("audio");
  if(entries.length!==1||!audio||typeof audio==="string"||audio.size<44||audio.size>2*1024*1024)return false;
  const bytes=new Uint8Array(await audio.slice(0,12).arrayBuffer());
  return Buffer.from(bytes.subarray(0,4)).toString()==="RIFF"&&Buffer.from(bytes.subarray(8,12)).toString()==="WAVE";
 }
 return ct.split(";")[0].trim()==="application/json"&&validateJSON(path,JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(body)));
 }catch{return false;}
}
