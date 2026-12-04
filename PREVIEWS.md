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
npm run dev       # Live Vite dev server at http://localhost:4180/
npm run build     # Production static bundle in dist/ (subpath-safe base: './')
npm run preview   # Preview built dist/ locally
npm run verify    # Headless real-Chrome CDP verification -> .verification/*.png
```

## Runtime Query Parameters

| Parameter | Values | Purpose |
| --- | --- | --- |
| `?env=` | `atelier` (default), `gallery`, `nocturne` | Switch studio backdrop & lighting atmosphere |
| `?mood=` | `joyful` (default), `curious`, `dreaming`, `resonant` | Start in a specific living organism mood |
| `?tier=` | `high`, `balanced`, `low` | Override adaptive DPR & selective bloom tier |
| `?calm=` | `1` | Enable reduced-motion calm mode |
| `?debug=` | `1` | Show live FPS / draw-call / triangle telemetry pill (also toggleable via `D`) |
| `?freeze=` | `1` | Freeze animation at `t = 0` for deterministic visual comparison |

## Keyboard Shortcuts

- `1` / `2` / `3` / `4`: Switch mood (`Joyful`, `Curious`, `Dreaming`, `Resonant`)
- `R`: Fly camera back to canonical Portrait framing
- `H`: Hide / Show all exhibition UI chrome
- `D`: Toggle performance diagnostics strip
