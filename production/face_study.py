"""Build the first editable M2 anatomical study. Coordinates in head-centered units."""
import math
from pathlib import Path
import bpy
from mathutils import Vector
from math import sin, cos, pi, exp, sqrt, atan2

ROOT = Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
bpy.context.preferences.filepaths.save_version = 0
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 80
scene.cycles.use_denoising = False
scene.world = bpy.data.worlds.new("Neutral photographic studio")
scene.world.use_nodes = True
scene.world.node_tree.nodes["Background"].inputs[0].default_value = (.45,.405,.40,1)
scene.world.node_tree.nodes["Background"].inputs[1].default_value = .34

def material(name, color, roughness=.45, metallic=0):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color,1)
    mat.use_nodes = True
    bs = mat.node_tree.nodes.get("Principled BSDF")
    bs.inputs["Base Color"].default_value = (*color,1)
    bs.inputs["Roughness"].default_value = roughness
    bs.inputs["Metallic"].default_value = metallic
    return mat

def mesh(name, points, faces, mat, subdiv=0):
    data = bpy.data.meshes.new(name)
    data.from_pydata(points, [], faces)
    data.update()
    ob = bpy.data.objects.new(name,data)
    scene.collection.objects.link(ob)
    ob.data.materials.append(mat)
    for f in data.polygons:
        f.use_smooth = True
    if subdiv:
        mod = ob.modifiers.new("Sculpt smoothing","SUBSURF")
        mod.levels = mod.render_levels = subdiv
    return ob

def loft(name, rings, mat, subdiv=2):
    count = len(rings[0])
    faces = [(r*count+i,r*count+(i+1)%count,(r+1)*count+(i+1)%count,(r+1)*count+i)
             for r in range(len(rings)-1) for i in range(count)]
    faces.extend([tuple(reversed(range(count))),tuple(range((len(rings)-1)*count,len(rings)*count))])
    return mesh(name,[p for ring in rings for p in ring],faces,mat,subdiv)

def form(name, sections, mat):
    return loft(name,[[(cx+rx*cos(i*pi/16),cy+ry*sin(i*pi/16),z) for i in range(32)]
                      for z,cx,cy,rx,ry in sections],mat)

def stroke(name, coords, mat, thickness, radii=None):
    data = bpy.data.curves.new(name,"CURVE")
    data.dimensions = "3D"
    data.resolution_u = 8
    data.bevel_depth = thickness
    data.bevel_resolution = 3
    s = data.splines.new("BEZIER")
    s.bezier_points.add(len(coords)-1)
    for i,(point,coord) in enumerate(zip(s.bezier_points,coords)):
        point.co = coord
        point.handle_left_type = point.handle_right_type = "AUTO"
        if radii is not None:
            point.radius = radii[i]
    ob = bpy.data.objects.new(name,data)
    scene.collection.objects.link(ob)
    data.materials.append(mat)
    return ob

skin = material("Peach velvet | painted malar color",(.9,.64,.46),.5)
bs = skin.node_tree.nodes["Principled BSDF"]
bs.inputs["Subsurface Weight"].default_value = .09
bs.inputs["Subsurface Radius"].default_value = (.45,.19,.11)
bs.inputs["Subsurface Scale"].default_value = .075
bs.inputs["Sheen Weight"].default_value = .12
nodes = skin.node_tree.nodes
attr = nodes.new("ShaderNodeVertexColor")
attr.layer_name = "Complexion"
skin.node_tree.links.new(attr.outputs["Color"],bs.inputs["Base Color"])
pore = nodes.new("ShaderNodeTexNoise")
pore.inputs["Scale"].default_value = 310
bump = nodes.new("ShaderNodeBump")
bump.inputs["Strength"].default_value = .13
bump.inputs["Distance"].default_value = .0016
skin.node_tree.links.new(pore.outputs["Fac"],bump.inputs["Height"])
skin.node_tree.links.new(bump.outputs["Normal"],bs.inputs["Normal"])
limb = material("Warm ivory | body study",(.86,.53,.36))
lash = material("Warm umber upper lid",(.023,.007,.014),.52)
brow = material("Velvet eyebrow",(.19,.085,.053),.68)
mouth = material("Inner mouth",(.11,.021,.021))
sclera = material("Warm opaline sclera",(.94,.865,.83),.25)
pupil = material("Pupil depth",(.007,.0025,.004),.17)
iris = material("Iris | radial violet and amber stroma",(.13,.035,.07),.27)
color = iris.node_tree.nodes.new("ShaderNodeVertexColor")
color.layer_name = "Stroma"
iris.node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value = .015
iris.node_tree.links.new(color.outputs[0],iris.node_tree.nodes["Principled BSDF"].inputs["Base Color"])
cornea = material("Clear cornea | air interface",(.998,.995,.99),.035)
bs = cornea.node_tree.nodes["Principled BSDF"]
bs.inputs["Transmission Weight"].default_value = 1
bs.inputs["IOR"].default_value = 1.376

