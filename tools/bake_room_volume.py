"""Bake nearby occlusion in a grid of probes with Blender 5.1."""
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree
import bpy
import numpy as np

assets = Path(__file__).resolve().parents[1] / "web" / "src" / "assets"
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(assets / 'preclinic-authored.glb'))
vertices = []
faces = []
for obj in bpy.context.scene.objects:
    if obj.type != 'MESH' or obj.find_armature():
        continue
    base = len(vertices)
    matrix = obj.matrix_world
    vertices.extend(matrix @ vertex.co for vertex in obj.data.vertices)
    faces.extend(tuple(base + i for i in tri.vertices) for tri in obj.data.loop_triangles)
tree = BVHTree.FromPolygons(vertices, faces, all_triangles=True)
del vertices, faces
# Fibonacci sphere. Distances are measured in metres.
directions = []
for i in range(18):
    z = (i + .5) / 9 - 1
    angle = i * 2.39996323
    radius = (1 - z*z)**.5
    directions.append(Vector((radius*np.cos(angle), radius*np.sin(angle), z)))

volume = np.zeros((40, 192, 192), dtype=np.uint8)
for level, layer in enumerate(volume):
    print('Probe layer', level, flush=True)
    for row in range(192):
        for col in range(192):
            origin = Vector(((col + .5)/12 - 8, 8 - (row + .5)/12, (level + .5)/12))
            total = 0
            for direction in directions:
                distance = tree.ray_cast(origin, direction, .85)[3]
                if distance is not None:
                    total += (1 - distance/.85)**2
            layer[row, col] = round(255 * total / len(directions))
# Denoise across adjacent probes before trilinear filtering.
data = volume.astype(np.float32)
for axis in range(3):
    padded = np.pad(data, [(1, 1) if i == axis else (0, 0) for i in range(3)], mode='edge')
    data = .6*data + .2*(padded.take(range(data.shape[axis]), axis) + padded.take(range(2, data.shape[axis]+2), axis))
import gzip
(assets / 'clinic-probes.bin.gz').write_bytes(gzip.compress(data.round().astype(np.uint8).tobytes(), mtime=0))
