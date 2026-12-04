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
scene.cycles.samples = 32
scene.cycles.use_denoising = False
scene.world = bpy.data.worlds.new("Neutral photographic studio")
scene.world.use_nodes = True
scene.world.node_tree.nodes["Background"].inputs[0].default_value = (.4,.43,.5,1)
scene.world.node_tree.nodes["Background"].inputs[1].default_value = .45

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
limb = material("Warm ivory | body study",(.88,.61,.43))
lash = material("Warm umber upper lid",(.039,.016,.017),.52)
brow = material("Velvet eyebrow",(.19,.085,.053),.68)
mouth = material("Inner mouth",(.11,.021,.021))
sclera = material("Warm opaline sclera",(.94,.865,.83),.25)
pupil = material("Pupil depth",(.007,.0025,.004),.17)
iris = material("Iris | radial violet and amber stroma",(.13,.035,.07),.27)
color = iris.node_tree.nodes.new("ShaderNodeVertexColor")
color.layer_name = "Stroma"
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
    front = max(0,cos(u))
    y = -.54*r*cos(u)
    def relief(cx,cz,sx,sz):
        return exp(-((abs(x)-cx)/sx)**2-((z-cz)/sz)**2)
    y -= front*(.112*relief(.40,-.14,.251,.171)+.077*relief(0,-.23,.31,.14)
                +.096*relief(0,.038,.104,.20)+.116*relief(0,-.048,.094,.066)
                +.035*relief(.074,-.063,.043,.035)+.037*relief(.28,.26,.20,.072))
    return Vector((x,y,z))

U,V = 96,64
patches = [(36,46,30,44,-1),(50,60,30,44,1),(42,54,20,29,0)]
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

ex,ey,ez = .292,-.443,.103
rx,ry,rz = .202,.153,.176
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
            dx = .185*C
            dz = (.146 if S>0 else .112)*S - .017*C*side
            depth = ey-ry*sqrt(max(.001,1-(dx/rx)**2-(dz/rz)**2))
            target.append(Vector((side*ex+dx,depth-.002,ez+dz)))
        else:
            x = .154*C
            z = -.198+.032*C*C+(.004 if S>0 else .013)*S
            v = math.asin(z/.62)
            u = math.asin(x/(.72*cos(v)**.81*(1-.045*sin(v))))
            target.append(cranium(u,v))
    prev = outside
    for t in (.28,.56,.78,.92,1):
        row = []
        for p,q,ang in zip(boundary,target,angles):
            loc = p.lerp(q,t)
            if side:
                dx,dz = (loc.x-side*ex)/rx,(loc.z-ez)/rz
                depth = 1-dx*dx-dz*dz
                if depth>0:
                    loc.y = min(loc.y,ey-ry*sqrt(depth)-.002)
            loc.y -= (.024 if side else .015)*sin(t*pi)
            row.append(put(loc))
        strip(prev,row)
        prev = row
    if side:
        lid = [q+Vector((0,-.003,-.001)) for q,ang in zip(target,angles) if sin(ang)>-.001]
        stroke("Upper eyelid margin "+str(side),sorted(lid,key=lambda p:p.x),lash,.010,
               [sin(pi*(i+.35)/(len(lid)-.3))**.6 for i in range(len(lid))])
    else:
        rear = [put(q+Vector((0,.032,0))) for q in target]
        strip(prev,rear)
        cavity = mesh("Smile | oral cavity",[pts[i] for i in rear],[tuple(range(len(rear)))],mouth)

head = mesh("M2 | continuous facial sculpt",pts,faces,skin,2)
complexion = head.data.color_attributes.new(name="Complexion",type="FLOAT_COLOR",domain="POINT")
for i,(x,y,z) in enumerate(pts):
    blush = exp(-((abs(x)-.41)/.19)**2-((z+.090)/.10)**2)*max(0,min(1,-y*2))
    nose = exp(-(x/.11)**2-((z+.047)/.069)**2)*max(0,-y)
    complexion.data[i].color = (.88+.04*blush,.625-.255*blush-.10*nose,.477-.177*blush-.09*nose,1)

def globe(name, center, scale, mat):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=36,location=center)
    ob = bpy.context.object
    ob.name = name
    ob.scale = scale
    ob.data.materials.append(mat)
    for f in ob.data.polygons:
        f.use_smooth=True
    return ob

