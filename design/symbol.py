import bpy as b, math,sys
from math import *
from mathutils import Vector,Matrix
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene;s.render.engine='CYCLES';s.cycles.samples=32;s.cycles.use_denoising=False;s.cycles.max_bounces=3
s.render.resolution_x=s.render.resolution_y=1320;s.render.film_transparent=True
s.view_settings.view_transform='Standard'
s.world=b.data.worlds.new('Studio');s.world.color=(.4,.42,.55)
def mat(c,r,m):
 a=b.data.materials.new('cobalt');a.use_nodes=True;p=a.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=r;p.inputs['Metallic'].default_value=m
 return a
blue=mat((.005,.034,.79),.32,.37)
def aim(o):o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
for pos,pow,size,col in [((-4,-5,9),720,5,(1,.96,.91)),((3,4,5),790,4,(.85,.92,1)),((6,-4,1),250,3,(.62,.76,1))]:
 b.ops.object.light_add(type='AREA',location=pos);o=b.context.object;o.data.energy=pow;o.data.shape='DISK';o.data.size=size;o.data.color=col;aim(o)
b.ops.object.camera_add(location=(0,-12,1.3));s.camera=b.context.object;aim(s.camera);s.camera.data.type='ORTHO'
s.camera.data.ortho_scale=8.5
s.render.resolution_x=s.render.resolution_y=920
s.world.use_nodes=True
nodes=s.world.node_tree.nodes
bg=nodes.get('Background')
env=nodes.new('ShaderNodeTexEnvironment')
env.image=b.data.images.load('/tmp/cloud.png')
s.world.node_tree.links.new(env.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=1.6
silver=mat((.81,.89,.97),.15,.94)
azure=mat((.045,.22,.93),.18,.79)
for i,verts in enumerate([[(-1.60,1.58),(-3.56,.23),(-3.56,-.23),(-1.60,-1.58),(-1.60,-.81),(-2.87,0),(-1.60,.81)],[(-1.,-2.11),(-.28,-2.11),(1.,2.11),(.28,2.11)],[(1.60,1.58),(3.56,.23),(3.56,-.23),(1.60,-1.58),(1.60,-.81),(2.87,0),(1.60,.81)]]):
 c=b.data.curves.new('mark','CURVE');c.dimensions='2D';c.extrude=.32;c.bevel_depth=.127;c.bevel_resolution=6;c.fill_mode='BOTH'
 line=c.splines.new('POLY');line.points.add(len(verts)-1)
 for p,(x,y) in zip(line.points,verts):p.co=(x,y,0,1)
 line.use_cyclic_u=True
 o=b.data.objects.new('symbol',c);s.collection.objects.link(o);o.rotation_euler=(1.34,-.16,-.21)
 o.data.materials.append(silver if i!=1 else azure)
s.render.filepath='/tmp/symbol.png';b.ops.render.render(write_still=True)
