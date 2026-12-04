"""Weak-perspective hero camera fit; observations in original sheet pixel coordinates.

A least-squares pose fit describes the drawing approximately. Coordinates for the
mouth corners, eyelid canthi, lid arches and nose tip are sampled in the sculpt.
The two-dimensional observations are hand-read, with several pixels uncertainty.
"""
import json
from pathlib import Path
import numpy as np
from scipy.optimize import least_squares

root=Path(__file__).resolve().parents[1]
data=json.loads((root/"production/hero-landmarks.json").read_text())
pts=np.array([row["surface"] for row in data])
pixels=np.array([row["reference"] for row in data])
def basis(yaw,pitch,roll):
    c,s=np.cos,np.sin
    outward=np.array([s(yaw)*c(pitch),-c(yaw)*c(pitch),s(pitch)])
    right=np.array([c(yaw),s(yaw),0])
    up=np.cross(outward,right)
    return right*c(roll)+up*s(roll),up*c(roll)-right*s(roll),outward
def residual(p):
    right,up,_=basis(*p[:3])
    xy=np.column_stack([pts@right,-pts@up])*p[3]+p[4:]
    return (xy-pixels).ravel()
fit=least_squares(residual,[-.45,-.30,-.22,180,335,235],loss="soft_l1",f_scale=3,
                  bounds=([-.95,-.80,-.7,110,180,80],[-.05,.05,.2,340,480,390]))
right,up,out=basis(*fit.x[:3])
scale,tx,ty=fit.x[3:]
# Cropped study camera spans 294 source pixels in both dimensions.
width=294
cx,cy=332,235
target=right*((cx-tx)/scale)+up*((ty-cy)/scale)
config={"model":"orthographic fit; illustrated lens unknown","source_crop":[185,88,479,382],
        "ortho_scale":width/scale,"camera_location":(target+out*5).tolist(),
        "right":right.tolist(),"up":up.tolist(),"out":out.tolist(),"landmark_residual_px":dict(zip([r["name"] for r in data],np.round(np.linalg.norm(residual(fit.x).reshape(-1,2),axis=1),2)))}
(root/"production/hero-camera.json").write_text(json.dumps(config,indent=2)+"\n")
