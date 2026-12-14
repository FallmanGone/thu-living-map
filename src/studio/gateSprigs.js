// Low plants at the old gate. The same seed describes both the folded leaves
// near eye level and the coarser silhouette. Keep the berries, crowns and
// reeds in 3D, with the paper canopies' light response and seasons.
import * as T from 'three'
import {TAU,PI,cos,sin,max,min,round,floor,hypot,abs,sqrt,sat,pick,tint,blend,random,ORIGIN,world} from './gateKit.js'
const byte=x=>Math.round(255*sat(x))
const TA=2.3999632297,sprout=28,treeLeaf=20,needle=29,petal=30
const berries=[0xaa2b4e,0xc63f54,0xf65d58,0xcf3d6e,0xd42f31,0xe8554a]
const begonia=[0xaf3266,0xca355b,0xd53155,0xee416c,0xf35573,0xfc7a88,0xffafad]
const coral=[0xb83851,0xd13157,0xca2843,0xfd7b56,0xeb5248,0xf77061]
const daisy=[0xffb52a,0xffdc68,0xffec9a,0xffe8b3,0xfff2de]
const lilac=[0x7860c2,0x9573d4,0xb38fe0,0xb7a1f3,0xdeb7ec]
const blossom=[0xf7a0b6,0xe7618e,0xf5abc1,0xf477ab,0xde5287]
const leaf=[0x517840,0x729646,0x879e38,0xa2b04f,0x89a849]
const bluegrass=[0x367849,0x507843,0x688535,0x6f9944,0x5d8741]
const water=[0x3e693d,0x497c42,0x659236,0x7aa837,0x90b83f,0xa0bc42]

// A small indexed mesh. The touch attribute serves both leaf AO and winter
// abscission. The seed belongs to the complete petal or blade, never to just
// one of its vertices.
export class Sprigs{
 constructor(seed=6559,kind='sprout'){
    this.pos=[];this.normal=[];this.paint=[];this.touch=[];this.ix=[]
    this.kind=kind;this.r=random(seed)
    this.eye=0;this.middle=0;this.wind=0
    if(kind==='bough'){this.stamp=[];this.shoot=[]}
 }
 put(x,y,z,nx,ny,nz,c,k,ao,tip,seed,dye){
    const scale=127/(hypot(nx,ny,nz)||1)
    const i=this.pos.length/3
    this.pos.push(x,y,z)
    this.normal.push(Math.round(nx*scale),Math.round(ny*scale),Math.round(nz*scale))
    this.paint.push(c>>16,(c>>8)&255,c&255,k)
    this.touch.push(byte(ao),byte(tip),byte(seed),byte(dye))
    return i
 }
 quad(a,b,c,d){this.ix.push(a,b,c,a,c,d)}
 card(x,y,z,nx,ny,nz,dx,dy,dz,w,h,c,k,tip,ao,rnd,dye,p){
    const b=this.pos.length/3
    for(let s of [-1,1])for(let t of [-1,1]){
       this.put(x,y,z,nx,ny,nz,c,k,ao,tip,rnd,dye)
       this.shoot.push(dx,dy,dz)
       this.stamp.push(w*s,h*t,(p%4+.5+s*.48)*.25,(floor(p/4)+.5-t*.48)*.25)
    }
    this.quad(b,b+1,b+3,b+2)
 }
 mark(){return this.ix.length}
 geometry(){
    const g=new T.BufferGeometry()
    g.setIndex(this.ix)
    g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3))
    g.setAttribute('normal',new T.Int8BufferAttribute(this.normal,3,true))
    g.setAttribute('paint',new T.Uint8BufferAttribute(this.paint,4,true))
    g.setAttribute('touch',new T.Uint8BufferAttribute(this.touch,4,true))
    if(this.stamp){
       g.setAttribute('stamp',new T.Float32BufferAttribute(this.stamp,4))
       g.setAttribute('shoot',new T.Float32BufferAttribute(this.shoot,3))
       g.setAttribute('importance',new T.Uint8BufferAttribute(new Uint8Array(this.paint.length/4).fill(255),1,true))
       g.userData.evergreen=true
    }
    g.computeBoundingSphere()
    if(this.stamp)g.boundingSphere.radius+=.65
    return g
 }
 draw(ctx,sites,span,cutoffs){
    if(!this.ix.length||sites&&!sites.length)return
    const g=this.geometry()
    const reflect=this.reflect&&ctx.painter
    const mesh=reflect
      ?ctx.add(g,'solid',span,ctx.painter.getMaterial(this.kind),ctx.painter.getMaterial(this.kind,true),sites)
      :ctx.add(g,this.kind,span,null,null,sites)
    const quickBudget=this.quickBudget
    if((cutoffs||quickBudget)&&mesh){
       mesh.userData.crop=(quick,scale,fine,moving)=>{
          const v=quick?max(scale,cutoffs?.fast||0):scale
          let count=Infinity
          if(cutoffs&&v>cutoffs.far[0])count=cutoffs.far[1]
          else if(cutoffs&&v>cutoffs.mid[0])count=cutoffs.mid[1]
          const budget=quick&&quickBudget?min(count,quickBudget):count
          g.setDrawRange(0,budget)
          return budget>0
       }
    }
    if(mesh&&this.sward)mesh.userData.sward=true
    return mesh
 }
}

// A crest, then a bend and a pair of tines. The normals belong to a whole
// cluster so a spray catches a coherent patch of light.
export function blade(b,x,y,z,a,len,h,w,bend,c,k=sprout,double=false,ao=.67,seed=b.r(),dye=b.r()){
 const s=sin(a),t=cos(a),lean=b.r()-.5,ny=.23+.69*len/(abs(h)+abs(len)+.091)
 const at=(u,v,rise,shade,high,tip=.65)=>{
    const side=w*v+lean*u*u*len*.148
    const forward=u*len
    const base=.97-.22*tip
    return b.put(x+t*forward-s*side,y+h*u+rise,z+s*forward+t*side,
       t*base-s*.306*v,ny+.31*u,t*.308*v+s*base,tint(c,shade),k,high,tip,seed,dye)
 }
 const root=at(0,0,0,.614,ao*.43,.029),end=at(1,0,0,1.148,ao+.19,.926)
 const l=at(.56,-1,bend,.971,ao,.629),r=at(.56,1,bend,.922,ao,.62)
 if(double){
    const v=at(.618,0,bend+w*.259,1.067,ao+.166,.786)
    b.ix.push(root,l,v,root,v,r,v,l,end,v,end,r)
 }else b.quad(root,l,end,r)
}

