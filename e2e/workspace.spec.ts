import {test,expect,type Page} from "@playwright/test";
async function pickLocale(page:Page,scope:string,locale:string){const root=page.locator(scope);await root.locator("[data-locale-trigger]").click();await root.locator(`[data-locale-option="${locale}"]`).click();}
test("welcome remains centered and cannot scroll at desktop and mobile dimensions",async({page})=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());
 for(const [width,height] of [[1363,586],[1280,720],[1920,1080],[390,844],[360,640],[320,568],[844,390]]){
  await page.setViewportSize({width,height});await page.goto("/");
  await expect(page.locator("#startBtn")).toBeEnabled();
  await expect(page.getByRole("heading",{name:"Sado AI",exact:true})).toBeVisible();
  await expect(page.locator(".sado-description")).toHaveText("Gapirish va eshitish imkoniyatlari cheklangan insonlar uchun imo-ishora, matn va ovoz orqali muloqot qilishga yordam beruvchi platforma.");
  await expect(page.locator("#intro")).not.toContainText("Tajribaviy versiya");
  await expect(page.locator(".sado-flow")).toBeVisible();
  await page.waitForTimeout(1150);
  await expect(page.locator(".ribbon-left path")).toHaveCount(36);
  const letters=page.locator("#welcome-title .ai .ltr");await expect(letters).toHaveCount(2);for(const letter of await letters.all()){await expect(letter).toHaveCSS("background-clip","text");await expect(letter).toHaveCSS("-webkit-text-fill-color","rgba(0, 0, 0, 0)");await expect(letter).toHaveCSS("color","rgba(0, 0, 0, 0)");}
  const measure=()=>page.evaluate(()=>{const root=document.getElementById("intro")!;const a=root.getBoundingClientRect();const items=["#welcome-title",".sado-description",".eq","#startBtn"].map(s=>{const r=document.querySelector(s)!.getBoundingClientRect();return {top:r.top,bottom:r.bottom,left:r.left,right:r.right};});return {a:{top:a.top,bottom:a.bottom,left:a.left,right:a.right},items,scroll:root.scrollTop,docScroll:window.scrollY,overflow:document.documentElement.scrollHeight>innerHeight,center:(items[0].top+items[3].bottom)/2};});
  const before=await measure();
  expect(Math.abs(before.a.top)).toBeLessThan(1);expect(Math.abs(before.a.bottom-height)).toBeLessThan(2);
  for(const item of before.items){expect(item.top).toBeGreaterThanOrEqual(0);expect(item.bottom).toBeLessThanOrEqual(height);expect(item.left).toBeGreaterThanOrEqual(0);expect(item.right).toBeLessThanOrEqual(width);}
  expect(Math.abs(before.center-height/2)).toBeLessThan(30);expect(before.overflow).toBeFalsy();
  await page.mouse.move(width/2,height/2);await page.mouse.wheel(0,1200);await page.waitForTimeout(150);
  const after=await measure();expect(after.scroll).toBe(0);expect(after.docScroll).toBe(0);expect(Math.abs(after.center-before.center)).toBeLessThan(2);
  await expect(page.locator("#cloudConsent")).not.toBeChecked();await expect(page.locator("#acceptGesture")).toBeDisabled();
 }
});
test("start opens audience selection",async({page})=>{await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.goto("/");await page.locator("#startBtn").click();await expect(page.locator("#audienceModal")).toBeVisible();await expect(page.locator("#intro")).toBeHidden();});
test("cloud disabled without operator opt-in",async({request})=>{const r=await request.get("/api/cloud/status");expect(await r.json()).toEqual({gemini:false,mux:false});});

test("reduced motion preserves layout and stops background motion",async({page})=>{await page.emulateMedia({reducedMotion:"reduce"});await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.goto("/");await expect(page.locator("#startBtn")).toBeEnabled();await expect(page.locator("#welcome-title")).toBeInViewport();expect(await page.locator(".resonance-field").evaluate(el=>getComputedStyle(el).animationName)).toBe("none");});

test("motion switch pauses and resumes the unified signal",async({page})=>{await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.goto("/");await expect(page.locator("#startBtn")).toBeEnabled();const toggle=page.getByRole("button",{name:"Animatsiyani to'xtatish"});await toggle.click();await expect(page.locator("#intro")).toHaveAttribute("data-motion","paused");await expect(page.locator(".resonance-field")).toHaveCSS("animation-name","none");await expect(page.locator(".eq i").first()).toHaveCSS("animation-name","none");await page.getByRole("button",{name:"Animatsiyani yoqish"}).click();await expect(page.locator("#intro")).toHaveAttribute("data-motion","playing");await expect(page.locator(".eq i").first()).toHaveCSS("animation-name","resonance-wave");});
test("paused motion starts without animated transition and moves focus",async({page})=>{await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.goto("/");await page.getByRole("button",{name:"Animatsiyani to'xtatish"}).click();await page.locator("#startBtn").click();await expect(page.locator("#intro")).toBeHidden();await expect(page.locator("#audienceModal button").first()).toBeFocused();});

test("motion preference survives a reload",async({page})=>{await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.goto("/");await page.getByRole("button",{name:"Animatsiyani to'xtatish"}).click();await page.reload();await expect(page.locator("#intro")).toHaveAttribute("data-motion","paused");await expect(page.getByRole("button",{name:"Animatsiyani yoqish"})).toBeVisible();});
test("capture welcome desktop and mobile",async({page},testInfo)=>{await page.route("**/sado/vendor/hands/**",route=>route.abort());for(const [width,height] of [[1440,900],[390,844]]){await page.setViewportSize({width,height});await page.goto("/");await expect(page.locator("#startBtn")).toBeEnabled();await page.waitForTimeout(1400);await page.screenshot({path:testInfo.outputPath("welcome-"+width+".png"),animations:"allow"});}});

test("welcome loads its bundled typography instead of system fallback",async({page})=>{await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.goto("/");await page.evaluate(async()=>{await document.fonts.ready});expect(await page.evaluate(()=>document.fonts.check('800 64px "Manrope Variable"',"SadoAI"))).toBeTruthy();await expect(page.locator(".wordmark-sado")).toHaveCSS("font-family",/Manrope Variable/);await expect(page.locator(".sado-description")).toHaveCSS("font-family",/Manrope Variable/);});

test("start stages the real destination before the welcome exits, then unlocks it",async({page})=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());
 await page.goto("/");await expect(page.locator("#startBtn")).toBeEnabled();
 await page.locator("#startBtn").click();
 const modal=page.locator("#audienceModal");
 await expect(modal).toHaveClass(/sado-arriving-active/);
 await expect(modal).toHaveAttribute("inert","");
 await expect(page.locator(".sado-entry-signal")).toHaveCount(1);
 await expect(page.locator(".sado-brand-flight")).toHaveCount(1);
 await expect(page.locator("#intro")).toHaveClass(/leaving/);
 await expect(page.locator(".app-shell")).toHaveAttribute("inert","");
 await expect(page.locator("#intro")).toBeHidden();
 await expect(modal).toHaveClass(/sado-arrived/);
 await expect(page.locator(".sado-entry-signal")).toHaveCount(0);
 await expect(page.locator(".sado-brand-flight")).toHaveCount(0);
 await expect(modal).not.toHaveAttribute("inert","");
 await expect(modal.locator("button").first()).toBeFocused();
});
test("capture transition destination desktop and mobile",async({page},testInfo)=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());
 for(const [width,height] of [[1440,900],[390,844]]){
  await page.setViewportSize({width,height});await page.goto("/");
  await expect(page.locator("#startBtn")).toBeEnabled();await page.locator("#startBtn").click();
  await expect(page.locator(".sado-entry-signal")).toHaveCount(1);
  await page.waitForTimeout(300);
  await page.screenshot({path:testInfo.outputPath("transition-wave-"+width+".png")});
  await page.waitForTimeout(350);
  await page.screenshot({path:testInfo.outputPath("transition-mid-"+width+".png")});
  await expect(page.locator("#intro")).toBeHidden();await expect(page.locator("#audienceModal")).toBeVisible();
  await page.screenshot({path:testInfo.outputPath("transition-"+width+".png")});
 }
});

test("entry signal cleans up on viewport resize and preserves keyboard focus",async({page})=>{await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.goto("/");await expect(page.locator("#startBtn")).toBeEnabled();await page.locator("#startBtn").click();await expect(page.locator(".sado-entry-signal")).toHaveCount(1);await page.setViewportSize({width:390,height:844});await expect(page.locator("#intro")).toBeHidden();await expect(page.locator(".sado-entry-signal")).toHaveCount(0);await expect(page.locator("#audienceModal button").first()).toBeFocused();});