for side in (-1,1):
    center = Vector((side*ex,ey,ez))
    globe("Ocular globe "+str(side),center,(rx,ry,rz),sclera)
    # Dome and recessed pigment share a local optical axis with a gentle upward gaze.
    direction = Vector((.07-side*.045,-1,.17)).normalized()
    east = Vector((1,0,0))
    east = (east-direction*east.dot(direction)).normalized()
    north = direction.cross(east)
    def iris_point(radius,theta,offset):
        normal = direction*sqrt(1-radius**2)+(east*cos(theta)+north*sin(theta))*radius
        return center + Vector((rx*normal.x,ry*normal.y,rz*normal.z)) + direction*offset

    n = 112
    rings = [(.007,.003),(.29,.0025),(.36,.0035),(.39,.0045),(.47,.004),(.54,.003),(.585,.002),(.615,.001),(.63,.0008)]
    ip = [iris_point(r,2*pi*i/n,h) for r,h in rings for i in range(n)]
    quads = [(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(rings)-1) for i in range(n)]
    lens = mesh("Iris diaphragm "+str(side),ip,quads,iris)
    paint = lens.data.color_attributes.new(name="Stroma",type="FLOAT_COLOR",domain="POINT")
    for j,(r,h) in enumerate(rings):
        for i in range(n):
            angle=2*pi*i/n
            fiber=.60+.21*sin(61*angle+4*r)+.13*cos(37*angle-3*r)
            glow=exp(-((r-.50)/.102)**2)*fiber
            amber=(1-sin(angle))/2
            paint.data[j*n+i].color=(.012+glow*(.18+.38*amber),.003+glow*(.027+.09*amber),.012+glow*(.18-.14*amber),1)
    globe("Pupil "+str(side),iris_point(0,0,.001),(.002,.002,.002),pupil)
    domerings = [[iris_point(r,2*pi*i/n,.002+.010*(1-(r/.646)**2)) for i in range(n)] for r in (.002,.14,.28,.42,.54,.646)]
    loft("Corneal cap "+str(side),domerings,cornea,0)
    browpoints = [cranium(side*u,v)+Vector((0,-.008,0)) for u,v in [(.23,.463),(.34,.501),(.47,.51),(.595,.467),(.696,.416)]]
    stroke("Soft brow "+str(side),browpoints,brow,.024,[.20,.75,1,.69,.12])
    # Small paired nostril accents follow the cap of the modeled nose.
    nostril_points=[cranium(side*u,-.105)+Vector((0,-.0025,0)) for u in (.073,.095,.12)]
    stroke("Nostril fold "+str(side),nostril_points,brow,.005,[.16,.80,.1])

# Anatomical envelope is derived independently from the sole-to-chin interval.
form("M2 | torso envelope",[(-1.57,0,.05,.19,.17),(-1.53,0,.052,.33,.25),(-1.31,0,.028,.42,.31),(-1.13,0,.015,.424,.332),(-.91,0,.03,.357,.272),(-.72,0,.036,.319,.238),(-.605,0,.03,.28,.21),(-.53,0,.03,.18,.17),(-.44,0,.03,.16,.15)],limb)
for sign in (-1,1):
    form("Leg and foot envelope "+str(sign),[(-1.99,.25*sign,-.096,.175,.21),(-1.947,.25*sign,-.09,.175,.224),(-1.89,.252*sign,-.07,.153,.198),(-1.82,.25*sign,.04,.128,.145),(-1.69,.232*sign,.06,.15,.158),(-1.51,.218*sign,.056,.173,.187),(-1.38,.208*sign,.054,.148,.16)],limb)
    form("Arm and palm envelope "+str(sign),[(-1.40,.50*sign,-.092,.062,.069),(-1.37,.508*sign,-.095,.096,.077),(-1.27,.51*sign,-.08,.107,.088),(-1.20,.50*sign,-.043,.079,.08),(-1.11,.484*sign,-.02,.086,.095),(-.99,.445*sign,.005,.094,.102),(-.84,.38*sign,.025,.113,.107),(-.74,.32*sign,.03,.105,.105)],limb)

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
    aim(ob,(0,0,-.28))

area("Key | large softbox",(-2.8,-3.8,4),2.1,360,(1,.91,.82))
area("Fill | broad silk",(3,-2,1.4),2.8,185,(.80,.86,1))
area("Edge | bounce",(1,2.1,2.7),2,295,(1,.82,.67))
ground = material("Studio sweep | muted slate",(.128,.147,.173),.83)
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-1.991))
bpy.context.object.name="Studio sweep"
bpy.context.object.data.materials.append(ground)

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
camera("Face front",(0,-5,.09),(0,0,-.005),1.85)
camera("Face three-quarter",(2.05,-4.6,.30),(0,0,-.005),1.85)
scene.camera=bpy.data.objects["Face three-quarter"]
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
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/"assets/mote/source/M2-anatomy-001.blend"),compress=True)
