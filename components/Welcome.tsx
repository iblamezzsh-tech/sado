"use client";
import {useEffect,useRef} from "react";
import type {CSSProperties} from "react";
import "./welcome.css";
const bars=[15,30,42,24,12,18,34,44,36,16,27,40,21,12,18,35,46,27,14,30,42,20,11,29,40,24,12,18,33,42,26,13];
const particles=Array.from({length:26},(_,i)=>({x:(i*53+7)%100,y:(i*29+13)%100,size:2+(i%4===0?1.5:0),delay:-(i%9)*.9}));
export default function Welcome({status,onStart}:{status:"loading"|"ready"|"error";onStart:(mode:"main"|"stt"|"tts")=>void}){
 const root=useRef<HTMLElement>(null);
 useEffect(()=>{const el=root.current;if(!el||matchMedia("(prefers-reduced-motion: reduce)").matches||!matchMedia("(pointer:fine)").matches)return;
 let frame=0;let x=0,y=0;const draw=()=>{frame=0;el.style.setProperty("--mx",x.toFixed(3));el.style.setProperty("--my",y.toFixed(3));};
 const move=(event:PointerEvent)=>{x=event.clientX/innerWidth*2-1;y=event.clientY/innerHeight*2-1;if(!frame)frame=requestAnimationFrame(draw);};const reset=()=>{x=0;y=0;if(!frame)frame=requestAnimationFrame(draw);};
 el.addEventListener("pointermove",move);el.addEventListener("pointerleave",reset);return()=>{el.removeEventListener("pointermove",move);el.removeEventListener("pointerleave",reset);cancelAnimationFrame(frame);};},[]);
 return <main ref={root} id="intro" className="intro sado-original" aria-labelledby="welcome-title">
  <div className="sado-backdrop" aria-hidden="true"><div className="intro-bg" aria-hidden="true"><span className="blob b1"/><span className="blob b2"/><span className="blob b3"/><div className="dots">{particles.map((p,i)=><b key={i} style={{left:p.x+"%",top:p.y+"%","--s":p.size+"px","--t":(9+i%6)+"s","--w":p.delay+"s"} as CSSProperties}/>)}</div></div>
  <div className="intro-rings" aria-hidden="true"><i/><i/><i/><i/></div>
  <div className="sado-orbits" aria-hidden="true"><i/><i/><i/></div></div>
  <div className="sado-content">
  <div className="intro-center">
   <h1 id="welcome-title" className="intro-logo" aria-label="Sado AI">{["S","a","d","o"].map((c,i)=><span className="ltr" key={i} style={{"--n":i} as CSSProperties}>{c}</span>)}<span className="ai">{["A","I"].map((c,i)=><span className="ltr" key={i} style={{"--n":i+4} as CSSProperties}>{c}</span>)}</span></h1>
   <p className="sado-description">Kar va eshituvchi insonlar uchun <span>imo-ishora, matn va ovoz</span> orqali muloqot qilishga yordam beruvchi platforma.</p>
   <div className="eq" aria-hidden="true">{bars.map((h,i)=><i key={i} style={{"--i":i,"--h":h+"px","--d":(1.7+(i%5)*.16)+"s"} as CSSProperties}/>)}</div>
  </div>
  <button id="startBtn" className="intro-start" type="button" onClick={()=>onStart("main")} disabled={status!=="ready"}><span>{status==="loading"?"Tayyorlanmoqda…":status==="error"?"Yuklanmadi":"Boshlash"}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
  {status==="error"&&<p className="sado-welcome-error" role="alert">Ilova yuklanmadi. <button type="button" onClick={()=>location.reload()}>Qayta yuklash</button></p>}
  </div>
  <p className="sado-stage-note">Tajribaviy versiya · Imo-ishoralarni tanish imkoniyati cheklangan.</p>
 </main>
}
