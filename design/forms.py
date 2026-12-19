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
for k in range(3):
 def path(t):
  if k==0:return Vector((sin(t)+2*sin(2*t),-1.07*sin(3*t),cos(t)-2*cos(2*t)))
  if k==1:return Vector((2.32*cos(t),1.25*sin(2*t),2.32*sin(t)))
  return Vector((2.52*cos(t),1.47*sin(t),1.38*sin(2*t)))
 n=[228,154,176][k];pts=[]
 for i in range(n):
  t=2*pi*i/n;v=path(t);z=(path(t+.001)-path(t-.001)).normalized();x=z.cross(Vector((0,1,0))).normalized();y=z.cross(x)
  a=Matrix.Rotation([-.39,.6,-.65][k],3,'Y')
  rot=a@Matrix((x,y,z)).transposed()@Matrix.Rotation(t*[1,1.5,2][k]+.25,3,'Z')
  b.ops.mesh.primitive_cube_add(size=1,location=a@v);o=b.context.object;o.scale=[(1.22,1.42,.057),(2.11,1.20,.055),(1.38,1.83,.047)][k]
  b.ops.object.transform_apply(location=False,rotation=False,scale=True);o.rotation_euler=rot.to_euler();o.data.materials.append(blue)
  f=o.modifiers.new('round','BEVEL');f.width=.016;f.segments=3;o.modifiers.new('normal','WEIGHTED_NORMAL')
  b.context.view_layer.update()
  pts.extend([o.matrix_world@Vector(p) for p in o.bound_box])
 pts=[s.camera.matrix_world.inverted()@p for p in pts]
 xx=[p.x for p in pts];yy=[p.y for p in pts];s.camera.data.ortho_scale=max(max(xx)-min(xx),max(yy)-min(yy))*1.035
 s.camera.data.shift_x=(min(xx)+max(xx))/2/s.camera.data.ortho_scale;s.camera.data.shift_y=(min(yy)+max(yy))/2/s.camera.data.ortho_scale
 s.render.filepath='/tmp/form%d.png'%k;b.ops.render.render(write_still=True)
 for o in list(s.objects):
  if o.type=='MESH':b.data.objects.remove(o,do_unlink=True)
