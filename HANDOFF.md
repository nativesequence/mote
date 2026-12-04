# HANDOFF.md — Session-to-Session Handoff Ledger

## Latest Session — 2026-12-04 (Antigravity — Pass 3: Pivot to MOTE M2 — The Explorer & Hybrid `.glb` + Live Shaders Engine)

### What Was Accomplished
1. **Canonical Mascot Pivot (`ADR-006`)**:
   - Retired legacy MOTE B completely per explicit owner direction and adopted **MOTE M2 — The Explorer** (`docs/reference/MOTE_M2_SHEET.png`) as the sole canonical mascot for Things Unimagined.
   - Built `scripts/extract-turnaround.mjs` and extracted 6 visually verified, clean, aligned turnaround studio plates in `docs/reference/turnaround/` (`00-hero-reference.png`, `01-front.png`, `02-three-quarter.png`, `03-side.png`, `04-back.png`, `05-three-quarter-back.png`) ready for Rodin Gen-2 / Tripo3D / Meshy multi-view Image-to-3D `.glb` generation.
2. **Hybrid `.glb` + Live Cosmic Shaders Engine (`src/mote/`)**:
   - **`M2GlbLoader.js`**: Full `GLTFLoader` + `MeshoptDecoder` + local `DRACOLoader` pipeline supporting automatic bundled load (`public/models/mote-m2.glb`), instant browser drag-and-drop, and top-right **Load .glb** file picker + **Rot 90°** button. Auto-normalizes sculpt height (`1.72`, grounded at `y = 0`), enhances PBR, detects animations/morph targets/head bones, and injects live cosmic shimmer (`onBeforeCompile`) onto head tendrils, belly galaxy, and lantern even on single-mesh AI `.glb` exports.
   - **`M2CosmicEffects.js`**: Live cosmic layer running around both loaded `.glb` sculpts and the stand-in: glowing translucent violet-gold floating holographic orbital magic sphere with swirling spiral galaxy & dual golden rings, flickering warm starlight lantern `PointLight` + halo, twilight ambient stardust, and interactive petting/click burst pool.
   - **`M2StandInBuilder.js` + `M2Organism.js` + `BehaviorEngine.js`**: Polished M2 Explorer stand-in active until `public/models/mote-m2.glb` is present, with all 7 canonical expressions (`Joy`, `Wonder`, `Surprise`, `Curiosity`, `Delight`, `Thinking`, `Wink`), glossy amber-violet Pixar eyes, sweeping nebula head tendrils, temple-wrapping goggle strap, curved shoulder shawl, stitched leather backpack & lantern, and deep violet-gold belly spiral galaxy.
3. **Exhibition UI, Zero-Blink Post-FX & Verification**:
   - Promoted `Load .glb`, `Rot 90°`, `Live FX`, `Sound`, `Calm`, and `Hide UI` to a sleek top-right toolbar while keeping all 7 moods, 5 turnaround views + `Spin`, and 3 lighting presets (`Sanctuary`, `Turnaround`, `Gallery`) cleanly visible on the bottom dock with zero clipping at 1080px+.
   - Preserved all `EXP-006` anti-blink guardrails (`EffectComposer` + `OutputPass` `needsSwap = false`, `depthTest = false`, `depthWrite = false`, GLSL `pow()` guards, clamped HDR outputs & `dt`).
   - Verified via `npm run build && npm run verify`: **0 console errors**, **74 draw calls**, **36.7k triangles**, **57.29 kB** gzipped app bundle, 6 M2 turnaround views + **4/4 consecutive live animated frames steady** (`[550754, 552867, 554121, 549674]` bytes).
   - Updated all 11 continuity documents and deployed live to `https://nativesequence.github.io/mote/`.
   - Verified zero changes to `nativesequence/things-unimagined` or `nativesequence/native-sequence`.

### Earlier Sessions — 2026-12-04 (Antigravity — Passes 1–2: Legacy MOTE B & Anti-Blink Fix)
- Created isolated public repo `https://github.com/nativesequence/mote`, authored the 11-document continuity suite, configured GitHub Pages CI (`.github/workflows/deploy-pages.yml`), built the real-Chrome CDP verifier (`scripts/verify-visual.mjs`), and solved the `EffectComposer`/`OutputPass` + GLSL `NaN` live-preview blinking root cause (`EXP-006`).

### How Codex (or Next Agent) Should Resume Immediately
1. Read `AGENTS.md` through `PERFORMANCE.md` and inspect `docs/reference/MOTE_M2_SHEET.png` and `docs/reference/turnaround/*.png`.
2. Continue from **M2.1** in `NEXT.md`: once the owner provides or commits the generated Pixar collectible sculpt at `public/models/mote-m2.glb`, calibrate `M2CosmicEffects.js` anchors (floating magic sphere above raised palm, lantern glow at hip) and `M2GlbLoader.js` `onBeforeCompile` live cosmic shimmer zones to millimeter accuracy against the exact mesh, then run `npm run build && npm run verify`.
3. Preserve all `EXP-006` anti-blink guardrails and the 4-frame live verification check in `scripts/verify-visual.mjs`.
4. Do **not** touch `nativesequence/things-unimagined` or `nativesequence/native-sequence`.
