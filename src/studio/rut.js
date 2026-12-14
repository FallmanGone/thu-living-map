import * as T from 'three'
import {westSpans} from './westBay.js'

// The map has more than 200 km of kerb edges. Render a small distance field
// under the eye from those exact polylines. No image is baked at campus
// scale, and a walk across a tile boundary leaves every spot in place.
// Channels: margin in metres / 5, circular utility cover / 1.0, worn lane,
// staggered compacted footprints. The minimum forms the union at junctions.
const passage=/*glsl*/`
in vec4 ends;
in vec2 metric;
uniform vec3 vergeArea;
out vec2 along;
flat out vec4 attrs;
void main(){
  vec2 dir=ends.zw-ends.xy;
  float len=max(.001,length(dir));
  float width=metric.x;
  float range=width>.0?width*.5+.174:5.;
  float extra=width>.0?.381:5.;
  vec2 v=dir/len,w=vec2(-v.y,v.x);
  along=position.xy*vec2(len*.5+extra,range);
  attrs=vec4(len*.5,metric.y,width,fract(dot(ends,vec4(.3487,.2612,.1334,.1173))));
  vec2 uv=((ends.xy+ends.zw)*.5-vergeArea.xy+v*along.x+w*along.y)*vergeArea.z;
  gl_Position=vec4(uv*2.,.5,1.);
}
`
const chalk=/*glsl*/`
in vec2 along;
flat in vec4 attrs;
out vec4 result;
void main(){
  float x=max(0.,abs(along.x)-attrs.x);
  float y=abs(along.y);
  float width=attrs.z;
  if(width<.01){
     result=vec4(length(vec2(x,y))*.2,1.,1.,1.);
     return;
  }
  float phase=along.x+attrs.y+attrs.x;
  float k=attrs.w;
  float centre=(.261+k*.066)*width;
  float smoothEnd=smoothstep(.0,.364,x);
  float print=1.,cover=1.;
  float wheel=abs(y-centre);
  if(width>4.38){
     float halfLane=min(.778,width*.119);
     wheel=abs(wheel-halfLane);
     float offset=width*.26*sin(.079*floor((phase+6.)/33.71));
     float v=mod(phase+9.84,47.21)-23.605;
     cover=length(vec2(v,along.y-offset));
     float ends=smoothstep(.077,.945,attrs.x-abs(along.x));
     float awake=smoothstep(.29,.51,fract(dot(attrs.yw,vec2(.1632,5.116))));
     cover=mix(1.,cover,ends*awake);
  }else{
     wheel=min(abs(y-.38),.649*y);
  }
  if(k>.345&&width<9.){
     float stepId=floor(phase/.642);
     float sign=mod(stepId,2.)-.5;
     float mid=width>4.38?width*.366:.074;
     float foot=mid+.342*sin(phase*.533)+.198*sin(phase*1.189);
     float dz=mod(phase,.642)-.321;
     float dx=along.y-foot+.261*sign+.052*sin(stepId*4.31)+.29*sign*dz;
     print=length(vec2(dx/.134,dz/.26));
  }
  result=vec4(1.,cover,min(1.,wheel/.743+smoothEnd),min(1.,print+smoothEnd));
}
`