// Flower heads are irregular rings of bent petals. Far views keep the
// self-coloured sepals and the larger, five-lobed head.
export function floret(b,x,y,z,r,t,colour,style=0,seed=.155+.633*b.r(),dye=b.r(),facing=.11,stigma=0xffc940,count=5){
 const vis=.455+.401*b.r()
 const front=cos(t),cross=sin(t),tilt=facing
 const p=(s,a,h,c,aim,light=.887)=>{
    const u=cos(a),v=sin(a),q=u*front+v*cross
    return b.put(x+s*r*u,y+r*(h-s*tilt*q),z+s*r*v,.548*front+.561*u*aim,.987,.548*cross+.551*v*aim,
        c,petal,vis+.178*h,light,seed,dye)
 }
 const h=p(0,t,.019,tint(colour,.732),0,.587)
 for(let j=0;j<count;j++){
    const a=t+j*TAU/count,spread=(.534+b.r()*.076)*TAU/count
    const R=.84+.192*b.r(),lift=.185+.257*b.r()
    const P=tint(colour,.911+.133*b.r())
    const left=p(.655*R,a-spread,lift*.835,P,.83)
    const right=p(.67*R,a+spread,lift*.631,tint(P,.969),.87)
    const end=p(R,a,lift,blend(P,0xfff4e0,.167),1)
    if(style>0){
       const v=p(.92*R,a-spread*.43,lift*.956,blend(P,0xfff6eb,.101),1)
       const u=p(.91*R,a+spread*.57,lift*1.14,blend(P,0xfff6eb,.246),1)
       b.ix.push(h,left,v,h,v,end,h,end,u,h,u,right)
    }else b.quad(h,left,end,right)
 }
 if(style>0){
   const o=p(.0,t,.263,stigma,.065),n=5
   for(let j=0;j<n;j++){
      const a=t+j*TAU/n
      b.ix.push(o,p(.276,a,.161,stigma,.157),p(.272,a+TAU/n,.161,stigma,.25))
   }
 }
}
function ball(b,x,y,z,w,h,d,c,k=needle,sides=8,rows=5,fuzz=.034,seed=.062){
 const r=b.r,phase=r()*TAU,dye=r()
 let last=0
 for(let j=0;j<=rows;j++){
    const sy=j/rows,t=PI*(sy-.5),u=cos(t),v=sin(t)
    const first=b.pos.length/3
    for(let i=0;i<sides;i++){
       const a=phase+TAU*(i+.39*(j%2))/sides
       const f=1+fuzz*(2*r()-1),q=u*cos(a),p=u*sin(a)
       const col=tint(c,.69+.39*sy+.072*r())
       b.put(x+w*f*q,y+h*(v+(f-1)*.391),z+d*f*p,q,.348+v*.927,p,col,k,.21+sy*.666,sy*.661+.162,seed,dye)
       if(j){
          const s=first+i,n=first+(i+1)%sides
          b.quad(last+i,s,n,last+(i+1)%sides)
       }
    }
    last=first
 }
}

// A branch carries the heads and tips. Keep a true width when a stem
// points straight at the viewer, including the underside of a runner.
function stalk(b,p,q,r,c,life=.174,k=needle){
 const a=q[0]-p[0],h=q[1]-p[1],d=q[2]-p[2],s=hypot(a,d)||.00001
 const u=a/s,v=d/s,f=1/hypot(s,h)
 const tip=(P,i,scale,lux)=>{
    const t=i*TAU/3,A=cos(t),D=sin(t)
    const X=v*A-u*h*f*D,Y=s*f*D,Z=-u*A-v*h*f*D
    return b.put(P[0]+scale*r*X,P[1]+scale*r*Y,P[2]+scale*r*Z,
       X,Y+.367,Z,c,k,lux,.096,life,.261)
 }
 const ring=[0,1,2].map(i=>[tip(p,i,1,.517),tip(q,i,.719,.663)])
 for(let i=0;i<3;i++){
    const [x,y]=ring[i],[u,v]=ring[(i+1)%3]
    b.quad(x,y,v,u)
 }
}

// Bent, round-shouldered leaves are wider beside the petiole. Their varying
// pitch around the vine keeps the trailing leaves from reading as a ladder.
function pendant(b,x,y,z,a,L,h,w,c,light=.744){
 const r=b.r,u=cos(a),v=sin(a),lean=(r()-.5)*.81,twist=(r()-.5)*1.21,
   rise=w*(.481+.414*r()),seed=.041+.19*r(),dye=r(),curl=.591+.174*r()
 const leaf=(t,s)=>{
    const Q=w*(s+lean*t*t),U=t*L
    const H=t*h+rise*sin(PI*t)-abs(s)*w*.196+twist*w*s
    const nx=.528-.178*t-.392*h/L,ny=.391+.451*t+.129*abs(s),nz=.416*s-.592*twist
    return b.put(x+u*U-v*Q,y+H,z+v*U+u*Q,u*nx-v*nz,ny,u*nz+v*nx,
       tint(c,.739+t*.309+(.087-.151*s)*sin(t*PI)),needle,
       light*(.563+.641*t),.257+.476*t,seed,dye)
 }
 const base=leaf(0,0),ridge=leaf(curl*.768,0),tip=leaf(1,0)
 for(const s of [-1,1]){
    const a=leaf(.194,s*.839),p=leaf(.452+.056*s,s),q=leaf(.773,s*.587)
    b.ix.push(base,a,ridge,ridge,a,p,ridge,p,q,ridge,q,tip)
 }
}

// A common throat and an overlapping pair of shoulders carry each petal.
// A few bent tips turn the light inward and the pollen catches the light
// above the throat. All nearby lobes share the same seasonal seed.
function corolla(b,x,y,z,r,a,colour,pitch=.28,seed=.209+b.r()*.401){
 const rd=b.r,dye=rd(),occ=.686+.118*rd(),X=cos(a),Z=sin(a)
 const point=(s,t,h,c,ny=.83,light=.799)=>{
    const u=cos(t),v=sin(t),lift=h-s*pitch*(u*X+v*Z)
    return b.put(x+r*s*u,y+r*lift,z+r*s*v,
       X*pitch-.318*s*u,ny,Z*pitch-.318*s*v,c,petal,occ,.584+.361*light,seed,dye)
 }
 const root=point(0,a,.071,tint(colour,.671),.584,.26)
 const n=5,tint1=blend(colour,0xffe5cf,.187)
 for(let j=0;j<n;j++){
    const t=a+TAU*j/n+.028*rd(),delta=(.54+.091*rd())*TAU/n
    const rise=.178+.258*rd(),width=.763+.274*rd(),c=tint(colour,.856+.176*rd())
    const lo=point(.591*width,t-delta,rise*.524,c,.863,.57)
    const p=point(.926*width,t-delta*.643,rise*.937,tint1,.921)
    const q=point(width,t-delta*.02,rise*1.237,tint(tint1,1.036),.838)
    const m=point(.899*width,t+delta*.619,rise,tint1,.931)
    const hi=point(.583*width,t+delta,rise*.633,c,.842,.669)
    b.ix.push(root,lo,p,root,p,q,root,q,m,root,m,hi)
 }
 const pollen=point(0,a,.322,0xffda6a,.693),ring=[]
 for(let j=0;j<5;j++)ring.push(point(.221,a+TAU*j/5,.21,0xffbd41,.749))
 for(let j=0;j<5;j++)b.ix.push(pollen,ring[j],ring[(j+1)%5])
}

