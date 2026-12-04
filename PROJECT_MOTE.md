# Project MOTE — The Impossible Organism

- **Parent Project**: Things Unimagined (`thingsunimagined.com`)
- **Dedicated Repository**: `https://github.com/nativesequence/mote`
- **Sole Canonical Mascot**: **M2 — The Explorer** (*"A living companion for exploring the unimaginable."*)
- **Canonical Visual Reference**: `docs/reference/MOTE_M2_SHEET.png` + extracted turnaround plates in `docs/reference/turnaround/`
- **Legacy Note**: Earlier translucent-cloak concept (`MOTE B`) was retired and replaced cleanly with `M2 — The Explorer` per owner decision (`ADR-006`).

## Identity & Purpose

MOTE (`M2 — The Explorer`) is the flagship living 3D companion of **Things Unimagined**: an adorable, Pixar/collectible-sculpt cosmic explorer combining tactile adventure craft with living celestial wonder:
- **Tactile Pixar Craft**: Soft velvety cream plush body with rosy freckled cheeks, huge glossy amber-violet starry eyes, knitted orange-ochre neck scarf & rune-inscribed shoulder capelet, stitched leather boots with brass buckles, leather aviator goggles, and a leather explorer backpack packed with rolled star-map scrolls and a dangling brass starlight lantern.
- **Living Cosmic Anatomy**: Luminous translucent cosmic nebula head tendrils (indigo → electric magenta & cyan → glowing golden tips), a swirling golden-violet spiral galaxy window right on MOTE's belly, and a floating holographic orbital star-sphere hovering above MOTE's raised palm.
- **Emotional Expressiveness**: All 7 canonical character-sheet expressions (`Joy`, `Wonder`, `Surprise`, `Curiosity`, `Delight`, `Thinking`, `Playful Wink`), autonomous breathing, natural blinking, gaze tracking, hover-petting delight, click hop, and procedural glass-harp chimes.

## Master Milestones

| Milestone | Scope | Status |
| --- | --- | --- |
| **M0 — Isolated Repository & Continuity Suite** | Dedicated `nativesequence/mote` repo, 11 cross-agent docs, zero-dep real-Chrome CDP verifier, isolated GitHub Pages CI | Complete |
| **M1 — M2 Turnaround Extraction & Hybrid `.glb` Engine** | Clean 5-angle turnaround plates (`docs/reference/turnaround/`), `M2GlbLoader` (auto-normalize, PBR upgrade, live cosmic shader injection via `onBeforeCompile`, drag-and-drop preview), `M2CosmicEffects` (floating orbital star-sphere, flickering lantern light, stardust), 7-expression `BehaviorEngine`, M2 stand-in sculpt | Complete |
| **M2 — Collectible Pixar `.glb` Sculpt Integration (`public/models/mote-m2.glb`)** | Drop multi-view Rodin/Tripo/Meshy `.glb` into `public/models/mote-m2.glb`, calibrate front-axis orientation, tune live cosmic shader masks & floating orb/lantern anchor coordinates to millimeter accuracy | **Active / Next (Awaiting `.glb`)** |
| **M3 — Expressive Rigging, Blendshapes & Outfit Variations** | Rig `.glb` in Blender/Mixamo/AccuRIG (or add facial morph targets for all 7 canonical expressions + blink), interactive orbital magic sphere perturbation, optional variation gear toggles (`Field Explorer`, `Star Cartographer`, `Night Surveyor`, `Sky Rover`) | Planned |
| **M4 — Things Unimagined Exhibition Embed SDK** | Formal `window.__projectMote` postMessage embed bridge, mobile touch polish, optional WebGPU progressive upgrade | Planned |
