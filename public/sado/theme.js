/* Theme changes are local; never rebuild or reset the communication workspace. */
(()=>{
 const key="sado.theme";
 let mode="dark";try{const saved=localStorage.getItem(key);if(saved==="light"||saved==="dark")mode=saved}catch{}
 const copy={uz:["Yorug‘ rejimga o‘tish","Qorong‘i rejimga o‘tish"],ru:["Включить светлую тему","Включить тёмную тему"],en:["Switch to light mode","Switch to dark mode"]};
 function sync(){const label=(copy[document.documentElement.lang]||copy.uz)[mode==="light"?1:0];document.querySelectorAll("[data-sado-theme-toggle]").forEach(b=>{b.setAttribute("aria-label",label);b.title=label;b.setAttribute("aria-pressed",String(mode==="light"))})}
 function apply(value){if(value!=="light"&&value!=="dark")return;mode=value;document.documentElement.dataset.theme=mode;try{localStorage.setItem(key,mode)}catch{};sync();}
 document.addEventListener("click",e=>{if(e.target.closest?.("[data-sado-theme-toggle]"))apply(mode==="dark"?"light":"dark")});
 window.addEventListener("sado:locale",sync);
 window.addEventListener("storage",e=>{if(e.key===key&&(e.newValue==="dark"||e.newValue==="light"))apply(e.newValue)});
 apply(mode);
})();
