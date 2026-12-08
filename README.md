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
