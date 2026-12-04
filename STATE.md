# STATE.md — Reconciled Project State

**Last Reconciled**: 2026-12-04 (Antigravity session — Pivot to MOTE M2 — The Explorer Hybrid `.glb` + Live Shaders Engine)  
**Repository**: `https://github.com/nativesequence/mote` (branch `main`)

## Implemented & Verified

| Component | File(s) | Status | Verified In Chrome |
| --- | --- | --- | --- |
| **Canonical M2 Reference, Turnaround Plates & 11-Doc Continuity Suite** | `docs/reference/MOTE_M2_SHEET.png`, `docs/reference/turnaround/{00-hero-reference,01-front,02-three-quarter,03-side,04-back,05-three-quarter-back}.png`, `scripts/extract-turnaround.mjs`, `AGENTS.md`–`PERFORMANCE.md` | Complete (legacy MOTE B retired) | Visually verified all 6 plates |
| **Hybrid `.glb` Loader + Live Cosmic Shader Injector** | `src/mote/M2GlbLoader.js`, `public/models/` (drop target for `mote-m2.glb`) | Complete (`GLTFLoader` + `MeshoptDecoder` + `DRACOLoader`, auto-scale `height = 1.72` grounded at `y = 0`, `onBeforeCompile` live cosmic shimmer on head tendrils/belly/lantern, auto animation/morph/head-bone detection, instant drag-and-drop & `Load .glb` button + `Rot 90°`) | Build + URL probe verified |
| **Live M2 Cosmic VFX Layer** | `src/mote/M2CosmicEffects.js`, `src/mote/shaders/spiralGalaxy.js`, `src/mote/shaders/solarCore.js` | Complete (translucent violet-gold floating holographic orbital magic sphere with swirling spiral galaxy & dual golden rings, warm flickering starlight lantern `PointLight` + halo, twilight stardust & interactive sparkle burst pool) | Yes (0 errors) |
| **M2 Explorer Stand-In Sculpt** | `src/mote/M2StandInBuilder.js`, `src/mote/shaders/nebulaTendril.js`, `src/mote/shaders/m2ExpressionFace.js`, `src/mote/shaders/innerUniverse.js` | Complete (velvety ivory-peach plush chibi body, 7 sweeping cosmic nebula head tendrils, brass aviator goggles with temple-wrapping strap, knitted scarf + curved shoulder shawl, stitched leather backpack with scrolls & glowing lantern, chunky buckled boots, 7-expression glossy Pixar eye/mouth face, deep violet-gold belly spiral galaxy) | Yes (0 errors) |
| **Unified M2 Organism & 7-Expression Behavior Engine** | `src/mote/M2Organism.js`, `src/mote/BehaviorEngine.js` | Complete (`Joy`, `Wonder`, `Surprise`, `Curiosity`, `Delight`, `Thinking`, `Wink`; breathing squash/stretch, blinking, eye gaze, petting glow, elastic click hop, turntable spin, seamless `.glb` ↔ stand-in handoff) | Yes |
| **Procedural Web Audio Celestial Voice** | `src/audio/CosmicAudio.js` | Complete (off by default; Lydian shimmer pad, glass-harp click arpeggio, crystal pet sparkle) | Build verified |
| **Zero-Blink Post-FX, Turnaround Cameras & Exhibition UI** | `src/engine/SceneManager.js`, `src/engine/CameraRig.js`, `src/engine/QualityTier.js`, `src/ui/MuseumControls.js`, `index.html`, `src/style.css` | Complete (`Sanctuary`, `Turnaround`, `Gallery`; `Hero 3/4`, `Front`, `Side`, `Back`, `Face`, `Spin`; top-right `Load .glb`, `Rot 90°`, `Live FX`, `Sound`, `Calm`, `Hide UI`; native `EffectComposer` + `OutputPass` anti-blink guardrails) | Yes (0 errors, zero clipping at 1080px) |
| **Automated Real-Chrome CDP Verifier & Pages CI** | `scripts/verify-visual.mjs`, `.github/workflows/deploy-pages.yml` | Complete (`npm run verify` captures 6 M2 views + 4 consecutive live animated frames, asserts 0 console/WebGL errors; live Pages deploy at `https://nativesequence.github.io/mote/`) | Yes (6/6 views + 4/4 live frames, 0 errors) |

## Remaining / Planned (See `NEXT.md`)

- **M2.1 (Highest Priority)**: Generate hero Pixar `.glb` from `docs/reference/turnaround/*.png` (Rodin Gen-2 / Tripo3D / Meshy / Blender), commit to `public/models/mote-m2.glb`, and fine-tune live shader shimmer zones + floating orb / lantern anchors to millimeter accuracy.
- **M2.2–M2.3**: Expression morph targets / blendshapes on `mote-m2.glb`, interactive orbital sphere dragging, Meshopt/WebP `.glb` size optimization, and formal Things Unimagined iframe/postMessage embed contract.
