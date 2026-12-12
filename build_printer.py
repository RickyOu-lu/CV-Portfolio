import bpy, math

bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

def mat(name, color, roughness=.38, metallic=0):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.use_nodes=True
    bs=m.node_tree.nodes.get('Principled BSDF'); bs.inputs['Base Color'].default_value=(*color,1); bs.inputs['Roughness'].default_value=roughness; bs.inputs['Metallic'].default_value=metallic
    return m

blue=mat('soft blue shell',(.34,.57,.73),.3); blue_hi=mat('blue highlight',(.58,.74,.82),.28)
ivory=mat('warm ivory',(.93,.88,.80),.42); dark=mat('slot shadow',(.12,.14,.17),.3); paper=mat('portfolio paper',(.98,.94,.86),.58)
terracotta=mat('terracotta',(.76,.30,.20),.34); orange=mat('power orange',(.95,.58,.25),.3); teal=mat('teal accent',(.34,.58,.57),.32)
lav=mat('lavender accent',(.62,.52,.72),.34); ground=mat('ground',(.91,.86,.82),.72)

def cube(name, loc, scale, material, bevel=.08, rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot); o=bpy.context.object; o.name=name; o.scale=scale
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(material)
    if bevel:
        mod=o.modifiers.new('rounded edges','BEVEL'); mod.width=bevel; mod.segments=5
    return o

def cyl(name, loc, radius, depth, material, rot=(0,0,0), vertices=64):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices,radius=radius,depth=depth,location=loc,rotation=rot); o=bpy.context.object; o.name=name; o.data.materials.append(material)
    mod=o.modifiers.new('edge softness','BEVEL'); mod.width=.035; mod.segments=3
    return o

# Rounded body and raised lid, matching the soft toy-like reference silhouette.
cube('Printer body',(0,0,1.72),(2.75,1.62,1.48),blue,.3)
cube('Front fascia',(0,-1.66,1.82),(2.40,.10,1.18),blue_hi,.18)
cube('Top lid',(0,0,3.20),(2.35,1.30,.24),blue_hi,.18)
cube('Top lid inset',(0,0,3.43),(2.08,1.10,.10),blue,.12)

# Paper tray rising from the top.
cube('Top paper',(0,.02,3.93),(.82,.10,.78),paper,.04,rot=(math.radians(-8),0,0))
cube('Tray left',(-1.05,.08,3.57),(.12,.72,.32),blue_hi,.12)
cube('Tray right',(1.05,.08,3.57),(.12,.72,.32),blue_hi,.12)

# Simple front controls instead of the old full black screen.
cube('Control bar',(0,-1.84,2.35),(1.22,.10,.25),ivory,.16)
for x, material in [(-.72,teal),(0,lav),(.72,terracotta)]:
    cyl('mode button', (x,-1.97,2.35), .16, .10, material, rot=(math.radians(90),0,0))
cyl('power button',(1.72,-1.88,2.28),.23,.12,orange,rot=(math.radians(90),0,0))
cyl('power ring',(1.72,-1.96,2.28),.28,.035,ivory,rot=(math.radians(90),0,0))

# Front output opening and a portfolio sheet emerging from it.
cube('Output opening',(0,-1.84,.88),(1.48,.14,.30),dark,.12)
cube('Output lip',(0,-2.02,.64),(1.55,.18,.12),blue_hi,.08)
cube('Portfolio sheet',(0,-2.08,.20),(.92,.045,.72),paper,.035)
cube('Sheet image',(0,-2.135,.38),(.72,.018,.20),lav,.012)
cube('Sheet accent',(.42,-2.14,.03),(.20,.018,.12),terracotta,.012)
cube('Sheet code',(-.40,-2.14,.03),(.22,.018,.12),teal,.012)

# Small tactile details and feet.
for x in (-2.15,2.15):
    for y in (-1.15,1.15): cyl('rubber foot',(x,y,.15),.18,.28,dark)
cube('right side accent',(2.76,-.15,1.45),(.06,.58,.36),terracotta,.05)
cube('left side accent',(-2.76,-.15,1.45),(.06,.58,.36),teal,.05)
cube('Ground',(0,0,-.12),(4.3,3.0,.08),ground,.06)

bpy.ops.object.light_add(type='AREA',location=(4,-6,7)); bpy.context.object.data.energy=850; bpy.context.object.data.size=5
bpy.ops.object.light_add(type='AREA',location=(-4,1,4)); bpy.context.object.data.energy=350; bpy.context.object.data.size=4
bpy.ops.object.light_add(type='AREA',location=(0,4,6)); bpy.context.object.data.energy=260; bpy.context.object.data.size=3
bpy.ops.object.camera_add(location=(7,-11,6.2),rotation=(math.radians(67),0,math.radians(33))); bpy.context.scene.camera=bpy.context.object
bpy.context.scene.world.color=(.035,.03,.028); bpy.context.scene.render.engine='BLENDER_EEVEE_NEXT'; bpy.context.scene.render.resolution_x=1200; bpy.context.scene.render.resolution_y=900; bpy.context.scene.render.resolution_percentage=100
bpy.context.scene.render.filepath='/Users/rich/Documents/ChatGPT/个人作品集网站/printer-preview.png'
bpy.ops.wm.save_as_mainfile(filepath='/Users/rich/Documents/ChatGPT/个人作品集网站/printer-studio.blend')
bpy.ops.export_scene.gltf(filepath='/Users/rich/Documents/ChatGPT/个人作品集网站/printer-studio.glb',export_format='GLB',export_cameras=False,export_lights=False)
bpy.ops.render.render(write_still=True)
