# PREVIEWS.md — Isolated Previews & Local Execution

Project MOTE is strictly isolated from Things Unimagined (`thingsunimagined.com`) and Native Sequence (`nativesequence.com`).

## Isolated Public Preview (GitHub Pages)

- **Repository**: https://github.com/nativesequence/mote
- **GitHub Pages Workflow**: `.github/workflows/deploy-pages.yml` (triggers on push to `main` and manual dispatch)
- **Expected Public Preview URL**: https://nativesequence.github.io/mote/
  - Note: Once pushed, ensure GitHub Pages is configured to **GitHub Actions** as the build source (Settings → Pages → Source: GitHub Actions).

## Local Development & Verification

```bash
npm install
npm run dev                  # Live Vite dev server at http://localhost:4180/
npm run build                # Production static bundle in dist/ (subpath-safe base: './')
npm run preview              # Preview built dist/ locally
npm run verify               # Headless real-Chrome CDP verification -> .verification/*.png
npm run extract-turnaround   # Regenerate docs/reference/turnaround/*.png plates from MOTE_M2_SHEET.png
```

## Instant `.glb` Sculpt Preview (No Rebuild Required)

1. Open `https://nativesequence.github.io/mote/` (or `http://localhost:4180/`).
2. Drag and drop any Rodin / Tripo3D / Meshy / Blender `.glb` file onto the canvas — or click **Load .glb** in the top-right toolbar.
3. Click **Rot 90°** if the exported sculpt needs a front-axis adjustment, toggle **Live FX** to compare raw PBR vs. live cosmic shader shimmer + floating orbital magic sphere + flickering lantern, and switch between `Sanctuary`, `Turnaround`, and `Gallery` lighting.
4. Once approved, commit the `.glb` to `public/models/mote-m2.glb` so it auto-loads as the default canonical mascot.

## Runtime Query Parameters

| Parameter | Values | Purpose |
| --- | --- | --- |
| `?env=` | `sanctuary` (default), `turnaround`, `gallery` | Switch lighting atmosphere (enchanted twilight sanctuary, neutral turnaround, bright gallery) |
| `?expr=` | `joy` (default), `wonder`, `surprise`, `curiosity`, `delight`, `thinking`, `wink` | Start in one of the 7 canonical M2 expressions |
| `?fx=` | `1` (default), `0` | Enable or disable live cosmic VFX & shader shimmer |
| `?tier=` | `high`, `balanced`, `low` | Override adaptive DPR & selective bloom tier |
| `?calm=` | `1` | Enable reduced-motion calm mode |
| `?debug=` | `1` | Show live FPS / draw-call / triangle telemetry pill (also toggleable via `D`) |
| `?freeze=` | `1` | Freeze animation at `t = 0` for deterministic visual verification |

## Keyboard Shortcuts

- `1`–`7`: Switch M2 expression (`Joy`, `Wonder`, `Surprise`, `Curiosity`, `Delight`, `Thinking`, `Wink`)
- `R`: Fly camera back to canonical `Hero 3/4` framing
- `H`: Hide / Show exhibition UI chrome
- `D`: Toggle performance diagnostics strip