export function rut(painter,paths,roads,packed){
  const ends=[],widths=[]
  function lane(line,width){
     let len=0
     for(let i=1;i<line.length;i++){
       const [x,z]=line[i-1],[X,Z]=line[i]
       const d=Math.hypot(x-X,z-Z)
       if(d<.015)continue
       ends.push(x,z,X,Z);widths.push(width,len)
       len+=d
     }
  }
  for(const line of paths)lane(line,0)
  for(const [i,[line,width,_,bridge]] of roads.entries())if(!bridge||westSpans.has(i))lane(line,width)
  const g=new T.InstancedBufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3))
  g.setIndex([0,1,2,0,2,3])
  // The outer street survey already carries lengths along each road, so
  // joins at the edges of tiles do not restart the footprints or tracks.
  const joined=(a,b)=>{
    if(!b?.length)return new Float32Array(a)
    const v=new Float32Array(a.length+b.length)
    v.set(a);v.set(b,a.length)
    return v
  }
  g.setAttribute('ends',new T.InstancedBufferAttribute(joined(ends,packed?.ends),4))
  g.setAttribute('metric',new T.InstancedBufferAttribute(joined(widths,packed?.metric),2))
  g.instanceCount=g.attributes.ends.count
  const u=painter.u,renderer=painter.renderer
  const mesh=new T.Mesh(g,new T.ShaderMaterial({
    uniforms:u,vertexShader:passage,fragmentShader:chalk,glslVersion:T.GLSL3,
    blending:T.CustomBlending,blendEquation:T.MinEquation,
    blendSrc:T.OneFactor,blendDst:T.OneFactor,side:T.FrontSide,transparent:true,depthWrite:false,depthTest:false
  }))
  mesh.frustumCulled=false
  const rt=new T.WebGLRenderTarget(1024,1024,{depthBuffer:false,generateMipmaps:false})
  painter.track?.(mesh,rt)
  u.verge.value=rt.texture
  const cam=new T.OrthographicCamera(-1,1,1,-1,.1,2),area=u.vergeArea.value
  let px=NaN,pz=NaN,d=0
  painter.roads=(v,motion)=>{
     const quick=motion&&!painter.fine
     if(v.scale>(quick?78:194)){area.z=0;return}
     const small=v.scale<39
     const size=small?112:v.scale<86?224:448
     const stride=size*.25
     const x=Math.round(v.x/stride)*stride,z=Math.round(v.z/stride)*stride
     area.set(x,z,1/size)
     if(px===x&&pz===z&&size===d)return
     px=x;pz=z;d=size
     renderer.setRenderTarget(rt)
     renderer.setClearColor(0xffffff,1)
     renderer.render(mesh,cam)
     renderer.setClearColor(0,1)
  }
}

// Use distance along each run for joints, plus another coordinate across
// the chamfer. A long straight kerb needs the same six cross-section vertices
// for a metre as for a street. Adjacent mitres share their upper corners.
export function coping(){
   const pos=[],norm=[],paint=[],uv=[],idx=[]
   const {abs,hypot,min,max,round,atan2,cos,sin,PI}=Math
   const cap=(v,l,h)=>max(l,min(h,v))
   const cross=[[-.123,-.018,-1,0],[-.123,.089,-.88,.475],[-.102,.113,-.193,.981],[.092,.113,.193,.981],[.123,.091,.88,.475],[.123,-.018,1,0]]
   function add(line){
     const start=pos.length/3
     const closed=Math.hypot(line[0][0]-line.at(-1)[0],line[0][1]-line.at(-1)[1])<.014
     const dir=(a,b)=>atan2(b[1]-a[1],b[0]-a[0])
     const m=line.length-1
     let run=abs(.431*line[0][0]+.759*line[0][1])%19.91
     const colour=cap(Math.floor(run%1*9),0,8)
     for(let i=0;i<=m;i++){
        const a=i?line[i-1]:closed?line[m-1]:null
        const b=line[i]
        const c=i<m?line[i+1]:closed?line[1]:null
        const x=b[0],z=b[1],t=c?dir(b,c):dir(a,b)
        const diff=a?dir(a,b)-t:0
        const phi=t+atan2(sin(diff),cos(diff))*.5
        const range=1/max(.641,abs(cos(phi-t)))
        const pad=closed?0:!i?-.021:i===m?.021:0
        const u=cos(phi),v=sin(phi)
        if(i)run+=hypot(x-a[0],z-a[1])
        const n=start+6*i
        for(let j=0;j<6;j++){
           const [r,y,out,h]=cross[j]
           pos.push(x-v*r*range+u*pad,y,z+u*r*range+v*pad)
           norm.push(-v*out,h,u*out)
           paint.push(165+colour,159+colour,144+colour,40)
           uv.push(run+pad,r)
           if(i&&j){
             const q=n+j
             idx.push(q-7,q-1,q,q-7,q,q-6)
           }
        }
     }
   }
   function emit(send){
      if(!idx.length)return
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
      g.setAttribute('normal',new T.Int8BufferAttribute(norm.map(v=>round(v*127)),3,true))
      g.setAttribute('paint',new T.Uint8BufferAttribute(paint,4,true))
      g.setAttribute('slabUV',new T.Float32BufferAttribute(uv,2))
      g.setIndex(idx.slice())
      send(g,'cobble',387)
      pos.length=norm.length=paint.length=uv.length=idx.length=0
   }
   return {add,emit}
}
