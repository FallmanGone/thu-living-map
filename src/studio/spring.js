import * as T from 'three'
import {random} from '../geometry.js'
// The published operation plan is a simulation, not a live status feed.
// The same smooth gate drives pressure, spray, ripples and overflow.
const pressure=/*glsl*/`
float basinLevel(){
    return (1.-smoothstep(.42,.883,WINTER))*(1.-smoothstep(.07,.617,SNOW));
}
float jetHead(){
    float minute=space.z;
    float delta=min(abs(minute-510.),min(abs(minute-750.),abs(minute-990.)));
    return basinLevel()*(1.-smoothstep(27.,32.,delta))*(1.-.72*RAIN)*(1.-STORM);
}
`
export const sheet=pressure+/*glsl*/`
vec3 blackGranite(vec3 p,float shade){
   vec2 C=mat2(.999258,.03850,-.03850,.999258)*(p.xz-vec2(551.46,439.24));
   float border=7.095-max(abs(C.x),abs(C.y));
   float pixel=SPAN/res.y;
   vec2 ink=textureLod(dabs,p.xz*.114,max(0.,log2(pixel*7.1))).gb-.5;
   float fill=basinLevel();
   float head=jetHead();
   // Nine nozzles with expanding wave packets. With the pump off the
   // sky sits nearly still on a film of water over fine black granite.
   vec2 nozzle=clamp(floor(C/3.91+.5),vec2(-1.),vec2(1.))*3.91;
   vec2 delta=C-nozzle;
   float d=length(delta);
   float clock=seconds+(nozzle.x+nozzle.y*5.)*.461;
   float ring=(1.-smoothstep(.181,1.857,d))*head;
   float crests=sin(d*19.12-clock*5.17+ink.g*.94);
   vec2 arc=delta/max(d,.032);
   vec2 cloud=textureLod(dabs,C*.0434+wind*.0082*seconds,1.).bg-.5;
   vec2 noise=ink*.37+cloud*.69;
   float froth=SAT(head*(.359+.472*ink.r+.72*ink.g+.188*crests))*(1.-smoothstep(.073,.784,d));
   vec2 wiggle=noise*(.052+.054*air.w+.362*head+.82*RAIN)+arc*crests*ring*.682;
   float reach,level=min(2.7,.258+pixel*1.67+.812*RAIN+.782*head);
   vec3 image=reflectionAt(p,wiggle,level,.012+.018*RAIN,reach);
   vec3 rock=mix(vec3(.198,.195,.195)+.127*ink.g,vec3(.041,.062,.132),NIGHT);
   vec2 courses=abs(fract((C+.014)/1.417+.5)-.5);
   float joint=1.-smoothstep(.0,.017+pixel*.44,min(courses.x,courses.y));
   rock*=1.-.27*joint*(1.-smoothstep(.061,.32,pixel));
   rock*=.744+.256*shade;
   float dust=SAT((SNOW+ink.r*.22)*1.5)*smoothstep(.014,.16,SNOW);
   rock=mix(rock,mix(vec3(.695,.743,.811),vec3(.207,.355,.582),NIGHT),dust);
   vec3 cyan=mix(vec3(.037,.121,.147),vec3(.007,.018,.072),NIGHT);
   float pan=dot(C,normalize(eye.xz));
   float field=textureLod(dabs,C*.022+wind*seconds*.0017,.21).b-.5;
   float curl=textureLod(dabs,C*.143+wiggle*.113+wind*seconds*.012,.47).g-.5;
   vec3 beyond=mix(dome,veil,SAT(.313+.91*field+.456*noise.y));
   vec3 shadeOfSky=mix(vec3(.126,.289,.371),vec3(.008,.03,.097),NIGHT);
   vec3 reflectedSky=mix(shadeOfSky,beyond,SAT(.283+.452*field+.116*curl+.252*noise.y+.032*pan));
   vec3 pool=mix(reflectedSky,image,reach*.79)*vec3(.773,.873,.953)*(.773+.193*shade);
   pool+=cyan*(.262+.21*noise.x)-.029*joint*(1.-.786*NIGHT);
   pool+=vec3(.093,.103,.107)*(abs(noise.x)+.14*crests*ring+.25*curl)*(1.-.761*NIGHT);
   pool*=1.-.43*(1.-smoothstep(.061,.711,border));
   pool+=vec3(.683,.892,.931)*(froth+.041*ring*(.68+crests));
   pool+=vec3(.147,.183,.186)*(1.-smoothstep(.007,.091,border))*(1.-.65*NIGHT);
   pool+=vec3(.03,.013,.003)*LIGHTS*shade;
   return mix(rock,pool,fill);
}
`

