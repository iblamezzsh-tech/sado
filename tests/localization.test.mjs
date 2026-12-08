import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const c=vm.createContext({});
vm.runInContext(fs.readFileSync("public/sado/locales.js","utf8"),c);
const catalog=c.SadoLocaleCatalog;
test("stable workspace message keys have all three languages",()=>{assert.ok(Object.keys(catalog).length>=30);for(const [k,row] of Object.entries(catalog)){assert.match(k,/^[a-z][a-zA-Z.]+$/);assert.equal(row.length,3);for(const s of row)assert.ok(typeof s==="string"&&s.trim());assert.doesNotMatch(row[0],/[oOgG][‘’ʻʼ]/);}});
test("hospital draft keeps source words rather than inventing a diagnosis",()=>{vm.runInContext(fs.readFileSync("public/sado/language.js","utf8"),c);assert.equal(c.SadoLanguage.composeOfflineSentence(["Isitma","Dori"],"hospital").sentence,"Isitma · Dori");});