// In the second flush the petals stay into October. The herbaceous curve
// holds their colour after the spring and summer flowers fall, and then
// turns them amber. Fade them as whole heads before the winter berries.
// Matching one value per head is important in both colour and shadow draws.
function latePetals(b,first){
 const seed=190+floor(.038*b.touch[first+2])
 const dye=94+floor(.619*b.touch[first+3])
 for(let i=first;i<b.touch.length;i+=4){
    b.paint[i+3]=sprout
    b.touch[i+2]=seed
    b.touch[i+3]=dye
 }
}

// The five stone basins are the same design. Individual plants have
// quite different habits, from open runners to a tall, compact middle.
// Seed, life and hue belong to whole sprays, never to half of a flower.
function basket(seed,palette,style){
 const b=new Sprigs(seed),rd=b.r
 const [lift,patches,coverage,raised,tails,skew]=[
    [.308,6,.679,6,3,.119],[.213,4,.686,5,2,-.123],
    [.371,8,.787,5,3,.057],[.319,5,.544,12,1,-.167],[.211,6,.862,2,4,.082]
 ][style]
 const height=(a,t)=>.093+lift*(1-.631*t*t)+.063*cos(a*3+.63*style)+.058*t*sin(a*2+style)+skew*t*cos(a)
 const at=(a,t)=>[t*(.566+.041*cos(3*a+style))*cos(a),height(a,t),t*(.543+.057*sin(4*a+style))*sin(a)]
 ball(b,0,.061,0,.531,.122,.496,0x527537,needle,12,4,.11)
 const mossy=[0x395d31,0x447037,0x577d38,0x789240,0x6c9946,0x587634]
 const flowers=[]
 const blossom=(x,y,z,r,a,c,detailed=false,tilt=0)=>{
    if(detailed)corolla(b,x,y,z,r,a,c,tilt)
    else floret(b,x,y,z,r,a,c,0,.153+rd()*.417,rd(),tilt,0xffca51,5)
 }
 const regions=Array.from({length:patches},(_,i)=>{
    const a=i*TAU/patches+.347*rd()
    const t=i===0?.203:.47+.437*rd()
    const [x,h,z]=at(a,t),y=max(.106,h)
    return {x,y,z,t,a,c:pick(rd,palette),count:Math.round(coverage*(5.7+rd()*7.6))}
 })
 // The coarser cluster gives the same bounds and colour masses.
 for(const q of regions){
    const {x,y,z,t,a,c}=q
    ball(b,x,y-.071,z,.158,.094,.167,pick(rd,mossy),needle,6,3,.191)
    for(let j=0;j<q.count;j++){
       const f=a+j*TA+.268*rd(),r=.196*sqrt(j/q.count)
       const X=x+r*cos(f),Z=z+r*sin(f)
       const Y=y+.061+.061*rd()-.56*r*r-.086*(X*X+Z*Z)
       const pigment=rd()<.316?pick(rd,palette):tint(c,.861+.197*rd())
       const R=.067+.058*rd()
       flowers.push([X,Y,Z,R,f,pigment,q,j])
       if(j===0||j===2){
          const start=b.touch.length
          blossom(X,Y,Z,R*1.077,f,pigment,false,.43*t)
          if(j===2)latePetals(b,start)
       }
    }
 }
 const far=b.mark()
 for(let j=0;j<53;j++){
    const a=j*TA+.331*rd(),t=sqrt((j+rd())/53)
    const [x,y,z]=at(a,t)
    const c=pick(rd,mossy)
    blade(b,x*.794,max(.015,y-.166),z*.813,a+.493*rd(),.095+.143*rd(),.097+.111*rd()-.137*t*t,
       .059+.062*rd(),.049+.029*rd(),c,needle,j<13,.617,.126+.237*rd())
 }
 b.quickBudget=b.mark()
 // A rounded leafy mantle hides all but fragments of the shadowed base.
 // Reserve sharp leaves for the small serrations visible near its rim.
 for(let j=0;j<87;j++){
    const a=j*TA+.377*rd(),t=sqrt((j+rd())/87),[x,y,z]=at(a,t)
    const reach=.119+.129*rd()
    const rise=.17+.104*rd()-.244*t*t+.047*sin(a*2.7+style)
    const u=.136*rd()-.073
    pendant(b,x*.872,max(.019,y-.122),z*.877,a+.21+u,reach,rise,.571*reach,
       pick(rd,mossy),.59+.198*rd())
 }
 for(let i=0;i<flowers.length;i++){
    const [x,y,z,r,a,c,q,j]=flowers[i]
    if(j===0||j===2)continue
    if(i%3!==1)blossom(x,y+.014,z,r,a,c,i%3===0,.32*cos(a)+.258)
 }
 // A handful of tall stems and buds interrupt the level of the rim.
 for(let i=0;i<raised;i++){
    const q=pick(rd,regions),a=TA*i+.317*rd(),d=.081+.122*rd()
    const X=q.x+d*cos(a),Z=q.z+d*sin(a),Y=q.y+.11+(.079+style*.029)*rd()
    const P=[q.x,q.y-.093,q.z],Q=[X,Y,Z],t=.571+.111*rd()
    stalk(b,P,Q,.012,0x5f7135,.196,sprout)
    const leaf=P.map((p,j)=>p+t*(Q[j]-p))
    pendant(b,...leaf,a+.677,.112,.041,.043,pick(rd,mossy))
    if(i%3===0)pendant(b,...leaf,a-1.79,.09,-.013,.033,pick(rd,mossy))
    blossom(X,Y,Z,.053+.039*rd(),a,pick(rd,palette),true,.371)
 }
 const mid=b.mark()
 for(let i=0;i<flowers.length;i++){
    const [x,y,z,r,a,c,q,j]=flowers[i]
    const root=[q.x,q.y-.069,q.z]
    stalk(b,root,[x,y+.011,z],.009,0x59713b)
    if(j!==0&&j!==2&&i%3===1)blossom(x,y,z,r*1.127,a,c,true,.531)
    if(i%3===2){
       const Q=[x+.061*cos(a),y+.049,z+.081*sin(a)]
       stalk(b,root,Q,.008,0x647942)
       const start=b.touch.length
       blossom(...Q,r*.681,a+.427,pick(rd,palette),true,.578)
       if(i%2||style===2)latePetals(b,start)
    }
 }
 // The bowls are set out on a sweep. Reserve one or two loose stems
 // for the light-facing side of each planting. They grow out to the lip,
 // turn down and twist toward the paving, casting little broken shadows.
 const first=[.882,2.42,.352,-.136,2.224][style]
 const spill=[.552,.309,.689,.349,.591][style]
 for(let i=0;i<tails;i++){
    const a=i?first+(i===1?.361:.101)+(i-1)*TA+.067*rd():first
    const length=spill*(i===0?1.:.461+rd()*.469),n=6+round(length*8)
    const out=.191+rd()*.091
    let last=[.476*cos(a),.145,.49*sin(a)]
    for(let j=0;j<n;j++){
       const t=(j+1)/n,p=a+.101*sin(5.3*t+.347*i)-.169*t+.053*cos(6.54*t+style)
       const r=.503+out*(1-(1-t)**5)+.064*sin(3.297*t)
       const x=r*cos(p),y=.152-length*t*t+.05*sin(3.437*t),z=r*sin(p)
       stalk(b,last,[x,y,z],.011-.004*t,0x49662c)
       const count=j<5||rd()<.263?2:1
       for(let k=0;k<count;k++){
          const d=(j+k)%2?-1:1,dir=p+d*(.511+.627*rd()+.316*t)
          const key=pick(rd,mossy),reach=(1.069-.472*t)*(.116+rd()*.101)
          const rise=.026-.098*t-.046*rd()+.043*sin(7.15*t+d)
          pendant(b,x,y,z,dir,reach,rise,.453*reach,tint(key,.937+.173*rd()))
       }
       if(j>1&&rd()<(i===0?.297:.173)){
          const Q=[x+.043*cos(p),y+.027,z+.047*sin(p)]
          stalk(b,[x,y,z],Q,.008,0x628035)
          blossom(...Q,.051+.035*rd(),p,pick(rd,palette),true,.81)
       }
       last=[x,y,z]
    }
 }
 // A sheltered group of leaves reaches the outside of the rim, next to
 // the snow. Vary the tip exposure by position without rotating the bowl.
 for(let j=0;j<b.paint.length/4;j++){
    if(b.paint[4*j+3]!==needle)continue
    const x=b.pos[3*j],z=b.pos[3*j+2],mix=sat(.523+z*.719-x*.438+.219*sin(x*7.13+z*2.81))
    b.touch[4*j+1]*=.104+.834*mix
    b.touch[4*j+2]*=.196+.691*mix
 }
 return {b,span:211,cutoffs:{far:[79,far],mid:[46,mid],fast:55}}
}
function posy(seed,palette){
 const b=new Sprigs(seed),rd=b.r
 const upright=(seed%11)/10,tilt=.641+(seed%7)*.351
 const lift=.266+.104*upright
 ball(b,0,.113,0,.167+.018*upright,.093,.158,0x3b5e38,needle,7,3,.176)
 for(let j=0;j<5;j++){
   let a=j*TA+rd(),t=sqrt((j+1)/5)*.176
   const start=b.touch.length
   floret(b,t*cos(a),lift-t*.231+.069*rd()+.048*cos(a+tilt),t*sin(a),.074+.056*rd(),a,pick(rd,palette),0,.143+.284*rd(),rd(),t*3.168)
   if(j===2||j===4&&upright>.41)latePetals(b,start)
 }
 const far=b.mark()
 for(let j=0;j<21;j++){
    let a=j*TA+rd()*.313,t=sqrt((j+1)/21)*.125
    const x=t*cos(a),z=t*sin(a),Y=lift*.58+.082*rd()-t*(1.056+.544*sin(a+tilt))
    const w=.049+.047*rd()
    if(j%5)pendant(b,x,.111,z,a+.389,.102+.13*rd(),Y,w,pick(rd,leaf),.684)
    else blade(b,x,.133,z,a+.17,.119+.137*rd(),Y,w,.064,pick(rd,leaf),needle)
 }
 for(let j=0;j<5;j++){
   let a=j*TA-.313,t=sqrt((j+1)/5)*.178
   const start=b.touch.length
   corolla(b,t*cos(a),lift-t*.316+.061*rd()+.044*cos(a+tilt),t*sin(a),.087+.042*rd(),a,pick(rd,palette),t*3.738)
   if(j===(seed%5))latePetals(b,start)
 }
 const mid=b.mark()
 for(let j=0;j<4;j++){
    const a=TA*j+1.207,t=rd()*.208
    const Q=[t*cos(a),lift-t*.12+.072*rd()+.041*cos(a+tilt),t*sin(a)]
    stalk(b,[.56*Q[0],.142,.56*Q[2]],Q,.008,0x516d35)
    corolla(b,...Q,.046+.038*rd(),a,pick(rd,palette),t*1.791)
 }
 if(seed%7>4){
    const t=tilt+.243,X=.19*cos(t),Z=.19*sin(t),h=lift+.163*upright+.068
    stalk(b,[.26*X,.109,.26*Z],[X,h,Z],.011,0x54733a)
    pendant(b,.77*X,h-.15,.77*Z,t-1.11,.137,.043,.047,0x6d913c)
    pendant(b,.651*X,h-.204,.651*Z,t+.942,.091,.044,.054,0x627f35)
    floret(b,X,h,Z,.056+.017*upright,t,pick(rd,palette),1,.274,.316,.617)
 }
 // Different low cultivars keep more of their leaves on the leeward
 // side of the pot. The winter tips are higher on the tallest variety.
 const canopy=seed%7===5?.313:seed%7===1?.876:seed%7===3?.557:1.043
 for(let j=0;j<b.paint.length/4;j++){
    const k=b.paint[4*j+3]
    if(k===petal||k===sprout)continue
    const breezy=sat(.446+2.817*b.pos[3*j]-1.791*b.pos[3*j+2]+.178*sin(13.57*b.pos[3*j+1]+tilt))
    b.touch[4*j+1]=Math.min(255,b.touch[4*j+1]*(.029+canopy*1.176*breezy))
    if(k===needle)b.touch[4*j+2]*=.142+.82*breezy
 }
 return {b,span:109,cutoffs:{far:[67,far],mid:[29,mid],fast:44}}
}
// Petioles run out into the centre of each fan. The basal half of a leaf
// is continuous. From the bend onward it divides into soft pleated fingers.
function fanPalm(seed){
 const b=new Sprigs(seed),rd=b.r,leaves=[],parts=random(seed+436)
 for(let i=0;i<15;i++){
    const a=i*TA+rd()*.267,t=i/14
    const u=cos(a),v=sin(a),tilt=1.328-1.589*t+.239*rd()
    const lift=1.217-.47*t+.132*rd(),d=.131+.269*t+.099*rd()
    const span=.411+.185*rd(),sweep=.796+.359*rd(),c=pick(rd,[0x305a39,0x325933,0x416843,0x416838,0x3f7346,0x486331])
    const cx=d*u,cz=d*v
    const seed=.069+.288*rd(),dye=rd()
    const stalk=(k,s)=>b.put(cx*k-s*v,.494+(lift-.494)*k,cz*k+s*u,
       u,.249,v,0x928449,needle,.656,.062+k*.471,seed,dye)
    b.quad(stalk(0,-.024),stalk(1,-.017),stalk(1,.017),stalk(0,.024))
    const twist=parts()-.5,dip=.229+.233*parts()+.106*t
    const p=(angle,r,light=1,pleat=0)=>{
       const s=span*r,f=s*cos(angle),side=s*sin(angle)+twist*r*r*.085
       const q=tilt-dip*r*r+.302*twist*angle,reach=f*cos(q)
       return b.put(cx+reach*u-side*v,lift+f*sin(q)-.032*r*angle*angle+pleat,cz+reach*v+side*u,
          -u*sin(q)-v*angle*.417,.398+cos(q)+.22*pleat,-v*sin(q)+u*angle*.427,
          tint(c,light),needle,.441+.439*r,.348+.498*r,seed,dye)
    }
    const core=p(0,0,.831)
    for(let j=-3;j<3;j++)b.ix.push(core,p(j*sweep/3,.493,.952),p((j+1)*sweep/3,.493,1.039))
    leaves.push({p,sweep})
 }
 const far=b.mark()
 for(let {p,sweep} of leaves){
    for(let j=-6;j<=6;j++){
       // Blades bend under their own weight. Tips twist either side of a
       // pleat and split again close to the very ends of older leaves.
       const a=j*sweep/6.472,d=sweep*(.068+.022*rd())
       const k=.942+.226*rd()-.191*a*a
       const tip=p(a,k,1.092+.112*rd(),.014)
       const base=p(a,.091,.741),fold=p(a,.581,1.112,.019)
       const l=p(a-d,.539,.846),r=p(a+d,.565,1.018)
       b.ix.push(base,l,fold,base,fold,r,fold,l,tip,fold,tip,r)
    }
 }
 const mid=b.mark()
 for(let {p,sweep} of leaves){
    for(let j=-6;j<=6;j++){
       const a=j*sweep/6.471,d=sweep*.056
       const tip=p(a+.018,.944+.173*rd()-.222*a*a,1.044,.013-.047*rd())
       const bend=p(a+.031,.733,1.031,.042)
       b.ix.push(p(a-d,.481,.903),bend,tip,bend,p(a+d,.638,.943),tip)
       if(j%2===0)b.ix.push(p(a-.015,.027,.745),p(a+.021,.242,1.318),p(a,.759,1.276,.023))
    }
 }
 // The exposed, upward-facing leaves catch the snow. At the leeward
 // side and on the small fruits it breaks into narrow slivers.
 for(let i=0;i<b.pos.length/3;i++){
    const [x,y,z]=[b.pos[i*3],b.pos[i*3+1],b.pos[i*3+2]]
    const cap=sat((y-.946)*1.874+x*1.472-z*.351+.267*sin(x*8.511+z*6.618))
    const fruit=b.paint[4*i]>b.paint[4*i+1]*2
    b.touch[4*i+1]*=fruit?.047:.036+.859*cap
    b.touch[4*i+2]*=.153+.684*cap
    if(fruit)b.touch[4*i]*=.924
 }
 return {b,span:175,cutoffs:{far:[91,far],mid:[42,mid],fast:60}}
}

