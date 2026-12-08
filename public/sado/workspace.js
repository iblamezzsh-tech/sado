
    const CORE_24_SIGNS = [
        { sticker: "🫡", word: "Salom", desc: "5 barmoq ochiq kaft yuqori sohada ko‘rsatiladi.", handRule: "Qo‘l: 5 ochiq barmoq, yuqori sohada" },
        { sticker: "🙏", word: "Iltimos", desc: "Ochiq kaft ko‘krak/o‘rta sohada doira shaklida harakatlanadi.", handRule: "Qo‘l: ochiq kaft, o‘rta sohada" },
        { sticker: "🤲", word: "Rahmat", desc: "5 barmoq ochiq kaft pastki sohada oldinga tushiriladi.", handRule: "Qo‘l: 5 ochiq barmoq, pastki sohada" },
        { sticker: "✊🔄", word: "Kechirasiz / Uzr", desc: "Musht qilingan qo‘l ko‘krak markazida aylanadi.", handRule: "Qo‘l: musht, markaziy harakat" },
        { sticker: "👋", word: "Xayr", desc: "Ochiq kaft ko‘tarilib, barmoqlar chap-o‘ng silkiladi.", handRule: "Qo‘l: ochiq kaft, silkitish" },
        { sticker: "👍", word: "Yaxshi / Zo‘r", desc: "4 barmoq yumilgan, bosh barmoq yuqoriga ko‘tarilgan.", handRule: "Qo‘l: bosh barmoq yuqoriga" },
        { sticker: "👎", word: "Yomon", desc: "4 barmoq yumilgan, bosh barmoq pastga qaratilgan.", handRule: "Qo‘l: bosh barmoq pastga" },
        { sticker: "✊↕️", word: "Ha", desc: "Musht yuqoriga-pastga tasdiq tarzida harakatlanadi.", handRule: "Qo‘l: musht, yuqori-past harakat" },
        { sticker: "🤏❌", word: "Yo‘q", desc: "Ko‘rsatkich va bosh barmoq uchlari yaqinlashtirilib ochiladi. Yoki musht chapga-o‘ngga silkitiladi.", handRule: "Qo‘l: bosh + ko‘rsatkich barmoq" },
        { sticker: "🤷", word: "Nima?", desc: "Ikki qo‘l kafti yuqoriga qaratilib ikki tomonga ochiladi.", handRule: "Qo‘l: ikki kaft yon tomonga ochiq" },
        { sticker: "☝️↔️", word: "Qayerda?", desc: "1 ko‘rsatkich barmoq ochiq, o‘ng-chapga silkitiladi.", handRule: "Qo‘l: 1 ko‘rsatkich barmoq, yonma-yon" },
        { sticker: "🆘", word: "Yordam bering", desc: "1 ko‘rsatkich barmoq yuqoriga ishora qilib, yordam so‘raladi.", handRule: "Qo‘l: 1 ko‘rsatkich barmoq ochiq" },
        { sticker: "🧠☝️", word: "Tushundim", desc: "Ko‘rsatkich barmoq yuqori sohada ishora qilib tasdiqlanadi.", handRule: "Qo‘l: 1 ko‘rsatkich barmoq, yuqori sohada" },
        { sticker: "🤔❌", word: "Tushunmadim", desc: "Barmoq yarim bukilgan holatda ishonchsizlik ishorasi beriladi.", handRule: "Qo‘l: yarim bukilgan barmoqlar" },
        { sticker: "🤌👄", word: "Ovqatlanish / Yemoq", desc: "Barmoqlar yig‘ilgan holda og‘iz tomon yo‘naltiriladi.", handRule: "Qo‘l: barmoqlar jamlangan holat" },
        { sticker: "🥤", word: "Suv / Ichmoq", desc: "Bosh barmoq va kaft ichish harakatiga o‘xshash ko‘tariladi.", handRule: "Qo‘l: kaft ichish holatida" },
        { sticker: "😴", word: "Uxlamoq", desc: "Ochiq kaft yonoq/bosh yonida sokin ushlab turiladi.", handRule: "Qo‘l: sokin ochiq kaft" },
        { sticker: "❤️", word: "Yaxshi ko‘raman / Sevgi", desc: "Qo‘llar ko‘krak sohasida mehr ishorasini bildiradi.", handRule: "Qo‘l: ko‘krak sohasida mehr ishorasi" },
        { sticker: "🤟", word: "Seni yaxshi ko‘raman (ASL)", desc: "Bosh barmoq, ko‘rsatkich va jimjiloq barmoqlar ochiq.", handRule: "Qo‘l: bosh + ko‘rsatkich + jimjiloq ochiq" },
        { sticker: "👈", word: "Men", desc: "Ko‘rsatkich barmoq o‘z tomoniga (chap/ichkariga) yo‘naltiriladi.", handRule: "Qo‘l: ko‘rsatkich barmoq o‘ziga" },
        { sticker: "👉", word: "Sen / Siz", desc: "Ko‘rsatkich barmoq suhbatdosh (o‘ng/tashqari) tomonga qaratiladi.", handRule: "Qo‘l: ko‘rsatkich barmoq suhbatdoshga" },
        { sticker: "👩", word: "Ona", desc: "Ochiq kaft/barmoqlar sokin ishora shaklida ko‘rsatiladi.", handRule: "Qo‘l: ochiq kaft ishorasi" },
        { sticker: "👨", word: "Ota", desc: "Ochiq kaft yuqori-o‘rta sohada ishora shaklida ko‘rsatiladi.", handRule: "Qo‘l: yuqori-o‘rta qo‘l ishorasi" },
        { sticker: "🤝", word: "Do‘st", desc: "Barmoqlar yaqinlashtirilib do‘stlik/hamkorlik ishorasi qilinadi.", handRule: "Qo‘l: barmoqlar bir-biriga yaqin" }
    ];

    const AUDIENCE_PROFILES = {
        director: {
            icon: "🏫",
            name: "Direktor / Rahbariyat",
            subtitle: "Direktor va rahbariyat muhiti • Boshqaruv, topshiriq va hisobot qo‘l ishoralari",
            phrase: "direktor va rahbariyat bilan boshqaruv qo‘l ishoralari muloqotida",
            specialSigns: [
                { sticker: "📋", word: "Topshiriq / Buyruq", desc: "Ochiq kaft o‘rta sohada aniq ko‘rsatma tarzida ko‘rsatiladi.", handRule: "Qo‘l: ochiq kaft, o‘rta sohada" },
                { sticker: "📊", word: "Hisobot / Natija", desc: "Ikki qo‘l yonma-yon natija taqdim etish ishorasida turadi.", handRule: "Qo‘l: ikki qo‘l yonma-yon" },
                { sticker: "🏛️", word: "Direktor / Rahbar", desc: "Ko‘rsatkich barmoq yuqori-o‘ng yo‘nalishda rahbariyatga qaratiladi.", handRule: "Qo‘l: ko‘rsatkich barmoq yuqori-o‘ng" },
                { sticker: "⏰", word: "Muddat / Vaqtida", desc: "Musht/barmoq vaqt belgisini bildiruvchi aniq harakatda bo‘ladi.", handRule: "Qo‘l: vaqt/muddat ishorasi" },
                { sticker: "🔍", word: "Nazorat / Tekshiruv", desc: "Musht qilingan qo‘l tekshiruv/nazorat holatida ushlab turiladi.", handRule: "Qo‘l: musht, nazorat holati" },
                { sticker: "✍️", word: "Qaror / Tasdiq", desc: "Ikki qo‘l yaqinlashtirilib qarorni tasdiqlash ishorasi beriladi.", handRule: "Qo‘l: ikki qo‘l tasdiq ishorasida" }
            ]
        },
        teaching: {
            icon: "🎓",
            name: "O‘qituvchi va O‘quvchilar",
            subtitle: "Dars va o‘quvchilar muhiti • Tushuntirish, savol va rag‘bat qo‘l ishoralari",
            phrase: "o‘qituvchi va o‘quvchilar o‘rtasidagi o‘quv qo‘l ishoralari muloqotida",
            specialSigns: [
                { sticker: "📖", word: "Dars / Mavzu", desc: "Ikki qo‘l ochiq holatda kitob/mavzu sahifasidek ko‘rsatiladi.", handRule: "Qo‘l: ikki qo‘l ochiq, dars holati" },
                { sticker: "🙋", word: "Savol bor", desc: "Ko‘rsatkich yoki qo‘l yuqoriga ko‘tarilib savol berish ishorasi qilinadi.", handRule: "Qo‘l: qo‘l yuqoriga ko‘tarilgan" },
                { sticker: "✏️", word: "Uy vazifasi", desc: "Barmoqlar yozuv/vazifa ishorasiga mos holatda ko‘rsatiladi.", handRule: "Qo‘l: yozuv/vazifa barmoq ishorasi" },
                { sticker: "💡", word: "Tushuntirib bering", desc: "1 ko‘rsatkich barmoq yuqori sohada aniqlashtirish uchun turadi.", handRule: "Qo‘l: 1 ko‘rsatkich barmoq, yuqorida" },
                { sticker: "🌟", word: "Barakalla / A’lo", desc: "Bosh barmoq yuqoriga ko‘tarilib ijobiy baho/rag‘bat beriladi.", handRule: "Qo‘l: bosh barmoq yuqoriga" },
                { sticker: "📝", word: "Daftarga yozing", desc: "Barmoqlar jamlangan holda yozib olish ishorasi ko‘rsatiladi.", handRule: "Qo‘l: barmoqlar jamlangan holat" }
            ]
        },
        hospital: {
            icon: "🏥",
            name: "Shifoxona / Tibbiyot",
            subtitle: "Shifoxona va tibbiy muhit • Alomat, yordam va holat qo‘l ishoralari",
            phrase: "shifoxona va tibbiy ko‘rik qo‘l ishoralari muloqotida",
            specialSigns: [
                { sticker: "🩺", word: "Shifokor kerak", desc: "Ikki qo‘l kafti shifokor chaqirish ishorasida ko‘rsatiladi.", handRule: "Qo‘l: ikki qo‘l, shifokor chaqiruvi" },
                { sticker: "🤒", word: "Isitma / Og‘riq", desc: "5 ochiq barmoq yuqori sohada harorat/og‘riqni bildiradi.", handRule: "Qo‘l: 5 ochiq barmoq, yuqori sohada" },
                { sticker: "💊", word: "Dori / Muolaja", desc: "Barmoqlar jamlangan holda dori/muolaja ishorasi beriladi.", handRule: "Qo‘l: barmoqlar jamlangan holat" },
                { sticker: "💓", word: "Yurak / Nafas", desc: "Musht o‘rta-pastki sohada yurak/nafas holatini ko‘rsatadi.", handRule: "Qo‘l: musht, o‘rta-pastki sohada" },
                { sticker: "🩹", word: "Jarohat / Og‘riyapti", desc: "1 ko‘rsatkich barmoq og‘riq/jarohat sohasiga yo‘naltiriladi.", handRule: "Qo‘l: 1 ko‘rsatkich barmoq ishorasi" },
                { sticker: "🚑", word: "Tez yordam", desc: "Ikki qo‘l yaqinlashtirilib shoshilinch yordam ishorasi qilinadi.", handRule: "Qo‘l: ikki qo‘l yaqin, shoshilinch" }
            ]
        },
        meeting: {
            icon: "💼",
            name: "Majlis va Muzokara",
            subtitle: "Majlis va muzokara muhiti • Taklif, kelishuv va xulosa qo‘l ishoralari",
            phrase: "majlis va muzokara qo‘l ishoralari muloqotida",
            specialSigns: [
                { sticker: "💡", word: "Taklifim bor", desc: "Ikki qo‘l kafti yangi taklif bildirish ishorasida ko‘rsatiladi.", handRule: "Qo‘l: ikki qo‘l, taklif ishorasi" },
                { sticker: "🤝", word: "Kelishdik / Roziman", desc: "Ikki qo‘l yaqinlashtirilib kelishuv ishorasi beriladi.", handRule: "Qo‘l: ikki qo‘l kelishuv holatida" },
                { sticker: "🗣️", word: "So‘z bering", desc: "1 ko‘rsatkich barmoq yuqori sohada navbat so‘rash uchun turadi.", handRule: "Qo‘l: 1 ko‘rsatkich barmoq, yuqorida" },
                { sticker: "⚖️", word: "Muhokama qilaylik", desc: "Ochiq kaft o‘rta sohada muhokama taklifini bildiradi.", handRule: "Qo‘l: ochiq kaft, o‘rta sohada" },
                { sticker: "📌", word: "Xulosa / Asosiy fikr", desc: "5 ochiq barmoq pastki sohada yakuniy fikrni ko‘rsatadi.", handRule: "Qo‘l: 5 ochiq barmoq, pastki sohada" },
                { sticker: "⏸️", word: "Kuting / Pauza", desc: "Musht qilingan qo‘l to‘xtash/pauza ishorasida turadi.", handRule: "Qo‘l: musht, pauza holati" }
            ]
        }
    };

    const HAND_LINKS = [
        [0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],
        [9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]
    ];

    let currentAudienceKey = "director";
    let currentListTab = "context";
    let collectedWords = [];
    let lastSpokenSentence = "";
    let lastDetectedWord = "";
    let holdCounter = 0;
    let currentStream = null;
    let cameraRequest = 0;
    let preferredFacing = "user";
    let handsModel = null;
    let isSendingFrame = false;
    let sendStartedAt = 0;
    let latestHands = [], latestFace = [], latestPose = [];
    let visionAbort=null, overlayDirty=true, videoRaf=0, slowFrames=0, inferenceEdge=480, visionEpoch = 0, visionLoading = false, visionLite = false, visionFailure = false, visionErrors = 0, frameDelay = 90, nextFrameAt = 0, lastVisionFrame = 0, frameSequence = 0, lastVideoTime = -1, lastVisionPaint = 0;
    let isVisionBusy = false;
    let visionRecoveryCount=0, visionLatency=0, visionFps=0, previousHandFrame=0, actualLite=false, faceSmoother=null, poseSmoother=null, cameraCloudAbort=null, visionMetrics=null, cameraOpening=false, recognitionOwner="none", qualityController=null, preferredDelegate="GPU", streamMuted=false, cameraOpenController=null, frameStats=null, recognitionArbiter=null, preferParallel=true, slowAccepted=0, identityTracker=null, profileTrial=null, profiled=false;
    let freeSince = 0, freeBlocked = false;

    function getAllAvailableSigns() {
        const profile = AUDIENCE_PROFILES[currentAudienceKey];
        const map = new Map();
        profile.specialSigns.forEach(s => map.set(s.word, { ...s, isContextSpecial: true }));
        CORE_24_SIGNS.forEach(s => {
            if (!map.has(s.word)) map.set(s.word, { ...s, isContextSpecial: false });
        });
        return Array.from(map.values());
    }

    function getStickerForWord(word) {
        const all = getAllAvailableSigns();
        const found = all.find(d => d.word === word);
        return found ? found.sticker : "✋";
    }

    function openAudienceModal() {
        document.querySelector('.app-shell').inert = true;
        const modal = byId('audienceModal');
        modal.classList.remove('sado-arrived', 'sado-arriving', 'sado-arriving-active');
        modal.inert = false;
        modal.classList.remove('hidden');
        modal.scrollTop=0;
        modal.querySelectorAll(".audience-option").forEach(card=>{
            const current=card.dataset.audience===currentAudienceKey;
            if(current)card.setAttribute("aria-current","true");else card.removeAttribute("aria-current");
        });
        const selected=modal.querySelector('.audience-option[aria-current="true"]');
        (selected||modal.querySelector('button')).focus({preventScroll:true});
    }

    function selectAudienceCore(key, deferEntry = false) {
        if (!AUDIENCE_PROFILES[key]) return;
        currentAudienceKey = key;
        byId("audienceModal").querySelectorAll(".audience-option").forEach(card=>{
            if(card.dataset.audience===key)card.setAttribute("aria-current","true");else card.removeAttribute("aria-current");
        });
        const prof = AUDIENCE_PROFILES[key];

        document.getElementById('audienceModal').classList.add('hidden');
        document.querySelector('.app-shell').inert = deferEntry;
        if (appStarted && !deferEntry) byId('view-' + currentView).focus({preventScroll:true});
        document.getElementById('activeAudienceSubtitle').innerText = prof.subtitle;
        byId("commandContextLabel").textContent = ({director:"Rahbariyat",teaching:"Ta’lim",hospital:"Tibbiyot",meeting:"Muzokara"})[key] || prof.name;
        byId("commandBar").dataset.context = key;
        const sourceArt = byId("audienceModal").querySelector('[data-audience="'+key+'"] .context-art');
        const targetArt = byId("commandContext").querySelector("svg:first-child");
        if(sourceArt && targetArt){
            const icon=sourceArt.cloneNode(true);
            icon.removeAttribute("class");
            icon.setAttribute("width","24");icon.setAttribute("height","24");
            targetArt.replaceWith(icon);
        }
        byId("commandContext").setAttribute("aria-label", "Suhbat muhiti: "+prof.name+". O‘zgartirish");

        renderSignGuide();
        if (!deferEntry) onAudienceChosen();
    }

    function setListTabCore(tab, btnEl) {
        currentListTab = tab;
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        if (btnEl) btnEl.classList.add('active');
        renderSignGuide();
    }

    function renderSignGuide() {
        if (currentView !== "library") return;       // kutubxona faqat ochilganda tuziladi
        const prof = AUDIENCE_PROFILES[currentAudienceKey];
        let items = [];

        if (currentListTab === "context") {
            items = prof.specialSigns.map(s => ({ ...s, isContextSpecial: true }));
            document.getElementById('signListTitle').innerText = `${prof.name} uchun ishoralar`;
        } else if (currentListTab === "core24") {
            items = CORE_24_SIGNS.map(s => ({ ...s, isContextSpecial: false }));
            document.getElementById('signListTitle').innerText = `24 ta asosiy qo‘l ishorasi`;
        } else {
            items = getAllAvailableSigns();
            document.getElementById('signListTitle').innerText = `Barcha qo‘l ishoralari`;
        }

        if (currentListTab === "all") items = [...customSignItems(), ...items];
        const q=byId("signSearch").value.trim().toLocaleLowerCase("uz");
        const normalize=s=>String(s||"").toLocaleLowerCase("uz").replace(/[‘’ʻʼ']/g,"");
        if(q)items=items.filter(item=>normalize(item.word+" "+(item.desc||item.handRule||"")).includes(normalize(q)));
        byId("signSearchEmpty").hidden=items.length>0;
        document.getElementById('signCountLabel').innerText = `${items.length} ta qo‘l ishorasi`;
        byId("atlasReaderTitle").textContent="Ishorani tanlang";
        byId("atlasReaderDesc").textContent="Kartani ochib, qo‘l harakatining tavsifini o‘qing.";
        document.getElementById('signGuideList').innerHTML = items.map((item, idx) =>
            `<div class="ref-card ${item.isContextSpecial ? 'context-special' : ''}" style="--k:${idx}">
                
                <div class="ref-text">
                    <button type="button" class="atlas-open" aria-pressed="false"><strong>${escHtml(item.word)}</strong><span aria-hidden="true">↗</span></button>
                    <span>${escHtml(item.desc || item.handRule || "")}</span>
                    
                    ${item.custom ? `<button type="button" class="ref-del" data-del="${escHtml(item.word)}">O‘chirish</button>` : ''}
                </div>
            </div>`
        ).join('');
    }

    document.getElementById("signSearch").addEventListener("input",renderSignGuide);
    const videoElement = document.getElementById('input_video');
    const canvasElement = document.getElementById('output_canvas');
    const canvasCtx = canvasElement.getContext('2d');
    const badgeStickerEl = document.getElementById('badgeSticker');
    const badgeTextEl = document.getElementById('badgeText');
    const wordsBufferEl = document.getElementById('wordsBuffer');
    const finalStickersEl = document.getElementById('finalStickers');
    const finalSentenceEl = document.getElementById('finalSentence');
    const aiExplanationEl = document.getElementById('aiExplanation');

    function setBadge(sticker, text) {
        if(badgeTextEl.textContent===text)return;
        badgeStickerEl.textContent = "";
        badgeTextEl.textContent = text;
        // Live camera telemetry must not force layout or restart animations.
    }

    let pendingGesture = "", draftWords = [], approvedDraft = false;
    function setCandidate(word) { pendingGesture = word || ""; const btn = byId("acceptGesture"); if (btn) btn.disabled = !pendingGesture; }
    function acceptCandidate() {
        if (!pendingGesture) return;
        const word=pendingGesture, from=byId("acceptGesture").getBoundingClientRect();
        setCandidate(""); window.SadoSequenceStudio?.accepted(); addWordFromCamera(word); setBadge("", "Tasdiqlandi: " + word);
        if(window.matchMedia("(prefers-reduced-motion: reduce)").matches || byId("intro").dataset.motion==="paused")return;
        const target=byId("wordsBuffer").querySelector(".token-pill:last-of-type");
        if(!target||!target.animate)return;
        const to=target.getBoundingClientRect();
        if(to.bottom<0||to.top>innerHeight)return;
        const ghost=document.createElement("div");ghost.className="studio-token-flight";ghost.textContent=word;ghost.setAttribute("aria-hidden","true");
        Object.assign(ghost.style,{left:from.left+from.width/2+"px",top:from.top+from.height/2+"px"});
        document.body.appendChild(ghost);
        const a=ghost.animate([{transform:"translate(-50%,-50%) scale(.85)",opacity:0},{opacity:1,offset:.18},{transform:"translate(calc(-50% + "+(to.left+to.width/2-from.left-from.width/2)+"px),calc(-50% + "+(to.top+to.height/2-from.top-from.height/2)+"px)) scale(1)",opacity:0}],{duration:480,easing:"cubic-bezier(.2,.8,.2,1)"});
        a.finished.then(()=>ghost.remove(),()=>ghost.remove());
    }
    function invalidateDraft() { sentenceRequest++; approvedDraft = false; draftWords = []; const field = byId("approvedSentence"); if(field) field.value = ""; finalSentenceEl.innerText = "Natija shu yerda chiqadi..."; setSentenceLoading(false); }
    function showDraft(text, words) { draftWords = [...words]; approvedDraft = false; finalSentenceEl.innerText = text; byId("approvedSentence").value = text; animateSentence(); }
    function addWordFromCamera(word) {
        const cleanWord = (word || "").trim();
        if (!cleanWord) return;
        invalidateDraft(); collectedWords.push(cleanWord); renderWordsBuffer(); onWordAdded();
    }

    function writeAutomaticSign(word) {
        const cleanWord=String(word||"").trim();if(!cleanWord||!currentStream||!byId("sequenceAuto")?.checked)return;
        sentenceRequest++;approvedDraft=false;draftWords=[];setSentenceLoading(false);
        collectedWords.push(cleanWord);renderWordsBuffer();window.sadoLivePrediction?.("",null);window.sadoLiveStatus?.("Matnga yozildi: "+cleanWord);
        setCandidate("");setBadge("","Avtomatik yozildi: "+cleanWord);onWordAdded();
    }

    // ====== Aniqroq qo‘l ishorasi tanish ======
    const D2 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const D3 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0));

    // b nuqtadagi burchak (gradus) — 180° = to‘liq tik barmoq
    function jointAngle(a, b, c) {
        const v1 = [a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0)];
        const v2 = [c.x - b.x, c.y - b.y, (c.z || 0) - (b.z || 0)];
        const dot = v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2];
        const m = Math.hypot(...v1) * Math.hypot(...v2) || 1;
        return Math.acos(Math.max(-1, Math.min(1, dot / m))) * 180 / Math.PI;
    }

    function analyzeHand(lm) {
        const scale = Math.max(D3(lm[0], lm[9]), 0.001);
        const st = {
            index: fingerState(lm, 5, 6, 7, 8),
            middle: fingerState(lm, 9, 10, 11, 12),
            ring: fingerState(lm, 13, 14, 15, 16),
            pinky: fingerState(lm, 17, 18, 19, 20)
        };
        const thumbAway = D3(lm[4], lm[5]) / scale;
        const thumbAngle = jointAngle(lm[2], lm[3], lm[4]);
        const thumbExt = thumbAway > CAL.thumbAway && thumbAngle > 140;
        const tv = { x: lm[4].x - lm[2].x, y: lm[4].y - lm[2].y };
        const tlen = Math.hypot(tv.x, tv.y) || 1;
        const cx = (lm[0].x + lm[5].x + lm[9].x + lm[13].x + lm[17].x) / 5;
        const cy = (lm[0].y + lm[5].y + lm[9].y + lm[13].y + lm[17].y) / 5;
        const four = [st.index, st.middle, st.ring, st.pinky];
        return {
            st, scale, thumbExt, thumbAway,
            thumbUp: tv.y / tlen < -0.6,
            thumbDown: tv.y / tlen > 0.6,
            cx, cy,
            extCount: four.filter(x => x === "ext").length,
            curlCount: four.filter(x => x === "curl").length,
            bentCount: four.filter(x => x === "bent").length,
            pinch: D3(lm[4], lm[8]) / scale,
            cluster: Math.max(...[8, 12, 16, 20].map(i => D3(lm[4], lm[i]))) / scale
        };
    }

    function classifyHandGesture(landmarks, allHandsCount = 1, allHands = []) {
        if (allHandsCount >= 2 && allHands.length >= 2) return "Erkin qo‘l ishorasi";

        const h = analyzeHand(landmarks);
        const { st } = h;
        const tip = landmarks[8];

        // 1) Bosh va ko‘rsatkich barmoq uchlari tegib turgan bo‘lsa — "Yo‘q"
        if (h.pinch < 0.38 && st.index !== "curl" && st.ring !== "curl" && st.pinky !== "curl") {
            return "Yo‘q";
        }
        // 2) Bosh barmoq yuqori / past (qolgan 4 ta barmoq yumilgan)
        if (h.curlCount >= 3 && h.thumbExt && h.thumbUp) {
            return currentAudienceKey === "teaching" ? "Barakalla / A’lo" : "Yaxshi / Zo‘r";
        }
        if (h.curlCount >= 3 && h.thumbExt && h.thumbDown) return "Yomon";
        // 3) ASL "Seni yaxshi ko‘raman": bosh + ko‘rsatkich + jimjiloq ochiq
        if (h.thumbExt && st.index === "ext" && st.pinky === "ext" && st.middle === "curl" && st.ring === "curl") {
            return "Seni yaxshi ko‘raman (ASL)";
        }
        // 4) Ochiq kaft (4 barmoq ochiq) — balandlikka qarab
        if (h.extCount === 4) {
            if (h.cy < 0.45) return "Salom";
            if (h.cy < 0.65) {
                if (currentAudienceKey === "director") return "Topshiriq / Buyruq";
                if (currentAudienceKey === "meeting") return "Muhokama qilaylik";
                return "Iltimos";
            }
            return currentAudienceKey === "meeting" ? "Xulosa / Asosiy fikr" : "Rahmat";
        }
        // 5) Faqat ko‘rsatkich barmoq ochiq
        if (st.index === "ext" && st.middle !== "ext" && st.ring !== "ext" && st.pinky !== "ext") {
            if (tip.y < 0.30) {
                if (currentAudienceKey === "teaching") return "Tushuntirib bering";
                if (currentAudienceKey === "meeting") return "So‘z bering";
                return "Tushundim";
            }
            if (tip.x < 0.35) return "Men";
            if (tip.x > 0.65) return currentAudienceKey === "director" ? "Direktor / Rahbar" : "Sen / Siz";
            return "Qayerda?";
        }
        // 6) Barmoq uchlari bir joyga jamlangan
        if (h.extCount === 0 && h.cluster < 0.65 && h.curlCount < 4) {
            if (currentAudienceKey === "hospital") return "Erkin qo‘l ishorasi";
            if (currentAudienceKey === "teaching") return "Daftarga yozing";
            return "Ovqatlanish / Yemoq";
        }
        // 7) Barmoqlar yarim bukilgan — ishonchsizlik
        if (h.extCount === 0 && h.bentCount >= 3) return "Tushunmadim";
        // 8) Musht
        if (h.curlCount >= 3 && h.extCount === 0) {
            if (currentAudienceKey === "director") return "Nazorat / Tekshiruv";
            if (currentAudienceKey === "meeting") return "Kuting / Pauza";
            if (currentAudienceKey === "hospital") return "Erkin qo‘l ishorasi";
            return "Ha";
        }
        return "Erkin qo‘l ishorasi";
    }

    // Landmarklarni silliqlash (titrashni kamaytiradi)
    let smoothedHands = [], handSmoother = null;
    function smoothLandmarks(hands,labels=[]) {
        if(!handSmoother)handSmoother=window.SadoVision?.createHandSmoother();
        smoothedHands=handSmoother?handSmoother.push(hands,performance.now(),labels):hands;
        return smoothedHands;
    }

    const GESTURE_WINDOW = 9;      // oxirgi nechta kadr ovoz berishi
    const GESTURE_MIN_VOTES = 7;   // barqaror deb hisoblash uchun
    const GESTURE_HOLD_MS = 900;   // shuncha ushlab turilsa — zanjirga qo‘shiladi
    let gestureHistory = [];
    let stableSince = 0;
    let stableWord = "";
    let wordAlreadyAdded = false;
    let handsReady = false;
    let autoStaticLatched=false,autoNeutralSince=0;

    function resetGestureState() {
        gestureHistory = [];
        stableSince = 0;
        stableWord = "";
        wordAlreadyAdded = false;
        lastDetectedWord = "";
        holdCounter = 0;
        smoothedHands = [];handSmoother?.reset();
        motionHistory = [];
        dynLast = { label: "", t: 0 };
    }

    function voteGesture(label) {
        gestureHistory.push(label);
        if (gestureHistory.length > GESTURE_WINDOW) gestureHistory.shift();
        const counts = {};
        for (const l of gestureHistory) counts[l] = (counts[l] || 0) + 1;
        let best = "", bestN = 0;
        for (const k in counts) if (counts[k] > bestN) { best = k; bestN = counts[k]; }
        return bestN >= Math.min(GESTURE_MIN_VOTES, gestureHistory.length) && gestureHistory.length >= 5 ? best : "";
    }

    function updateVisionStatus(name, force=false) {
        const now=performance.now();
        if(!force&&now-lastVisionPaint<700)return;
        lastVisionPaint=now;
        const values={visionEngine:(name||handsModel?.name||"O‘chiq")+(visionLatency&&handsReady?` · P95 ${Math.round(visionMetrics?.summary().p95||visionLatency)} ms · ${visionFps.toFixed(1)} AI FPS`:""),visionHands:latestHands.length+" / 2",visionFace:latestFace.length?latestFace.length+" nuqta":actualLite?"O‘chiq":"Qidirilmoqda",visionPose:latestPose.length?latestPose.length+" nuqta":actualLite?"O‘chiq":"Qidirilmoqda"};
        for(const [id,value] of Object.entries(values)){const el=byId(id);if(el&&el.textContent!==value)el.textContent=value;}
    }
    function clearVision() {
        window.SadoSequenceStudio?.interrupt?.();window.SadoUzSLR?.stop();recognitionOwner="none";recognitionArbiter?.reset();identityTracker?.reset();autoStaticLatched=true;autoNeutralSince=0;
        visionEpoch++;visionAbort?.abort();visionAbort=null;overlayDirty=true; visionLoading=false; visionFailure=false; visionErrors=0;
        isSendingFrame=false; handsReady=false; lastVideoTime=-1; lastVisionFrame=0;
        latestHands=[];latestFace=[];latestPose=[];frameSequence=0;visionLatency=0;visionFps=0;previousHandFrame=0;actualLite=visionLite;visionMetrics?.reset();faceSmoother?.reset();poseSmoother?.reset();
        const model=handsModel;handsModel=null;
        try{model?.close()}catch(_){}
        setCandidate("");resetGestureState();updateVisionStatus("O‘chiq",true);
    }
    function setVisionMode() {
        visionLite=!!byId("visionLite")?.checked;
        visionRecoveryCount=0;resetHands();
    }
    function clearVisionCandidate() {
        setCandidate("");resetGestureState();
    }
    async function resetHands() {
        clearVision();
        if (!currentStream) return;
        const generation=visionEpoch, cameraGeneration=cameraRequest;
        const lite=visionLite;
        const controller=new AbortController();visionAbort=controller;
        visionLoading=true;slowFrames=0;inferenceEdge=480;
        updateVisionStatus("Yuklanmoqda",true);
        setBadge("📷","Kuzatuv modeli yuklanmoqda…");
        try {
            const model=await window.SadoVision.create({lite,signal:controller.signal,prefer:preferredDelegate,parallel:preferParallel});
            if(generation!==visionEpoch||cameraGeneration!==cameraRequest||!currentStream){model.close();return;}
            handsModel=model;actualLite=model.lite;visionLoading=false;visionErrors=0;frameDelay=90;nextFrameAt=0;
            identityTracker=window.SadoCameraRuntime.createIdentityTracker();recognitionArbiter=window.SadoVision.createRecognitionArbiter();frameStats=window.SadoCameraRuntime.createFrameStats();slowAccepted=0;qualityController=window.SadoVision.createQualityController();visionMetrics=window.SadoVision.createMetrics();faceSmoother=window.SadoVision.createPointSmoother();poseSmoother=window.SadoVision.createPointSmoother();
            // Full tracking remains enabled under load.
            updateVisionStatus(model.name,true);
            setBadge("📷","Model tayyor. Birinchi kadr tahlil qilinmoqda…");
            byId("cameraFallback").hidden=true;
            model.onResults((results) => {
                if (generation!==visionEpoch||cameraGeneration!==cameraRequest||model!==handsModel||!currentStream||streamMuted||!videoElement.srcObject) return;
                const arrived=performance.now();
                if(!Number.isFinite(results.captureTime)||arrived-results.captureTime>1500){frameStats?.stale();expireTracking();return;}
                results=identityTracker.update(results,results.captureTime);
                handsReady=true;visionErrors=0;lastVisionFrame=arrived;
                if(results.updated==="hands"){if(previousHandFrame){const fps=1000/Math.max(1,arrived-previousHandFrame);visionFps=visionFps?visionFps*.75+fps*.25:fps;}previousHandFrame=arrived;}
                const raw=results.multiHandLandmarks||[];
                if(results.updated==="hands"||!raw.length){const pairs=raw.map((h,i)=>({h,label:results.handedness?.[i]||""})).filter(({h})=>h.length===21&&D3(h[0],h[9])>0.025);const valid=pairs.map(p=>p.h);latestHands=valid.length?smoothLandmarks(valid,pairs.map(p=>p.label)):[];if(!valid.length){smoothedHands=[];handSmoother?.reset();}}
                latestFace=faceSmoother.push(results.faceLandmarks||[],arrived);latestPose=poseSmoother.push(results.poseLandmarks||[],arrived);overlayDirty=true;
                updateVisionStatus(model.name);
                const mode=byId("recognitionSource")?.value||"auto",consent=!!byId("uzslrConsent")?.checked;
                const manual=!!window.SadoSequenceStudio?.manualActive?.();
                if(!actualLite&&!guided&&!isVisionBusy&&!manual&&mode!=="local"&&consent)window.SadoUzSLR?.ensure();
                const owner=recognitionArbiter.select({mode,cloud:consent&&!actualLite,cloudReady:!!window.SadoUzSLR?.ready?.(),local:!!window.SadoSequenceStudio?.autoActive(),manual,guided:!!guided,busy:isVisionBusy,hands:raw.length,now:results.captureTime,localPending:!!window.SadoSequenceStudio?.autoPending?.()});
                if(owner!==recognitionOwner){
                    const old=recognitionOwner;recognitionOwner=owner;clearVisionCandidate();autoStaticLatched=!recognitionArbiter.safeStart;autoNeutralSince=0;
                    if(owner==="local"&&recognitionArbiter.safeStart&&!manual)window.SadoSequenceStudio?.armAfterNeutral?.();
                    if(old==="local"&&!manual)window.SadoSequenceStudio?.interrupt?.();
                    if(old==="cloud"&&owner!=="cloud")window.SadoUzSLR?.requireNeutral?.();
                    const state=byId("recognitionRouteStatus");if(state)state.textContent=({cloud:"UzSLR · tashqi model",local:"Mahalliy tanish",static:"Shaxsiy statik ishoralar",guided:"Kalibrlash",waiting:"UzSLR ulanishi kutilmoqda",none:"Tanish vaqtincha to‘xtadi"})[owner];
                }
                if((mode==="local"||manual||guided||isVisionBusy||actualLite)&&window.SadoUzSLR?.active())window.SadoUzSLR.stop("Mahalliy rejim.");
                if (owner==="none"||owner==="waiting"||results.updated!=="hands") return;
                if(mode==="auto"&&owner!=="cloud"&&!manual&&!guided&&!actualLite)window.SadoUzSLR?.feedNeutral?.(results);
                if (owner==="guided") { guidedTick(latestHands); return; }
                if(results.identityAmbiguous&&(owner==="cloud"||owner==="local")){window.sadoLiveStatus?.("Qo‘l identifikatsiyasi noaniq. Qo‘llarni to‘liq ko‘rsating.");return;}
                if (owner==="local"&&(window.SadoSequenceStudio?.feed(results,(videoElement.videoWidth||640)/(videoElement.videoHeight||480))||window.SadoSequenceStudio?.active()))return;
                if(owner==="cloud"){window.SadoUzSLR?.feed(results);return;}

                if (latestHands.length > 0) {
                    autoNeutralSince=0;
                    const experimental=!!byId("visionExperimental")?.checked;
                    const autoStatic=!!byId("sequenceAuto")?.checked&&!experimental;
                    if(autoStatic&&autoStaticLatched)return;
                    const instant=experimental?resolveInstantGesture(latestHands):(latestHands.length===1?matchCustomSign(latestHands[0]):"");
                    if(!experimental&&!instant){window.sadoLiveStatus?.("UzSLR roziligini yoqing yoki shaxsiy ishorani o‘rgating.");
                        setCandidate("");gestureHistory=[];stableSince=0;stableWord="";wordAlreadyAdded=false;
                        setBadge("✋","Qo‘l kuzatilmoqda. Shaxsiy ishora mos kelmadi. UzSLR modelini ulash yoki ishorani o‘rgatish mumkin.");
                        return;
                    }
                    const detected = voteGesture(instant);

                    if (!detected) { setCandidate("");
                        freeSince = 0;
                        setBadge("🖐️", "Ishora aniqlanmoqda... qo‘lni biroz ushlab turing");
                        stableSince = 0;
                        stableWord = "";
                        return;
                    }
                    if (detected === "Erkin qo‘l ishorasi") { setCandidate("");
                        stableSince = 0; stableWord = ""; wordAlreadyAdded = false;
                        const hasGemini = !!document.getElementById('apiKey').value.trim();
                        const nowFree = performance.now();
                        if (!hasGemini) {
                            setBadge("✋", "Erkin qo‘l ishorasi — Bulut AI sozlanmagan");
                        } else if (freeBlocked) {
                            setBadge("✅", "Erkin ishora qo‘shildi — qo‘lni tushirib, keyingisini ko‘rsating");
                        } else {
                            if (!freeSince) freeSince = nowFree;
                            if (nowFree - freeSince > 1200) {
                                freeBlocked = true;
                                freeSince = 0;
                                setCandidate(""); setBadge("✋", "Noma’lum ishora. Istasangiz AI tugmasini bosing.");
                            } else {
                                setBadge("✋", "Erkin qo‘l ishorasi — AI o‘qiydi, qo‘lni ushlab turing...");
                            }
                        }
                        return;
                    }
                    freeSince = 0; freeBlocked = false;

                    const st = getStickerForWord(detected);
                    const now = performance.now();
                    if (detected !== stableWord) { setCandidate("");
                        stableWord = detected;
                        stableSince = now;
                        wordAlreadyAdded = false;
                    }
                    const pct = Math.min(100, Math.round((now - stableSince) / holdMsFor(detected) * 100));
                    if (wordAlreadyAdded) {
                        setBadge(st, `Taxmin: ${detected} — tasdiqlang yoki keyingi ishorani ko‘rsating`);
                    } else {
                        setBadge(st, `Sinov taxmini: ${detected} — barqarorlik ${pct}%`);
                        if (now - stableSince >= holdMsFor(detected)) {
                            wordAlreadyAdded = true;
                            if(autoStatic){autoStaticLatched=true;writeAutomaticSign(detected);}else setCandidate(detected);
                        }
                    }
                } else {
                    if(!window.SadoUzSLR?.active())window.sadoLiveStatus?.("Kamera tayyor. UzSLR ulanishi uchun rozilik bering.");
                    if(!autoNeutralSince)autoNeutralSince=performance.now();
                    if(performance.now()-autoNeutralSince>=420)autoStaticLatched=false;
                    setCandidate(""); setBadge("📷", "Kameraga qo‘l ishorangizni ko‘rsating");
                    freeSince = 0; freeBlocked = false;
                    motionHistory = [];
                    gestureHistory = [];
                    stableSince = 0; stableWord = ""; wordAlreadyAdded = false;
                }
            });
        } catch (error) {
            if(generation!==visionEpoch)return;
            visionLoading=false;visionFailure=true;
            updateVisionStatus("Model yuklanmadi",true);
            byId("cameraFallback").hidden=false;
            setBadge("⚠️","Kuzatuv modeli yuklanmadi. Qayta urinib ko‘ring yoki matn orqali davom eting.");
        }
    }

    function expireTracking(){
        const wasReady=handsReady;identityTracker?.reset();handsReady=false;latestHands=[];latestFace=[];latestPose=[];lastVisionFrame=0;overlayDirty=true;faceSmoother?.reset();poseSmoother?.reset();clearVisionCandidate();autoStaticLatched=true;autoNeutralSince=0;
        if(wasReady){window.SadoSequenceStudio?.interrupt?.();window.SadoUzSLR?.stop("Kadr eskirdi. Kuzatuv tiklanishini kuting.");updateVisionStatus("Kadr eskirdi",true);}
    }
    function startVideoLoop(){
        if(videoRaf)return;
        function render(){
            videoRaf=0;
            if(!currentStream)return;
            if(videoElement.readyState>=2){
                const vw=videoElement.videoWidth||640,vh=videoElement.videoHeight||480,scale=Math.min(1,640/Math.max(vw,vh));
                const cw=Math.round(vw*scale),ch=Math.round(vh*scale);
                if(canvasElement.width!==cw||canvasElement.height!==ch){canvasElement.width=cw;canvasElement.height=ch;overlayDirty=true;}
                if(lastVisionFrame&&performance.now()-lastVisionFrame>1500)expireTracking();
                if(overlayDirty){
                    overlayDirty=false;canvasCtx.clearRect(0,0,cw,ch);
                    window.SadoVision?.draw(canvasCtx,latestFace,latestPose,cw,ch,latestHands);
                }
            }
            videoRaf=requestAnimationFrame(render);
        }
        videoRaf=requestAnimationFrame(render);
    }

    let aiLoopInterval = null;
    function startAILoop() {
        aiLoopInterval?.stop();
        aiLoopInterval=window.SadoVision.createFrameScheduler(videoElement,async()=>{
            if(!currentStream||streamMuted||visionLoading||visionFailure||!handsModel||isVisionBusy||document.hidden)return;
            if(isSendingFrame){
                if(Date.now()-sendStartedAt>28000)recoverVision("Kuzatuv javob bermadi");
                return;
            }
            if(!videoElement.srcObject||videoElement.readyState<2||performance.now()<nextFrameAt||videoElement.currentTime===lastVideoTime)return;
            const model=handsModel,generation=visionEpoch,seq=++frameSequence;
            lastVideoTime=videoElement.currentTime;
            isSendingFrame=true;sendStartedAt=Date.now();const started=performance.now();
            try{
                await model.send({image:videoElement,maxEdge:inferenceEdge});
                if(generation!==visionEpoch||seq!==frameSequence)return;
                const elapsed=performance.now()-started;
                visionLatency=visionLatency?visionLatency*.8+elapsed*.2:elapsed;if(handsReady){visionMetrics?.push(elapsed);frameStats?.complete(elapsed);}
                if(elapsed>250)slowAccepted++;else slowAccepted=Math.max(0,slowAccepted-1);
                const summary=visionMetrics?.summary();const neutral=!latestHands.length&&!window.SadoSequenceStudio?.active()&&!guided;
                if(neutral&&summary?.count>=12){
                    if(profileTrial){const baseline=profileTrial;profileTrial=null;profiled=true;if(summary.p95>baseline.p95*1.10){preferredDelegate=baseline.delegate;preferParallel=baseline.parallel;void resetHands();return;}}
                    else if(!profiled&&model.delegate==="GPU"&&slowAccepted>=10&&(navigator.hardwareConcurrency||0)>=8){profileTrial={p95:summary.p95,delegate:"GPU",parallel:false};preferredDelegate="CPU";preferParallel=true;void resetHands();return;}
                    else if(model.parallel&&slowAccepted>=10&&!profiled){profiled=true;preferParallel=false;preferredDelegate="CPU";void resetHands();return;}
                }
                frameDelay=Math.max(33,Math.min(450,frameDelay*.65+elapsed*1.10*.35));
                inferenceEdge=qualityController?.push(elapsed)||480;
                nextFrameAt=performance.now()+Math.max(0,frameDelay-elapsed);
            }catch(error){
                if(generation!==visionEpoch)return;
                frameStats?.fail();visionErrors++;
                if(/timed out|closed|unavailable|worker error/i.test(String(error?.message||error)))visionErrors=3;
                if(visionErrors>=3){
                    recoverVision("Kuzatuv xatosi");
                }
            }finally{if(generation===visionEpoch&&seq===frameSequence)isSendingFrame=false;}
        },now=>!!currentStream&&!streamMuted&&!document.hidden&&!visionLoading&&!visionFailure&&!isVisionBusy&&now>=nextFrameAt,error=>{console.warn("Vision scheduler",error);recoverVision("Kadr boshqaruvi xatosi");}, {present(meta){frameStats?.present(meta)},skip(){frameStats?.skip()}});
        aiLoopInterval.start();
    }

    function recoverVision(reason){
        if(!currentStream||document.hidden)return;
        if(visionRecoveryCount<1){preferredDelegate=handsModel?.delegate==="GPU"?"CPU":"GPU";if(handsModel?.parallel)preferParallel=false;visionRecoveryCount++;setBadge("📷","Kuzatuv qayta ishga tushirilmoqda…");void resetHands();return;}
        clearVision();visionFailure=true;updateVisionStatus(reason,true);byId("cameraFallback").hidden=false;
        setBadge("⚠️","Kuzatuv to‘xtadi. Kamerani qayta yoqing yoki yengil rejimni tanlang.");
    }

    async function initCamera() {
        const request = ++cameraRequest;
        cameraOpening=true;cameraCloudAbort?.abort();cameraOpenController?.abort();const openController=new AbortController();cameraOpenController=openController;
        visionRecoveryCount=0;preferredDelegate="GPU";preferParallel=true;profileTrial=null;profiled=false;streamMuted=false;
        clearVision();
        const stage=document.querySelector(".studio-camera");
        stage.dataset.cameraState="opening";
        byId("studioCameraState").textContent="Kamera ochilmoqda";
        byId("studioCameraHint").textContent="Kameraga ruxsat bering";
        byId("cameraFallback").hidden = true;
        if (currentStream) {
            currentStream.getTracks().forEach(t => t.stop());
            currentStream = null;
        }
        videoElement.srcObject=null;
        let stream=null,cameraError=null;
        try{stream=await window.SadoCameraRuntime.acquire({devices:navigator.mediaDevices,facing:preferredFacing,signal:openController.signal,timeout:20000});}
        catch(error){cameraError=error;}
        if(request!==cameraRequest||openController.signal.aborted){window.SadoCameraRuntime.stopStream(stream);return;}
        cameraOpening=false;
        if (!stream) {
            byId("cameraFallback").hidden = false;
            stage.dataset.cameraState="blocked";
            byId("studioCameraState").textContent="Kamera ochilmadi";
            const hint=({NotAllowedError:"Brauzerda kamera ruxsatini yoqing",NotFoundError:"Kamera topilmadi",NotReadableError:"Kamera boshqa dasturda band bo‘lishi mumkin",SecurityError:"Kamera uchun xavfsiz HTTPS sahifa kerak",TimeoutError:"Kamera ruxsati berilmadi yoki javob kechikdi"})[cameraError?.name]||"Kamera sozlamalarini tekshiring yoki matn orqali davom eting";
            byId("studioCameraHint").textContent=hint;
            setBadge("⚠️",hint);
            return;
        }
        currentStream = stream;
        videoElement.srcObject = stream;
        const facing=stream.getVideoTracks()[0]?.getSettings?.().facingMode||preferredFacing;
        stage.dataset.mirror=facing==="environment"?"false":"true";
        for(const track of stream.getVideoTracks()){
          const current=()=>request===cameraRequest&&currentStream===stream;
          track.addEventListener("ended",()=>{if(!current())return;pauseCamera();byId("studioCameraState").textContent="Kamera uzildi";byId("studioCameraHint").textContent="Kamerani qayta yoqing";},{once:true});
          track.addEventListener("mute",()=>{if(!current())return;streamMuted=true;expireTracking();byId("studioCameraState").textContent="Kamera signali uzildi";});
          track.addEventListener("unmute",()=>{if(!current())return;streamMuted=false;byId("studioCameraState").textContent="Kamera faol";void resetHands();});
        }
        try { await window.SadoCameraRuntime.play(videoElement,openController.signal); } catch (_) {if(request===cameraRequest){pauseCamera();byId("studioCameraHint").textContent="Video ijrosini boshlash uchun kamerani qayta yoqing";}return;}
        if (request !== cameraRequest) return;
        stage.dataset.cameraState="active";
        byId("studioCameraState").textContent="Kamera faol";
        byId("cameraFallback").hidden=true;
        void resetHands();
        startVideoLoop();
        startAILoop();
    }

    async function switchCamera() {
        preferredFacing = preferredFacing === "user" ? "environment" : "user";
        await initCamera();
    }

    // ====== Gemini: erkin qo‘l ishorasini rasmdan topish va gap tuzish ======
    // Model nomlari kalitning o‘zidan so‘rab olinadi (ListModels); bo‘lmasa quyidagi ro‘yxat ishlatiladi.
    const GEMINI_MODELS = ["gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash", "gemini-2.5-flash"];
    const GEMINI_BASE = "/api/cloud/gemini";
    let geminiModelList = null;
    let geminiChecked = false;
    let geminiWorkingModel = null;
    try { const m = localStorage.getItem("sado_gem_model"); if (m && /^gemini-/.test(m)) geminiWorkingModel = m; } catch (_) {}

    function gError(code, status, detail) {
        const e = new Error(code);
        e.status = status || 0;
        e.detail = detail || "";
        return e;
    }

    function geminiErrorText(e) {
        const m = String((e && e.message) || e);
        const tail = e && e.detail ? ` (${e.detail})` : "";
        if (m === "NO_KEY") return "Bulut AI sozlanmagan.";
        if (m === "G_AUTH") return "Gemini kaliti qabul qilinmadi. Google AI Studio’da kalitni to‘liq nusxalang yoki yangi kalit yarating" + tail;
        if (m === "G_PERM") return "Gemini ruxsat bermadi: kalit Gemini API uchun yoqilmagan yoki cheklangan" + tail;
        if (m === "G_QUOTA") return "Gemini so‘rov limiti tugadi. Biroz kutib qayta urinib ko‘ring" + tail;
        if (m === "G_REGION") return "Gemini bu hududda ishlamayapti (VPN kerak bo‘lishi mumkin)" + tail;
        if (m === "G_MODEL") return "Gemini modellari kalitingiz uchun topilmadi" + tail;
        if (m === "NETWORK") return "Gemini serveriga ulanib bo‘lmadi" + (tail || " (internet, VPN yoki brauzer cheklovi)");
        if (m === "G_EMPTY") return "Gemini javob qaytarmadi. Qayta urinib ko‘ring" + tail;
        if (m === "G_PARSE") return "Gemini javobini tushunib bo‘lmadi. Qayta urinib ko‘ring.";
        return "Gemini xatosi: " + m + tail;
    }

    // Xatoni doimiy ko‘rinadigan qatorda ko‘rsatadi (bartaraf bo‘lgach yo‘qoladi)
    function setGeminiNote(text) {
        const el = document.getElementById("geminiNote");
        if (!el) return;
        el.textContent = "";
        if (!text) { el.hidden = true; return; }
        el.hidden = false;
        const span = document.createElement("span");
        span.textContent = text;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "gem-retry";
        btn.textContent = "Qayta tekshirish";
        btn.addEventListener("click", () => checkGemini(true));
        el.append(span, btn);
    }

    function describeGeminiError(status, body) {
        const err = body && body.error ? body.error : {};
        const reason = (err.details || []).map(d => d && d.reason).find(Boolean) || "";
        return [status, err.status, reason, String(err.message || "").slice(0, 110)].filter(Boolean).join(" ");
    }

    // Avval sarlavha bilan, ulanish xatosi bo‘lsa ?key= usuli bilan yuboradi
    async function gFetch(url, key, init) { if (!byId("cloudConsent").checked) throw new Error("CLOUD_DISABLED"); return fetch(url, init); }

    function pickGeminiModels(names) {
        const verOf = (s) => s.split(".").map(Number);
        const cmp = (a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++) { const d = (b[i] || 0) - (a[i] || 0); if (d) return d; } return 0; };
        const parsed = [];
        for (const n of names) {
            const m = n.match(/^gemini-(\d+(?:\.\d+)?)-(flash-lite|flash)(-preview)?(?:-\d[\w-]*)?$/);
            if (m) parsed.push({ n, ver: verOf(m[1]), tier: m[2] === "flash" ? 2 : 1, stable: m[3] ? 0 : 1 });
        }
        parsed.sort((a, b) => b.tier - a.tier || b.stable - a.stable || cmp(a.ver, b.ver));   // barqaror model preview’dan oldin
        return [...new Set(parsed.map(p => p.n))].slice(0, 4);
    }

    // Kalit va modellarni tekshiradi (token sarflamaydi)
    async function checkGemini(force = false) {
        const key = (document.getElementById("apiKey")?.value || "").trim();
        if (!key || navigator.onLine === false) return;
        if (geminiChecked && !force) return;
        geminiChecked = true;
        try {
            let resp;
            try { resp = await gFetch(`${GEMINI_BASE}/models?pageSize=200`, key, {}); }
            catch (_) { throw gError("NETWORK", 0, "brauzer so‘rovni yubora olmadi"); }
            if (!resp.ok) {
                let body = {};
                try { body = await resp.json(); } catch (_) {}
                throw classifyGeminiHttp(resp.status, body);
            }
            const data = await resp.json();
            const names = (data.models || [])
                .filter(m => (m.supportedGenerationMethods || []).includes("generateContent"))
                .map(m => String(m.name || "").replace(/^models\//, ""));
            const picked = pickGeminiModels(names);
            if (picked.length) geminiModelList = picked;
            setSvc("gem", "ok");
            setGeminiNote("");
        } catch (e) {
            console.warn("Gemini tekshiruvi:", e);
            setSvc("gem", "fail");
            setGeminiNote(geminiErrorText(e));
        }
    }

    function classifyGeminiHttp(status, body) {
        const msg = String((body && body.error && body.error.message) || "");
        const detail = describeGeminiError(status, body);
        if (/location|region|not supported in your/i.test(msg)) return gError("G_REGION", status, detail);
        if (status === 429) return gError("G_QUOTA", status, detail);
        if (status === 401 || (status === 400 && /api key/i.test(msg))) return gError("G_AUTH", status, detail);
        if (status === 403) return gError(/model/i.test(msg) ? "G_MODEL" : "G_PERM", status, detail);
        if (status === 404) return gError("G_MODEL", status, detail);
        return gError("HTTP " + status, status, detail);
    }

    async function geminiGenerate(parts, opts) {
        try {
            const text = await geminiGenerateCore(parts, opts);
            setSvc("gem", "ok");
            setGeminiNote("");
            return text;
        } catch (e) {
            if (e && e.message !== "NO_KEY" && e.message !== "G_PARSE") { setSvc("gem", "fail"); setGeminiNote(geminiErrorText(e)); }
            throw e;
        }
    }

    async function geminiGenerateCore(parts, { json = true, timeoutMs = 30000, signal } = {}) {
        if (navigator.onLine === false) throw gError("NETWORK", 0, "internet yo‘q");
        const key = (document.getElementById("apiKey")?.value || "").trim();
        if (!key) throw new Error("NO_KEY");
        const base = geminiModelList || GEMINI_MODELS;
        const models = geminiWorkingModel ? [geminiWorkingModel, ...base.filter(m => m !== geminiWorkingModel)] : base;
        let lastErr = gError("G_MODEL", 0, "");

        modelLoop:
        for (const model of models) {
            let withThinking = true;
            for (let attempt = 0; attempt < 2; attempt++) {
                // tezlik uchun "o‘ylash" darajasi minimal: gap tuzishga chuqur mulohaza kerak emas
                const gc = { temperature: 0.25, maxOutputTokens: 800 };
                if (json) gc.responseMimeType = "application/json";
                if (withThinking && /^gemini-3/.test(model)) gc.thinkingConfig = { thinkingLevel: "low" };
                else if (withThinking && /^gemini-2\.5/.test(model)) gc.thinkingConfig = { thinkingBudget: 0 };

                const ctrl = new AbortController();
                if(signal?.aborted)throw new Error("Cancelled");
                const abort=()=>ctrl.abort();signal?.addEventListener("abort",abort,{once:true});
                const timer = setTimeout(() => ctrl.abort(), timeoutMs);
                let resp;
                try {
                    resp = await gFetch(`${GEMINI_BASE}/models/${model}:generateContent`, key, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ contents: [{ parts }], generationConfig: gc }),
                        signal: ctrl.signal
                    });
                } catch (e) {
                    throw gError("NETWORK", 0, ctrl.signal.aborted ? "javob vaqti tugadi" : "brauzer so‘rovni yubora olmadi");
                } finally {
                    clearTimeout(timer);signal?.removeEventListener("abort",abort);
                }
                if(signal?.aborted)throw new Error("Cancelled");
                if (resp.ok) {
                    const data = await resp.json();
                    const text = (data.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || "").join("").trim();
                    if (!text) { lastErr = gError("G_EMPTY", 200, data.promptFeedback?.blockReason || data.candidates?.[0]?.finishReason || ""); continue modelLoop; }
                    geminiWorkingModel = model;
                    try { localStorage.setItem("sado_gem_model", model); } catch (_) {}
                    return text;
                }

                let body = {};
                try { body = await resp.json(); } catch (_) {}
                const msg = String(body?.error?.message || "");
                if (resp.status === 400 && withThinking && /thinking/i.test(msg)) { withThinking = false; continue; }   // model bu sozlamani qabul qilmadi
                const err = classifyGeminiHttp(resp.status, body);
                if (err.message === "G_MODEL" || resp.status >= 500) { lastErr = err; continue modelLoop; }   // keyingi modelni sinaymiz
                throw err;
            }
        }
        throw lastErr;
    }

    async function geminiJSON(parts,signal) {
        const text = await geminiGenerate(parts, { json: true, signal });
        const cleaned = text.replace(/^```(?:json)?\s*|\s*```$/g, "").trim();
        try {
            return JSON.parse(cleaned);
        } catch (_) {
            const m = cleaned.match(/\{[\s\S]*\}/);
            if (m) { try { return JSON.parse(m[0]); } catch (_) {} }
            throw new Error("G_PARSE");
        }
    }

    async function detectFreeSignWithAI() {
        if (isVisionBusy) return;
        const apiKey = document.getElementById('apiKey').value.trim();
        if (!apiKey) {
            setBadge("🔑", "Bulut AI sozlanmagan");
            return;
        }
        if (!currentStream) await initCamera();
        if (!currentStream||document.hidden||!byId("cloudConsent")?.checked||!videoElement.videoWidth) {
            setBadge("⚠️", "Kamera hali tayyor emas. Bir soniyadan keyin qayta urinib ko‘ring");
            return;
        }

        isVisionBusy = true;
        cameraCloudAbort?.abort();const cloudController=new AbortController();cameraCloudAbort=cloudController;
        window.SadoUzSLR?.stop("Bulut tahlili boshlandi.");window.SadoSequenceStudio?.interrupt?.();
        setBadge("🤖", "AI qo‘l ishorasini o‘qimoqda...");
        const prof = AUDIENCE_PROFILES[currentAudienceKey];
        const cameraAtCapture = cameraRequest;

        try {
            // kadr kichraytiriladi: tezroq yuboriladi va aniqlikka ta'sir qilmaydi
            const scale = Math.min(1, 768 / videoElement.videoWidth);
            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = Math.round(videoElement.videoWidth * scale);
            tempCanvas.height = Math.round(videoElement.videoHeight * scale);
            tempCanvas.getContext('2d').drawImage(videoElement, 0, 0, tempCanvas.width, tempCanvas.height);
            const base64Image = tempCanvas.toDataURL('image/jpeg', 0.85).split(',')[1];

            const prompt = `Rasmda odam qo'l ishorasi (imo-ishora) ko'rsatmoqda. Foydalanuvchi "${prof.name}" muhitida (${prof.phrase}).
Avval qo'l va barmoqlarning shakli hamda holatini ko'r, keyin shu muhitda bu ishora nimani anglatishini aniqla.
Agar rasmda qo'l aniq ko'rinmasa, "soz" maydonini bo'sh qoldir.
Javobni FAQAT JSON formatida qaytar:
{"soz": "1-4 so'zli o'zbekcha ma'no", "izoh": "qo'l ishorasi shakli va ma'nosi, o'zbekcha 1-2 gap"}`;

            const parsed = await geminiJSON([
                { text: prompt },
                { inline_data: { mime_type: "image/jpeg", data: base64Image } }
            ],cloudController.signal);

            if (cloudController.signal.aborted || cameraAtCapture !== cameraRequest || prof !== AUDIENCE_PROFILES[currentAudienceKey] || !byId("cloudConsent").checked) return;
            const soz = stripEmoji(String(parsed.soz || "")).trim();
            if (!soz) {
                setBadge("🖐️", "Qo‘l ishorasi aniq ko‘rinmadi. Qo‘lni kameraga yaqinroq va yorug‘roq joyda tuting");
                return;
            }

            setCandidate(soz); setBadge("", `AI taxmini: ${soz} — tekshiring va tasdiqlang`);
        } catch (err) {
            if(cloudController.signal.aborted||cameraAtCapture!==cameraRequest)return;
            console.error("Erkin ishora xatosi:", err);
            setBadge("⚠️", geminiErrorText(err));
        } finally {
            if(cameraCloudAbort===cloudController){cameraCloudAbort=null;isVisionBusy=false;}
        }
    }

    // ====== Chiroyli ovoz tizimi ======
    const NOVELTY_VOICES = ["albert","bad news","bahh","bells","boing","bubbles","cellos","deranged","good news","hysterical","junior","kathy","organ","princess","ralph","trinoids","whisper","zarvox","fred","superstar","jester"];
    let speakToken = 0;
    let audioCtx = null;
    let currentSource = null;
    const geminiAudioCache = new Map();

    function scoreVoice(v) {
        const lang = (v.lang || "").toLowerCase();
        const name = (v.name || "").toLowerCase();
        let score = 0;

        if (lang.startsWith("uz")) score += 200;           // o‘zbek ovozi (masalan, Microsoft Madina / Sardor)
        else if (lang.startsWith("tr")) score += 90;       // lotin harfidagi o‘zbekchaga eng yaqin
        else if (lang.startsWith("az")) score += 80;
        else if (lang.startsWith("kk") || lang.startsWith("tk") || lang.startsWith("ky")) score += 60;
        else if (lang.startsWith("en")) score += 10;
        else score -= 30;

        if (/natural|neural|online|premium|enhanced|studio|wavenet/.test(name)) score += 60;
        if (name.includes("google")) score += 25;
        if (name.includes("microsoft")) score += 15;
        if (/madina|sardor|emel|ahmet|aylin|nigar|babek/.test(name)) score += 12;
        if (/espeak|compact|robot|festival/.test(name)) score -= 80;
        if (NOVELTY_VOICES.some(n => name === n || name.startsWith(n + " "))) score -= 200;
        return score;
    }

    function pickPleasantVoice() {
        if (!('speechSynthesis' in window)) return null;
        const voices = window.speechSynthesis.getVoices() || [];
        if (voices.length === 0) return null;

        const choice = document.getElementById('voiceChoice')?.value || 'auto';
        if (choice.startsWith('v:')) {
            const uri = choice.slice(2);
            const found = voices.find(v => v.voiceURI === uri);
            if (found) return found;
        }
        return [...voices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0] || null;
    }

    // ====== Muxlisa AI: o‘zbekcha nutq sintezi (TTS) va nutqni tanish (STT) ======
    const MUX_DEFAULT_BASE = "/api/cloud/mux";
    const MUX_VOICES = {
        maftuna:   { id: 0, label: "Maftuna" },
        asomiddin: { id: 1, label: "Asomiddin" }
    };
    const STORE = {
        mux: "sado_mux_key", gem: "sado_gem_key", base: "sado_mux_base", remember: "sado_remember",
        engine: "sado_engine", voice: "sado_mux_voice", tone: "sado_tone", speaker: "sado_mux_speaker", model: "sado_gem_model"
    };
    const DEFAULT_MUX_KEY = "";   // Muxlisa kaliti (ovoz va nutqni tanish uchun)
    const DEFAULT_GEM_KEY = "";   // Gemini kaliti (erkin qo‘l ishorasi va gap tuzish uchun)
    const muxAudioCache = new Map();
    let muxSpeakerMode = null;      // "name" | "id" | "none": server qabul qilgan ovoz ko‘rsatish shakli
    let desiredEngine = "auto";

    const byId = (id) => document.getElementById(id);
    byId("signGuideList").addEventListener("click",e=>{
        const b=e.target.closest(".atlas-open");if(!b)return;
        const card=b.closest(".ref-card");
        byId("signGuideList").querySelectorAll(".atlas-open").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
        byId("atlasReaderTitle").textContent=b.querySelector("strong").textContent;
        const desc=card.querySelector(".ref-text > span");
        byId("atlasReaderDesc").textContent=desc?.textContent||"Qo‘shimcha tavsif mavjud emas.";
        byId("atlasReader").classList.add("has-selection");
        if(innerWidth<=950)byId("atlasReader").scrollIntoView({block:"nearest",behavior:"instant"});
    });

    // Context motion is decorative, never a microphone/camera status indicator.
    const contextModal=byId("audienceModal");
    const contextMotionButton=contextModal.querySelector(".context-motion-toggle");
    const contextMotionMedia=window.matchMedia("(prefers-reduced-motion: reduce)");
    let contextMotionChoice=null,contextMotionFrame=0,contextMotionCard=null;
    try{contextMotionChoice=localStorage.getItem("sado.context.motion");}catch(_){}
    function syncContextMotion(){
        const paused=contextMotionMedia.matches || (contextMotionChoice===null?byId("intro").dataset.motion==="paused":contextMotionChoice==="paused");
        contextModal.dataset.contextMotion=paused?"paused":"playing";
        if(contextModal.classList.contains("hidden")||contextModal.inert||paused)delete contextModal.dataset.hoverReady;
        contextMotionButton.disabled=contextMotionMedia.matches;
        contextMotionButton.setAttribute("aria-pressed",String(paused));
        const label=contextMotionMedia.matches?"Fon animatsiyasi o‘chiq":paused?"Fon animatsiyasini yoqish":"Fon animatsiyasini to‘xtatish";
        contextMotionButton.setAttribute("aria-label",label);contextMotionButton.title=label;
        if(paused){contextModal.style.removeProperty("--context-x");contextModal.style.removeProperty("--context-y");}
    }
    contextMotionButton.addEventListener("click",()=>{
        contextMotionChoice=contextModal.dataset.contextMotion==="paused"?"playing":"paused";
        try{localStorage.setItem("sado.context.motion",contextMotionChoice);}catch(_){}
        syncContextMotion();
    });
    contextMotionMedia.addEventListener("change",syncContextMotion);
    const contextVisibility=new MutationObserver(syncContextMotion);
    contextVisibility.observe(contextModal,{attributes:true,attributeFilter:["class"]});
    contextModal.addEventListener("pointermove",e=>{
        if(e.pointerType!=="mouse" || contextModal.inert || contextModal.dataset.contextMotion==="paused")return;
        const card=e.target.closest(".audience-option");
        const x=e.clientX,y=e.clientY;
        cancelAnimationFrame(contextMotionFrame);
        contextMotionFrame=requestAnimationFrame(()=>{
            if(contextModal.classList.contains("hidden")||contextModal.inert||contextModal.dataset.contextMotion==="paused")return;
            contextModal.dataset.hoverReady="true";
            contextModal.style.setProperty("--context-x",(x/innerWidth*2-1).toFixed(3));
            contextModal.style.setProperty("--context-y",(y/innerHeight*2-1).toFixed(3));
            if(contextMotionCard&&contextMotionCard!==card){contextMotionCard.style.removeProperty("--mx");contextMotionCard.style.removeProperty("--my");}
            contextMotionCard=card;
            if(card){const r=card.getBoundingClientRect();card.style.setProperty("--mx",Math.max(0,Math.min(100,(x-r.left)/r.width*100))+"%");card.style.setProperty("--my",Math.max(0,Math.min(100,(y-r.top)/r.height*100))+"%");}
        });
    },{passive:true});
    contextModal.addEventListener("pointerleave",()=>{
        cancelAnimationFrame(contextMotionFrame);
        contextModal.style.removeProperty("--context-x");contextModal.style.removeProperty("--context-y");
        if(contextMotionCard){contextMotionCard.style.removeProperty("--mx");contextMotionCard.style.removeProperty("--my");contextMotionCard=null;}
    });
    syncContextMotion();

    const muxKey = () => (byId("muxKey")?.value || "").trim();
    const muxBase = () => MUX_DEFAULT_BASE;
    // TTS consent is independent of permission to upload camera or microphone data.
    let ttsConsent = false, muxAvailability = null, muxStatusRequest = null;
    const ttsCanUseMux = () => !!muxKey() || (ttsConsent && muxAvailability === true);
    async function checkMuxAvailability() {
        if (muxStatusRequest) return muxStatusRequest;
        muxStatusRequest = (async () => {
            try {
                const r = await fetch("/api/cloud/status", {cache:"no-store"});
                if (!r.ok) throw Error("STATUS");
                muxAvailability = (await r.json()).mux === true;
                return muxAvailability;
            } catch (_) { muxAvailability = null; return false; }
            finally { muxStatusRequest = null; }
        })();
        return muxStatusRequest;
    }

    function setVoiceStatus(text, kind = "") {
        document.querySelectorAll(".voice-status").forEach((el) => {
            el.className = "voice-status" + (kind ? " " + kind : "");
            const t = el.querySelector(".vs-text");
            if (t) t.textContent = text;
        });
    }

    function muxErrorText(e) {
        const m = String((e && e.message) || e);
        if (m === "NO_KEY") return "Muxlisa API kaliti kiritilmagan.";
        if (m === "AUTH") return "Muxlisa API kaliti qabul qilinmadi. Kalitni tekshiring.";
        if (m === "BALANCE") return "Muxlisa hisobida mablag‘ yetarli emas bo‘lishi mumkin.";
        if (m === "RATE") return "Muxlisa'ga so‘rovlar juda ko‘p. Biroz kutib qayta urinib ko‘ring.";
        if (m === "NETWORK") return "Brauzer Muxlisa serveriga ulana olmadi (internet yoki CORS cheklovi).";
        if (m === "EMPTY") return "Muxlisa javobida ovoz topilmadi.";
        return "Muxlisa xatosi: " + m;
    }

    // JSON ichidan (ichma-ich bo‘lsa ham) kerakli matn maydonini topadi
    function deepFindString(data, keys) {
        if (data && typeof data === "object" && !Array.isArray(data)) {
            for (const k of keys) {
                if (typeof data[k] === "string" && data[k].trim()) return data[k];
            }
            for (const v of Object.values(data)) {
                const found = deepFindString(v, keys);
                if (found) return found;
            }
        } else if (Array.isArray(data)) {
            for (const v of data) {
                const found = deepFindString(v, keys);
                if (found) return found;
            }
        }
        return null;
    }

    // Emoji, piktogramma va ularni bog‘lovchi belgilarni olib tashlaydi
    function stripEmoji(text) {
        return String(text == null ? "" : text)
            .replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\u{FE0F}\u{200D}\u{20E3}]/gu, "")
            .replace(/[ \t]{2,}/g, " ")
            .replace(/\s+([,.!?;:])/g, "$1")
            .trim();
    }

    // Raqamni o‘zbekcha so‘zlarga aylantiradi (0 dan 999 999 999 gacha)
    function uzNumberWords(n) {
        const ones = ["nol", "bir", "ikki", "uch", "to‘rt", "besh", "olti", "yetti", "sakkiz", "to‘qqiz"];
        const tens = ["", "o‘n", "yigirma", "o‘ttiz", "qirq", "ellik", "oltmish", "yetmish", "sakson", "to‘qson"];
        if (n === 0) return ones[0];
        const below1000 = (x) => {
            const parts = [];
            const h = Math.floor(x / 100), t = Math.floor((x % 100) / 10), o = x % 10;
            if (h) parts.push(h === 1 ? "yuz" : ones[h] + " yuz");
            if (t) parts.push(tens[t]);
            if (o) parts.push(ones[o]);
            return parts.join(" ");
        };
        const out = [];
        const mil = Math.floor(n / 1000000), th = Math.floor((n % 1000000) / 1000), rest = n % 1000;
        if (mil) out.push(below1000(mil) + " million");
        if (th) out.push((th === 1 ? "bir" : below1000(th)) + " ming");
        if (rest) out.push(below1000(rest));
        return out.join(" ");
    }

    // Muxlisa noto‘g‘ri o‘qishi mumkin bo‘lgan so‘zlar uchun talaffuz lug‘ati
    const PRONUNCIATION = [
        [/\bSadoAI\b/gi, "Sado ey ay"],
        [/\bAI\b/g, "ey ay"],
        [/\bASL\b/g, ""],
        [/\bSOS\b/g, "es o es"]
    ];

    function prepareMuxText(text) {
        let t = stripEmoji(text)
            .replace(/\([^)]*\)/g, " ")                    // qavs ichidagi izohlar o‘qilmaydi
            .replace(/(\d+)\s*%/g, "$1 foiz")
            .replace(/\d{1,9}/g, (m) => uzNumberWords(parseInt(m, 10)))
            .replace(/\s*[\/\\|]\s*/g, ", ")
            .replace(/\s*[–—]\s*/g, ", ")
            .replace(/[“”«»"„]/g, "")
            .replace(/[‘’ʻʼ`´]/g, "'")                    // o', g', tutuq belgisi yagona apostrof bo‘ladi
            .replace(/[*_#~^<>{}\[\]=+]/g, " ");
        for (const [re, to] of PRONUNCIATION) t = t.replace(re, to);
        t = t.replace(/\s+/g, " ").replace(/\s+([,.!?;:])/g, "$1").replace(/,\s*,/g, ",").trim();
        // ohang uchun: gap oxirida tinish belgisi bo‘lsin
        if (t && !/[.!?…]$/.test(t)) t += ".";
        return t;
    }

    // Matnni bo‘laklarga ajratadi: birinchi bo‘lak qisqa (ovoz tezroq boshlansin), qolganlari kattaroq
    function muxSplit(text, firstMax = 70, max = 160) {
        const atoms = [];
        const addClauses = (s) => {
            for (const c of s.split(/(?<=[,;:])\s+/)) {
                if (c.length <= max) { atoms.push(c); continue; }
                let line = "";
                for (const w of c.split(/\s+/)) {
                    if ((line + " " + w).trim().length > max && line) { atoms.push(line); line = w; }
                    else line = (line + " " + w).trim();
                }
                if (line) atoms.push(line);
            }
        };
        for (const s of text.split(/(?<=[.!?…])\s+/).map(x => x.trim()).filter(Boolean)) {
            if (s.length <= firstMax) atoms.push(s); else addClauses(s);
        }
        // vergulsiz uzun birinchi bo‘lak: so‘zlar bo‘yicha qisqartiriladi
        if (atoms[0] && atoms[0].length > firstMax * 1.4) {
            const w = atoms[0].split(/\s+/);
            let head = "", k = 0;
            while (k < w.length && (head + " " + w[k]).trim().length <= firstMax) head = (head + " " + w[k++]).trim();
            if (head && k < w.length) atoms.splice(0, 1, head, w.slice(k).join(" "));
        }
        const out = [];
        let buf = "";
        for (const a of atoms) {
            const limit = out.length === 0 ? firstMax : max;
            if (buf && (buf + " " + a).length > limit) { out.push(buf); buf = a; }
            else buf = (buf + " " + a).trim();
        }
        if (buf) out.push(buf);
        return out.length ? out : [text];
    }

    function getAudioCtx() {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        return audioCtx;
    }

    async function muxReadAudio(resp, key) {
        const ctype = (resp.headers.get("content-type") || "").toLowerCase();
        if (!ctype.includes("json")) {
            const buf = await resp.arrayBuffer();
            if (!buf.byteLength) throw new Error("EMPTY");
            return buf;
        }
        const data = await resp.json();
        const b64 = deepFindString(data, ["audio", "audio_base64", "content"]);
        if (b64 && !/^https?:/i.test(b64)) {
            const bin = atob(b64.replace(/^data:[^,]+,/, ""));
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            return bytes.buffer;
        }
        const rawUrl = deepFindString(data, ["url", "audio_url", "file", "link", "audio"]);
        if (!rawUrl) throw new Error("EMPTY");
        const base = new URL(muxBase() + "/", location.origin).href;
        const href = new URL(rawUrl, base).href;
        const headers = {};
        // kalit faqat Muxlisa'ning o‘z manziliga yuboriladi
        if (new URL(href).origin !== location.origin || !new URL(href).pathname.startsWith("/api/cloud/mux/")) throw new Error("UNSUPPORTED_AUDIO_URL");
        const r = await fetch(href, { headers });
        if (!r.ok) throw new Error("HTTP " + r.status);
        return await r.arrayBuffer();
    }

    // Matn -> audio (ArrayBuffer). Ovoz ko‘rsatish shakli serverga qarab o‘zi tanlanadi.
    async function muxTTSRequest(text, voiceKey) {
        if (!ttsCanUseMux()) throw new Error("NO_KEY");
        const key = "server";
        const cacheKey = voiceKey + "|" + text;
        if (muxAudioCache.has(cacheKey)) return muxAudioCache.get(cacheKey).slice(0);

        const voice = MUX_VOICES[voiceKey] || MUX_VOICES.asomiddin;
        const modes = muxSpeakerMode ? [muxSpeakerMode] : ["name", "id", "none"];
        let lastErr = new Error("TTS");
        for (const mode of modes) {
            const body = { text };
            if (mode === "name") body.speaker = voiceKey;
            else if (mode === "id") body.speaker = voice.id;

            let resp;
            try {
                resp = await fetch(muxBase() + "/tts", {
                    method: "POST",
                    headers: { "Content-Type": "application/json", "x-sado-consent": "1" },
                    body: JSON.stringify(body)
                });
            } catch (_) {
                throw new Error("NETWORK");
            }
            if (resp.status === 401 || resp.status === 403) throw new Error("AUTH");
            if (resp.status === 402) throw new Error("BALANCE");
            if (resp.status === 429) throw new Error("RATE");
            if (!resp.ok) {
                const t = await resp.text().catch(() => "");
                lastErr = new Error("HTTP " + resp.status + (t ? ": " + t.slice(0, 120) : ""));
                continue;
            }
            const buf = await muxReadAudio(resp, key);
            muxSpeakerMode = mode;
            try { localStorage.setItem(STORE.speaker, mode); } catch (_) {}
            if (muxAudioCache.size > 60) muxAudioCache.delete(muxAudioCache.keys().next().value);
            muxAudioCache.set(cacheKey, buf);
            return buf.slice(0);
        }
        throw lastErr;
    }

    // Bo‘lak boshi va oxiridagi ortiqcha jimlikni topadi (bo‘laklar orasida uzilish bo‘lmasligi uchun)
    function speechBounds(buf) {
        const full = { start: 0, dur: buf.duration, peak: 0 };
        try {
            const ch = buf.getChannelData(0), sr = buf.sampleRate;
            let peak = 0;
            for (let i = 0; i < ch.length; i += 4) { const a = Math.abs(ch[i]); if (a > peak) peak = a; }
            const th = Math.max(0.01, peak * 0.03);
            let s = 0, e = ch.length - 1;
            while (s < e && Math.abs(ch[s]) < th) s++;
            while (e > s && Math.abs(ch[e]) < th) e--;
            const start = Math.max(0, s / sr - 0.04);
            const end = Math.min(buf.duration, e / sr + 0.12);
            return { start, dur: Math.max(0.05, end - start), peak };
        } catch (_) {
            return full;
        }
    }

    async function playAudioBuffer(arrayBuffer, rate, token) {
        const ctx = getAudioCtx();
        if (ctx.state === "suspended") await ctx.resume();
        const decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));
        if (token !== speakToken) return;
        const b = speechBounds(decoded);
        const level = b.peak > 0.98 ? 0.9 : 1;     // kesilib (clipping) ketgan ovozni biroz pasaytiradi
        await new Promise((resolve) => {
            const src = ctx.createBufferSource();
            const gain = ctx.createGain();
            const t0 = ctx.currentTime;
            const dur = b.dur / rate;
            gain.gain.setValueAtTime(0, t0);
            gain.gain.linearRampToValueAtTime(level, t0 + 0.015);
            gain.gain.setValueAtTime(level, t0 + Math.max(0.02, dur - 0.03));
            gain.gain.linearRampToValueAtTime(0, t0 + dur);
            src.buffer = decoded;
            src.playbackRate.value = rate;
            src.connect(gain).connect(ctx.destination);
            src.onended = () => { if (currentSource === src) currentSource = null; resolve(); };
            currentSource = src;
            src.start(0, b.start, b.dur);
        });
    }

    async function speakWithMuxlisa(text, tone, token) {
        const voiceKey = byId("muxVoice")?.value || "asomiddin";
        const chunks = muxSplit(prepareMuxText(text));
        const rate = 1;   // tezlikni o‘zgartirmaymiz: playbackRate ovoz balandligini buzib, aksentni yomonlashtiradi
        const pending = new Map();
        const ensure = (i) => {
            if (i >= chunks.length) return null;
            if (!pending.has(i)) { const p = muxTTSRequest(chunks[i], voiceKey); p.catch(() => {}); pending.set(i, p); }
            return pending.get(i);
        };

        let played = false;
        try {
            const first = ensure(0);
            // ovoz ko‘rsatish shakli hali noma'lum bo‘lsa, avval birinchi so‘rov aniqlab oladi
            if (!muxSpeakerMode) await first.catch(() => {});
            ensure(1); ensure(2);                      // qolgan bo‘laklar parallel tayyorlanadi
            for (let i = 0; i < chunks.length; i++) {
                const buf = await ensure(i);
                if (token !== speakToken) return;
                ensure(i + 3);
                await playAudioBuffer(buf, rate, token);
                played = true;
                if (token !== speakToken) return;
            }
        } catch (e) {
            if (played) e.partial = true;
            throw e;
        }
    }

    // Matnni oldindan tayyorlab qo‘yadi (masalan, tugma ustiga kelganda): bosilganda ovoz darhol chiqadi
    function prefetchMuxSpeech(text) {
        // Never transmit a draft or incur TTS charges on hover/focus.
    }

    function populateVoiceSelect() {
        const sel = byId("voiceChoice");
        if (!sel) return;
        const keep = sel.value;
        const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
        const voices = ('speechSynthesis' in window)
            ? (window.speechSynthesis.getVoices() || [])
                .map(v => ({ v, s: scoreVoice(v) }))
                .filter(x => x.s > -50)
                .sort((a, b) => b.s - a.s)
                .slice(0, 30)
            : [];
        sel.innerHTML =
            `<option value="auto">🎯 Ovoz: Muxlisa AI (brauzer zaxirada)</option>` +
            `<option value="browser">🔈 Ovoz: brauzerning eng yaxshisi</option>` +
            voices.map(x => `<option value="v:${esc(x.v.voiceURI)}">🔈 ${esc(x.v.name)} (${esc(x.v.lang)})</option>`).join("");
        const has = (val) => [...sel.options].some(o => o.value === val);
        if (has(keep) && keep !== "auto") sel.value = keep;
        else if (has(desiredEngine)) sel.value = desiredEngine;
    }

    // ====== Ovoz tanlovini saqlash ======
    function loadSettings() {
        // API kalitlari kod ichida; faqat ovoz va uslub tanlovi eslab qolinadi
        byId("muxKey").value = DEFAULT_MUX_KEY;
        byId("apiKey").value = DEFAULT_GEM_KEY;
        try {
            localStorage.removeItem(STORE.mux);     // oldingi versiyalarda saqlangan kalitlar tozalanadi
            localStorage.removeItem(STORE.gem);
            const voice = localStorage.getItem(STORE.voice);
            if (voice && MUX_VOICES[voice]) byId("muxVoice").value = voice;
            const tone = localStorage.getItem(STORE.tone);
            if (tone && [...byId("voiceTone").options].some(o => o.value === tone)) byId("voiceTone").value = tone;
            const sm = localStorage.getItem(STORE.speaker);
            if (sm === "name" || sm === "id" || sm === "none") muxSpeakerMode = sm;
            // The old browser-only choice was hidden in the current studio; use the visible Muxlisa voice selection.
            localStorage.removeItem(STORE.engine);
            desiredEngine = "auto";
        } catch (_) {}
        populateVoiceSelect();
        syncVoicePick();
    }

    function saveSettings() {
        try {
            localStorage.setItem(STORE.engine, byId("voiceChoice").value);
            localStorage.setItem(STORE.voice, byId("muxVoice").value);
            localStorage.setItem(STORE.tone, byId("voiceTone").value);
        } catch (_) {}
    }

    function updateIdleVoiceStatus() {
        setMicState(micState);
        if (navigator.onLine === false) setVoiceStatus("Internet yo‘q. Brauzer ovozi zaxirada.", "warn");
        else if (ttsCanUseMux()) setVoiceStatus("Muxlisa AI tayyor. O‘zbekcha tabiiy ovozni tanlang.", "mux");
        else if (muxAvailability === true) setVoiceStatus("Muxlisa AI tayyor. Birinchi o‘qishda matn yuborishga ruxsat so‘raladi.", "mux");
        else if (muxAvailability === false) setVoiceStatus("Muxlisa AI serverda sozlanmagan. Brauzer ovozi zaxirada.", "warn");
        else setVoiceStatus("Muxlisa AI ulanishi tekshirilmoqda…");
    }

    function onEngineChange() {
        desiredEngine = byId("voiceChoice").value;
        saveSettings();
        replayLastSentence(true);
    }

    function syncVoicePick() {
        const cur = byId("muxVoice").value;
        document.querySelectorAll(".voice-pick button[data-voice]").forEach(b => {
            const on = b.dataset.voice === cur;
            b.classList.toggle("active", on);
            b.setAttribute("aria-pressed", on ? "true" : "false");
        });
    }

    // Foydalanuvchi ovozni o‘zi tanlaydi (Asomiddin / Maftuna)
    function setMuxVoice(key) {
        if (!MUX_VOICES[key]) return;
        byId("muxVoice").value = key;
        desiredEngine = "auto";
        byId("voiceChoice").value = "auto";
        syncVoicePick();
        saveSettings();
        replayLastSentence(true);
    }

    // Birinchi bosishdayoq audio tizimi uyg‘otiladi: ovoz kechikmasdan boshlanadi
    window.addEventListener("pointerdown", () => {
        try { const c = getAudioCtx(); if (c.state === "suspended") c.resume(); } catch (_) {}
    }, { once: true, capture: true });

    // Matnni ovozga tayyorlash: apostroflar, emoji, belgilar
    function prepareSpeechText(text, voiceLang) {
        let t = String(text)
            .replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}\u{20E3}]/gu, "")
            .replace(/\([^)]*\)/g, " ")
            .replace(/\s*\/\s*/g, ", ")
            .replace(/[“”«»"]/g, "")
            .replace(/\s+/g, " ")
            .trim();
        const lang = (voiceLang || "").toLowerCase();
        if (lang.startsWith("tr") || lang.startsWith("az")) {
            // Turkcha ovoz lotin o‘zbekchani to‘g‘riroq o‘qishi uchun harflarni moslaymiz
            t = t.replace(/([GgOo])[‘’ʻʼ'`]/g, (m, c) => (c === "G" ? "Ğ" : c === "g" ? "ğ" : c))
                 .replace(/Sh/g, "Ş").replace(/sh/g, "ş").replace(/SH/g, "Ş")
                 .replace(/Ch/g, "Ç").replace(/ch/g, "ç").replace(/CH/g, "Ç")
                 .replace(/J/g, "C").replace(/j/g, "c")
                 .replace(/X/g, "H").replace(/x/g, "h")
                 .replace(/Q/g, "K").replace(/q/g, "k");
        } else {
            t = t.replace(/[‘’ʼ`']/g, "ʻ");
        }
        return t;
    }

    function splitIntoChunks(text) {
        const sentences = text.split(/(?<=[.!?…])\s+/).map(s => s.trim()).filter(Boolean);
        const out = [];
        for (const s of sentences) {
            if (s.length <= 90) { out.push(s); continue; }
            const parts = s.split(/(?<=[,;:])\s+/);
            let buf = "";
            for (const p of parts) {
                if ((buf + " " + p).trim().length > 90 && buf) { out.push(buf.trim()); buf = p; }
                else buf = (buf + " " + p).trim();
            }
            if (buf) out.push(buf.trim());
        }
        return out.length ? out : [text];
    }

    function stopSpeaking() {
        speakToken++;
        setSpeaking(false);
        try { window.speechSynthesis?.cancel(); } catch (_) {}
        if (currentSource) {
            try { currentSource.stop(); } catch (_) {}
            currentSource = null;
        }
    }

    function speakWithBrowser(text, tone) {
        if (!('speechSynthesis' in window)) throw new Error("NO_BROWSER_VOICE");
        const token = speakToken;
        const voice = pickPleasantVoice();
        const voiceLang = voice ? voice.lang : "uz-UZ";
        const prepared = prepareSpeechText(text, voiceLang);
        const chunks = splitIntoChunks(prepared);

        const presets = {
            calm:    { rate: 0.88, pitch: 0.95 },
            lively:  { rate: 1.02, pitch: 1.08 },
            natural: { rate: 0.95, pitch: 1.00 }
        };
        const base = presets[tone] || presets.natural;
        const isNative = /^uz/i.test(voiceLang);

        // Chrome uzun gapda to‘xtab qolish xatosiga qarshi
        const keepAlive = setInterval(() => {
            if (!window.speechSynthesis.speaking) { clearInterval(keepAlive); return; }
            window.speechSynthesis.pause(); window.speechSynthesis.resume();
        }, 10000);

        chunks.forEach((part, idx) => {
            const u = new SpeechSynthesisUtterance(part);
            if (voice) { u.voice = voice; u.lang = voice.lang; } else { u.lang = 'uz-UZ'; }
            let rate = base.rate * (isNative ? 1 : 0.97);
            let pitch = base.pitch;
            if (/\?$/.test(part)) pitch += 0.08;                        // savol ohangi
            else if (/!$/.test(part)) rate += 0.02;                     // undov
            if (idx === chunks.length - 1 && !/\?$/.test(part)) pitch -= 0.04; // gap oxirida ohang tushadi
            u.rate = Math.max(0.6, Math.min(1.3, rate));
            u.pitch = Math.max(0.6, Math.min(1.5, pitch));
            u.volume = 1.0;
            if (idx === chunks.length - 1) u.onend = () => clearInterval(keepAlive);
            u.onerror = () => {
                clearInterval(keepAlive);
                if (token !== speakToken) return;
                setSpeaking(false);
                setVoiceStatus("Brauzer matnni ovozda o‘qiy olmadi.", "warn");
            };
            window.speechSynthesis.speak(u);
        });
    }

    // Gemini TTS (API kaliti bilan) — brauzer ovozidan ancha tabiiyroq
    async function speakWithGemini(text, tone, apiKey, token) {
        const voiceByTone = { natural: "Kore", calm: "Charon", lively: "Puck" };
        const styleByTone = {
            natural: "iliq, tabiiy va ravon",
            calm: "bosiq, ishonchli va rasmiy",
            lively: "jonli, tiniq va xushmuomala"
        };
        const clean = prepareSpeechText(text, "uz");
        const cacheKey = tone + "|" + clean;
        let pcm = geminiAudioCache.get(cacheKey);

        if (!pcm) {
            const resp = await fetch(`/api/cloud/gemini/models/gemini-2.5-flash-preview-tts:generateContent`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: `O‘zbek tilida, ${styleByTone[tone] || styleByTone.natural} ohangda, aniq talaffuz bilan va tabiiy pauzalar qilib o‘qing: ${clean}` }] }],
                    generationConfig: {
                        responseModalities: ["AUDIO"],
                        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceByTone[tone] || "Kore" } } }
                    }
                })
            });
            const data = await resp.json();
            const b64 = data?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
            if (!b64) throw new Error("Gemini TTS javob bermadi");
            const bin = atob(b64);
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            pcm = new Int16Array(bytes.buffer, 0, Math.floor(bytes.length / 2));
            geminiAudioCache.set(cacheKey, pcm);
        }
        if (token !== speakToken) return true; // yangi so‘rov bosilgan

        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === "suspended") await audioCtx.resume();
        const f32 = new Float32Array(pcm.length);
        for (let i = 0; i < pcm.length; i++) f32[i] = pcm[i] / 32768;
        const buf = audioCtx.createBuffer(1, f32.length, 24000);
        buf.copyToChannel(f32, 0);

        const src = audioCtx.createBufferSource();
        const gain = audioCtx.createGain();
        const t0 = audioCtx.currentTime;
        gain.gain.setValueAtTime(0, t0);
        gain.gain.linearRampToValueAtTime(1, t0 + 0.04);                       // yumshoq boshlanish
        gain.gain.setValueAtTime(1, t0 + Math.max(0.05, buf.duration - 0.08));
        gain.gain.linearRampToValueAtTime(0, t0 + buf.duration);               // yumshoq tugash
        src.buffer = buf;
        src.connect(gain).connect(audioCtx.destination);
        src.start();
        currentSource = src;
        return true;
    }

    async function speakText(text) {
        if (!text) return;
        lastSpokenSentence = text;
        stopSpeaking();
        const token = speakToken;
        setSpeaking(true, 90000);                       // o‘qilayotganda animatsiya ishlaydi

        const tone = byId('voiceTone')?.value || 'natural';
        const choice = byId('voiceChoice')?.value || 'auto';
        const browserChosen = choice === 'browser' || choice.startsWith('v:');
        // Check actual server configuration, not whether a secret exists in the DOM.
        if (!browserChosen && navigator.onLine !== false && !ttsCanUseMux()) {
            try { const ctx = getAudioCtx(); if (ctx.state === "suspended") ctx.resume().catch(()=>{}); } catch (_) {}
            await checkMuxAvailability();
            if (token !== speakToken) return;
            if (muxAvailability === true && !ttsCanUseMux()) {
                ttsConsent = window.confirm("Tabiiy o‘zbekcha ovoz yaratish uchun yozgan matningiz Muxlisa AI xizmatiga yuboriladi. Kamera va mikrofon yuborilmaydi. OK — Muxlisa, Bekor qilish — brauzer ovozi.");
            }
        }
        if (token !== speakToken) return;
        const hasMux = ttsCanUseMux() && navigator.onLine !== false;

        // Ovoz faqat Muxlisa AI orqali; u ishlamasa brauzer ovozi zaxira bo‘ladi
        const order = [];
        if (!browserChosen && hasMux) order.push('mux');
        order.push('browser');

        let note = "";
        for (const engine of order) {
            if (token !== speakToken) return;
            try {
                if (engine === 'mux') {
                    if (!hasMux) throw new Error('NO_KEY');
                    setVoiceStatus("Muxlisa AI ovozi tayyorlanmoqda...", "busy");
                    await speakWithMuxlisa(text, tone, token);
                    setSvc('mux', 'ok');
                    if (token === speakToken) {
                        setSpeaking(false);
                        setVoiceStatus(`Ovoz: Muxlisa AI (${MUX_VOICES[byId('muxVoice').value]?.label || ''})`, "mux");
                    }
                    return;
                }
                setSpeaking(true, Math.max(1500, text.length * 70));
                speakWithBrowser(text, tone);
                if (note) setVoiceStatus(note + " Brauzer ovozi ishlatildi.", "warn");
                else setVoiceStatus(muxAvailability === true && !ttsCanUseMux() ? "Ovoz: brauzer (Muxlisa uchun ruxsat berilmadi)." : "Ovoz: brauzer — Muxlisa mavjud emas yoki internet uzilgan.");
                return;
            } catch (e) {
                if (token !== speakToken) return;
                console.warn(engine + " ovozi ishlamadi:", e);
                if (engine === "browser") {
                    setSpeaking(false);
                    setVoiceStatus("Bu brauzerda ovozli o‘qish ishlamadi.", "warn");
                }
                if (engine === 'mux') {
                    if (e.partial) {
                        setSpeaking(false);
                        setVoiceStatus(muxErrorText(e) + " Gapning oxirigacha o‘qilmadi.", "warn");
                        return;
                    }
                    note = muxErrorText(e);
                    if (e.message !== 'NO_KEY') setSvc('mux', 'fail');
                }
            }
        }
    }

    function replayLastSentence(fromSelector = false) { if (fromSelector === true || finalSentenceEl.classList.contains("loading")) return; const text = byId("approvedSentence").value.trim(); if (!text) { byId("approvedSentence").focus(); return; } if (!approvedDraft) { logSentence(text, draftWords); approvedDraft = true; } speakText(text); }

    populateVoiceSelect();
    if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = () => populateVoiceSelect();
    }

    let sentenceRequest = 0;
    async function buildAndExplainSentence() {
        if (collectedWords.length === 0) {
            alert("Avval kameraga qo‘l ishorasi ko‘rsating, shunda so‘zlar zanjirga tushadi!");
            return;
        }

        const prof = AUDIENCE_PROFILES[currentAudienceKey];
        const apiKey = document.getElementById('apiKey').value.trim();
        const request = ++sentenceRequest;
        const words = [...collectedWords];
        const audience = currentAudienceKey;

        finalSentenceEl.innerText = "AI qo‘l ishoralarini bog‘lab gap tuzmoqda...";
        setSentenceLoading(true);

        if (apiKey) {
            try {
                const prompt = buildSentencePrompt(prof, words);

                const parsed = await geminiJSON([{ text: prompt }]);

                if (request !== sentenceRequest) return;
                parsed.gap = polishSentence(parsed.gap);
                if (parsed.gap.length < 2) throw new Error("G_PARSE");
                showDraft(parsed.gap, words);
                return;
            } catch (err) {
                if (request !== sentenceRequest) return;
                console.error("API xatosi, mahalliy bog'lash ishga tushdi:", err);
                setBadge("⚠️", geminiErrorText(err) + " Mahalliy gap tuzildi.");
            }
        }

        const offline = buildOfflineAudienceSentence(words, audience);
        offline.sentence = polishSentence(offline.sentence);
        offline.explanation = stripEmoji(offline.explanation);
        showDraft(offline.sentence, words);
    }

    function buildContextPhrases(words, audKey) {
        const prof = AUDIENCE_PROFILES[audKey];
        const has = (target) => words.some(w => w.toLowerCase().includes(target.toLowerCase()));
        const parts = [];
        const notes = [];

        if (has("Salom")) {
            parts.push(audKey === "director" ? "Assalomu alaykum, hurmatli rahbariyat!" : "Assalomu alaykum!");
            notes.push("Salom qo‘l ishorasi auditoriyaga mos salomlashuv gapiga aylantirildi");
        }
        if (has("Topshiriq") || has("Buyruq")) {
            parts.push("Ushbu topshiriqni aniq bajarish lozim.");
            notes.push("Topshiriq/buyruq qo‘l ishorasi boshqaruv vazifasi gapiga bog‘landi");
        }
        if (has("Hisobot") || has("Natija")) {
            parts.push("Hisobot va erishilgan natijalar tayyor.");
            notes.push("Hisobot/natija qo‘l ishorasi yakuniy ma’lumot gapiga keltirildi");
        }
        if (has("Nazorat") || has("Tekshiruv")) {
            parts.push("Jarayon nazorat ostida tekshirilmoqda.");
            notes.push("Nazorat/tekshiruv qo‘l ishorasi tekshiruv holati gapiga aylantirildi");
        }
        if (has("Qaror") || has("Tasdiq")) {
            parts.push("Qaror tasdiqlandi.");
            notes.push("Qaror/tasdiq qo‘l ishorasi rasmiy qaror gapiga bog‘landi");
        }
        if (has("Dars") || has("Mavzu")) {
            parts.push("Bugungi yangi mavzuni ko‘rib chiqamiz.");
            notes.push("Dars/mavzu qo‘l ishorasi o‘quv mashg‘uloti gapiga keltirildi");
        }
        if (has("Savol bor")) {
            parts.push("Menda savol bor.");
            notes.push("Savol bor qo‘l ishorasi murojaat gapiga aylantirildi");
        }
        if (has("Uy vazifasi")) {
            parts.push("Uy vazifasini tekshiramiz.");
            notes.push("Uy vazifasi qo‘l ishorasi o‘quv topshirig‘i gapiga bog‘landi");
        }
        if (has("Tushuntirib bering")) {
            parts.push("Iltimos, mavzuni yana bir bor tushuntirib bering.");
            notes.push("Tushuntirib bering qo‘l ishorasi so‘rov gapiga aylantirildi");
        }
        if (has("Barakalla") || has("A’lo")) {
            parts.push("Barakalla, juda to‘g‘ri javob!");
            notes.push("Barakalla/a’lo qo‘l ishorasi rag‘batlantiruvchi gapga keltirildi");
        }
        if (has("Daftarga yozing")) {
            parts.push("Asosiy fikrlarni daftarga yozib oling.");
            notes.push("Daftarga yozing qo‘l ishorasi ko‘rsatma gapiga bog‘landi");
        }
        if (has("Shifokor kerak") || has("Tez yordam")) {
            parts.push("Zudlik bilan shifokor va tibbiy yordam kerak.");
            notes.push("Tibbiy chaqiruv qo‘l ishorasi shoshilinch murojaat gapiga aylantirildi");
        }
        if (has("Isitma") || has("Og‘riq") || has("Jarohat")) {
            parts.push("Og‘riq va noqulaylik alomati kuzatilmoqda.");
            notes.push("Tibbiy holat qo‘l ishorasi alomat bayonotiga bog‘landi");
        }
        if (has("Dori") || has("Muolaja")) {
            parts.push("Dori va muolaja tartibi haqida aniqlik kiritish kerak.");
            notes.push("Dori/muolaja qo‘l ishorasi tibbiy ko‘rsatma gapiga keltirildi");
        }
        if (has("Taklifim bor")) {
            parts.push("Majlis yuzasidan taklifim bor.");
            notes.push("Taklifim bor qo‘l ishorasi majlis taklifi gapiga aylantirildi");
        }
        if (has("Kelishdik") || has("Roziman")) {
            parts.push("Taklifga roziman, kelishdik.");
            notes.push("Kelishdik/roziman qo‘l ishorasi kelishuv gapiga keltirildi");
        }
        if (has("So‘z bering")) {
            parts.push("Fikr bildirish uchun so‘z bersangiz.");
            notes.push("So‘z bering qo‘l ishorasi navbat so‘rash gapiga bog‘landi");
        }
        if (has("Muhokama qilaylik")) {
            parts.push("Ushbu masalani batafsil muhokama qilaylik.");
            notes.push("Muhokama qilaylik qo‘l ishorasi jamoaviy tahlil gapiga aylantirildi");
        }
        if (has("Xulosa")) {
            parts.push("Asosiy xulosa shundan iborat.");
            notes.push("Xulosa qo‘l ishorasi yakuniy fikr gapiga keltirildi");
        }
        if (has("Yordam bering")) {
            parts.push("Iltimos, menga yordam bering.");
            notes.push("Yordam bering qo‘l ishorasi murojaat gapiga bog‘landi");
        }
        if (has("Tushundim")) {
            parts.push("Hammasini tushundim.");
            notes.push("Tushundim qo‘l ishorasi tasdiq javobiga keltirildi");
        }
        if (has("Tushunmadim")) {
            parts.push("Kechirasiz, buni tushunmadim.");
            notes.push("Tushunmadim qo‘l ishorasi aniqlashtirish gapiga keltirildi");
        }
        if (has("Rahmat")) {
            parts.push("Katta rahmat!");
            notes.push("Rahmat qo‘l ishorasi minnatdorchilik gapiga aylantirildi");
        }
        if (has("Xayr")) {
            parts.push("Xayr, salomat bo‘ling!");
            notes.push("Xayr qo‘l ishorasi xayrlashuv gapiga aylantirildi");
        }

        if (parts.length === 0) {
            const raw = words.join(" ").replace(/\s+/g, " ").trim();
            const cap = raw.charAt(0).toUpperCase() + raw.slice(1);
            const sentence = /[.!?]$/.test(cap) ? cap : cap + ".";
            return {
                sentence,
                explanation: `[${words.join(" → ")}] qo‘l ishoralari ${prof.phrase} o‘zbekcha gapga bog‘landi.`
            };
        }

        return {
            sentence: parts.join(" "),
            explanation: notes.join("; ") + "."
        };
    }

    function undoLastWord() {
        invalidateDraft(); collectedWords.pop();
        renderWordsBuffer();
    }

    function clearBuffer() {
        window.SadoSequenceStudio?.resetAutomatic();window.SadoUzSLR?.stop();autoStaticLatched=true;autoNeutralSince=0;
        invalidateDraft(); setCandidate("");
        stopSpeaking();
        collectedWords = [];
        lastSpokenSentence = "";
        renderWordsBuffer();
        finalSentenceEl.innerText = "Natija shu yerda chiqadi...";
        setSentenceLoading(false);
    }

    // ====== Suhbatdosh nutqi: Muxlisa AI STT (zaxira: brauzer) ======
    let micState = "idle";   // idle | rec | busy
    let micSession = null;
    let browserRec = null;
    const speechLog = [];

    function setMicState(state) {
        micState = state;
        byId("view-stt").dataset.micState=state;
        byId("studioMicState").textContent=({idle:"Mikrofon o‘chiq",opening:"Mikrofon ochilmoqda",rec:"Nutq yozilmoqda",busy:"Nutq qayta ishlanmoqda"})[state] || "Mikrofon";
        const btn = byId("micBtn");
        const meter = byId("micMeter");
        if (!btn || !meter) return;
        btn.classList.toggle("recording", state === "rec");
        btn.disabled = state === "busy" || state === "opening";
        meter.classList.toggle("active", state === "rec");
        if (state === "rec") btn.textContent = "To‘xtatish va yuborish";
        else if (state === "opening") btn.textContent = "Mikrofon ochilmoqda...";
        else if (state === "busy") btn.textContent = "Nutq qayta ishlanmoqda…";
        else btn.textContent = muxKey() ? "Gapirish (Muxlisa AI)" : "Mikrofonni yoqish";
        if (state !== "rec") byId("micMeterFill").style.width = "0%";
    }

    function setSpeechMessage(msg) {
        byId("speechOutput").textContent = msg;
    }

    function showTranscript(text) {
        const out = byId("speechOutput");
        out.textContent = "";
        const icon = document.createElement("span");
        icon.textContent = "🗣️ ";
        const body = document.createElement("span");
        body.textContent = text;
        out.append(icon, body);
        logEvent("suhbatdosh", text);
        suggestQuickReplies(text);

        speechLog.unshift(text);
        if (speechLog.length > 5) speechLog.pop();
        const hist = byId("speechHistory");
        hist.textContent = "";
        speechLog.slice(1).forEach(s => {
            const d = document.createElement("div");
            d.textContent = s;
            hist.appendChild(d);
        });
    }

    function encodeWav(samples, sampleRate) {
        const buffer = new ArrayBuffer(44 + samples.length * 2);
        const view = new DataView(buffer);
        const writeStr = (o, s) => { for (let i = 0; i < s.length; i++) view.setUint8(o + i, s.charCodeAt(i)); };
        writeStr(0, "RIFF"); view.setUint32(4, 36 + samples.length * 2, true); writeStr(8, "WAVE");
        writeStr(12, "fmt "); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
        view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * 2, true);
        view.setUint16(32, 2, true); view.setUint16(34, 16, true);
        writeStr(36, "data"); view.setUint32(40, samples.length * 2, true);
        let off = 44;
        for (let i = 0; i < samples.length; i++, off += 2) {
            const s = Math.max(-1, Math.min(1, samples[i]));
            view.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
        }
        return new Blob([view], { type: "audio/wav" });
    }

    // Yozilgan ovozni (webm/mp4) 16 kHz mono WAV ga aylantiradi
    async function blobToWav16k(blob) {
        const data = await blob.arrayBuffer();
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        let decoded;
        try { decoded = await ctx.decodeAudioData(data); }
        finally { try { await ctx.close(); } catch (_) {} }
        const rate = 16000;
        const offline = new OfflineAudioContext(1, Math.max(1, Math.ceil(decoded.duration * rate)), rate);
        const src = offline.createBufferSource();
        src.buffer = decoded;
        src.connect(offline.destination);
        src.start();
        const rendered = await offline.startRendering();
        return encodeWav(rendered.getChannelData(0), rate);
    }

    async function transcribeWithMuxlisa(blob) {
        setMicState("busy");
        setSpeechMessage("Muxlisa AI nutqni matnga aylantirmoqda...");
        try {
            const wav = await blobToWav16k(blob);
            const form = new FormData();
            form.append("audio", wav, "audio.wav");
            let resp;
            try {
                resp = await fetch(muxBase() + "/stt", { method: "POST", headers: { "x-sado-consent": "1" }, body: form });
            } catch (_) {
                throw new Error("NETWORK");
            }
            if (resp.status === 401 || resp.status === 403) throw new Error("AUTH");
            if (resp.status === 402) throw new Error("BALANCE");
            if (resp.status === 429) throw new Error("RATE");
            if (!resp.ok) {
                const t = await resp.text().catch(() => "");
                throw new Error("HTTP " + resp.status + (t ? ": " + t.slice(0, 120) : ""));
            }
            const data = await resp.json();
            const text = (deepFindString(data, ["text", "transcript", "transcription", "result"]) || "").trim();
            setSvc("mux", "ok");
            if (text) showTranscript(text);
            else setSpeechMessage("Nutq aniqlanmadi. Balandroq va aniqroq gapirib, qayta urinib ko‘ring.");
        } catch (e) {
            console.warn("Muxlisa STT xatosi:", e);
            if (e.message !== "NO_KEY") setSvc("mux", "fail");
            setSpeechMessage(muxErrorText(e));
        } finally {
            setMicState("idle");
        }
    }

    let micRequest = 0;
    async function startMuxListening() {
        stopSpeaking();
        const request = ++micRequest;
        setMicState("opening");
        let stream, ac;
        try {
            stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
            if (request !== micRequest) throw new Error("CANCELLED");
            const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"]
                .find(t => MediaRecorder.isTypeSupported(t)) || "";
            const recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
            const chunks = [];
            recorder.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };

            ac = new (window.AudioContext || window.webkitAudioContext)();
            await ac.resume();
            if (request !== micRequest) throw new Error("CANCELLED");
            const analyser = ac.createAnalyser();
            analyser.fftSize = 1024;
            ac.createMediaStreamSource(stream).connect(analyser);
            const samples = new Uint8Array(analyser.fftSize);

            const session = { stream, recorder, ac, startedAt: performance.now(), lastVoice: 0, heardSpeech: false, timer: null };
            micSession = session;

            recorder.onstop = async () => {
                clearInterval(session.timer);
                session.stream.getTracks().forEach(t => t.stop());
                try { await session.ac.close(); } catch (_) {}
                if (micSession === session) micSession = null;
                if (request !== micRequest) return;
                if (!session.heardSpeech || !chunks.length) {
                    setMicState("idle");
                    setSpeechMessage("Ovoz eshitilmadi. Mikrofonga yaqinroq va aniqroq gapirib, qayta urinib ko‘ring.");
                    return;
                }
                await transcribeWithMuxlisa(new Blob(chunks, { type: recorder.mimeType || mime || "audio/webm" }));
            };

            recorder.start(250);
            setMicState("rec");
            setSpeechMessage("Eshitilmoqda... gapiring. Jim qolsangiz o‘zi to‘xtaydi.");

            session.timer = setInterval(() => {
                analyser.getByteTimeDomainData(samples);
                let sum = 0;
                for (let i = 0; i < samples.length; i++) {
                    const x = (samples[i] - 128) / 128;
                    sum += x * x;
                }
                const rms = Math.sqrt(sum / samples.length);
                const now = performance.now();
                byId("micMeterFill").style.width = Math.min(100, Math.round(rms * 400)) + "%";
                if (rms > 0.03) { session.heardSpeech = true; session.lastVoice = now; }
                const elapsed = now - session.startedAt;
                const silentAfterSpeech = session.heardSpeech && now - session.lastVoice > 1500;
                const nothingHeard = !session.heardSpeech && elapsed > 8000;
                if (silentAfterSpeech || nothingHeard || elapsed > 25000) stopRecording();
            }, 100);
        } catch (error) {
            stream?.getTracks().forEach(track => track.stop());
            if (ac && ac.state !== "closed") await ac.close().catch(() => {});
            if (request !== micRequest) return;
            micSession = null;
            setMicState("idle");
            setSpeechMessage(error.name === "NotAllowedError" ? "Mikrofonga ruxsat bering yoki matn yozing." : "Mikrofon ishga tushmadi. Qayta urinib ko‘ring.");
        }
    }

    function stopRecording() {
        if (!micSession) return;
        clearInterval(micSession.timer);
        if (micSession.recorder.state !== "inactive") micSession.recorder.stop();
    }

    function startBrowserListening() {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) {
            alert("Brauzeringiz ovoz tanishni qo‘llab-quvvatlamaydi. Google Chrome ishlating.");
            return;
        }
        stopSpeaking();
        const recognition = new SR();
        recognition.lang = "uz-UZ";
        recognition.interimResults = true;
        browserRec = recognition;
        const btn = byId("micBtn");
        btn.textContent = "Eshitilmoqda… (to‘xtatish)";
        btn.classList.add("recording");
        byId("view-stt").dataset.micState="opening";
        byId("studioMicState").textContent="Mikrofon ochilmoqda";
        recognition.onstart=()=>{byId("view-stt").dataset.micState="rec";byId("studioMicState").textContent="Tinglanmoqda";};

        recognition.onresult = (event) => {
            let finalText = "", interim = "";
            for (let i = event.resultIndex; i < event.results.length; i++) {
                const r = event.results[i];
                if (r.isFinal) finalText += r[0].transcript;
                else interim += r[0].transcript;
            }
            if (finalText.trim()) showTranscript(finalText.trim());
            else if (interim.trim()) setSpeechMessage(interim.trim() + " …");
        };
        recognition.onerror = () => {
            setSpeechMessage("Ovoz eshitilmadi, qayta urinib ko‘ring.");
        };
        recognition.onend = () => {
            browserRec = null;
            btn.classList.remove("recording");
            setMicState("idle");
        };
        try { recognition.start(); }
        catch (_) {
            browserRec = null;
            setMicState("idle");
            setSpeechMessage("Nutqni tanish boshlanmadi. Mikrofon ruxsatini tekshiring.");
        }
    }

    function startListening() {
        if (browserRec) { browserRec.stop(); return; }
        if (micState === "busy" || micState === "opening") return;
        if (micState === "rec") { stopRecording(); return; }
        if (muxKey() && navigator.onLine !== false && navigator.mediaDevices?.getUserMedia && window.MediaRecorder) startMuxListening();
        else startBrowserListening();
    }

    loadSettings();
    updateIdleVoiceStatus();

    // =====================================================================
    //  1) Harakatli (dinamik) ishoralar, kalibrlash va shaxsiy ishoralar
    // =====================================================================
    const CAL_DEFAULT = { extStraight: 150, extRatio: 1.5, curlStraight: 120, curlRatio: 1.3, thumbAway: 0.62 };
    let CAL = { ...CAL_DEFAULT };
    let calibrated = false;
    let motionHistory = [];
    let dynLast = { label: "", t: 0 };
    let CUSTOM_SIGNS = [];
    let guided = null;
    const MOTION_WINDOW = 24;     // oxirgi ~0,8 soniya (24 kadr)

    const clampNum = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const mean = (a) => a.reduce((s, v) => s + v, 0) / (a.length || 1);
    const pctile = (arr, p) => {
        const a = [...arr].sort((x, y) => x - y);
        return a[Math.min(a.length - 1, Math.max(0, Math.floor(p * (a.length - 1))))];
    };

    function fingerMetrics(lm, mcp, pip, dip, tip) {
        const ratio = D3(lm[tip], lm[0]) / (D3(lm[mcp], lm[0]) || 1);
        const straight = (jointAngle(lm[mcp], lm[pip], lm[dip]) + jointAngle(lm[pip], lm[dip], lm[tip])) / 2;
        return { straight, ratio };
    }

    // Barmoq holati: "ext" (ochiq), "bent" (yarim), "curl" (yumilgan). Chegaralar foydalanuvchi kalibrlashiga moslanadi.
    function fingerState(lm, mcp, pip, dip, tip) {
        const { straight, ratio } = fingerMetrics(lm, mcp, pip, dip, tip);
        if (straight > CAL.extStraight && ratio > CAL.extRatio) return "ext";
        if (straight < CAL.curlStraight || ratio < CAL.curlRatio) return "curl";
        return "bent";
    }

    // ---- Harakat trayektoriyasi ----
    function pushMotion(h, now) {
        const last = motionHistory[motionHistory.length - 1];
        if (last && now - last.t > 350) motionHistory = [];
        motionHistory.push({ x: h.cx, y: h.cy, t: now });
        if (motionHistory.length > 30) motionHistory.shift();
    }

    // Yo‘nalish almashinuvlari soni (zigzag), eps — kichik titrashni e'tiborsiz qoldirish
    function countReversals(a, eps) {
        let dir = 0, ext = a[0], cnt = 0;
        for (let i = 1; i < a.length; i++) {
            const v = a[i];
            if (dir === 0) {
                if (v - ext > eps) { dir = 1; ext = v; }
                else if (ext - v > eps) { dir = -1; ext = v; }
            } else if (dir === 1) {
                if (v > ext) ext = v;
                else if (ext - v > eps) { cnt++; dir = -1; ext = v; }
            } else {
                if (v < ext) ext = v;
                else if (v - ext > eps) { cnt++; dir = 1; ext = v; }
            }
        }
        return cnt;
    }

    // Kaft markazi trayektoriyasidan harakat turini aniqlaydi: wave (yonma-yon), nod (yuqori-past), circle (doira)
    function analyzeMotion(hist, scale) {
        const out = { kind: null, rx: 0, ry: 0, rxRev: 0, ryRev: 0, angle: 0 };
        const pts = hist.slice(-MOTION_WINDOW);
        if (pts.length < 12 || !(scale > 0)) return out;
        const dur = (pts[pts.length - 1].t - pts[0].t) / 1000;
        if (dur > 1.7 || dur <= 0) return out;           // juda sekin harakat — ishora emas

        const xs = pts.map(p => p.x / scale), ys = pts.map(p => p.y / scale);
        const range = (a) => Math.max(...a) - Math.min(...a);
        out.rx = range(xs); out.ry = range(ys);
        out.rxRev = countReversals(xs, 0.22);
        out.ryRev = countReversals(ys, 0.22);

        // doira: burchak ketma-ket bir yo‘nalishda to‘planishi kerak
        const cx = mean(xs), cy = mean(ys);
        const radii = xs.map((x, i) => Math.hypot(x - cx, ys[i] - cy));
        const meanR = mean(radii);
        const stdR = Math.sqrt(mean(radii.map(r => (r - meanR) ** 2)));
        let total = 0, maxStep = 0, pos = 0, neg = 0;
        for (let i = 1; i < xs.length; i++) {
            const ax = xs[i - 1] - cx, ay = ys[i - 1] - cy, bx = xs[i] - cx, by = ys[i] - cy;
            const d = Math.atan2(ax * by - ay * bx, ax * bx + ay * by);
            total += d; maxStep = Math.max(maxStep, Math.abs(d));
            if (d > 0) pos++; else if (d < 0) neg++;
        }
        out.angle = total;
        const dominant = Math.max(pos, neg) / (xs.length - 1);
        const aspect = Math.min(out.rx, out.ry) / Math.max(out.rx, out.ry, 1e-6);

        if (Math.abs(total) >= 1.2 * Math.PI && maxStep < 1.4 && dominant >= 0.75 &&
            meanR >= 0.2 && stdR / meanR < 0.45 && aspect >= 0.45) out.kind = "circle";
        else if (out.rxRev >= 3 && out.rx >= 0.8 && out.ry < 0.75 * out.rx) out.kind = "wave";
        else if (out.ryRev >= 2 && out.ry >= 0.5 && out.rx < 0.8 * out.ry) out.kind = "nod";
        return out;
    }

    function motionEnergy(hist, scale) {
        const pts = hist.slice(-10);
        let len = 0;
        for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y) / scale;
        return len;
    }

    function handPose(h) {
        const st = h.st;
        return {
            open: h.extCount >= 3,
            fist: h.curlCount >= 3 && h.extCount === 0,
            indexOnly: st.index === "ext" && st.middle !== "ext" && st.ring !== "ext" && st.pinky !== "ext"
        };
    }

    // Harakat + qo‘l holati => ishora nomi
    function detectDynamic(h, now) {
        const m = analyzeMotion(motionHistory, h.scale);
        const p = handPose(h);
        let label = "";
        if (m.kind === "wave") label = p.open ? "Xayr" : p.indexOnly ? "Qayerda?" : p.fist ? "Yo‘q" : "";
        else if (m.kind === "nod") label = p.fist ? "Ha" : "";
        else if (m.kind === "circle") label = p.fist ? "Kechirasiz / Uzr" : p.open ? "Iltimos" : "";
        if (label) { dynLast = { label, t: now }; return label; }
        if (dynLast.label && now - dynLast.t < 350) return dynLast.label;     // burilish nuqtalarida uzilmasin
        return "";
    }

    // Statik, dinamik va shaxsiy ishoralarni birlashtiradi
    function resolveInstantGesture(hands, now = performance.now()) {
        if (hands.length >= 2) {
            motionHistory = [];
            return classifyHandGesture(hands[0], hands.length, hands);
        }
        const lm = hands[0];
        const h = analyzeHand(lm);
        pushMotion(h, now);
        const custom = matchCustomSign(lm);
        if (custom) return custom;
        const dyn = detectDynamic(h, now);
        if (dyn) return dyn;
        const p = handPose(h);
        // qo‘l hali harakatda: dinamik ishora kutiladi, statik ishora darhol qo‘shilmasin
        if ((p.open || p.fist || p.indexOnly) && motionEnergy(motionHistory, h.scale) > 1.6) return "";
        return classifyHandGesture(lm, 1, hands);
    }

    function holdMsFor(label, now = performance.now()) {
        return (dynLast.label === label && now - dynLast.t < 400) ? 450 : GESTURE_HOLD_MS;
    }

    function drawMotionTrail() {
        const stage = document.querySelector(".camera-stage");
        if (stage) {
            stage.classList.toggle("live", !!currentStream);
            stage.classList.toggle("has-hand", latestHands.length > 0);
        }
        if (motionHistory.length < 2) return;
        if (performance.now() - motionHistory[motionHistory.length - 1].t > 400) return;
        const w = canvasElement.width, h = canvasElement.height;
        canvasCtx.lineWidth = 3;
        for (let i = 1; i < motionHistory.length; i++) {
            const a = motionHistory[i - 1], b = motionHistory[i];
            canvasCtx.strokeStyle = `rgba(250,204,21,${(0.15 + 0.7 * i / motionHistory.length).toFixed(2)})`;
            canvasCtx.beginPath();
            canvasCtx.moveTo(a.x * w, a.y * h);
            canvasCtx.lineTo(b.x * w, b.y * h);
            canvasCtx.stroke();
        }
    }

    // ---- Yo‘naltirilgan jarayon (kalibrlash / shaxsiy ishora yozish) ----
    function startGuided(kind, phases, onFinish) {
        if (guided) return false;
        const total = phases.reduce((s, p) => s + p.prepMs + p.collectMs, 0);
        guided = {
            kind, phases, idx: 0, phaseStart: performance.now(), samples: [], results: [], onFinish,
            watchdog: setTimeout(() => cancelGuided("Kamera kadr bermadi. Qayta urinib ko‘ring."), total + 5000)
        };
        byId("calBtn")?.classList.add("busy");
        return true;
    }

    function cancelGuided(msg) {
        if (!guided) return;
        clearTimeout(guided.watchdog);
        guided = null;
        byId("calBtn")?.classList.remove("busy");
        if (msg) setBadge("", msg);
    }

    function guidedTick(hands, now = performance.now()) {
        const g = guided;
        if (!g) return;
        const ph = g.phases[g.idx];
        const el = now - g.phaseStart;
        if (el < ph.prepMs) {
            setBadge("", `${ph.label} — ${Math.ceil((ph.prepMs - el) / 1000)}`);
            return;
        }
        const col = el - ph.prepMs;
        if (col < ph.collectMs) {
            if (hands.length === 1) { const s = ph.sample(hands[0]); if (s) g.samples.push(s); }
            setBadge("", `${ph.label} — ushlab turing (${Math.max(1, Math.ceil((ph.collectMs - col) / 1000))})`);
            return;
        }
        g.results.push(g.samples);
        g.samples = [];
        g.idx++;
        g.phaseStart = now;
        if (g.idx >= g.phases.length) {
            clearTimeout(g.watchdog);
            guided = null;
            byId("calBtn")?.classList.remove("busy");
            g.onFinish(g.results);
        }
    }

    // ---- Kalibrlash ("Mening qo‘lim") ----
    function handFeatures(lm) {
        const h = analyzeHand(lm);
        return {
            f: [fingerMetrics(lm, 5, 6, 7, 8), fingerMetrics(lm, 9, 10, 11, 12), fingerMetrics(lm, 13, 14, 15, 16), fingerMetrics(lm, 17, 18, 19, 20)],
            thumb: h.thumbAway
        };
    }

    function computeCalibration(res) {
        const [open, fist, up] = res;
        if (!open || !fist || !up || open.length < 15 || fist.length < 15 || up.length < 15) {
            return { ok: false, error: "Qo‘l aniq ko‘rinmadi. Yaxshi yorug‘likda, qo‘lni to‘liq kadrda ushlab qayta urinib ko‘ring." };
        }
        const flat = (arr, key) => arr.flatMap(s => s.f.map(m => m[key]));
        const oS = pctile(flat(open, "straight"), 0.2), oR = pctile(flat(open, "ratio"), 0.2);
        const cS = pctile(flat(fist, "straight"), 0.8), cR = pctile(flat(fist, "ratio"), 0.8);
        const tF = pctile(fist.map(s => s.thumb), 0.5), tU = pctile(up.map(s => s.thumb), 0.5);
        if (oS - cS < 30 || oR - cR < 0.3 || tU - tF < 0.1) {
            return { ok: false, error: "Ochiq kaft, musht va bosh barmoq orasidagi farq yetarli emas. Ishoralarni aniqroq ko‘rsating." };
        }
        return {
            ok: true,
            cal: {
                extStraight: clampNum(cS + 0.7 * (oS - cS), 125, 170),
                curlStraight: clampNum(cS + 0.35 * (oS - cS), 95, 140),
                extRatio: clampNum(cR + 0.7 * (oR - cR), 1.3, 1.9),
                curlRatio: clampNum(cR + 0.35 * (oR - cR), 1.1, 1.5),
                thumbAway: clampNum(tF + 0.5 * (tU - tF), 0.4, 0.85)
            }
        };
    }

    function startCalibration() {
        if (guided) return;
        if (!currentStream) { setBadge("", "Avval kamerani yoqing"); return; }
        const phases = [
            { label: "1/3 Ochiq kaft: barcha barmoqlarni yoying", prepMs: 1500, collectMs: 2000, sample: handFeatures },
            { label: "2/3 Musht: barmoqlarni mahkam yuming", prepMs: 1500, collectMs: 2000, sample: handFeatures },
            { label: "3/3 Bosh barmoq yuqoriga, qolgan barmoqlar musht", prepMs: 1500, collectMs: 2000, sample: handFeatures }
        ];
        startGuided("calibration", phases, (res) => {
            const r = computeCalibration(res);
            if (!r.ok) { setBadge("", r.error); return; }
            CAL = { ...CAL_DEFAULT, ...r.cal };
            calibrated = true;
            try { localStorage.setItem("sado_cal", JSON.stringify(CAL)); } catch (_) {}
            resetGestureState();
            updateCalLabel();
            setBadge("", "Qo‘lingiz sozlandi. Ishoralar endi sizga moslab taniladi");
        });
    }

    function resetCalibration() {
        CAL = { ...CAL_DEFAULT };
        calibrated = false;
        try { localStorage.removeItem("sado_cal"); } catch (_) {}
        resetGestureState();
        updateCalLabel();
        setBadge("", "Standart sozlamalar tiklandi");
    }

    function updateCalLabel() {
        const s = byId("calState");
        if (s) s.textContent = calibrated ? "sozlangan" : "standart";
        const r = byId("calResetBtn");
        if (r) r.hidden = !calibrated;
    }

    function loadCal() {
        try {
            const c = JSON.parse(localStorage.getItem("sado_cal") || "null");
            if (c && typeof c.extStraight === "number" && typeof c.thumbAway === "number") {
                CAL = { ...CAL_DEFAULT, ...c };
                calibrated = true;
            }
        } catch (_) {}
    }

    // ---- Shaxsiy ishoralar ----
    function handDescriptor(lm) {
        const w = lm[0];
        const s = Math.max(D3(lm[0], lm[9]), 0.001);
        const v = [];
        for (const p of lm) v.push((p.x - w.x) / s, (p.y - w.y) / s, 0.5 * ((p.z || 0) - (w.z || 0)) / s);
        return v;
    }

    function descDist(a, b) {
        let sum = 0;
        for (let i = 0; i < a.length; i++) { const d = a[i] - b[i]; sum += d * d; }
        return Math.sqrt(sum / (a.length / 3));
    }

    function buildCustomSign(word, vecs) {
        if (!vecs || vecs.length < 10) return null;
        const avg = new Array(vecs[0].length).fill(0);
        vecs.forEach(v => v.forEach((x, i) => { avg[i] += x / vecs.length; }));
        const spread = mean(vecs.map(v => descDist(v, avg)));
        return { word, vec: avg.map(x => +x.toFixed(4)), thr: +clampNum(spread * 2.5 + 0.12, 0.25, 0.5).toFixed(3) };
    }

    function matchCustomSign(lm) {
        if (!CUSTOM_SIGNS.length) return "";
        const v = handDescriptor(lm);
        let best = "", bestRatio = Infinity, secondRatio=Infinity;
        for (const s of CUSTOM_SIGNS) {
            const ratio = descDist(v, s.vec) / s.thr;
            if(!Number.isFinite(ratio))continue;
            if(ratio<bestRatio){secondRatio=bestRatio;best=s.word;bestRatio=ratio;}else if(ratio<secondRatio){secondRatio=ratio;}
        }
        return bestRatio<.8&&secondRatio-bestRatio>.15?best:"";
    }

    const cleanCustomWord = (raw) => String(raw || "").replace(/[<>&"`]/g, "").replace(/\s+/g, " ").trim().slice(0, 40);

    function saveCustomSigns() { try { if(byId("customSignPersist")?.checked){localStorage.setItem("sado_custom_signs",JSON.stringify(CUSTOM_SIGNS));localStorage.setItem("sado_custom_signs_consent","yes");}else{localStorage.removeItem("sado_custom_signs");localStorage.removeItem("sado_custom_signs_consent");} } catch (_) {} }

    function loadCustomSigns() {
        try {
            const stored=localStorage.getItem("sado_custom_signs");const consent=localStorage.getItem("sado_custom_signs_consent")==="yes";
            // Preserve legacy samples; the user can revoke persistence explicitly.
            if(byId("customSignPersist"))byId("customSignPersist").checked=consent||!!stored;
            const arr=JSON.parse(stored||"[]");
            if (Array.isArray(arr)) CUSTOM_SIGNS = arr.filter(s => s && typeof s.word === "string" && s.word.trim().length>0&&s.word.length<=40&&Array.isArray(s.vec) && s.vec.length === 63 && s.vec.every(v=>Number.isFinite(v)&&Math.abs(v)<=100)&&Number.isFinite(s.thr)&&s.thr>=.25&&s.thr<=.5).slice(0,20);
        } catch (_) {}
    }

    function startCustomSign() {
        if (guided) return;
        if (!currentStream) { setBadge("", "Avval kamerani yoqing"); return; }
        if (CUSTOM_SIGNS.length >= 20) { alert("Eng ko‘pi bilan 20 ta shaxsiy ishora saqlash mumkin."); return; }
        const word = cleanCustomWord(window.prompt("Bu ishora qaysi so‘z yoki iborani bildirsin?\n(masalan: Choy ichamiz)"));
        if (!word) return;
        startGuided("custom", [
            { label: `“${word}”: qo‘lni kerakli holatga keltiring`, prepMs: 3000, collectMs: 1500, sample: handDescriptor }
        ], (res) => {
            const sign = buildCustomSign(word, res[0]);
            if (!sign) { setBadge("", "Qo‘l aniq ko‘rinmadi. Qayta urinib ko‘ring."); return; }
            CUSTOM_SIGNS = CUSTOM_SIGNS.filter(s => s.word !== word);
            CUSTOM_SIGNS.push(sign);
            saveCustomSigns();
            renderSignGuide();
            setBadge("", `Saqlandi: “${word}” ishorasi. Endi uni kameraga ko‘rsatib ishlating`);
        });
    }

    function deleteCustomSign(word) {
        CUSTOM_SIGNS = CUSTOM_SIGNS.filter(s => s.word !== word);
        saveCustomSigns();
        renderSignGuide();
    }

    function customSignItems() {
        return CUSTOM_SIGNS.map(s => ({
            sticker: "", word: s.word, desc: "Sizning shaxsiy ishorangiz.",
            handRule: "Qo‘l: siz saqlagan holat", isContextSpecial: false, custom: true
        }));
    }

    // =====================================================================
    //  2) So‘zlar zanjirini tahrirlash
    // =====================================================================
    let selectedWordIdx = -1;
    let renderedWordCount = 0;

    function escHtml(s) {
        return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    }

    function renderWordsBuffer() {
        byId("studioSignCount").textContent=collectedWords.length+" ta";
        if (!collectedWords.length) {
            selectedWordIdx = -1;
            renderedWordCount = 0;
            wordsBufferEl.textContent = "Hali kameraga qo‘l ishorasi ko‘rsatilmadi...";
            return;
        }
        if (selectedWordIdx >= collectedWords.length) selectedWordIdx = -1;
        wordsBufferEl.innerHTML = collectedWords.map((w, i) => {
            const sel = i === selectedWordIdx;
            const arrow = i < collectedWords.length - 1 ? `<span class="token-sep">→</span>` : "";
            const tools = sel
                ? `<span class="token-tools">` +
                  `<button type="button" data-act="left" title="Chapga surish" aria-label="Chapga surish"${i === 0 ? " disabled" : ""}>◀</button>` +
                  `<button type="button" data-act="right" title="O‘ngga surish" aria-label="O‘ngga surish"${i === collectedWords.length - 1 ? " disabled" : ""}>▶</button>` +
                  `<button type="button" data-act="edit" title="So‘zni o‘zgartirish" aria-label="So‘zni o‘zgartirish">✏️</button>` +
                  `<button type="button" data-act="del" title="O‘chirish" aria-label="O‘chirish">✕</button></span>`
                : "";
            const pop = i >= renderedWordCount && collectedWords.length > renderedWordCount;   // yangi qo‘shilgan so‘z
            return `<span class="token-pill${sel ? " selected" : ""}${pop ? " pop" : ""}"><button type="button" class="token-word" data-idx="${i}" aria-pressed="${sel}">${escHtml(w)}</button>${tools}</span>${arrow}`;
        }).join("");
        renderedWordCount = collectedWords.length;
    }

    function editWord(act, idx) {
        if (idx < 0 || idx >= collectedWords.length) return; invalidateDraft();
        if (act === "left" && idx > 0) {
            [collectedWords[idx - 1], collectedWords[idx]] = [collectedWords[idx], collectedWords[idx - 1]];
            selectedWordIdx = idx - 1;
        } else if (act === "right" && idx < collectedWords.length - 1) {
            [collectedWords[idx + 1], collectedWords[idx]] = [collectedWords[idx], collectedWords[idx + 1]];
            selectedWordIdx = idx + 1;
        } else if (act === "del") {
            collectedWords.splice(idx, 1);
            selectedWordIdx = -1;
        } else if (act === "edit") {
            const nw = cleanCustomWord(window.prompt("So‘zni o‘zgartiring:", collectedWords[idx]));
            if (nw) collectedWords[idx] = nw;
        }
        renderWordsBuffer();
        const keep = wordsBufferEl.querySelector(`.token-word[data-idx="${selectedWordIdx}"]`);
        if (keep) keep.focus();
    }

    wordsBufferEl.addEventListener("click", (e) => {
        const actBtn = e.target.closest("[data-act]");
        if (actBtn) { editWord(actBtn.dataset.act, selectedWordIdx); return; }
        const w = e.target.closest(".token-word");
        if (w) {
            const i = parseInt(w.dataset.idx, 10);
            selectedWordIdx = (selectedWordIdx === i) ? -1 : i;
            renderWordsBuffer();
            const keep = wordsBufferEl.querySelector(`.token-word[data-idx="${i}"]`);
            if (keep) keep.focus();
        }
    });
    wordsBufferEl.addEventListener("keydown", (e) => {
        const w = e.target.closest(".token-word");
        if (!w) return;
        const i = parseInt(w.dataset.idx, 10);
        if (e.key === "Delete" || e.key === "Backspace") { selectedWordIdx = i; editWord("del", i); e.preventDefault(); }
        else if (e.altKey && e.key === "ArrowLeft") { selectedWordIdx = i; editWord("left", i); e.preventDefault(); }
        else if (e.altKey && e.key === "ArrowRight") { selectedWordIdx = i; editWord("right", i); e.preventDefault(); }
    });

    // =====================================================================
    //  3) So‘z qo‘shilganda signal (tovush + yashil miltillash)
    // =====================================================================
    let signalOn = true;

    function playBeep() {
        try {
            const ctx = getAudioCtx();
            if (ctx.state === "suspended") ctx.resume();
            const t = ctx.currentTime;
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = "sine";
            o.frequency.setValueAtTime(660, t);
            o.frequency.exponentialRampToValueAtTime(990, t + 0.09);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(0.07, t + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
            o.connect(g).connect(ctx.destination);
            o.start(t);
            o.stop(t + 0.18);
        } catch (_) {}
    }

    function flashCamera() {
        const stage = document.querySelector(".camera-stage");
        if (!stage) return;
        stage.classList.remove("flash");
        void stage.offsetWidth;
        stage.classList.add("flash");
        setTimeout(() => stage.classList.remove("flash"), 650);
    }

    function onWordAdded() {
        flashCamera();
        if (signalOn) {
            playBeep();
            try { navigator.vibrate && navigator.vibrate(25); } catch (_) {}
        }
    }

    function updateSignalBtn() {
        const b = byId("signalBtn");
        if (b) { b.textContent = signalOn ? "🔔 Signal: yoqiq" : "🔕 Signal: o‘chiq"; b.setAttribute("aria-pressed", signalOn ? "true" : "false"); }
    }

    function toggleSignal() {
        signalOn = !signalOn;
        try { localStorage.setItem("sado_signal", signalOn ? "1" : "0"); } catch (_) {}
        updateSignalBtn();
        if (signalOn) playBeep();
    }

    // =====================================================================
    //  4) Muloqot tarixi va eksport
    // =====================================================================
    const convoLog = [];
    let historyDb=null,historyEpoch=0;
    function openHistory(){if(historyDb)return Promise.resolve(historyDb);return new Promise((resolve,reject)=>{const req=indexedDB.open("sado-private-history",1);req.onupgradeneeded=()=>req.result.createObjectStore("sessions");req.onsuccess=()=>{historyDb=req.result;resolve(historyDb)};req.onerror=()=>reject(req.error);});}
    async function persistHistory(){if(!byId("historyConsent").checked)return;const epoch=historyEpoch,snapshot=convoLog.map(e=>({...e,t:e.t.toISOString()}));try{const db=await openHistory();if(epoch!==historyEpoch||!byId("historyConsent").checked)return;const tx=db.transaction("sessions","readwrite");tx.objectStore("sessions").put(snapshot,"current");tx.onerror=()=>{byId("historyStatus").textContent="Tarix saqlanmadi.";};}catch{byId("historyStatus").textContent="Mahalliy saqlash ishlamadi.";}}
    async function changeHistory(){const epoch=++historyEpoch;try{const db=await openHistory();if(epoch!==historyEpoch)return;if(!byId("historyConsent").checked){const tx=db.transaction("sessions","readwrite");tx.objectStore("sessions").delete("current");tx.oncomplete=()=>{byId("historyStatus").textContent="Qurilmadagi nusxa o‘chirildi.";};return;}const req=db.transaction("sessions").objectStore("sessions").get("current");req.onsuccess=()=>{if(epoch!==historyEpoch)return;const saved=Array.isArray(req.result)?req.result:[];if(!convoLog.length){for(const e of saved.slice(-500)){if(e&&typeof e.text==="string"&&Number.isFinite(Date.parse(e.t)))convoLog.push({...e,t:new Date(e.t)});}renderLog();}persistHistory();byId("historyStatus").textContent="Tarix shu qurilmada saqlanadi.";};}catch{byId("historyStatus").textContent="Saqlash mavjud emas.";}}
    const LOG_LABELS = { ishoralar: "Ishoralar", gap: "Siz (gap)", suhbatdosh: "Suhbatdosh", javob: "Siz (tezkor javob)" };

    const hhmmss = (d) => d.toTimeString().slice(0, 8);

    function logEvent(type, text) {
        const t = String(text || "").trim();
        if (!t) return;
        convoLog.push({ t: new Date(), type, text: t }); if(convoLog.length>500)convoLog.shift(); persistHistory();
        renderLog(true);
    }

    function logSentence(sentence, words) {
        logEvent("ishoralar", words.join(" → "));
        logEvent("gap", sentence);
    }

    function renderLog(animateLast = false) {
        const list = byId("logList");
        if (!list) return;
        byId("logCount").textContent = convoLog.length;
        list.textContent = "";
        if (!convoLog.length) {
            const empty = document.createElement("div");
            empty.className = "log-empty";
            empty.textContent = "Hali yozuv yo‘q. Gap tuzganingizda va suhbatdosh gapirganda bu yerga yoziladi.";
            list.appendChild(empty);
            return;
        }
        convoLog.forEach((e, idx) => {
            const row = document.createElement("div");
            row.className = "log-row log-" + e.type + (animateLast && idx === convoLog.length - 1 ? " new" : "");
            const time = document.createElement("span");
            time.className = "log-time";
            time.textContent = hhmmss(e.t);
            const who = document.createElement("span");
            who.className = "log-who";
            who.textContent = LOG_LABELS[e.type] || e.type;
            const txt = document.createElement("span");
            txt.className = "log-text";
            txt.textContent = e.text;
            row.append(time, who, txt);
            list.appendChild(row);
        });
        list.scrollTop = list.scrollHeight;
    }

    function logAsText() {
        const prof = AUDIENCE_PROFILES[currentAudienceKey];
        const head = [`SadoAI muloqot tarixi`, `Sana: ${new Date().toLocaleDateString("uz-UZ")}`, `Muhit: ${prof.name}`, ""];
        return head.concat(convoLog.map(e => `[${hhmmss(e.t)}] ${LOG_LABELS[e.type] || e.type}: ${e.text}`)).join("\n") + "\n";
    }

    async function copyLog() {
        const txt = logAsText();
        const status = byId("logStatus");
        try {
            await navigator.clipboard.writeText(txt);
        } catch (_) {
            const ta = document.createElement("textarea");
            ta.value = txt;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand("copy"); } catch (_) {}
            ta.remove();
        }
        if (status) { status.textContent = "Nusxalandi"; setTimeout(() => { status.textContent = ""; }, 2000); }
    }

    function downloadLog() {
        const blob = new Blob([logAsText()], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        const d = new Date();
        const pad = (n) => String(n).padStart(2, "0");
        a.href = url;
        a.download = `sadoai-muloqot-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}.txt`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function clearLog() {
        if (!convoLog.length || !window.confirm("Suhbat tarixini o‘chirasizmi?")) return;
        convoLog.length = 0;
        persistHistory(); renderLog();
    }

    // =====================================================================
    //  5) Suhbatdosh gapiga tezkor javob variantlari
    // =====================================================================
    let quickToken = 0;

    function offlineQuickReplies(text, audKey) {
        const t = String(text).toLowerCase().replace(/[‘’ʻʼ`´]/g, "'");
        const has = (...ws) => ws.some(w => t.includes(w));
        if (has("assalom", "salom")) return ["Assalomu alaykum!", "Salom, eshitaman.", "Yaxshimisiz?"];
        if (has("xayr", "ko'rishguncha", "hayr")) return ["Xayr, ko‘rishguncha!", "Rahmat, xayr.", "Sog‘ bo‘ling."];
        if (has("rahmat", "minnatdor")) return ["Arzimaydi.", "Marhamat.", "Sizga ham rahmat."];
        if (has("tushund")) return ["Ha, tushundim.", "Yo‘q, tushunmadim.", "Takrorlab bering, iltimos."];
        if (has("yordam")) return ["Ha, yordam kerak.", "Rahmat, o‘zim eplayman.", "Biroz kuting, iltimos."];
        if (has("og'ri", "dori", "shifokor", "kasal", "doktor")) return ["Og‘riyapti, yordam bering.", "Dorini qachon ichaman?", "Yaxshiroq, rahmat."];
        if (has("qayer")) return ["Bilmayman, aniqlashtiraman.", "Shu yerda.", "Qaysi joyni aytyapsiz?"];
        if (has("qachon", "soat", "necha", "vaqt")) return ["Hozir.", "Keyinroq aytaman.", "Qaysi vaqt qulay?"];
        if (has("nima", "nega", "nimaga", "qanday", "kim", "qaysi")) return ["Tushuntirib bering, iltimos.", "Bir daqiqa, o‘ylab ko‘ray.", "Aniqroq ayting, iltimos."];
        if (t.includes("?") || has("mi ", "mi.")) return ["Ha.", "Yo‘q.", "Bilmayman, aniqlashtiraman."];
        const byAud = {
            teaching: ["Tushundim, rahmat.", "Takrorlab bering, iltimos.", "Savolim bor."],
            hospital: ["Tushundim, rahmat.", "Sekinroq gapiring, iltimos.", "Og‘riyapti, yordam bering."],
            director: ["Tushundim, bajaraman.", "Aniqlashtirib bering, iltimos.", "Rahmat, qabul qildim."],
            meeting: ["Fikringizga qo‘shilaman.", "Aniqlashtirib bering, iltimos.", "Muhokama qilaylik."]
        };
        return byAud[audKey] || ["Tushundim, rahmat.", "Takrorlab bering, iltimos.", "Bir daqiqa kuting."];
    }

    function renderQuickReplies(replies, sourceText, warn) {
        const box = byId("quickReplies");
        if (!box) return;
        box.textContent = "";
        const title = document.createElement("div");
        title.className = "qr-title";
        title.textContent = "Tezkor javob variantlari (bosing, ovozda o‘qiladi)";
        box.appendChild(title);
        const wrap = document.createElement("div");
        wrap.className = "qr-list";
        replies.forEach((r, k) => {
            const b = document.createElement("button");
            b.style.setProperty("--k", k);
            b.type = "button";
            b.className = "qr-btn";
            b.textContent = r;
            b.addEventListener("click", () => useQuickReply(r, b));
            b.addEventListener("pointerenter", () => prefetchMuxSpeech(r));
            b.addEventListener("focus", () => prefetchMuxSpeech(r));
            wrap.appendChild(b);
        });
        box.appendChild(wrap);
        const src = document.createElement("div");
        src.className = "qr-source" + (warn ? " warn" : "");
        src.textContent = sourceText;
        box.appendChild(src);
    }

    function useQuickReply(text, btn) {
        document.querySelectorAll("#quickReplies .qr-btn.used").forEach(b => b.classList.remove("used"));
        if (btn) btn.classList.add("used");
        logEvent("javob", text);
        speakText(text);
    }

    async function suggestQuickReplies(text) {
        const box = byId("quickReplies");
        if (!box || !text) return;
        const token = ++quickToken;
        box.textContent = "";
        const wait = document.createElement("div");
        wait.className = "qr-title";
        wait.textContent = "Javob variantlari tayyorlanmoqda...";
        box.appendChild(wait);

        let replies = null, note = "";
        if (navigator.onLine !== false && byId("apiKey").value.trim()) {
            try {
                const prof = AUDIENCE_PROFILES[currentAudienceKey];
                const mine = lastSpokenSentence ? `Foydalanuvchining oxirgi gapi: "${lastSpokenSentence}".` : "";
                const prompt = `Sen "SadoAI" muloqot yordamchisisan. Foydalanuvchi qo'l ishoralari orqali muloqot qiladi va suhbatdosh nutqini matn ko'rinishida ko'radi.
Muhit: "${prof.name}" (${prof.phrase}).
Suhbatdosh hozir shunday dedi: "${text}".
${mine}
Foydalanuvchi nomidan aytiladigan 3 ta qisqa, tabiiy, o'zbekcha javob gapini taklif qil. Har biri 3-9 so'z, bir-biridan ma'nosi farq qilsin (rozi bo'lish, aniqlashtirish, rad etish yoki kechirim so'rash). Emoji ishlatma.
Javobni FAQAT JSON formatida qaytar: {"javoblar": ["...", "...", "..."]}`;
                const parsed = await geminiJSON([{ text: prompt }]);
                replies = (Array.isArray(parsed.javoblar) ? parsed.javoblar : [])
                    .map(r => stripEmoji(String(r)).trim()).filter(Boolean).slice(0, 3);
            } catch (e) {
                console.warn("Tezkor javob (AI):", e);
                note = geminiErrorText(e);
            }
        }
        if (token !== quickToken) return;
        if (replies && replies.length) renderQuickReplies(replies, "AI taklifi (Gemini)", false);
        else renderQuickReplies(offlineQuickReplies(text, currentAudienceKey),
            note ? `Mahalliy variantlar: ${note}` : "Mahalliy variantlar (oflayn rejim)", !!note);
    }

    // =====================================================================
    //  6) Onlayn / oflayn rejim ko‘rsatkichi
    // =====================================================================
    const svc = { mux: "unknown", gem: "unknown" };   // ok | fail | unknown

    function setSvc(name, state) {
        if (svc[name] !== state) { svc[name] = state; renderNetStatus(); }
    }

    function renderNetStatus() {
        const el = byId("netStatus");
        if (!el) return;
        const online = navigator.onLine !== false;
        let kind = "on", text = "Onlayn: Muxlisa ovozi va Gemini AI";
        if (!online) { kind = "off"; text = "Oflayn rejim: mahalliy lug‘at va brauzer ovozi ishlayapti"; }
        else if (!muxKey() && !byId("apiKey").value.trim()) { kind = "off"; text = "Mahalliy rejim: ishoralar lug‘ati va brauzer ovozi"; }
        else if (svc.mux === "fail" && svc.gem === "fail") { kind = "warn"; text = "Muxlisa va Gemini javob bermayapti: mahalliy rejim"; }
        else if (svc.gem === "fail") { kind = "warn"; text = "Gemini AI javob bermayapti: mahalliy gap tuzish ishlayapti"; }
        else if (svc.mux === "fail") { kind = "warn"; text = "Muxlisa ovozi ishlamayapti: brauzer ovozi ishlatilmoqda"; }
        el.className = "net-pill " + kind;
        el.querySelector(".ns-text").textContent = text;
    }

    window.addEventListener("online", () => { svc.mux = "unknown"; svc.gem = "unknown"; renderNetStatus(); });
    window.addEventListener("offline", renderNetStatus);

    // =====================================================================
    //  7) Ma'noli gap tuzish: Gemini so‘rovi va oflayn grammatik tuzuvchi
    // =====================================================================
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

    // Suhbatdoshning oxirgi gapi (2 daqiqa ichida): ishoralar ko‘pincha unga javob bo‘ladi
    function recentPartnerText() {
        for (let i = convoLog.length - 1; i >= 0; i--) {
            const e = convoLog[i];
            if (e.type === "suhbatdosh") return (Date.now() - e.t.getTime() < 120000) ? e.text : "";
        }
        return "";
    }

    function buildSentencePrompt(prof, words) {
        const partner = recentPartnerText();
        return `Sen "SadoAI" qo'l ishoralari (imo-ishora) tarjimonisan. Eshitish yoki nutq imkoniyati cheklangan odam kameraga qo'l ishoralarini ketma-ket ko'rsatdi. Har bir ishora faqat bitta kalit so'z (gloss), unda grammatik qo'shimchalar yo'q.

Muhit: "${prof.name}" (${prof.phrase}).
Ko'rsatilgan ishoralar (tartib bilan): ${words.map(w => `"${w}"`).join(" → ")}
${partner ? `Suhbatdosh hozirgina shunday dedi: "${partner}". Odatda ishoralar shunga javob bo'ladi.\n` : ""}
VAZIFA: shu ishoralardan odam aytmoqchi bo'lgan MA'NONI toping va uni o'zbek tilida so'zlashuvchi odam aytadigan tabiiy, mantiqan tugal gapga aylantiring.
Qoidalar:
1. Gap odamning o'z nomidan (birinchi shaxs) bo'lsin. So'zlarni shunchaki ketma-ket terib qo'yish mumkin emas.
2. Hamma ishoralar ma'nosini hisobga oling, hech birini tashlab ketmang. Zarur olmosh, qo'shimcha va bog'lovchilarni qo'shing, so'z tartibini o'zbek tiliga moslang (ega, to'ldiruvchi, kesim).
3. "A / B" ko'rinishidagi ishorada variantlardan shu muhitga va mazmunga mosini tanlang.
4. "Men" - gapiruvchining o'zi, "Sen / Siz" - suhbatdosh. "Yo'q" yoki "Ha" keyingi ma'noni inkor yoki tasdiq qiladi (masalan "Yo'q" + "Tushundim" = men tushunmadim).
5. Ishorada yo'q yangi ma'lumot, ism, raqam yoki fakt o'ylab topmang.
6. Muhitga mos muloyim uslub; 1-2 qisqa gap, jami 20 so'zdan oshmasin.
7. Emoji, qavs va tirnoq ishlatmang.

Misollar:
["Men","Suv / Ichmoq"] -> "Men suv ichmoqchiman."
["Iltimos","Yordam bering"] -> "Iltimos, menga yordam bering."
["Salom","Men","Ona","Qayerda?"] -> "Assalomu alaykum, mening onam qayerda?"
["Yo'q","Tushundim"] -> "Kechirasiz, men tushunmadim."
["Men","Isitma / Og'riq","Dori / Muolaja"] -> "Menda isitma va og'riq bor, menga dori kerak."
["Savol bor","Tushuntirib bering"] -> "Menda savol bor, iltimos, mavzuni tushuntirib bering."
["Hisobot / Natija","Muddat / Vaqtida","Rahmat"] -> "Hisobot o'z vaqtida tayyor bo'ldi, e'tiboringiz uchun rahmat."

Javobni FAQAT JSON formatida qaytar:
{"gap": "tayyor o'zbekcha gap"}`;
    }

    // ---- Oflayn tuzuvchi: asosiy lug‘at uchun grammatik qoidalar ----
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

    function composeOfflineSentence(words, audKey) {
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
        if (rest.length) out.push(buildContextPhrases(rest, audKey).sentence);
        if (has("sorry") && !core && !rest.length) out.push("Kechirasiz.");
        if (has("thanks")) out.push(core || rest.length ? "Rahmat!" : "Katta rahmat!");
        if (has("bye")) out.push("Xayr, ko'rishguncha!");
        if (please && !out.length) out.push("Iltimos.");
        if (!out.length) out.push(buildContextPhrases(words, audKey).sentence);

        return {
            sentence: polishSentence(out.join(" ")).replace(/!\.$/, "!"),
            explanation: `[${words.join(" → ")}] qo‘l ishoralari grammatik qoidalar asosida ma’noli gapga bog‘landi (oflayn rejim).`
        };
    }

    function buildOfflineAudienceSentence(words, audKey) {
        return composeOfflineSentence(words, audKey);
    }

    // ---- ishga tushirish ----
    loadCal();
    loadCustomSigns();
    byId("customSignPersist")?.addEventListener("change",saveCustomSigns);
    byId("recognitionSource")?.addEventListener("change",()=>{window.SadoSequenceStudio?.interrupt?.();window.SadoUzSLR?.stop("Tanish manbasi o‘zgardi.");recognitionOwner="none";recognitionArbiter?.reset();clearVisionCandidate();autoStaticLatched=true;autoNeutralSince=0;});
    try { signalOn = localStorage.getItem("sado_signal") !== "0"; } catch (_) {}
    byId("signGuideList").addEventListener("click", (e) => {
        const b = e.target.closest("[data-del]");
        if (b) deleteCustomSign(b.dataset.del);
    });
    updateCalLabel();
    updateSignalBtn();
    renderNetStatus();
    renderLog();

    // =====================================================================
    //  8) Kirish ekrani, menyu (☰) va bo‘limlar
    // =====================================================================
    const VIEWS = ["main", "tts", "stt", "library"];
    let currentView = "main";
    let appStarted = false;
    const TTS_MAX = 600;

    // ---- menyu ----
    function syncCommandSelection(name) {
        const nav=document.querySelector(".command-nav");
        const index=["main","tts","stt","library"].indexOf(name);
        if(nav&&index>=0)nav.dataset.activeIndex=String(index);
    }
    // Scroll state changes paint only: no layout jumps or continuous animation.
    let commandScrollPending = false;
    window.addEventListener("scroll", () => {
        if(commandScrollPending) return;
        commandScrollPending=true;
        requestAnimationFrame(()=>{commandScrollPending=false;byId("commandBar").classList.toggle("is-scrolled",window.scrollY>18);});
    }, {passive:true});
    // ---- kamera: faqat "Qo‘l ishoralari" bo‘limida ishlaydi ----
    function pauseCamera() {
        setCandidate(""); cameraRequest++;cameraOpening=false;streamMuted=false;cameraCloudAbort?.abort();cameraOpenController?.abort();cameraOpenController=null;
        if (typeof cancelGuided === "function") cancelGuided("");
        if (aiLoopInterval) { aiLoopInterval.stop(); aiLoopInterval = null; }
        if (currentStream) { currentStream.getTracks().forEach(t => t.stop()); currentStream = null; }
        videoElement.srcObject = null;
        if(videoRaf){cancelAnimationFrame(videoRaf);videoRaf=0;}
        canvasCtx.clearRect(0,0,canvasElement.width,canvasElement.height);
        document.querySelector(".camera-stage")?.classList.remove("live", "has-hand");
        document.querySelector(".studio-camera").dataset.cameraState="paused";
        byId("studioCameraState").textContent="Kamera o‘chiq";
        byId("studioCameraHint").textContent="Kamerani yoqib davom eting";
        byId("cameraFallback").hidden=false;
        clearVision();
    }

    function resumeCamera() {
        if (appStarted && !currentStream && !cameraOpening && currentView==="main" && !document.hidden && byId("audienceModal").classList.contains("hidden")) initCamera();
    }

    // ---- almashish (perexod) animatsiyalari: View Transitions API, qo‘llanmasa oddiy animatsiyaga o‘tadi ----
    let lastPointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let lastWasKeyboard = false;
    window.addEventListener("pointerdown", (e) => { lastPointer = { x: e.clientX, y: e.clientY }; lastWasKeyboard = false; }, true);
    window.addEventListener("keydown", () => { lastWasKeyboard = true; }, true);

    const prefersReducedMotion = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    // Almashish qayerdan boshlanadi: bosilgan joy (klaviaturada: fokusdagi element)
    function pickOrigin() {
        if (lastWasKeyboard && document.activeElement && document.activeElement !== document.body) {
            const r = document.activeElement.getBoundingClientRect();
            return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        }
        return { ...lastPointer };
    }

    // Yangi ko‘rinish bosilgan joydan doira bo‘lib yoyiladi, eskisi esa biroz kichrayib xiralashadi
    function transitionTo(update, origin) {
        if (!appStarted || !document.startViewTransition || prefersReducedMotion()) { update(); return; }
        const o = origin || pickOrigin();
        const radius = Math.hypot(Math.max(o.x, window.innerWidth - o.x), Math.max(o.y, window.innerHeight - o.y));
        let vt;
        try { vt = document.startViewTransition(() => { update(); }); } catch (_) { update(); return; }
        vt.ready.then(() => {
            document.documentElement.animate(
                { clipPath: [`circle(0px at ${o.x}px ${o.y}px)`, `circle(${radius}px at ${o.x}px ${o.y}px)`] },
                { duration: 720, easing: "cubic-bezier(0.2, 0.75, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
            );
        }).catch(() => {});
    }

    // Yengil almashish: yumshoq o‘zaro so‘nish (masalan, kutubxona filtrlari)
    function transitionLight(update) {
        if (!appStarted || !document.startViewTransition || prefersReducedMotion()) { update(); return; }
        const root = document.documentElement;
        root.classList.add("vt-light");
        let vt;
        try { vt = document.startViewTransition(() => { update(); }); } catch (_) { root.classList.remove("vt-light"); update(); return; }
        vt.finished.finally(() => root.classList.remove("vt-light"));
    }

    // Context match cut: retain the selected card's actual geometry and illustration.
    let contextSelecting=false;
    function selectAudience(key) {
        const modal=byId("audienceModal");
        if(contextSelecting || !Object.hasOwn(AUDIENCE_PROFILES,key) || modal.classList.contains("hidden") || modal.inert)return;
        const card=modal.querySelector('[data-audience="'+key+'"]');
        const media=window.matchMedia("(prefers-reduced-motion: reduce)");
        const shell=document.querySelector(".app-shell");
        if(!card || media.matches || modal.dataset.contextMotion==="paused" || typeof card.animate!=="function"){
            selectAudienceCore(key);return;
        }
        const art=card.querySelector(".context-art");
        if(!art){selectAudienceCore(key);return;}
        contextSelecting=true;
        const source=card.getBoundingClientRect(), iconSource=art.getBoundingClientRect();
        const titleEl=card.querySelector(".aud-info strong"),titleRect=titleEl.getBoundingClientRect(),titleStyle=getComputedStyle(titleEl),cardStyle=getComputedStyle(card);
        const color=getComputedStyle(card).getPropertyValue("--context-accent").trim()||"#85e2f0";
        const layer=document.createElement("div");
        layer.className="sado-context-handoff";
        layer.setAttribute("aria-hidden","true");
        layer.style.setProperty("--handoff-accent",color);
        const veil=document.createElement("div");veil.className="handoff-veil";
        const plate=document.createElement("div");plate.className="handoff-plate";
        const icon=art.cloneNode(true);icon.removeAttribute("class");icon.classList.add("handoff-icon");
        const label=document.createElement("div");label.className="handoff-label";label.textContent=titleEl.textContent;
        const assignBox=(el,r)=>Object.assign(el.style,{left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px"});
        assignBox(plate,source);assignBox(icon,iconSource);
        assignBox(label,titleRect);
        Object.assign(label.style,{fontSize:titleStyle.fontSize,fontWeight:titleStyle.fontWeight,lineHeight:titleStyle.lineHeight,letterSpacing:titleStyle.letterSpacing});
        Object.assign(plate.style,{background:cardStyle.background,borderColor:cardStyle.borderTopColor,borderRadius:cardStyle.borderRadius});
        const route=document.createElementNS("http://www.w3.org/2000/svg","svg");
        route.setAttribute("class","handoff-route");route.setAttribute("viewBox","0 0 "+innerWidth+" "+innerHeight);
        const routePath=document.createElementNS(route.namespaceURI,"path");routePath.setAttribute("pathLength","100");route.appendChild(routePath);
        layer.append(veil,route,plate,icon,label);document.body.appendChild(layer);
        modal.classList.add("context-departing");card.classList.add("context-selected");modal.inert=true;
        let committed=false,finished=false,timer,swapTimer;
        const animations=[];
        function play(el,frames,options){const animation=el.animate(frames,options);animations.push(animation);return animation;}
        function commit(){
            if(committed)return;committed=true;
            selectAudienceCore(key,true);
            shell.classList.add("context-entering");
        }
        function finish(){
            if(finished)return;finished=true;
            clearTimeout(timer);clearTimeout(swapTimer);
            window.removeEventListener("resize",finish);media.removeEventListener("change",motionChange);
            document.removeEventListener("visibilitychange",visibilityChange);
            try{commit();}finally{
                animations.forEach(a=>a.cancel());
                layer.remove();modal.classList.remove("context-departing");card.classList.remove("context-selected");
                modal.inert=false;shell.classList.remove("context-entering");shell.inert=false;
                contextSelecting=false;
            }
            byId("view-"+currentView).focus({preventScroll:true});
            onAudienceChosen();
        }
        function motionChange(e){if(e.matches)finish();}
        function visibilityChange(){if(document.hidden)finish();}
        window.addEventListener("resize",finish,{once:true});
        media.addEventListener("change",motionChange);
        document.addEventListener("visibilitychange",visibilityChange);
        try{
            play(veil,[{opacity:0},{opacity:.94}],{duration:260,easing:"ease-in-out",fill:"both"});
            play(plate,[{opacity:0,transform:"scale(.99)"},{opacity:1,transform:"scale(1.025)"}],{duration:250,easing:"cubic-bezier(.2,.8,.2,1)",fill:"both"});
            play(icon,[{opacity:1,transform:"none"},{opacity:1,transform:"scale(1.06)"}],{duration:250,easing:"ease-out",fill:"both"});
            play(label,[{opacity:1},{opacity:0,transform:"translateY(-9px)"}],{duration:260,fill:"both"});
            swapTimer=setTimeout(()=>{
                if(finished)return;
                try{
                    commit();
                    const chip=byId("commandContext").getBoundingClientRect();
                    const target=byId("commandContext").querySelector("svg:first-child").getBoundingClientRect();
                    if(!chip.width||!target.width){finish();return;}
                    const sx=iconSource.left+iconSource.width/2,sy=iconSource.top+iconSource.height/2,ex=target.left+target.width/2,ey=target.top+target.height/2;
                    const bend=Math.max(20,Math.min(110,Math.abs(sy-ey)*.24));
                    const c1x=sx+(ex-sx)*.12,c1y=sy-bend,c2x=ex-(ex-sx)*.10,c2y=ey+bend;
                    routePath.setAttribute("d","M"+sx+" "+sy+" C"+c1x+" "+c1y+" "+c2x+" "+c2y+" "+ex+" "+ey);
                    play(routePath,[{strokeDashoffset:100,opacity:0},{strokeDashoffset:86,opacity:.65,offset:.20},{strokeDashoffset:18,opacity:.42,offset:.82},{strokeDashoffset:0,opacity:0}],{duration:730,easing:"cubic-bezier(.24,.75,.18,1)",fill:"both"});
                    const morph=(from,to)=>"translate("+(to.left+to.width/2-from.left-from.width/2)+"px,"+(to.top+to.height/2-from.top-from.height/2)+"px) scale("+to.width/from.width+","+to.height/from.height+")";
                    play(plate,[{opacity:1,transform:"scale(1.025)",borderRadius:"22px"},{opacity:.95,transform:morph(source,chip),borderRadius:"30px",offset:.8},{opacity:0,transform:morph(source,chip),borderRadius:"30px"}],{duration:730,easing:"cubic-bezier(.24,.75,.18,1)",fill:"both"});
                    const flight=Array.from({length:25},(_,i)=>{
                        const t=i/24,u=1-t;
                        const x=u*u*u*sx+3*u*u*t*c1x+3*u*t*t*c2x+t*t*t*ex;
                        const y=u*u*u*sy+3*u*u*t*c1y+3*u*t*t*c2y+t*t*t*ey;
                        const scaleX=1.06+(target.width/iconSource.width-1.06)*t;
                        const scaleY=1.06+(target.height/iconSource.height-1.06)*t;
                        return {offset:t,opacity:t<.82?1:Math.max(0,(1-t)/.18),transform:"translate("+(x-sx)+"px,"+(y-sy)+"px) scale("+scaleX+","+scaleY+")"};
                    });
                    play(icon,flight,{duration:730,easing:"cubic-bezier(.24,.75,.18,1)",fill:"both"});
                    play(veil,[{opacity:1},{opacity:.22,offset:.55},{opacity:0}],{duration:730,easing:"ease-out",fill:"both"});
                    // The real context control becomes visible under the arriving illustration.
                    const chipIcon=byId("commandContext").querySelector("svg:first-child");
                    play(chipIcon,[{opacity:0},{opacity:0,offset:.72},{opacity:1}],{duration:730,fill:"both"});
                }catch(_){finish();}
            },260);
            timer=setTimeout(finish,1020);
        }catch(_){finish();}
    }
    function setListTab(tab, btnEl) { transitionLight(() => setListTabCore(tab, btnEl)); }

    // ---- bo‘limlar ----
    function showView(name) {
        if (!VIEWS.includes(name)) return;
        const origin = pickOrigin();
        const apply = () => {

        if (currentView === "stt" && name !== "stt") {
            if (micState === "opening" || micState === "rec") {
                micRequest++;
                stopRecording();
                setMicState("idle");
            }
            if (browserRec) browserRec.stop();
        }
        if (currentView === "main" && name !== "main") pauseCamera();
        currentView = name;
        VIEWS.forEach(v => { byId("view-" + v).hidden = (v !== name); });
        byId("commandCurrent").textContent = ({main:"Qo‘l ishoralari",tts:"Matndan ovozga",stt:"Ovozdan matnga",library:"Ishoralar kutubxonasi"})[name];
        document.querySelectorAll(".command-tab[data-view]").forEach(b => {
            const on = b.dataset.view === name;
            b.classList.toggle("active", on);
            if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
        });
        syncCommandSelection(name);
        if (name === "library") renderSignGuide();        // kutubxona faqat ochilganda tuziladi
        if (name === "main") resumeCamera();
        window.scrollTo({ top: 0 });
        const v = byId("view-" + name);
        if (v) { replayAnim(v, "enter", 650); v.focus({ preventScroll: true }); }
        };
        apply();
    }

    // ---- kirish ekrani ----
    // Kirish ekrani effektlari: ovoz chiziqlari, yulduzchalar va sichqoncha/barmoq ortidan siljish
    // Welcome is rendered by React; the legacy runtime owns the existing workspace only.
    // An actual spatial handoff: sample the welcome waveform and the real destination cards.
    // Canvas exists only for the duration of entry, and never owns interaction or accessibility.
    function createEntrySignal(intro, modal) {
        const canvas=document.createElement("canvas");
        canvas.className="sado-entry-signal";
        canvas.setAttribute("aria-hidden","true");
        const ctx=canvas.getContext("2d");
        if(!ctx)return null;
        const w=window.innerWidth,h=window.innerHeight;
        const dpr=Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(2400000/Math.max(1,w*h)));
        canvas.width=Math.max(1,Math.round(w*dpr));canvas.height=Math.max(1,Math.round(h*dpr));
        ctx.setTransform(dpr,0,0,dpr,0,0);
        const box=el=>el.getBoundingClientRect();
        const eq=box(intro.querySelector(".eq"));
        const logo=intro.querySelector("#welcome-title"),brand=modal.querySelector(".context-brand");
        const cards=Array.from(modal.querySelectorAll(".audience-option")).map(el=>({rect:box(el),key:el.dataset.audience,art:box(el.querySelector(".context-art"))}));
        if(!cards.length)return null;
        const ox=eq.left+eq.width/2,oy=eq.top+eq.height/2;
        const clamp=x=>Math.max(0,Math.min(1,x));
        const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
        const mix=(a,b,t)=>a+(b-a)*t;
        const palette=[[112,184,255],[103,226,246],[122,237,205],[171,177,255]];
        // Shared-element match cut: the actual wordmark travels into the onboarding header.
        let flight=null,flightAnimation=null;
        if(logo&&brand&&typeof logo.animate==="function"){
            const src=box(logo),dst=box(brand),font=getComputedStyle(logo);
            if(src.width&&src.height&&dst.width&&dst.height){
                flight=document.createElement("div");flight.className="sado-brand-flight";
                flight.setAttribute("aria-hidden","true");
                const s=document.createElement("span"),ai=document.createElement("span");
                s.textContent="Sado";ai.textContent="AI";ai.className="sado-flight-ai";flight.append(s,ai);
                Object.assign(flight.style,{left:src.left+"px",top:src.top+"px",width:src.width+"px",height:src.height+"px",fontFamily:font.fontFamily,fontSize:font.fontSize,fontWeight:font.fontWeight,letterSpacing:font.letterSpacing,lineHeight:font.lineHeight});
                const dx=dst.left+dst.width/2-src.left-src.width/2;
                const dy=dst.top+dst.height/2-src.top-src.height/2;
                const scale=dst.width/src.width;
                document.body.appendChild(flight);
                flightAnimation=flight.animate([
                    {transform:"translate(0,0) scale(1)",opacity:1,offset:0},
                    {transform:"translate(0,0) scale(1)",opacity:1,offset:.09},
                    {transform:"translate("+dx+"px,"+dy+"px) scale("+scale+")",opacity:1,offset:.76},
                    {transform:"translate("+dx+"px,"+dy+"px) scale("+scale+")",opacity:0,offset:1}
                ],{duration:1120,easing:"cubic-bezier(.2,.7,.25,1)",fill:"both"});
                intro.classList.add("sado-flight-active");modal.classList.add("sado-flight-active");
            }
        }
        document.body.appendChild(canvas);
        const duration=1460;
        const routes=cards.map(({rect,key,art},k)=>{
            // Land on each illustration, never mirror screen-space coordinates.
            // Both control points lie between source and destination on X.
            const tx=art.left+art.width*.5,ty=art.top+art.height*.5;
            const dx=tx-ox,dy=ty-oy;
            const bend=Math.min(85,Math.abs(dx)*.22+Math.abs(dy)*.13);
            const arc=(k%2===0?-1:1)*bend;
            const c1={x:ox+dx*.25,y:oy+dy*.20+arc};
            const c2={x:ox+dx*.74,y:oy+dy*.83+arc*.35};
            return {rect,tx,ty,c1,c2,k,key};
        });
        // Inspectable geometry for regression checks (no personal data).
        canvas.dataset.routes=JSON.stringify(routes.map(r=>({key:r.key,x:r.tx,y:r.ty,sourceX:ox,c1x:r.c1.x,c2x:r.c2.x})));
        const point=(route,u,offset)=>{
            const v=1-u,spread=Math.sin(Math.PI*u)*offset;
            return {
                x:v*v*v*ox+3*v*v*u*route.c1.x+3*v*u*u*route.c2.x+u*u*u*route.tx,
                y:v*v*v*oy+3*v*v*u*route.c1.y+3*v*u*u*route.c2.y+u*u*u*route.ty+spread
            };
        };
        let frame=0,stopped=false,began=performance.now();
        function draw(now){
            if(stopped)return;
            const t=clamp((now-began)/duration);
            ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation="lighter";
            const charge=ease(t/.16)*(1-ease((t-.29)/.30));
            // A single continuous wave grows directly out of the existing equalizer.
            if(charge>.001){
                const spread=ease(t/.26),half=mix(eq.width*.5,w*.64,spread);
                for(let i=0;i<17;i++){
                    const u=(i-8)/8;
                    ctx.beginPath();
                    for(let p=0;p<=64;p++){
                        const q=p/64*2-1;
                        const y=oy+Math.sin(q*4.7-t*10)*(12+Math.min(h*.15,105)*spread)*Math.exp(-q*q*1.5)+u*(6+38*spread)*(1-q*q);
                        const x=ox+half*q;
                        p?ctx.lineTo(x,y):ctx.moveTo(x,y);
                    }
                    const g=ctx.createLinearGradient(ox-half,0,ox+half,0);
                    const alpha=charge*(.18+.52*(1-Math.abs(u)));
                    g.addColorStop(0,"rgba(71,135,247,0)");
                    g.addColorStop(.35,"rgba(92,177,255,"+alpha+")");
                    g.addColorStop(.65,"rgba(121,240,221,"+alpha+")");
                    g.addColorStop(1,"rgba(79,212,187,0)");
                    ctx.strokeStyle=g;ctx.lineWidth=i===8?2.1:.85;ctx.stroke();
                }
            }
            // Long, curved light trails flow to the four real cards.
            for(const route of routes){
                const rgb=palette[route.k%palette.length].join(",");
                const p=ease((t-.18-route.k*.035)/.43);
                const fade=ease((t-.16-route.k*.035)/.12)*(1-ease((t-.66-route.k*.035)/.22));
                if(fade<=.001)continue;
                const tail=Math.max(0,p-.48);
                for(let i=0;i<9;i++){
                    const offset=(i-4)*Math.min(h*.022,17);
                    ctx.beginPath();
                    for(let n=0;n<=28;n++){
                        const u=mix(tail,p,n/28),q=point(route,u,offset);
                        n?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y);
                    }
                    const q0=point(route,tail,offset),q1=point(route,p,offset);
                    const g=ctx.createLinearGradient(q0.x,q0.y,q1.x,q1.y);
                    const alpha=fade*(i===4?.94:.43);
                    g.addColorStop(0,"rgba("+rgb+",0)");
                    g.addColorStop(.55,"rgba("+rgb+","+alpha*.58+")");
                    g.addColorStop(1,"rgba("+rgb+","+alpha+")");
                    ctx.strokeStyle=g;ctx.lineWidth=i===4?2.8:1;ctx.lineCap="round";ctx.stroke();
                }
                const head=point(route,p,0),radius=Math.max(1,Math.min(w,h)*.075);
                const halo=ctx.createRadialGradient(head.x,head.y,0,head.x,head.y,radius);
                halo.addColorStop(0,"rgba("+rgb+","+fade*.26+")");halo.addColorStop(1,"rgba("+rgb+",0)");
                ctx.fillStyle=halo;ctx.fillRect(head.x-radius,head.y-radius,radius*2,radius*2);
                // Signal traces the real card perimeter as the content becomes readable.
                const arrival=ease((t-.61-route.k*.035)/.23);
                const rimAlpha=Math.sin(Math.PI*arrival)*.9;
                if(rimAlpha>.001){
                    const r=route.rect,x=r.left+2,y=r.top+2,rw=r.width-4,rh=r.height-4;
                    const sweep=ctx.createLinearGradient(x,y,x+rw,y+rh);
                    sweep.addColorStop(0,"rgba("+rgb+",0)");
                    sweep.addColorStop(clamp(arrival*.7+.1),"rgba("+rgb+","+rimAlpha+")");
                    sweep.addColorStop(1,"rgba("+rgb+",0)");
                    ctx.strokeStyle=sweep;ctx.lineWidth=2.2;ctx.beginPath();
                    if(ctx.roundRect)ctx.roundRect(x,y,rw,rh,20);else ctx.rect(x,y,rw,rh);
                    ctx.stroke();
                }
            }
            ctx.globalCompositeOperation="source-over";
            if(t<1)frame=requestAnimationFrame(draw);
        }
        frame=requestAnimationFrame(draw);
        return ()=>{stopped=true;cancelAnimationFrame(frame);canvas.remove();if(flightAnimation)flightAnimation.cancel();if(flight)flight.remove();intro.classList.remove("sado-flight-active");modal.classList.remove("sado-flight-active")};
    }

    function startApp(mode = "main") {
        if (appStarted) return;
        appStarted = true;
        const intro = byId("intro");
        const modal = byId("audienceModal");
        const shell = document.querySelector(".app-shell");
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        const still = media.matches || intro.dataset.motion === "paused";
        intro.inert = true; shell.inert = true; modal.inert = true;
        modal.classList.add("sado-arriving");
        if (still) document.body.classList.add("sado-entry-still");
        document.body.classList.add("app-on");
        modal.classList.remove("hidden");
        try { const c = getAudioCtx(); if (c.state === "suspended") c.resume(); } catch (_) {}
        if (["tts","stt"].includes(mode)) showView(mode);
        let finished=false, timer, cleanupSignal;
        const finish=()=>{
            if(finished)return;
            finished=true;clearTimeout(timer);
            intro.removeEventListener("animationend",complete);
            window.removeEventListener("resize",finish);
            media.removeEventListener("change",motionChange);
            if(cleanupSignal)cleanupSignal();
            intro.hidden=true;
            modal.classList.add("sado-arrived");
            modal.classList.remove("sado-arriving","sado-arriving-active");
            modal.inert=false;
            modal.querySelector("button")?.focus({preventScroll:true});
        };
        const complete=event=>{if(event.target===intro&&event.animationName==="sado-scene-depart")finish();};
        const motionChange=event=>{if(event.matches)finish();};
        if(still){finish();return;}
        try { cleanupSignal=createEntrySignal(intro,modal); } catch (_) {}
        intro.addEventListener("animationend",complete);
        window.addEventListener("resize",finish,{once:true});
        media.addEventListener("change",motionChange);
        intro.classList.add("leaving");
        modal.classList.add("sado-arriving-active");
        timer=setTimeout(finish,1650);
    }

    // auditoriya tanlangach: asosiy bo‘limda kamera yoqiladi
    function onAudienceChosen() {
        if (!appStarted) return;
        if (currentView === "main" && !currentStream) initCamera();
        checkGemini();                                   // kalit va modellar bir marta tekshiriladi
    }

    // ---- Matndan ovozga ----
    function updateTtsCount() {
        const ta = byId("ttsInput");
        byId("ttsCount").textContent = `${ta.value.length} / ${TTS_MAX}`;
        byId("ttsCapacity").max=TTS_MAX;
        byId("ttsCapacity").value=ta.value.length;
    }

    function speakTyped() {
        const ta = byId("ttsInput");
        const text = ta.value.trim();
        if (!text) { ta.focus(); return; }
        logEvent("gap", text);
        speakText(text);
    }

    function clearTyped() {
        const ta = byId("ttsInput");
        ta.value = "";
        updateTtsCount();
        stopSpeaking();
        ta.focus();
    }

    function usePhrase(text) {
        const ta = byId("ttsInput");
        const sep=ta.value.trim()?" ":"";
        if(ta.value.length+sep.length+text.length>TTS_MAX){ta.focus();return;}
        ta.value += sep+text;
        updateTtsCount();
        ta.focus();
    }

    byId("ttsInput").addEventListener("input", updateTtsCount);
    byId("ttsInput").addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); speakTyped(); }
    });
    byId("phraseChips").addEventListener("click", (e) => {
        const b = e.target.closest("[data-phrase]");
        if (b) usePhrase(b.dataset.phrase);
    });
    updateTtsCount();

    // =====================================================================
    //  9) Qo‘shimcha animatsiya yordamchilari
    // =====================================================================
    let speakingOffTimer = 0;
    function setSpeaking(on, autoOffMs = 0) {
        document.body.classList.toggle("speaking", !!on);
        byId("voicePlaybackLabel").textContent=on?"Ovoz chiqarilmoqda":"O‘qish boshlanmagan";
        clearTimeout(speakingOffTimer);
        if (on && autoOffMs) speakingOffTimer = setTimeout(() => setSpeaking(false), autoOffMs);
    }

    // klassni olib, qayta qo‘yadi: animatsiya yana boshdan ishlaydi
    function replayAnim(el, cls, ms = 900) {
        if (!el) return;
        el.classList.remove(cls);
        void el.offsetWidth;
        el.classList.add(cls);
        setTimeout(() => el.classList.remove(cls), ms);
    }

    let lastBadgeText = "";
    function bumpBadge(text) {
        if (text === lastBadgeText) return;
        lastBadgeText = text;
        replayAnim(byId("currentGesture"), "bump", 450);
    }

    function setSentenceLoading(on) {
        const el = byId("finalSentence");
        if (el) el.classList.toggle("loading", !!on);
    }

    function animateSentence() {
        setSentenceLoading(false);
        replayAnim(byId("finalSentence"), "reveal", 900);
    }

    selectAudience("director");
    renderWordsBuffer();
    resetHands();
    byId("visionLite").addEventListener("change",setVisionMode);
    byId("visionExperimental").addEventListener("change",clearVisionCandidate);
    byId("approvedSentence").addEventListener("input",()=>{approvedDraft=false;});
    byId("historyConsent").addEventListener("change",changeHistory);
    let consentEpoch=0;
    byId("cloudConsent").addEventListener("change",async()=>{const token=++consentEpoch;byId("apiKey").value="";byId("muxKey").value="";geminiChecked=false;if(!byId("cloudConsent").checked){cameraCloudAbort?.abort();ttsConsent=false;muxAudioCache.clear();updateIdleVoiceStatus();sentenceRequest++;setSentenceLoading(false);setCandidate("");stopSpeaking();stopRecording();byId("cloudStatus").textContent="Bulut xizmatlari o‘chiq.";return;}try{const r=await fetch("/api/cloud/status",{cache:"no-store"});if(!r.ok)throw Error();const x=await r.json();if(token!==consentEpoch||!byId("cloudConsent").checked)return;byId("apiKey").value=x.gemini?"server":"";byId("muxKey").value=x.mux?"server":"";muxAvailability=x.mux===true;byId("cloudStatus").textContent=x.gemini||x.mux?"Rozilik berildi. Bulut xizmatlari mavjud.":"Serverda bulut xizmatlari sozlanmagan.";checkGemini(true);updateIdleVoiceStatus();}catch{if(token===consentEpoch)byId("cloudStatus").textContent="Server bilan aloqa yo‘q.";}});
    window.addEventListener("pagehide",()=>{pauseCamera();stopRecording();stopSpeaking();try{browserRec?.stop()}catch{}});
    let resumeAfterVisibility=false;
    document.addEventListener("visibilitychange",()=>{if(document.hidden){resumeAfterVisibility=!!currentStream||cameraOpening;pauseCamera();stopRecording();try{browserRec?.stop()}catch{}}else if(resumeAfterVisibility){resumeAfterVisibility=false;resumeCamera();}});


    checkMuxAvailability().then(()=>{if(!document.body.classList.contains("speaking"))updateIdleVoiceStatus();});
    window.sadoSequenceCameraReady=()=>!!currentStream&&!streamMuted&&handsReady&&!!lastVisionFrame&&performance.now()-lastVisionFrame<=1500&&!document.hidden&&!visionLoading&&!visionFailure&&!guided&&!isVisionBusy;
    window.sadoUzSLRCameraReady=()=>window.sadoSequenceCameraReady()&&!actualLite&&byId("recognitionSource")?.value!=="local";
    window.sadoRecognitionOwner=()=>guided||isVisionBusy||window.SadoSequenceStudio?.manualActive?.()?"local":recognitionOwner;
    window.sadoCameraDiagnostics=()=>({...frameStats?.snapshot(),mode:handsModel?.name||"off",inputEdge:inferenceEdge,aiFps:visionFps});
    window.sadoCloudCandidate=word=>{if(window.sadoRecognitionOwner()==="cloud")setCandidate(word);};
    window.sadoLiveStatus=message=>{const el=byId("liveSignStatus");if(el&&el.textContent!==message)el.textContent=message};
    window.sadoLivePrediction=(word,confidence)=>{const el=byId("liveSignPreview");if(!el)return;el.hidden=!word;el.textContent=word?"AI taxmini: "+word+" · "+Math.round(confidence*100)+"% (tekshirilmagan)":""};
    window.sadoSequenceWrite=writeAutomaticSign;
    window.sadoResetGesture=()=>{resetGestureState();autoStaticLatched=true;autoNeutralSince=0;};
    window.sadoSequenceCandidate=word=>{setCandidate(word);if(word)setBadge("","O‘rgatilgan ishora: "+word+" — tekshiring va tasdiqlang")};
    window.SadoSequenceStudio?.init();
    window.SadoUzSLR?.init();
    window.sadoWorkspaceReady = true;
