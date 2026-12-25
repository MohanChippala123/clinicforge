import bpy,sys
from mathutils import Vector
src,out=sys.argv[sys.argv.index('--')+1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
s=bpy.context.scene;s.frame_set(1)
rig=next(o for o in s.objects if o.type=='ARMATURE')
head=rig.matrix_world@rig.pose.bones['Head'].head
mesh=next(o for o in s.objects if o.type=='MESH')
ev=mesh.evaluated_get(bpy.context.evaluated_depsgraph_get())
top=max((ev.matrix_world@v.co).z for v in ev.data.vertices)
print('head',head,'top',top)
target=Vector((head.x,head.y,top-.35))
def face(o): o.rotation_euler=(target-o.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=target+Vector((.35,-1.7,.21)))
cam=bpy.context.object;face(cam);s.camera=cam;cam.data.lens=71
for xyz,power,size,color in [((-1.4,-1.4,1.45),80,1.7,(1,.91,.82)),((1.3,-.6,.55),32,1.4,(.75,.88,1)),((.4,1,.8),100,1,(1,.93,.81))]:
 bpy.ops.object.light_add(type='AREA',location=target+Vector(xyz))
 light=bpy.context.object;light.data.energy=power;light.data.shape='DISK';light.data.size=size;light.data.color=color;face(light)
s.world=bpy.data.worlds.new('Studio');s.world.color=(.25,.32,.32)
s.render.engine='CYCLES';s.cycles.samples=6;s.cycles.max_bounces=2;s.cycles.use_denoising=True
s.render.resolution_x=560;s.render.resolution_y=680;s.render.resolution_percentage=100
s.render.image_settings.file_format='WEBP';s.render.image_settings.quality=92;s.render.filepath=out
bpy.ops.render.render(write_still=True)