test("context onboarding presents four real options and remains responsive",async({page},testInfo)=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());
 await page.emulateMedia({reducedMotion:"reduce"});
 for(const [width,height] of [[1365,600],[390,844],[320,568]]){
  await page.setViewportSize({width,height});await page.goto("/");
  await page.locator("#startBtn").click();
  const dialog=page.locator("#audienceModal");await expect(dialog).toBeVisible();
  await expect(dialog.locator(".audience-option")).toHaveCount(4);
  await expect(dialog.locator(".context-art")).toHaveCount(4);
  await expect(dialog.locator("#audienceTitle")).toHaveText("Qayerda va kim bilan muloqot qilasiz?");
  expect(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBeTruthy();
  for(const card of await dialog.locator(".audience-option").all()){await card.scrollIntoViewIfNeeded();await expect(card).toBeInViewport();}
  await dialog.evaluate(el=>el.scrollTop=0);
  await page.screenshot({path:testInfo.outputPath("transition-context-"+width+".png")});
 }
});

test("command bar tracks real context and direct navigation",async({page},testInfo)=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.addInitScript(()=>{if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 for(const [width,height] of [[1365,768],[390,844],[320,568]]){
  await page.setViewportSize({width,height});await page.goto("/");
  await page.locator("#startBtn").click();await page.locator('[data-audience="hospital"]').click();
  const bar=page.locator("#commandBar");await expect(bar).toBeVisible();await expect(page.locator("#commandContextLabel")).toHaveText("Tibbiyot");
  const rect=await bar.boundingBox();expect(rect!.x).toBeGreaterThanOrEqual(0);expect(rect!.x+rect!.width).toBeLessThanOrEqual(width+1);
  await expect(page.locator("#menuBtn,#drawer,#drawerOverlay")).toHaveCount(0);
  await page.locator('.command-tab[data-view="tts"]').click();
  await expect(page.locator("#view-tts")).toBeVisible();await expect(page.locator(".command-tab[data-view=tts]")).toHaveAttribute("aria-current","page");
  await expect(page.locator("#commandCurrent")).toHaveText("Matndan ovozga");
  await page.screenshot({path:testInfo.outputPath("navbar-"+width+".png")});
  await page.locator("#commandContext").click();await expect(page.locator("#audienceModal")).toBeVisible();
  await page.locator('[data-audience="teaching"]').click();await expect(page.locator("#commandContextLabel")).toHaveText("Ta’lim");
 }
});

test("context match cut commits exactly once and leaves the real workspace usable",async({page},testInfo)=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());
 await page.addInitScript(()=>{if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 for(const [width,height,key,label] of [[1365,768,"director","Rahbariyat"],[390,844,"hospital","Tibbiyot"]] as const){
  await page.setViewportSize({width,height});await page.goto("/");await page.locator("#startBtn").click();
  await expect(page.locator("#intro")).toBeHidden();await page.locator('[data-audience="'+key+'"]').click();
  await expect(page.locator(".sado-context-handoff")).toHaveCount(1);
  await page.waitForTimeout(390);await page.screenshot({path:testInfo.outputPath("transition-selection-"+width+".png")});
  await expect(page.locator(".sado-context-handoff")).toHaveCount(0);
  await expect(page.locator("#audienceModal")).toBeHidden();
  await expect(page.locator("#commandContextLabel")).toHaveText(label);
  await expect(page.locator(".app-shell")).not.toHaveAttribute("inert","");
  await expect(page.locator("#view-main")).toBeFocused();
 }
});
test("context selection completes safely when viewport changes mid-animation",async({page})=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());
 await page.addInitScript(()=>{if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 await page.goto("/");await page.locator("#startBtn").click();await expect(page.locator("#intro")).toBeHidden();
 await page.locator('[data-audience="meeting"]').click();await expect(page.locator(".sado-context-handoff")).toHaveCount(1);
 await page.setViewportSize({width:390,height:844});await expect(page.locator(".sado-context-handoff")).toHaveCount(0);
 await expect(page.locator("#commandContextLabel")).toHaveText("Muzokara");await expect(page.locator(".app-shell")).not.toHaveAttribute("inert","");
});

test("context atmosphere reacts to pointer and has persistent motion control",async({page})=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.setViewportSize({width:1365,height:768});await page.goto("/");
 await page.locator("#startBtn").click();await expect(page.locator("#intro")).toBeHidden();
 const modal=page.locator("#audienceModal");await expect(modal).toHaveAttribute("data-context-motion","playing");
 await expect(modal.locator(".context-ribbon path")).toHaveCount(42);
 const card=modal.locator('[data-audience="teaching"]');await card.hover();
 await expect.poll(()=>card.evaluate(el=>el.style.getPropertyValue("--mx"))).not.toBe("");
 await expect(modal.locator(".context-ambient-light")).toHaveCSS("animation-name","context-ambient-drift");
 await modal.getByRole("button",{name:"Fon animatsiyasini to'xtatish"}).click();
 await expect(modal).toHaveAttribute("data-context-motion","paused");
 await expect(modal.locator(".context-ambient-light")).toHaveCSS("animation-name","none");
 await page.reload();await page.locator("#startBtn").click();await expect(page.locator("#intro")).toBeHidden();
 await expect(modal).toHaveAttribute("data-context-motion","paused");
 await modal.getByRole("button",{name:"Fon animatsiyasini yoqish"}).click();
 await expect(modal).toHaveAttribute("data-context-motion","playing");
});

test("entry signal is not mirrored and routes land at the four actual card illustrations",async({page})=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());
 for(const [width,height] of [[1365,600],[1440,900],[390,844]]){
  await page.setViewportSize({width,height});await page.goto("/");await page.locator("#startBtn").click();
  const canvas=page.locator(".sado-entry-signal");await expect(canvas).toHaveCount(1);
  await expect(canvas).toHaveCSS("transform","none");
  const routes=JSON.parse((await canvas.getAttribute("data-routes"))!);
  expect(routes.map((r:{key:string})=>r.key)).toEqual(["director","teaching","hospital","meeting"]);
  await expect(page.locator("#intro")).toBeHidden();
  await page.mouse.move(0,0);
  await page.locator("#audienceModal").evaluate(async el=>{await Promise.all(el.getAnimations({subtree:true}).filter(a=>Number.isFinite(a.effect?.getTiming().iterations)).map(a=>a.finished.catch(()=>{})));});
  for(const route of routes){
   const art=page.locator('[data-audience="'+route.key+'"] .context-art');
   const b=await art.boundingBox();expect(b).not.toBeNull();
   expect(Math.abs(route.x-b!.x-b!.width/2)).toBeLessThan(3);
   expect(Math.abs(route.y-b!.y-b!.height/2)).toBeLessThan(3);
   const lo=Math.min(route.sourceX,route.x),hi=Math.max(route.sourceX,route.x);
   expect(route.c1x).toBeGreaterThanOrEqual(lo);expect(route.c1x).toBeLessThanOrEqual(hi);
   expect(route.c2x).toBeGreaterThanOrEqual(lo);expect(route.c2x).toBeLessThanOrEqual(hi);
   if(width>1000)expect(route.x).toBeGreaterThan(route.sourceX);
  }
 }
});