# Forehead, sockets, cheek pads, philtrum and nose share the cranial cage.
def cranium(u,v):
    h = sin(v)
    r = max(0,cos(v))**.81
    x = .72*r*sin(u)*(1-.045*h)
    z = .62*h
    if h<0:
        z += .112*h*h
    front = max(0,cos(u))
    y = -.54*r*cos(u)
    def relief(cx,cz,sx,sz):
        return exp(-((abs(x)-cx)/sx)**2-((z-cz)/sz)**2)
    y -= front*(.107*relief(.39,-.135,.244,.166)+.077*relief(0,-.23,.31,.14)
                +.021*relief(0,.012,.11,.105)+.069*relief(0,-.027,.105,.058)
                +.015*relief(.068,-.053,.045,.035)+.037*relief(.28,.26,.20,.10))
    return Vector((x,y,z))

def at_surface(x,z):
    # Invert the sculpt profile so the entire lip and eyelid surround follows
    # the original cheek curvature, even where loops travel a long distance.
    h = z/.62 if z>=0 else (-.62+sqrt(.62**2+4*.112*z))/(2*.112)
    v = math.asin(max(-1,min(1,h)))
    u = math.asin(max(-1,min(1,x/(.72*cos(v)**.81*(1-.045*h)))))
    return cranium(u,v)

U,V = 96,64
patches = [(34,47,28,44,-1),(49,62,28,44,1),(42,54,18,29,0)]
pts,faces,indices = [],[],{}
def put(p):
    pts.append(Vector(p))
    return len(pts)-1

def uv(i,j):
    key = (i%U if j not in (0,V) else 0,j)
    if key not in indices:
        indices[key] = put(cranium((key[0]/U-.5)*2*pi,(j/V-.5)*pi))
    return indices[key]

for j in range(V):
    for i in range(U):
        if any(a<=i<b and c<=j<d for a,b,c,d,k in patches):
            continue
        q = [uv(i,j),uv(i+1,j),uv(i+1,j+1),uv(i,j+1)]
        faces.append(list(dict.fromkeys(q)))

def strip(outer,inner):
    for n in range(len(outer)):
        m = (n+1)%len(outer)
        faces.append((outer[n],outer[m],inner[m],inner[n]))

ex,ey,ez = .255,-.408,.093
rx,ry,rz = .222,.149,.211
# Orbit frames are oblique to the facial mid-line. This controls the far
# canthus in profile independently of corneal gaze direction.
orbital_angle = math.radians(23)
def orbit_vector(side,p):
    c,s=cos(orbital_angle),side*sin(orbital_angle)
    return Vector((c*p[0]-s*p[1],s*p[0]+c*p[1],p[2]))
def lid_point(side,ang):
    C,S=cos(ang),sin(ang)
    dx=.203*C
    dz=(.172 if S>0 else .120)*S-.041*C*C-.014*C*side
    depth=-ry*sqrt(max(.002,1-(dx/rx)**2-(dz/rz)**2))
    return Vector((side*ex,ey,ez))+orbit_vector(side,(dx,depth-.001,dz))
def front_of_eye(side,x,z):
    # Solve the rotated ellipsoid equation at the projected skin location.
    c,s=cos(orbital_angle),side*sin(orbital_angle)
    X=x-side*ex
    a=s*s/rx**2+c*c/ry**2
    b=2*X*c*s*(1/rx**2-1/ry**2)
    v=X*X*(c*c/rx**2+s*s/ry**2)+((z-ez)/rz)**2-1
    disc=b*b-4*a*v
    return ey+(-b-sqrt(disc))/(2*a) if disc>0 else None
