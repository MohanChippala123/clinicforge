"""Run with Blender 5.1: blender -b -P tools/bake_clinic_contact.py."""

from pathlib import Path

import bpy


def bake():
    assets = Path(__file__).resolve().parents[1] / "web" / "src" / "assets"
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(assets / "preclinic-authored.glb"))
    scene = bpy.context.scene
    for obj in scene.objects:
        if obj.type == "LIGHT":
            obj.hide_render = True
        elif obj.type == "MESH":
            # Rays can hit furniture, but the camera sees only the receiving plane.
            obj.visible_camera = False
            if obj.dimensions.z < .06 and obj.matrix_world.translation.z < .04 and max(obj.dimensions) > 1:
                obj.hide_render = True

    bpy.ops.mesh.primitive_plane_add(size=16, location=(0, 0, .028))
    material = bpy.data.materials.new("Contact occlusion")
    material.use_nodes = True
    tree = material.node_tree
    tree.nodes.clear()
    ao = tree.nodes.new("ShaderNodeAmbientOcclusion")
    ao.inputs["Distance"].default_value = 1.15
    ao.samples = 4
    emission = tree.nodes.new("ShaderNodeEmission")
    output = tree.nodes.new("ShaderNodeOutputMaterial")
    tree.links.new(ao.outputs["AO"], emission.inputs[0])
    tree.links.new(emission.outputs[0], output.inputs[0])
    bpy.context.object.data.materials.append(material)

    bpy.ops.object.camera_add(location=(0, 0, 5))
    scene.camera = bpy.context.object
    scene.camera.data.type = "ORTHO"
    scene.camera.data.ortho_scale = 16
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 12
    scene.cycles.use_denoising = True
    scene.render.resolution_x = scene.render.resolution_y = 1024
    scene.render.resolution_percentage = 100
    scene.view_settings.view_transform = "Raw"
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "BW"
    scene.render.filepath = str(assets / "clinic-contact.png")
    bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    bake()
