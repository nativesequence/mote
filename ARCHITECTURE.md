# ARCHITECTURE.md — Technical Architecture of Project MOTE

## Overview

Project MOTE (`nativesequence/mote`) is a self-contained, zero-external-asset, real-time 3D interactive web application built on **Three.js (r187)** and **Vite 6**. Every geometric form, optical thin-film shader, 3D parallax starfield, procedural spiral galaxy, studio environment map, and celestial audio harmonic is generated purely in code for fast loads, subpath-safe GitHub Pages previews, and full cross-agent hackability.

## Directory & Module Map

```
src/
├── main.js                       # Entry point, pointer raycast, telemetry, window.__projectMote API
├── style.css                     # Theme-adaptive (light/dark) whisper-quiet museum CSS
├── engine/
│   ├── QualityTier.js            # URL param parsing (?tier, ?env, ?mood, ?calm, ?debug, ?freeze)
│   ├── StudioEnv.js              # Procedural PMREM warm studio softbox environment texture
│   ├── CameraRig.js              # Damped OrbitControls + smooth camera preset flight
│   └── SceneManager.js           # WebGL2 renderer, ACESFilmic, HalfFloat HDR + UnrealBloomPass, cyclorama
├── mote/
│   ├── MoteOrganism.js           # Master hierarchy, material layering, renderOrder orchestration
│   ├── BehaviorEngine.js         # Mood targets, breathing, heartbeat, blinking, gaze, petting, hop
│   ├── geometry/
│   │   ├── BodyBuilder.js        # Sculpted chibi head, dual-chamber torso, crystal thighs, ankle petals, subsurface porcelain hands/feet & bell sleeves
│   │   ├── CloakBuilder.js       # Seamless V-arch fairy hood + rolled glass lip, 10-lobe U-scalloped fluted cloak & S-wing shawl
│   │   ├── FaceBuilder.js        # Curved face-surface patch conforming to sculpted inner head
│   │   └── CosmosBuilder.js      # Hood spiral galaxy, halo orbital rings + moons, belly solar orrery, motes
│   └── shaders/
│       ├── innerUniverse.js      # Linear-space 5-layer refracted 3D parallax starfield + obsidian/sapphire nebula + golden veins
│       ├── iridescentGlass.js    # Linear-space liquid glass with refraction tinting, flute cavity cyan valleys & peach-gold hem caustics
│       ├── eyeGlow.js            # Analytical SDF morphing crescent/curious eyes + cat-smile + HDR bloom halo
│       ├── spiralGalaxy.js       # Multi-arm logarithmic spiral galaxy with dark cosmic dust backing
│       └── solarCore.js          # Volumetric pulsing belly star-heart + 4-point starlight flare
├── audio/
│   └── CosmicAudio.js            # Procedural Web Audio Lydian ambient shimmer + glass-harp chimes
└── ui/
    └── MuseumControls.js         # Minimal collapsible exhibition dock, keyboard shortcuts, diagnostics pill
```

## Rendering & Optical Pipeline

1. **Color Space & HDR Calibration**:
   - All custom `ShaderMaterial`s output **calibrated linear HDR values** directly into a 4x MSAA `HalfFloatType` `EffectComposer` target.
   - `UnrealBloomPass` uses a calibrated threshold (`1.12` in light studio environments, `0.85` in `Nocturne`) so ONLY true cosmic light sources (eyes, belly sun, spiral galaxy core, glowing amber moons, razor specular glints) bloom — keeping studio backdrops velvety-crisp.
   - `OutputPass` applies ACES Filmic tone mapping and linear→sRGB encoding.

2. **Explicit Back-to-Front Layered Translucency (`renderOrder`)**:
   - `-10`: Seamless studio cyclorama dome
   - `-2`: Soft contact ground shadow + warm glass caustic bounce
   - `1–3`: `BackSide` translucent passes (cloak, shoulder veil, sleeves, hood) providing interior glass thickness
   - `4–5`: Opaque `InnerUniverse` cosmic body, thighs, arms, and sculpted chibi head (depth-writing 3D parallax starfield)
   - `9–12`: Internal cosmic organs (hood spiral galaxy + star cloud, belly solar sun + intersecting golden orrery rings + starlight flare, curved SDF face eyes & smile)
   - `14–18`: `FrontSide` translucent blown-glass outer torso/thigh/sleeve shells, billowing scalloped cloak, fairy-cowl glass hood, halo orbital rings, and glowing amber planetoids
   - `19–20`: Ambient floating starlight motes and interactive petting/click stardust burst pool

3. **Programmatic Control & Embed Surface (`window.__projectMote`)**:
   - `setMood(id)`: `'joyful' | 'curious' | 'dreaming' | 'resonant'`
   - `setEnvironment(id)`: `'atelier' | 'gallery' | 'nocturne'`
   - `snapCamera(presetId)`: `'hero' | 'cosmos' | 'orrery' | 'cloak'`
   - `triggerJoy()`: triggers joyful hop, iridescence cloak ripple, and stardust burst
   - `toggleChrome()`: hides/shows all exhibition UI chrome
   - `getStats()`: returns active mood, environment, quality tier, draw calls, and triangle count
