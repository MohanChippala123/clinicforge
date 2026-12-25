"""Pose a CC0 Grab3D character and export an idle loop with Blender 4.3.

Run: blender -b --python tools/build_seated_patient.py -- SOURCE.glb OUTPUT.glb
"""
import sys
from math import radians, sin, tau

import bpy
from mathutils import Quaternion, Vector


source, output = sys.argv[sys.argv.index("--") + 1 :]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=source)
rig = next(obj for obj in bpy.context.scene.objects if obj.type == "ARMATURE")
rig.animation_data_clear()
for bone in rig.pose.bones:
    bone.matrix_basis.identity()
bpy.context.view_layer.update()


def aim(name, child_name, direction):
    """Aim between actual joints; imported display tails are arbitrary."""
    bone = rig.pose.bones[name]
    child = rig.pose.bones[child_name]
    rotation = (child.head - bone.head).normalized().rotation_difference(Vector(direction).normalized())
    transform = bone.matrix.copy()
    orientation = rotation.to_matrix() @ transform.to_3x3()
    transform = orientation.to_4x4()
    transform.translation = bone.head
    bone.matrix = transform
    bpy.context.view_layer.update()


for side, sign in (("Left", 1), ("Right", -1)):
    aim(side + "UpLeg", side + "Leg", (sign * .13, -1, -.10))
    aim(side + "Leg", side + "Foot", (sign * .02, -.11, -1))
    aim(side + "Foot", side + "ToeBase", (sign * .12, -.63, -.78))
    aim(side + "Arm", side + "ForeArm", (sign * .24, -.10, -1))
    aim(side + "ForeArm", side + "Hand", (-sign * .31, -1, -.36))

# Align the lowest shoe vertex to the floor, leaving the rig at metric scale.
mesh = next(obj for obj in bpy.context.scene.objects if obj.type == "MESH")
# Preserve the rig and texture mapping while trimming the dense scan mesh.
bpy.context.view_layer.objects.active = mesh
decimate = mesh.modifiers.new(name="Runtime triangle budget", type="DECIMATE")
decimate.ratio = .32
bpy.ops.object.modifier_apply(modifier=decimate.name)
evaluated = mesh.evaluated_get(bpy.context.evaluated_depsgraph_get())
lowest = min((evaluated.matrix_world @ vertex.co).z for vertex in evaluated.data.vertices)
rig.location.z -= lowest
bpy.context.view_layer.update()

scene = bpy.context.scene
scene.render.fps = 24
scene.frame_end = 145
bpy.context.view_layer.update()
rest_rotations = {}
for name in ("Spine01", "neck", "Head"):
    bone = rig.pose.bones[name]
    bone.rotation_mode = "QUATERNION"
    rest_rotations[name] = bone.rotation_quaternion.copy()
# glTF starts from the rest skeleton. Explicitly key the leg and arm pose
# on the clip too, even though those joints stay still throughout the loop.
for bone in rig.pose.bones:
    bone.rotation_mode = "QUATERNION"
    for frame in (1, 145):
        bone.keyframe_insert(data_path="rotation_quaternion", frame=frame, group=bone.name)
        bone.keyframe_insert(data_path="location", frame=frame, group=bone.name)
for frame in range(1, 146, 6):
    phase = (frame - 1) / 144 * tau
    for name, axis, swing in (
        ("Spine01", (1, 0, 0), .9 * sin(phase * 2)),
        ("neck", (1, 0, 0), .65 * sin(phase)),
        ("Head", (0, 1, 0), 3.4 * sin(phase)),
    ):
        bone = rig.pose.bones[name]
        bone.rotation_quaternion = rest_rotations[name] @ Quaternion(axis, radians(swing))
        bone.keyframe_insert(data_path="rotation_quaternion", frame=frame, group=name)
rig.animation_data.action.name = "Seated idle"
scene.frame_set(1)
print("Seated hip height:", (rig.matrix_world @ rig.pose.bones["Hips"].head).z)
bpy.ops.export_scene.gltf(filepath=output, export_format="GLB", export_animations=True, export_animation_mode="ACTIVE_ACTIONS")
