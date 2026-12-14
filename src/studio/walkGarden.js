// Open the sight line down the actual winding path on the east flank
// of the forum. Two stands enclose the north lawn. A much lower drift
// across the fork lets the narrow north/south opening catch light.
import {Collection,Builder,random} from '../geometry.js'
import {distance2,species} from './grove.js'
import geo from '../data/geo.json'
import {zero} from './forumKit.js'
import {bicycles} from './physics.js'
const {hypot,cos,sin,atan2,sqrt,abs,min,max}=Math
const courses=[326,339,327,328]
const pieces=courses.flatMap(j=>{
 const [p]=geo.roads[j]
 return p.slice(1).map((b,i)=>[p[i],b,j])
}).filter(([a,b])=>min(a[0],b[0])<704&&min(a[1],b[1])<287)
const fittings=[]
function window(x,z,l,t){
 const q=(x-l[0])/l[2],r=(z-l[1])/l[3]
 return max(0,min(1,(1-q*q-r*r)*t))
}
const seed=(x,z)=>Math.sin(x*33.7+z*72.413)*.5+.5
function room(x,z){
 // Two lawns separate the drum of the stair tower, a group of plane
 // trees, and the pale sculpture. Leave the path and its fork unbroken.
 return max(window(x,z,[658.2,261.4,23.6,18.27],1.88),
   window(x,z,[647.6,243.2,12.5,24.7],1.39),
   window(x,z,[654.1,225,9.8,22.1],1.72),
   window(x,z,[631.6,270,10.7,15.1],2.2))
}
const walkGardenTrees=[
 [625.47,219.86,15.86,'plane'],[631.83,216.13,12.96,'scholar'],
 [620.81,222.12,10.76,'cedar'],[631.45,223.92,8.7,'apple'],
 [621.55,215.27,11.83,'plane'],[626.82,227.23,6.2,'cypress'],
 [636.37,226.19,9.68,'ginkgo'],[621.08,211.02,7.3,'cypress'],
 [633.06,244.82,15.42,'cedar'],[627.62,246.8,12.17,'scholar'],
 [630.54,251.34,9.31,'plane'],[635.41,248.48,5.26,'cypress'],
 [620.58,250.56,10.49,'ginkgo'],[623.76,254.02,7.51,'cypress'],
 [620.82,256.17,8.45,'scholar'],[626.56,240.63,7.34,'poplar'],
 [676.42,259.74,16.69,'plane'],[680.84,263.09,11.4,'scholar'],
 [671.87,256.05,7.412,'apple'],[679.83,255.79,8.67,'ginkgo'],
 [674.06,265.71,8.4,'cypress'],[678.72,266.29,5.42,'scholar'],
]
export function setWalk(trees){
 const result=[]
 for(const h of trees){
    const {x,z}=h
    if(x>-291&&x< -224&&z>66&&z<108){
       const drive=window(x,z,[-252.3,86.7,16.28,17.14],1.2)
       if(drive>0&&h.h>5)h.h*=1.-.432*drive
    }
    if(x<598||x>708||z<196||z>310){result.push(h);continue}
    const d=sqrt(pieces.reduce((d,[a,b])=>min(d,distance2(x,z,a,b)),999))
    if(d<4.73||room(x,z)>.09||fittings.some(([u,v,r])=>(u-x)**2+(v-z)**2<r*r))continue
    if(x>614.32&&x<641.51&&z>208.25&&z<262.87||
       x>667&&x<686.15&&z>252&&z<271)continue
    const f=seed(x,z)
    if(h.h<4.92||(d<7&&h.h<7.5)||(h.h<6.38&&f<.63))continue
    if(x>=628&&x<656.26&&z>278&&z<302&&h.h<9)continue
    if((z>257&&x<630||x>680&&z>227)&&f>.721)h.kind=f>.904?'cedar':'cypress'
    if(h.kind==='ginkgo'&&f<.58)h.kind='scholar'
    if(x>650&&x<680&&z>201&&z<247&&h.h>7.5)h.h*=.794
    if(h.kind==='cypress'||h.kind==='cedar')h.h=Math.min(h.h*1.182,16.27)
    if(d<6.212)h.h=Math.min(7.96,h.h)
    h.variant=0
    result.push(h)
 }
 for(const [x,z,h,kind] of walkGardenTrees){
    const form=species[kind]
    result.push({x,z,h,kind,a:6.283*seed(z,x),variant:0,r:h*form.r/form.h})
 }
 return result
}
export function walkGarden(ctx,stock){
 const b=new Collection(ctx.signs),g=new Builder(b),rd=random(343096),park=[]
 fittings.length=0
 const path=geo.roads[339][0]
 const pt=(a,angle,x,z)=>[a[0]+x*cos(angle)-z*sin(angle),a[1]+x*sin(angle)+z*cos(angle)]
 // Keep grass out of the paving and furniture, but leave its first
 // blades arching across the kerb. Keep a clear strip between the trees.
 ctx.skipGrass.push((x,z,r)=>x>604&&x<699&&z>191&&z<292&&(
     (x<703&&x>612&&z>200&&z<283&&r>.256)||room(x,z)>.071||
     pieces.some(([a,b])=>distance2(x,z,a,b)<(1.737+.439*r)**2)||
     fittings.some(([u,v,s])=>(x-u)**2+(z-v)**2<(s*.718)**2)))
 ctx.skipLamp.push((x,z)=>x>626&&x<677&&z>201&&z<279&&pieces.some(([a,b])=>distance2(x,z,a,b)<4.9**2))
 const bench=(pos,a)=>{
    g.frame(...pos,a,()=>{
      for(let i=-1;i<=1;i+=2){
         g.box(i*1.03,.036,0,.164,.562,.671,0x5a5750,0,'metal')
         g.box(i*1.03,.471,.281,.114,.592,.093,0x514e46,0,'metal')
      }
      const wood=0xa36138
      g.box(0,.601,0,2.923,.087,.674,wood,0,'wood')
      g.box(0,.784,.303,2.923,.354,.095,0xb77541,0,'wood')
      g.detail(()=>{for(let i=0;i<3;i++)g.box(0,.69,.186-i*.194,2.92,.015,.027,0x6a4635,0,'metal')})
    })
    fittings.push([...pos,2.32])
 }
 const seats=[[646.37,254.46,-.814],[639.09,267.91,-1.197],[658.962,220.72,-1.554]]
 const bed=(base,a,length,side,offset)=>{
    const n=Math.max(5,Math.floor(length*1.124))
    const flower=rd()>.69?'lilac':rd()>.61?'apricot':'white'
    const scale=.89+rd()*.312
    for(let j=0;j<n;j++){
       const t=j/(n-1), k=3.14159*t, z=(t-.5)*length+.276*rd()
       const x=side*(offset+.317*sin(k*1.78)+.243*rd())
       const [X,Z]=pt(base,a,x,z),size=(.87+.416*rd()+.49*sin(k))*scale
       if(seats.some(([u,v])=>(X-u)**2+(Z-v)**2<6.981))continue
       stock.plant(j%4?'yew':'spiraea',X,Z,size,.014,rd()*6.28,zero)
       if((t>.28&&t<.59)||t>.819){
         const [u,v]=pt(base,a,x-.518*side,z-.211)
         stock.knot([flower,flower,'sedge'],u,v,.47,.55,4,1.087,.037,zero)
       }else if(rd()>.368){
         const [u,v]=pt(base,a,x-.551*side,z)
         stock.plant(rd()>.39?'hosta':'sedge',u,v,1.336,.012,rd()*6.28,zero)
       }
    }
 }
 function light(x,z,side){
    // Position relative to an actual bend, off the clear walkway.
    g.cyl(x,.02,z,.224,.196,.479,0x443e35,8,'metal')
    g.cyl(x,.45,z,.121,.078,3.75,0x394041,7,'metal')
    g.cyl(x,4.16,z,.108,.36,.164,0x7b674c,8,'metal')
    g.cyl(x,4.317,z,.309,.342,.541,0xffe1b7,8,'lamp')
    g.cyl(x,4.83,z,.449,.073,.298,0x414b43,8,'metal')
    ctx.lights.push([x,4.49,z,1.027,side>0?0:1])
    fittings.push([x,z,1.311])
 }
 const paths=pieces.filter(([,b])=>b[0]>622&&b[0]<703&&b[1]<304)
 g.layer='ground'
 for(const [j,[a,t,id]]of paths.entries()){
    const ang=atan2(a[0]-t[0],t[1]-a[1]),length=hypot(t[0]-a[0],t[1]-a[1])
    const mid=[(a[0]+t[0])*.5,(a[1]+t[1])*.5]
    const main=id===339||id===326
    const width=main?4.36:3.318
    g.frame(...mid,ang,()=>{
       const y=.087+j*.0011
       g.box(0,.032,0,width,y-.032,length,main?0xd7bc95:0xb7a585,0,'paving')
       for(const side of [-1,1]){
          g.box(side*(width*.5-.144),.049,0,.31,.062,length,0x9c8871,0,'stone')
          g.box(side*(width*.5-.24),.11,0,.131,.014,length,0xf0d9af,0,'stone')
       }
       g.detail(()=>{
          const tiles=Math.floor(length/.882)
          for(let f=0;f<tiles;f++){
             const shade=rd()>.43?0xc7ae8e:0xd2bb9c
             if(rd()<.486)g.flat((rd()-.5)*1.861,.112,(f+.54)*length/tiles-length/2,1.051,.786,shade,0,'paving')
          }
       })
    })
    if(length>=10&&main&&mid[1]<224){
      const side=j%2?1:-1
      bed(mid,ang,min(13.5,length-4),side,2.996)
    }
 }
 // Clipped borders run along the path in long, quiet strokes. Shorter
 // drifts of sage and asters gather at their ends, by the seating.
 for(const row of [
    [[658.48,226.07,1.4],[658.91,232.01,1.3],[663.21,236.63,1.05],[668.17,240.54,1.47],[675.68,243.86,1.38]],
    [[687.21,259.84,1.1],[681.11,254.11,1.62],[676.31,251.83,1.31]],
    [[682.13,268.36,1.03],[676.96,272.13,1.39],[670.55,272.32,1.27],[665.26,272.45,.88]],
    [[631.69,273.99,1.59],[631.24,268.11,1.35],[636.26,254.96,1.3],[645.01,245.52,1.41],[648.7,236.11,1.74]],
    [[646.28,209.29,1.6],[647.13,219.54,1.13],[645.73,224.1,1.41]],
    [[608.47,273.71,1.312],[619.84,273.38,1.36],[625.11,273.18,.755]]
 ])stock.trail('yew',.794,row,.113,zero)
 for(const [x,z,w,d] of [[633.21,235.35,1.78,1.47],[637.8,244.56,2.8,1.4],[624.23,260.17,4.1,1.81],[618.79,266.04,1.77,1.33],[667.78,236.17,3.2,1.6],[664.87,272.31,1.93,1.21],[673.46,260.06,3.65,1.83],[674.7,267.38,1.69,1.98]]){
    stock.knot(['sedge','spiraea','hosta','yew','yew','box'],x,z,w,d,Math.floor(w*d*2.68+7),1.28,.026,zero)
    stock.knot(['white','sedge','lilac','salvia'],x-.372*w,z+d,w*.856,.856,10,1.263,.019,zero)
 }
 for(const [n,q] of path.entries()){
   const r=n===0?3.34:n===4?2.82:2.208
   g.cyl(q[0],.04,q[1],r,r,.092,0xd8c3a3,16,'paving')
   if(n===0||n===4){
      g.cyl(q[0],.132,q[1],r*.713,r*.713,.012,0x968370,16,'stone')
      g.cyl(q[0],.144,q[1],r*.632,r*.632,.014,0xd7c3a5,16,'paving')
   }
 }
 for(const [x,z,a] of seats){
    g.layer='ground'
    g.frame(x,z,a,()=>g.box(0,.04,0,4.918,.067,3.171,0xbca991,0,'paving'))
    g.layer='solid'
    bench([x,z],a)
    const [u,v]=pt([x,z],a,0,2.161)
    stock.knot(['fern','sedge','spiraea','lilac'],u,v,1.387,.628,10,1.211,.014,zero)
 }
 for(const [x,z,s]of [[650.72,235.19,-1],[653.89,247.53,1],[635.13,256.09,-1],[630.812,272.68,1],[645.636,272.61,-1],[657.17,202.35,1]])light(x,z,s)
 const racks=[[648.176,197.193,-.036,8],[648.371,201.528,-.036,6]]
 for(const [x,z,a,n] of racks){
    g.layer='ground'
    g.frame(x,z,a,()=>{
       g.box(0,.016,0,n*1.06,.066,2.72,0xb0a28c,0,'paving')
       for(let j=0;j<n;j++){
          const p=pt([x,z],a,(j-(n-1)*.5)*1.001,.52*rd()-.26)
          if(rd()>.091)park.push([...p,a+1.316+rd()*.21,.978+rd()*.132,.092,j%6])
          fittings.push([...p,1.651])
       }
    })
 }
 bicycles(ctx.add,park,true)
 b.emit(ctx.add)
}
