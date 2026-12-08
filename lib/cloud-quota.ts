import {createHash} from "node:crypto";
const limits=new Map<string,{count:number;until:number}>();
const budget=()=>{const n=Number(process.env.SADO_CLOUD_DAILY_REQUESTS||300);return Number.isSafeInteger(n)&&n>=1&&n<=100000?n:300};
const configured=()=>!!(process.env.SADO_REDIS_REST_URL&&process.env.SADO_REDIS_REST_TOKEN);
export function quotaReady(){return configured()||process.env.VERCEL_ENV!=="production";}
export function reserveLocal(a:string,b:string,max:number,now=Date.now()){
 for(const [k,v] of limits)if(v.until<=now)limits.delete(k);
 const ip=limits.get(a),day=limits.get(b);
 if((ip?.count||0)>=12||(day?.count||0)>=max||limits.size+Number(!ip)+Number(!day)>10000)return false;
 limits.set(a,{count:(ip?.count||0)+1,until:ip?.until??now+120000});
 limits.set(b,{count:(day?.count||0)+1,until:day?.until??now+172800000});
 return true;
}
// Both counters are checked atomically before charging either.
const script="local a=tonumber(redis.call('GET',KEYS[1]) or '0'); local b=tonumber(redis.call('GET',KEYS[2]) or '0'); if a>=12 or b>=tonumber(ARGV[1]) then return 0 end; a=redis.call('INCR',KEYS[1]); if a==1 then redis.call('EXPIRE',KEYS[1],120) end; b=redis.call('INCR',KEYS[2]); if b==1 then redis.call('EXPIRE',KEYS[2],172800) end; return 1";
export async function checkQuota(req:Request):Promise<"allow"|"limit"|"unavailable">{
 const ip=req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()||"shared";
 const hash=createHash("sha256").update(ip).digest("hex");
 const minute=Math.floor(Date.now()/60000),day=Math.floor(Date.now()/86400000);
 const namespace=process.env.VERCEL_ENV||"development";
 const a="sado:"+namespace+":ip:"+hash+":"+minute,b="sado:"+namespace+":day:"+day;
 if(!configured())return quotaReady()?(reserveLocal(a,b,budget())?"allow":"limit"):"unavailable";
 try{
  const url=new URL(process.env.SADO_REDIS_REST_URL!);if(url.protocol!=="https:")return "unavailable";
  const res=await fetch(url,{method:"POST",headers:{"Authorization":"Bearer "+process.env.SADO_REDIS_REST_TOKEN,"Content-Type":"application/json"},body:JSON.stringify(["EVAL",script,"2",a,b,String(budget())]),signal:AbortSignal.any([req.signal,AbortSignal.timeout(2500)]),cache:"no-store",redirect:"error"});
  if(!res.ok)return "unavailable";const data=await res.json();return data.result===1?"allow":data.result===0?"limit":"unavailable";
 }catch{return "unavailable";}
}
