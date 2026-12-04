# Project MOTE — The Impossible Organism

> **M2 — The Explorer** · *"A living companion for exploring the unimaginable."*  
> Isolated 3D collectible showcase & live cosmic shader engine for **Things Unimagined**.

![Canonical MOTE M2 — The Explorer Character Sheet](docs/reference/MOTE_M2_SHEET.png)

## Hybrid Collectible `.glb` + Live Cosmic Shader Workflow

To guarantee an **exact Pixar / collectible-sculpt match** to `docs/reference/MOTE_M2_SHEET.png`, this repository uses a **Hybrid `.glb` + Live Shader** architecture:

1. **Ready-to-Use Multi-View Turnaround Plates** (`docs/reference/turnaround/`):
   - `01-front.png`, `02-three-quarter.png`, `03-side.png`, `04-back.png`, `05-three-quarter-back.png` (512×512 aligned studio plates) + `00-hero-reference.png` (high-res hero material/lighting reference).
   - Feed `01-front.png`, `03-side.png`, and `04-back.png` (plus `02-three-quarter.png` / `05-three-quarter-back.png` where supported) into **Hyper3D Rodin Gen-2**, **Tripo3D v2.5+**, or **Meshy-5** multi-view Image-to-3D to export `mote-m2.glb`.
2. **Instant Preview or Permanent Commit**:
   - **Test live right now**: Drag and drop your `.glb` onto https://nativesequence.github.io/mote/ (or click **Load .glb** in the dock).
   - **Commit permanently**: Save the exported sculpt to `public/models/mote-m2.glb` — the app auto-loads it on boot, normalizes scale/grounding, upgrades PBR lighting, and injects live pulsing cosmic starlight into the head tendrils, belly spiral galaxy, and lantern alongside the floating orbital magic sphere.

## Quick Start

```bash
npm install
npm run dev         # Live Vite dev server (http://localhost:4180)
npm run build       # Subpath-safe static bundle to dist/
npm run verify      # Headless Chrome visual & live-frame blink verification
npm run turnaround  # Re-extract clean turnaround plates from docs/reference/MOTE_M2_SHEET.png
```

## Cross-Agent Continuity Documentation

Always read all eleven continuity files before editing:
`AGENTS.md`, `PROJECT_MOTE.md`, `HANDOFF.md`, `ART_DIRECTION.md`, `ARCHITECTURE.md`, `STATE.md`, `NEXT.md`, `DECISIONS.md`, `EXPERIMENTS.md`, `PREVIEWS.md`, and `PERFORMANCE.md`.
