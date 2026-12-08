/* Sado domain module — independent of the workspace UI. */
(()=>{
"use strict";
const D2 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const D3 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0));

    // b nuqtadagi burchak (gradus) — 180° = to'liq tik barmoq
    function jointAngle(a, b, c) {
        const v1 = [a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0)];
        const v2 = [c.x - b.x, c.y - b.y, (c.z || 0) - (b.z || 0)];
        const dot = v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2];
        const m = Math.hypot(...v1) * Math.hypot(...v2) || 1;
        return Math.acos(Math.max(-1, Math.min(1, dot / m))) * 180 / Math.PI;
    }

    function analyzeHand(lm,CAL,aspect=1) {
        const source=lm;
        lm=metricPoints(lm,aspect);
        const scale = Math.max(D3(lm[0], lm[9]), 0.001);
        const st = {
            index: fingerState(lm, 5, 6, 7, 8,CAL),
            middle: fingerState(lm, 9, 10, 11, 12,CAL),
            ring: fingerState(lm, 13, 14, 15, 16,CAL),
            pinky: fingerState(lm, 17, 18, 19, 20,CAL)
        };
        const thumbAway = D3(lm[4], lm[5]) / scale;
        const thumbAngle = jointAngle(lm[2], lm[3], lm[4]);
        const thumbExt = thumbAway > CAL.thumbAway && thumbAngle > 140;
        const tv = { x: lm[4].x - lm[2].x, y: lm[4].y - lm[2].y };
        const tlen = Math.hypot(tv.x, tv.y) || 1;
        const cx = (source[0].x+source[5].x+source[9].x+source[13].x+source[17].x)/5;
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

    
function metricPoints(lm,aspect){const a=Number.isFinite(aspect)&&aspect>.25&&aspect<4?aspect:1;return a===1?lm:lm.map(p=>({x:p.x*a,y:p.y,z:(p.z||0)*a}));}
    function fingerMetrics(lm, mcp, pip, dip, tip,aspect=1) {
        lm=metricPoints(lm,aspect);
        const ratio = D3(lm[tip], lm[0]) / (D3(lm[mcp], lm[0]) || 1);
        const straight = (jointAngle(lm[mcp], lm[pip], lm[dip]) + jointAngle(lm[pip], lm[dip], lm[tip])) / 2;
        return { straight, ratio };
    }

    // Barmoq holati: "ext" (ochiq), "bent" (yarim), "curl" (yumilgan). Chegaralar foydalanuvchi kalibrlashiga moslanadi.
    function fingerState(lm, mcp, pip, dip, tip,CAL) {
        const { straight, ratio } = fingerMetrics(lm, mcp, pip, dip, tip);
        if (straight > CAL.extStraight && ratio > CAL.extRatio) return "ext";
        if (straight < CAL.curlStraight || ratio < CAL.curlRatio) return "curl";
        return "bent";
    }

    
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

    
globalThis.SadoVision=Object.freeze({D2,D3,jointAngle,analyzeHand,fingerMetrics,fingerState,handDescriptor,descDist});
})();
