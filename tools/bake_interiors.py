"""Capture linear HDR room lighting with Blender 4.3 in background mode."""
import json
from pathlib import Path
from math import pi
import bpy
from mathutils import Vector

assets = Path(__file__).resolve().parents[1] / 'web/src/assets'
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(assets/'preclinic-authored.glb'))
scene = bpy.context.scene
for obj in scene.objects:
    if obj.type == 'LIGHT' or (obj.type == 'MESH' and obj.find_armature()):
        obj.hide_render = True

# Replace the game's punctual stand-ins with extended luminaires.
for fixture in json.loads((assets/'preclinic-authored.json').read_text())['lights']:
    x, y, z = fixture['position']
    window = 'window' in fixture['name'].lower()
    lamp = bpy.data.lights.new(fixture['name'], 'AREA')
    lamp.color = fixture['color']
    lamp.shape = 'RECTANGLE'
    lamp.size, lamp.size_y = (2.1, 1.35) if window else (1.05, .58)
    lamp.energy = fixture['intensity'] * (3.5 if window else 2.0)
    obj = bpy.data.objects.new(lamp.name, lamp)
    scene.collection.objects.link(obj)
    obj.location = (x, -z, y)
    if window:
        obj.rotation_euler = Vector((-x, 0, -2)).to_track_quat('-Z', 'Y').to_euler()

# Give the glazing itself radiance, including in glossy reflections.
glass = bpy.data.materials.new('Daylight')
glass.use_nodes = True
nodes = glass.node_tree.nodes
emission = nodes.new('ShaderNodeEmission')
emission.inputs['Color'].default_value = (.73, .87, 1., 1.)
emission.inputs['Strength'].default_value = 4.0
glass.node_tree.links.new(emission.outputs[0], nodes.get('Material Output').inputs[0])
for side, z in [(-1, 3.), (1, 4.7), (-1, -4.7), (1, -4.7)]:
    garden = z == 3.
    bpy.ops.mesh.primitive_plane_add(location=(side*7.24, -z, 1.9), rotation=(0, pi/2, 0))
    pane = bpy.context.object
    pane.scale = (.77, 1.58, 1.) if garden else (.60, .955, 1.)
    pane.data.materials.append(glass)

bpy.ops.object.camera_add(rotation=(pi/2, 0, 0))
camera = scene.camera = bpy.context.object
camera.data.type = 'PANO'
camera.data.panorama_type = 'EQUIRECTANGULAR'
scene.render.engine = 'CYCLES'
scene.cycles.samples = 12
scene.cycles.max_bounces = 5
scene.cycles.diffuse_bounces = 3
scene.cycles.use_denoising = True
scene.render.use_persistent_data = True
scene.render.resolution_x, scene.render.resolution_y = 256, 128
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'HDR'
for name, x, z in [('consult', -4.6, 3.1), ('exam', 4.6, 3.2),
                   ('lab', -4.3, -3.9), ('plan', 4.3, -3.9)]:
    camera.location = (x, -z, 1.48)
    scene.render.filepath = str(assets/f'{name}-interior.hdr')
    bpy.ops.render.render(write_still=True)
