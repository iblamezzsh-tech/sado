/* Accessible language instrument. Native selects remain as a startup fallback. */
(()=>{
 const copy={uz:{name:"O'zbekcha",label:"Til",heading:"Tilni tanlang"},ru:{name:"Русский",label:"Язык",heading:"Выберите язык"},en:{name:"English",label:"Language",heading:"Choose language"}};
 const controls=[...document.querySelectorAll(".sado-locale-control")].map(root=>({root,select:root.querySelector("select"),trigger:root.querySelector("[data-locale-trigger]"),menu:root.querySelector(".sado-locale-menu")})).filter(c=>c.select&&c.trigger&&c.menu);
 let active=null;
 const options=c=>[...c.menu.querySelectorAll("[data-locale-option]")];
 // A brief globe turn acknowledges a real language change, not menu opening.
 const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
 function turnGlobe(c){
  const globe=c.trigger.querySelector(".locale-globe");
  if(!globe||typeof globe.animate!=="function"||motion.matches||
     !globe.getClientRects().length||getComputedStyle(c.trigger).visibility==="hidden"||
     c.root.closest('#intro[data-motion="paused"]'))return;
  c.globeAnimation?.cancel();
  c.labelAnimation?.cancel();
  const label=c.trigger.querySelector(".locale-label");
  c.labelAnimation=label?.animate([{opacity:.65,transform:"translateY(3px)"},{opacity:1,transform:"translateY(0px)"}],{duration:260,easing:"cubic-bezier(.2,.75,.2,1)",fill:"none"});
  c.globeAnimation=globe.animate([
   {transform:"rotateY(0deg)",offset:0},
   {transform:"rotateY(180deg)",offset:.5},
   {transform:"rotateY(360deg)",offset:1}
  ],{duration:480,easing:"cubic-bezier(.25,.65,.3,1)",fill:"none"});
 }
 motion.addEventListener?.("change",e=>{if(e.matches)for(const c of controls){c.globeAnimation?.cancel();c.labelAnimation?.cancel()}});
 function sync(){
  const lang=window.sadoLocale?.()||document.documentElement.lang||"uz",item=copy[lang]||copy.uz;
  for(const c of controls){
   const previous=c.root.dataset.activeLocale;
   c.select.value=lang;
   c.root.dataset.activeLocale=lang;
   c.trigger.querySelector("[data-locale-label]").textContent=c.root.closest("#intro")?item.name:lang.toUpperCase();
   c.trigger.setAttribute("aria-label",item.label+": "+item.name);
   c.menu.setAttribute("aria-label",item.label);
   c.menu.querySelector("[data-locale-heading]").textContent=item.heading;
   for(const opt of options(c))opt.setAttribute("aria-checked",String(opt.dataset.localeOption===lang));
   if(previous&&previous!==lang)turnGlobe(c);
  }
 }
 function position(c){
  if(!c.native)return;
  const r=c.trigger.getBoundingClientRect(),width=Math.min(236,window.innerWidth-24);
  c.menu.style.setProperty("--menu-width",width+"px");
  const x=Math.max(12,Math.min(window.innerWidth-width-12,r.right-width));
  c.menu.style.setProperty("--menu-x",x+"px");
  c.menu.style.setProperty("--menu-y",(r.bottom+10)+"px");
  if(c.menu.matches(":popover-open")){const h=c.menu.offsetHeight;const y=r.bottom+10+h<=window.innerHeight-12?r.bottom+10:Math.max(12,Math.min(r.top-h-10,window.innerHeight-h-12));c.menu.style.setProperty("--menu-y",y+"px");}
 }
 function close(c,restore=false){
  if(!c)return;
  if(c.native&&c.menu.matches(":popover-open"))c.menu.hidePopover();
  c.menu.hidden=true;c.trigger.setAttribute("aria-expanded","false");
  if(active===c)active=null;
  if(restore)c.trigger.focus({preventScroll:true});
 }
 function open(c,first=false){
  if(active===c){close(c,true);return}
  close(active);sync();active=c;c.menu.hidden=false;c.trigger.setAttribute("aria-expanded","true");
  position(c);
  if(c.native){c.menu.showPopover();position(c)}
  const opts=options(c),selected=opts.find(x=>x.getAttribute("aria-checked")==="true");
  (first?opts[0]:selected||opts[0])?.focus({preventScroll:true});
 }
 for(const c of controls){
  c.native=typeof c.menu.showPopover==="function";
  if(c.native){c.menu.setAttribute("popover","manual");c.menu.classList.add("is-top-layer")}
  c.trigger.hidden=false;c.select.hidden=true;c.select.tabIndex=-1;
  c.trigger.addEventListener("click",()=>open(c));
  c.trigger.addEventListener("keydown",e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(active!==c)open(c,e.key==="ArrowDown");if(e.key==="ArrowUp")options(c).at(-1)?.focus()}});
  c.menu.addEventListener("click",e=>{const opt=e.target.closest?.("[data-locale-option]");if(!opt)return;const lang=opt.dataset.localeOption;if(copy[lang])window.sadoSetLocale?.(lang);close(c,true)});
  c.menu.addEventListener("keydown",e=>{
   const opts=options(c),i=opts.indexOf(document.activeElement);
   if(e.key==="Escape"){e.preventDefault();close(c,true);return}
   if(e.key==="Tab"){close(c,true);return}
   if(["ArrowDown","ArrowUp","Home","End"].includes(e.key)){e.preventDefault();const n=e.key==="Home"?0:e.key==="End"?opts.length-1:(i+(e.key==="ArrowDown"?1:-1)+opts.length)%opts.length;opts[n]?.focus({preventScroll:true})}
  });
 }
 document.addEventListener("pointerdown",e=>{if(active&&!active.root.contains(e.target))close(active)});
 document.addEventListener("focusin",e=>{if(active&&!active.root.contains(e.target))close(active)});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&active){e.preventDefault();close(active,true)}});
 window.addEventListener("resize",()=>{if(active)position(active)});
 window.addEventListener("scroll",()=>{if(active)close(active)},{passive:true,capture:true});
 window.addEventListener("sado:locale",sync);sync();
})();