test("Human Resonance workspace preserves controls, state and search across all views",async({page},testInfo)=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.emulateMedia({reducedMotion:"reduce"});
 await page.addInitScript(()=>{if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 for(const [width,height] of [[1365,768],[390,844]]){
  await page.setViewportSize({width,height});await page.goto("/");await page.locator("#startBtn").click();await page.locator('[data-audience="teaching"]').click();
  await expect(page.locator("#view-main")).toBeVisible();await expect(page.locator("#acceptGesture")).toBeDisabled();await expect(page.locator("#cloudConsent")).not.toBeChecked();
  await page.screenshot({path:testInfo.outputPath("workspace-vision-"+width+".png"),fullPage:true});
  const go=async(v:string)=>{await page.locator('.command-tab[data-view="'+v+'"]').click();await expect(page.locator("#view-"+v)).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();};
  await go("tts");await page.locator("#ttsInput").fill("Salom, suhbat sinovi");await page.screenshot({path:testInfo.outputPath("workspace-voice-"+width+".png"),fullPage:true});
  await go("stt");await expect(page.locator("#historyConsent")).not.toBeChecked();await page.screenshot({path:testInfo.outputPath("workspace-listen-"+width+".png"),fullPage:true});
  await go("library");await page.locator("#tabAll").click();await page.locator("#signSearch").fill("zzzzzz");await expect(page.locator("#signSearchEmpty")).toBeVisible();await page.locator("#signSearch").clear();await expect(page.locator("#signGuideList .ref-card").first()).toBeVisible();await page.screenshot({path:testInfo.outputPath("workspace-atlas-"+width+".png"),fullPage:true});
  await go("tts");await expect(page.locator("#ttsInput")).toHaveValue("Salom, suhbat sinovi");
 }
});

test("studio edition exposes real camera fallback and does not replace drafted text when adding phrases",async({page})=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.emulateMedia({reducedMotion:"reduce"});
 await page.addInitScript(()=>{if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 await page.goto("/");await page.locator("#startBtn").click();await page.locator('[data-audience="teaching"]').click();
 await expect(page.locator("#studioCameraState")).toHaveText("Kamera ochilmadi");await expect(page.locator("#cameraFallback")).toBeVisible();
 await page.locator("#cameraFallback").click();await page.locator("#ttsInput").fill("Salom");await page.locator('#phraseChips [data-phrase="Rahmat!"]').click();await expect(page.locator("#ttsInput")).toHaveValue("Salom Rahmat!");
 await page.locator('.command-tab[data-view="library"]').click();
 await page.locator("#tabAll").click();const first=page.locator(".atlas-open").first();const word=await first.locator("strong").textContent();await first.click();await expect(page.locator("#atlasReaderTitle")).toHaveText(word!);
});

test("workspace boot completes without uncaught runtime errors",async({page})=>{const errors:string[]=[];page.on("pageerror",e=>errors.push(e.message));await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.goto("/");await expect(page.locator("#startBtn")).toBeEnabled();expect(await page.evaluate(()=>Boolean((window as Window & {sadoWorkspaceReady?:boolean}).sadoWorkspaceReady))).toBeTruthy();await page.locator("#startBtn").click();await expect(page.locator("#audienceModal")).toBeVisible();expect(errors).toEqual([]);});

 test("cinematic welcome layers are decorative and preserve the primary action",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.route("**/sado/vendor/hands/**",route=>route.abort());
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  await page.setViewportSize(viewport);await page.goto("/");
  await expect(page.locator("#startBtn")).toBeEnabled();
  for(const name of [".resonance-optics",".resonance-grain",".resonance-horizon"]){
   const layer=page.locator(name);await expect(layer).toHaveCount(1);
   await expect(layer).toHaveCSS("pointer-events","none");
  }
  await expect(page.locator(".sado-backdrop")).toHaveAttribute("aria-hidden","true");
  await expect(page.locator(".eq i")).toHaveCount(33);
  await expect(page.locator("#startBtn")).toBeInViewport();
  await page.locator("#startBtn").focus();await expect(page.locator("#startBtn")).toBeFocused();
  await page.keyboard.press("Enter");await expect(page.locator("#audienceModal")).toBeVisible();
 }
});

test("welcome typography choreography settles without changing layout or replaying on pause",async({page})=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());
 await page.setViewportSize({width:1440,height:900});await page.goto("/");
 const intro=page.locator("#intro"),logo=page.locator("#welcome-title"),copy=page.locator(".sado-description");
 await expect(logo).toHaveAccessibleName("Sado AI");
 await expect(copy.locator(".copy-word")).toHaveCount(17);
 await expect(copy.locator(".copy-accent")).toHaveText("imo-ishora, matn va ovoz");
 await expect(intro).toHaveAttribute("data-reveal","settled");
 const before=await logo.boundingBox();
 await page.getByRole("button",{name:"Animatsiyani to'xtatish"}).click();
 await expect(intro).toHaveAttribute("data-motion","paused");
 await expect(logo.locator(".wordmark-sado")).toHaveCSS("animation-name","none");
 await expect(copy.locator(".copy-word").first()).toHaveCSS("opacity","1");
 await page.getByRole("button",{name:"Animatsiyani yoqish"}).click();
 await expect(intro).toHaveAttribute("data-reveal","settled");
 const after=await logo.boundingBox();
 expect(Math.abs(before!.y-after!.y)).toBeLessThan(1);
 await page.locator("#startBtn").click();await expect(page.locator("#audienceModal")).toBeVisible();
});

test("luminous convergence canvas renders and keeps the welcome accessible",async({page},testInfo)=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());
 for(const [width,height] of [[1440,900],[390,844]]){
  await page.setViewportSize({width,height});await page.goto("/");
  const canvas=page.locator(".signal-sculpture");await expect(canvas).toHaveAttribute("data-ready","true");
  await expect(canvas).toHaveCSS("pointer-events","none");await expect(canvas).toHaveAttribute("aria-hidden","true");
  const pixels=await canvas.evaluate(el=>{const c=el as HTMLCanvasElement;const data=c.getContext("2d")!.getImageData(0,0,c.width,c.height).data;let nonzero=0;for(let i=3;i<data.length;i+=16)if(data[i]>0)nonzero++;return nonzero});
  expect(pixels).toBeGreaterThan(100);
  await expect(page.locator("#intro")).toHaveAttribute("data-reveal","settled");
  await page.screenshot({path:testInfo.outputPath("welcome-convergence-"+width+".png")});
  await page.getByRole("button",{name:"Animatsiyani to'xtatish"}).click();
  const frame=()=>canvas.evaluate(el=>(el as HTMLCanvasElement).toDataURL());
  await page.waitForTimeout(100);const before=await frame();await page.waitForTimeout(180);expect(await frame()).toBe(before);
  await page.getByRole("button",{name:"Animatsiyani yoqish"}).click();
  await expect(page.locator("#startBtn")).toBeEnabled();await page.locator("#startBtn").click();await expect(page.locator("#audienceModal")).toBeVisible();
  await page.evaluate(()=>localStorage.removeItem("sado.welcome.motion"));
 }
});

 test("particle wordmark samples the real text, repels and reassembles",async({page},testInfo)=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());
 await page.setViewportSize({width:1440,height:900});await page.goto("/");
 const title=page.locator("#welcome-title"),canvas=title.locator(".particle-wordmark");
 await expect(title).toHaveAccessibleName("Sado AI");await expect(canvas).toHaveAttribute("data-ready","true");
 await expect(canvas).toHaveAttribute("aria-hidden","true");await expect(canvas).toHaveCSS("pointer-events","none");
 expect(Number(await canvas.getAttribute("data-count"))).toBeGreaterThan(400);
 await expect(canvas).toHaveAttribute("data-displaced","0",{timeout:7000});
 await expect(title.locator(".wordmark-sado")).toHaveCSS("opacity","0");
 await page.screenshot({path:testInfo.outputPath("welcome-particle-rest-1440.png")});
 const r=await title.locator(".wordmark-sado").boundingBox();if(!r)throw Error("missing glyph box");
 await page.mouse.move(r.x+r.width*.23,r.y+r.height*.47);
 await expect.poll(async()=>Number(await canvas.getAttribute("data-displaced"))).toBeGreaterThan(20);
 await page.screenshot({path:testInfo.outputPath("welcome-particle-repel-1440.png")});
 await page.mouse.move(2,2);await expect(canvas).toHaveAttribute("data-displaced","0",{timeout:7000});
 await page.getByRole("button",{name:"Animatsiyani to'xtatish"}).click();
 await expect(canvas).toHaveAttribute("data-displaced","0");
 const image=()=>canvas.evaluate(el=>(el as HTMLCanvasElement).toDataURL());
 const before=await image();await page.waitForTimeout(180);expect(await image()).toBe(before);
 await page.getByRole("button",{name:"Animatsiyani yoqish"}).click();
 await page.setViewportSize({width:390,height:844});await expect(canvas).toHaveAttribute("data-ready","true");
 await expect(title).toBeInViewport();await expect(page.locator("#startBtn")).toBeEnabled();
 await page.screenshot({path:testInfo.outputPath("welcome-particle-mobile.png")});
 await page.locator("#startBtn").click();await expect(page.locator("#audienceModal")).toBeVisible();
});
test("particle logo has a stable reduced-motion rendering and native text fallback",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.goto("/");
 const logo=page.locator("#welcome-title"),canvas=logo.locator(".particle-wordmark");
 await expect(canvas).toHaveAttribute("data-ready","true");await expect(canvas).toHaveAttribute("data-displaced","0");
 await expect(logo).toHaveAccessibleName("Sado AI");
 await canvas.evaluate(el=>el.removeAttribute("data-ready"));
 await expect(logo.locator(".wordmark-sado")).toHaveCSS("opacity","1");
 await expect(page.locator("#startBtn")).toBeEnabled();
});