for a,b,c,d,side in patches:
    bounds = ([(i,c) for i in range(a,b)] + [(b,j) for j in range(c,d)]
              + [(i,d) for i in range(b,a,-1)] + [(a,j) for j in range(d,c,-1)])
    angles = [atan2((2*j-c-d)/(d-c),(2*i-a-b)/(b-a)) for i,j in bounds]
    outside = [uv(i,j) for i,j in bounds]
    boundary = [pts[n] for n in outside]
    target = []
    for ang in angles:
        C,S = cos(ang),sin(ang)
        if side:
            target.append(lid_point(side,ang))
        else:
            x = .146*C*(1+.105*S)
            z = -.161+.032*C*C+(.026 if S>0 else .117)*S
            target.append(at_surface(x,z))
    prev = outside
    for t in (.28,.56,.78,.92,1):
        row = []
        for p,q,ang in zip(boundary,target,angles):
            loc = p.lerp(q,t)
            loc.y = at_surface(loc.x,loc.z).y
            if side:
                loc.y += (q.y-at_surface(q.x,q.z).y)*t**2
                ocular_y=front_of_eye(side,loc.x,loc.z)
                if ocular_y is not None:
                    loc.y=min(loc.y,ocular_y-.002)
            loc.y -= (.010 if side else .007)*sin(t*pi)
            row.append(put(loc))
        strip(prev,row)
        prev = row
    if side:
        angles=[i*pi/40 for i in range(41)]
        lid=[lid_point(side,ang)+Vector((0,-.003,0)) for ang in angles]
        taper=[.08+.92*sin(ang)**.54 for ang in angles]
        stroke("Upper eyelid margin "+str(side),lid,lash,.015,taper)
    else:
        inner = [put(q+Vector((-.035*q.x,.013,-.001))) for q in target]
        strip(prev,inner)
        back = [tuple((q.x*.91,q.y+.075,q.z)) for q in target]
        # A sculpted oral bowl sits behind pink inner lips and the tongue.
        border = [pts[i] for i in inner]
        layers = [border,[Vector(v) for v in back]]
        layers.append([Vector((q.x*.53,q.y+.095,-.196+(q.z+.196)*.55)) for q in target])
        layers.append([Vector((q.x*.01,q.y+.097,-.195)) for q in target])
        loft("Smile | inner oral bowl",layers,mouth,1)

head = mesh("M2 | continuous facial sculpt",pts,faces,skin,2)
complexion = head.data.color_attributes.new(name="Complexion",type="FLOAT_COLOR",domain="POINT")
for i,(x,y,z) in enumerate(pts):
    blush = exp(-((abs(x)-.40)/.185)**2-((z+.090)/.085)**2)*max(0,min(1,-y*2))
    nose = exp(-(x/.11)**2-((z+.047)/.069)**2)*max(0,-y)
    complexion.data[i].color = (.83+.065*blush,.481-.28*blush-.11*nose,.295-.11*blush-.06*nose,1)

def globe(name, center, scale, mat):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=36,location=center)
    ob = bpy.context.object
    ob.name = name
    ob.scale = scale
    ob.data.materials.append(mat)
    for f in ob.data.polygons:
        f.use_smooth=True
    return ob

tongue_mat = material("Rose tongue",(.62,.155,.12),.41)
teeth_mat = material("Soft ivory tooth band",(.96,.81,.62),.32)
base_y = at_surface(0,-.229).y
globe("Rounded tongue visible behind lip",(0,base_y+.059,-.250),(.090,.028,.037),tongue_mat)
base_y = at_surface(0,-.155).y
globe("Upper incisor arc",(0,base_y+.055,-.136),(.132,.038,.031),teeth_mat)

