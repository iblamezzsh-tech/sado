/* Sado domain module — independent of the workspace UI. */
(()=>{
"use strict";
function stripEmoji(text) {
        return String(text == null ? "" : text)
            .replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\u{FE0F}\u{200D}\u{20E3}]/gu, "")
            .replace(/[ \t]{2,}/g, " ")
            .replace(/\s+([,.!?;:])/g, "$1")
            .trim();
    }

    function polishSentence(s) {
        let t = stripEmoji(String(s || ""))
            .replace(/\([^)]*\)/g, " ")
            .replace(/[“”«»"„]/g, "")
            .replace(/\s+/g, " ")
            .replace(/\s+([,.!?;:])/g, "$1")
            .trim();
        if (!t) return "";
        t = t.charAt(0).toUpperCase() + t.slice(1);
        if (!/[.!?…]$/.test(t)) t += ".";
        return t;
    }

    function buildContextPhrases(words, audKey,prof={phrase:''}) {
        const has = (target) => words.some(w => w.toLowerCase().includes(target.toLowerCase()));
        const parts = [];
        const notes = [];

        if (has("Salom")) {
            parts.push(audKey === "director" ? "Assalomu alaykum, hurmatli rahbariyat!" : "Assalomu alaykum!");
            notes.push("Salom qo'l ishorasi auditoriyaga mos salomlashuv gapiga aylantirildi");
        }
        if (has("Topshiriq") || has("Buyruq")) {
            parts.push("Ushbu topshiriqni aniq bajarish lozim.");
            notes.push("Topshiriq/buyruq qo'l ishorasi boshqaruv vazifasi gapiga bog'landi");
        }
        if (has("Hisobot") || has("Natija")) {
            parts.push("Hisobot / Natija.");
            notes.push("Hisobot/natija qo'l ishorasi yakuniy ma’lumot gapiga keltirildi");
        }
        if (has("Nazorat") || has("Tekshiruv")) {
            parts.push("Nazorat / Tekshiruv.");
            notes.push("Nazorat/tekshiruv qo'l ishorasi tekshiruv holati gapiga aylantirildi");
        }
        if (has("Qaror") || has("Tasdiq")) {
            parts.push("Qaror / Tasdiq.");
            notes.push("Qaror/tasdiq qo'l ishorasi rasmiy qaror gapiga bog'landi");
        }
        if (has("Dars") || has("Mavzu")) {
            parts.push("Dars / Mavzu.");
            notes.push("Dars/mavzu qo'l ishorasi o'quv mashg'uloti gapiga keltirildi");
        }
        if (has("Savol bor")) {
            parts.push("Menda savol bor.");
            notes.push("Savol bor qo'l ishorasi murojaat gapiga aylantirildi");
        }
        if (has("Uy vazifasi")) {
            parts.push("Uy vazifasi.");
            notes.push("Uy vazifasi qo'l ishorasi o'quv topshirig'i gapiga bog'landi");
        }
        if (has("Tushuntirib bering")) {
            parts.push("Iltimos, mavzuni yana bir bor tushuntirib bering.");
            notes.push("Tushuntirib bering qo'l ishorasi so'rov gapiga aylantirildi");
        }
        if (has("Barakalla") || has("A’lo")) {
            parts.push("Barakalla, juda to'g'ri javob!");
            notes.push("Barakalla/a’lo qo'l ishorasi rag'batlantiruvchi gapga keltirildi");
        }
        if (has("Daftarga yozing")) {
            parts.push("Daftarga yozing.");
            notes.push("Daftarga yozing qo'l ishorasi ko'rsatma gapiga bog'landi");
        }
        if (has("Shifokor kerak") || has("Tez yordam")) {
            parts.push("Zudlik bilan shifokor va tibbiy yordam kerak.");
            notes.push("Tibbiy chaqiruv qo'l ishorasi shoshilinch murojaat gapiga aylantirildi");
        }
        if (has("Isitma") || has("Og'riq") || has("Jarohat")) {
            parts.push("Og'riq va noqulaylik alomati kuzatilmoqda.");
            notes.push("Tibbiy holat qo'l ishorasi alomat bayonotiga bog'landi");
        }
        if (has("Dori") || has("Muolaja")) {
            parts.push("Dori va muolaja tartibi haqida aniqlik kiritish kerak.");
            notes.push("Dori/muolaja qo'l ishorasi tibbiy ko'rsatma gapiga keltirildi");
        }
        if (has("Taklifim bor")) {
            parts.push("Majlis yuzasidan taklifim bor.");
            notes.push("Taklifim bor qo'l ishorasi majlis taklifi gapiga aylantirildi");
        }
        if (has("Kelishdik") || has("Roziman")) {
            parts.push("Taklifga roziman, kelishdik.");
            notes.push("Kelishdik/roziman qo'l ishorasi kelishuv gapiga keltirildi");
        }
        if (has("So'z bering")) {
            parts.push("Fikr bildirish uchun so'z bersangiz.");
            notes.push("So'z bering qo'l ishorasi navbat so'rash gapiga bog'landi");
        }
        if (has("Muhokama qilaylik")) {
            parts.push("Ushbu masalani batafsil muhokama qilaylik.");
            notes.push("Muhokama qilaylik qo'l ishorasi jamoaviy tahlil gapiga aylantirildi");
        }
        if (has("Xulosa")) {
            parts.push("Asosiy xulosa shundan iborat.");
            notes.push("Xulosa qo'l ishorasi yakuniy fikr gapiga keltirildi");
        }
        if (has("Yordam bering")) {
            parts.push("Iltimos, menga yordam bering.");
            notes.push("Yordam bering qo'l ishorasi murojaat gapiga bog'landi");
        }
        if (has("Tushundim")) {
            parts.push("Hammasini tushundim.");
            notes.push("Tushundim qo'l ishorasi tasdiq javobiga keltirildi");
        }
        if (has("Tushunmadim")) {
            parts.push("Kechirasiz, buni tushunmadim.");
            notes.push("Tushunmadim qo'l ishorasi aniqlashtirish gapiga keltirildi");
        }
        if (has("Rahmat")) {
            parts.push("Katta rahmat!");
            notes.push("Rahmat qo'l ishorasi minnatdorchilik gapiga aylantirildi");
        }
        if (has("Xayr")) {
            parts.push("Xayr, salomat bo'ling!");
            notes.push("Xayr qo'l ishorasi xayrlashuv gapiga aylantirildi");
        }

        if (parts.length === 0) {
            const raw = words.join(" ").replace(/\s+/g, " ").trim();
            const cap = raw.charAt(0).toUpperCase() + raw.slice(1);
            const sentence = /[.!?]$/.test(cap) ? cap : cap + ".";
            return {
                sentence,
                explanation: `[${words.join(" → ")}] qo'l ishoralari ${prof.phrase} o'zbekcha gapga bog'landi.`
            };
        }

        return {
            sentence: parts.join(" "),
            explanation: notes.join("; ") + "."
        };
    }

    const normW = (w) => String(w).toLowerCase().replace(/[‘’ʻʼ`´]/g, "'").replace(/\(.*?\)/g, "").trim();
    const LEX = [
        ["love", ["seni yaxshi ko'raman", "yaxshi ko'raman", "sevgi"]],
        ["eat", ["ovqatlanish", "yemoq"]],
        ["drink", ["suv", "ichmoq"]],
        ["sleep", ["uxlamoq"]],
        ["help", ["yordam bering"]],
        ["notUnderstood", ["tushunmadim"]],
        ["understood", ["tushundim"]],
        ["greet", ["salom"]], ["bye", ["xayr"]], ["thanks", ["rahmat"]],
        ["sorry", ["kechirasiz", "uzr"]], ["please", ["iltimos"]],
        ["yes", ["ha"]], ["no", ["yo'q"]],
        ["I", ["men"]], ["you", ["sen / siz", "sen", "siz"]],
        ["what", ["nima"]], ["where", ["qayerda"]],
        ["good", ["yaxshi / zo'r", "yaxshi", "zo'r"]], ["bad", ["yomon"]],
        ["mother", ["ona"]], ["father", ["ota"]], ["friend", ["do'st"]]
    ];

    function lexKey(word) {
        const n = normW(word);
        for (const [key, forms] of LEX) {
            for (const f of forms) {
                if (n === f || n.startsWith(f + " ") || n.startsWith(f + "?") || n.startsWith(f + "/")) return key;
            }
        }
        return null;
    }

    const lowerFirst = (t) => t.charAt(0).toLowerCase() + t.slice(1);

    function composeOfflineSentence(words, audKey,prof={phrase:''}) {
        // Hospital mode is a high-stakes context. Keep recognized source words;
        // never infer symptoms, medication, diagnosis or urgency from ambiguous glosses.
        if(audKey==="hospital"){
            const source=words.filter(w=>typeof w==="string").map(w=>w.trim()).filter(Boolean).join(" · ");
            return {sentence:source,explanation:"Ishoralar taxminiy. Ma'noni tekshiring va gapni o'zingiz tahrirlang."};
        }
        const keys = [], rest = [];
        words.forEach(w => { const k = lexKey(w); if (k) keys.push(k); else rest.push(w); });
        const has = (k) => keys.includes(k);
        const NOUN = { mother: "onam", father: "otam", friend: "do'stim" };
        const nounKey = ["mother", "father", "friend"].find(has) || null;
        const subj = keys.find(k => ["I", "you", "mother", "father", "friend"].includes(k)) || null;
        const neg = has("no") && !has("understood") && !has("notUnderstood");
        const please = has("please");
        const youSubj = has("you") && !has("I") && !has("love");
        const out = [];
        let core = "";

        const NEEDS = {
            drink: { noun: "suv", want: "suv ichmoqchiman", wantNeg: "suv ichmoqchi emasman", give: "menga suv bering", ask: "Suv ichmoqchimisiz?" },
            eat: { noun: "ovqat", want: "ovqatlanmoqchiman", wantNeg: "ovqatlanmoqchi emasman", give: "menga ovqat bering", ask: "Ovqatlanmoqchimisiz?" },
            sleep: { noun: "uxlash uchun joy", want: "uxlamoqchiman", wantNeg: "uxlamoqchi emasman", give: "menga dam olishga imkon bering", ask: "Uxlamoqchimisiz?" }
        };
        const need = ["drink", "eat", "sleep"].find(has);

        if (has("love")) {
            const obj = nounKey === "mother" ? "onamni" : nounKey === "father" ? "otamni" : nounKey === "friend" ? "do'stimni" : "sizni";
            core = `Men ${obj} yaxshi ko'${neg ? "rmayman" : "raman"}.`;
        } else if (need && has("where")) {
            core = `${NEEDS[need].noun.charAt(0).toUpperCase() + NEEDS[need].noun.slice(1)} qayerda?`;
        } else if (need) {
            const n = NEEDS[need];
            if (youSubj) core = n.ask;
            else if (please) core = `Iltimos, ${n.give}.`;
            else core = `Men ${neg ? n.wantNeg : n.want}.`;
        } else if (has("help")) {
            core = youSubj ? "Menga yordam bera olasizmi?" : neg ? "Menga yordam kerak emas." : "Iltimos, menga yordam bering.";
        } else if (has("notUnderstood")) {
            core = please ? "Kechirasiz, tushunmadim. Iltimos, takrorlab bering." : "Kechirasiz, men tushunmadim.";
        } else if (has("understood")) {
            core = has("no") ? "Kechirasiz, men tushunmadim." : youSubj ? "Siz tushundingizmi?" : "Men tushundim.";
        } else if (has("where")) {
            core = nounKey ? `${NOUN[nounKey].charAt(0).toUpperCase() + NOUN[nounKey].slice(1)} qayerda?`
                : has("I") ? "Men qayerdaman?" : has("you") ? "Siz qayerdasiz?" : "Bu qayerda?";
        } else if (has("what")) {
            core = nounKey ? `${NOUN[nounKey].charAt(0).toUpperCase() + NOUN[nounKey].slice(1)}ga nima bo'ldi?`
                : has("I") ? "Men nima qilishim kerak?" : has("you") ? "Siz nima demoqchisiz?" : "Bu nima?";
        } else if (has("good") || has("bad")) {
            const good = has("good") && !neg;
            if (nounKey) core = `${NOUN[nounKey].charAt(0).toUpperCase() + NOUN[nounKey].slice(1)} ${good ? "yaxshi" : "yomon ahvolda"}.`;
            else if (has("you")) core = good ? "Siz yaxshisiz." : "Ahvolingiz yomonmi?";
            else if (has("I")) core = good ? "Men yaxshiman." : "Men o'zimni yomon his qilyapman.";
            else core = good ? "Bu yaxshi." : "Bu yaxshi emas.";
        } else if (nounKey && !has("greet") && !rest.length) {
            core = `Bu mening ${NOUN[nounKey]}.`;
        } else if (subj === "I" && !has("greet") && !rest.length && !has("thanks") && !has("sorry") && !has("bye")) {
            core = "Men gapirmoqchiman.";
        } else if (subj === "you" && !has("greet") && !rest.length && !has("thanks") && !has("sorry") && !has("bye")) {
            core = "Siz gapiring, iltimos.";
        } else if (has("yes") && !rest.length && !has("greet")) {
            core = "Ha, to'g'ri.";
        } else if (has("no") && !rest.length && !has("greet")) {
            core = "Yo'q.";
        }
        if (core && has("yes") && !/^Ha\b/.test(core) && !has("understood")) core = "Ha, " + lowerFirst(core);
        if (core && has("sorry") && !/^Kechirasiz/.test(core)) core = "Kechirasiz, " + lowerFirst(core);

        if (has("greet")) out.push(audKey === "director" ? "Assalomu alaykum, hurmatli rahbariyat!" : "Assalomu alaykum!");
        if (core) out.push(core);
        if (rest.length) out.push(buildContextPhrases(rest, audKey,prof).sentence);
        if (has("sorry") && !core && !rest.length) out.push("Kechirasiz.");
        if (has("thanks")) out.push(core || rest.length ? "Rahmat!" : "Katta rahmat!");
        if (has("bye")) out.push("Xayr, ko'rishguncha!");
        if (please && !out.length) out.push("Iltimos.");
        if (!out.length) out.push(buildContextPhrases(words, audKey,prof).sentence);

        return {
            sentence: polishSentence(out.join(" ")).replace(/!\.$/, "!"),
            explanation: `[${words.join(" → ")}] qo'l ishoralari grammatik qoidalar asosida ma’noli gapga bog'landi (oflayn rejim).`
        };
    }

    
globalThis.SadoLanguage=Object.freeze({stripEmoji,polishSentence,buildContextPhrases,composeOfflineSentence,lexKey});
})();
