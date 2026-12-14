// Early flowering apricots by the water laboratory, and the paler
// orchard crowns around the old school court. Use the actual tree's
// ellipsoidal shoot axes, not a second unrelated sphere of flowers.
import * as T from 'three'
import {skeleton} from './grove.js'
import {buildings,random,tint,blend,sin,cos,sat,sqrt,round,TAU,Q} from './schoolCraft.js'
const norm=x=>round(127*x),unit=x=>round(255*sat(x))
const up=new T.Vector3(0,1,0)
function petals(tree,rose){
 const r=random(104522+rose*4103)
 const pos=[],normal=[],touch=[],paint=[],index=[]
 const sprouts=tree.shoots
 const v=(p,n,L,C)=>{
    pos.push(p.x,p.y,p.z)
    normal.push(norm(n.x),norm(n.y),norm(n.z))
    paint.push(C>>16,C>>8&255,C&255,30)
    touch.push(unit(.324+.593*L),unit(L),12,78)
 }
 const flower=(p,n,radius,L,colour)=>{
    const root=pos.length/3
    // An open five-petalled cup and a warm, tiny centre. A tilted petal
    // catches sky even when the branch is on the shaded face.
    const ex=up.clone().cross(n).normalize()
    const ey=n.clone().cross(ex).normalize()
    const inclination=r()*TAU
    v(p,n,L,blend(colour,0xdc6b61,.525))
    for(let j=0;j<10;j++){
       const a=inclination+j*TAU/10,M=j%2?.632:1.067
       const q=ex.clone().multiplyScalar(cos(a)*M).addScaledVector(ey,sin(a)*M)
       const pt=p.clone().addScaledVector(q,radius).addScaledVector(n,radius*(.242+.193*r()))
       const k=sat(.585+q.y*.246+r()*.188)
       const c=blend(colour,0xffe8da,k*(j%2?.269:.438))
       v(pt,n.clone().addScaledVector(q,.183).normalize(),L,c)
       index.push(root,root+1+j,root+1+(j+1)%10)
    }
 }
 for(let j=0;j<(rose?2084:874);j++){
    const shoot=sprouts[j%sprouts.length],a=TAU*r(),Y=1.84*r()-.843
    const b=sqrt(1-Y*Y),X=b*cos(a),Z=b*sin(a),d=.921+.201*r()+.083*sin(a*3+shoot.phase)*cos(3*Y)
    const p=shoot.center.clone().addScaledVector(shoot.x,X*d).addScaledVector(shoot.y,Y*d).addScaledVector(shoot.z,Z*d)
    if(sprouts.some(t=>{
       if(t===shoot)return false
       const q=p.clone().sub(t.center)
       return (q.dot(t.x)*t.xx)**2+(q.dot(t.y)*t.yy)**2+(q.dot(t.z)*t.zz)**2<.89
    }))continue
    const n=shoot.x.clone().multiplyScalar(X).addScaledVector(shoot.y,Y).addScaledVector(shoot.z,Z).normalize()
    n.addScaledVector(up,.257).normalize()
    const L=sat((p.y/tree.h-.382)*1.388+.176*n.y+.216*r())
    const touch=rose?blend(0xa94b70,0xffb8d0,L):blend(0xce8784,0xffe0d1,L)
    const rad=(rose?.119:.096)*(.671+.569*r())
    flower(p,n,rad,L,touch)
    if(r()>(rose?.271:.472)){
       const dir=n.clone().cross(up).normalize()
       const beside=p.clone().addScaledVector(dir,1.132*rad).addScaledVector(up,rad*(r()-.35))
       flower(beside,n.clone().addScaledVector(dir,.265).normalize(),rad*.771,L,tint(touch,1.121))
    }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('normal',new T.Int8BufferAttribute(normal,3,true))
 g.setAttribute('paint',new T.Uint8BufferAttribute(paint,4,true))
 g.setAttribute('touch',new T.Uint8BufferAttribute(touch,4,true))
 g.setIndex(index)
 return g
}
export function blossom(ctx,trees){
 const groups=[[],[]]
 const bias=2.26+buildings[402].a
 const tree=skeleton('apple',true,0)
 for(const {x,z,y,a,h,kind} of trees){
   if(kind!=='apple')continue
   const rose=z>109&&z<136||z>140&&x<-85
   groups[+rose].push([x,z,bias+round((a-bias)/Q)*Q,h/tree.h,y])
 }
 groups.forEach((sites,j)=>{
    if(!sites.length)return
    const g=petals(tree,j),m=ctx.add(g,'sprout',125,null,null,sites)
    if(m)m.userData.crop=(quick,span)=>{
       const bloom=ctx.u.season.value.w,weather=ctx.u.weather.value.y
       if(bloom<.131||weather>.211)return false
       const early=sat((bloom-.131)*1.149)
       const coverage=early*(quick||span>70?.572:1)
       g.setDrawRange(0,30*round((g.index.count/30)*coverage))
       return true
    }
 })
}
