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
