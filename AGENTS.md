# AGENTS.md — Cross-Agent Operating Contract (Project MOTE)

This repository (`nativesequence/mote`) is shared across **Codex**, **Antigravity**, and **ChatGPT** sessions for **Project MOTE — The Impossible Organism (M2: The Explorer)** under **Things Unimagined**.

## Mandatory Session Start Protocol

Before making any code or creative changes, every agent MUST read all eleven continuity documents:

1. `AGENTS.md` (this contract)
2. `PROJECT_MOTE.md` (identity, vision, creative canon, milestones)
3. `HANDOFF.md` (latest session state and direct pickup instructions)
4. `ART_DIRECTION.md` (visual canon anchored to `docs/reference/MOTE_M2_SHEET.png`)
5. `ARCHITECTURE.md` (hybrid `.glb` + live cosmic shader engine, lighting, audio, UI)
6. `STATE.md` (reconciled implemented vs. planned state)
7. `NEXT.md` (ordered highest-priority unfinished milestones)
8. `DECISIONS.md` (architectural and creative ADRs)
9. `EXPERIMENTS.md` (logged visual, optical, shader, and rendering trials)
10. `PREVIEWS.md` (local dev, static build, drag-and-drop `.glb`, and isolated GitHub Pages previews)
11. `PERFORMANCE.md` (draw-call, triangle, DPR, and frame-time budgets)

Always reconcile documented state against the actual git branches, commits, source code, and rendered visuals before editing.

## Hard Guardrails

- **Visual Canon is Non-Negotiable**: `docs/reference/MOTE_M2_SHEET.png` (**MOTE — M2 The Explorer**) is the sole canonical mascot (MOTE B has been permanently retired per owner direction). Target an **exact Pixar/collectible-sculpt match** via the hybrid `.glb` + live cosmic shader pipeline.
- **Strict Isolation**: Never modify the Things Unimagined (`nativesequence/things-unimagined`) or Native Sequence (`nativesequence/native-sequence`) production websites or deployment configs from work in this repository. All MOTE previews deploy strictly from `nativesequence/mote`.
- **Visual Verification Required**: Any geometry, `.glb` asset, shader, lighting, or animation change MUST be visually verified via `npm run build && npm run verify` (headless Chrome captures + 4 consecutive live non-frozen animated frames) before committing.
- **Zero Console/Shader Errors & Strict GLSL NaN Safety**: Never commit code that emits WebGL shader warnings/errors, runtime console errors, or unsafe GLSL `pow(x, y)` where `x <= 0` (always use `t * t` for squaring or `pow(max(x, 1e-4), y)` and clamp HDR outputs before `gl_FragColor`). Always keep `outputPass.needsSwap = false`, `outputPass.material.depthTest = false`, and `outputPass.material.depthWrite = false` on native `EffectComposer(renderer)` to prevent live frame blinking.

## Mandatory Session End Protocol

Before finishing any session:
1. Run `npm run build` and `npm run verify`.
2. Visually inspect `.verification/*.png` (including live frames) against `docs/reference/MOTE_M2_SHEET.png`.
3. Update `HANDOFF.md`, `STATE.md`, `NEXT.md`, `EXPERIMENTS.md`, and `PERFORMANCE.md` (plus `DECISIONS.md` / `ARCHITECTURE.md` if changed).
4. Make clean, meaningful git commits and push to `origin` when permitted.
