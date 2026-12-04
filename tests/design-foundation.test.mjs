import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const read=p=>fs.readFileSync(p,"utf8");
const tokens=read("app/design-tokens.css");
const global=read("app/globals.css");
const welcome=read("components/welcome.css");
const defs=new Map([...tokens.matchAll(/(--sado-[\w-]+)\s*:\s*([^;]+);/g)].map(m=>[m[1],m[2].trim()]));
function luminance(hex){assert.match(hex,/^#[0-9a-f]{6}$/i);const c=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2];}
function ratio(a,b){const x=luminance(defs.get(a)),y=luminance(defs.get(b));return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
test("foundation: all Sado token references resolve",()=>{for(const m of (global+welcome+tokens).matchAll(/var\((--sado-[\w-]+)/g))assert.ok(defs.has(m[1]),m[1]);assert.match(read("app/layout.tsx"),/import "\.\/design-tokens\.css"/);});
test("foundation: representative text and control contrast",()=>{for(const [a,b,min] of [["ink","canvas",4.5],["muted","surface-raised",4.5],["control-ink","surface-control",4.5],["on-signal","signal-strong",4.5],["placeholder","surface-inset",4.5],["selected-ink","surface-selected",4.5],["control-line","surface-control",3],["focus","canvas",3],["focus","surface-raised",3]])assert.ok(ratio("--sado-"+a,"--sado-"+b)>=min,a+"/"+b);});
test("foundation: target size and motion preferences",()=>{assert.equal(defs.get("--sado-touch"),"44px");assert.match(global,/prefers-reduced-motion/);assert.match(welcome,/prefers-reduced-motion/);assert.match(global,/prefers-contrast: more/);});
