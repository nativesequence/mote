# NEXT.md — Ordered Priorities & Unfinished Milestones

## Highest-Priority Next Milestone: M2.1 — Drop In Hero Pixar Sculpt (`public/models/mote-m2.glb`) & Millimeter Calibration

1. **Generate & Commit Hero Multi-View `.glb` Sculpt (`public/models/mote-m2.glb`)**
   - Upload the aligned turnaround plates from `docs/reference/turnaround/` (`01-front.png`, `03-side.png`, `04-back.png`, and optionally `02-three-quarter.png` / `05-three-quarter-back.png`, plus `00-hero-reference.png` for hero pose/detail guidance) to **Hyper3D Rodin Gen-2**, **Tripo3D**, or **Meshy** (or sculpt/retopo in Blender).
   - Export PBR `.glb` (10k–40k quads/tris, 2K PBR textures, Draco or Meshopt compressed for fast web load), preview immediately via the top-right **Load .glb** button or drag-and-drop on `https://nativesequence.github.io/mote/`, and commit the approved asset to `public/models/mote-m2.glb`.
2. **Millimeter Anchor & Live Shader Zone Calibration Against Final `.glb`**
   - Align `M2CosmicEffects.js` anchors (`orbBasePos` above raised palm and `lanternGroup.position` inside the dangling hip lantern cage) to the exact vertex coordinates of `mote-m2.glb`.
   - Tune the `onBeforeCompile` live cosmic shimmer masks in `src/mote/M2GlbLoader.js` (tendril violet-magenta swirl, belly golden-rose galaxy spin, lantern warm flicker, subtle plush fur Fresnel) against the actual baked albedo/emissive maps of `mote-m2.glb` — or assign dedicated live shader materials if the `.glb` splits submeshes (`HeadTendrils`, `BellyGalaxy`, `GoggleLenses`, `LanternGlass`).
   - Run `npm run build && npm run verify` and visually inspect all 6 M2 turnaround views + 4 live frames against `docs/reference/MOTE_M2_SHEET.png`.
3. **M2.2 — Rigged Expressions, Blendshapes & Interactive Organs**
   - Add ARKit / custom morph targets (or Blender eye/mouth shape keys) on `mote-m2.glb` for all 7 canonical expressions (`Joy`, `Wonder`, `Surprise`, `Curiosity`, `Delight`, `Thinking`, `Wink`) plus eye-tracking bone / UV gaze — `M2GlbLoader.js` already detects morph targets and head bones automatically.
   - Add direct interaction on the floating orbital magic sphere (hover/drag accelerates the golden orbital rings + chimes) and lantern tap flicker bursts.
4. **M2.3 — Mobile Optimization & Embeddable Things Unimagined Exhibition API**
   - Apply `gltf-transform` Meshopt + WebP texture compression to keep `public/models/mote-m2.glb` <= 3–5 MB for instant mobile loading.
   - Formalize `window.__projectMote` postMessage bridge & responsive iframe framing so Things Unimagined can embed MOTE M2 cleanly in a future exhibition room without coupling repositories.
