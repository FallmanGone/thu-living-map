import * as T from 'three'
import {lampList} from '../lamps.js'
import {global} from './material.js'
import {smooth} from '../environment.js'

// Depth-tested weather. The air is transparent behind a roof ridge and denser
// where the line of sight crosses more of the clearing. Nothing is tied to the
// screen corners. Petals, autumn leaves and summer fireflies use the same draw.
const vertex=global+/*glsl*/`
${lampList}
uniform mat4 lightVP;
flat out vec3 mote;
uniform vec2 outputSize;
uniform vec4 shower;
out vec2 uvDrop;
out vec4 tint;
flat out float soft,kind,depth;
void main(){
  mote=vec3(0.);
  float id=float(gl_InstanceID);
  float seed=hash2(vec2(id,.71)),r=hash2(vec2(id,7.13));
  vec2 start=vec2(hash2(vec2(id,51.36)),hash2(vec2(id,99.21)));
  float fall=shower.x,rain=shower.y;
  kind=shower.z;
  float t=seconds+seed*296.;
  vec2 drift=wind*air.w;
  float vertical=kind>3.5?.065+.122*r:kind==3.?7.+r*13.:kind==2.?(.52+.76*r):kind==1.?(.87+1.07*r):.13;
  float roof=kind>.5?max(32.,min(66.,SPAN*.687+27.)):4.4;
  float height=fract(seed-seconds*vertical/66.);
  if(kind>3.5){roof=kind==5.?15.3:23.17;height=fract(r+seconds*(.0037+.0039*seed));}
  vec3 p;
  p.y=height*roof+.047;
  float sway=sin(t*(.963+r))+.353*cos(t*2.25);
  float turn=6.28318*r+sin(t*2.3)*.61;
  float breadth=clamp(viewSpan.x*1.29,46.,899.);
  float extent=min(1491.,max(breadth,(viewSpan.y+roof)/max(.25,eye.y)));
  vec2 box=vec2(extent);
  vec2 xz=(start-.5)*box;
  if(kind>.5){
     float v=kind>3.5?.096:kind==3.?.658:kind==2.?.434:.265;
     xz+=advection*v;
     if(kind<2.5||kind>3.5)xz+=vec2(cos(turn*.61),sin(turn*.74))*sway*.614;
  }else{
     xz+=vec2(sin(t*.463)*1.24,cos(t*.66)*1.033);
     p.y=.591+1.947*seed+.286*sin(.913*t)+.211*height;
  }
  vec2 centre=focus.xz;
  p.xz=mod(xz-centre+.5*box,box)+centre-.5*box;
  vec3 d=p-focus;
  depth=dot(d,eye);
  vec2 v=vec2(dot(d,rightV),dot(d,upV));
  vec2 ndc=v*2./viewSpan;
  uvDrop=position.xy;
  float dof=clamp((abs(depth/SPAN)-.22)*.917,0.,1.);
  float size=clamp(72./SPAN,.317,1.209)*outputSize.y/971.;
  vec2 g;
  float opacity=1.-smoothstep(.897,.999,height);
  opacity*=smoothstep(.003,.097,height);
  soft=.15+.82*dof;
  float clear=SAT(1.-.44*NIGHT);
  // How far in front of the lens's sharp band this particle sits, using the
  // same slope as lens.js (depth plus the tilt of the frame). Motes there
  // used to be blown up into dense bokeh discs right in front of the camera.
  float nearBlur=smoothstep(.2,.42,.827*depth/SPAN-.0865*ndc.y);
  if(kind>3.5){
     // In daylight, dust is a population of air particles, with the sun
     // tested at their own height between the branches. At night only
     // keep those inside the neighbourhood of a working lamp.
     float day=1.-NIGHT;
     float kick=smoothstep(-.18,.91,-dot(sun,eye));
     vec3 q=(lightVP*vec4(p,1.)).xyz*.5+.5;
     mote=q;
     float lit=1.;
     // A little lighter than the evening haze so the motes still read
     // against the warmer golden-hour air.
     vec3 colour=mix(vec3(1.,.905,.69),vec3(1.,.76,.5),LOWSUN*.7);
     float light=lit*(.29+.55*kick+.19*LOWSUN)*day;
     if(kind==5.){
        colour=mix(veil,vec3(.712,.862,.937),.617);
        light=(.137+.157*lit)*day;
     }
     if(LIGHTS>.012){
        ivec2 cell=nearbyLamps(p.xz);
        float inside=0.;
        for(int j=0;j<5;j++){
           if(j>=cell.y)break;
           vec4 lightPos=atlasLamp(cell.x+j);
           float range=length(p-lightPos.xyz);
           inside=max(inside,(1.-smoothstep(.31,3.37,range))*abs(lightPos.w));
        }
        light+=inside*LIGHTS*1.203;
        colour=mix(colour,vec3(1.,.779,.452),LIGHTS);
     }
     float shimmer=.716+.284*sin(t*.973+r*21.);
     // Keep the dust in the sharp band small and crisp, however dense the
     // evening. In front of it, drop nearly every mote before rasterising;
     // the few left stay small and faint instead of becoming bokeh.
     if(hash2(vec2(id,3.7))<.95*nearBlur){gl_Position=vec4(2.,2.,2.,1.);return;}
     g=uvDrop*size*((.74+1.551*seed)+nearBlur*1.2)*(kind==5.?1.62:1.);
     // Brighter where the lens is sharp: crisp specks are the point.
     float sharp=1.-smoothstep(0.,.4,dof);
     tint=vec4(colour,opacity*light*shimmer*(1.+.45*sharp*(1.-NIGHT))*(1.-.6*nearBlur));
     soft=.309+.35*nearBlur;
  }else if(kind==3.){
     vec3 direction=vec3(drift.x*.647,-vertical,drift.y*.647);
     vec2 f=normalize(vec2(dot(direction,rightV),dot(direction,upV)));
     vec2 across=vec2(f.y,-f.x);
     float halfLength=size*(1.95+5.096*r+4.44*rain);
     g=f*(uvDrop.y*halfLength)+across*(uvDrop.x*max(1.196,size*(.707+.867*dof+.186*seed)));
     tint=vec4(mix(vec3(.356,.652,.927),vec3(.782,.893,.98),clear),(.129+.283*seed)*opacity*(1.-.543*dof));
  }else if(kind==2.){
     float halfWidth=(.737+seed*seed*1.399+dof*dof*3.12+smoothstep(.31,1.087,depth/SPAN)*7.621*seed)*size;
     g=uvDrop*max(.77,halfWidth);
     tint=vec4(mix(vec3(.746,.842,1.),vec3(1.,.982,.931),clear),opacity*(.356+.601*r)*(1.-.716*dof));
  }else if(kind==1.){
     float k=2.06+2.28*r;
     float a=turn+1.764*t;
     vec2 ab=uvDrop*vec2(.413+.283*sin(t*1.42),1.);
     g=mat2(cos(a),sin(a),-sin(a),cos(a))*ab*size*k;
     tint=vec4(mix(vec3(1.,.514+.348*seed,.118),vec3(1.,.79,.848),BLOOM)*(.715+.326*clear),opacity*.883);
  }else{
     float margin=textureLod(fieldHolder,p.xz/2560.+.5,0.).g;
     vec2 reed=(p.xz-vec2(-563.,132.))/vec2(178.,157.);
     float bank=1.-smoothstep(.819,1.067,length(reed));
     float fire=smoothstep(.34,.746,sin(t*1.72)*.5+.5);
     float wink=.059+.94*fire;
     g=uvDrop*size*(5.691+1.964*r);
     tint=vec4(1.,.88,.296,wink*bank*SAT(.21+margin*1.972));
  }
  tint.a*=shower.w;
  gl_Position=vec4(ndc+g*2./outputSize,0.,1.);
}
`
const fragment=/*glsl*/`
in vec2 uvDrop;
in vec4 tint;
flat in vec3 mote;
uniform highp sampler2DShadow shadowTex;
uniform vec4 time;
flat in float soft,kind,depth;
uniform highp sampler2D sight;
uniform vec2 outputSize;
out vec4 pigment;
void main(){
   vec2 uv=gl_FragCoord.xy/outputSize;
   float scene=1900.-textureLod(sight,uv,0.).r*3800.;
   if(scene>depth)discard;
   float r=length(uvDrop);
   float opacity;
   if(kind>3.5){
      float visible=kind==5.?1.:mix(textureLod(shadowTex,mote,0.),1.,time.x);
      opacity=(1.-smoothstep(.328*(1.-soft),1.,r))*visible;
   }
   else if(kind>2.5)opacity=(1.-abs(uvDrop.x))*(1.-uvDrop.y*uvDrop.y);
   else if(kind<.5)opacity=1.-smoothstep(.03,.221,r)+.287*(1.-smoothstep(.024,1.,sqrt(r)));
   else opacity=1.-smoothstep((1.-soft)*.496,1.,r);
   pigment=vec4(tint.rgb,min(1.,tint.a*opacity));
}
`
export function flurry(painter){
 const {renderer,u}=painter
 const g=new T.InstancedBufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3))
 g.setIndex([0,1,2,2,1,3])
 const shower=new T.Vector4(),outputSize=new T.Vector2()
 const material=new T.ShaderMaterial({
   glslVersion:T.GLSL3,transparent:true,depthWrite:false,depthTest:false,
   vertexShader:'uniform sampler2D fieldHolder;\n'+vertex,fragmentShader:fragment,
   uniforms:{...u,shower:{value:shower},outputSize:{value:outputSize},fieldHolder:u.field}
 })
 const mesh=new T.Mesh(g,material)
 painter.track?.(mesh)
 mesh.frustumCulled=false
 const cam=new T.OrthographicCamera(-1,1,1,-1,0,1)
 let show=0,last
 function set(e){show=e.fall}
 function draw(){
    const rain=u.weather.value.x,span=u.campus.value.z,season=u.season.value
    const now=u.seconds.value
    // Integrate wind in metres. Multiplying a new wind speed by the age
    // of the tab used to fling every raindrop sideways during a change.
    const dt=last===undefined?0:Math.min(.5,Math.max(0,now-last))
    last=now
    u.advection.value.addScaledVector(u.wind.value,dt*u.air.value.w)
    if(span>442)return
    const dry=1-smooth(.0,.16,rain+show)
    const island=1-smooth(186,358,Math.hypot(u.focus.value.x+563,u.focus.value.z-132))
    const fire=island*u.time.value.z*(1-u.weather.value.w)*u.air.value.z*dry*
      (1-smooth(3.9,4.8,u.air.value.w))*(1-smooth(119,166,span))
    const petals=Math.max(season.y*smooth(.035,.21,season.y),season.w*smooth(.21,.59,season.w))*dry*
      (1-smooth(.49,.741,season.z))*(1-smooth(.18,.56,u.time.value.x))*(1-smooth(107,146,span))
    const local=1-smooth(62,186,span),lamps=u.time.value.z
    const pollen=dry*local*(1-.783*season.z)*(1-.772*season.y)*(1-.835*u.weather.value.w)*(1-.764*u.weather.value.z)
    const vapour=local*smooth(.01,.47,rain)
    if(Math.max(fire,petals,rain,show,pollen,vapour)<.002)return
    const area=Math.min(2.46,Math.max(.79,painter.width/painter.height*.987))
    const density=Math.min(1,Math.max(.042,Math.pow(span/44,1.427)))
    const fade=Math.min(1,(442-span)/129)
    function layer(kind,count,gain){
       g.instanceCount=Math.round(count*density*area*fade)
       if(g.instanceCount<1||gain<.002)return
       shower.set(show,rain,kind,gain)
       renderer.render(mesh,cam)
    }
    outputSize.set(renderer.domElement.width,renderer.domElement.height)
    const prev=renderer.autoClear
    renderer.autoClear=false;renderer.setRenderTarget(null)
    // Render both populations in sleet. Reducing the alpha as well as the
    // number of particles avoids a curtain appearing at the first drop.
    // Near-lens motes are culled in the shader, so the sharp band can
    // afford a denser population than before.
    layer(4,1780+8840*lamps,pollen)
    layer(5,1377+1949*lamps,vapour)
    // Fireflies moved to critters.js (pond banks and Shuimu, June to August evenings).
    layer(1,189*petals,smooth(0,.31,petals))
    layer(2,3320*show,smooth(0,.23,show))
    layer(3,2270*smooth(0,.29,rain)+7786*rain,smooth(0,.21,rain))
    renderer.autoClear=prev
 }
 return {draw,set,material}
}
