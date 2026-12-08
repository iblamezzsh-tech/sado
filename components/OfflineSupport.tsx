"use client";
import {useEffect} from "react";
export default function OfflineSupport(){
 useEffect(()=>{
  if(process.env.NODE_ENV!=="production"||!("serviceWorker" in navigator))return;
  let disposed=false;
  function warm(){if(disposed||!navigator.serviceWorker.controller)return;const urls=performance.getEntriesByType("resource").map(x=>x.name).filter(x=>{try{const u=new URL(x);return u.origin===location.origin&&(u.pathname.startsWith("/_next/static/")||u.pathname.startsWith("/sado/"))}catch{return false}});navigator.serviceWorker.controller.postMessage({type:"SADO_WARM_PUBLIC_ASSETS",urls});}
  navigator.serviceWorker.addEventListener("controllerchange",warm);
  window.addEventListener("online",warm);
  void navigator.serviceWorker.register("/sw.js",{scope:"/"}).then(()=>navigator.serviceWorker.ready).then(warm).catch(()=>{});
  return()=>{disposed=true;navigator.serviceWorker.removeEventListener("controllerchange",warm);window.removeEventListener("online",warm)};
 },[]);
 return null;
}
