import {createHash} from "node:crypto";
const limits=new Map<string,{count:number,until:number}>();
const budget=()=>{const n=Number(process.env.SADO_CLOUD_DAILY_REQUESTS||300);return Number.isSafeInteger(n)&&n>=1&&n<=100000?n:300};
const configured=()=>!!(process.env.SADO_REDIS_REST_URL&&process.env.SADO_REDIS_REST_TOKEN);
export function quotaReady(){return configured()||process.env.VERCEL_ENV!=="production";}
function local(key:string,max:number,ttl:number){
 const now=Date.now();for(const [k,v] of limits)if(v.until<=now)limits.delete(k);
 const prior=limits.get(key);if(prior){prior.count++;return prior.count<=max;}
 if(limits.size>=10000)return false;limits.set(key,{count:1,until:now+ttl});return true;
}
const script="local a=redis.call('INCR',KEYS[1]); if a==1 then redis.call('EXPIRE',KEYS[1],60) end; local b=redis.call('INCR',KEYS[2]); if b==1 then redis.call('EXPIRE',KEYS[2],172800) end; if a>12 or b>tonumber(ARGV[1]) then return 0 end; return 1";
export async function checkQuota(req:Request):Promise<"allow"|"limit"|"unavailable">{
 const ip=req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()||"shared";
 const hash=createHash("sha256").update(ip).digest("hex");
 const minute=Math.floor(Date.now()/60000),day=Math.floor(Date.now()/86400000);
 const namespace=process.env.VERCEL_ENV||"development";
 const a="sado:"+namespace+":ip:"+hash+":"+minute,b="sado:"+namespace+":day:"+day;
 if(!configured())return quotaReady()?(local(a,12,120000)&&local(b,budget(),172800000)?"allow":"limit"):"unavailable";
 try{
  const url=new URL(process.env.SADO_REDIS_REST_URL!);if(url.protocol!=="https:")return "unavailable";
  const res=await fetch(url,{method:"POST",headers:{"Authorization":"Bearer "+process.env.SADO_REDIS_REST_TOKEN,"Content-Type":"application/json"},body:JSON.stringify(["EVAL",script,"2",a,b,String(budget())]),signal:AbortSignal.timeout(2500),cache:"no-store",redirect:"error"});
  if(!res.ok)return "unavailable";const data=await res.json();return data.result===1?"allow":data.result===0?"limit":"unavailable";
 }catch{return "unavailable";}
}
