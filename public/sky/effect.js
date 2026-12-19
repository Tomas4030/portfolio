const frag=`
precision highp float;
uniform sampler2D sky,paint,rnd;
uniform vec2 size,mouse;
uniform vec3 tears[18];
uniform float opening,night,time,aspect;
uniform int count;
float n(vec2 p){return texture2D(rnd,(p+.5)/256.).r-.5;}
float joinFields(float a,float b){float h=max(.045-abs(a-b),0.);return max(a,b)+h*h/.18;}
void main(){
 vec2 uv=gl_FragCoord.xy/size;
 float ratio=size.x/size.y;
 vec2 p=(uv-.5)*vec2(ratio,1.),q=p+vec2(0.,.03);
 float field=opening*(length(vec2(ratio,1.))*.66+.35)-length(q)-.21+.095*n(q*4.);
 if(night>.5)field=p.x-ratio*(.1+.65*(1.-opening))+.28*n(p*3.)+.11*p.y;
 for(int i=0;i<18;i++){
  if(i>=count)break;
  vec3 t=tears[i];field=joinFields(field,t.z-length(p-t.xy));
 }
 float fiber=n(p*740.);
 field+=.08*n(p*13.)+.039*n(p*42.)+.012*n(p*120.)+.004*fiber;
 float lip=.015+.016*n(22.*p);
 vec2 cover=min(vec2(1.),vec2(ratio/1.791,1.791/ratio));
 vec2 st=(uv-.5)*cover;
 vec3 paper=texture2D(sky,.5+(uv-.5)*min(vec2(1.),vec2(max(.975,ratio/aspect),aspect/ratio))/1.015+mouse*.003).rgb;
 vec3 art=texture2D(paint,.5+st/1.10-mouse*.016).rgb;
 art*=.42+.58*smoothstep(0.,.075,field);
 float edge=field+lip;
 paper*=1.-.13*smoothstep(-.05,0.,edge)+.18*smoothstep(-.004,0.,edge);
 vec3 core=vec3(.985,.98,.963)+fiber*.115-.22*smoothstep(-.006,0.,field);
 float aa=.85/size.y;
 vec3 color=mix(mix(paper,core,smoothstep(-aa,aa,edge)),art,smoothstep(-aa,aa,field));
 gl_FragColor=vec4(color+.018*n(gl_FragCoord.xy+floor(time*18.)),1.);
}`
function gpu(canvas,imgs,night){
 const gl=canvas.getContext('webgl',{antialias:false,alpha:false,depth:false,powerPreference:'low-power',preserveDrawingBuffer:true})
 if(!gl)return null
 const program=gl.createProgram()
 function attach(type,src){
 const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader)
 if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
 gl.attachShader(program,shader)
 }
 attach(gl.VERTEX_SHADER,'attribute vec2 pos;void main(){gl_Position=vec4(pos,0.,1.);}')
 attach(gl.FRAGMENT_SHADER,frag);gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 const loc=k=>gl.getUniformLocation(program,k)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 const a=gl.getAttribLocation(program,'pos');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
 const target=gl.TEXTURE_2D
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true)
 ;['sky','paint','rnd'].forEach((key,i)=>{
 gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(target,gl.createTexture())
 for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(target,k,i===2?gl.REPEAT:gl.CLAMP_TO_EDGE)
 for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(target,k,gl.LINEAR)
 if(i===2)gl.texImage2D(target,0,gl.LUMINANCE,256,256,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,Uint8Array.from({length:65536},()=>Math.random()*256))
 else gl.texImage2D(target,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,imgs[i]||imgs[0])
 gl.uniform1i(loc(key),i)
 })
 gl.uniform1f(loc('night'),Number(night))
 gl.uniform1f(loc('aspect'),imgs[0].width/imgs[0].height)
 const [size,mouse,tears,opening,time,count]=['size','mouse','tears[0]','opening','time','count'].map(loc)
 const arr=new Float32Array(54)
 return (o,t,m,holes)=>{
 gl.viewport(0,0,canvas.width,canvas.height);gl.uniform2f(size,canvas.width,canvas.height)
 gl.uniform2f(mouse,...m);gl.uniform1f(opening,o);gl.uniform1f(time,t)
 holes.forEach((v,i)=>arr.set(v,i*3));gl.uniform1i(count,holes.length);gl.uniform3fv(tears,arr)
 gl.drawArrays(gl.TRIANGLES,0,3)
 }
}
function fallback(c,imgs,night){
 const ctx=c.getContext('2d')
 const shape=Array.from({length:400},(_,i)=>{
 const a=i*Math.PI/200,R=1+.088*Math.sin(5*a)+.038*Math.sin(9*a)+.045*Math.sin(a*19)+.034*Math.cos(a*31)+.022*Math.sin(a*43)+.038*Math.sin(1232*Math.sin(i*37))
 return [Math.cos(a)*R,Math.sin(a)*R]
 })
 return (o,t,m,holes)=>{
 const w=c.width,h=c.height
 function cover(im,z){const a=Math.max(w/im.width,h/im.height)*z;ctx.drawImage(im,(w-im.width*a)/2,(h-im.height*a)/2,im.width*a,im.height*a)}
 const bg=imgs[0],bw=Math.min(w/.975,Math.max(w,h*bg.width/bg.height))*1.015,bh=Math.max(h,w*bg.height/bg.width)*1.015;ctx.drawImage(bg,(w-bw)/2,(h-bh)/2,bw,bh);if(!night&&!holes.length&&o===0)return
 ctx.save();ctx.translate(w/2,h/2);ctx.scale(h,h)
 ctx.beginPath()
 function circle(x,y,r,b){
 ctx.moveTo(x+r*b*shape[0][0],-y)
 for(let i=0;i<400;i+=r>.15?1:4)ctx.lineTo(x+shape[i][0]*r*b,-y+shape[i][1]*r)
 ctx.closePath()
 }
 if(night){ctx.moveTo(w/h,-.5);for(let i=0;i<=200;i++)ctx.lineTo((.1+.65*(1-o))*w/h+.065*Math.sin(i*.05)+.024*Math.sin(i*.56)+.012*Math.cos(i*17),i/200-.5);ctx.lineTo(w/h,.5);ctx.closePath()}
 else if(o>0)circle(0,-.03,.75*Math.hypot(w/h,1)*o,1)
 holes.forEach(([x,y,r])=>circle(x,y,r,1))
 ctx.lineJoin='round'
 ctx.strokeStyle='#36250f42';ctx.lineWidth=.045;ctx.stroke()
 ctx.strokeStyle='#fcf9f3';ctx.lineWidth=.03;ctx.stroke();ctx.clip()
 ctx.setTransform(1,0,0,1,0,0);cover(imgs[1],1.1)
 ctx.strokeStyle='rgba(12,6,0,.18)';for(const width of [.095,.052,.025,.009]){ctx.lineWidth=width*h;ctx.stroke()}
 ctx.restore()

 }
}
function setup(el){
 let c=el.querySelector('canvas'),night=el.classList.contains('night'),visible=false,draw,loading=false,start,raf,last=-100,events=[],hover=null,previous=null,mouse=[0,0],dirty=true,slow=false
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let target=0,from=0,progress=0,changed=-5000
 function setMode(){
 if(night)return
 from=progress;target=document.documentElement.classList.contains('code-mode')?1:0;changed=performance.now()
 events=[];hover=null;dirty=true;request()
 }
 if(!night){window.addEventListener('sky-mode',setMode);setMode()}
 function size(){
 const w=el.clientWidth,h=el.clientHeight,scale=Math.min(devicePixelRatio,1.5,Math.sqrt((slow?530000:1160000)/w/h))
 if(c.width!==Math.round(w*scale)||c.height!==Math.round(h*scale)){c.width=Math.round(w*scale);c.height=Math.round(h*scale)}
 dirty=true;request()
 }
 function request(){if(!raf&&visible&&draw)raf=requestAnimationFrame(frame)}
 function frame(now){
 raf=0;if(!visible)return
 if(start===undefined)start=now
 const t=(now-start)/1000,opening=reduce.matches?1:Math.max(0,Math.min(1,(t-.35)/1.5))
 const k=reduce.matches?1:Math.min(1,Math.max(0,(now-changed)/950))
 progress=from+(target-from)*k*k*(3-2*k)
 const active=events.length||dirty||(night?opening<1:k<1)
 if(now-last<(active?1000/(slow?30:60)-1:65)){request();return}
 if(!slow&&events.length>2&&last>0&&now-last>86&&now-last<250){slow=true;size()}
 dirty=false;last=now
 events=events.filter(e=>now-e.born<e.life)
 const holes=events.map(e=>{const f=Math.max(0,(now-e.born)/e.life);return [e.x,e.y,e.r*Math.min(1,f/.07)*(1-f*f*(3-2*f))]})
 if(hover)holes.push(hover)
 draw(night?1-(1-opening)**4+.035*Math.sin(Math.PI*opening):progress,t,mouse,holes)
 if(!reduce.matches&&active)request()
 }
 function mark(e,big=false){
 if(reduce.matches||!draw||target)return; if(e.target!==c){if(hover)clear();return}
 const b=el.getBoundingClientRect(),x=(e.clientX-b.left-b.width/2)/b.height,y=.5-(e.clientY-b.top)/b.height
 mouse=[x*b.height/b.width*2,y*2];hover=[x,y,.075];el.classList.add('touched')
 if(big||!previous||Math.hypot(x-previous[0],y-previous[1])>.055){
 previous=[x,y];events.push({x,y,r:big?.17:.085+Math.random()*.03,life:big?4200:night?3600:2800,born:performance.now()});if(events.length>17)events.shift()}
 dirty=true;request()
 }
 function clear(){hover=null;previous=null;dirty=true;request()}
 el.addEventListener('pointermove',e=>mark(e),{passive:true});el.addEventListener('pointerdown',e=>mark(e,true),{passive:true})
 el.addEventListener('pointerleave',clear);el.addEventListener('pointercancel',clear);el.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')clear()})
 reduce.addEventListener('change',()=>{events=[];clear()})
 async function init(){
 if(loading)return;loading=true
 const small=innerWidth<860
 const base=!night&&matchMedia('(max-aspect-ratio: 4/5)').matches?'portrait':small?'atlantic-small':'atlantic'
 const imgs=await Promise.all([base,night?(small?'5-small':'stars'):(small?'source-small':'source')].map(async name=>{const im=new Image();im.src='/sky/'+name+'.webp';await im.decode();return im}))
 try{draw=gpu(c,imgs,night)}catch{}
 if(!draw){if(!c.getContext('2d')){const alt=c.cloneNode();c.replaceWith(alt);c=alt}draw=fallback(c,imgs,night);slow=true}
 size()
 }
 new ResizeObserver(size).observe(el)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible){init().catch(()=>c.hidden=true);request()}else{cancelAnimationFrame(raf);raf=0;events=[];hover=null}}).observe(el)
}
document.querySelectorAll('.tear').forEach(setup)
