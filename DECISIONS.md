# DECISIONS.md — Architectural & Creative Decision Records

## ADR-001: Dedicated Isolated Repository (`nativesequence/mote`)
- **Date**: 2026-12-04
- **Status**: Accepted
- **Context**: Project MOTE is developed across multiple AI agents (Codex, Antigravity, ChatGPT) for Things Unimagined without risking changes to production sites (`thingsunimagined.com` or `nativesequence.com`).
- **Decision**: Host Project MOTE in its own public repository (`https://github.com/nativesequence/mote`) with relative-path Vite builds (`base: './'`) and an isolated GitHub Pages preview workflow.
- **Consequences**: Complete deployment isolation, zero production blast radius, clean cross-agent git history, and permanent direct URL preview.

## ADR-002: Canonical Visual Target Locked to `docs/reference/MOTE.png` ("A 2")
- **Date**: 2026-12-04
- **Status**: Accepted
- **Context**: User explicitly specified that `MOTE.png` is the approved mockup for MOTE B — The Living Universe.
- **Decision**: Commit `docs/reference/MOTE.png` inside the repo and treat its silhouette, optical translucency, glowing crescent eyes, hood spiral galaxy, halo orbital ring + amber moons, belly solar orrery, billowing scalloped cloak, and warm taupe `Atelier` studio lighting as the canonical visual reference.

## ADR-003: Dual-Pass Custom Thin-Film Iridescent Glass Shader vs. Single-Pass `MeshPhysicalMaterial` Transmission
- **Date**: 2026-12-04
- **Status**: Accepted
- **Context**: Three.js built-in `transmission` renders an opaque background buffer before transparent meshes, which makes nested transparent cosmic organs (hood spiral galaxy, glowing SDF eyes, belly solar flare, intersecting golden orrery rings) vanish or clip behind a transmissive hood/cloak.
- **Decision**: Implement a custom physically-inspired thin-film iridescent glass `ShaderMaterial` (`src/mote/shaders/iridescentGlass.js`) rendered in explicit two-pass order (`BackSide` pass beneath inner organs, `FrontSide` pass over inner organs) with analytical Schlick Fresnel, thin-film spectral interference, dual-softbox GGX speculars, belly-core subsurface warmth, and vertex-shader cloth billowing.
- **Consequences**: Every internal cosmic organ shines cleanly through the translucent glass with true glass-shell depth and predictable high framerate across desktop and mobile WebGL2.

## ADR-004: Analytical Curved-Surface SDF Face Shader (`eyeGlow.js`)
- **Date**: 2026-12-04
- **Status**: Accepted
- **Context**: Textured/sprite eyes pixelate up close and detach from the curved head silhouette at 3/4 orbit angles.
- **Decision**: Build a contoured 3D face patch (`FaceBuilder.js`) conforming to the exact sculpted inner-head curvature (`+0.012` offset) shaded by an analytical GLSL SDF (`eyeGlow.js`) that morphs continuously between canonical `MOTE.png` happy crescents, wide curious ovals, organic blinks, delighted squints, and a subtle `w` cat-smile with HDR emissive glow.

## ADR-005: Zero-Dependency Real-Chrome CDP Visual Verification Harness
- **Date**: 2026-12-04
- **Status**: Accepted
- **Context**: Cross-agent environments (Antigravity, Codex, CI) often have system Chrome installed but may restrict heavy browser-installer postinstall scripts.
- **Decision**: Implement `scripts/verify-visual.mjs` using Node 22 native `http`, `fetch`, and `WebSocket` directly against headless Chrome's DevTools Protocol to capture multi-angle PNGs and fail on any console or WebGL errors.