test("particle brush opens a visible field and recovers after a fast pass",async({page},testInfo)=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.setViewportSize({width:1440,height:900});await page.goto("/");
 const logo=page.locator("#welcome-title"),canvas=logo.locator(".particle-wordmark");
 await expect(canvas).toHaveAttribute("data-ready","true");
 await expect(canvas).toHaveAttribute("data-displaced","0",{timeout:8000});
 const r=await logo.boundingBox();if(!r)throw Error("missing logo");
 const y=r.y+r.height*.50;
 await page.mouse.move(r.x+r.width*.13,y);
 await page.mouse.move(r.x+r.width*.70,y,{steps:10});
 await expect.poll(async()=>Number(await canvas.getAttribute("data-displaced"))).toBeGreaterThan(50);
 await page.screenshot({path:testInfo.outputPath("welcome-particle-flow.png")});
 await page.mouse.move(0,0);await expect(canvas).toHaveAttribute("data-displaced","0",{timeout:8000});
 await page.screenshot({path:testInfo.outputPath("welcome-particle-reassembled.png")});
});

 test("Light to Language reveals the entire original paragraph, then rests",async({page})=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.goto("/");
 const intro=page.locator("#intro"),copy=page.locator(".sado-description"),glyphs=copy.locator(".copy-glyph");
 await expect(copy).toHaveText("Gapirish va eshitish imkoniyatlari cheklangan insonlar uchun imo-ishora, matn va ovoz orqali muloqot qilishga yordam beruvchi platforma.");
 await expect(glyphs).toHaveCount(120);
 const delays=await glyphs.evaluateAll(nodes=>nodes.map(n=>parseFloat((n as HTMLElement).style.getPropertyValue("--glyph-delay"))));
 expect(delays[0]).toBe(0);expect(delays[delays.length-1]).toBeGreaterThan(700);
 await expect(intro).toHaveAttribute("data-copy-reveal","settled");
 await expect(glyphs.first()).toHaveCSS("opacity","1");await expect(glyphs.last()).toHaveCSS("animation-name","none");
 await page.getByRole("button",{name:"Animatsiyani to'xtatish"}).click();
 await page.getByRole("button",{name:"Animatsiyani yoqish"}).click();
 await expect(intro).toHaveAttribute("data-copy-reveal","settled");
 await page.setViewportSize({width:390,height:844});
 await expect(copy).toBeInViewport();
 await expect(copy).toHaveText("Gapirish va eshitish imkoniyatlari cheklangan insonlar uchun imo-ishora, matn va ovoz orqali muloqot qilishga yordam beruvchi platforma.");
});
test("Light to Language respects reduced motion",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.goto("/");
 const glyph=page.locator(".copy-glyph").last();
 await expect(glyph).toHaveCSS("animation-name","none");await expect(glyph).toHaveCSS("opacity","1");
 await expect(page.locator("#intro")).toHaveAttribute("data-copy-reveal","settled");
});

test("resonant command rail stays accessible and tracks selection at every width",async({page},testInfo)=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.emulateMedia({reducedMotion:"reduce"});
 await page.addInitScript(()=>{if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 for(const [width,height] of [[1440,900],[1024,768],[768,1024],[390,844],[320,568]]){
  await page.setViewportSize({width,height});await page.goto("/");await page.locator("#startBtn").click();await page.locator('[data-audience="hospital"]').click();
  const nav=page.locator(".command-nav"),indicator=nav.locator(".command-selection");await expect(nav).toBeVisible();await expect(indicator).toHaveCSS("pointer-events","none");
  for(const [index,key] of ["main","tts","stt","library"].entries()){
   const tab=nav.locator('[data-view="'+key+'"]');await expect(tab).toBeVisible();await tab.click();
   await expect(nav).toHaveAttribute("data-active-index",String(index));await expect(tab).toHaveAttribute("aria-current","page");await expect(page.locator("#view-"+key)).toBeVisible();
   const r=await tab.boundingBox(),a=await indicator.boundingBox();if(!r||!a)throw Error("rail geometry missing");
   expect(Math.abs(a.x-r.x)).toBeLessThan(3);expect(Math.abs(a.width-r.width)).toBeLessThan(3);expect(r.height).toBeGreaterThanOrEqual(44);
   expect(r.x).toBeGreaterThanOrEqual(0);expect(r.x+r.width).toBeLessThanOrEqual(width+1);
  }
  await page.screenshot({path:testInfo.outputPath("command-rail-"+width+".png")});
  await expect(page.locator("#menuBtn,#drawer,#drawerOverlay")).toHaveCount(0);
  await page.locator(".command-tab").first().focus();
  await expect(page.locator(".command-tab").first()).toBeFocused();
 }
});

test("context selection uses clear editorial copy and readable cards",async({page},testInfo)=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());
 await page.emulateMedia({reducedMotion:"reduce"});
 for(const [width,height] of [[1440,900],[1024,768],[390,844],[320,568]]){
  await page.setViewportSize({width,height});await page.goto("/");await page.locator("#startBtn").click();
  const modal=page.locator("#audienceModal");await expect(modal).toBeVisible();
  await expect(modal.locator("#audienceTitle")).toHaveText("Qayerda va kim bilan muloqot qilasiz?");
  await expect(modal.locator("#audienceDescription")).toHaveText("Muloqotingizga mos muhitni tanlang.");
  await expect(modal.locator("#audienceTitle")).toHaveCSS("overflow-wrap","normal");
  await expect(modal.locator("#audienceTitle")).toHaveCSS("word-break","normal");
  await expect(modal.locator(".context-eyebrow,.context-number")).toHaveCount(0);
  await expect(modal.locator(".audience-option")).toHaveCount(4);
  const sizes=await modal.locator(".aud-info strong,.aud-info small,.context-note").evaluateAll(nodes=>nodes.map(n=>parseFloat(getComputedStyle(n).fontSize)));
  expect(Math.min(...sizes)).toBeGreaterThanOrEqual(15);
  expect(await modal.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBeTruthy();
  await page.screenshot({path:testInfo.outputPath("context-editorial-"+width+".png")});
 }
});

test("context scene has one hidden scrollbar and keeps short-screen content reachable",async({page})=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.emulateMedia({reducedMotion:"reduce"});
 await page.setViewportSize({width:390,height:568});await page.goto("/");await page.locator("#startBtn").click();
 const modal=page.locator("#audienceModal");
 await expect(modal).toBeVisible();
 await expect(page.locator("html")).toHaveCSS("overflow-y","hidden");
 await expect(modal).toHaveCSS("scrollbar-width","none");
 await expect(modal).toHaveCSS("overflow-y","auto");
 await modal.locator('[data-audience="meeting"]').scrollIntoViewIfNeeded();
 await expect(modal.locator('[data-audience="meeting"]')).toBeInViewport();
 await modal.locator('[data-audience="meeting"]').click();await expect(modal).toBeHidden();
 await expect(page.locator("html")).not.toHaveCSS("overflow-y","hidden");
});

test("all four studio headings use the original instructions without duplicate titles",async({page})=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.addInitScript(()=>{if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 await page.setViewportSize({width:390,height:844});await page.goto("/");
 await page.locator("#startBtn").click();await page.locator('[data-audience="hospital"]').click();
 for(const [index,key] of ["main","tts","stt","library"].entries()){
  await page.locator('.command-tab[data-view="'+key+'"]').click();
  const header=page.locator("#view-"+key+" .studio-heading");
  await expect(header.locator("h2")).toHaveText(["Qo'l harakatini ko'rsating. Natijani tekshirib, gapga aylantiring.","Yozgan fikringizni suhbatdoshingizga eshittiring.","Suhbatdoshingiz nutqini o'qing va javob qaytaring.","Tizim taniydigan qo'l harakatlari bo'yicha ma’lumotnoma."][index]);
  await expect(header.locator(".studio-kicker,.studio-heading-copy p")).toHaveCount(0);
  await expect(header.locator("h2")).toHaveCSS("overflow-wrap","normal");
  await expect(header.locator(".studio-mode")).toBeVisible();
 }
});

test("environment portraits preserve readable content and respect motion preference",async({page})=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.emulateMedia({reducedMotion:"reduce"});
 for(const width of [1440,390,320]){
  await page.setViewportSize({width,height:844});await page.goto("/");await page.locator("#startBtn").click();
  const modal=page.locator("#audienceModal");await expect(modal.locator(".environment-visual")).toHaveCount(4);
  for(const art of await modal.locator(".environment-visual").all()){
   await expect(art).toHaveAttribute("aria-hidden","true");await expect(art).toHaveCSS("pointer-events","none");
   for(const signal of await art.locator(".environment-signal").all())await expect(signal).toHaveCSS("animation-name","none");
  }
  await expect(modal.locator(".context-number,.context-eyebrow")).toHaveCount(0);
  await expect(modal.locator("#audienceTitle")).toHaveText("Qayerda va kim bilan muloqot qilasiz?");
  await expect(modal.locator(".audience-option")).toHaveCount(4);
 }
});

