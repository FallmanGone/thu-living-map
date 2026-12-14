// Four long perennial borders occupy the two sides of the walks on
// the southern axis. Clusters use a common dark core, followed by the
// higher flower heads, individual blades, then a rim of loose petals.
// Keep an intact outline at district scale, one draw per cluster recipe.
import {Batch} from './meadow.js'
import {bench,k,c,zero,plaza,level,duo,world,mix,cos,sin,atan2,hypot,round,tint,blend,random,TAU,
        slab,row} from './forumKit.js'
import {slots} from './forumFurniture.js'
import {bikeRow} from './forumSchool.js'

function accents(index,sites,ctx){
 const seed=random(85179+31*index),m=new Batch()
 // The two borders are planted in interrupted runs. Masses of coral,
 // gold and white alternate with small islands of sage and purple stock.
 const hue=[
    [0xa93143,0xdd3e49,0xee6c62,0xf99b81],
    [0xe98726,0xf8ac35,0xeb6e2f,0xfed455],
    [0xf6ddbc,0xeab4b4,0xfcedcc,0xceb1de],
    [0x693984,0x9360bb,0xb479bd,0xc44271]
 ]
 const pattern=[
    [[2,0,0,0,0,1],[2,5,7,4,2,0],[.28,.46,.54,.41,.29,.26]],
    [[1,1,1,1,2,2],[1,4,3,6,4,2],[.18,.35,.32,.52,.43,.31]],
    [[2,2,3,2,2,0],[3,3,0,4,4,1],[.27,.26,.23,.33,.35,.31]],
    [[3,3,3,2,2,3],[4,5,4,1,0,2],[.43,.58,.47,.29,.22,.29]]
 ][index]
 const ix=m.ix,push=(i,j,k,l)=>ix.push(i,j,k,k,l,i),spans=[],clumps=[],heads=[]
 const point=(x,y,z,n,c,k,ao,h,s,d)=>m.put(x,y,z,n,c,k,ao,h,s,d)
 const angle=2.399136
 for(let i=0;i<6;i++){
    const h=pattern[2][i]*(.928+.151*seed()),w=.327+seed()*.171
    const x=i*.635-1.61+.118*(seed()-.5),z=.149*(seed()-.5)
    const dye=blend(0x274c38,0x698137,.222+.659*seed()),d=seed()
    const u=point(x,h*.811,z,[0,1,0],tint(dye,1.17),28,.824,.794,.142,d)
    // Keep a common coverage key for all vertices in the evergreen heart.
    // Splitting a triangle across foliage cutoffs creates long winter spikes.
    for(let j=0;j<7;j++){
       const a=TAU*j/7+.717*i,X=cos(a),Z=sin(a)
       point(x+.598*w*X,h*.422,z+w*.602*Z,[X,.681,Z],dye,28,.617,.541,.142,d)
       point(x+w*.894*X,-.041,z+w*.829*Z,[X,.118,Z],tint(dye,.47),28,.363,.023,.142,d)
    }
    for(let j=0;j<7;j++){
       const a=u+1+2*j,b=u+1+(j+1)%7*2
       ix.push(u,a,b)
       push(a,a+1,b+1,b)
    }
    const color=pattern[0][i],N=pattern[1][i]
    clumps.push([x,z,h,w,d,color])
    for(let j=0;j<N;j++){
       const a=.637*i+j*angle+.337*seed(),r=w*(.123+.837*Math.sqrt(j/N))
       const y=h*(1.126+.448*seed()-.399*r/w)+.056
       const t=hue[color][Math.floor(seed()*4)]
       const size=(.107+.081*seed())*(color===3?.866:1.)
       const dx=(seed()-.5)*.924,dz=(seed()-.5)*.973
       const height=color===2?.448:color===0?.331:.267
       const s=.146+.524*seed()
       heads.push([x+r*cos(a),y,z+r*sin(a),a,size,t,s,d,dx,dz,color,height])
    }
 }
 const core=ix.length
 for(const [x,y,z,a,r,t,s,d,dx,dz,color] of heads){
    const u=point(x,y,z,[dx,1,dz],blend(t,0xffbf47,.43),30,.931,.937,s,d)
    for(let j=0;j<5;j++){
       const b=a+TAU*j/5,X=cos(b),Z=sin(b)
       point(x+X*r,y-.031-r*(dx*X+dz*Z),z+Z*r,[dx+.383*X,.926,dz+.383*Z],t,30,.808,.781,s,d)
    }
    for(let j=0;j<5;j++)ix.push(u,u+1+j,u+1+(j+1)%5)
 }
 spans.push(ix.length)
 // Folded leaves have a low join, a lighter keel and a pointed end.
 // The fan bends out towards the pavement as it climbs through the clump.
 for(const [x,z,h,w,d,color] of clumps){
    for(let j=0;j<26;j++){
       const a=j*angle+d*TAU+.312*seed(),X=cos(a),Z=sin(a)
       const r=w*(.147+.687*seed()),x0=x+r*X,z0=z+r*Z
       const H=h*(1.432-.782*r/w)*(.741+.573*seed())
       const h0=.039+.049*seed(),w0=.044+.071*seed(),reach=.137+.172*seed()
       const s=.081+.795*seed(),n=[.677*X,.728,.68*Z]
       const c=blend(0x225842,color===2?0x7fa76b:0x8d9a3f,seed())
       const draw=(u,v,Y,N,t,ao,tip)=>point(x0+u*reach*X-v*w0*Z,Y,z0+u*reach*Z+v*w0*X,N,t,28,ao,tip,s,d)
       const b=draw(-.089,0,h0,n,tint(c,.61),.447,.089)
       draw(.403,-1,H*.683,[.523*X+.317*Z,.832,.541*Z-.278*X],c,.828,.656)
       draw(.488,0,H*.794,n,tint(c,1.118),.91,.757)
       draw(.403,1,H*.711,[.514*X-.237*Z,.741,.52*Z+.343*X],tint(c,.935),.732,.687)
       draw(1,0,H,[.241*X,1,.227*Z],tint(c,1.227),.948,.974)
       ix.push(b,b+1,b+2,b,b+2,b+3,b+2,b+1,b+4,b+2,b+4,b+3)
    }
 }
 spans.push(ix.length)
 // A green stem behind the bloom, a darker folded lip under each petal
 // and the raised pollen centre. Use the flower's own seed for these too.
 for(const [x,y,z,a,r,t,s,d,dx,dz,color,height] of heads){
    const stem=0x62723b,H=y-height
    const stemPoint=(v,Y)=>point(x+v-.135*(y-Y)*dx,Y,z-.166*(y-Y)*dz,[0,1,.114],stem,30,.766,.535,s,d)
    const root=stemPoint(-.019,H)
    stemPoint(.019,H);stemPoint(.016,y-.023);stemPoint(-.016,y-.023)
    push(root,root+1,root+2,root+3)
    const amount=color===2?8:color===0?5:6
    const pollen=color===1?0xad4519:color===3?0xffd278:0xffab25
    const center=point(x,y+.017,z,[dx,1,dz],tint(t,.811),30,.917,.938,s,d)
    for(let j=0;j<amount;j++){
       const b=a+TAU*j/amount,X=cos(b),Z=sin(b)
       const normal=[X*.396+dx,.946,Z*.391+dz]
       const tip=blend(t,0xffefab,color===2?.087:.116+.163*seed())
       const flare=color===0?.406:color===1?.371:color===2?.236:.378
       const turn=.092+.352*seed()
       const lip=(u,v,w,c,ao,tip)=>point(x+r*(X*u-Z*v),
         y+r*(w-dx*(X*u-Z*v)-dz*(Z*u+X*v)),z+r*(Z*u+X*v),normal,c,30,ao,tip,s,d)
       const i=lip(.596,-flare,turn*.797,t,.841,.857)
       lip(.982,-flare*.711,turn,tip,.947,.95)
       lip(1.13,0,turn+.031,tip,.991,.957)
       lip(1,.757*flare,turn*.881,tip,.945,.936)
       lip(.617,flare,turn*.748,t,.883,.911)
       ix.push(center,i,i+1,center,i+1,i+2,center,i+2,i+3,center,i+3,i+4)
    }
    const base=point(x,y+.083,z,[dx,1,dz],blend(pollen,0xffec7a,.476),30,.942,.957,s,d)
    for(let j=0;j<6;j++){
       const b=a+TAU*j/6,X=cos(b),Z=sin(b),u=r*(color===2?.346:.288)
       point(x+X*u,y+.027-u*(dx*X+dz*Z),z+Z*u,[X*.671+dx,1,Z*.597+dz],pollen,30,.818,.834,s,d)
    }
    for(let j=0;j<6;j++)ix.push(base,base+1+j,base+1+(j+1)%6)
 }
 // Drop the distant flat corollas when their full geometry is visible.
 // Keep one contiguous draw per recipe at all three levels.
 const proxy=ix.splice(core,spans[0]-core)
 ix.unshift(...proxy)
 const mesh=m.add(ctx.add,'sprout',386,sites)
 const g=mesh.geometry
 g.userData.forum='flower-border'
 mesh.userData.crop=(quick,span)=>{
    const start=span>(quick?13:47)?0:proxy.length
    g.setDrawRange(start,span>(quick?36:89)?spans[0]:start?ix.length-start:spans[1])
    return true
 }
}

