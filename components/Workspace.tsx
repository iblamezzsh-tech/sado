"use client";
import {useEffect,useState} from "react";
import {markup} from "../features/legacy/markup";
import Welcome from "./Welcome";
import OfflineSupport from "./OfflineSupport";
const workspaceMarkup={__html:markup};
declare global {interface Window {sadoWorkspaceReady?:boolean;sadoSetLocale?:(locale:string)=>void;startApp?:(mode?:string)=>void;resetHands?:()=>void;}}
let boot:Promise<void>|undefined;
function load(src:string,timeout=10000){return new Promise<void>((resolve,reject)=>{const tag=document.createElement("script");tag.src=src;tag.async=false;const timer=window.setTimeout(()=>{tag.remove();reject(new Error(src));},timeout);tag.onload=()=>{clearTimeout(timer);resolve()};tag.onerror=()=>{clearTimeout(timer);tag.remove();reject(new Error(src))};document.body.appendChild(tag);});}
export default function Workspace(){const [status,setStatus]=useState<"loading"|"ready"|"error">("loading");
const [locale,setLocale]=useState("uz");
const changeLocale=(value:string)=>{if(!["uz","ru","en"].includes(value))return;setLocale(value);document.documentElement.lang=value;try{localStorage.setItem("sado.locale",value)}catch{}window.sadoSetLocale?.(value)};
useEffect(()=>{try{const saved=localStorage.getItem("sado.locale");if(saved&&["uz","ru","en"].includes(saved)){setLocale(saved);document.documentElement.lang=saved}}catch{};const sync=(event:Event)=>setLocale((event as CustomEvent<string>).detail);window.addEventListener("sado:locale",sync);return()=>window.removeEventListener("sado:locale",sync)},[]);
useEffect(()=>{let active=true;if(!boot)boot=load("/sado/theme.js").then(()=>load("/sado/locales.js")).then(()=>load("/sado/i18n.js")).then(()=>load("/sado/preferences.js").catch(()=>{})).then(()=>load("/sado/core.js")).then(()=>Promise.all([load("/sado/vision.js"),load("/sado/audio.js"),load("/sado/language.js")])).then(()=>load("/sado/temporal.js")).then(()=>load("/sado/tracking.js")).then(()=>load("/sado/camera.js")).then(()=>load("/sado/recognition-gate.js")).then(()=>load("/sado/workspace.js")).then(()=>{if(!window.sadoWorkspaceReady)throw new Error("Workspace initialization failed");});boot.then(()=>{if(active)setStatus("ready");}).catch(()=>{if(active)setStatus("error");});return()=>{active=false}},[]);
useEffect(()=>{if(status!=="ready")return;void load("/sado/motion.js").catch(()=>{});},[status]);
return <><OfflineSupport/><Welcome status={status} locale={locale} onLocale={changeLocale} onStart={mode=>window.startApp?.(mode)}/><div className="legacy-root" dangerouslySetInnerHTML={workspaceMarkup}/><noscript>Ilova ishlashi uchun JavaScript kerak.</noscript></>}
