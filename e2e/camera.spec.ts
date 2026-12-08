import {test,expect} from "@playwright/test";
test("camera session opens with synthetic video, renders landmarks and stops tracks on navigation",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.route("https://cdn.jsdelivr.net/**",r=>r.abort());
 await page.addInitScript(()=>{
   const root=window as unknown as {cameraFixture?:{track:MediaStreamTrack;timer:number};Worker:typeof Worker};
   const Native=window.Worker;
   class VisionFixture {
     onmessage:((event:{data:unknown})=>void)|null=null;
     private closed=false;
     postMessage(message:{type:string;id:number;time:number;image?:ImageBitmap}){
       if(message.type==="init"){queueMicrotask(()=>{if(!this.closed)this.onmessage?.({data:{type:"ready",name:"Camera fixture",models:["hands","face","pose"]}})});return;}
       message.image?.close();
       const hand=Array.from({length:21},(_,i)=>({x:.3+i*.012,y:.3+i*.008,z:0,visibility:1}));
       queueMicrotask(()=>{if(!this.closed)this.onmessage?.({data:{type:"result",id:message.id,elapsed:8,result:{updated:"hands",captureTime:message.time,multiHandLandmarks:[hand],faceLandmarks:[],poseLandmarks:[],handedness:["Left"],handAge:0,faceAge:0,poseAge:0,synchronized:true}}})});
     }
     terminate(){this.closed=true}
   }
   root.Worker=function(url:string|URL,options?:WorkerOptions){return String(url).includes("/sado/vision-worker.js")?new VisionFixture():new Native(url,options)} as unknown as typeof Worker;
   Object.defineProperty(navigator.mediaDevices,"getUserMedia",{configurable:true,value:async()=>{
      const canvas=document.createElement("canvas");canvas.width=640;canvas.height=480;const ctx=canvas.getContext("2d")!;let frame=0;
      const stream=canvas.captureStream(25);const track=stream.getVideoTracks()[0];
      const timer=window.setInterval(()=>{ctx.fillStyle=frame++%2?"#123456":"#234567";ctx.fillRect(0,0,640,480);if(track.readyState==="ended")clearInterval(timer)},40);
      root.cameraFixture={track,timer};return stream;
   }});
 });
 await page.goto("/");
 await page.locator("#startBtn").click();
 await page.locator('[data-audience="teaching"]').click();
 await expect(page.locator("#studioCameraState")).toHaveText("Kamera faol");
 await expect(page.locator("#visionHands")).toHaveText("1 / 2");
 await expect(page.locator("#visionEngine")).toContainText("Camera fixture");
 await expect(page.locator("#recognitionRouteStatus")).toContainText("Shaxsiy statik");
 await page.locator("#recognitionSource").selectOption("cloud");
 await expect(page.locator("#recognitionRouteStatus")).toContainText("UzSLR ulanishi");
 await page.locator("#recognitionSource").selectOption("local");
 await expect(page.locator("#recognitionRouteStatus")).toContainText("Mahalliy tanish");
 await page.locator('.command-tab[data-view="tts"]').click();
 await expect.poll(()=>page.evaluate(()=>(window as unknown as {cameraFixture:{track:MediaStreamTrack}}).cameraFixture.track.readyState)).toBe("ended");
 await expect(page.locator("#studioCameraState")).toHaveText("Kamera o‘chiq");
});