test("environment portraits keep art and copy separate and restore current context on re-entry",async({page},testInfo)=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.emulateMedia({reducedMotion:"reduce"});
 await page.addInitScript(()=>{if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 for(const width of [1440,1024,768,600,390,320]){
  await page.setViewportSize({width,height:844});await page.goto("/");await page.locator("#startBtn").click();
  const modal=page.locator("#audienceModal");
  for(const card of await modal.locator(".audience-option").all()){
   const text=await card.locator(".aud-info").boundingBox(),art=await card.locator(".context-art").boundingBox(),bounds=await card.boundingBox();
   if(!text||!art||!bounds)throw Error("missing geometry");
   expect(text.x+text.width<=art.x+1||art.y+art.height<=text.y+1).toBeTruthy();
   expect(text.x+text.width<=bounds.x+bounds.width+1).toBeTruthy();
  }
  await page.screenshot({path:testInfo.outputPath("environment-final-"+width+".png")});
  await modal.locator('[data-audience="hospital"]').click();
  await page.locator("#commandContext").click();
  const current=modal.locator('[data-audience="hospital"]');
  await expect(current).toHaveAttribute("aria-current","true");
  await expect(current.locator(".context-current-mark")).toBeVisible();
  await expect(current).toBeFocused();
  await expect(modal.locator('.audience-option[aria-current="true"]')).toHaveCount(1);
  await modal.locator('[data-audience="teaching"]').click();
  await expect(page.locator("#commandContextLabel")).toHaveText("Ta’lim");
 }
});

test("editorial context intro remains readable, decorative signal respects pause",async({page})=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());
 await page.emulateMedia({reducedMotion:"reduce"});
 for(const width of [1440,1024,390,320]){
  await page.setViewportSize({width,height:844});await page.goto("/");await page.locator("#startBtn").click();
  const intro=page.locator("#audienceModal .context-intro");
  await expect(intro.locator("#audienceTitle")).toHaveText("Qayerda va kim bilan muloqot qilasiz?");
  await expect(intro.locator(".context-intro-signature")).toHaveAttribute("aria-hidden","true");
  await expect(intro.locator(".intro-signal-light")).toHaveCSS("animation-name","none");
  await expect(intro.locator(".context-note")).toHaveText("Tanlovni keyin ham o'zgartirishingiz mumkin.");
  expect(await intro.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBeTruthy();
 }
});

