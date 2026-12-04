# PERFORMANCE.md — Budgets, Telemetry & Adaptive Tiers

## Performance Targets

| Metric | Target Budget (Desktop High) | Target Budget (Mobile Balanced) | Measured (M2 Stand-In, High Tier) |
| --- | --- | --- | --- |
| Frame rate | 60 fps | 60 fps (30 fps floor on low-end) | 60 fps target (live GPU); 4/4 consecutive live animated frames steady in Chrome (`[550754, 552867, 554121, 549674]` bytes) |
| Draw calls / frame (incl. post-FX) | <= 120 | <= 90 | **59–74 calls** (`Hero 3/4`: 74, `Face`: 59) |
| Rendered triangles | <= 120k (incl. loaded `.glb`) | <= 80k | **36.7k tris** (stand-in); reserve 15k–45k tris for `public/models/mote-m2.glb` |
| App JS bundle (gzipped) | <= 65 kB (incl. `GLTFLoader` + Meshopt) | <= 65 kB | **57.29 kB gzipped** (`index.js`), Three.js chunk `153.31 kB` gz, CSS `1.94 kB` gz, Draco WASM loaded lazily on demand |
| Bundled `.glb` asset budget | <= 5 MB (Meshopt/Draco + WebP) | <= 3.5 MB | Pending `public/models/mote-m2.glb` |
| Console / shader errors | 0 | 0 | **0** verified in real headless Chrome |

## Quality Tiers (`src/engine/QualityTier.js`)

| Tier (`?tier=`) | Max DPR | Selective HDR Bloom | Star Density | Default On |
| --- | --- | --- | --- | --- |
| `high` | `2.0` | On (native HalfFloat `EffectComposer` + `OutputPass` with `needsSwap=false`, `depthTest=false`, `depthWrite=false`) | `1.0` | Desktop |
| `balanced` | `1.5` | On (native HalfFloat `EffectComposer`, no manual MSAA ping-pong) | `0.85` | Mobile / Tablet |
| `low` | `1.0` | Off (direct ACES WebGL2 render) | `0.65` | Manual override / low-power |

## Optimization & Anti-Blink Guardrails

- **Zero-Blink Post-FX Contract (`EXP-006`)**: Never attach manual `samples > 0` MSAA targets to `EffectComposer` or leave `OutputPass.needsSwap = true` / `depthTest = true`. Always guard every GLSL `pow(x, y)` base with `max(x, 1e-4)` or explicit `t * t` and clamp custom shader HDR outputs (`<= 5.5`).
- **Zero-Allocation Hot Loop**: `M2Organism.update()` and `M2CosmicEffects.update()` reuse pre-allocated `Vector3` and typed `Float32Array` buffers; zero per-frame object allocations in the animation tick.
- **Lazy Draco Decoding**: Draco decoding is initialized on demand only when a Draco-compressed `.glb` is loaded; uncompressed and Meshopt-compressed `.glb` assets decode locally with zero external network fetches.
- **Diagnostics Inspection**: Press `D` (or append `?debug=1`) to inspect real-time FPS, draw calls, triangle counts, and active tier without obscuring MOTE.