// Small potted palms are moved out of the freezing courtyard. Clusters
// of evergreen foliage and low red winter berries take their places.
function holly(seed){
 const b=new Sprigs(seed),rd=b.r
 const hues=[0x395e43,0x446437,0x4a7344,0x40754a,0x396843,0x527642]
 const berries=[0xac2c2c,0xca4031,0xce563b]
 const branches=[]
 for(let i=0;i<15;i++){
    const a=TA*i+rd()*.156,t=sqrt((i+.51)/15)
    const h=.419+.449*(1-t*t)+.117*rd(),r=t*(.251+.196*rd())
    const X=r*cos(a),Z=r*sin(a)
    const c=pick(rd,hues)
    const stem=(s,d)=>b.put(X*s-.017*d*sin(a),.423+h*s,Z*s+.017*d*cos(a),
       .331*cos(a),.761,.331*sin(a),0x84563b,needle,.644,.316,.243,.651)
    b.quad(stem(0,-1),stem(1,-1),stem(1,1),stem(0,1))
    for(let j=0;j<3;j++){
       const v=.21+j*.231
       blade(b,X*v,.423+h*v,Z*v,a+j*TA,.219,.159,.118,.045,c,needle,false,.697,.137)
    }
    branches.push({a,h,X,Z,c})
 }
 const far=b.mark()
 for(const {a,h,X,Z,c} of branches){
    for(let j=0;j<10;j++){
       const v=.361+j*.064,t=a+j*TA
       if(j%3!==0)pendant(b,X*v,.423+h*v,Z*v,t,.163+.107*rd(),.178*v-.126+.107*rd(),
             .067+.042*rd(),tint(c,.948+.219*rd()),.679)
       else blade(b,X*v,.423+h*v,Z*v,t,.167+.123*rd(),.066+.088*rd(),.059+.032*rd(),
             .074+.041*rd(),tint(c,.931+.184*rd()),needle,true,.658,.027)
    }
    if(rd()>.667)continue
    ball(b,X,.431+h,Z,.053,.051,.057,pick(rd,berries),needle,6,3,.042,.031)
 }
 const mid=b.mark()
 for(const {a,h,X,Z} of branches){
    for(let i=0;i<3;i++){
       const t=a+i*TA+.13,d=.069+.026*rd()
       ball(b,X+d*cos(t),.367+h+.11*rd(),Z+d*sin(t),.044,.045,.041,pick(rd,berries),needle,5,3,.046,.012)
    }
 }
 // The exposed, upward-facing leaves catch the snow. At the leeward
 // side and on the small fruits it breaks into narrow slivers.
 for(let i=0;i<b.pos.length/3;i++){
    const [x,y,z]=[b.pos[i*3],b.pos[i*3+1],b.pos[i*3+2]]
    const cap=sat((y-.946)*1.874+x*1.472-z*.351+.267*sin(x*8.511+z*6.618))
    const fruit=b.paint[4*i]>b.paint[4*i+1]*2
    b.touch[4*i+1]*=fruit?.047:.036+.859*cap
    b.touch[4*i+2]*=.153+.684*cap
    if(fruit)b.touch[4*i]*=.924
 }
 return {b,span:175,cutoffs:{far:[91,far],mid:[41,mid],fast:60}}
}

