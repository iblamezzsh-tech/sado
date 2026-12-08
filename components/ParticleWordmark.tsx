"use client";
import {useEffect,useRef} from "react";

const TAU=Math.PI*2;
const clamp=(n:number,a:number,b:number)=>Math.max(a,Math.min(b,n));
const smooth=(n:number)=>{n=clamp(n,0,1);return n*n*(3-2*n)};
const hash=(n:number)=>{const v=Math.sin(n*127.1+311.7)*43758.5453123;return v-Math.floor(v)};
const INK=["#9ab8d0","#dcecf9","#ffffff","#56b9dd","#8af2df","#4aa6e7","#d9fff6"];
// Light uses real pigment, not a white luminous cloud on a white background.
const DAY_INK=["#173342","#173342","#173342","#155f69","#14665d","#244e78","#155f69"];
type Dot={x:number;y:number;hx:number;hy:number;vx:number;vy:number;r:number;ink:number;dayColor:string;seed:number;ox:number;oy:number;delay:number};
type Pointer={x:number;y:number;px:number;py:number;active:boolean;speedX:number;speedY:number};

/** The visible wordmark is an opt-in enhancement of the original semantic H1.
 * Its sampling mask follows the actual DOM glyph boxes, not a second guessed font size. */
export default function ParticleWordmark(){
 const canvasRef=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const element=canvasRef.current;
  const heading=element?.closest<HTMLElement>("#welcome-title");
  const intro=heading?.closest<HTMLElement>("#intro");
  const rendering=element?.getContext("2d");
  const mask=document.createElement("canvas"),sampling=mask.getContext("2d",{willReadFrequently:true});
  const plate=document.createElement("canvas"),pigment=plate.getContext("2d");
  const rest=document.createElement("canvas"),restCtx=rest.getContext("2d");let restValid=false;
  if(!element||!heading||!intro||!rendering||!sampling||!pigment)return;
  const canvas=element,logo=heading,root=intro,ctx=rendering,mctx=sampling,pctx=pigment;
  const media=matchMedia("(prefers-reduced-motion: reduce)");
  const coarse=matchMedia("(pointer:coarse)").matches;
  const limit=coarse?3200:9400;
  const pointer:Pointer={x:0,y:0,px:0,py:0,active:false,speedX:0,speedY:0};
  let dots:Dot[]=[],groups:Dot[][]=[],dayGroups:{color:string;dots:Dot[]}[]=[],width=0,height=0,dpr=1,step=2.6,radius=90;
  let disposed=false,raf=0,resizeFrame=0,last=0,clock=0,age=0,energy=0,everBuilt=false,fontReady=false,touchId:number|null=null;
  let box:DOMRect|null=null;
  let previousX=0,previousY=0,previousAt=0;
  const assemblyDuration=1.55;
  const isPaused=()=>media.matches||root.dataset.motion==="paused";
  const visible=()=>!disposed&&!root.hidden&&!root.classList.contains("leaving")&&!document.hidden;
  function ready(value:boolean){if(value)canvas.dataset.ready="true";else delete canvas.dataset.ready}
  function home(){
   for(const p of dots){p.x=p.hx;p.y=p.hy;p.vx=0;p.vy=0}
   pointer.active=false;pointer.speedX=pointer.speedY=0;energy=0;age=2;
  }
  function rebuild(){
   resizeFrame=0;if(!fontReady||disposed||root.hidden||root.classList.contains("leaving"))return;
   const rect=canvas.getBoundingClientRect(),title=logo.getBoundingClientRect();
   if(rect.width<30||rect.height<20||title.width<20)return;
   const nw=Math.round(rect.width),nh=Math.round(rect.height);
   // Rebuild on actual size change, or on font completion; never on pointer motion.
   width=nw;height=nh;box=rect;
   dpr=Math.min(window.devicePixelRatio||1,coarse?1.6:2);
   radius=clamp(title.height*.29,coarse?19:25,coarse?32:46);
   canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
   rest.width=canvas.width;rest.height=canvas.height;restValid=false;
   mask.width=width;mask.height=height;mctx.clearRect(0,0,width,height);
   plate.width=canvas.width;plate.height=canvas.height;pctx.setTransform(dpr,0,0,dpr,0,0);
   const spans=Array.from(logo.querySelectorAll<HTMLElement>(".wordmark-sado,.ai .ltr"));
   if(spans.length!==3){ready(false);return}
   const aiStart=spans[1].getBoundingClientRect().left-rect.left;
   const aiEnd=spans[2].getBoundingClientRect().right-rect.left;
   const baseFont=getComputedStyle(logo);
   const brand=pctx.createLinearGradient(aiStart,0,aiEnd,0);brand.addColorStop(0,"#14665d");brand.addColorStop(.55,"#155f69");brand.addColorStop(1,"#244e78");
   for(const span of spans){
    const style=getComputedStyle(span),r=span.getBoundingClientRect(),node=span.firstChild;
    if(!node||node.nodeType!==Node.TEXT_NODE)continue;
    const value=node.textContent||"";
    mctx.font=style.fontWeight+" "+style.fontSize+" "+style.fontFamily;
    mctx.textAlign="left";mctx.textBaseline="alphabetic";
    pctx.font=mctx.font;pctx.textAlign="left";pctx.textBaseline="alphabetic";pctx.fillStyle=span.classList.contains("wordmark-sado")?"#173342":brand;
    const mt=mctx.measureText("Hgj");
    const fs=parseFloat(baseFont.fontSize);
    const asc=mt.fontBoundingBoxAscent||fs*.8,desc=mt.fontBoundingBoxDescent||fs*.2;
    const baseline=r.top-rect.top+(r.height-asc-desc)/2+asc;
    mctx.fillStyle=span.classList.contains("wordmark-sado")?"#ffffff":"#30c9e5";
    for(let i=0;i<value.length;i++){
     const range=document.createRange();range.setStart(node,i);range.setEnd(node,i+1);
     const glyph=range.getBoundingClientRect();
     mctx.fillText(value[i],glyph.left-rect.left,baseline);
     pctx.fillText(value[i],glyph.left-rect.left,baseline);
    }
   }
   let pixels:Uint8ClampedArray;
   try{pixels=mctx.getImageData(0,0,width,height).data}catch{ready(false);return}
   let area=0;for(let i=3;i<pixels.length;i+=4)if(pixels[i]>128)area++;
   if(area<150){ready(false);return}
   step=Math.max(coarse?1.85:2.0,Math.sqrt(area/limit)*1.035);
   const next:Dot[]=[];
   const paintPixels=pctx.getImageData(0,0,plate.width,plate.height).data;
   for(let row=0,y=step*.5;y<height;y+=step,row++){
    for(let x=step*.5+(row%2)*step*.5;x<width;x+=step){
     const idx=(Math.floor(y)*width+Math.floor(x))*4;
     if(pixels[idx+3]<120)continue;
     const seed=hash(next.length+17),jitter=step*.46;
     const hx=x+(hash(next.length+31)-.5)*jitter,hy=y+(hash(next.length+113)-.5)*jitter;
     const ai=pixels[idx]<150;
     const v=clamp((hx-aiStart)/Math.max(1,aiEnd-aiStart),0,1);
     const ink=ai?(seed>.94?6:v<.35?4:v<.72?3:5):(seed>.80?2:seed<.13?0:1);
     const radiusDot=step*(.33+seed*.135);
     const sampleX=clamp(Math.floor(x*dpr),0,plate.width-1),sampleY=clamp(Math.floor(y*dpr),0,plate.height-1);
     const pi=(sampleY*plate.width+sampleX)*4;
     const dayColor=paintPixels[pi+3]>120?`rgb(${paintPixels[pi]},${paintPixels[pi+1]},${paintPixels[pi+2]})`:DAY_INK[ink];
     const side=hx<width*.5?-1:1;
     const a=seed*TAU,spread=radius*(.42+seed*.88);
     next.push({hx,hy,x:hx,y:hy,vx:0,vy:0,r:radiusDot,ink,dayColor,seed,ox:side*spread*.72+Math.cos(a)*spread*.52,oy:Math.sin(a)*spread*.72,delay:Math.abs(hx-width*.5)/width*.30+seed*.09});
    }
   }
   if(next.length<80){ready(false);return}
   dots=next;groups=INK.map((_,i)=>dots.filter(p=>p.ink===i));
   const pigments=new Map<string,Dot[]>();
   for(const dot of dots){let group=pigments.get(dot.dayColor);if(!group){group=[];pigments.set(dot.dayColor,group)}group.push(dot)}
   dayGroups=Array.from(pigments,([color,dots])=>({color,dots}));
   const animate=!everBuilt&&!isPaused()&&root.dataset.reveal!=="settled";
   age=animate?0:2;energy=0;
   if(animate){for(const p of dots){p.x=p.hx+p.ox;p.y=p.hy+p.oy}}
   everBuilt=true;canvas.dataset.count=String(dots.length);
   draw(0);ready(true);sync();
  }
  function queueResize(){if(fontReady&&!resizeFrame)resizeFrame=requestAnimationFrame(rebuild)}
  function draw(dt:number){
   if(!width||!height||!dots.length)return;
   const daylight=document.documentElement.dataset.theme==="light";
   const tick=clamp(dt,0,2);
   let displaced=0,peak=0;
   const assembly=age<assemblyDuration;
   const damp=Math.pow(.83,tick);
   const px=pointer.x,py=pointer.y;
   // Treat fast cursor motion as a swept brush, not a series of isolated circles.
   const segX=px-pointer.px,segY=py-pointer.py,seg2=segX*segX+segY*segY;
   const speed=Math.min(1,Math.hypot(pointer.speedX,pointer.speedY)/34);
   const active=pointer.active;
   for(const p of dots){
    let tx=p.hx,ty=p.hy;
    if(assembly){
     const local=smooth((age-p.delay)/(assemblyDuration-p.delay));
     const remain=Math.pow(1-local,1.8);
     const swirl=Math.sin(local*Math.PI)*.28;
     tx+=p.ox*remain-p.oy*swirl;ty+=p.oy*remain+p.ox*swirl;
    }
    if(active){
     const t=seg2>1?clamp(((p.hx-pointer.px)*segX+(p.hy-pointer.py)*segY)/seg2,0,1):1;
     const cx=pointer.px+t*segX,cy=pointer.py+t*segY;
     const dx=p.hx-cx,dy=p.hy-cy,d2=dx*dx+dy*dy;
     // Irregular, feathered displacement. Never carve a circular hole or draw a cursor halo.
     const reach=radius*(.65+.55*p.seed);
     if(d2<reach*reach){
      const dist=Math.sqrt(d2),angle=dist>.01?Math.atan2(dy,dx):p.seed*TAU;
      const falloff=smooth(1-dist/reach);
      const force=reach*(.32+.46*p.seed)*falloff;
      const twist=reach*falloff*(p.seed-.5)*.9;
      tx+=Math.cos(angle)*force-Math.sin(angle)*twist+pointer.speedX*falloff*.28;
      ty+=Math.sin(angle)*force+Math.cos(angle)*twist+pointer.speedY*falloff*.28;
     }
    }
    if(tick>0){
     const stiffness=active?.115:.075;
     // Semi-implicit substeps make the spring consistent at low frame rates.
     const steps=Math.max(1,Math.ceil(tick)),h=tick/steps,friction=Math.pow(damp,1/steps);
     for(let k=0;k<steps;k++){
      p.vx=(p.vx+(tx-p.x)*stiffness*h)*friction;
      p.vy=(p.vy+(ty-p.y)*stiffness*h)*friction;
      p.x+=p.vx*h;p.y+=p.vy*h;
     }
     if(!active&&!assembly&&Math.abs(p.x-p.hx)+Math.abs(p.y-p.hy)+Math.abs(p.vx)+Math.abs(p.vy)<.28){p.x=p.hx;p.y=p.hy;p.vx=p.vy=0}
    }
    const drift=Math.abs(p.x-p.hx)+Math.abs(p.y-p.hy);
    if(drift>2)displaced++;peak=Math.max(peak,drift);
   }
   if(tick>0){pointer.px=px;pointer.py=py;pointer.speedX*=.7;pointer.speedY*=.7}
   if(!active&&!assembly&&peak<=.35){for(const p of dots){p.x=p.hx;p.y=p.hy;p.vx=p.vy=0}peak=0;displaced=0}
   energy=peak;
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
   // Reuse stable pixels only outside the moving area. The local region is cleared and repainted with actual moving particles.
   let clipped=false;
   if(daylight&&restValid&&restCtx&&!assembly&&peak>0){
    let x0=width,y0=height,x1=0,y1=0;
    for(const p of dots){if(p.x===p.hx&&p.y===p.hy&&p.vx===0&&p.vy===0)continue;const pad=p.r*4+Math.hypot(p.vx,p.vy)*5+4;x0=Math.min(x0,p.x-pad,p.hx-pad);y0=Math.min(y0,p.y-pad,p.hy-pad);x1=Math.max(x1,p.x+pad,p.hx+pad);y1=Math.max(y1,p.y+pad,p.hy+pad)}
    if(x1>x0&&y1>y0){x0=Math.max(0,Math.floor(x0*dpr)/dpr);y0=Math.max(0,Math.floor(y0*dpr)/dpr);x1=Math.min(width,Math.ceil(x1*dpr)/dpr);y1=Math.min(height,Math.ceil(y1*dpr)/dpr);ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(rest,0,0);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.beginPath();ctx.rect(x0,y0,x1-x0,y1-y0);ctx.clip();ctx.clearRect(x0,y0,x1-x0,y1-y0);clipped=true;}
   }
   // Both themes use the same moving particle geometry and spring simulation.
   // The pigment canvas is a sampling source only: never composite an intact
   // glyph underneath the moving particles. Light ink is fully opaque and
   // uses slightly wider paint footprints to compensate for the bright ground.
   ctx.globalCompositeOperation="source-over";ctx.globalAlpha=1;
   // Only the moving cloud gets luminous streaks; the quiet wordmark remains crisp.
   if(peak>5){
    ctx.beginPath();let trails=0;
    for(let i=0;i<dots.length&&trails<440;i+=2){
     const p=dots[i],v=Math.hypot(p.vx,p.vy);if(v<1.05||p.seed<.36)continue;
     ctx.moveTo(p.x-p.vx*(2+speed*2),p.y-p.vy*(2+speed*2));ctx.lineTo(p.x,p.y);trails++;
    }
    ctx.strokeStyle=daylight?"#173342":"#75d8f0";ctx.globalAlpha=.26;ctx.lineWidth=.65;ctx.stroke();
    // Wide, dim halos, followed by bright individual cores.
    ctx.beginPath();
    for(const p of dots){if(p.seed>.92&&Math.abs(p.x-p.hx)+Math.abs(p.y-p.hy)>7){ctx.moveTo(p.x+p.r*3,p.y);ctx.arc(p.x,p.y,p.r*3,0,TAU)}}
    ctx.fillStyle=daylight?"#173342":"#72d8f3";ctx.globalAlpha=.10;ctx.fill();
   }
   ctx.globalAlpha=1;
   const paintGroups=daylight?dayGroups:groups.map((dots,i)=>({color:INK[i],dots}));
   for(const group of paintGroups){
    ctx.beginPath();ctx.fillStyle=group.color;
    for(const p of group.dots){
     const r=p.r*(daylight?1.65:1);
     ctx.moveTo(p.x+r,p.y);ctx.arc(p.x,p.y,r,0,TAU);
    }
    ctx.fill();
   }
   // Moving signal illuminates the actual particle cores, not a painted-over logo.
   if(!isPaused()&&!daylight){
    const phase=(clock%7.2)/7.2;
    const sweep=phase<.24?(phase/.24)*width:-100;
    ctx.beginPath();
    for(const p of dots){
     const moving=Math.abs(p.x-p.hx)+Math.abs(p.y-p.hy)>12;
     const lit=(Math.abs(p.x-sweep)<17&&p.seed>.42)||(moving&&p.seed>.94);
     if(lit){ctx.moveTo(p.x+p.r*.9,p.y);ctx.arc(p.x,p.y,p.r*.9,0,TAU)}
    }
    ctx.fillStyle="#efffff";ctx.globalAlpha=.66;ctx.fill();
   }
   ctx.globalAlpha=1;if(clipped)ctx.restore();
   if(daylight&&!assembly&&peak===0&&!restValid&&restCtx){restCtx.clearRect(0,0,rest.width,rest.height);restCtx.drawImage(canvas,0,0);restValid=true;}
   canvas.dataset.displaced=String(displaced);canvas.dataset.inkTheme=daylight?"light":"dark";canvas.dataset.renderMode=assembly?"assembling":peak>.35?"local-particles":"crisp";canvas.dataset.particleEngine="shared";
  }
  function tick(now:number){
   raf=0;if(!visible()||isPaused())return;
   // Cap to ~30fps at rest and on touch devices, maintain a responsive pointer on desktop.
   const interval=coarse||(!pointer.active&&energy<1&&age>assemblyDuration)?32:15;
   if(!last||now-last>=interval){
    const delta=last?Math.min(40,now-last):16.67;last=now;clock+=delta/1000;age+=delta/1000;
    draw(delta/16.67);
   }
   raf=requestAnimationFrame(tick);
  }
  function sync(){
   if(!visible()||isPaused()){
    cancelAnimationFrame(raf);raf=0;last=0;
    if(isPaused()&&dots.length){home();draw(0)}
    return;
   }
   if(!raf&&dots.length){last=0;raf=requestAnimationFrame(tick)}
  }
  function move(ev:PointerEvent){
   if(!visible()||isPaused()||(ev.pointerType==="touch"&&touchId!==ev.pointerId))return;
   box=canvas.getBoundingClientRect();
   const x=(ev.clientX-box.left)*width/Math.max(1,box.width),y=(ev.clientY-box.top)*height/Math.max(1,box.height);
   const glyph=logo.getBoundingClientRect(),pad=radius*.65;
   const inside=ev.clientX>=glyph.left-pad&&ev.clientX<=glyph.right+pad&&ev.clientY>=glyph.top-pad&&ev.clientY<=glyph.bottom+pad;
   if(!inside){pointer.active=false;pointer.speedX=pointer.speedY=0;previousAt=0;return}
   const now=performance.now(),recent=pointer.active&&now-previousAt<110;
   if(!recent){pointer.px=x;pointer.py=y;pointer.speedX=pointer.speedY=0}
   else{pointer.speedX=clamp(x-previousX,-35,35);pointer.speedY=clamp(y-previousY,-35,35)}
   previousX=x;previousY=y;previousAt=now;
   pointer.active=inside;pointer.x=x;pointer.y=y;
  }
  function down(ev:PointerEvent){
   if(ev.pointerType!=="touch")return;
   const r=logo.getBoundingClientRect();
   if(ev.clientX>=r.left&&ev.clientX<=r.right&&ev.clientY>=r.top&&ev.clientY<=r.bottom){touchId=ev.pointerId;move(ev)}
  }
  function release(ev:PointerEvent){if(ev.pointerType==="touch"&&touchId===ev.pointerId){touchId=null;pointer.active=false}}
  function leave(){pointer.active=false;pointer.speedX=pointer.speedY=0;previousAt=0;touchId=null}
  function onVisibility(){if(document.hidden)leave();sync()}
  const ro=new ResizeObserver(queueResize);ro.observe(logo);
  const state=new MutationObserver(sync);state.observe(root,{attributes:true,attributeFilter:["hidden","class","data-motion"]});
  const themeObserver=new MutationObserver(()=>{restValid=false;if(!disposed&&dots.length){home();draw(0)}});themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  root.addEventListener("pointermove",move,{passive:true});root.addEventListener("pointerdown",down,{passive:true});
  root.addEventListener("pointerup",release);root.addEventListener("pointercancel",release);root.addEventListener("pointerleave",leave);
  document.addEventListener("visibilitychange",onVisibility);window.addEventListener("blur",leave);media.addEventListener("change",sync);
  // Font readiness is essential: the original text stays visible if sampling fails.
  const fontsLoaded=()=>{if(!disposed){fontReady=true;queueResize()}};
  document.fonts.ready.then(fontsLoaded);
  document.fonts.addEventListener("loadingdone",fontsLoaded);
  return()=>{disposed=true;cancelAnimationFrame(raf);cancelAnimationFrame(resizeFrame);ro.disconnect();state.disconnect();themeObserver.disconnect();ready(false);root.removeEventListener("pointermove",move);root.removeEventListener("pointerdown",down);root.removeEventListener("pointerup",release);root.removeEventListener("pointercancel",release);root.removeEventListener("pointerleave",leave);document.removeEventListener("visibilitychange",onVisibility);window.removeEventListener("blur",leave);media.removeEventListener("change",sync);document.fonts.removeEventListener("loadingdone",fontsLoaded)};
 },[]);
 return <canvas ref={canvasRef} className="particle-wordmark" aria-hidden="true"/>;
}
