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

## External-tool assessment, December 2026

Meshy documents paid-only multiview inputs. Free outputs carry CC BY 4.0. Its help center describes private ownership on qualifying paid plans when the model remains unpublished in its community and input rights are clear. The planned contribution would be a rough whole-costume volume, followed by Blender retopology and separate eyes. A generated GLB can move between agents but cannot establish sculpt layers or a deformation-ready face. No subscription, checkout price or API access was verified here. [Multiview](https://help.meshy.ai/en/articles/12634481-how-to-use-multi-view) · [Ownership](https://help.meshy.ai/en/articles/10137554-what-is-the-ownership-of-the-generated-models)

Tripo lists multiview, segmentation, integrations with Blender and paid commercial rights. Its pricing guide lists the Pro monthly price as about USD 20; actual account price and terms would need verification. Source ownership for this project remains unresolved until the applicable contract is reviewed. Its documented GLB/OBJ exports could serve as editable garment or pack studies. The fused costume and face would still need inspection before any browser export. [Pricing and credits](https://www.tripo3d.ai/product-doc/getting-started/pricing-credits) · [Export formats](https://developers.tripo3d.ai/showcase)

Rodin accepts optional multiview references and exports GLB, FBX and OBJ. High-poly quad options depend on plan. This may help establish back-of-hood volume and equipment spacing. Source ownership, account-specific pricing and commercial rights require plan verification; no access or budget is established. A Blender-imported mesh and its original export would both have to be preserved with the license. [Capabilities](https://hyper3d.ai/help/articles/what-features-does-hyper3d-have) · [Plans](https://hyper3d.ai/pricing)

Local Blender remains the selected workflow. No proprietary sheet was submitted to any generator. The offline comparison tests actual modeled likeness with recoverable native sources.

For 004 and later the authoring script at each respective revision consumes the checked-in production/hero-camera.json. For camera recalibration after geometry edits, run the builder with an additional `-- --landmarks` argument, run `python3 production/register_hero.py` and rerun the builder. Python dependencies are pinned in production/requirements.txt. Render the stored camera named Hero registered and run `python3 production/hero_comparison.py NNN` to produce a comparison and overlay. The original is never modified.

## Clean-machine recovery

```sh
git clone --branch rebirth/m2-the-explorer https://github.com/nativesequence/mote.git
cd mote
git lfs install --local
git lfs pull
git lfs checkout
git lfs fsck
sha256sum -c production/assets.sha256
```

On an unconfigured machine the first checkout can contain short text pointers with a .blend extension. Install the local LFS filters before pulling and checking out. The checksum test checks actual payload bytes. A fresh clone at e008056 retrieved every listed asset and opened the 004 native scene in Blender.

The diagnostic export command is `blender -b assets/mote/source/M2-anatomy-004.blend -t 2 --python-exit-code 1 -P production/export_mesh.py -- /tmp/m2-diagnostic.glb`. This includes editable-derived geometry with modifiers evaluated, omits the studio, and requires a new destination. A clean-scene glTF reimport reported 16 mesh datablocks and 11 materials for revision 004. The diagnostic is a topology interchange test. Blender's tear shader, tissue shading and eye pigment require runtime material translation; no visual parity test has passed.
