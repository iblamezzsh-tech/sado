"use client";
import {useEffect,useState} from "react";
import {markup} from "../features/legacy/markup";
import Welcome from "./Welcome";
const workspaceMarkup={__html:markup};
declare global {interface Window {sadoWorkspaceReady?:boolean;startApp?:(mode?:string)=>void;resetHands?:()=>void;}}
let boot:Promise<void>|undefined;
function load(src:string,timeout=10000){return new Promise<void>((resolve,reject)=>{const tag=document.createElement("script");tag.src=src;tag.async=false;const timer=window.setTimeout(()=>{tag.remove();reject(new Error(src));},timeout);tag.onload=()=>{clearTimeout(timer);resolve()};tag.onerror=()=>{clearTimeout(timer);tag.remove();reject(new Error(src))};document.body.appendChild(tag);});}
export default function Workspace(){const [status,setStatus]=useState<"loading"|"ready"|"error">("loading");
useEffect(()=>{let active=true;if(!boot)boot=load("/sado/camera-runtime.js").then(()=>load("/sado/vision.js")).then(()=>load("/sado/sequence.js")).then(()=>load("/sado/sequence-studio.js")).then(()=>load("/sado/uzslr-bridge.js")).then(()=>load("/sado/workspace.js")).then(()=>{if(!window.sadoWorkspaceReady)throw new Error("Workspace initialization failed");});boot.then(()=>{if(active)setStatus("ready");}).catch(()=>{if(active)setStatus("error");});return()=>{active=false}},[]);
useEffect(()=>{if(status!=="ready")return;void load("/sado/motion.js").catch(()=>{});},[status]);
return <><Welcome status={status} onStart={mode=>window.startApp?.(mode)}/><div className="legacy-root" dangerouslySetInnerHTML={workspaceMarkup}/><noscript>Ilova ishlashi uchun JavaScript kerak.</noscript></>}
