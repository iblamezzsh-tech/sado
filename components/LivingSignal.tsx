"use client";
import {useRef,useState,useEffect} from "react";
import type {CSSProperties} from "react";
import "./living-signal.css";

const content={
 uz:{open:"Qanday ishlaydi?",close:"Yopish",eyebrow:"SADO AI / Muloqot",title:"Turli usullar. Bir tushuncha.",intro:"Imo-ishora, matn va ovoz — suhbat uchun uchta yo'l.",demo:"Tasviriy namuna",choose:"Muloqot usullari",sample:"Bir stakan suv, iltimos.",reply:"Albatta.",partner:"Suhbatdosh",you:"Siz",story:"Bir oddiy suhbat",storyBody:"Kafeda buyurtma berish uchun ikki kishi bir qurilmadan foydalanishi mumkin. Biri yozadi, ikkinchisi o'qiydi yoki gapiradi.",contexts:"Har xil vaziyatlar uchun",contextsList:["Rahbariyat","Ta’lim","Tibbiyot","Muzokara"],cta:"Muloqotni boshlash",note:"Ishoralarni tanish tajribaviy. Natijani tekshiring. Bu namoyish jonli tarjima emas.",modes:[["Imo-ishora","Matnga","Kamera orqali ayrim qo'l ishoralari aniqlanadi. Natijani tekshirib, gap tuzing."],["Matn","Ovozga","Yozgan fikringizni suhbatdoshingizga ovoz orqali yetkazing."],["Ovoz","Matnga","Suhbatdoshingiz nutqini yozuv ko'rinishida o'qing."]]},
 ru:{open:"Как это работает?",close:"Закрыть",eyebrow:"SADO AI / Общение",title:"Разные способы. Взаимопонимание.",intro:"Жесты, текст и голос — три способа общения.",demo:"Иллюстрация",choose:"Способы общения",sample:"Стакан воды, пожалуйста.",reply:"Конечно.",partner:"Собеседник",you:"Вы",story:"Один простой разговор",storyBody:"В кафе два человека могут общаться с помощью одного устройства: один пишет, другой читает или говорит.",contexts:"Для разных ситуаций",contextsList:["Руководство","Образование","Медицина","Переговоры"],cta:"Начать общение",note:"Распознавание жестов экспериментальное. Проверяйте результат. Это иллюстрация, а не живой перевод.",modes:[["Жесты","В текст","Камера распознаёт некоторые жесты рук. Проверьте результат и составьте фразу."],["Текст","В речь","Озвучьте написанное для собеседника."],["Речь","В текст","Читайте речь собеседника в виде текста."]]},
 en:{open:"How it works",close:"Close",eyebrow:"SADO AI / Communication",title:"Different ways. Shared understanding.",intro:"Gestures, text and voice — three ways to communicate.",demo:"Illustrative example",choose:"Communication modes",sample:"A glass of water, please.",reply:"Of course.",partner:"Conversation partner",you:"You",story:"One everyday conversation",storyBody:"At a café, two people can use one device to communicate. One types; the other reads or speaks.",contexts:"For different situations",contextsList:["Management","Education","Healthcare","Meetings"],cta:"Start communicating",note:"Gesture recognition is experimental. Review results. This is an illustration, not live translation.",modes:[["Gesture","To text","The camera recognizes some hand gestures. Review the result and build a message."],["Text","To speech","Let your conversation partner hear what you type."],["Speech","To text","Read your conversation partner’s speech as text."]]}
};
function SignalIcon({mode}:{mode:number}){
 return <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
 {mode===0?<><path d="M24 40V22a4 4 0 0 1 8 0v12-19a4 4 0 0 1 8 0v19-15a4 4 0 0 1 8 0v18-9a4 4 0 0 1 8 0v17c0 12-7 19-20 19-8 0-13-4-17-10l-8-11a5 5 0 0 1 7-7l6 4Z"/><circle cx="13" cy="21" r="2"/><circle cx="60" cy="13" r="2"/></>:mode===1?<><rect x="12" y="17" width="48" height="37" rx="8"/><path d="M22 29h28M22 37h22M22 45h15"/></>:<>{[16,25,39,53,32,19,11].map((v,i)=><path key={i} d={`M${12+i*8} ${36-v/2}v${v}`}/>)}</>}
 </svg>
}
export default function LivingSignal({locale,paused,ready,onStart}:{locale:string;paused:boolean;ready:boolean;onStart:()=>void}){
 const c=content[locale as keyof typeof content]||content.uz;
 const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null);
 const [mode,setMode]=useState(0);
 function close(){dialog.current?.close()}
 function launch(){const d=dialog.current;if(!d)return;setMode(0);d.showModal();d.scrollTop=0;}
 useEffect(()=>{const d=dialog.current;if(!d)return;const restore=()=>trigger.current?.focus({preventScroll:true});d.addEventListener("close",restore);return()=>d.removeEventListener("close",restore)},[]);
 return <>
 <button ref={trigger} type="button" className="living-guide-trigger" onClick={launch} aria-haspopup="dialog"><span className="guide-index" aria-hidden="true">01</span><span>{c.open}</span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M5 19 19 5M7 5h12v12"/></svg></button>
 <dialog className="living-guide" ref={dialog} aria-labelledby="living-title" data-motion={paused?"paused":"playing"}>
  <div className="guide-head"><span>{c.eyebrow}</span><button type="button" autoFocus onClick={close} aria-label={c.close}><svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="1.7"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>
  <section className="guide-intro"><span className="guide-overline">01 / 03</span><h2 id="living-title">{c.title}</h2><p>{c.intro}</p></section>
  <section className="guide-transform">
   <div className="guide-mode-list" role="group" aria-label={c.choose}>{c.modes.map((m,i)=><button key={i} type="button" aria-pressed={mode===i} onClick={()=>setMode(i)}><span className="guide-mode-number">0{i+1}</span><span>{m[0]} <span aria-hidden="true">→</span> {m[1]}</span><span className="guide-mode-dot" aria-hidden="true"/></button>)}</div>
   <div className="guide-stage" data-mode={mode}>
    <div className="guide-orbits" aria-hidden="true"><i/><i/><i/></div>
    <div className="guide-stage-caption">{c.demo}</div>
    <div className="guide-flow" key={mode}><div className="guide-flow-input"><SignalIcon mode={mode}/><span>{c.modes[mode][0]}</span></div><div className="guide-pulse" aria-hidden="true">{Array.from({length:7},(_,i)=><i key={i} style={{"--i":i} as CSSProperties}/>)}</div><div className="guide-flow-output">{mode===1?<><SignalIcon mode={2}/><span>{c.sample}</span></>:<p>{c.sample}</p>}</div></div>
    <p className="guide-explanation" aria-live="polite">{c.modes[mode][2]}</p>
   </div>
   <p className="guide-note">{c.note}</p>
  </section>
  <section className="guide-story"><div><span className="guide-overline">02 / 03</span><h2>{c.story}</h2><p>{c.storyBody}</p></div><div className="guide-exchange"><div><span>{c.you}</span><p>{c.sample}</p></div><div><span>{c.partner}</span><p>{c.reply}</p></div><svg viewBox="0 0 400 50" preserveAspectRatio="none" aria-hidden="true"><path d="M0 25H130Q145 25 150 12T170 25T190 38T210 25T230 12T250 25H400" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg></div></section>
  <section className="guide-contexts"><span className="guide-overline">03 / 03</span><h2>{c.contexts}</h2><div>{c.contextsList.map((name,i)=><span key={name}><small>0{i+1}</small>{name}</span>)}</div></section>
  <button className="guide-start" type="button" disabled={!ready} onClick={()=>{close();onStart()}}>{c.cta}<span aria-hidden="true">↗</span></button>
 </dialog></>
}
