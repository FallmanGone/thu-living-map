import * as T from 'three'
import {global} from './material.js'

// The signed blur pass handles non-emissive surfaces. For a lamp filament
// smaller than one pixel an ordinary gather loses almost all of the light.
// Project a disc from the *real* source. Test the depth at its centre once,
// never cut off its outer halo with the already focused edge of a branch.
const vertex=global+/*glsl*/`
in vec4 origin;
in vec4 attributesOfLight;
uniform sampler2D shell,sight;
uniform float tilt,mirrored;
out vec2 point;
flat out vec4 tint;
void main(){
  vec3 src=origin.xyz;
  float power=origin.w;
  bool lantern=attributesOfLight.x<.5;
  float seed=attributesOfLight.y;
  float x=lantern?staying.w:lampsOn(expectedLight(src.xz),attributesOfLight.z);
  x*=LIGHTS*(1.-smoothstep(79.,183.,SPAN));
  vec3 hue=lantern?mix(vec3(1.,.581,.297),vec3(1.,.801,.503),seed):lampColour(seed);
  point=position.xy;
  gl_Position=vec4(3.,3.,3.,1.);
  tint=vec4(0.);
  if(x<.02)return;
  vec3 p=src-focus;
  if(mirrored>.5)p.y-=2.*src.y;
  vec2 offset=vec2(dot(p,rightV),dot(p,upV))/viewSpan;
  float depth=dot(p,eye);
  if(max(abs(offset.x),abs(offset.y))>.499)return;
  float nearDist=.827*depth/SPAN-.173*offset.y;
  float rise=max(0.,abs(nearDist)-.172);
  if(rise<.03)return;
  vec2 uv=offset+.5;
  float scene=1900.-3800.*textureLod(sight,uv,0.).x;
  float code=floor(textureLod(shell,uv,0.).a*255.+.5);
  if(mirrored<.5){
    float clearance=lantern?.72:.92;
    if(scene>depth+clearance)return;
    if(!lantern&&(abs(scene-depth)>2.16||code==7.||code==63.))return;
  }else{
    float wet=code==21.?1.:WET*float(code==13.||code==14.||code==15.);
    if(wet<.04)return;
    x*=wet*.635;
    offset+=vec2(.00079,.00028)*sin(.551*seconds+seed*8.);
  }
  float radius=min(.0257,.0521*pow(rise,1.378))*tilt*(nearDist>0.?1.116:.837);
  x*=smoothstep(.0021,.008,radius)*(lantern?.291:.144)*clamp(power,.137,1.13);
  x*=1.-.521*smoothstep(.009,.029,radius);
  if(x<.0011)return;
  tint=vec4(hue,x);
  float r=radius*(.856+.236*seed);
  gl_Position=vec4(offset*2.+point*r*vec2(viewSpan.y/viewSpan.x,1.)*2.,0.,1.);
}
`
const fragment=/*glsl*/`
in vec2 point;
flat in vec4 tint;
out vec4 colour;
void main(){
 float radius=length(point);
 float a=.716*(1.-smoothstep(.617,1.,radius))+.285*(1.-smoothstep(.08,.89,radius));
 colour=vec4(tint.rgb,a*tint.a);
}`

export function glassLights(painter,points,windows){
 const {renderer,u}=painter
 const bins=new Map()
 function add(x,y,z,p,lamp,t,h){
    const key=Math.floor(x/93)+Math.floor(z/93)*128
    let bin=bins.get(key)
    if(!bin)bins.set(key,bin={p:[],s:[],x,z})
    bin.p.push(x,y,z,p)
    bin.s.push(lamp,t,h,0)
 }
 for(const [x,y,z,power,cold=0] of points||[])add(x,y,z,Math.abs(power),0,cold,0)
 // Exact same room keys as the reflected light and the glass material.
 for(let i=0;i<windows.length;i+=9){
   const k=windows[i+8]
   if(k<=.49&&windows[i+7]>.071)add(windows[i],windows[i+1],windows[i+2],windows[i+7],1,windows[i+6],k)
 }
 const shader=new T.ShaderMaterial({
    uniforms:{...u,mirrored:{value:0}},vertexShader:vertex,fragmentShader:fragment,glslVersion:T.GLSL3,
    transparent:true,blending:T.AdditiveBlending,depthTest:false,depthWrite:false
 })
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1),tiles=[]
 painter.track?.(scene,shader)
 for(const {p,s,x,z} of bins.values()){
    const g=new T.InstancedBufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3))
    g.setIndex([0,1,2,2,1,3])
    g.setAttribute('origin',new T.InstancedBufferAttribute(new Float32Array(p),4))
    g.setAttribute('attributesOfLight',new T.InstancedBufferAttribute(new Float32Array(s),4))
    const mesh=new T.Mesh(g,shader)
    mesh.matrixAutoUpdate=false;mesh.frustumCulled=false;scene.add(mesh)
    tiles.push({x:Math.floor(x/93)*93+46.5,z:Math.floor(z/93)*93+46.5,mesh})
 }
 function draw(){
    const v=u.campus.value
    if(v.z>183||u.time.value.z<.037||u.tilt.value<.013)return
    const extra=Math.hypot(u.viewSpan.value.x,2.1*v.z)*.5+137
    for(const t of tiles)t.mesh.visible=(t.x-v.x)**2+(t.z-v.y)**2<extra*extra
    const prev=renderer.autoClear
    renderer.autoClear=false;renderer.setRenderTarget(null)
    shader.uniforms.mirrored.value=0
    renderer.render(scene,camera)
    if(u.climate.value.x>.08||Math.abs(v.x+543)<256&&Math.abs(v.y-124)<199){
       shader.uniforms.mirrored.value=1
       renderer.render(scene,camera)
    }
    renderer.autoClear=prev
 }
 return {draw,shader}
}