test("signal studio preserves editable state and real text capacity across all four views",async({page})=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());await page.emulateMedia({reducedMotion:"reduce"});
 await page.addInitScript(()=>{if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 for(const width of [1440,1024,390,320]){
  await page.setViewportSize({width,height:844});await page.goto("/");await page.locator("#startBtn").click();await page.locator('[data-audience="hospital"]').click();
  const go=async(key:string)=>{await page.locator('.command-tab[data-view="'+key+'"]').click();await expect(page.locator("#view-"+key)).toBeVisible()};
  await go("tts");await page.locator("#ttsInput").fill("Salom");
  await expect(page.locator("#ttsCapacity")).toHaveJSProperty("value",5);
  await page.locator('#phraseChips [data-phrase="Rahmat!"]').click();
  await expect(page.locator("#ttsCapacity")).toHaveJSProperty("value",13);
  await go("stt");await expect(page.locator("#studioMicState")).toBeVisible();
  await go("library");await page.locator("#tabAll").click();await expect(page.locator(".atlas-open").first()).toBeVisible();
  await expect(page.locator(".ref-emoji")).toHaveCount(0);
  await go("main");await expect(page.locator("#acceptGesture")).toBeVisible();
  await go("tts");await expect(page.locator("#ttsInput")).toHaveValue("Salom Rahmat!");
  expect(await page.locator("html").evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBeTruthy();
 }
});

test("Muxlisa TTS is reachable from voice studio without granting camera or microphone upload",async({page})=>{
 await page.route("**/sado/vendor/hands/**",route=>route.abort());
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.addInitScript(()=>{if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 await page.route("**/api/cloud/status",route=>route.fulfill({json:{gemini:false,mux:true}}));
 let calls=0;
 await page.route("**/api/cloud/mux/tts",async route=>{calls++;expect(route.request().postDataJSON().text).toContain("Salom");await route.fulfill({status:402,contentType:"application/json",body:"{}"});});
 await page.goto("/");await page.locator("#startBtn").click();await page.locator('[data-audience="hospital"]').click();
 await page.locator('.command-tab[data-view="tts"]').click();
 await page.locator("#ttsInput").fill("Salom");
 await expect(page.locator("#view-tts .voice-status")).toContainText("Muxlisa AI tayyor");
 expect(calls).toBe(0);
 page.once("dialog",dialog=>dialog.accept());
 await page.locator('#view-tts button[onclick="speakTyped()"]').click();
 await expect.poll(()=>calls).toBe(1);
 await expect(page.locator("#cloudConsent")).not.toBeChecked();
 await expect(page.locator("#view-tts .voice-status")).toContainText(/Brauzer ovozi|Brauzer matnni ovozda o'qiy olmadi\.|Bu brauzerda ovozli o'qish ishlamadi\./);
});

test("language switches persist and localized quick phrases preserve drafts",async({page})=>{
 await page.route("**/sado/vendor/hands/**",r=>r.abort());
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto("/");
 await pickLocale(page,"#intro","ru");
 await expect(page.locator("#startBtn")).toHaveText("Начать");
 await page.locator("#startBtn").click();
 await expect(page.locator("#audienceTitle")).toContainText("Где и с кем");
 await page.locator('[data-audience="hospital"]').click();
 await page.locator('.command-tab[data-view="tts"]').click();
 await expect(page.locator("#view-tts h2")).toHaveText("Озвучьте написанное для собеседника.");
 await page.locator("#ttsInput").fill("Мой текст");
 await page.locator('#phraseChips [data-phrase="Rahmat!"]').click();
 await expect(page.locator("#ttsInput")).toHaveValue("Мой текст Спасибо!");
 await pickLocale(page,"#commandBar","en");
 await expect(page.locator("#view-tts h2")).toHaveText("Let your conversation partner hear your message.");
 await expect(page.locator("#ttsInput")).toHaveValue("Мой текст Спасибо!");
 await page.reload();await expect(page.locator("#startBtn")).toHaveText("Start");
});

test("language selector sits left of conversation setting without overlapping navigation",async({page})=>{
 await page.route("**/sado/vendor/hands/**",r=>r.abort());
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.addInitScript(()=>{if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 await page.goto("/");await pickLocale(page,"#intro","ru");
 await page.locator("#startBtn").click();await page.locator('[data-audience="director"]').click();
 for(const width of [1440,1024,768,390,320]){
  await page.setViewportSize({width,height:844});
  const language=page.locator("#commandBar .command-actions [data-locale-trigger]");
  await expect(language).toBeVisible();
  const b=await language.boundingBox(),c=await page.locator("#commandContext").boundingBox(),a=await page.locator("#commandBar .command-identity").boundingBox(),bar=await page.locator("#commandBar").boundingBox();
  if(!b||!c||!a||!bar)throw Error("Missing navbar geometry");
  expect(c.x).toBeGreaterThanOrEqual(b.x+b.width-1);
  expect(b.x).toBeGreaterThanOrEqual(a.x+a.width-1);
  expect(c.x+c.width).toBeLessThanOrEqual(bar.x+bar.width+1);
  expect(await page.locator("html").evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBeTruthy();
 }
});

test("light and dark themes preserve drafts and language and survive reload",async({page})=>{
 await page.route("**/sado/vendor/hands/**",r=>r.abort());
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.addInitScript(()=>{if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 await page.goto("/");
 await page.locator("#intro [data-sado-theme-toggle]").click();
 await expect(page.locator("html")).toHaveAttribute("data-theme","light");
 await pickLocale(page,"#intro","en");
 await page.locator("#startBtn").click();
 await page.locator('[data-audience="director"]').click();
 await page.locator('.command-tab[data-view="tts"]').click();
 await page.locator("#ttsInput").fill("Keep my draft");
 await page.locator("#commandBar [data-sado-theme-toggle]").click();
 await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
 await expect(page.locator("#ttsInput")).toHaveValue("Keep my draft");
 await page.locator("#commandBar [data-sado-theme-toggle]").click();
 await expect(page.locator("html")).toHaveAttribute("data-theme","light");
 await page.reload();
 await expect(page.locator("html")).toHaveAttribute("data-theme","light");
 await expect(page.locator("#startBtn")).toHaveText("Start");
});

test("daylight particle ink redraws even with motion paused and studio status is readable",async({page})=>{
 await page.route("**/sado/vendor/hands/**",r=>r.abort());
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.addInitScript(()=>{if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 await page.setViewportSize({width:1366,height:768});
 await page.goto("/");
 const wordmark=page.locator(".particle-wordmark");
 await expect(wordmark).toHaveAttribute("data-ready","true");
 await page.locator("#intro [data-sado-theme-toggle]").click();
 await expect(wordmark).toHaveAttribute("data-ink-theme","light");
 const darkInk=await wordmark.evaluate((el)=>{
  const canvas=el as HTMLCanvasElement,ctx=canvas.getContext("2d")!;
  const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  let visible=0,dark=0;
  for(let i=0;i<data.length;i+=4){if(data[i+3]>160){visible++;if(.2126*data[i]+.7152*data[i+1]+.0722*data[i+2]<130)dark++}}
  return visible?dark/visible:0;
 });
 expect(darkInk).toBeGreaterThan(.7);
 await page.screenshot({path:"test-results/welcome-daylight.png"});
 await page.locator("#intro [data-sado-theme-toggle]").click();
 await expect(wordmark).toHaveAttribute("data-ink-theme","dark");
 await page.locator("#intro [data-sado-theme-toggle]").click();
 await page.locator("#startBtn").click();
 await expect(page.locator("#audienceModal")).toBeVisible();
 await page.screenshot({path:"test-results/transition-daylight-context.png"});
 await page.locator('[data-audience="director"]').click();
 await expect(page.locator("#commandBar")).toBeVisible();
 // Assert real local status palette when it is shown, without changing the runtime state.
 const off=page.locator(".net-pill.off").first();
 if(await off.isVisible())await expect(off).toHaveCSS("color","rgb(59, 83, 102)");
 for(const view of ["main","tts","stt","list"]){
  const tab=page.locator('.command-tab[data-view="'+view+'"]');
  if(await tab.count())await tab.click();
  await page.screenshot({path:"test-results/workspace-daylight-"+view+".png"});
 }
 await page.setViewportSize({width:390,height:844});
 expect(await page.locator("html").evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBeTruthy();
});

test("porcelain daylight has distinct context art, active tab and camera viewing plane",async({page})=>{
 await page.route("**/sado/vendor/hands/**",r=>r.abort());
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.addInitScript(()=>{localStorage.setItem("sado.theme","light");if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 await page.setViewportSize({width:1366,height:768});await page.goto("/");
 await expect(page.locator("html")).toHaveAttribute("data-theme","light");
 await expect(page.locator(".particle-wordmark")).toHaveAttribute("data-ink-theme","light");
 await page.screenshot({path:"test-results/welcome-porcelain-desktop.png"});
 await page.locator("#startBtn").click();
 const card=page.locator('[data-audience="director"]');
 await expect(card).toBeVisible();
 expect(await card.evaluate(el=>getComputedStyle(el,"::before").backgroundImage)).toContain("rgb(35, 70, 95)");
 await page.screenshot({path:"test-results/transition-porcelain-context.png"});
 await card.click();
 await expect(page.locator(".command-tab.active")).toHaveCSS("color","rgb(255, 255, 255)");
 expect(await page.locator(".studio-camera").evaluate(el=>getComputedStyle(el).backgroundImage)).toContain("rgb(19, 43, 55)");
 await expect(page.locator(".camera-idle-art p")).toHaveCSS("color","rgb(224, 235, 238)");
 for(const view of ["main","tts","stt","list"]){
  const tab=page.locator('.command-tab[data-view="'+view+'"]');
  if(await tab.count())await tab.click();
  await page.screenshot({path:"test-results/workspace-porcelain-"+view+".png"});
 }
 await page.setViewportSize({width:390,height:844});
 expect(await page.locator("html").evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBeTruthy();
 await page.screenshot({path:"test-results/workspace-porcelain-mobile.png"});
});

test("daylight wordmark uses shared particle physics without a static plate or pigment fading",async({page},testInfo)=>{
 await page.route("**/sado/vendor/hands/**",r=>r.abort());
 await page.addInitScript(()=>localStorage.setItem("sado.theme","light"));
 await page.setViewportSize({width:1366,height:768});await page.goto("/");
 const logo=page.locator("#welcome-title"),canvas=logo.locator(".particle-wordmark"),field=page.locator(".signal-sculpture");
 await expect(canvas).toHaveAttribute("data-ink-theme","light");await expect(canvas).toHaveAttribute("data-render-mode","crisp",{timeout:8000});
 await expect(logo.locator(".wordmark-sado")).toHaveCSS("opacity","0");
 await expect(canvas).toHaveCSS("opacity","1");await expect(field).toHaveAttribute("data-sculpture-theme","light");
 const frame=()=>canvas.evaluate(el=>(el as HTMLCanvasElement).toDataURL());
 const rest=await frame();
 // Save the settled particle frame to verify local displacement and distant pigment stability.
 await canvas.evaluate(el=>{
  const c=el as HTMLCanvasElement;
  (c as HTMLCanvasElement & {restInk?:ImageData}).restInk=c.getContext("2d")!.getImageData(0,0,c.width,c.height);
 });
 await page.screenshot({path:testInfo.outputPath("daylight-crisp-logo.png")});
 const r=await logo.locator(".wordmark-sado").boundingBox();if(!r)throw Error("Missing wordmark");
 await page.mouse.move(r.x+r.width*.22,r.y+r.height*.48);
 await expect.poll(async()=>Number(await canvas.getAttribute("data-displaced"))).toBeGreaterThan(20);
 await expect(logo.locator(".wordmark-sado")).toHaveCSS("opacity","0");
 await expect(canvas).toHaveCSS("opacity","1");await expect(canvas).toHaveAttribute("data-render-mode","local-particles");
 expect(await frame()).not.toBe(rest);
 const result=await canvas.evaluate((el,pointer)=>{
  const c=el as HTMLCanvasElement & {restInk?:ImageData};
  const before=c.restInk!.data,after=c.getContext("2d")!.getImageData(0,0,c.width,c.height).data;
  const b=c.getBoundingClientRect(),sx=c.width/b.width,sy=c.height/b.height;
  const cx=(pointer.x-b.left)*sx,cy=(pointer.y-b.top)*sy;
  let distant=0,changed=0,vacated=0,added=0,navy=0,navyDark=0;
  for(let i=0;i<before.length;i+=4){
   const n=i/4,x=n%c.width,y=Math.floor(n/c.width);
   const distance=Math.hypot((x-cx)/sx,(y-cy)/sy);
   if(distance>110&&before[i+3]===255){
    distant++;
    if(before[i]!==after[i]||before[i+1]!==after[i+1]||before[i+2]!==after[i+2]||after[i+3]!==255)changed++;
   }
   if(distance<80&&before[i+3]>225&&after[i+3]<90)vacated++;
   if(distance<80&&before[i+3]<20&&after[i+3]>225){added++;if(after[i+2]>after[i]&&after[i+1]>after[i]){navy++;if(after[i]<65&&after[i+1]<90&&after[i+2]<110)navyDark++}}
  }
  return {distant,changed,vacated,added,navy,navyDark};
 },{x:r.x+r.width*.22,y:r.y+r.height*.48});
 expect(result.distant).toBeGreaterThan(1000);
 expect(result.changed).toBe(0);
 expect(result.vacated).toBeGreaterThan(0);
 expect(result.added).toBeGreaterThan(0);
 expect(result.navy).toBeGreaterThan(0);
 expect(result.navyDark/result.navy).toBeGreaterThan(.95);
 await expect(canvas).toHaveAttribute("data-particle-engine","shared");
 await page.screenshot({path:testInfo.outputPath("daylight-local-particles.png")});
 await page.mouse.move(1,1);
 await expect(canvas).toHaveAttribute("data-render-mode","crisp",{timeout:8000});
 await expect(canvas).toHaveAttribute("data-displaced","0");
 expect(await frame()).toBe(rest);
 const count=await canvas.getAttribute("data-count");
 await page.locator("#intro [data-sado-theme-toggle]").click();
 await expect(canvas).toHaveAttribute("data-ink-theme","dark");
 await expect(canvas).toHaveAttribute("data-particle-engine","shared");
 await expect(canvas).toHaveAttribute("data-count",count!);
 await page.mouse.move(r.x+r.width*.22,r.y+r.height*.48);
 await expect.poll(async()=>Number(await canvas.getAttribute("data-displaced"))).toBeGreaterThan(20);
 await page.mouse.move(1,1);
 await expect(canvas).toHaveAttribute("data-render-mode","crisp",{timeout:8000});
 await page.locator("#intro [data-sado-theme-toggle]").click();
 await expect(canvas).toHaveAttribute("data-ink-theme","light");
 await page.getByRole("button",{name:"Animatsiyani to'xtatish"}).click();
 await page.waitForTimeout(100);
 const frozen=await field.evaluate(el=>(el as HTMLCanvasElement).toDataURL());
 await page.waitForTimeout(180);expect(await field.evaluate(el=>(el as HTMLCanvasElement).toDataURL())).toBe(frozen);
 await page.setViewportSize({width:390,height:844});await expect(canvas).toHaveAttribute("data-render-mode","crisp");
 await page.screenshot({path:testInfo.outputPath("daylight-crisp-mobile.png")});
});


test("signal lens controls: aligned labels, accessible menu and responsive viewport geometry",async({page},testInfo)=>{
 await page.route("**/sado/vendor/hands/**",r=>r.abort());await page.emulateMedia({reducedMotion:"reduce"});
 await page.addInitScript(()=>{if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 await page.setViewportSize({width:1366,height:768});await page.goto("/");
 const dock=page.locator("#intro .welcome-actions"),theme=dock.locator("[data-sado-theme-toggle]"),trigger=dock.locator("[data-locale-trigger]");
 await expect(trigger).toBeVisible();await expect(dock.locator("select")).toBeHidden();
 await expect(dock).toHaveCSS("background-image",/linear-gradient/);
 await expect(dock).toHaveCSS("border-top-left-radius","18px");
 await expect(trigger).toHaveCSS("display","grid");
 await expect(theme).toHaveCSS("border-radius","50%");
 for(const mode of ["dark","light"]){
  await expect(page.locator("html")).toHaveAttribute("data-theme",mode);
  for(const width of [1366,390,320]){
   await page.setViewportSize({width,height:768});
   for(const lang of ["uz","ru","en"]){
    await pickLocale(page,"#intro",lang);
    await expect(dock.locator(".sado-locale-control")).toHaveAttribute("data-active-locale",lang);
    const label=trigger.locator(".locale-label"),icon=trigger.locator(".locale-globe"),chev=trigger.locator(".locale-chevron");
    const [a,b,c,d]=await Promise.all([icon.boundingBox(),label.boundingBox(),chev.boundingBox(),trigger.boundingBox()]);
    if(!a||!b||!c||!d)throw Error("Missing capsule geometry");
    expect(Math.abs(a.y+a.height/2-b.y-b.height/2)).toBeLessThanOrEqual(2);
    expect(Math.abs(c.y+c.height/2-b.y-b.height/2)).toBeLessThanOrEqual(2);
    expect(b.x).toBeGreaterThanOrEqual(a.x+a.width);expect(c.x).toBeGreaterThanOrEqual(b.x+b.width);
    expect(c.x+c.width).toBeLessThanOrEqual(d.x+d.width);
    expect(await label.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBeTruthy();
   }
   await trigger.click();const menu=dock.getByRole("menu");await expect(menu).toBeVisible();
   const bounds=await menu.boundingBox();if(!bounds)throw Error("Missing menu");
   expect(bounds.x).toBeGreaterThanOrEqual(0);expect(bounds.x+bounds.width).toBeLessThanOrEqual(width+1);
   await expect(menu.getByRole("menuitemradio",{name:"English"})).toHaveAttribute("aria-checked","true");
   await page.keyboard.press("Home");await page.keyboard.press("Enter");
   await expect(menu).toBeHidden();await expect(trigger).toBeFocused();await expect(page.locator("html")).toHaveAttribute("lang","uz");
   await trigger.click();await page.keyboard.press("Escape");await expect(menu).toBeHidden();await expect(trigger).toBeFocused();
  }
  await page.screenshot({path:testInfo.outputPath("welcome-signal-lens-"+mode+".png")});
  if(mode==="dark"){await theme.focus();await page.keyboard.press("Space");}
 }
 await page.locator("#startBtn").click();await page.locator('[data-audience="director"]').click();
 const panel=page.locator("#commandBar .sado-preference-dock");await expect(panel).toBeVisible();
 for(const width of [320,390,768,1440]){
  await page.setViewportSize({width,height:844});const b=await panel.boundingBox(),c=await page.locator("#commandContext").boundingBox();
  if(!b||!c)throw Error("Missing command controls");expect(b.x+b.width).toBeLessThanOrEqual(c.x+1);
  expect(await page.locator("html").evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBeTruthy();
  await pickLocale(page,"#commandBar","en");await expect(panel.locator(".locale-label")).toHaveText("EN");
  const label=panel.locator(".locale-label"),chev=panel.locator(".locale-chevron");
  const [l,a]=await Promise.all([label.boundingBox(),chev.boundingBox()]);
  if(!l||!a)throw Error("Missing mobile label geometry");
  expect(Math.abs(l.y+l.height/2-a.y-a.height/2)).toBeLessThanOrEqual(2);
  expect(a.x).toBeGreaterThanOrEqual(l.x+l.width-1);
  expect(await label.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBeTruthy();
 }
 await panel.locator("[data-sado-theme-toggle]").click();await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
});

test("living signal optional guide is usable in both themes and all languages without blocking start",async({page},testInfo)=>{
 await page.route("**/sado/vendor/hands/**",r=>r.abort());await page.emulateMedia({reducedMotion:"reduce"});
 await page.setViewportSize({width:1366,height:768});await page.goto("/");
 const guide=page.locator(".living-guide"),trigger=page.locator(".living-guide-trigger");
 for(const lang of ["uz","ru","en"]){
  await pickLocale(page,"#intro",lang);
  await trigger.click();await expect(guide).toBeVisible();
  const mode=guide.locator(".guide-mode-list button");await mode.nth(1).click();await expect(mode.nth(1)).toHaveAttribute("aria-pressed","true");
  await expect(guide.locator(".guide-stage")).toHaveAttribute("data-mode","1");
  await mode.nth(2).click();await expect(guide.locator(".guide-stage")).toHaveAttribute("data-mode","2");
  await page.keyboard.press("Escape");await expect(guide).toBeHidden();await expect(trigger).toBeFocused();
 }
 await page.locator("#intro [data-sado-theme-toggle]").click();
 await page.setViewportSize({width:320,height:568});await trigger.click();
 await expect(guide).toBeVisible();expect(await guide.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBeTruthy();
 await page.screenshot({path:testInfo.outputPath("welcome-living-guide-mobile-light.png")});
 await guide.locator(".guide-start").click();await expect(guide).toBeHidden();await expect(page.locator("#audienceModal")).toBeVisible();
});

test("locale control has no decorative progress line and turns only on a real language change",async({page})=>{
 await page.route("**/sado/vendor/hands/**",r=>r.abort());
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.addInitScript(()=>{
  const original=Element.prototype.animate;
  Element.prototype.animate=function(...args:Parameters<typeof original>){
   if(this.classList.contains("locale-globe")){
    const el=this as SVGElement;
    el.dataset.turns=String(Number(el.dataset.turns||"0")+1);
   }
   return original.apply(this,args);
  };
 });
 await page.setViewportSize({width:1366,height:768});await page.goto("/");
 const trigger=page.locator("#intro [data-locale-trigger]"),globe=trigger.locator(".locale-globe");
 await expect(trigger).toBeVisible();
 expect(await trigger.evaluate(el=>getComputedStyle(el,"::after").content)).toBe("none");
 await pickLocale(page,"#intro","uz");
 await expect(globe).not.toHaveAttribute("data-turns",/\d+/);
 await pickLocale(page,"#intro","en");
 await expect(globe).toHaveAttribute("data-turns","1");
 await expect(trigger.locator(".locale-label")).toHaveText("English");
 await pickLocale(page,"#intro","en");
 await expect(globe).toHaveAttribute("data-turns","1");
 await page.emulateMedia({reducedMotion:"reduce"});
 await pickLocale(page,"#intro","ru");
 await expect(globe).toHaveAttribute("data-turns","1");
 await expect(trigger.locator(".locale-label")).toHaveText("Русский");
 await page.locator("#intro [data-sado-theme-toggle]").click();
 expect(await trigger.evaluate(el=>getComputedStyle(el,"::after").content)).toBe("none");
 await page.locator("#startBtn").click();await page.locator('[data-audience="director"]').click();
 const studio=page.locator("#commandBar [data-locale-trigger]");
 await expect(studio).toBeVisible();
 expect(await studio.evaluate(el=>getComputedStyle(el,"::after").content)).toBe("none");
 await pickLocale(page,"#commandBar","en");await expect(studio.locator(".locale-label")).toHaveText("EN");
});

test("theme accent is a centered 180-degree SVG arc in both themes and viewports",async({page})=>{
 await page.route("**/sado/vendor/hands/**",r=>r.abort());
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.addInitScript(()=>{if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 await page.goto("/");
 for(const scope of ["#intro","#commandBar"]){
  if(scope==="#commandBar"){await page.locator("#startBtn").click();await page.locator('[data-audience="director"]').click();}
  const button=page.locator(scope+" [data-sado-theme-toggle]"),arc=button.locator(".theme-orbit");
  for(const width of [1366,390,320]){
   await page.setViewportSize({width,height:844});
   for(const theme of ["dark","light"]){
    if(await page.locator("html").getAttribute("data-theme")!==theme)await button.click();
    await expect(arc).toBeVisible();
    await expect(arc.locator("path")).toHaveAttribute("d","M5 22 A17 17 0 0 1 39 22");
    const b=await button.boundingBox(),a=await arc.boundingBox();
    if(!a||!b)throw Error("Missing theme arc geometry");
    expect(Math.abs(a.x+a.width/2-b.x-b.width/2)).toBeLessThanOrEqual(.5);
    expect(Math.abs(a.y+a.height/2-b.y-b.height/2)).toBeLessThanOrEqual(.5);
    expect(Math.abs(a.width-a.height)).toBeLessThanOrEqual(.5);
    expect(await button.evaluate(el=>getComputedStyle(el,"::before").content)).toBe("none");
   }
  }
 }
});

test("resonance atlas keeps editorial scale, full card reachability and preserved text in both themes",async({page},testInfo)=>{
 await page.route("**/sado/vendor/hands/**",r=>r.abort());
 await page.emulateMedia({reducedMotion:"reduce"});
 for(const theme of ["dark","light"]){
  // Explicitly set the preference before each fresh visit, without replacing application state.
  await page.goto("/");
  if(await page.locator("html").getAttribute("data-theme")!==theme)await page.locator("#intro [data-sado-theme-toggle]").click();
  await page.locator("#startBtn").click();
  const modal=page.locator("#audienceModal");
  await expect(modal).toBeVisible();
  const intro=modal.locator(".context-intro"),grid=modal.locator(".audience-grid");
  await expect(intro.locator("#audienceTitle")).toHaveText("Qayerda va kim bilan muloqot qilasiz?");
  for(const [width,height] of [[1920,1080],[1366,768],[1024,600],[768,1024],[390,844],[320,568]]){
   await page.setViewportSize({width,height});
   const a=await intro.boundingBox(),b=await grid.boundingBox();
   if(!a||!b)throw Error("Missing context layout geometry");
   if(width>=901){expect(b.x).toBeGreaterThan(a.x+a.width-1);expect(b.width/a.width).toBeGreaterThan(1.25);expect(b.width/a.width).toBeLessThan(1.5)}
   else expect(b.y).toBeGreaterThanOrEqual(a.y+a.height-1);
   const title=modal.locator("#audienceTitle");
   const metrics=await title.evaluate(el=>({font:parseFloat(getComputedStyle(el).fontSize),width:el.clientWidth,scroll:el.scrollWidth}));
   expect(metrics.font).toBeGreaterThanOrEqual(width>=1920?90:width>=1200?70:width>=901?48:width>=600?50:36);
   expect(metrics.scroll).toBeLessThanOrEqual(metrics.width+1);
   expect(await modal.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBeTruthy();
   for(const card of await grid.locator(".audience-option").all()){
    const c=await card.boundingBox(),copy=await card.locator(".aud-info").boundingBox(),art=await card.locator(".context-art").boundingBox();
    if(!c||!copy||!art)throw Error("Missing card geometry");
    expect(copy.x>=c.x-1&&copy.x+copy.width<=c.x+c.width+1).toBeTruthy();
    expect(copy.y+copy.height<=c.y+c.height+1).toBeTruthy();
    expect(copy.x+copy.width<=art.x+1||art.y+art.height<=copy.y+1).toBeTruthy();
   }
   await modal.locator('[data-audience="meeting"]').scrollIntoViewIfNeeded();
   await expect(modal.locator('[data-audience="meeting"]')).toBeInViewport();
   await modal.evaluate(el=>el.scrollTop=0);
   await page.screenshot({path:testInfo.outputPath("transition-atlas-"+theme+"-"+width+".png")});
  }
 }
});

test("Uzbek interface uses straight apostrophes and keeps other locales functional",async({page})=>{
 await page.route("**/sado/vendor/hands/**",r=>r.abort());
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto("/");
 const trigger=page.locator("#intro [data-locale-trigger]");
 await expect(trigger.locator(".locale-label")).toHaveText("O'zbekcha");
 await trigger.click();
 await expect(page.locator("#welcome-locale-menu [data-locale-option=uz] .locale-option-name")).toHaveText("O'zbekcha");
 await page.locator("#welcome-locale-menu [data-locale-option=ru]").click();
 await expect(page.locator("#startBtn")).toHaveText("Начать");
 await pickLocale(page,"#intro","uz");
 await page.locator("#startBtn").click();
 const modal=page.locator("#audienceModal");
 await expect(modal).toBeVisible();
 await expect(modal.locator(".context-note")).toHaveText("Tanlovni keyin ham o'zgartirishingiz mumkin.");
 await expect(modal.locator('[data-audience="teaching"] .aud-info strong')).toHaveText("O'qituvchi va o'quvchilar");
 await modal.locator('[data-audience="director"]').click();
 await expect(page.locator("#view-main .studio-heading h2")).toHaveText("Qo'l harakatini ko'rsating. Natijani tekshirib, gapga aylantiring.");
 await pickLocale(page,"#commandBar","en");
 await expect(page.locator("#view-main .studio-heading h2")).toHaveText("Show a gesture. Check the result and build a sentence.");
 await pickLocale(page,"#commandBar","uz");
 await expect(page.locator("#view-main .studio-heading h2")).toHaveText("Qo'l harakatini ko'rsating. Natijani tekshirib, gapga aylantiring.");
});

test("keyed microphone state and stale browser speech are isolated from conversation text",async({page})=>{
 await page.route("**/sado/vendor/hands/**",r=>r.abort());await page.emulateMedia({reducedMotion:"reduce"});
 await page.addInitScript(()=>{
  if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}});
  type Mock={onstart?:()=>void;onend?:()=>void;onresult?:(e:unknown)=>void;start:()=>void;stop:()=>void;abort:()=>void};
  const w=window as unknown as {SpeechRecognition:unknown;mockRecognition?:Mock};
  class Recognition implements Mock{onstart?:()=>void;onend?:()=>void;onresult?:(e:unknown)=>void;start(){w.mockRecognition=this;this.onstart?.()}stop(){this.onend?.()}abort(){this.onend?.()}}
  w.SpeechRecognition=Recognition;
 });
 await page.goto("/");await page.locator("#startBtn").click();await page.locator('[data-audience="director"]').click();
 await page.locator('.command-tab[data-view="stt"]').click();await page.locator("#micBtn").click();
 await expect(page.locator("#studioMicState")).toHaveAttribute("data-i18n-key","mic.listening");
 await page.locator('.command-tab[data-view="tts"]').click();
 await page.evaluate(()=>{const w=window as unknown as {mockRecognition:{onresult:(e:unknown)=>void}};w.mockRecognition.onresult({resultIndex:0,results:[{isFinal:true,0:{transcript:"STALE SPEECH"}}]})});
 await expect(page.locator("#speechOutput")).not.toContainText("STALE SPEECH");
 await expect(page.locator("#studioMicState")).toHaveAttribute("data-i18n-key","mic.idle");
 await page.locator("#ttsInput").fill("O'zbekcha");
 await pickLocale(page,"#commandBar","en");
 await expect(page.locator("#commandCurrent")).toHaveText("Text to speech");
 await expect(page.locator("#ttsInput")).toHaveValue("O'zbekcha");
});

test("camera uses native video, aspect-correct dots, and stops tracks when navigating",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.route("**/sado/vendor/hands/hands.js",route=>route.fulfill({contentType:"application/javascript",body:`
 window.sadoMock={sent:0,closed:0};
 window.Hands=class{
 setOptions(){} onResults(cb){this.cb=cb}
 async send(){window.sadoMock.sent++;this.cb({multiHandLandmarks:[Array.from({length:21},(_,i)=>({x:.3+(i%4)*.02,y:.25+i*.014,z:0}))],multiHandedness:[{label:"Right",score:.99}]});}
 async close(){window.sadoMock.closed++}
 };
 `}));
 await page.addInitScript(()=>{
  const canvas=document.createElement("canvas");canvas.width=960;canvas.height=540;
  const ctx=canvas.getContext("2d")!;
  let n=0;setInterval(()=>{ctx.fillStyle="#29435a";ctx.fillRect(0,0,960,540);ctx.fillStyle="#ffffff";ctx.fillRect(n++%900,20,40,40)},33);
  const streams:MediaStream[]=[];Object.assign(window,{sadoTestStreams:streams});
  Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{const stream=canvas.captureStream(30);streams.push(stream);return stream;}});
 });
 await page.goto("/");await page.locator("#startBtn").click();await page.locator('[data-audience="director"]').click();
 const stage=page.locator(".studio-camera"),video=page.locator("#input_video"),canvas=page.locator("#output_canvas");
 await expect(stage).toHaveAttribute("data-camera-state","active");await expect(stage).toHaveAttribute("data-tracking-state","ready",{timeout:12000});
 await expect(video).toBeVisible();await expect(canvas).toHaveAttribute("width","960");await expect(canvas).toHaveAttribute("height","540");
 expect(await canvas.evaluate(el=>{const c=el as HTMLCanvasElement;return c.getContext("2d")!.getImageData(0,0,1,1).data[3]})).toBe(0);
 await expect.poll(()=>page.evaluate(()=>Number((window as unknown as {sadoMock:{sent:number}}).sadoMock.sent))).toBeGreaterThan(1);
 await expect.poll(async()=>Number(await stage.getAttribute("data-inference-fps"))).toBeGreaterThan(0);
 await page.locator(".studio-tools > summary").click();
 await page.locator(".camera-diagnostics > summary").click();
 await expect(page.locator("#cameraMetricResolution")).toHaveText("960 × 540");
 await expect(page.locator("#cameraMetricVideo")).toContainText("FPS");
 await expect(page.locator("#cameraMetricP95")).toContainText("ms");
 await page.locator(".studio-tools > summary").click();

 await page.locator('.command-tab[data-view="tts"]').click();await expect(stage).toHaveAttribute("data-camera-state","paused");
 expect(await page.evaluate(()=>{const streams=(window as unknown as {sadoTestStreams:MediaStream[]}).sadoTestStreams;return streams.every(s=>s.getTracks().every(t=>t.readyState==="ended"))})).toBeTruthy();
 await expect.poll(()=>page.evaluate(()=>Number((window as unknown as {sadoMock:{closed:number}}).sadoMock.closed))).toBeGreaterThan(0);
});
