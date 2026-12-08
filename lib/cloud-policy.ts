export const MAX_BODY=8*1024*1024;
export const modelNames=()=> (process.env.SADO_GEMINI_MODELS||"gemini-2.5-flash,gemini-2.5-flash-lite").split(",").map(s=>s.trim()).filter(s=>/^gemini-[a-z0-9.-]+$/.test(s));
export function target(path:string[],method:string){if(path[0]==="gemini"&&path.length===3&&path[1]==="models"&&method==="POST"){const name=path[2].replace(/:generateContent$/,"");if(path[2]===name+":generateContent"&&modelNames().includes(name))return {url:"https://generativelanguage.googleapis.com/v1beta/models/"+name+":generateContent",kind:"gemini" as const};}if(path[0]==="mux"&&path.length===2&&method==="POST"&&["tts","stt"].includes(path[1]))return {url:"https://service.muxlisa.uz/api/v2/"+path[1],kind:"mux" as const};return null;}
export function allowedOrigin(req:Request){const origin=req.headers.get("origin");return !!origin&&origin===new URL(req.url).origin;}

export async function boundedStream(stream:ReadableStream<Uint8Array>|null,max:number,signal?:AbortSignal){
 if(!stream)throw new Error("empty");
 const reader=stream.getReader(),chunks:Uint8Array[]=[];let total=0;
 const cancel=()=>{void reader.cancel().catch(()=>{})};
 try{
  if(signal?.aborted){cancel();throw Error("aborted")}
  signal?.addEventListener("abort",cancel,{once:true});
  while(true){const {done,value}=await reader.read();if(signal?.aborted)throw Error("aborted");if(done)break;total+=value.byteLength;if(total>max){cancel();throw Error("size")}chunks.push(value);}
  if(!total)throw Error("empty");
  const output=new Uint8Array(total);let pos=0;for(const chunk of chunks){output.set(chunk,pos);pos+=chunk.byteLength;}return output;
 }finally{signal?.removeEventListener("abort",cancel);reader.releaseLock();}
}
export async function boundedBody(req:Request){const size=req.headers.get("content-length");if(size&&(!/^\d+$/.test(size)||Number(size)>MAX_BODY))throw Error("size");return boundedStream(req.body,MAX_BODY,AbortSignal.any([req.signal,AbortSignal.timeout(10000)]));}
