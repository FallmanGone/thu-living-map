import * as T from 'three'
import {random} from '../geometry.js'
import {smooth} from '../environment.js'
import {global} from './material.js'

// Grass roots are fixed in the same metre grid as the walls. The opaque
// pass tells us where the lawn is visible: a boot-scraper, courtyard step,
// change to gravel or sculpted bank should never grow a fringe through it.
// Keep the field in its own target so that a blade can lean over the stone.
const profile=global+/*glsl*/`
in vec2 tc;
uniform sampler2D shell,sight,normals;
out vec4 chart;
void main(){
  vec4 pigment=textureLod(shell,tc,0.);
  float k=floor(pigment.a*255.+.5);
  chart=vec4(0.);
  if(k!=11.&&k!=12.)return;
  vec3 p=worldAt(tc,textureLod(sight,tc,0.).x);
  vec2 sundial=p.xz-vec2(-135.04,90.6);
  if(abs(sundial.x)<2.923&&sundial.y+.055*sundial.x>1.11&&sundial.y<2.)return;
  if(abs(p.y)>.16)return;
  float shade=textureLod(normals,tc,0.).a;
  vec2 row=mat2(.98,.199,-.199,.98)*p.xz;
  vec3 field=textureLod(dabs,row*vec2(.0107,.0162),0.).rgb-.5;
  vec3 hummock=textureLod(dabs,row*vec2(.046,.081),0.).rgb-.5;
  float knot=.418*field.g+.389*hummock.g+.412*field.b+.616*hummock.b+.191*field.r;
  float carpet=smoothstep(-.378,.469,knot);
  float bank=1.-smoothstep(.038,.514,streetAt(p.xz).r);
  float moist=SAT(.058+bank*.631+(1.-shade)*1.59+.374*field.b+.192*hummock.b);
  // In the centre of the ceremonial lawns keep the grasses brushed short.
  vec2 local=mat2(.998578,.053315,-.053315,.998578)*(p.xz-vec2(-143.15,31.));
  float quad=(1.-smoothstep(30.,43.,abs(local.x)))*(1.-smoothstep(54.,64.,abs(local.y)));
  float wild=SAT(.22+.687*moist+.156*field.g-.264*quad);
  float rise=.098+.264*wild+(.259+.337*wild)*carpet;
  float verdure=SAT(.415+.386*field.g+.467*hummock.b+.174*hummock.g+.743*field.b-.074*hummock.r);
  vec3 turquoise=vec3(.219,.466,.338);
  vec3 jade=vec3(.36,.59,.281);
  vec3 wheatgrass=vec3(.574,.729,.348);
  vec3 sward=mix(turquoise,jade,smoothstep(.016,.458,verdure));
  sward=mix(sward,wheatgrass,smoothstep(.372,.939,verdure));
  sward=mix(sward,pigment.rgb,.144+.389*FALL+.274*WINTER);
  sward+=vec3(.083,.052,-.011)*(carpet-.39)+vec3(.102,.027,-.053)*hummock.b;
  sward*=.977+.082*field.g+.095*hummock.g;
  // Past the sundial the lawn is combed. Take its hue from the grass
  // already under each root, so a field of stems shares the broad strokes.
  float cut=quad*(.331+.648*smoothstep(35.,114.,SPAN));
  sward=mix(sward,pigment.rgb,cut);
  rise*=1.-.271*cut;
  vec2 delta=(p.xz-vec2(543.,206.))/vec2(63.,60.);
  float forum=(1.-smoothstep(.912,1.027,length(delta)))*smoothstep(200.,203.,p.z);
  if(forum>.0){
     float phase=((p.x-544.98)*.99937-(p.z-208.10)*.03545+1.056)*.578;
     float stripe=smoothstep(-.089,.089,sin(phase))*2.-1.;
     rise*=1.-.779*forum;
     sward=mix(sward,mix(vec3(.499,.661,.304),pigment.rgb,.56)*(1.+.075*stripe),.94*forum);
  }
  vec2 approach=mat2(.999258,.03850,-.03850,.999258)*(p.xz-vec2(551.46,439.24));
  if(abs(approach.x)<16.5&&approach.y> -168.&&approach.y<143.&&p.y>.078){
     sward=mix(sward,pigment.rgb,.861);
     rise*=.32;
  }
  sward=mix(sward,pigment.rgb,smoothstep(.61,1.,SPAN/(moving>.5&&quality<.5?43.:152.)));
  chart=vec4(sward,.186+.81*rise);
}
`

