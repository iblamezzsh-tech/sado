"use client";
import {useEffect,useRef} from "react";

const TAU=Math.PI*2;
const clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v));
const smooth=(v:number)=>{v=clamp(v,0,1);return v*v*(3-2*v)};
/** Two luminous, counter-wound fibre bundles. The centre is a quiet reading zone.
 * Canvas is purely decorative; the original SVG remains a no-canvas fallback. */
export default function SignalSculpture({paused}:{paused:boolean}){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current,root=canvas?.closest<HTMLElement>("#intro");
  if(!canvas||!root)return;
  const ctx=canvas.getContext("2d");if(!ctx)return;
  let width=1,height=1,dpr=1,raf=0,last=0,clock=0,px=0,py=0,tx=0,ty=0,disposed=false;
  const coarse=matchMedia("(pointer:coarse)").matches;
  const count=coarse?38:64,segments=coarse?44:64;
  const start=performance.now();
  function point(u:number,j:number,side:number,t:number){
   const angle=u*TAU*1.04+t*.19+side*.65;
   const spread=(.22+.78*Math.sin(Math.PI*clamp(u,0,1)))*Math.min(height*.33,width*.24);
   const twist=j*Math.PI*.78+angle;
   // A 3D ribbon cross-section is projected onto a curved, asymmetric trajectory.
   const depth=Math.sin(twist)*spread*.58;
   const z=1+depth/Math.max(width,height)*.42;
   const x=-width*.12+u*width*.70+Math.cos(twist)*spread*.24;
   const y=height*(.77-.60*Math.sin(u*Math.PI*.83))+
       Math.sin(twist)*spread*.65+Math.cos(u*TAU+t*.32)*height*.018;
   const drift=Math.sin(Math.PI*u);
   return {x:side===0?x*z+px*drift*18:width-x*z+px*drift*18,
    y:side===0?y+py*drift*13:height-y+py*drift*13,z};
  }
  function paint(t:number,arrival:number){
   if(!ctx||!canvas)return;
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
   const daylight=document.documentElement.dataset.theme==="light";
   const gain=.55+.45*smooth(arrival);
   canvas.dataset.sculptureTheme=daylight?"light":"dark";
   for(let side=0;side<2;side++){
    const gradient=ctx.createLinearGradient(side?width:0,0,width*.5,height*.5);
    gradient.addColorStop(0,side?"rgba(11,92,83,0)":"rgba(13,58,126,0)");
    gradient.addColorStop(.18,daylight?(side?"#326e66":"#3d6288"):(side?"#1b847d":"#2960b6"));
    gradient.addColorStop(.43,daylight?(side?"#267b70":"#386d9c"):(side?"#5bdfcf":"#59aaff"));
    gradient.addColorStop(.69,daylight?(side?"#3c8a7e":"#527fa6"):(side?"#b4fff0":"#c5e7ff"));
    gradient.addColorStop(.88,daylight?(side?"#458b7e":"#5b84a7"):(side?"#49c5b6":"#6bb5e9"));
    gradient.addColorStop(1,"rgba(80,186,212,0)");
    for(let k=0;k<count;k++){
     const j=(k/(count-1))*2-1;
     ctx.beginPath();
     for(let i=0;i<=segments;i++){
      const u=i/segments;const p=point(u,j,side,t);
      if(i===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);
     }
     const rim=.35+.65*Math.pow(1-Math.abs(j),.5);
     ctx.globalAlpha=(k%8===0?.75:.34)*rim*gain;
     ctx.strokeStyle=gradient;ctx.lineWidth=k%8===0?1.25:.68;ctx.stroke();
    }
    // Travelling signal packets: short illuminated segments follow the real fibre.
    for(let k=0;k<7;k++){
     const u=((t*.065+k*.137+side*.41)%1+1)%1,j=Math.sin(k*2.4)*.77;
     if(u<.09||u>.94)continue;
     ctx.beginPath();
     for(let i=0;i<=9;i++){const p=point(Math.max(0,u-i*.0045),j,side,t);if(i===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y)}
     ctx.globalAlpha=.62*Math.sin(u*Math.PI)*gain;ctx.strokeStyle=daylight?(side?"#236f6a":"#386b9c"):(side?"#a8fff0":"#c9eaff");ctx.lineWidth=1.7;ctx.stroke();
     const p=point(u,j,side,t);
     ctx.globalAlpha=.85*Math.sin(u*Math.PI)*gain;ctx.fillStyle=daylight?(side?"#317c74":"#4b79a5"):(side?"#c0fff0":"#e2f3ff");ctx.beginPath();ctx.arc(p.x,p.y,1.5,0,TAU);ctx.fill();
    }
   }
   ctx.globalAlpha=1;
   canvas.dataset.ready="true";
  }
  function resize(){
   if(!canvas)return;
   const rect=canvas.getBoundingClientRect();width=Math.max(1,rect.width);height=Math.max(1,rect.height);
   dpr=Math.min(devicePixelRatio||1,coarse?1.25:1.6);
   canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
   paint(clock,1);
  }
  function eligible(){return !disposed&&!paused&&!document.hidden&&!root!.hidden&&!root!.classList.contains("leaving")}
  function tick(now:number){
   raf=0;if(!eligible())return;
   const delta=last?Math.min(80,now-last):16;
   if(!last||now-last>=(coarse?32:22)){
    last=now;clock+=delta/1000;px+=(tx-px)*.085;py+=(ty-py)*.085;
    paint(clock,Math.min(1,(now-start)/1200));
   }
   raf=requestAnimationFrame(tick);
  }
  function sync(){if(eligible()){if(!raf){last=0;raf=requestAnimationFrame(tick)}}else if(raf){cancelAnimationFrame(raf);raf=0}}
  function move(ev:PointerEvent){if(coarse||ev.pointerType==="touch")return;const r=root!.getBoundingClientRect();tx=clamp((ev.clientX-r.left)/Math.max(1,r.width)*2-1,-1,1);ty=clamp((ev.clientY-r.top)/Math.max(1,r.height)*2-1,-1,1)}
  function reset(){tx=ty=0}
  const observer=new ResizeObserver(resize);observer.observe(canvas);
  const state=new MutationObserver(sync);state.observe(root,{attributes:true,attributeFilter:["hidden","class"]});
  const themeObserver=new MutationObserver(()=>paint(clock,1));themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  document.addEventListener("visibilitychange",sync);root.addEventListener("pointermove",move);root.addEventListener("pointerleave",reset);
  resize();sync();
  return()=>{disposed=true;cancelAnimationFrame(raf);observer.disconnect();state.disconnect();themeObserver.disconnect();document.removeEventListener("visibilitychange",sync);root.removeEventListener("pointermove",move);root.removeEventListener("pointerleave",reset)};
 },[paused]);
 return <canvas ref={ref} className="signal-sculpture" aria-hidden="true"/>;
}
