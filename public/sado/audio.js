/* Sado domain module — independent of the workspace UI. */
(()=>{
"use strict";
function encodeWav(samples, sampleRate) {
        if(!Number.isInteger(sampleRate)||sampleRate<8000||sampleRate>48000||samples.length>sampleRate*30)throw Error('AUDIO_BOUNDS');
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
            const s = Number.isFinite(samples[i])?Math.max(-1, Math.min(1, samples[i])):0;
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
        if(!Number.isFinite(decoded.duration)||decoded.duration>30)throw Error('AUDIO_BOUNDS');
        const rate = 16000;
        const offline = new OfflineAudioContext(1, Math.max(1, Math.ceil(decoded.duration * rate)), rate);
        const src = offline.createBufferSource();
        src.buffer = decoded;
        src.connect(offline.destination);
        src.start();
        const rendered = await offline.startRendering();
        return encodeWav(rendered.getChannelData(0), rate);
    }

    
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
        // vergulsiz uzun birinchi bo'lak: so'zlar bo'yicha qisqartiriladi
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

    
globalThis.SadoAudio=Object.freeze({encodeWav,blobToWav16k,muxSplit});
})();
