import * as T from 'three'
import {random,rgb} from '../geometry.js'
import {tau,H,col as F,pick,mix,lerp,raise,tone,glaze,sat} from './lotusCraft.js'

const {abs,cos,sin,floor,round,hypot,sqrt,max,min,PI}=Math
export const up=[0,1,0]
export const polar=(a,r,h=0)=>[cos(a)*r,h,sin(a)*r]
export const add=(p,q,t=1)=>[p[0]+q[0]*t,p[1]+q[1]*t,p[2]+q[2]*t]
export const unit=v=>{const n=hypot(...v)||1;return v.map(x=>x/n)}
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const byte=k=>round(255*sat(k))
// All leaf and flower colours are vertex pigments. The same three-dimensional
// geometry is used in every orthographic bearing and in the shadow camera.
export class Draw{
  pos=[];norm=[];paint=[];touch=[];idx=[];stamp=[];shoot=[]
  v(p,n,c,k,ao=.87,h=.7,r=.5,threshold=0){
    const s=127/(hypot(...n)||1),j=this.pos.length/3
    this.pos.push(p[0],p[1],p[2]);this.norm.push(round(s*n[0]),round(s*n[1]),round(s*n[2]))
    this.paint.push(c>>16,(c>>8)&255,c&255,k)
    this.touch.push(byte(ao),byte(h),byte(threshold),byte(r))
    return j
  }
  tri(a,b,c){this.idx.push(a,b,c)}
  quad(a,b,c,d){this.idx.push(a,b,c,a,c,d)}
  emit(ctx,sites,opts={}){
    if(!this.idx.length||sites&&!sites.length)return
    const {detail=false,type='sprout',id='plant',crop,reflect=false}=opts
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(this.pos,3))
    geo.setAttribute('normal',new T.Int8BufferAttribute(this.norm,3,true))
    geo.setAttribute('paint',new T.Uint8BufferAttribute(this.paint,4,true))
    geo.setAttribute('touch',new T.Uint8BufferAttribute(this.touch,4,true))
    geo.setIndex(this.idx);geo.computeBoundingSphere()
    if(type==='bough'){
      geo.setAttribute('stamp',new T.Float32BufferAttribute(this.stamp,4))
      geo.setAttribute('shoot',new T.Float32BufferAttribute(this.shoot,3))
      geo.boundingSphere.radius+=.634
    }
    geo.userData.lotus=id
    const mat=reflect&&ctx.painter?ctx.painter.getMaterial(type):null
    const depth=reflect&&ctx.painter?ctx.painter.getMaterial(type,true):null
    const mesh=ctx.add(geo,reflect?'solid':type,detail,mat,depth,sites)
    if(mesh&&crop)mesh.userData.crop=(q,s,f,m)=>crop(geo,q,s,f,m)
    return mesh
  }
}
export function brush(g,p,n,travel,w,h,k,c,form,ao,dye,seed,t){
   const d=unit(travel),i=g.pos.length/3
   for(const [s,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
     const variant=k===20||k===25?0:v
     g.v(p,add(n,up,v*.089),c,k,ao+variant*.071,t+variant*.048,dye,seed)
     g.shoot.push(...d)
     g.stamp.push(s*w,h*v,(form%4+.5+s*.48)/4,(floor(form/4)+.5-v*.48)/4)
   }
   g.quad(i,i+1,i+2,i+3)
}
// A narrow crossed stem, occasionally used as a bare winter stalk. The
// transition toward darker pigment follows the waterline, not the camera.
export function stem(g,p,q,r,c,k=28,near=true){
  const b=add(q,p,-1)
  const n=unit(cross(b,[1,0,.831]))
  const m=unit(cross(b,n))
  for(const a of near?[m,n]:[m]){
    const v=add(a,up,.279)
    g.quad(g.v(add(p,a,-r),v,tone(c,.691),k,.41,.15),g.v(add(p,a,r),v,tone(c,.884),k,.58,.18),
       g.v(add(q,a,r*.71),v,tone(c,1.11),k,.877,.66),g.v(add(q,a,-r*.71),v,tone(c,.931),k,.68,.52))
  }
}
// Reuse one index buffer with several tails. Whole-leaf or whole-flower
// growth thresholds are preserved at every LOD. An instance never changes
// its layout when the eye moves from one scale to the next.
export function layers(ctx,g,sites,options,season,build){
  if(!sites.length)return
  const cuts=[]
  for(let level=0;level<4;level++){
    const sorted=build(level).sort((a,b)=>a.at-b.at)
    const count=sorted.length
    const from=g.idx.length,stops=[]
    for(const cmd of sorted){
      cmd.draw()
      stops.push([cmd.at,g.idx.length-from])
    }
    cuts.push({from,stops})
  }
  g.emit(ctx,sites,{...options,crop:(geo,quick,span,fine,moving)=>{
    const scale=quick?span*2.14:span*(fine?1:1.33)
    const level=scale<(moving?16:23.6)?0:scale<(moving?42:66)?1:scale<(moving?101:154)?2:3
    const {from,stops}=cuts[level]
    const retreat=sat((span-67)/127)
    const active=season(ctx.u)*(options.retreat?1-options.retreat*retreat:1)
    let n=0
    for(const [at,length] of stops)if(active>=at)n=length;else break
    geo.setDrawRange(from,n)
    return n>0
  }})
}

