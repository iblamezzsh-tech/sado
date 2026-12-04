"use client";
import {useEffect,useState} from "react";
import type {CSSProperties} from "react";
import "./welcome.css";

// One shared 5.6-second visual signal: phase follows position, not random timers.
const bars=Array.from({length:33},(_,i)=>{
 const x=(i-16)/16;
 const envelope=.38+.62*Math.pow(Math.cos(x*Math.PI/2),.8);
 const carrier=.32+.68*Math.abs(Math.sin(i*1.47+.3));
 return {height:Math.round(8+38*envelope*carrier),phase:-(i*5.6/33)};
});
const paths=[
 "M-120 480 C100 480 200 255 460 390 S690 560 800 450 S1070 210 1270 360 S1510 480 1720 370",
 "M-120 514 C120 514 235 300 460 420 S690 587 800 450 S1070 252 1270 389 S1510 506 1720 408",
 "M-120 550 C140 550 260 348 460 452 S690 610 800 450 S1070 296 1270 420 S1510 540 1720 445",
 "M-120 446 C80 446 170 210 460 360 S690 532 800 450 S1070 170 1270 332 S1510 454 1720 332"
];
export default function Welcome({status,onStart}:{status:"loading"|"ready"|"error";onStart:(mode:"main"|"stt"|"tts")=>void}){
 const [paused,setPaused]=useState(false);
 const [systemReduce,setSystemReduce]=useState(false);
 useEffect(()=>{
   const media=window.matchMedia("(prefers-reduced-motion: reduce)");
   const sync=()=>setSystemReduce(media.matches);
   sync();media.addEventListener("change",sync);
   return()=>media.removeEventListener("change",sync);
 },[]);
 return <main id="intro" className="intro sado-original resonance" data-motion={paused||systemReduce?"paused":"playing"} aria-labelledby="welcome-title">
  <div className="sado-backdrop" aria-hidden="true">
   <div className="resonance-field"/>
   <svg className="sado-flow" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
    <defs>
     <linearGradient id="resonance-stroke" x1="0" x2="1"><stop stopColor="#429bd7" stopOpacity="0"/><stop offset=".22" stopColor="#429bd7" stopOpacity=".65"/><stop offset=".5" stopColor="#6ae8e2" stopOpacity=".3"/><stop offset=".78" stopColor="#38c9b8" stopOpacity=".7"/><stop offset="1" stopColor="#38c9b8" stopOpacity="0"/></linearGradient>
     <radialGradient id="resonance-halo"><stop stopColor="#51c7df" stopOpacity=".16"/><stop offset="1" stopColor="#51c7df" stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="800" cy="450" rx="450" ry="355" fill="url(#resonance-halo)"/>
    <g className="resonance-lines" fill="none" stroke="url(#resonance-stroke)">
     {paths.map((d,i)=><path key={i} d={d} strokeWidth={i===0?"1.5":".8"} opacity={i===0?".9":".55"}/>)}
     <path className="resonance-travel" d={paths[0]} pathLength="100" stroke="#8ce9ec" strokeWidth="1.8" strokeDasharray="6 94" strokeLinecap="round"/>
    </g>
   </svg>
   <div className="resonance-orbits">{[0,1,2].map(i=><i key={i} style={{"--ring":i} as CSSProperties}/>)}</div>
   <div className="resonance-seed"/>
  </div>
  <div className="sado-content">
   <div className="intro-center">
    <h1 id="welcome-title" className="intro-logo" aria-label="Sado AI">{["S","a","d","o"].map((c,i)=><span className="ltr" key={i} style={{"--n":i} as CSSProperties}>{c}</span>)}<span className="ai">{["A","I"].map((c,i)=><span className="ltr" key={i} style={{"--n":i+4} as CSSProperties}>{c}</span>)}</span></h1>
    <p className="sado-description">Gapirish va eshitish imkoniyatlari cheklangan insonlar uchun <span>imo-ishora, matn va ovoz</span> orqali muloqot qilishga yordam beruvchi platforma.</p>
    <div className="eq" aria-hidden="true">{bars.map((b,i)=><i key={i} style={{"--h":b.height+"px","--phase":b.phase+"s"} as CSSProperties}/>)}</div>
   </div>
   <button id="startBtn" className="intro-start" type="button" onClick={()=>onStart("main")} disabled={status!=="ready"}><span>{status==="loading"?"Tayyorlanmoqda…":status==="error"?"Yuklanmadi":"Boshlash"}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
   {status==="error"&&<p className="sado-welcome-error" role="alert">Ilova yuklanmadi. <button type="button" onClick={()=>location.reload()}>Qayta yuklash</button></p>}
  </div>
  <button type="button" className="resonance-motion" aria-pressed={paused||systemReduce} disabled={systemReduce} onClick={()=>setPaused(p=>!p)}>
   <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paused||systemReduce?<path d="m8 5 12 7-12 7Z"/>:<path d="M9 5v14m6-14v14"/>}</svg>
   <span>{systemReduce?"Animatsiya o‘chiq":paused?"Animatsiyani yoqish":"Animatsiyani to‘xtatish"}</span>
  </button>
  <div className="resonance-exit" aria-hidden="true"/>
 </main>
}
