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

## Core hardening
Vision assets are copied from the pinned MediaPipe dependency at dev/build time; no runtime third-party CDN is needed for hand tracking. A full offline navigation/PWA is not provided. Cloud POST requests require explicit consent signaling, validated request bodies and rate budgets. Production cloud requires a configured Redis-compatible REST quota service; without it, cloud availability is false and local modes remain available. Preview/development use bounded process-local quotas unless configured. Origin/consent checks are not authentication; use operator-controlled access and provider budget caps for public pilots. No trained Uzbek sign model or measured recognition accuracy is claimed.

## Domain engines and privacy
Vision geometry, PCM audio handling and offline language composition are independent modules with direct unit tests. Speech and microphone requests have separate cancellation scopes. Cloud responses are content-type and size constrained, and rejected rate-limited requests do not consume the shared daily allowance. The CSP is report-only while legacy inline code is being migrated. These changes do not create a trained sign language model, and live provider quality requires integration testing.

## Release verification
Use npm ci (the dependency lock is checked in), npm test, npm run typecheck, npm run build, npm run test:e2e, npm run test:smoke, and python -m unittest discover -s ml -p 'test_*.py'. Smoke tests use a production build across Chromium, Firefox and WebKit; the offline test runs in Chromium. The offline shell is versioned and caches only public application assets, not cloud API requests, personal messages or captured media. Vision inference offline requires the necessary MediaPipe assets to have been loaded and cached. Speech synthesis and speech recognition depend on the browser and provider. Live API operation, real-device measurements and a validated Uzbek sign-language dataset are separate release requirements. CSP is report-only pending media compatibility verification. The critical workspace status messages now use stable translation keys; legacy UI copy still uses the compatibility dictionary.

## Vision Engine 2.0
Camera acquisition, native frame presentation, landmark overlay and detector lifecycle live in `public/sado/camera.js`. `tracking.js` associates up to two hands and applies time-based adaptive smoothing. The workspace consumes landmark results and retains existing experimental recognition semantics and explicit user confirmation. Detector sends are serialized; a hung model is quarantined, and retry cannot instantiate another detector until retirement completes. The preview remains available if tracking fails. Camera frames stay local unless the user explicitly invokes the existing consented cloud action. No image is stored by the engine. Inspect numeric `data-video-fps`, `data-inference-fps`, `data-latency-ms`, `data-dropped`, `data-width`, and `data-height` on .studio-camera. These counters are sampled diagnostics, not verified hardware benchmarks. Unit and simulated-camera tests cover session cancellation, tracking identity, mirroring, backpressure and retirement. Real-device validation, face/body tracking and trained Uzbek recognition are separate work.
