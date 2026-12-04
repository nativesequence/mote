"""Render a stored camera from a saved scene, including all artist edits."""
from pathlib import Path
import sys
import bpy
camera, output = sys.argv[sys.argv.index("--")+1:]
scene = bpy.context.scene
scene.camera = bpy.data.objects[camera]
path = Path(output).resolve()
path.parent.mkdir(parents=True,exist_ok=True)
scene.render.filepath = str(path)
bpy.ops.render.render(write_still=True)
