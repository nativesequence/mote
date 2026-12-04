# ARCHITECTURE.md — Technical Architecture (M2 Hybrid `.glb` + Live Shader Engine)

## Overview

Project MOTE (`nativesequence/mote`) is a **Hybrid `.glb` Collectible Sculpt + Live Real-Time Cosmic Shader Engine** built on **Three.js (r187)** and **Vite 6**. It lets high-resolution Pixar/collectible `.glb` sculpts (generated from `docs/reference/turnaround/` via Hyper3D Rodin, Tripo3D, Meshy, or sculpted in Blender) drop straight into a zero-blink HDR studio stage enhanced with live animated cosmic shaders, floating celestial props, tactile interactions, and procedural Web Audio.

## Directory & Module Map

```
docs/reference/
├── MOTE_M2_SHEET.png             # Sole canonical MOTE M2 — The Explorer turnaround & expression sheet
└── turnaround/                   # Clean 5-angle 512x512 studio crops + hero plate for multi-view Image-to-3D
    ├── 00-hero-reference.png
    ├── 01-front.png
    ├── 02-three-quarter.png
    ├── 03-side.png
    ├── 04-back.png
    └── 05-three-quarter-back.png

public/models/
└── mote-m2.glb                   # Drop canonical sculpted .glb here for automatic boot loading

src/
├── main.js                       # Entry point, pointer raycast, .glb drag-and-drop hook, window.__projectMote API
├── style.css                     # Adaptive dark/light museum CSS + drag-and-drop .glb overlay
├── engine/
│   ├── QualityTier.js            # URL param parsing (?expr, ?env, ?tier, ?fx, ?calm, ?debug, ?freeze)
│   ├── StudioEnv.js              # Procedural PMREM studio reflection map
│   ├── CameraRig.js              # Damped OrbitControls + 5 M2 turnaround presets (Hero 3/4, Front, Side, Back, Face)
│   └── SceneManager.js           # WebGL2 ACESFilmic + native HalfFloat EffectComposer + zero-blink OutputPass
├── mote/
│   ├── M2Organism.js             # Unified hybrid controller (auto-loads mote-m2.glb, seamless stand-in fallback)
│   ├── M2GlbLoader.js            # GLTFLoader + Meshopt + Draco, auto-normalize/grounding, live cosmic onBeforeCompile FX
│   ├── M2CosmicEffects.js        # Floating orbital magic star-sphere, flickering lantern PointLight, twilight stardust
│   ├── M2StandInBuilder.js       # High-craft M2 Explorer stand-in active until mote-m2.glb is dropped in
│   ├── BehaviorEngine.js         # 7 canonical M2 expressions, breathing squash/stretch, blinking, gaze, petting, hop
│   └── shaders/
│       ├── nebulaTendril.js      # Translucent indigo/magenta/cyan/gold cosmic head tendril shader
│       ├── m2ExpressionFace.js   # Analytical Pixar-style 7-expression glossy eyes, blush, freckles & mouth shader
│       ├── spiralGalaxy.js       # Golden-amber to hot-magenta spiral galaxy belly & magic-orb heart shader
│       ├── solarCore.js          # Pulsing 4-point starlight corona flare shader
│       └── innerUniverse.js      # Deep parallax nebula shader for M2 aviator goggle lenses
├── audio/
│   └── CosmicAudio.js            # Procedural Web Audio Lydian shimmer + glass-harp chimes (off by default)
└── ui/
    └── MuseumControls.js         # 7-expression dock, turnaround views, spin, top-right Load .glb / Rot 90° / Live FX
```

## Hybrid `.glb` Pipeline (`src/mote/M2GlbLoader.js`)

1. **Auto-Discovery + Instant Drag-and-Drop**:
   - On startup, `M2Organism.tryAutoLoadBundledGlb('./models/mote-m2.glb')` probes with `HEAD` (ignoring HTML 404 fallback pages) and mounts `mote-m2.glb` automatically if present.
   - Visitors can also drag-and-drop any `.glb` / `.gltf` directly onto the browser window or click **Load .glb** in the top-right toolbar for immediate live inspection, with **Rot 90°** orientation cycling and **Live FX** toggling.
2. **Auto-Normalization**:
   - Computes world `Box3`, uniformly scales the sculpt to `height = 1.72` units, centers `X/Z`, and seats `min.y = 0.0` cleanly on the studio contact shadow.
3. **Live Cosmic Shader Injection (`onBeforeCompile`)**:
   - Enhances every `MeshStandardMaterial` / `MeshPhysicalMaterial` inside the `.glb` by detecting purple/magenta/cyan cosmic pixels in the upper head-tendril and front belly zones (injecting live nebula breathing + twinkling 3D stars) and warm lantern-gold pixels near the hip (injecting live starlight flicker).
   - Automatically detects and drives `gltf.animations` (`AnimationMixer`) and named head bones if the `.glb` is rigged.

## Zero-Blink Rendering Pipeline (`src/engine/SceneManager.js`)

- Uses native `new EffectComposer(this.renderer)` with `HalfFloatType` targets (gated on `EXT_color_buffer_float` / `EXT_color_buffer_half_float`) + `RenderPass` + `UnrealBloomPass` + `OutputPass`.
- Explicitly sets `outputPass.needsSwap = false`, `outputPass.material.depthTest = false`, and `outputPass.material.depthWrite = false` to eliminate frame-to-frame depth/swap blinking (`EXP-006`).
- Every custom GLSL shader guards all `pow()` bases (`max(x, 1e-4)` or `t * t`) and clamps HDR outputs before `gl_FragColor`.
