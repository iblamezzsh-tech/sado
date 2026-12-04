# Sado AI 2.0 — migration alpha

Uzbek-first, local-first communication assistant. The existing UI and recognition heuristics are retained while Next.js/React and strict TypeScript provide a migration boundary. The legacy DOM engine is still JavaScript, not a trained sign-language model. Experimental; not suitable for medical/emergency use.

## Run
Node 22+, npm install, npm run dev. npm test, npm run typecheck, npm run build, npm run test:e2e. The original release stays on main until verified. Cloud is off by default. Copy .env.example to .env.local and configure server secrets only when ready. Explicit user consent is required in the UI. Never put keys in NEXT_PUBLIC variables. Server has origin checks, fixed upstream allowlist, body limit, timeout and per-instance throttling; use durable distributed rate limits/authentication and provider budgets before enabling public cloud deployment.

## Migration status
- CSS, trusted markup and JavaScript runtime split into files; React bootstraps the legacy workspace. Gradual React/TypeScript feature extraction remains.
- Candidate approval, editable draft before speech, optional local history, lifecycle cleanup, pinned MediaPipe scripts.
- Gemini image suggestions are unverified and never added to the dictionary automatically. No general sign-language translation claim.
- Cloud integration requires credentials, provider response verification, privacy review and device tests. External audio URLs are rejected pending a safe provider-specific flow.
- No trained Uzbek model: collect consented labeled sequences, evaluate signer-disjoint holdouts, publish error rates and abstention thresholds.

## Sado Vision (experimental)
The camera now prefers pinned MediaPipe Tasks Holistic Landmarker 0.10.35 (GPU, then CPU; hand-only fallback). Actual face/pose/hand landmarks, not a trained sign-language recognizer. Legacy shape rules require explicit opt-in; personal signs remain experimental and require confirmation. Models and WASM download from pinned public Google/jsDelivr URLs; frames are processed on-device by this feature. MediaPipe may collect API usage metrics. Existing optional cloud features are separate and require consent. No new personal data storage. Adaptive rate limits run inference on main thread; benchmark real devices, model loading and occlusion before production. No claim of improved recognition accuracy until signer-disjoint testing.

### Performance revision
All landmark inference now runs in a cancellable dedicated classic Web Worker with OffscreenCanvas and transferable ImageBitmap. One outstanding frame, no queue, 640px input (480px under load), GPU/CPU fallback and worker-only Hand Landmarker fallback. Native video compositing; overlay redraws only when landmarks change. No blocking main-thread inference fallback: unsupported browsers retain video/text and report unavailable tracking. Slow-device thresholds are provisional and require physical device benchmarking.

### Multi-model tracking revision
Default full mode uses independent Hand, Face and Pose Lite models in a CPU-first worker, GPU fallback. Staggered hand/face/hand/pose schedule, 480px input (360px under load), no automatic hands-only fallback, dot-only overlay, per-part result expiry and fresh-hand-only recognition votes. Manual hands-only remains. Real FPS and face/body visibility require device verification. No validated sign translation.

### Sequence Recognition Lab
A local, example-based dynamic time warping recognizer for personal gestures, not a pretrained Uzbek Sign Language model. Record three clips, train, then read a new explicitly bounded clip and confirm the result. Temporal, two-hand, body-relative and facial features; timestamp-aware resampling, quality checks, competing-class rejection and bounded worker analysis. Session-only by default; optional local storage contains derived coordinate features, not video, with deletion controls. No cloud processing. Synthetic regression tests are not real signer accuracy measurements.

### Automatic sign-to-text
Enabled by default, with a visible off switch. Trained temporal samples use a bounded stream segmenter: show a sign and lower hands briefly (420ms neutral interval) to finalize it, no read or confirmation click. Strict matching threshold; unknown or ambiguous clips produce no text. Existing personal static templates can auto-append only when the sequence library is empty and experimental heuristics are off; neutral release is required to rearm. Output is the editable recognized-word buffer, not automatically sent/spoken; independently edited sentence text is preserved. All automatic recognition stays local. Continuous unsegmented sign-language translation is not implemented; real signing validation remains necessary.

### UzSLR optional connection
Research reference: https://github.com/akkomron/uzslr-isolated-dynamic (50-class isolated recognition). Upstream repository has a publicly visible .pth checkpoint but no detected license. Do not redistribute weights or upstream source until permission is verified. Sado includes an independent opt-in WebSocket client for a user-authorized compatible /ws/infer service and a factual vocabulary list. No server is configured, no model weights are included, and no data is sent by default. Coordinates only, not raw images, are sent after explicit consent and connect. The original backend needs both hands and 32 frames; Sado staggered landmark extraction differs from upstream Holistic. Compatibility and confidence thresholds require actual model validation before use. No ONNX conversion or accuracy claim. Manual personal recognition is retained.

### Run the upstream 50-sign model locally
For authorized local evaluation, use the upstream documented Docker image (not included or redistributed in SADO):

```sh
docker run --rm -p 127.0.0.1:7860:7860 00015775/uzslr-web:1.0.0
```

Open http://localhost:7860 to check the original model. In SADO, turn on full tracking, consent to coordinate transfer, and connect to the prefilled ws://localhost:7860/ws/infer. Browser policies can block HTTPS-to-local WebSocket access; the original local demo is the fallback. The model remains external to SADO; no public hosting, redistribution permission, live inference, or real signer accuracy is claimed. Temporary face/pose tracking loss now sends an all-zero neutral packet instead of disconnecting or passing incomplete features. See upstream web_app README for prerequisites.

### Hosted UzSLR demo (no Docker on user device)
Default opt-in endpoint: wss://akkomron-uzslr.hf.space/ws/infer, the author-hosted public research demo. On 2026-12-04 its public API reported RUNNING and the live endpoint returned the inferenceActive/bufferSize/prediction/confidence schema. A 32-frame synthetic request returned a low-confidence prediction, not evidence of real-world accuracy; SADO rejects it. Supports both deployed and repository protocol variants. No weights copied. Connection is explicit and sends derived face/body/hand coordinates to an external service, so consent is required; no background auto-connect. Availability, origin policies, compatibility with staggered tracking and real signs remain unverified. The host may sleep or change; this is not a production SLA. The Hugging Face Space metadata declares MIT, but this does not independently verify weights licensing.

Competition hotfix: auto-connect after explicit consent and camera readiness; allow missing face/pose (zero-fill per upstream protocol), use .85 immediate or two consecutive matching >=.70 predictions, no initial neutral requirement. Thresholds are provisional and lower thresholds can increase false positives; model still requires 32 actual hand frames and external service availability. No recognition accuracy claim.
