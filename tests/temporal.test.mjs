import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const c=vm.createContext({});
for(const name of ["temporal","vision","tracking"])vm.runInContext(fs.readFileSync("public/sado/"+name+".js","utf8"),c);
const {MotionWindow,analyzeMotion,customMatch}=c.SadoTemporal;
test("motion resampling is robust to common frame rates and rejects gaps",()=>{
 for(const interval of [40,100,200]){
  const points=[];for(let t=0;t<=1500;t+=interval)points.push({t,x:.5+.12*Math.sin(2*Math.PI*t/500),y:.5});
  assert.equal(analyzeMotion(points,.1).kind,"wave");
 }
 const m=new MotionWindow();m.push({x:.4,y:.4},0);m.push({x:.5,y:.4},500);assert.equal(m.points.length,1);
 const points=[0,100,200,900,1000,1100].map(t=>({t,x:.3,y:.3}));assert.equal(analyzeMotion(points,.1).kind,null);
});
test("ambiguous personal templates are rejected rather than replaced with a different word",()=>{
 const d=(a,b)=>Math.abs(a[0]-b[0]),signs=[{word:"a",vec:[0],thr:.5},{word:"b",vec:[.1],thr:.5}];
 assert.equal(customMatch([.05],signs,d).ambiguous,true);assert.equal(customMatch([.05],signs,d).word,"");
 assert.equal(customMatch([0],[signs[0]],d).word,"a");
});
test("geometry accounts for frame aspect ratio; clipped hands cannot produce candidates",()=>{
 const lm=Array.from({length:21},(_,i)=>({x:.3+(i%4)*.02,y:.2+i*.02,z:0}));
 const normalized=lm.map(p=>({...p,x:p.x/2,z:p.z/2}));
 const cal={extStraight:150,extRatio:1.5,curlStraight:120,curlRatio:1.3,thumbAway:.62};
 const a=c.SadoVision.analyzeHand(lm,cal,1),b=c.SadoVision.analyzeHand(normalized,cal,2);
 assert.ok(Math.abs(a.scale-b.scale)<1e-9);assert.equal(a.extCount,b.extCount);
 assert.equal(c.SadoTracking.usableHand(lm),true);lm[20].x=1.2;assert.equal(c.SadoTracking.usableHand(lm),false);
});
