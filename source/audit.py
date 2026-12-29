import bpy as b,glob
from mathutils.bvhtree import BVHTree
for p in glob.glob('/tmp/models/*.glb'):
 b.ops.wm.read_factory_settings(use_empty=True);b.ops.import_scene.gltf(filepath=p)
 s=b.context.scene
 import collections
 for a in s.objects:
  if a.type=="MESH":
   count=collections.Counter(e for face in a.data.polygons for e in face.edge_keys)
   if set(count.values())!={2}:print("BOUNDARY",a.name)
 for f in (1,7,13,25):
  s.frame_set(f)
  mesh={a.name:BVHTree.FromPolygons([a.matrix_world@v.co for v in a.data.vertices],[q.vertices[:] for q in a.data.polygons]) for a in s.objects if a.type=='MESH'}
  unseen=set(mesh)-{max(mesh,key=lambda x:len(b.data.objects[x].data.polygons))};todo=[max(mesh,key=lambda x:len(b.data.objects[x].data.polygons))]
  while todo:
   x=todo.pop()
   for y in list(unseen):
    if (b.data.objects[x].parent==b.data.objects[y].parent and b.data.objects[x].parent and b.data.objects[x].parent.name.startswith(("Torso","Boot","Mochi"))) or mesh[x].overlap(mesh[y]):todo.append(y);unseen.remove(y)
  print('CHECK',p,f,unseen)
