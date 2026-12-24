"""Bake window, ceiling, task and corridor visibility with Blender 5.1."""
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
import gzip
import json

lights = json.loads((assets / 'preclinic-authored.json').read_text())['lights']
positions = [Vector((item['position'][0], -item['position'][2], item['position'][1])) for item in lights]
# Channels contain visibility to the window, ceiling, task and hall fixtures.
groups = [[4, 0, 2, 1], [3, 5, 6, 7], [14, -1, 12, 13]]
volume = np.ones((26, 128, 128, 4), dtype=np.float32)
for level, layer in enumerate(volume):
    print('Shadow slice', level, flush=True)
    for row in range(128):
        for col in range(128):
            origin = Vector(((col + .5)/8 - 8, 8 - (row + .5)/8, (level + .5)/8))
            room = int(origin.x > 0) + 2 * int(origin.y > 0)
            hall = 8 + min(3, row // 32)
            for channel, index in enumerate([group[room] for group in groups] + [hall]):
                if index < 0:
                    continue
                ray = positions[index] - origin
                if ray.length > 4.8:
                    continue
                distance = tree.ray_cast(origin, ray.normalized(), max(.001, ray.length - .19))[3]
                if distance is not None:
                    layer[row, col, channel] = 0
# Soften penumbrae using separable diffusion over adjacent probes.
for _ in range(2):
    for axis in range(3):
        padded = np.pad(volume, [(1, 1) if i == axis else (0, 0) for i in range(4)], mode='edge')
        volume = .5*volume + .25*(padded.take(range(volume.shape[axis]), axis) + padded.take(range(2, volume.shape[axis]+2), axis))
(assets / 'fixture-shadows.bin.gz').write_bytes(gzip.compress((volume * 255).round().astype(np.uint8).tobytes(), mtime=0))
