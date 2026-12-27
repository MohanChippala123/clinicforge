"""Run in Blender with --background --python tools/bake_patient_shading.py."""
from pathlib import Path
from math import sin, cos, sqrt
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

assets = Path(__file__).resolve().parents[1] / 'web/src/assets'
rays = []
for i in range(24):
    r = sqrt((i + .5) / 24)
    rays.append((cos(i*2.399963)*r, sin(i*2.399963)*r, sqrt(1-r*r)))
for name, count in [('dev',80081), ('jordan',71848), ('sam',93970)]:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(assets / f'{name}-seated.glb'), merge_vertices=False)
    bpy.context.scene.frame_set(1)
    obj = next(o for o in bpy.context.scene.objects if o.type=='MESH')
    mesh = obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
    mesh.transform(obj.matrix_world)
    print(name,len(mesh.vertices),obj.dimensions,flush=True)
    assert len(mesh.vertices)==count
    tree = BVHTree.FromPolygons([v.co for v in mesh.vertices], [t.vertices[:] for t in mesh.loop_triangles], all_triangles=True)
    samples = bytearray()
    for v in mesh.vertices:
        n = v.normal.normalized()
        u = n.orthogonal().normalized()
        w = n.cross(u)
        origin = v.co + n*.003
        occlusion = 0
        for x,y,z in rays:
            distance = tree.ray_cast(origin,u*x+w*y+n*z,.17)[3]
            if distance is not None:
                occlusion += 1 - distance/.17
        samples.append(round(255*occlusion/len(rays)))
    (assets / f'{name}-seated-occlusion.bin').write_bytes(samples)