const stem=global+/*glsl*/`
in vec3 origin;
in vec4 bunch;
in vec3 stroke;
in float priority;
uniform sampler2D plot;
uniform vec4 growth;
out vec4 fibre;
out vec3 facing;
void main(){
   vec2 axis=origin.xy;
   mat2 orientation=mat2(bunch.z,bunch.w,-bunch.w,bunch.z);
   vec2 ground=bunch.xy+orientation*axis;
   vec3 foot=vec3(ground.x,0.,ground.y);
   vec3 rel=foot-focus;
   vec2 coord=.5+vec2(dot(rel,rightV),dot(rel,upV))/viewSpan;
   gl_Position=vec4(2.,2.,2.,1.);
   if(any(greaterThan(abs(coord-.5),vec2(.501))))return;
   vec4 bed=textureLod(plot,coord,0.);
   if(bed.a<.158)return;
   float high=mix(.271,1.506,bed.a);
   vec2 current=textureLod(dabs,ground*vec2(.0147,.0238),.5).bg-.5;
   float accepted=SAT((growth.x-priority)*growth.y);
   float scale=high*growth.w*accepted;
   vec3 pos=position;
   vec2 blade=orientation*pos.xz;
   // The two outer points spread horizontally when a narrow blade falls
   // below a pixel. Lowering density does not change a tuft's centre.
   vec2 dir=orientation*normal.xz;
   vec2 tangent=vec2(-dir.y,dir.x);
   float h=pos.y*scale;
   float end=smoothstep(.676,1.,SPAN/(moving>.5&&quality<.5?43.:152.));
   blade=(blade*(.726+.218*high)+tangent*stroke.z*(growth.z-1.))*(1.-end)*accepted;
   blade+=(vec2(.178,.096)+current*vec2(1.418,1.365))*h;
   vec3 p=foot+vec3(blade.x,h,blade.y);
   float bend=SAT(stroke.x);
   float dye=stroke.y;
   float bud=origin.z;
   vec3 leaf=bed.rgb;
   leaf+=vec3(.119,.054,-.049)*(bud-.493);
   leaf+=vec3(.081,.043,-.014)*(dye-.547);
   leaf=mix(leaf,vec3(.818,.67,.39),SAT(.023+FALL*.226+WINTER*.616));
   leaf*=.815+.276*bend+.117*dye;
   float root=.648+.271*bend+.054*dye+.046*bud;
   fibre=vec4(leaf,root);
   facing=vec3(dir.x*.211+current.x*.283,1.,dir.y*.211+current.y*.364);
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`
const streak=/*glsl*/`
in vec4 fibre;
in vec3 facing;
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 surface;
void main(){
   albedo=vec4(fibre.rgb,64./255.);
   surface=vec4(.5+.5*normalize(facing),fibre.a);
}
`
const area=5.36,cap=12288
const {floor,ceil,cos,sin,min,max,sqrt,abs}=Math
function drawTile(){
 const indices=[],positions=[],normals=[],origin=[],stroke=[],priority=[]
 const rd=random(652931),m=13,n=12,s=area/m
 const tufts=[]
 for(let j=0;j<m;j++)for(let i=0;i<m;i++){
   const x=(i+.031+.938*rd())*s,z=(j+.017+.962*rd())*s
   const a=rd()*6.28318+1.98*sin(x*1.527+z*.876)
   const h=.332+.256*rd()
   const bud=rd(),shapes=[]
   for(let f=0;f<n;f++){
     const a0=f*2.39998+rd()*2,a1=a+sin(a0)*1.714+(rd()-.5)*.965
     const r=.162*sqrt(f/n),xx=cos(a0)*r,zz=sin(a0)*r
     const cx=cos(a1),cz=sin(a1)
     const t=h*(.577+.681*rd())*(1.164-r*2.614)
     const wide=(.033+.044*rd())*(.782+t*1.034)
     const dx=t*(.431+.779*rd())+.061
     const roll=rd(),turn=(rd()-.5)*2.683
     const weight=rd()*.628+.372*(1.-min(1,t*25.*wide))
     const r0=wide*(.682+.274*rd()),r1=wide*(.437+.369*rd())
     const belly=.624+.179*rd(),flex=.277+.209*rd()
     const points=[[-r0,-.022,0,.0],[r0,-.022,0,.0],
        [wide*turn*.35-r1,t*belly,dx*flex,.591],[wide*turn*.35+r1,t*(belly+.017),dx*(flex+.07),.559],
        [wide*turn,t,dx,1.]]
     shapes.push({x,z,bud,xx,zz,cx,cz,points,roll,weight})
   }
   shapes.sort((p,q)=>p.weight-q.weight)
   tufts.push({shapes,order:rd()})
 }
 tufts.sort((a,b)=>a.order-b.order)
 for(let i=0;i<n;i++)for(let j=0;j<tufts.length;j++){
    const {x,z,bud,xx,zz,cx,cz,points,roll}=tufts[j].shapes[i]
    const off=positions.length/3
    indices.push(off,off+1,off+2,off+1,off+3,off+2,off+2,off+3,off+4)
    for(const [w,h,d,t] of points){
       positions.push(xx+d*cx-w*cz,h,zz+d*cz+w*cx)
       normals.push(cx,0,cz)
       stroke.push(t,roll,w)
       origin.push(x,z,bud)
       priority.push((i+j/tufts.length)/n)
    }
 }
 const g=new T.InstancedBufferGeometry()
 g.setIndex(indices)
 for(const [name,data,size] of [['position',positions,3],['origin',origin,3],['stroke',stroke,3],['priority',priority,1],['normal',normals,3]]){
    g.setAttribute(name,new T.Float32BufferAttribute(data,size))
 }
 g.setAttribute('bunch',new T.InstancedBufferAttribute(new Float32Array(cap*4),4).setUsage(T.DynamicDrawUsage))
 return g
}

