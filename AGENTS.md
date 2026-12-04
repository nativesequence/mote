# AGENTS.md — Cross-Agent Operating Contract (Project MOTE)

This repository (`nativesequence/mote`) is shared across **Codex**, **Antigravity**, and **ChatGPT** sessions for **Project MOTE — The Impossible Organism (MOTE B: The Living Universe)** under **Things Unimagined**.

## Mandatory Session Start Protocol

Before making any code or creative changes, every agent MUST read all eleven continuity documents:

1. `AGENTS.md` (this contract)
2. `PROJECT_MOTE.md` (identity, vision, creative canon, milestones)
3. `HANDOFF.md` (latest session state and direct pickup instructions)
4. `ART_DIRECTION.md` (visual canon anchored to `docs/reference/MOTE.png`)
5. `ARCHITECTURE.md` (engine, rig, shaders, interaction, audio, UI)
6. `STATE.md` (reconciled implemented vs. planned state)
7. `NEXT.md` (ordered highest-priority unfinished milestones)
8. `DECISIONS.md` (architectural and creative ADRs)
9. `EXPERIMENTS.md` (logged visual, optical, shader, and behavioral trials)
10. `PREVIEWS.md` (local dev, static build, and isolated GitHub Pages previews)
11. `PERFORMANCE.md` (draw-call, triangle, DPR, and frame-time budgets)

Always reconcile documented state against the actual git branches, commits, source code, and rendered visuals before editing.

## Hard Guardrails

- **Visual Canon is Non-Negotiable**: `docs/reference/MOTE.png` ("A 2" — MOTE B: The Living Universe) is the canonical design target. Do not redesign MOTE into an unrelated silhouette, robot, blob, or generic mascot.
- **Strict Isolation**: Never modify the Things Unimagined (`nativesequence/things-unimagined`) or Native Sequence (`nativesequence/native-sequence`) production websites or deployment configs from work in this repository. All MOTE previews deploy strictly from `nativesequence/mote`.
- **No Unjustified Restarts**: Preserve working architecture, shader experiments, and established creative decisions. Refactor only with documented evidence in `DECISIONS.md` and `EXPERIMENTS.md`.
- **Visual Verification Required**: Any geometry, shader, lighting, or animation change MUST be visually verified via `npm run build && npm run verify` (headless Chrome screenshots + live multi-frame stability check compared against `docs/reference/MOTE.png`) before committing.
- **Zero Console/Shader Errors & Strict GLSL NaN Safety**: Never commit code that emits WebGL shader warnings/errors, runtime console errors, or unsafe GLSL `pow(x, y)` where `x <= 0` (always use `t * t` for squaring or `pow(max(x, 1e-4), y)` and clamp HDR outputs before `gl_FragColor`). Keep `samples: 0` on `HalfFloatType` `EffectComposer` ping-pong targets for Safari/Metal stability.

## Mandatory Session End Protocol

Before finishing any session:
1. Run `npm run build` and `npm run verify`.
2. Inspect `.verification/*.png` against `docs/reference/MOTE.png`.
3. Update `HANDOFF.md`, `STATE.md`, `NEXT.md`, `EXPERIMENTS.md`, and `PERFORMANCE.md` (plus `DECISIONS.md` / `ARCHITECTURE.md` if changed).
4. Make clean, meaningful git commits on `main` or a clearly named feature branch, and push to `origin` when permitted.
