"""Bake static depth as viewed through each window. Run with Blender -b -P."""
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree
import numpy as np
import gzip
from pathlib import Path

assets = Path(__file__).resolve().parents[1] / 'web/src/assets'
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(assets/'preclinic-authored.glb'))
bpy.context.scene.frame_set(1)
vertices, faces = [], []
for obj in bpy.context.scene.objects:
    if obj.type != 'MESH' or obj.find_armature():
        continue
    base = len(vertices)
    mat = obj.matrix_world
    vertices.extend(mat @ v.co for v in obj.data.vertices)
    faces.extend(tuple(base + i for i in tri.vertices) for tri in obj.data.loop_triangles)
tree = BVHTree.FromPolygons(vertices, faces, all_triangles=True)
# X depth in millimetres. Sample just inside the glazing to omit privacy panes.
data = np.full((512,512,4), 65535, dtype='<u2')
for k,(x,z) in enumerate([(-1,3),(1,4.7),(-1,-4.7),(1,-4.7)]):
    slope = .18 if z>0 else -.18
    ray = Vector((-x,slope,-.74)).normalized()
    for j in range(512):
        for i in range(512):
            origin = Vector((x*7.27, -z-(i-255.5)/128, 1.9+(j-255.5)/256))
            distance = tree.ray_cast(origin,ray,8)[3]
            if distance is not None:
                data[j,i,k]=round(distance*abs(ray.x)*1000)
    print(k,np.percentile(data[:,:,k],[5,50,95]),flush=True)
(assets/'window-depth.bin.gz').write_bytes(gzip.compress((data.astype(np.float32)/1000).astype('<f2').tobytes(),mtime=0))
