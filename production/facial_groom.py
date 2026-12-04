"""Short directional fibers grown on the evaluated facial surface."""
from bisect import bisect_left
from itertools import accumulate
from math import sqrt
import random
import bpy
from mathutils import Vector


def add_velvet(head,material):
    rng=random.Random(807)
    deps=bpy.context.evaluated_depsgraph_get()
    evaluated=head.evaluated_get(deps)
    geom=evaluated.to_mesh()
    geom.calc_loop_triangles()
    triangles=[t for t in geom.loop_triangles if t.center.y<.10 and t.area>0]
    population=list(accumulate(t.area for t in triangles))
    coords=[]
    widths=[]
    for i in range(44000):
        tri=triangles[bisect_left(population,rng.random()*population[-1])]
        vertices=[geom.vertices[k] for k in tri.vertices]
        u=sqrt(rng.random())
        v=rng.random()
        weights=(1-u,u*(1-v),u*v)
        point=sum((a.co*w for a,w in zip(vertices,weights)),Vector())
        normal=sum((a.normal*w for a,w in zip(vertices,weights)),Vector()).normalized()
        x,y,z=point
        if abs(x)<.18 and -.30<z<.01:
            continue
        # Sweep out along the cheeks and back from the forehead.
        flow=Vector((.37*(1 if x>0 else -1),.28,-.15 if z<.15 else .26))
        flow=(flow-normal*flow.dot(normal)).normalized()
        length=rng.uniform(.003,.009)
        root=point-normal*.00035
        mid=root+length*(.30*normal+.39*flow)
        tip=root+length*(.42*normal+.88*flow)
        coords.extend([*root,*mid,*tip])
        rad=rng.uniform(.00024,.00049)
        widths.extend((rad,rad*.75,.00002))
    evaluated.to_mesh_clear()
    data=bpy.data.hair_curves.new("Cheek and brow directional fibers")
    data.add_curves([3]*(len(widths)//3))
    data.attributes["position"].data.foreach_set("vector",coords)
    radius=data.attributes.new("radius","FLOAT","POINT")
    radius.data.foreach_set("value",widths)
    groom=bpy.data.objects.new("M2 | peach fuzz",data)
    bpy.context.scene.collection.objects.link(groom)
    mat=material("Warm fine velvet fiber",(.67,.396,.263),.76)
    data.materials.append(mat)
    return groom