for side in (-1,1):
    center = Vector((side*ex,ey,ez))
    direction = Vector((.30-side*.28,-1,.29)).normalized()
    east = Vector((1,0,0))
    east = (east-direction*east.dot(direction)).normalized()
    north = direction.cross(east)
    def optical_point(angle,theta,offset=0):
        normal = direction*cos(angle)+(east*cos(theta)+north*sin(theta))*sin(angle)
        return center + orbit_vector(side,Vector((rx*normal.x,ry*normal.y,rz*normal.z)) + direction*offset)

    # One pigment surface, with a recessed pupil and radial iris relief.
    # Its polygons never cross the sclera or transparent anterior surface.
    n = 96
    meridians = [.0005,.14,.29,.385,.408,.45,.51,.56,.61,.65,.681,.70]
    meridians += [.73+i*(pi-.731)/38 for i in range(39)]
    ip = []
    meridians = [a*.91 if a<.74 else a for a in meridians]
    for angle in meridians:
        recess = -.004*(1-min(1,angle/.70))**2
        ip.extend(optical_point(angle,2*pi*i/n,recess) for i in range(n))
    quads = [(j*n+i,(j+1)*n+i,(j+1)*n+(i+1)%n,j*n+(i+1)%n) for j in range(len(meridians)-1) for i in range(n)]
    globe_mesh = mesh("Ocular globe | pigment and sclera "+str(side),ip,quads,iris)
    globe_mesh.data.materials.append(sclera)
    for face in globe_mesh.data.polygons:
        if meridians[face.index//n]>=.637:
            face.material_index=1
    paint = globe_mesh.data.color_attributes.new(name="Stroma",type="FLOAT_COLOR",domain="POINT")
    for j,r in enumerate(meridians):
        for i in range(n):
            angle=2*pi*i/n
            fiber=.71+.14*sin(39*angle+3*r)+.09*cos(26*angle-3*r)
            glow=exp(-((r-.50)/.105)**2)*fiber
            amber=(1-sin(angle))/2
            paint.data[j*n+i].color=(.003+glow*.77*(.11+.40*amber),.0008+glow*(.010+.076*amber),.004+glow*(.19-.14*amber),1)
    # Optical cap uses a transmitted straight ray plus dielectric reflection.
    # This thin-interface model avoids intersecting a flat back cap with the iris.
    cn = cornea.node_tree.nodes
    if not cn.get("Tear film Fresnel"):
        fresnel = cn.new("ShaderNodeFresnel")
        fresnel.name="Tear film Fresnel"
        fresnel.inputs["IOR"].default_value=1.376
        mix = cn.new("ShaderNodeMixShader")
        reflection=cn.new("ShaderNodeBsdfGlossy")
        reflection.inputs["Roughness"].default_value=.042
        for source,dest in [(fresnel.outputs[0],mix.inputs[0]),(cn.new("ShaderNodeBsdfTransparent").outputs[0],mix.inputs[1]),(reflection.outputs[0],mix.inputs[2]),(mix.outputs[0],cn["Material Output"].inputs["Surface"])]:
            cornea.node_tree.links.new(source,dest)
    rings = [.0005,.14,.29,.45,.57,.70,.78]
    cp = [optical_point(r,2*pi*i/n,.001+.006*(1-(r/.78)**2)) for r in rings for i in range(n)]
    film=mesh("Corneal tear interface "+str(side),cp,quads[:(len(rings)-1)*n],cornea)
    film.visible_shadow=False
    # Reflected studio cards are genuine scene geometry. Their positions are
    # calibrated against the hero camera, and their reflections move with view.
    import json
    hero_pose=json.loads((ROOT/"production/hero-camera.json").read_text())
    r,angle=.31,2.12
    def corneal_surface(r,a):
        return optical_point(r,a,.001+.006*(1-(r/.78)**2))
    q=corneal_surface(r,angle)
    dr=corneal_surface(r+.001,angle)-q
    da=corneal_surface(r,angle+.001)-q
    normal=dr.cross(da).normalized()
    towards=(Vector(hero_pose["camera_location"])-q).normalized()
    ray=(2*normal.dot(towards)*normal-towards).normalized()
    location=q+ray*2
    tang=ray.cross(Vector((0,0,1))).normalized()
    bitang=ray.cross(tang).normalized()
    cardmat=material("Reflected studio window "+str(side),(1,1,1))
    cardbs=cardmat.node_tree.nodes["Principled BSDF"]
    cardbs.inputs["Emission Color"].default_value=(1,.92,.81,1)
    cardbs.inputs["Emission Strength"].default_value=30
    cardmesh=mesh("Studio | eye reflection card "+str(side),
                  [location+.116*(tang*cos(i*pi/20)+bitang*sin(i*pi/20)) for i in range(40)],
                  [tuple(range(40))],cardmat)
    cardmesh.visible_camera=cardmesh.visible_diffuse=cardmesh.visible_shadow=False
    cardmesh.visible_transmission=cardmesh.visible_volume_scatter=False
    browpoints = [cranium(side*u,v)+Vector((0,-.008,0)) for u,v in [(.23,.463),(.34,.501),(.47,.51),(.595,.467),(.696,.416)]]
    stroke("Soft brow "+str(side),browpoints,brow,.024,[.20,.75,1,.69,.12])
    # Small paired nostril accents follow the cap of the modeled nose.
    nostril_points=[cranium(side*u,-.105)+Vector((0,-.0025,0)) for u in (.073,.095,.12)]
    stroke("Nostril fold "+str(side),nostril_points,brow,.005,[.16,.80,.1])

import random
rng = random.Random(27)
freckle_mat = material("Sun freckles | peach sepia",(.51,.244,.16),.63)
fp,ff = [],[]
for side in (-1,1):
    for index in range(31):
        x=side*(.26+.29*rng.random())
        z=-.090+.029*rng.gauss(0,1)+.05*(abs(x)-.32)
        r=rng.uniform(.0017,.005)
        ring=[]
        for i in range(10):
            angle=2*pi*i/10
            q=at_surface(x+r*cos(angle),z+.73*r*sin(angle))
            q.y-=.002
            ring.append(len(fp))
            fp.append(q)
        ff.append(ring)
mesh("Malar freckles",fp,ff,freckle_mat)
# Anatomical envelope is derived independently from the sole-to-chin interval.
form("M2 | torso envelope",[(-1.57,0,.05,.19,.17),(-1.53,0,.052,.33,.25),(-1.31,0,.028,.42,.31),(-1.13,0,.015,.424,.332),(-.91,0,.03,.357,.272),(-.72,0,.036,.319,.238),(-.605,0,.03,.28,.21),(-.53,0,.03,.18,.17),(-.44,0,.03,.16,.15)],limb)
for sign in (-1,1):
    form("Leg and foot envelope "+str(sign),[(-1.99,.25*sign,-.096,.175,.21),(-1.947,.25*sign,-.09,.175,.224),(-1.89,.252*sign,-.07,.153,.198),(-1.82,.25*sign,.04,.128,.145),(-1.69,.232*sign,.06,.15,.158),(-1.51,.218*sign,.056,.173,.187),(-1.38,.208*sign,.054,.148,.16)],limb)
    form("Arm and palm envelope "+str(sign),[(-1.40,.50*sign,-.092,.062,.069),(-1.37,.508*sign,-.095,.096,.077),(-1.27,.51*sign,-.08,.107,.088),(-1.20,.50*sign,-.043,.079,.08),(-1.11,.484*sign,-.02,.086,.095),(-.99,.445*sign,.005,.094,.102),(-.84,.38*sign,.025,.113,.107),(-.74,.32*sign,.03,.105,.105)],limb)

for side in (-1,1):
    for i in range(3):
        cx=side*(.503+(i-1)*.063)
        z=-1.47+.022*abs(i-1)+.010*i
        form("Finger envelope",[(z,cx,-.122,.011,.013),(z+.017,cx,-.119,.031,.033),
             (z+.055,cx,-.102,.039,.042),(-1.363,cx,-.089,.039,.045),(-1.29,cx,-.079,.036,.043)],limb)
    form("Thumb envelope",[(-1.345,.407*side,-.165,.017,.02),(-1.334,.402*side,-.16,.037,.036),
         (-1.297,.407*side,-.152,.042,.044),(-1.237,.445*side,-.096,.05,.047),(-1.216,.47*side,-.083,.054,.041)],limb)
body_parts=[ob for ob in scene.objects if "envelope" in ob.name.lower()]
bpy.ops.object.select_all(action="DESELECT")
for ob in body_parts:
    ob.select_set(True)
bpy.context.view_layer.objects.active=body_parts[0]
bpy.ops.object.convert(target="MESH")
bpy.ops.object.join()
body=bpy.context.object
body.name="M2 | continuous body and digits - sculpt base"
body.data.remesh_voxel_size=.011
bpy.ops.object.voxel_remesh()
smooth=body.modifiers.new("Relax fused tissue","SMOOTH")
smooth.factor=.56
smooth.iterations=3
for poly in body.data.polygons:
    poly.use_smooth=True

def aim(ob, target):
    ob.rotation_euler=(Vector(target)-ob.location).to_track_quat("-Z","Y").to_euler()

def area(name,location,size,power,color):
    data=bpy.data.lights.new(name,"AREA")
    data.energy=power
    data.shape="DISK"
    data.size=size
    data.color=color
    ob=bpy.data.objects.new(name,data)
    scene.collection.objects.link(ob)
    ob.location=location
    if name.startswith("Fill") or name.startswith("Bounce"):
        ob.visible_glossy=False
    aim(ob,(0,0,-.28))

area("Key | large softbox",(-2.8,-3.8,4),1.25,365,(1,.91,.82))
area("Fill | broad silk",(3,-3,1.4),3.5,190,(.88,.90,1))
area("Bounce | reflector",(0,-3,-.95),2,45,(1,.85,.74))
area("Edge | bounce",(1,2.1,2.7),2,295,(1,.82,.67))
catch_location=(1.64,-2.65,1.85)
area("Eye light | upper window",catch_location,.68,130,(1,.96,.92))
ground = material("Studio sweep | muted slate",(.128,.147,.173),.83)
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-1.991))
bpy.context.object.name="Studio sweep"
bpy.context.object.data.materials.append(ground)

