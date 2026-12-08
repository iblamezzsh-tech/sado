import {test,expect} from "@playwright/test";
test("production shell and core navigation across browsers",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});await page.addInitScript(()=>{if(navigator.mediaDevices)Object.defineProperty(navigator.mediaDevices,"getUserMedia",{value:async()=>{throw new DOMException("Test camera blocked","NotAllowedError")}})});
 await page.goto("/");await expect(page.locator("#startBtn")).toBeEnabled();
 await page.locator("#intro [data-sado-theme-toggle]").click();await expect(page.locator("html")).toHaveAttribute("data-theme","light");
 await page.locator("#startBtn").click();await page.locator('[data-audience="director"]').click();await expect(page.locator("#commandBar")).toBeVisible();
 await page.locator('[data-view="tts"]').click();await page.locator("#ttsInput").fill("Salom");await expect(page.locator("#ttsInput")).toHaveValue("Salom");
});
test("warm public shell reloads offline without caching cloud APIs",async({page,context,browserName})=>{
 test.skip(browserName!=="chromium","Chromium service worker lifecycle test");
 await page.goto("/");await expect(page.locator("#startBtn")).toBeEnabled();
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller,{},{timeout:25000});
 await page.evaluate(async()=>{await fetch("/api/cloud/status");});
 expect(await page.evaluate(async()=>{for(const k of await caches.keys()){const c=await caches.open(k);if((await c.keys()).some(r=>new URL(r.url).pathname.startsWith("/api/")))return false;}return true})).toBeTruthy();
 await context.setOffline(true);
 await page.reload();await expect(page.locator("#startBtn")).toBeEnabled();
 await context.setOffline(false);
});
