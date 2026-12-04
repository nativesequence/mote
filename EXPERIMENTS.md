# EXPERIMENTS.md — Visual, Optical, Rig & Interaction Experiment Log

## EXP-001: Linear-Space Calibration for Translucent Glass + Selective HDR Bloom (2026-12-04)
- **Hypothesis**: Rendering custom GLSL thin-film glass and inner nebula shaders into a 4x MSAA `HalfFloatType` `EffectComposer` + `UnrealBloomPass` + `OutputPass` requires true linear-space shader outputs and a threshold above studio luminance so only cosmic organs bloom.
- **V1 Trial**: Initial sRGB-scaled shader values (`0.94, 0.88, 0.94` glass, `0.095, 0.062, 0.215` indigo, bloom threshold `0.86`) produced heavy milky whiteout across the hood and torso after `OutputPass` linear→sRGB gamma.
- **V2/V3 Outcome (Success)**: Converting `innerUniverse.js` to deep linear indigo (`0.0022, 0.0018, 0.011`), `iridescentGlass.js` to linear rose-champagne-lilac thin-film bands (`baseOpacity 0.03–0.068`), and raising `UnrealBloomPass` threshold to `1.12` (`0.85` in `Nocturne`) produced crystal-clear translucent glass with glowing crescent eyes, amber moons, and solar core — zero milky washout.
- **Status**: Adopted and retained.

## EXP-002: Belly Solar Core & Orrery Visibility Inside Blown-Glass Torso (2026-12-04)
- **Hypothesis**: Placing the belly solar core and intersecting golden orrery rings inside a single opaque depth-writing torso clipped the rings away (`V1`) or clipped their lower arcs (`V2`).
- **Outcome (Success)**: Dual-chamber torso architecture — slim opaque starry inner torso (`scale 0.95`) + translucent outer blown-glass shell (`scale 1.13`), with the solar heart and flattened elliptical golden orrery rings (`scale.z = 0.24`) centered in the front crystal chamber (`z = 0.268`). Both full golden rings and pulsing sun now read uninterrupted from portrait and close-up angles.
- **Status**: Adopted and retained.

## EXP-003: Dark Cosmic Dust Backing Behind Hood Spiral Galaxy (2026-12-04)
- **Hypothesis**: Pure additive spiral galaxy blending washes out over bright warm-taupe studio backdrops (`Atelier` and `Gallery`).
- **Outcome (Success)**: Switching `spiralGalaxy.js` to normal alpha blending with a deep indigo-black dust backing disc fading smoothly at the outer rim (`smoothstep(1.0, 0.36, r)`) preserves dramatic cyan-and-gold spiral arm contrast across both light studio cycloramas and dark `Nocturne`.
- **Status**: Adopted and retained.

## EXP-004: Seamless Parametric Hood Apex & Pinpoint Glass Micro-Sparkles (2026-12-04)
- **Hypothesis**: Applying asymmetric X-offset all the way to `v = 0` pinched the top of the glass hood dome, and `floor(vLocalPos * 26.0)` created small square voxel sparkles on curved rear glass.
- **Outcome (Success)**: Multiplying asymmetric hood terms by `poleSmooth = sin(min(1, v * 2.2) * PI/2)` removed the crown seam completely, and replacing cell-floor sparkles with smooth 3D radial distance inside hashed cells eliminated square artifacts.
- **Status**: Adopted and retained.

## EXP-005: V4 Mockup-Fidelity Overhaul — Sculpted Fluted Organza Cloak & Blown-Crystal Skin (2026-12-04)
- **Motivation**: Direct owner critique comparing V3 against `docs/reference/MOTE.png` ("The mote mockup is way better. Especially the cloak. The 'skin' is way better too. Revise to make it look basically just like the mockup").
- **Changes**:
  - Rebuilt `CloakBuilder.js` with a V-arch brow hood + rolled blown-glass lip, a 160x64 11-flute deep-ruffled organza skirt with upturned left trumpet curl, an S-curved floating left shoulder wing, and two delicate translucent front coat lapels.
  - Upgraded `iridescentGlass.js` with thick-glass dark violet refraction tinting inside folds, `aCavity` icy-cyan valley shading vs. warm peach-gold scallop hem caustics.
  - Upgraded `innerUniverse.js` to deep obsidian-indigo blown crystal with swirling golden cosmic veins, vivid 5-layer diamond stars, and icy-blue/champagne curved glass reflections.
  - Replaced chalky white feet/hands with a custom subsurface-scattered porcelain-lavender skin shader (`createPorcelainSkinMaterial`), added pointed crystal ankle petals, plump crystal thighs, luminous bell sleeves, inner ear-scroll orb, back-crowning halo ring, and canonical 3/4 heroic stance.
- **Status**: Verifying visually in V4 captures.

