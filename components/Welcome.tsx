"use client";
import {useEffect,useRef,useState} from "react";
import type {CSSProperties} from "react";
import "@fontsource-variable/manrope";
import "./welcome.css";
import SignalSculpture from "./SignalSculpture";
import ParticleWordmark from "./ParticleWordmark";
import LivingSignal from "./LivingSignal";

const count=33;
const bars=Array.from({length:count},(_,i)=>{
 const x=(i-16)/16;
 const envelope=Math.pow(Math.max(0,Math.cos(x*Math.PI/2)),.72);
 const harmonics=.64+.24*Math.cos(i*.73)+.12*Math.cos(i*1.43+.6);
 return {height:Math.round(7+47*envelope*harmonics),phase:-(i*4.8/count)};
});
// Each strand follows the same three-dimensional ribbon, with a varying cross-section.
// Two complementary ribbons frame an intentionally quiet reading area.
const strands=Array.from({length:34},(_,i)=>{
 const u=(i-16.5)/16.5;
 const p0=[-150,710+u*130],p1=[145,790+u*80],p2=[220,135+u*145],p3=[535,174+u*42],p4=[690,194+u*24];
 return {d:`M${p0[0]} ${p0[1]} C${p1[0]} ${p1[1]},${p2[0]} ${p2[1]},${p3[0]} ${p3[1]} Q600 ${172+u*34},${p4[0]} ${p4[1]}`,alpha:Number((.15+.67*Math.pow(1-Math.abs(u),.75)).toFixed(6)),width:i%7===0?1.32:.76};
});
const motionKey="sado.welcome.motion";
const copyParts=[{text:"Gapirish va eshitish imkoniyatlari cheklangan insonlar uchun",accent:false},{text:"imo-ishora, matn va ovoz",accent:true},{text:"orqali muloqot qilishga yordam beruvchi platforma.",accent:false}];
// Keep native text, spacing and word wrapping. Only the visual glyphs animate.
function WelcomeCopy({locale}:{locale:string}){
 const parts=locale==="ru"?[{text:"Платформа для общения людей с нарушениями слуха и речи с помощью",accent:false},{text:"жестов, текста и голоса",accent:true}]:locale==="en"?[{text:"A platform that helps deaf, hard-of-hearing and speech-disabled people communicate through",accent:false},{text:"gestures, text and voice.",accent:true}]:copyParts;
 let index=0;
 return <p className="sado-description">{parts.map((part,i)=><span key={i} className={part.accent?"copy-accent":"copy-part"}>{i>0?" ":""}{part.text.split(" ").map((word,j)=><span key={j} className="copy-fragment">{j>0?" ":""}<span className="copy-word">{Array.from(word).map((glyph,k)=><span key={k} className="copy-glyph" style={{"--glyph-delay":Math.round(index++*7.5)+"ms"} as CSSProperties}>{glyph}</span>)}</span></span>)}</span>)}</p>;
}
export default function Welcome({status,onStart,locale,onLocale}:{status:"loading"|"ready"|"error";onStart:(mode:"main"|"stt"|"tts")=>void;locale:string;onLocale:(value:string)=>void}){
 const tr=(uz:string,ru:string,en:string)=>locale==="ru"?ru:locale==="en"?en:uz;
 const root=useRef<HTMLElement>(null);
 const [paused,setPaused]=useState(false);
 const [systemReduce,setSystemReduce]=useState(false);
 const [settled,setSettled]=useState(false);
 const [copySettled,setCopySettled]=useState(false);
 useEffect(()=>{
  const mq=window.matchMedia("(prefers-reduced-motion: reduce)");
  const sync=()=>setSystemReduce(mq.matches);sync();mq.addEventListener("change",sync);
  try{setPaused(localStorage.getItem(motionKey)==="paused")}catch{}
  return()=>mq.removeEventListener("change",sync);
 },[]);
 const still=paused||systemReduce;
 useEffect(()=>{if(still){setSettled(true);setCopySettled(true)}},[still]);
 useEffect(()=>{const timer=window.setTimeout(()=>setCopySettled(true),2020);return()=>window.clearTimeout(timer)},[]);
 useEffect(()=>{const timer=window.setTimeout(()=>setSettled(true),1500);return()=>window.clearTimeout(timer)},[]);
 useEffect(()=>{
  const el=root.current;
  if(!el||still||!matchMedia("(pointer:fine)").matches)return;
  let frame=0,x=0,y=0;
  const render=()=>{frame=0;el.style.setProperty("--px",x.toFixed(3));el.style.setProperty("--py",y.toFixed(3));};
  const queue=()=>{if(!frame)frame=requestAnimationFrame(render)};
  const move=(e:PointerEvent)=>{if(el.hidden||el.classList.contains("leaving")||e.pointerType==="touch")return;const rect=el.getBoundingClientRect();if(!rect.width||!rect.height)return;x=Math.max(-1,Math.min(1,(e.clientX-rect.left)/rect.width*2-1));y=Math.max(-1,Math.min(1,(e.clientY-rect.top)/rect.height*2-1));queue()};
  const reset=()=>{x=0;y=0;queue()};
  el.addEventListener("pointermove",move);el.addEventListener("pointerleave",reset);
  return()=>{el.removeEventListener("pointermove",move);el.removeEventListener("pointerleave",reset);cancelAnimationFrame(frame);el.style.removeProperty("--px");el.style.removeProperty("--py")};
 },[still]);
 function toggleMotion(){const next=!paused;if(next){setSettled(true);setCopySettled(true)}setPaused(next);try{localStorage.setItem(motionKey,next?"paused":"playing")}catch{}}
 return <main ref={root} id="intro" className="sado-welcome resonance" data-motion={still?"paused":"playing"} data-reveal={settled||still?"settled":"enter"} data-copy-reveal={copySettled||still?"settled":"enter"} aria-labelledby="welcome-title">
  <div className="sado-backdrop" aria-hidden="true">
   <div className="resonance-field"/>
   <div className="resonance-optics"/>
   <div className="resonance-grain"/>
   <div className="ribbon-depth">
    <svg className="sado-flow" viewBox="0 0 1600 900" preserveAspectRatio="none">
     <defs>
      <linearGradient id="ribbon-a" gradientUnits="userSpaceOnUse" x1="-100" y1="710" x2="700" y2="185"><stop stopColor="#1363ba" stopOpacity=".08"/><stop offset=".24" stopColor="#347aef" stopOpacity=".7"/><stop offset=".53" stopColor="#66c8ff"/><stop offset=".73" stopColor="#b4f8ff" stopOpacity=".95"/><stop offset="1" stopColor="#66dbed" stopOpacity="0"/></linearGradient>
      <linearGradient id="ribbon-b" gradientUnits="userSpaceOnUse" x1="-100" y1="710" x2="700" y2="185"><stop stopColor="#0e756e" stopOpacity=".1"/><stop offset=".26" stopColor="#16a598" stopOpacity=".75"/><stop offset=".55" stopColor="#43dece"/><stop offset=".74" stopColor="#a9ffeb" stopOpacity=".9"/><stop offset="1" stopColor="#48c9c7" stopOpacity="0"/></linearGradient>
      <filter id="ribbon-bloom" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="13"/></filter>
     </defs>
     <g className="ribbon-left">
      <path d={strands[16].d} fill="none" stroke="url(#ribbon-a)" strokeWidth="19" opacity=".25" filter="url(#ribbon-bloom)"/>
      <g fill="none" stroke="url(#ribbon-a)">{strands.map((p,i)=><path key={i} d={p.d} opacity={p.alpha} strokeWidth={p.width}/>)}</g>
      <path className="ribbon-signal" d={strands[16].d} fill="none" stroke="url(#ribbon-a)" pathLength="100" strokeDasharray="9 91" strokeWidth="3.1" strokeLinecap="round"/>
     </g>
     <g transform="translate(1600 900) rotate(180)">
      <g className="ribbon-right">
       <path d={strands[16].d} fill="none" stroke="url(#ribbon-b)" strokeWidth="19" opacity=".24" filter="url(#ribbon-bloom)"/>
       <g fill="none" stroke="url(#ribbon-b)">{strands.map((p,i)=><path key={i} d={p.d} opacity={p.alpha} strokeWidth={p.width}/>)}</g>
       <path className="ribbon-signal" d={strands[16].d} fill="none" stroke="url(#ribbon-b)" pathLength="100" strokeDasharray="9 91" strokeWidth="3.1" strokeLinecap="round"/>
      </g>
     </g>
    </svg>
   </div>
   <SignalSculpture paused={still}/>
   <div className="resonance-vignette"/>
   <div className="resonance-horizon"/>
   <div className="resonance-seed"/>
  </div>
  <div className="sado-content">
   <div className="intro-center">
    <h1 id="welcome-title" className="intro-logo particle-logo" aria-label="Sado AI"><span className="wordmark-sado" data-wordmark="Sado">Sado</span><span className="ai"><span className="ltr">A</span><span className="ltr">I</span></span><ParticleWordmark/></h1>
    <WelcomeCopy locale={locale}/>
    <div className="eq" aria-hidden="true">{bars.map((b,i)=><i key={i} style={{"--h":b.height+"px","--phase":b.phase+"s"} as CSSProperties}/>)}</div>
   </div>
   <button id="startBtn" className="intro-start" type="button" onClick={()=>{setSettled(true);setCopySettled(true);onStart("main")}} onAnimationEnd={event=>{if(event.target===event.currentTarget&&event.animationName==="hero-action-in")setSettled(true)}} disabled={status!=="ready"}><span>{status==="loading"?tr("Tayyorlanmoqda…","Подготовка…","Loading…"):status==="error"?tr("Yuklanmadi","Ошибка загрузки","Load failed"):tr("Boshlash","Начать","Start")}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
   {status==="error"&&<p className="sado-welcome-error" role="alert">{tr("Ilova yuklanmadi.","Не удалось загрузить приложение.","The application could not load.")} <button type="button" onClick={()=>location.reload()}>{tr("Qayta yuklash","Перезагрузить","Reload")}</button></p>}
  </div>
  <button type="button" className="resonance-motion" aria-label={systemReduce?tr("Animatsiya o'chiq","Анимация отключена","Motion off"):paused?tr("Animatsiyani yoqish","Включить анимацию","Resume motion"):tr("Animatsiyani to'xtatish","Остановить анимацию","Pause motion")} title={systemReduce?tr("Tizim animatsiyani cheklagan","Анимация ограничена системой","Motion limited by system"):paused?tr("Animatsiyani yoqish","Включить анимацию","Resume motion"):tr("Animatsiyani to'xtatish","Остановить анимацию","Pause motion")} aria-pressed={still} disabled={systemReduce} onClick={toggleMotion}>
   <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{still?<path d="m8 5 12 7-12 7Z"/>:<><path d="M9 5v14m6-14v14"/></>}</svg>
  </button>
  <div className="welcome-actions"><button type="button" className="sado-theme-toggle" disabled={status==="loading"} data-sado-theme-toggle aria-label="Light mode" title="Light mode" aria-pressed="false"><svg className="theme-orbit" viewBox="0 0 44 44" fill="none" aria-hidden="true" focusable="false"><path d="M5 22 A17 17 0 0 1 39 22" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/></svg><svg className="theme-sun" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg><svg className="theme-moon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.8 15.2A9 9 0 0 1 8.8 3.2 9 9 0 1 0 20.8 15.2Z"/></svg></button><div className="sado-locale-control"><select className="sado-language welcome-language" aria-label="Language / Til / Язык" value={locale} onChange={e=>onLocale(e.target.value)}><option value="uz">O'zbekcha</option><option value="ru">Русский</option><option value="en">English</option></select><button type="button" className="sado-locale-trigger" data-locale-trigger aria-label="Til" aria-haspopup="menu" aria-expanded="false" aria-controls="welcome-locale-menu" hidden={true}><svg className="locale-globe" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span className="locale-label" data-locale-label>O'zbekcha</span><svg className="locale-chevron" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></button><div className="sado-locale-menu" id="welcome-locale-menu" role="menu" aria-label="Til" hidden={true}><div className="locale-menu-heading" aria-hidden="true"><svg className="locale-heading-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span data-locale-heading>Tilni tanlang</span></div><button type="button" role="menuitemradio" aria-checked="true" tabIndex={-1} data-locale-option="uz"><span className="locale-monogram" aria-hidden="true">UZ</span><span className="locale-option-name">O'zbekcha</span><svg className="locale-check" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4.5 10 3.5 3.5 7.5-7.5"/></svg></button><button type="button" role="menuitemradio" aria-checked="false" tabIndex={-1} data-locale-option="ru"><span className="locale-monogram" aria-hidden="true">RU</span><span className="locale-option-name">Русский</span><svg className="locale-check" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4.5 10 3.5 3.5 7.5-7.5"/></svg></button><button type="button" role="menuitemradio" aria-checked="false" tabIndex={-1} data-locale-option="en"><span className="locale-monogram" aria-hidden="true">EN</span><span className="locale-option-name">English</span><svg className="locale-check" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4.5 10 3.5 3.5 7.5-7.5"/></svg></button></div></div></div>
  <LivingSignal locale={locale} paused={still} ready={status==="ready"} onStart={()=>{setSettled(true);setCopySettled(true);onStart("main")}}/>
  <div className="resonance-exit" aria-hidden="true"/>
 </main>
}