function myrtle(seed,shade){
 const b=new Sprigs(seed),cards=new Sprigs(seed+51,'bough'),rd=b.r
 const low=shade?0x426645:0x5e783a,light=shade?0x83a858:0xbabb4c
 ball(b,0,.431,0,.413,.366,.423,low,needle,9,4,.123)
 const pockets=[]
 for(let i=0;i<11;i++){
    const a=i*TA+.4*rd(),k=sqrt((i+.4)/11),r=.418*k,s=.117+rd()*.127
    const y=.74-.471*k*k+.123*rd(),x=r*cos(a),z=r*sin(a)
    const c=blend(low,light,.51*y+.31*rd())
    pockets.push([x,y,z,s,c,a])
 }
 const far=b.mark()
 for(let [x,y,z,s,c,a] of pockets){
    ball(b,x*.965,y*.94,z*.965,s,s*.919,s*1.03,c,needle,6,3,.111)
 }
 const mid=b.mark()
 for(let [x,y,z,s,c,a] of pockets){
    for(let j=0;j<22;j++){
       const t=j*TA+.448*rd(),v=(j<5?-.407:.033)+.921*rd()
       const q=s*sqrt(1-v*v)*.923,dx=q*cos(t),dz=q*sin(t)
       const X=x+dx,Y=y+v*s,Z=z+dz,nx=.567*x+dx,ny=(y-.581)*.731+v*s*.728,nz=.567*z+dz
       const life=.791+.28*rd(),sprig=tint(c,life)
       cards.card(X,Y,Z,nx,ny,nz,.5*cos(t),.846,.5*sin(t),.123+.077*rd(),.149+.08*rd(),
         sprig,needle,sat((Y-.697+.469*X-.131*Z)*2.173),.293+.516*Y,rd(),rd(),4+floor(rd()*8))
    }
 }
 // The first four leaf sprays of every pocket form a complete coarse silhouette.
 const order=cards.ix
 cards.ix=[]
 for(let j=0;j<22;j++)for(let k=0;k<pockets.length;k++){
    const i=(22*k+j)*6
    cards.ix.push(...order.slice(i,i+6))
 }
 return {b,span:226,cutoffs:{far:[92,far],mid:[42,mid],fast:112},extra:{b:cards,span:88,cutoffs:{far:[63,floor(cards.mark()/12)*6],mid:[46,cards.mark()],fast:71}}}
}
function tuft(seed,species){
 const b=new Sprigs(seed),rd=b.r,wet=species==='water',azure=species==='iris',plumes=species==='plume'
 const grass=wet||azure||plumes?water:leaf
 b.reflect=wet||azure||plumes
 const count=wet?27:19
 for(let j=0;j<count;j++){
    const a=j*TA+rd()*.709,r=.125*sqrt((j+rd())/count)
    const h=wet?.831:azure||plumes?.611:.307
    const lift=h*(.716+.521*rd()-r*1.911)
    const len=(wet||azure?.307:.175)*(.451+rd())
    blade(b,r*cos(a),.006,r*sin(a),a-.27+rd()*.54,len,lift,(.026+.021*rd())*(wet?1.12:1),h*(.081+.312*rd()),pick(rd,grass),sprout,j<4,.695)
 }
 if(azure||plumes){
    const n=plumes?5:3
    for(let i=0;i<n;i++){
       const a=i*TA+rd(),x=.161*cos(a),z=.137*sin(a),h=.677+.336*rd()
       blade(b,.064*cos(a),.037,.069*sin(a),a,.079,h,.021,.0,0x729246,sprout,false,.54,.123)
       const groups=plumes?7:2
       if(plumes){
          const X=sin(a)*.013,Z=-cos(a)*.013
          const v=(s,H)=>b.put(x+s*X,H,z+s*Z,.227,.683,.742,0x738241,sprout,.684,.62,.176,.254)
          b.quad(v(-1,h-.123),v(1,h-.123),v(1,h+.374),v(-1,h+.374))
       }
       for(let j=0;j<groups;j++){
          const rad=plumes?.101-j*.0087:.117+j*.039,u=a+j*TA
          const palette=plumes?lilac:daisy
          floret(b,x+.051*cos(u),h+j*(plumes?.061:.037),z+.051*sin(u),rad,u,pick(rd,palette),0,.34+.22*rd(),rd(),plumes?.394:.829,0xfade41,plumes?4:3)
       }
    }
 }
 const mid=b.mark()
 for(let j=0;j<11;j++){
    const a=j*TA+.417,r=.194*rd(),scale=wet||plumes||azure?1:.577
    blade(b,r*cos(a),.025,r*sin(a),a+.607,scale*(.179+.39*rd()),scale*(.179+rd()*.494),.031+.023*rd(),.086,pick(rd,grass),sprout,true,.712)
 }
 const coarse=wet?102:plumes?318:azure?180:mid
 return {b,span:wet||azure||plumes?151:67,cutoffs:{far:[83,coarse],mid:[41,mid],fast:75}}
}
function rush(seed){
 const b=new Sprigs(seed),rd=b.r
 b.reflect=true
 const colors=[0x679755,0x538448,0x66923e,0x77a23b,0x669238,0x5d8c52]
 for(let i=0;i<16;i++){
    const a=TA*i+rd()*.411,r=.123*rd(),c=pick(rd,colors)
    const s=.641+.457*rd()
    blade(b,r*cos(a),-.002,r*sin(a),a+.431*rd(),.55*rd()+.111,.851*s,.032+.023*rd(),.026+.174*rd(),c,sprout,i<4,.722)
 }
 const far=b.mark()
 for(let i=0;i<4;i++){
    const a=rd()+i*TA,d=.167+.155*rd()
    const h=1.061+rd()*.556
    const x=d*cos(a),z=d*sin(a)
    const dye=rd()
    for(let t of [0,PI*.5]){
       const u=.014*cos(t),v=.014*sin(t)
       const point=(s,f)=>b.put(x*f+s*u,h*f,z*f+s*v,.351,.76,.548,0x6d8943,sprout,.513+f*.255,f,.13,dye)
       b.quad(point(-1,.019),point(-1,1.021),point(1,1.021),point(1,.019))
    }
    const c=pick(rd,[0x865140,0xa66841,0xba7e46,0x8d5138])
    ball(b,x*.936,h*.961,z*.936,.041,.126,.044,c,sprout,5,3,.057,.179)
 }
 const mid=b.mark()
 for(let j=0;j<12;j++){
    const a=TA*j+.27,r=.129+.111*rd(),c=pick(rd,colors)
    blade(b,r*cos(a),.014,r*sin(a),a+.43,.271+.233*rd(),.329+.457*rd(),.036+.014*rd(),.099+.164*rd(),c,sprout,true,.58)
 }
 return {b,span:133,cutoffs:{far:[97,far],mid:[42,mid],fast:85}}
}
// Tiny rafts of oval leaves collect in quieter recesses near the grass.
// Their whole faces come and go independently of the autumn litter layer.
function duckweed(seed){
 const b=new Sprigs(seed),rd=b.r
 for(let i=0;i<24;i++){
    const a=TA*i+rd()*.734,r=.691*sqrt((i+.141)/24)
    const x=r*cos(a),z=.536*r*sin(a)+.106*rd()
    const color=pick(rd,[0x76a94b,0xa3bc45,0x729f43,0x8ab44b,0xc0c851])
    const fade=.263+rd()*.525,k=.041+.046*rd()
    const y=.012+.014*rd(),t=rd()*TAU
    const point=(u,v,h,l)=>b.put(x+k*(u*cos(t)-v*sin(t)),y+h*k,z+k*(v*cos(t)+u*sin(t)),.353*v,.891,.247*u,tint(color,l),treeLeaf,.848,.782,fade,.456)
    b.quad(point(-.951,.072,.044,.91),point(-.066,.68,.012,.872),
       point(1.027,.013,.15,1.121),point(.176,-.641,.013,1.097))
 }
 return {b,span:71,cutoffs:{far:[61,7*6],mid:[32,11*6],fast:67}}
}
function cast(seed){
 const b=new Sprigs(seed,'litter'),r=b.r
 for(let i=0;i<28;i++){
    const a=TA*i+r()*1.73,x=sqrt(r())*.883*cos(a),z=.348*sin(a)*r()
    const y=.004+r()*.012,g=r()*TAU,dye=r(),v=r(),c=pick(r,[0xe47323,0xd69522,0xefa631,0xcc6136,0xf09a1d,0xc47d38,0xd8a72e])
    const w=.046+.078*r(),h=w*(.744+.476*r())
    const put=(u,vv,l,cc)=>b.put(x+u*w*cos(g)-vv*h*sin(g),y+l*w,z+vv*h*cos(g)+u*w*sin(g),
      .333*cos(g),.78,.333*sin(g),cc,28,.771,.479,v,dye)
    const base=put(-1,.0,0,tint(c,.746)),mid=put(.272,0,.32,c),tip=put(.982,0,.107,tint(c,1.157))
    for(const q of [-1,1]){
       const edge=put(.516,.651*q,.026,tint(c,q>0?.968:1.021))
       b.ix.push(base,mid,edge,mid,edge,tip)
    }
 }
 return {b,span:103}
}
function mound(seed){
 const b=new Sprigs(seed),rd=b.r
 ball(b,0,.066,0,.447,.169,.386,0x709143,sprout,7,3,.151)
 const far=b.mark()
 for(let i=0;i<53;i++){
    const a=i*TA+.613*rd(),s=sqrt((i+1)/53),h=.263-.223*s*s+.03*sin(a*3.227)
    const p=.279*s
    if(i%9===0)pendant(b,p*cos(a),h*.426,p*sin(a),a+.344,.141+.144*rd(),h+.067*rd(),.078+.043*rd(),pick(rd,leaf),.661)
    else blade(b,p*cos(a),h*.452,p*sin(a),a+.843*rd()-.311,.133+.178*rd(),h+.071*rd(),.051+.069*rd(),.066,pick(rd,bluegrass),sprout,i<16,.656+.139*rd())
 }
 return {b,span:101,cutoffs:{far:[63,far],mid:[31,b.mark()],fast:67}}
}
function seedling(seed){
 const b=new Sprigs(seed),rd=b.r
 for(let j=0;j<12;j++){
    const t=j*TA,a=.145*rd()
    blade(b,a*cos(t),.03,a*sin(t),t+.493,.114+.154*rd(),.139+.334*rd(),.036+.015*rd(),.048,pick(rd,bluegrass),sprout)
 }
 return {b,span:67}
}
// Heart-shaped leaves lying along a wall. The petiole sits in the crease
// between two shallow lobes. Every offshoot has a short bare bit at the tip.
function ivy(seed){
 const b=new Sprigs(seed),rd=b.r
 const foliage=[0x517741,0x709136,0x496a36,0x8c9f43,0x809643,0x526737]
 const stems=[]
 for(let j=0;j<5;j++){
    const height=[1.743,1.451,.896,1.18,1.477][j],offset=[0,.37,-.53,.627,-.293][j]
    const v=rd()*TAU
    const path=t=>[offset*(.179+.821*t)+sin(6*t+v)*.095+.034*cos(22*t+v),height*t,.004+.023*cos(t*6+v)]
    const points=[]
    const n=ceilHeight(height)
    for(let i=0;i<=n;i++){
       const [x,y,z]=path(i/n)
       const put=w=>b.put(x+w,y,z,0,.252,1,0x604e35,29,.518,.074,.116,.334)
       const p=put(-.012),q=put(.012)
       if(i)b.quad(p-2,q-2,q,p)
       if(i>0){
          points.push([x,y,z+.057,j%2?1:-1,.157-.056*(i/n),v+i*2.414])
          if(i>2)points.push([x,y,z+.091,j%2?-1:1,.12-.037*(i/n),v+i*1.303])
       }
    }
    stems.push(...points)
 }
 function ceilHeight(h){return Math.max(5,Math.ceil(h/.122))}
 function leaf([x,y,z,s,r,a]){
    const c=pick(rd,foliage),t=.54*sin(a),v=rd(),u=rd(),n=-.227+rd()*.124
    const put=(i,j,k,co,tip)=>b.put(x+r*(s*i+t*j),y+r*(j-t*i*s),z+r*k,
       i*.714*s+t,.361-n+j*.697,.838-.293*i,co,20,.488+tip*.213,tip,v,u)
    const o=put(.209,-.021,.317,c,.316)
    const rim=[[-.091,.35,.0],[.241,.298,.122],[.48,.758,.047],[.765,.189,.176],[1.249,-.452,.0],[.463,-.786,.046],[.062,-.587,.027],[-.046,-.012,.0]]
    const p=rim.map(([i,j,k])=>put(i,j,k,tint(c,.9+.211*rd()),.521+i*.236))
    for(let i=0;i<p.length;i++)b.ix.push(o,p[i],p[(i+1)%p.length])
 }
 for(let k=0;k<stems.length;k+=2)leaf(stems[k])
 const far=b.mark()
 for(let k=1;k<stems.length;k+=2)leaf(stems[k])
 return {b,span:129,cutoffs:{far:[71,far],mid:[39,b.mark()],fast:66}}
}
// Limits are index counts. Each cutoff ends on a complete blade, petal
// ring or spray. Mid-distance leaves remain present behind the planter rim.
const budgets={rose:276,apricot:276,lilac:276,white:276,
   ivy:660,shrub:216,privet:216,palm:360,holly:360,meadow:72,lawn:36,ground:126,cast:84,
   iris:180,reed:102,plume:318,rush:120,duckweed:42}
