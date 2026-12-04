# Resume M2 — The Explorer

Things Unimagined's M2 has a gold-edged violet hood and split embroidered cloak around a warm ivory face and luminous torso. The locked attachment is `references/original/M2-Rebirth.jpg`. The older PNG on main shows a different costume.

Phase 1, anatomical study 005. Saved oblique orbital assemblies, removable hood fitting, four neutral renders and registered hero comparison. Current authored file is `assets/mote/source/M2-anatomy-005.blend`. Correct cowl clearance, lower lid contour, cheek volume and eye reflections. See VALIDATION.md for visible defects. The source and camera lights are packed inside the scene. There is no approved master, runtime export or deployed rebirth viewer. The Astra exit checkpoint remains open.

Use git clone --branch rebirth/m2-the-explorer https://github.com/nativesequence/mote.git then run git lfs install --local, git lfs pull and git lfs checkout. Verify the files with sha256sum -c production/assets.sha256. The archival branch is archive/pre-rebirth-d62af84. The verified remote commit before this record was e008056bf6d22c2c2719d12c3fd3ff15cba00689. Resolve the branch tip with git ls-remote origin refs/heads/rebirth/m2-the-explorer and compare with git rev-parse HEAD. The record cannot embed its own commit hash.

Open with blender assets/mote/source/M2-anatomy-005.blend. To render the latest face use the command in ASSET_PIPELINE.md with revision 005. Compare the outputs listed in CHECKPOINT.json against the front crop and hero. Offline rendering is the rebirth entry point. For the historical application, run npm ci then npm run dev. Continue this study across model changes.