sweep_section=[(-4,-2.0),(1,-2.0),(2,-2.0),(2.8,-1.92),(3.35,-1.6),(3.8,-1),(4,-.25),(4,4)]
mesh("Infinity cove",[(x,y,z) for y,z in sweep_section for x in (-20,20)],
     [(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(sweep_section)-1)],ground,2)
def camera(name,location,target,scale):
    data=bpy.data.cameras.new(name)
    data.type="ORTHO"
    data.ortho_scale=scale
    ob=bpy.data.objects.new(name,data)
    scene.collection.objects.link(ob)
    ob.location=location
    aim(ob,target)
    return ob

camera("Front anatomy",(0,-6,-.54),(0,0,-.66),2.95)
camera("Side anatomy",(6,-.008,-.54),(0,0,-.66),2.95)
camera("Face front",(-.47,-5,.10),(0,0,-.005),1.85)
camera("Face three-quarter",(-2.05,-4.6,-.65),(0,0,-.005),1.85)
# Export actual anatomical correspondences used for repeatable camera registration.
import json
from mathutils import Matrix
observations=[]
def landmark(name,p,ref):
    observations.append({"name":name,"surface":list(p),"reference":ref})
for side,label,reference in [
    (-1,"near",[(266,263),(335,244),(297,207),(296,265)]),
    (1,"far",[(408,224),(371,211),(379,185),(394,228)])]:
    for angle,name,ref in zip(([pi,0,pi/2,-pi/2] if side<0 else [0,pi,pi/2,-pi/2]),
                               ["outer","inner","upper","lower"],reference):
        landmark(label+" "+name,lid_point(side,angle),ref)