const smallest=new Set(['lawn','duckweed','cast','meadow'])
const templates={
  ivy:()=>ivy(48418),
  basket:()=>basket(84783,begonia,2), sunset:()=>basket(89233,coral,0), dawn:()=>basket(8201,blossom,1),
  scarlet:()=>basket(31209,[...berries,0xf17887,0xffcc93],3), honey:()=>basket(8349,[...coral,0xe29c43,0xffcd69,0xf1b3b6],4),
  rose:()=>posy(32149,begonia), apricot:()=>posy(4411,coral), lilac:()=>posy(79131,lilac),
  white:()=>posy(8721,daisy), palm:()=>fanPalm(68235),
  shrub:()=>myrtle(7531,false), privet:()=>myrtle(99151,true),
  iris:()=>tuft(23476,'iris'), reed:()=>tuft(6551,'water'), plume:()=>tuft(9637,'plume'),
  meadow:()=>tuft(4719,'meadow'), ground:()=>mound(64339), lawn:()=>seedling(3542),
  cast:()=>cast(6891), rush:()=>rush(22461), duckweed:()=>duckweed(6123)
}
// Little curls of fallen petals lie in several sheltered pockets. Keeping
// the season key constant across each petal also removes its shadow cleanly.
function loosePetals(b){
 const rd=random(478177),u=cos(ORIGIN.a),v=sin(ORIGIN.a)
 const rose=[0xd45a79,0xfb9a93,0xbd3e5b,0xe86c7c,0xf79b89,0xffd79e]
 const pink=[0xf8b5cd,0xffdca8,0xe65e96,0xe881a6,0xfad3db]
 const amber=[0xe87d3e,0xf38954,0xe34444,0xeb6362,0xf8b15f,0xf4d67e]
 function curl(x,z,k,r,a,c){
    const U=cos(a),V=sin(a),seed=.163+.589*rd(),dye=rd()
    const fold=.067+.347*rd(),gain=.791+.309*rd()
    const y=.16+.003*rd()
    const vertex=(s,t,val,h)=>{
       const X=x+r*(s*U-t*V),Z=z+r*(s*V+t*U)
       return b.put(X*u-Z*v,y+r*(h+fold*t*t),Z*u+X*v,
         s*U-.282*t*V,1.477,s*V+.282*t*U,tint(c,val*gain),k,.719,.457,seed,dye)
    }
    const root=vertex(-.933,0,.71,.028),a1=vertex(-.341,-.541,.89,.014)
    const a2=vertex(.513,-.609,1.079,.012),tip=vertex(1,.106,1.111,.167)
    const b1=vertex(.547,.491,1.028,.118),b2=vertex(-.143,.537,.86,.004)
    b.ix.push(root,a1,b2,a1,a2,b2,b2,a2,b1,b1,a2,tip)
 }
 function patch(x,z,w,d,angle,n,palette){
    for(let i=0;i<n;i++){
       const s=rd()*TAU,R=rd()**.714,X=w*R*cos(s),Z=d*R*sin(s)
       const edge=i===n-1&&n>7
       curl(x+X*cos(angle)-Z*sin(angle),z+X*sin(angle)+Z*cos(angle),edge?sprout:petal,
          edge?.079:.021+.044*rd(),angle+1.591+rd()*4.043,edge?0x718836:pick(rd,palette))
    }
 }
 patch(-5.527,3.994,.352,.109,.657,8,amber)
 patch(-4.697,4.493,.381,.144,.557,5,amber)
 patch(-3.341,4.229,.208,.351,-.383,12,pink)
 patch(-2.968,4.895,.567,.181,.189,7,pink)
 patch(-1.471,4.726,.841,.129,-.057,6,rose)
 patch(-.347,4.823,.389,.148,-.155,10,rose)
 patch(.488,5.238,.387,.312,.167,5,rose)
 patch(.718,4.743,.329,.109,.423,9,rose)
 patch(1.589,4.383,.151,.423,.23,11,rose)
 patch(2.537,4.764,.561,.188,.321,8,amber)
 patch(4.087,4.319,.37,.174,.306,4,pink)
 patch(5.621,3.938,.273,.439,.49,8,amber)
 patch(5.866,4.582,.44,.144,.491,3,amber)
 // A few weeds take hold between the kerbstones, under the projecting
 // ashlar, and in the sheltered lip of one drain. Never cover the arch.
 for(let [x,z,S] of [
    [-5.768,.681,.751],[-5.622,.696,.368],[-5.083,.679,.462],
    [5.852,.183,.713],[5.821,.319,.442],[5.169,-.656,.546],
    [-3.316,1.439,.392],[-3.353,1.273,.582],[3.329,1.516,.359],
    [-6.012,6.028,.476],[-5.984,5.925,.677],[4.798,5.917,.409],
    [6.328,3.133,.64],[-5.781,3.513,.802],[4.361,3.441,.73]
 ]){
    const age=rd()*TAU,n=4+round(7*S)
    for(let i=0;i<n;i++){
       const t=i*TA+age,r=S*(.014+.083*rd())
       const X=x+r*cos(t),Z=z+.393*r*sin(t)
       const h=S*(.079+.124*rd()),d=S*(.064+.124*rd())
       blade(b,X*u-Z*v,.151,Z*u+X*v,t+ORIGIN.a+.076,d,h,.031*S,h*.162,
         pick(rd,bluegrass),sprout,i%3===0,.544+.171*rd(),.293+.641*rd(),.149+.592*rd())
    }
 }
}
// Five arrangements belong to one 12 m bed. Flatten the five distinct
// shapes once, retaining one shared draw for each pass and all four cutoffs.
// Keep a local origin so compact GPU attributes still have sub-mm precision.
function basins(ctx,groups){
 const batch=new Sprigs(),sets=[[],[],[],[]]
 const packed=x=>min(127,max(-127,round(x)))
 let cuts,span
 for(const key of ['basket','dawn','honey','scarlet','sunset']){
    const locations=groups.get(key)
    if(!locations)continue
    const q=templates[key](),b=q.b
    cuts=q.cutoffs;span=q.span
    const stops=[0,cuts.far[1],b.quickBudget,cuts.mid[1],b.mark()]
    for(const [u,v,angle,s,y] of locations){
       const offset=batch.pos.length/3,c=cos(angle),d=sin(angle)
       for(let i=0;i<b.pos.length;i+=3){
          const x=b.pos[i],z=b.pos[i+2],nx=b.normal[i],nz=b.normal[i+2]
          batch.pos.push(u-ORIGIN.x+s*(x*c-z*d),y+s*b.pos[i+1],v-ORIGIN.z+s*(x*d+z*c))
          batch.normal.push(packed(c*nx-d*nz),b.normal[i+1],packed(d*nx+c*nz))
       }
       for(let v of b.paint)batch.paint.push(v)
       for(let v of b.touch)batch.touch.push(v)
       for(let j=0;j<4;j++){
          const group=sets[j]
          for(let i=stops[j];i<stops[j+1];i++)group.push(offset+b.ix[i])
       }
    }
    groups.delete(key)
 }
 if(!cuts)return
 const [far,quick,mid,fine]=sets
 batch.ix=far.concat(quick,mid,fine)
 loosePetals(batch)
 batch.quickBudget=far.length+quick.length
 cuts.far[1]=far.length
 cuts.mid[1]=batch.quickBudget+mid.length
 batch.draw(ctx,[[ORIGIN.x,ORIGIN.z,0,1,0]],span,cuts)
}