// The jets are real ribbons and upright droplets in the depth buffer.
// A water parcel rises and falls on a parabola. Each plume has a denser
// core and a wider fan of catchlights, with a slight downwind drift.
const vertex=/*glsl*/`
uniform vec4 space,season,weather,air;
uniform vec4 climate;
uniform vec3 rightV,upV;
uniform vec2 wind;
uniform float seconds;
#define WINTER season.z
#define SNOW weather.y
#define RAIN weather.x
#define STORM climate.w
`+pressure+/*glsl*/`
in vec4 flight;
in vec2 corner;
out float brightness;
void main(){
   float power=jetHead();
   if(power<.006){gl_Position=vec4(2.,2.,2.,1.);return;}
   float a=flight.x,age=fract(flight.y+seconds*flight.z);
   float height=4.*age*(1.-age)*flight.w*power;
   float drift=position.y*age*power;
   vec3 pos=vec3(position.x,.575,position.z);
   pos.xz+=vec2(cos(a),sin(a))*drift+wind*(.031+.048*air.w)*age*height;
   pos.y+=height;
   float bottom=max(.089,1.-2.26*age);
   pos+=rightV*corner.x*(.613+.572*bottom)*power;
   pos+=upV*corner.y*(.353+abs(.5-age)*1.932)*power;
   brightness=.642+.254*cos(a+seconds*4.301+age*11.);
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}
`
const fragment=/*glsl*/`
in float brightness;
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 surface;
void main(){
   albedo=vec4(vec3(.133,.247,.281)+brightness*vec3(.766,.723,.714),41./255.);
   surface=vec4(.5,1.,.5,.958);
}
`
export function jets(ctx,site){
 const rng=random(21739)
 const p=[],flight=[],corner=[],index=[]
 const cs=Math.cos(site.a),sn=Math.sin(site.a)
 for(const x of [-3.91,0,3.91])for(const z of [-3.91,0,3.91]){
   const X=site.x+cs*x-sn*z,Z=site.z+sn*x+cs*z
   const h=(x===0&&z===0?2.728:x*z===0?1.994:1.688)*(1+rng()*.117)
   for(let j=0;j<122;j++){
      const core=j<57
      const a=rng()*Math.PI*2,f=rng(),range=core?.074+rng()*.148:.187+rng()*.793
      const rise=h*(core?.72+rng()*.247:.343+rng()*.817)
      const w=core?.047:.013+rng()*.023,l=core?.249:.053+rng()*.047
      const i=p.length/3
      for(const [u,v] of [[-1,0],[0,1],[1,0],[0,-1]]){
         p.push(X,range,Z)
         flight.push(a,f,1.107/Math.sqrt(rise),rise)
         corner.push(w*u,l*v)
      }
      index.push(i,i+2,i+1,i,i+3,i+2)
   }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('flight',new T.Float32BufferAttribute(flight,4))
 g.setAttribute('corner',new T.Float32BufferAttribute(corner,2))
 g.setIndex(index)
 g.boundingSphere=new T.Sphere(new T.Vector3(site.x,2,site.z),10.5)
 const mat=new T.ShaderMaterial({uniforms:ctx.u,vertexShader:vertex,fragmentShader:fragment,glslVersion:T.GLSL3,side:T.DoubleSide})
 ctx.add(g,'spray',false,mat)
}
