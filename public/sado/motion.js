/* Workspace motion only. Welcome typography and transition choreography are unchanged. */
(()=>{
 if(window.__sadoMotionEnhancements)return;
 window.__sadoMotionEnhancements=true;
 const media=matchMedia("(prefers-reduced-motion: reduce)");
 const watched=".result-sentence, .token-pill, .transcript-box, .quick-replies .qr-btn";
 const activeAnimations=new Set(),ripples=new Map();
 let enabled=false;
 const observer=new MutationObserver(records=>{
  if(!enabled)return;
  const nodes=new Set();
  for(const record of records)for(const node of record.addedNodes){
   if(node.nodeType!==1)continue;
   if(node.matches?.(watched))nodes.add(node);
   node.querySelectorAll?.(watched).forEach(el=>nodes.add(el));
  }
  for(const el of nodes){
   if(typeof el.animate!=="function")continue;
   const a=el.animate([{opacity:0,transform:"translateY(8px) scale(.98)"},{opacity:1,transform:"translateY(0) scale(1)"}],{duration:420,easing:"cubic-bezier(.2,.8,.2,1)"});
   activeAnimations.add(a);a.finished.catch(()=>{}).finally(()=>activeAnimations.delete(a));
  }
 });
 function click(event){
  const target=event.target.closest?.("button, .btn, .chip-action");
  if(!enabled||!target||target.closest("#intro, #audienceModal")||target.disabled)return;
  const rect=target.getBoundingClientRect(),ripple=document.createElement("span"),size=Math.max(rect.width,rect.height)*1.25;
  ripple.setAttribute("aria-hidden","true");
  Object.assign(ripple.style,{position:"absolute",width:size+"px",height:size+"px",left:(event.clientX?event.clientX-rect.left:rect.width/2)-size/2+"px",top:(event.clientY?event.clientY-rect.top:rect.height/2)-size/2+"px",borderRadius:"50%",pointerEvents:"none",background:"rgba(255,255,255,.22)",transform:"scale(0)",opacity:"1",transition:"transform .55s ease, opacity .55s ease",zIndex:"0"});
  target.appendChild(ripple);
  const frame=requestAnimationFrame(()=>{ripple.style.transform="scale(1)";ripple.style.opacity="0"});
  const timer=setTimeout(()=>{ripple.remove();ripples.delete(ripple)},600);
  ripples.set(ripple,{frame,timer});
 }
 function stop(){if(!enabled)return;enabled=false;observer.disconnect();document.removeEventListener("click",click);for(const a of activeAnimations)a.cancel();activeAnimations.clear();for(const [el,r] of ripples){cancelAnimationFrame(r.frame);clearTimeout(r.timer);el.remove()}ripples.clear();}
 function sync(){if(media.matches||document.hidden){stop();return}if(enabled)return;enabled=true;document.addEventListener("click",click,{passive:true});observer.observe(document.body,{childList:true,subtree:true});}
 media.addEventListener?.("change",sync);document.addEventListener("visibilitychange",sync);window.addEventListener("pagehide",stop);window.addEventListener("pageshow",sync);sync();
})();
