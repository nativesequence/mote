"""Removable Phase 1 cowl fitting, independent of finished costume and ornament."""
from math import sin,cos,pi
import bpy
from mathutils.bvhtree import BVHTree
from mathutils import Vector


def make_hood(mesh,stroke,material):
    cloth=material("Fitting | violet broadcloth",(.113,.042,.158),.62)
    lining=material("Fitting | plum interior",(.047,.017,.074),.77)
    binding=material("Fitting | ochre braid",(.54,.256,.061),.48)
    cloth.node_tree.nodes["Principled BSDF"].inputs["Sheen Weight"].default_value=.35
    # Straight-grain opening: narrow crown, wide cheek space, inward-folded throat.
    controls=[(0,.547),(.244,.493),(.469,.335),(.670,.104),(.853,-.148),(.893,-.273),
              (.811,-.397),(.595,-.465),(.341,-.488),(.120,-.545),(0,-.566)]
    controls+= [(-x,z) for x,z in reversed(controls[1:-1])]
    count=len(controls)
    rail=[]
    for i in range(count):
        a,b,c,d=[Vector(controls[k%count]) for k in (i-1,i,i+1,i+2)]
        for step in range(6):
            u=step/6
            rail.append(.5*(2*b+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u**3))
    deps=bpy.context.evaluated_depsgraph_get()
    cranial_surface=BVHTree.FromObject(bpy.data.objects["M2 | continuous facial sculpt"],deps)
    rings=[]
    for index,(depth,x_scale,z_scale,z_lift) in enumerate([
        (-.53,1,1,0),(-.52,1.013,1.012,.002),(-.47,1.026,1.065,.012),
        (-.32,1.024,1.16,.034),(-.12,1.00,1.22,.061),(.14,.979,1.23,.065),
        (.35,.94,1.16,.055),(.52,.81,.97,.085),(.63,.62,.76,.09),
        (.704,.40,.48,.09),(.741,.17,.21,.092),(.751,.024,.028,.095)]):
        ring=[]
        for j,(x,z) in enumerate(rail):
            t=j/len(rail)*2*pi
            drape=(.014*sin(5*t+index*.27)+.011*sin(9*t-index*.23))*sin(pi*index/12)
            point=Vector((x*(x_scale+drape),depth+.13*abs(x)**1.8+.036*sin(t)*cos(t),
                         z*z_scale+z_lift+drape*sin(t)))
            axis=Vector((0,point.y,0))
            radial=point-axis
            hit,_,_,distance=cranial_surface.ray_cast(axis,radial.normalized())
            if hit is not None and radial.length<distance+.072:
                point=axis+radial.normalized()*(distance+.072)
            ring.append(tuple(point))
        rings.append(ring)
    N=len(rail)
    faces=[(i*N+j,i*N+(j+1)%N,(i+1)*N+(j+1)%N,(i+1)*N+j) for i in range(len(rings)-1) for j in range(N)]
    faces.append(tuple(range((len(rings)-1)*N,len(rings)*N)))
    hood=mesh("FIT | cowl crown and draped opening",[p for row in rings for p in row],faces,cloth,2)
    hood.data.materials.append(lining)
    thick=hood.modifiers.new("Lined textile thickness","SOLIDIFY")
    thick.thickness=.019
    thick.material_offset=1
    rim=stroke("FIT | opening binding",rings[0][::2],binding,.014)
    rim.data.splines[0].use_cyclic_u=True
    # Isolate the fitting so artists can evaluate the entire uncovered skull.
    group=bpy.data.collections.new("FIT | removable silhouette guide")
    bpy.context.scene.collection.children.link(group)
    for ob in (hood,rim):
        for parent in list(ob.users_collection):
            parent.objects.unlink(ob)
        group.objects.link(ob)
    return group
