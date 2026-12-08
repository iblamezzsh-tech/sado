import {allowedOrigin,boundedBody,boundedStream,modelNames,target} from "../../../../lib/cloud-policy";
import {validateBody} from "../../../../lib/cloud-validation";
import {checkQuota,quotaReady} from "../../../../lib/cloud-quota";
export const runtime="nodejs";
export const dynamic="force-dynamic";
type Context={params:Promise<{path:string[]}>};
const enabled=()=>process.env.SADO_ENABLE_CLOUD==="true"&&quotaReady();
const reply=(body:object,status=200,extra:Record<string,string>={})=>Response.json(body,{status,headers:{"Cache-Control":"no-store",...extra}});
export async function GET(_req:Request,{params}:Context){
 const {path}=await params;
 if(path.join("/")==="status")return reply({gemini:enabled()&&!!process.env.GEMINI_API_KEY,mux:enabled()&&!!process.env.MUXLISA_API_KEY});
 if(path.join("/")==="gemini/models"&&enabled()&&process.env.GEMINI_API_KEY)return reply({models:modelNames().map(n=>({name:"models/"+n,supportedGenerationMethods:["generateContent"]}))});
 return reply({error:"Not available"},404);
}
export async function POST(req:Request,{params}:Context){
 if(!enabled())return reply({error:"Cloud disabled"},503);
 if(!allowedOrigin(req)||req.headers.get("x-sado-consent")!=="1")return reply({error:"Origin or consent rejected"},403);
 const {path}=await params,dest=target(path,"POST");
 if(!dest)return reply({error:"Unknown operation"},404);
 const key=dest.kind==="gemini"?process.env.GEMINI_API_KEY:process.env.MUXLISA_API_KEY;
 if(!key)return reply({error:"Service unavailable"},503);
 const ct=req.headers.get("content-type")||"";
 if(!ct.startsWith("application/json")&&!(path[1]==="stt"&&ct.startsWith("multipart/form-data;")))return reply({error:"Unsupported body"},415);
 let body:Uint8Array;
 try{body=await boundedBody(req)}catch{return reply({error:"Invalid or oversized body"},413)}
 if(!await validateBody(path,ct,body))return reply({error:"Invalid request schema"},400);
 const quota=await checkQuota(req);
 if(quota==="unavailable")return reply({error:"Quota service unavailable"},503);
 if(quota==="limit")return reply({error:"Too many requests"},429,{"Retry-After":"60"});
 try{
  const signal=AbortSignal.any([req.signal,AbortSignal.timeout(25000)]);
  const upstream=await fetch(dest.url,{method:"POST",headers:{"Content-Type":ct,[dest.kind==="gemini"?"x-goog-api-key":"x-api-key"]:key},body:Buffer.from(body),redirect:"error",signal,cache:"no-store"});
  if(!upstream.ok){void upstream.body?.cancel().catch(()=>{});return reply({error:{message:"Upstream request failed",status:String(upstream.status)}},upstream.status);}
  const type=(upstream.headers.get("content-type")||"").split(";")[0].trim().toLowerCase();
  const tts=dest.kind==="mux"&&path[1]==="tts",json=type==="application/json"||type.endsWith("+json");
  if(!json&&!(tts&&(/^audio\/[a-z0-9.+-]+$/.test(type)||type==="application/octet-stream"))){void upstream.body?.cancel().catch(()=>{});return reply({error:"Unexpected upstream response type"},502);}
  const max=tts?8*1024*1024:1024*1024;
  const size=Number(upstream.headers.get("content-length")||0);
  if(size>max){void upstream.body?.cancel().catch(()=>{});return reply({error:"Upstream response too large"},502)}
  const bytes=await boundedStream(upstream.body,max,signal);
  if(json){const data=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));if(!data||typeof data!=="object"||Array.isArray(data))return reply({error:"Invalid upstream JSON"},502);return reply(data,upstream.status);}
  return new Response(Buffer.from(bytes),{status:upstream.status,headers:{"Content-Type":type,"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
 }catch{return reply({error:"Upstream unavailable"},502);}
}
