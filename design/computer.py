import bpy as b,math
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES';s.cycles.samples=48;s.cycles.use_denoising=False
s.render.resolution_x=1700;s.render.resolution_y=1360;s.render.film_transparent=True
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
s.world=b.data.worlds.new('Studio');s.world.color=(.54,.56,.63)
def mat(name,c,r=.42,m=0):
 a=b.data.materials.new(name);a.use_nodes=True;p=a.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=r;p.inputs['Metallic'].default_value=m
 return a
cream=mat('shell',(.77,.74,.66));ivory=mat('keys',(.97,.94,.87));grey=mat('trim',(.38,.36,.33));ink=mat('ink',(.009,.011,.016));blue=mat('blue',(.003,.035,.94),.25);glass=mat('glass',(.0006,.006,.029),.17,.23);yellow=mat('yellow',(1,.47,.008));metal=mat('chrome',(.41,.44,.47),.24,.82)
def box(x,y,z,w,l,h,r,m):
 b.ops.mesh.primitive_cube_add(size=1,location=(x,y,z));o=b.context.object;o.scale=(w,l,h);b.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(m)
 if r:
  f=o.modifiers.new('round','BEVEL');f.width=r;f.segments=7
  o.modifiers.new('normal','WEIGHTED_NORMAL')
 return o
def label(t,x,y,z,size,m,top=False):
 c=b.data.curves.new(t,'FONT');c.body=t;c.align_x='CENTER';c.align_y='CENTER';c.size=size;c.extrude=.001;c.materials.append(m);o=b.data.objects.new(t,c);s.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler.x=0 if top else math.pi/2
def wire(points,r,m):
 c=b.data.curves.new('cord','CURVE');c.dimensions='3D';c.resolution_u=24;c.bevel_depth=r;c.bevel_resolution=5;sp=c.splines.new('BEZIER');sp.bezier_points.add(len(points)-1)
 for p,a in zip(sp.bezier_points,points):p.co=a;p.handle_left_type=p.handle_right_type='AUTO'
 o=b.data.objects.new('cord',c);s.collection.objects.link(o);c.materials.append(m)
box(0,.1,.19,3.54,2.7,.34,.12,grey)
box(0,.1,.34,3.68,2.72,.24,.1,cream)
box(0,.34,2.24,3.94,2.94,3.7,.29,cream)
box(0,-1.05,2.24,3.98,.23,3.68,.11,grey)
box(0,-1.29,2.24,4.04,.5,3.78,.218,cream)
box(0,-1.438,2.60,3.54,.36,2.63,.18,grey)
box(0,-1.477,2.60,3.38,.36,2.48,.18,ink)
box(0,-1.50,2.60,3.27,.383,2.37,.19,glass)
box(-1.39,-1.54,.894,.61,.056,.43,.026,blue)
label('</>',-1.39,-1.574,.899,.225,ivory)
label('TM   —   01',-.63,-1.546,.90,.116,ink)
box(1,-1.54,.97,1.42,.03,.105,.014,grey)
box(1,-1.559,.97,1.35,.02,.055,.008,ink)
box(1.48,-1.565,.709,.31,.076,.124,.03,yellow)
box(.4,-1.562,.699,.095,.036,.055,.013,blue)
for i in range(15):
 box(1.97,-.7+i*.133,1.1,.018,.062,.77,.008,ink)
 box(1.97,-.7+i*.133,3.38,.018,.062,.58,.008,grey)
for i in range(13):box(0,.44+i*.076,4.09,2.71,.033,.012,.005,grey)
box(-.16,-2.678,.14,4.22,1.47,.245,.097,cream)
box(-.16,-2.67,.262,4.06,1.303,.042,.02,grey)
for j,row in enumerate(['1234567890-+','QWERTYUIOP[]','ASDFGHJKL:;#',' ZXCVBNM  ./']):
 for i,t in enumerate(row):
  x=-1.98+i*.33;y=-2.2-j*.312
  m=blue if (j==2 and i==11) or (j==3 and i==0) else yellow if i==j==0 else ivory if i<10 else cream
  if j==3 and 2<=i<=8:
   if i==5:box(x,y,.345,2.28,.288,.17,.043,ivory)
   continue
  box(x,y,.345,.307,.288,.17,.043,m);label(t,x,y,.433,.105,ink if m!=blue else ivory,True)
box(2.61,-2.29,.19,.749,1.07,.375,.182,cream)
box(2.61,-2.108,.368,.042,.239,.04,.019,blue)
wire([(2.61,-1.85,.18),(2.63,-1.19,.1),(3.36,.1,.12),(2.98,1.26,.12),(1.6,1.55,.3)],.043,blue)
wire([(-1.94,-2.14,.16),(-2.87,-1.73,.11),(-2.74,-.53,.1),(-1.65,.43,.24)],.044,grey)
for i in range(19):
 a=i*.098;wire([(-2.91+a*.08,-1.57+a*.62,.108),(-2.98+a*.088,-1.499+a*.62,.19),(-2.86+a*.088,-1.481+a*.62,.237),(-2.81+a*.088,-1.52+a*.62,.137)],.025,cream)
def aim(o,t):o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
for pos,pow,size,col in [((-5,-6,9),920,5,(1,.96,.91)),((4,3,7),850,4,(.85,.92,1)),((6,-4,3),170,4,(1,1,1))]:
 b.ops.object.light_add(type='AREA',location=pos);o=b.context.object;o.data.energy=pow;o.data.shape='DISK';o.data.size=size;o.data.color=col;aim(o,(0,0,2))
b.ops.object.camera_add(location=(6,-17,8));s.camera=b.context.object;aim(s.camera,(0,-.71,1.91));s.camera.data.type='ORTHO';s.camera.data.ortho_scale=7.68
b.context.view_layer.update()
for pt in [(0,-1.703,2.6),(1,-1.703,2.6),(0,-1.703,1.6)]:
 u,v,_=world_to_camera_view(s,s.camera,Vector(pt));print('coord',850*u,680*(1-v))
s.render.filepath='/tmp/pc.png';b.ops.render.render(write_still=True)
for o in list(s.objects):
 if o.type not in ('CAMERA','LIGHT'):b.data.objects.remove(o,do_unlink=True)
s.camera.data.ortho_scale=2.65
s.render.resolution_x=420;s.render.resolution_y=420
for i,(t,m,c,x) in enumerate([('{',blue,ivory,4),('}',blue,ivory,-4),('esc',yellow,ink,-3)]):
 s.camera.location=(x,-5,10);aim(s.camera,(0,0,.4))
 box(0,0,.26,1.65,1.65,.5,.122,m)
 box(0,0,.525,1.5,1.5,.57,.15,m)
 label(t,0,0,.812,1.08 if i<2 else .53,c,True)
 s.render.filepath='/tmp/key%d.png'%i;b.ops.render.render(write_still=True)
 for o in list(s.objects):
  if o.type not in ('CAMERA','LIGHT'):b.data.objects.remove(o,do_unlink=True)