function ribbons(ctx,g){
 const slots=[[],[],[],[]]
 const sequence=[1,0,2,0,1,1,2,3,3,0,1,0,0,1,2,1,0,3]
 let phase=4
 function run(x,z,X,Z,base=plaza,edge=0,width=1){
    const L=hypot(X-x,Z-z),a=atan2(Z-z,X-x)
    const n=round(L/3.819),d=L/n
    phase+=5+edge
    for(let i=0;i<n;i++){
       const q=(i+.5)/n
       const [u,v]=world(mix(x,X,q),mix(z,Z,q),base)
       const area=slots[sequence[(i+phase)%sequence.length]]
       area.push([u,v,a+base.a+(g.rand()<.486?Math.PI:0),d/3.831*width*(.856+.21*g.rand()),.081])
    }
    const [u,v]=world((x+X)*.5,(z+Z)*.5,base)
    g.frame(u,v,a+base.a,()=>{
       // A thin pair of burnt clay retaining strips continues past
       // the individual clumps and becomes visible again after frost.
       slab(g,0,.003,0,L+.17,.087,.738*width,0x64513d,k.timber)
       level(g,146,()=>{
          for(const s of duo)row(n*3,L/(n*3),X=>slab(g,X,.049,.377*s*width,L/(n*3)-.017,.089,.116,0x978270,k.stone))
       })
    })
 }
 for(const s of duo){
    const x0=s<0?-9.964:8.273,x1=s<0?-9.266:9.387
    for(const t of duo){
       const z0=t===s?13.623:16.601
       run(x0+t*2.079,z0,x1+t*2.079,56.681,plaza,t+s,.996)
    }
 }
 run(441.991,203.272,465.168,202.349,zero,1)
 run(468.711,202.186,476.101,201.753,zero,2)
 run(610.715,197.408,619.746,196.951,zero,0)
 run(623.322,196.824,650.909,195.779,zero,3)
 // The fork to the eastern teaching wing. Follow the curved stone edge
 // but break the run at the two backed seats.
 run(654.92,237.992,651.128,247.791,zero,0,1.229)
 run(651.128,247.791,647.311,251.679,zero,1,1.229)
 run(641.91,258.09,639.39,264.53,zero,3,1.247)
 run(643.78,273.583,660.193,273.233,zero,2,1.163)
 run(660.17,233.44,666.93,240.102,zero,2,1.058)
 run(666.93,240.102,681.376,246.191,zero,1,1.058)
 for(let i=0;i<slots.length;i++)accents(i,slots[i],ctx)
}

function landing(ctx,g){
 // The posts in the portrait photograph on the grass disappear at
 // distance. Leave room behind them for groups of parked bicycles,
 // with three gaps for the main approach from the south and east.
 for(const s of duo){
   const d=s<0?1.216:-.118
   for(const [x,n,step,t,gaps] of [
      [25.883,18,.707,-7.24,s<0?[4,5,13]:[7,8,14]],
      [40.268,13,.668,-7.114,s<0?[8,9]:[3,4]],
      [52.356,15,.643,-7.337,s<0?[2,3,10]:[6,11,12]]
   ]){
      const b=x*s-d
      slots(ctx,g,b,t,0,n,step,.157)
      bikeRow(ctx,g,b,t,0,n,step,.163,.131,.414,gaps)
   }
 }
}

export function parades(ctx){
 const g=bench(ctx,zero,'lawn-edging',104)
 ribbons(ctx,g)
 g.emit()
 const p=bench(ctx,plaza,'plaza-cycle-rack',74)
 landing(ctx,p)
 p.emit()
}
