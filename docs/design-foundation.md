# Sado Design Foundation / 01
Status: implemented in preview branch; browser visual QA pending.

## Identity
Preserve dark Human Resonance, existing Sado wordmark, ribbons, environment accents and four studio workflows. The signal is cyan/mint; the blue introductory CTA remains distinct. Never recolor a status to imply recognition, recording or connection unless that status is real.

## Source of truth
Semantic `--sado-*` custom properties live at the beginning of `app/globals.css`. Welcome/context styles consume the same foundation in `components/welcome.css`. Existing legacy values remain where migration would risk changing older layouts. New styling should use the semantic tokens rather than introducing competing literals.

| Role | Token / value |
| --- | --- |
| Canvas | --sado-canvas #080f19 |
| Intro | --sado-intro-canvas #050b16 |
| Primary text | --sado-ink #f1f6fc |
| Secondary text | --sado-muted #a4b8cc |
| Signal | --sado-signal #8ce2df |
| Primary action | --sado-signal-strong #9ae8e3 |
| Control surface | --sado-surface-control #142638 |
| Font | Manrope Variable, Segoe UI, system-ui |
| Spacing | 4, 8, 12, 16, 20, 24, 28, 32 px |
| Control / media / console radius | 11 / 17 / 25 px |
| Touch target | 44 px |
| Motion | 180 / 250 / 340 / 600 ms; ambient 22s |
| Scene easing | cubic-bezier(.16,1,.3,1) |

## Rules for subsequent phases
- Keep scene geometry and navigation unchanged until their dedicated phase.
- Use one dominant visual focus per screen; use glow for signal, not decoration.
- Body and control text should remain legible, with no new low-contrast labels.
- Preserve explicit focus outlines, reduced-motion preferences and existing pause controls.
- Avoid blanket transition overrides; each scene owns its timeline and functional recording/recognition feedback.
- Don't change JS behavior or markup just to implement a foundation token.

## Acceptance checklist
- [x] Semantic token registry added and consumed by studio and welcome/context styles.
- [x] Existing transition durations retained for scene handoff.
- [x] Keyboard focus fallback and reduced-motion rules retained.
- [ ] Compare desktop and mobile screenshots against main.
- [ ] Run build, unit tests and Playwright; verify no layout shift or regressions.
- [ ] Review preview before merging into production.
