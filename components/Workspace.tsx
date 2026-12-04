"use client";
import {useEffect,useState} from "react";
import {markup} from "../features/legacy/markup";
const sources=["https://cdn.jsdelivr.net/npm/@mediapipe/drawing_utils@0.3.1675466124/drawing_utils.js","https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/hands.js","/sado/workspace.js","/sado/motion.js"];
let boot:Promise<void>|undefined;
function load(src:string){return new Promise<void>((resolve,reject)=>{const tag=document.createElement("script");tag.src=src;tag.async=false;tag.onload=()=>resolve();tag.onerror=()=>reject(new Error(src));document.body.appendChild(tag);});}
export default function Workspace(){const [error,setError]=useState(false);useEffect(()=>{if(!boot)boot=(async()=>{for(const src of sources){try{await load(src)}catch(e){if(src.startsWith("/"))throw e;}}})();boot.catch(()=>setError(true));},[]);return <><noscript>Ilova ishlashi uchun JavaScript kerak.</noscript>{error&&<p role="alert">Ilova yuklanmadi. Sahifani yangilang.</p>}<div className="legacy-root" dangerouslySetInnerHTML={{__html:markup}}/></>}
