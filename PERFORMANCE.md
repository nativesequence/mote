# PERFORMANCE.md — Budgets, Telemetry & Adaptive Tiers

## Performance Targets

| Metric | Target Budget (Desktop High) | Target Budget (Mobile Balanced) | Measured (V5 High Tier) |
| --- | --- | --- | --- |
| Frame rate | 60 fps | 60 fps (30 fps floor on low-end) | 60 fps target (live GPU); deterministic single-frame verification in SwiftShader |
| Draw calls / frame (incl. post-FX) | <= 120 | <= 90 | **62–86 calls** (portrait: 86, close-up: 62) |
| Rendered triangles | <= 140k | <= 100k | **~128.6k tris** (dual-pass 10-lobe scalloped organza cloak + sculpted hood & body) |
| App JS bundle (gzipped) | <= 50 kB (excl. Three.js) | <= 50 kB | **32.84 kB gzipped** (`index.js`), Three.js chunk 139.34 kB gzipped |
| External textures / HDRIs / audio | 0 network assets | 0 network assets | **0** (100% procedural PMREM, sprites, shaders, Web Audio) |
| Console / shader errors | 0 | 0 | **0** verified in real headless Chrome |

## Quality Tiers (`src/engine/QualityTier.js`)

| Tier (`?tier=`) | Max DPR | Selective HDR Bloom | Star Density | Default On |
| --- | --- | --- | --- | --- |
| `high` | `2.0` | On (`threshold 1.12`, `strength 0.36`, 4x MSAA HalfFloat) | `1.0` | Desktop |
| `balanced` | `1.5` | On (`threshold 1.14`, `strength 0.32`, 4x MSAA HalfFloat) | `0.85` | Mobile / Tablet |
| `low` | `1.0` | Off (direct ACES WebGL2 render) | `0.65` | Manual override / low-power |

## Optimization Notes

- **Zero-Allocation Hot Loop**: `MoteOrganism.update()` reuses pre-allocated `Vector3` and typed `Float32Array` buffers; zero per-frame object allocations in the animation tick.
- **Deterministic Freeze Mode (`?freeze=1`)**: Renders on demand instead of spinning continuous `requestAnimationFrame` loops, making headless Chrome visual regression fast and reproducible in CI and agent sandboxes.
- **Diagnostics Inspection**: Press `D` (or append `?debug=1`) to inspect real-time FPS, draw calls, triangle counts, and active tier without obscuring MOTE.