## EXP-006: Live Preview Blinking Root-Cause Fix — GLSL `pow(negative, 2.0)` NaN + HalfFloat MSAA Ping-Pong (2026-12-04)
- **Symptom**: Live preview (`https://nativesequence.github.io/mote/`) blinked/flickered continuously on real hardware GPUs (Apple Metal / Safari / ANGLE), while static SwiftShader captures looked fine.
- **Root Causes Identified**:
  1. **Alternating-frame `EffectComposer` / `OutputPass` depth-test & buffer-swap blanking**: `OutputPass` defaulted to `needsSwap = true`, `depthTest = true`, and `depthWrite = true` while rendering a fullscreen quad to the screen framebuffer without clearing depth, AND swapping between `renderTarget1`/`renderTarget2` every frame — causing `nullDraw: 1` to render `[220,210,215,255]` and `nullDraw: 2` (Frame 1 of `requestAnimationFrame`) to output `[0,0,0,0]`, making the live preview blink on/off!
  2. **Hardware-GPU GLSL `NaN` hazards**: `BodyBuilder.js` (`createPorcelainSkinMaterial`) computed `exp(-pow((dot(N, LKey) - 0.08) * 3.2, 2.0))`, passing negative bases into GLSL `pow(x, 2.0)` on shadow-side pixels, plus `pow(0.0, y)` edge cases across custom shaders that can poison HalfFloat `UnrealBloomPass`.
  3. **Unclamped negative Frame-1 `dt`**: `requestAnimationFrame(now)` timestamp on Frame 1 can precede `performance.now()`, producing negative `dt` in `tick(now)`.
- **Fix**:
  - Used native `new EffectComposer(this.renderer)` HalfFloat targets (no mismatched manual MSAA FBO), set `outputPass.needsSwap = false`, `outputPass.material.depthTest = false`, `outputPass.material.depthWrite = false`.
  - Replaced `pow(..., 2.0)` with direct squaring (`t * t`), clamped all GLSL `pow()` bases to `max(x, 1e-4)`, clamped all custom shader outputs (`clamp(col, 0.0, 6.0)`), and clamped `dt = Math.max(0, Math.min(rawDt, 0.05))`.
  - Added a live non-frozen 4-frame composited screenshot stability gate (`07-live-frame-1..4.png`) to `scripts/verify-visual.mjs`.
- **Status**: Adopted and enforced as a permanent rendering guardrail (preserved intact in M2 Explorer engine).

## EXP-007: Automated Multi-View Turnaround Extraction for Image-to-3D `.glb` Generation (2026-12-04)
- **Hypothesis**: Feeding raw full character sheets (`docs/reference/MOTE_M2_SHEET.png`, 1536×1024 with text labels, borders, and 15+ sub-panels) directly into Rodin/Tripo/Meshy degrades 3D reconstruction symmetry and introduces stray geometry.
- **Implementation**: Authored `scripts/extract-turnaround.mjs` using headless Chrome canvas slicing + visual bounding-box alignment to isolate clean 512×512 studio plates on neutral `#F5F5F5` studio backgrounds with zero text labels or neighboring panel bleed (`01-front.png`, `02-three-quarter.png`, `03-side.png`, `04-back.png`, `05-three-quarter-back.png`) plus `00-hero-reference.png` (612×696 clean hero crop trimmed 12px on the right to eliminate border sliver).
- **Outcome (Success)**: Visually inspected all 6 generated crops; feet and crowns align cleanly across all 5 turnaround angles, ready for one-click upload into Rodin Gen-2, Tripo3D, or Meshy multi-view pipelines.
- **Status**: Adopted and committed in `docs/reference/turnaround/`.

## EXP-008: Hybrid `.glb` + Live Cosmic Shaders Engine & M2 Visual Polish (2026-12-04)
- **Hypothesis**: Combining an auto-normalizing PBR `.glb` loader (`M2GlbLoader.js` with Draco + Meshopt + `onBeforeCompile` live cosmic shimmer) with a dedicated live VFX layer (`M2CosmicEffects.js`: floating holographic orbital magic sphere, flickering starlight lantern, stardust bursts) and a zero-blink post-FX stack delivers live magic on both AI-generated single-mesh `.glb` exports and the built-in M2 stand-in.
- **Visual Iterations**:
  - *M2 Pass 1*: Built full M2 engine, 7-expression `BehaviorEngine`, 5 turnaround cameras, and 3 studio lighting presets (`Sanctuary`, `Turnaround`, `Gallery`). Visual audit caught 4 flaws: (a) opaque `orbCoreMat` occluded the swirling golden spiral inside the floating magic orb, (b) bottom dock clipped `Gallery` and `Load .glb` at 1080px, (c) leather goggle strap crossed in front of the brass lenses, and (d) stand-in eyes were too small with blocky head fur hash noise and a clipping cone capelet.
  - *M2 Pass 2 (Fix)*: Replaced opaque orb core with a translucent additive violet-gold plasma shell (`depthWrite: false`) so the inner golden-magenta spiral galaxy radiates brightly; promoted `Load .glb`, `Rot 90°`, `Live FX`, `Sound`, `Calm`, and `Hide UI` to a sleek top-right toolbar so 100% of controls fit with zero overflow at 1080px+; curved the goggle strap open around the temples/back; enlarged Pixar eyes ~1.45× with fiery amber-violet iris contrast & thick dark lashes; deepened belly galaxy portal contrast; smoothed plush fur shading and replaced the cone capelet with a curved shoulder shawl.
- **Status**: Adopted and verified in real headless Chrome (0 errors, 4 steady live frames).