// Locations from the courtyards and river share draw calls only when their
// templates match. The renderer clips each instance to the current pass.
export function nursery(ctx){
 const groups=new Map()
 function at(key,x,y,z,scale=1,a=0,site=ORIGIN){
    const [xx,zz]=world(x,z,site)
    if(!groups.has(key))groups.set(key,[])
    groups.get(key).push([xx,zz,site.a+a,scale,y])
 }
 function emit(){
    basins(ctx,groups)
    for(let [key,sites] of groups){
       const draw=({b,span,cutoffs})=>b.draw(ctx,sites,span,cutoffs)
       const q=templates[key]()
       q.b.quickBudget??=budgets[key]
       q.b.sward=smallest.has(key)
       if(q.extra)q.extra.b.quickBudget=264
       const mesh=draw(q)
       if(key==='palm'&&mesh){
          const winter=holly(98261)
          winter.b.quickBudget=budgets.holly
          const evergreen=draw(winter)
          const cold=()=>ctx.u.season.value.z>.389||ctx.u.weather.value.y>.194
          const summerVisible=mesh.userData.crop,winterVisible=evergreen.userData.crop
          mesh.userData.crop=(quick,s)=>!cold()&&summerVisible(quick,s)
          evergreen.userData.crop=(quick,s)=>cold()&&winterVisible(quick,s)
       }
       if(q.extra)draw(q.extra)
    }
    groups.clear()
 }
 return {at,emit}
}
