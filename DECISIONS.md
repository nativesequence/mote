# DECISIONS.md — Architectural & Creative Decision Records

## ADR-001: Dedicated Isolated Repository (`nativesequence/mote`)
- **Date**: 2026-12-04
- **Status**: Accepted
- **Context**: Project MOTE is developed across multiple AI agents (Codex, Antigravity, ChatGPT) for Things Unimagined without risking changes to production sites (`thingsunimagined.com` or `nativesequence.com`).
- **Decision**: Host Project MOTE in its own public repository (`https://github.com/nativesequence/mote`) with relative-path Vite builds (`base: './'`) and an isolated GitHub Pages preview workflow.
- **Consequences**: Complete deployment isolation, zero production blast radius, clean cross-agent git history, and permanent direct URL preview.

## ADR-002: Canonical Visual Target Locked to `docs/reference/MOTE.png` ("A 2")
- **Date**: 2026-12-04
- **Status**: Superseded by ADR-006 (2026-12-04)
- **Context**: Initial direction targeted `MOTE.png` (MOTE B — The Living Universe).
- **Decision**: Originally treated `MOTE.png` as canonical reference before the owner pivoted to MOTE M2 — The Explorer (`docs/reference/MOTE_M2_SHEET.png`).

## ADR-003: Dual-Pass Custom Thin-Film Iridescent Glass Shader vs. Single-Pass `MeshPhysicalMaterial` Transmission
- **Date**: 2026-12-04
- **Status**: Superseded by ADR-006 (MOTE B retired; linear-space & anti-flicker lessons retained)
- **Context**: Three.js built-in `transmission` clipped nested transparent cosmic organs on the legacy MOTE B glass cloak.
- **Decision**: Built custom dual-pass thin-film glass shaders for MOTE B. Retired when MOTE B was replaced by MOTE M2 — The Explorer's velvety-plush + leather/brass + glowing cosmic nebula tendrils aesthetic.

## ADR-004: Analytical Curved-Surface SDF Face Shader (`eyeGlow.js` → `m2ExpressionFace.js`)
- **Date**: 2026-12-04
- **Status**: Evolved into `src/mote/shaders/m2ExpressionFace.js` (retained for M2 stand-in & fallback)
- **Context**: Textured/sprite eyes pixelate up close and detach from curved heads at 3/4 orbit angles.
- **Decision**: Retain curved 3D analytical SDF face rendering for the M2 Explorer stand-in (supporting all 7 canonical M2 expressions: `Joy`, `Wonder`, `Surprise`, `Curiosity`, `Delight`, `Thinking`, `Wink`, plus blinking and eye gaze), seamlessly replaced when a full sculpted Pixar `.glb` mesh (with optional morph targets / animations) is loaded.

## ADR-005: Zero-Dependency Real-Chrome CDP Visual Verification Harness
- **Date**: 2026-12-04
- **Status**: Accepted (Active & Expanded)
- **Context**: Cross-agent environments (Antigravity, Codex, CI) often have system Chrome installed but may restrict heavy browser-installer postinstall scripts.
- **Decision**: Maintain `scripts/verify-visual.mjs` using Node 22 native `http`, `fetch`, and `WebSocket` directly against headless Chrome's DevTools Protocol to capture multi-angle PNGs (`Hero 3/4`, `Front`, `Back`, `Face`, `Gallery`, `Wink`), verify 4 consecutive live animated frames against blinking regressions (`EXP-006`), and fail on any unexpected console or WebGL errors.

## ADR-006: Pivot Canonical Mascot to MOTE M2 — The Explorer (`docs/reference/MOTE_M2_SHEET.png`) with Hybrid `.glb` + Live Cosmic Shaders Pipeline
- **Date**: 2026-12-04
- **Status**: Accepted (Current Canonical Direction)
- **Context**: The owner selected **MOTE M2 — The Explorer** (`docs/reference/MOTE_M2_SHEET.png`, full 5-angle turnaround + 7-expression Pixar/collectible character sheet) as the sole canonical mascot, requesting an exact Pixar/collectible-sculpt match and full replacement of MOTE B. Pure procedural Three.js primitives cannot match hero-grade Pixar organic cloth wrinkles, leather stitching, sculpted chibi anatomy, and plush fur micro-silhouette at collectible fidelity.
- **Decision**:
  1. Retire MOTE B completely and archive `docs/reference/MOTE_M2_SHEET.png` plus 6 aligned studio turnaround plates in `docs/reference/turnaround/` (`00-hero-reference.png` + `01-front.png`..`05-three-quarter-back.png`) via `scripts/extract-turnaround.mjs`, ready for multi-view Image-to-3D `.glb` generation (Hyper3D Rodin Gen-2, Tripo3D, Meshy, or Blender sculpt).
  2. Build a **Hybrid `.glb` + Live Shaders Engine** (`src/mote/M2GlbLoader.js`, `src/mote/M2Organism.js`, `src/mote/M2CosmicEffects.js`): auto-loads `public/models/mote-m2.glb` when present (or accepts instant drag-and-drop / file-picker `.glb` uploads in the browser), normalizes scale/grounding (`height = 1.72`, `y = 0`), injects real-time cosmic shimmer & twinkling stars into head tendrils, belly galaxy, and lantern via PBR `onBeforeCompile` (even on single-mesh AI `.glb` exports), and surrounds the sculpt with the live floating holographic orbital magic orb, flickering brass lantern light, ambient twilight stardust, interactive petting/click sparkle bursts, and Web Audio celestial voice.
  3. Ship a polished **M2 Explorer Stand-In** (`src/mote/M2StandInBuilder.js`) that renders automatically until `public/models/mote-m2.glb` is committed or dropped in.
- **Consequences**: Gives an immediately live, zero-blink M2 interactive showcase today while unlocking true Pixar-collectible mesh fidelity the instant `mote-m2.glb` is dropped in — with zero rewrite of lighting, camera turnaround, audio, or cosmic VFX.
