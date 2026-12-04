"""Export selected character meshes and curves for diagnostic interchange.

Run in a copy of a numbered source. Source materials remain definitive.
"""
import sys
from pathlib import Path
import bpy

target=Path(sys.argv[sys.argv.index("--")+1]).resolve()
if target.exists():
    raise SystemExit("Choose a new destination to preserve earlier exports")
target.parent.mkdir(parents=True,exist_ok=True)
bpy.ops.object.select_all(action="DESELECT")
for ob in bpy.context.scene.objects:
    if ob.type in {"MESH","CURVE"} and not ob.name.startswith("Studio |") and ob.name not in {"Studio sweep","Infinity cove"}:
        ob.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(target),export_format="GLB",use_selection=True,
                          export_apply=True,export_animations=False)
