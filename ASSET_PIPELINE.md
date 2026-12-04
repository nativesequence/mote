# Production pipeline

Use Blender 4.3.2 with bundled Cycles and glTF 2.0 IO, Git LFS 3.6.1 and Pillow 13.0.0. Clone the development branch, run git lfs install --local, git lfs pull, then python3 production/references.py with the pinned Pillow version installed. The reference script verifies the original digest before deriving pixels. Keep sources, rigs and render evidence on this branch. Use git lfs fsck after pulling. A missing LFS object invalidates remote preservation. No paid services or external generator required.

Phase 1 uses authored subdivision cages, continuous cheek and muzzle volume, eyelid boundaries and separate optical layers. Compare neutral front, side and three-quarter views before costume. Correct facial forms in Blender Sculpt Mode; save subsequent editable revisions under a new filename. For Phase 2 build independently editable garment panels and accessory pieces against the established body, add thickness and seam geometry, and verify rear silhouette. For Phase 3 retopologize along deformation loops, mark UV seams under folds and behind the head, unwrap and inspect a checker, paint local color and roughness, bake high to low tangent normals, pack external texture dependencies, then derive the preliminary GLB. Inspect it by reimporting into a clean file. Preserve the native shading and describe translation losses. Rigging, deformation tests, animation and runtime optimization follow approval.

## Capability assessment

Blender starts headless, runs Python, enumerates AMD EPYC CPU through Cycles and exposes glTF export, sculpt, UV, paint and simulation operators. No GPU enumerated. Local CPU DCC supports editable mesh construction, sculpting, retopology, baking, garment simulation, shape keys, skeletons and animation. Operator presence alone does not establish production quality. Image inspection and pixel crops are available. Measurements of motion, bakes and cloth remain pending their phases.

Rodin, Tripo and Meshy were proposed in the archived project as multiview generators. No connected generator, licensed account, verified price or output ownership terms were established in this session. All three may help coarse volume recovery but require validation of licensing, commercial rights, data handling, editable mesh export and Blender import before submitting this proprietary sheet. No upload or purchase. Blender native work is locally accessible, portable, and gives the sculptor control of eye and mouth loops. Standard GLB transmits mesh and core PBR, while procedural shading needs baking or a runtime equivalent.

From the repository root, generate revision 001 with `blender -b -t 2 --python-exit-code 1 -P production/face_study.py`. Use the version of the script at the revision's original commit. To reproduce an artist-edited render directly, substitute its actual three-digit revision for NNN below.

```sh
blender -b assets/mote/source/M2-anatomy-NNN.blend -t 2 --python-exit-code 1 -P production/render.py -- 'Face front' /tmp/m2-front.png
python3 production/compare.py /tmp/m2-front.png /tmp/m2-comparison.png
sha256sum -c production/assets.sha256
```

Other stored cameras include Face three-quarter, Front anatomy and Side anatomy. CPU Cycles denoising must be disabled on the Debian build used here, which lacks OpenImageDenoise. No secrets needed.