function visit(v,u,g){
 const field=g.attributes.bunch,dst=field.array
 const {tilt,angle}=v
 const tangent=cos(tilt)/sin(tilt),ca=cos(angle),sa=sin(angle)
 const off=(v.y||0)*tangent,x=v.x-off*sa,z=v.z-off*ca
 const w=u.viewSpan.value.x*.5,h=v.scale*.5/sin(tilt)
 const dx=abs(ca)*w+abs(sa)*h,dz=abs(sa)*w+abs(ca)*h
 const i0=floor((x-dx-.45)/area),i1=ceil((x+dx+.45)/area)
 const j0=floor((z-dz-.45)/area),j1=ceil((z+dz+.45)/area)
 let n=0
 const margin=area*.72+.612
 for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){
    const ax=(i+.5)*area-x,az=(j+.5)*area-z
    if(abs(ca*ax-sa*az)>w+margin||abs(sa*ax+ca*az)>h+margin)continue
    const a=((Math.imul(i,63727)^Math.imul(j,936353))>>>3)%4
    if(n<cap){
      dst[n*4]=area*(i+(a===1||a===2?1:0));dst[n*4+1]=area*(j+(a>1?1:0))
      dst[n*4+2]=a===0?1:a===2?-1:0;dst[n*4+3]=a===1?1:a===3?-1:0
      n++
    }
 }
 field.clearUpdateRanges();field.addUpdateRange(0,n*4)
 field.needsUpdate=true;g.instanceCount=n
 return n
}
export function meadowFloor(p,screen){
 const g=drawTile()
 const chart=new T.WebGLRenderTarget(2,2,{depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 const s=new T.ShaderMaterial({
   uniforms:p.u,vertexShader:screen,fragmentShader:profile,
   glslVersion:T.GLSL3,depthTest:false,depthWrite:false})
 const mask=new T.Mesh(new T.PlaneGeometry(2,2),s)
 const growth=new T.Vector4()
 const blades=new T.ShaderMaterial({
   uniforms:{...p.u,plot:{value:chart.texture},growth:{value:growth}},
   vertexShader:stem,fragmentShader:streak,side:T.DoubleSide,glslVersion:T.GLSL3
 })
 const plant=new T.Mesh(g,blades)
 p.track?.(mask,plant,chart)
 mask.frustumCulled=plant.frustumCulled=false
 const m=g.index.count/3
 const {renderer,camera}=p
 const slot={density:1,height:1,width:1}
 function draw(v,w,h,moving){
    const u=p.u
    const quick=moving&&!p.fine
    const span=v.scale,limit=quick?43:152
    const snow=u.weather.value.y
    if(span>=limit||snow>=.712||!slot.density)return
    const count=visit(v,u,g)
    if(!count)return
    const budget=(p.fine?(moving?761000:2690000):moving?153000:894000)*slot.density
    const density=min(1.,slot.density,budget/(count*m))
    const cover=1-smooth(.18,.712,snow)
    const fade=min(1,(limit-span)/(limit*.41))*cover
    const spread=min(2.653,1+.365*(1/density-1))*slot.width
    growth.set(density*cover,1./max(.0001,density*.171),spread,
       slot.height*(.864+.136*spread)*fade*(1.-.279*u.season.value.z))
    g.setDrawRange(0,9*ceil(m*density*cover/3))
    const scale=min(1,(quick?697:1132)/h)
    chart.setSize(Math.ceil(w*scale),Math.ceil(h*scale))
    renderer.setRenderTarget(chart)
    renderer.render(mask,camera)
    const clear=renderer.autoClear
    renderer.autoClear=false
    renderer.setRenderTarget(p.shapes)
    renderer.render(plant,camera)
    renderer.autoClear=clear
 }
 return Object.assign(slot,{draw,mask,plant})
}

