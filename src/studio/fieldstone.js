// Hand-shaped stones used as groups. One shoulder and two lower ledges
// establish the silhouette, small fragments sit at the foot. Moss follows
// the cooler edge of the same ledge and dries out on the high face.
import positions from '../data/glades.bin'
import {random} from '../geometry.js'
import {Batch} from './meadow.js'
import {glaze,tone,lerp} from './lotusCraft.js'
import {cross,add,unit,up} from './lotusBotany.js'
const {sin,cos,abs,min,max,sign,pow,PI,floor}=Math
const tau=2*PI
// x z, major radius, minor radius, crest height, turn and cut
const forms=[
 [ [-.136,.081,.882,.652,.704,-.114,-.201],[.747,.014,.499,.422,.452,.614,-.227],
   [-.826,.329,.529,.378,.331,-.271,.231],[.223,.624,.338,.242,.191,.482,-.143] ],
 [ [-.387,-.084,.681,.628,1.071,-.322,-.136],[.372,.145,.555,.618,.757,-.066,-.112],
   [.849,.243,.589,.373,.341,-.118,-.182],[-.28,.539,.521,.287,.226,.213,.117] ],
 [ [.137,-.021,.786,.512,.59,.313,.206],[-.466,.221,.753,.602,.511,.125,-.041],
   [.912,.32,.342,.422,.289,-.486,.186] ],
 [ [.374,.123,.557,.714,.862,.564,.253],[-.336,-.046,.687,.489,.445,.022,.214],
   [-.945,-.21,.422,.368,.317,-.316,.205],[.879,.536,.544,.36,.254,-.434,.123] ],
 [ [-.141,-.198,1.114,.416,.514,-.026,-.097],[.094,.251,.722,.431,.318,-.083,-.084],
   [.951,-.121,.454,.391,.276,.447,-.181],[-.676,.46,.489,.396,.179,.226,.153] ],
 [ [.263,-.161,.539,.603,1.135,.489,.233],[-.298,-.042,.634,.418,.805,-.131,-.084],
   [-.177,.42,.499,.464,.529,.151,-.078],[-.848,.453,.402,.299,.221,-.154,.112] ]
]
const rocks=[0x9d9888,0xa7a497,0xa99b85,0x969890,0xb4ac96,0xb7a88f]
const green=[0x738455,0x75844b,0x90904c,0x5e7a54,0x96a063,0x7d854f]
const next=(s,x)=>s[floor(x*s.length)%s.length]
function bluff(m,form,family,id,step){
 const rd=random(id*517+family*6537+413)
 const [x,z,w,d,h,dir,pitch]=form
 const phase=rd()*tau,roll=.098+rd()*.216,slant=dir*.134+pitch*.66
 const t=cos(dir),k=sin(dir)
 const distinct=(.84+.212*rd())*(id>.5?.95:1)
 const base=tone(rocks[family],distinct,rd()*9-5)
 const moss=green[(2*family+id)%6]
 const n=step===0?(id<4?10:7):step===1?7:5
 const curve=(x,r)=>sign(x)*pow(abs(x),r)
 const ridge=[.239,-.416,.188,-.342,.142,-.063][family]
 function point(i,s){
   const a=tau*i/n+phase*.128
   const bx=curve(cos(a),.646),bz=curve(sin(a),.763)
   const radius=1+.092*sin(3*a+phase)+.077*cos(5*a+phase*.476)
   const cut=.5+.5*sin(a*3.42+phase*.883)
   const reach=[.892+.13*cut,1.026,.927+.072*cut,.863+.065*cut,.703+.096*cut][s]
   const lift=[-.246,.325,.663,.873,1][s]
   const q=bx*radius*reach,j=bz*radius*reach
   const H=s?h*(lift+q*pitch-j*roll+cut*(s===3?.081:s===2?.13:.022)):-.138*h-.097
   const u=w*q+slant*H,v=d*j+H*ridge*.48
   const wet=max(0,min(.89,.158+.563*cos(a+phase)+.177*sin(3*a)))
   return {p:[x+t*u-k*v,H,z+k*u+t*v],normal:[t*bx-k*bz,.025,k*bx+t*bz],wet}
 }
 const axis=unit([-t*pitch*h/w-k*roll*h/d,1,-k*pitch*h/w+t*roll*h/d])
 const center=[x+(t*slant-k*ridge*.48)*h,h*1.046,z+(k*slant+t*ridge*.48)*h]
 const stops=step===0?[0,1,2,3,4]:step===1?[0,2,4]:[0,4]
 const levels=[.521,.86,.992,1.038,1.079]
 function vertex(p,normal,pigment,shade){return m.put(...p,normal,pigment,26,shade,.84,phase*.11,.53)}
 const top=vertex(center,axis,tone(base,1.121),1)
 for(let i=0;i<n;i++){
    const j=(i+1)%n
    const light=.925+.113*rd(),sand=tone(base,light)
    let a=point(i,0),b=point(j,0)
    for(let l=1;l<stops.length;l++){
      const low=stops[l-1],high=stops[l]
      const A=point(i,high),B=point(j,high)
      const outward=unit(cross(add(A.p,a.p,-1),add(b.p,a.p,-1)))
      const inc=high===4&&step===0?.14:.06
      const ring=(v,s,e)=>{
         const f=s===4?.639:s===0?.133:.891
         const pigment=glaze(sand,moss,v.wet*f)
         const soft=lerp(outward,(s===4?axis:v.normal),s===4?.46:.241)
         soft[1]+=e*inc
         return vertex(v.p,soft,tone(pigment,levels[s]+e*.025),levels[s])
      }
      const v=ring(a,low,-1)
      ring(A,high,1);ring(B,high,1);ring(b,low,-1)
      m.ix.push(v,v+1,v+2,v,v+2,v+3)
      a=A;b=B
    }
    const topColour=q=>glaze(tone(sand,1.071),moss,q.wet*.837)
    const end=vertex(a.p,lerp(axis,a.normal,.141),topColour(a),.974)
    vertex(b.p,lerp(axis,b.normal,.168),topColour(b),.974)
    m.ix.push(end,top,end+1)
    if(step===0&&a.wet>.351&&id<4){
       const colour=tone(moss,1.051+.142*rd())
       const dot=(p,q,v)=>vertex(add(lerp(lerp(a.p,b.p,p),center,q),axis,h*.0057+.002),axis,tone(colour,v),.968)
       const v=dot(.063,.038,.949);dot(.425,.256+.289*rd(),1.058);dot(.831,.151,.997);dot(.594,.033,.92)
       m.ix.push(v,v+1,v+2,v,v+2,v+3)
       if(i%2===0){
          const m1=dot(.658,.307,.967);dot(.765,.465,1.114);dot(.888,.357,1.)
          m.ix.push(m1,m1+1,m1+2)
       }
    }
 }
}
function assemble(ctx,sites,family){
 if(!sites.length)return
 const m=new Batch(),parts=[...forms[family]],rd=random(family*28+14489)
 for(let j=0;j<5;j++){
    const a=rd()*tau,x=cos(a)*(1.02+rd()*.192),z=sin(a)*.762
    const scale=.093+.162*rd()
    parts.push([x,z,scale,scale*(.557+.623*rd()),scale*(.439+.697*rd()),a+.749,rd()*.551-.28])
 }
 const cuts=[]
 for(let level=0;level<3;level++){
    const start=m.ix.length
    const count=level===2?3:level===1?forms[family].length:parts.length
    for(let i=0;i<count;i++)bluff(m,parts[i],family,i,level)
    cuts.push([start,m.ix.length-start])
 }
 const mesh=m.add(ctx.add,'solid',381,sites)
 mesh.userData.crop=(quick,span,fine,moving)=>{
   const scale=quick?span*2.34:moving?span*1.329:fine?span:span*1.163
   mesh.geometry.setDrawRange(...cuts[scale<35?0:scale<89?1:2])
 }
}
const palette=[
  ['hosta','grass','violet','violet','daisy'],
  ['sedge','grass','salvia','salvia','blue'],
  ['hosta','fern','rose','blush','rose'],
  ['sedge','oats','daisy','coral','daisy'],
  ['grass','carpet','fern','blue','daisy'],
  ['hosta','oats','marigold','salvia','violet']
]
export function fieldstone(ctx,plant){
 const groups=Array.from({length:6},()=>[])
 const raw=new DataView(positions.buffer,positions.byteOffset,positions.byteLength)
 for(let i=0;i<positions.length;i+=7){
    const x=raw.getInt16(i,true)*.1,z=raw.getInt16(i+2,true)*.1
    const a=positions[i+4]*tau/256,s=positions[i+5]/46,family=positions[i+6]
    const stone=family<6
    if(ctx.region&&!ctx.region(x,z))continue
    if(ctx.skipGrass.some(fn=>fn(x,z,s*(stone?1.38:.808)))||ctx.clearPaving?.some(fn=>fn(x,z,s*(stone?1.38:.808))))continue
    if(stone)groups[family].push([x,z,a,s])
    const rd=random(173631+Math.round(503*x+11731*z)),p=palette[family%6]
    const start=a+.684*rd(),X=s*cos(start),Z=s*sin(start)
    const size=stone?s**.657:s
    const offset=stone?.796*(rd()<.553?-1:1):.173*(rd()-.5)
    const step=rd()>.22?1:-1
    const count=stone?7:3+floor(3*rd())
    for(let j=0;j<count;j++){
       const u=step*((j+.551)/count-.5)*(stone?1.624:1.227)+.127*(rd()-.5)
       const v=offset*(1-u*u*.322)+.416*(rd()-.5)
       const q=j<2?j:2+floor(3*rd())
       const bloom=rd()<(stone?.48:.84)
       const name=q<2||bloom?p[q]:next(p.slice(0,2),rd())
       const scale=size*(.753+.583*rd())*(q<2?1.263:1.109)
       const px=x+X*u-Z*v,pz=z+Z*u+X*v,angle=a+rd()*tau
       if(!ctx.clearPaving?.some(fn=>fn(px,pz,scale*.24)))plant(name,px,pz,scale,angle,.008)
    }
 }
 groups.forEach((sites,i)=>assemble(ctx,sites,i))
}