landmark("nose tip",at_surface(0,-.030),[372,228])
landmark("smile near",at_surface(-.146,-.129),[357,253])
landmark("smile far",at_surface(.146,-.129),[396,242])
landmark("lower lip",at_surface(0,-.278),[380,278])
if "--landmarks" in __import__("sys").argv:
    (ROOT/"production/hero-landmarks.json").write_text(json.dumps(observations,indent=2)+"\n")
    raise SystemExit(0)
config=json.loads((ROOT/"production/hero-camera.json").read_text())
hc=camera("Hero registered",config["camera_location"],(0,0,0),config["ortho_scale"])
hc.rotation_euler=Matrix([config["right"],config["up"],config["out"]]).transposed().to_euler()
import sys
sys.path.insert(0,str(ROOT/"production"))
from facial_groom import add_velvet
add_velvet(head,material)
from hood_fit import make_hood
make_hood(mesh,stroke,material)
scene.camera=hc
scene.render.resolution_percentage=100
scene.render.resolution_x=scene.render.resolution_y=512
scene.render.image_settings.file_format="PNG"
scene.view_settings.view_transform="AgX"
scene.render.film_transparent=False
bpy.ops.object.select_all(action="DESELECT")
head.select_set(True)
bpy.context.view_layer.objects.active = head
for area_ui in bpy.context.screen.areas:
    if area_ui.type=="VIEW_3D":
        area_ui.spaces.active.region_3d.view_perspective="CAMERA"
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/"assets/mote/source/M2-anatomy-006.blend"),compress=True)
