"use client";
import type {CSSProperties} from "react";
import "./welcome.css";

const wave=[9,27,40,20,9,13,30,43,36,16,28,39,21,9,14,33,44,24,12,29,41,18,11,32,39,22,10,19,34,41,24,12];
const stars=Array.from({length:24},(_,i)=>({left:((i*73+11)%97)+2,top:((i*47+13)%89)+5,size:i%5===0?3:2,delay:-(i%8)*.8}));
export default function Welcome({status,onStart}:{status:"loading"|"ready"|"error";onStart:(mode:"main"|"stt"|"tts")=>void}){
 return <main id="intro" className="sado-welcome" aria-labelledby="welcome-title">
  <div className="sado-atmosphere" aria-hidden="true"><div className="sado-light light-blue"/><div className="sado-light light-violet"/><div className="sado-light light-green"/><div className="sado-rings"><i/><i/><i/><i/></div><div className="sado-stars">{stars.map((s,i)=><i key={i} style={{left:s.left+"%",top:s.top+"%",width:s.size,height:s.size,animationDelay:s.delay+"s"}}/>)}</div></div>
  <section className="sado-hero">
   <h1 id="welcome-title" className="sado-wordmark" aria-label="Sado AI"><span className="sado-word">Sado</span><span className="sado-ai">AI</span></h1>
   <p className="sado-description">Imo-ishora, matn va ovoz orqali kar va eshituvchi insonlarning bir-birini tushunishiga yordam beruvchi muloqot vositasi.</p>
   <div className="sado-wave" aria-hidden="true">{wave.map((h,i)=><i key={i} style={{"--bar-height":h+"px","--bar-delay":-(i*0.13)+"s","--bar-speed":(1.8+(i%5)*.16)+"s"} as CSSProperties}/>)}</div>
   <button id="startBtn" className="sado-start" type="button" onClick={()=>onStart("main")} disabled={status!=="ready"}><span>{status==="loading"?"Tayyorlanmoqda…":status==="error"?"Yuklanmadi":"Boshlash"}</span><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 12h14m-6-6 6 6-6 6"/></svg></button>
   {status==="error"&&<p role="alert" className="sado-welcome-error">Ilova yuklanmadi. <button type="button" onClick={()=>location.reload()}>Qayta yuklash</button></p>}
  </section>
  <footer className="sado-welcome-foot"><span aria-hidden="true" className="sado-foot-dot"/> Tajribaviy versiya · Imo-ishoralarni tanish imkoniyati cheklangan.</footer>
 </main>
}
