// The lawn in the middle of Jinchun Garden. Keep the interior quiet.
// At the edges a green scroll fence runs between benches. The same
// low ironwork occurs beside the lotus bridge on the SE bank.
import campus from '../data/geo.json'
import {random} from '../geometry.js'
import {tau,H,col as F,sides,pick,mix,tone,glaze,raise,xy,group,along,avoid,bevel,pavers,unroll} from './lotusCraft.js'
import {bench,rubbish} from './lotusProps.js'
import {flagTiles} from './lotusTerrain.js'
import {canGrow} from './lotusBanks.js'
const {atan2,sin,cos,PI,hypot,min,max,abs,floor,round}=Math
const iron=0x315047,black=0x31403f,light=0x5c7569
const north={x:0,z:0,a:0,i:'lotusLawn'}
const lower={x:-457.01,z:149.04,a:atan2(25.3,-18.49),i:'lotusEdge'}
const paths=campus.roads
const direction=(a,b)=>{
   const x=b[0]-a[0],z=b[1]-a[1],v=hypot(x,z)||1
   return [-z/v,x/v]
}
function boundary(){
   const shape=[...paths[586][0].slice(0,3),...paths[905][0].slice(0,6).reverse(),
      ...paths[722][0].slice(0,2).reverse(),paths[587][0][1]]
   const P=shape.map(([x,z],i)=>{
      const p=direction(shape.at(i-1),[x,z]),q=direction([x,z],shape[(i+1)%shape.length])
      const h=1.61/(1+p[0]*q[0]+p[1]*q[1])
      return [x+h*(p[0]+q[0]),z+h*(p[1]+q[1])]
   })
   P.splice(10,1,[-546.879,104.319],[-546.437,100.41],[-548.381,96.066],[-552.231,95.392])
   return P
}
const ring=boundary()
function inside(P,x,z){
   let i=0,a=P.at(-1)
   for(const b of P){
      if((a[1]>z)!==(b[1]>z)&&x<a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]))i^=1
      a=b
   }
   return i===1
}
function curls(g,x,w,y,high){
   // A rolled S in the narrow gap. Two overlaid strips at curled ends
   // avoid heavy round tubing when each turn is a fraction of a pixel.
   const span=w*.477
   for(const s of sides){
      const p=(t,r)=>{
         const a=(.707-1.157*t)*tau
         const k=(1-.596*t*t)
         return [x+s*span*(.504+(.551*k+r)*cos(a)),y+high*(.53+(.486*k+r*.722)*sin(a)),.003]
      }
      unroll(10,(a,b)=>{
         const r=.028
         g.quad(p(a,-r),p(a,r),p(b,r),p(b,-r),iron,'metal')
      })
   }
}
function lace(g,a,b,c=iron,z=0,y=.01){
   if(b-a<.128)return
   const n=max(1,round((b-a)/1.481))
   const h=.472
   for(const t of [.11,h]){
      g.box((a+b)*.5,y+t,z,b-a+.031,.035,.043,c,0,'metal')
      if(t===h)g.fine(()=>g.box((a+b)*.5,y+t+.035,z,b-a,.009,.046,light,0,'metal'))
   }
   for(let j=0;j<=n;j++){
      const x=mix(a,b,j/n)
      g.box(x,y-.027,z,.044,h+.116,.046,black,0,'metal')
      g.detail(()=>g.box(x,y+h+.084,z,.055,.025,.057,light,0,'metal'))
      if(!j)continue
      const u=mix(a,b,(j-1)/n)
      g.fine(()=>{
         const m=max(1,round((x-u)/.579)),W=(x-u)/m
         g.frame(0,z,0,()=>{
            for(let k=0;k<m;k++)curls(g,u+(k+.5)*W,W,y+.127,h-.097)
         })
      })
   }
}
function grassy(garden,rd,g,a,b,n,z=.59){
   if(a>b)return
   for(let i=0;i<n;i++){
      const x=mix(a,b,(i+.915*rd())/n),v=.239+z*rd(),r=.88+.262*sin(x*3.36)
      const [u,,w]=g.p([x,0,v])
      const d=.259*sin(u*.312-w*.479)+.291*cos(w*.447)+.292*cos(u*.781+w*.573)+.165*rd()
      if(d>.201)garden.herb(rd,u,w,.004,r*(.298+.421*rd()),d>.542&&rd()<.19?4+floor(4*rd()):3)
      if(rd()<.227)garden.leaf(rd,u,w,.017,.537+.271*rd())
   }
}
function alcove(g,ctx,garden,rd,x,k){
   g.frame(x,0,0,()=>{
      const z=.696
      bevel(g,0,.002,.159,3.799,.061,1.011,0x978f7b,.018)
      pavers(g,0,.056,.121,3.741,1.062,0xb8ac91,.71,.499,.5)
      for(const s of sides){
         g.frame(1.986*s,0,H,()=>lace(g,0,z))
         for(let j=0;j<6;j++){
            const [X,,Z]=g.p([s*(1.683+rd()*.646),0,.637+.832*rd()])
            if(j===0)garden.shrub(rd,X,Z,.019,.681+.526*rd(),k%6)
            garden.herb(rd,X,Z,.012,.597+.484*rd(),j===3?5:3)
         }
      }
      lace(g,-1.986,1.986,iron,z)
      bench(g,0,.067,.252,PI,2.466,k%2?0x956444:0xab724b)
      g.detail(()=>{
         const [X,,Z]=g.p([0,0,.211])
         ctx.skipLamp.push((x,z)=>abs(x-X)+abs(z-Z)<2.538)
      })
   })
}
function grass(ctx,garden){
   const inPlot=(x,z)=>x>=-556&&x< -505&&z>=66.5&&z<=108.79&&inside(ring,x,z)
   ctx.skipTree.push(inPlot)
   ctx.skipGrass?.push(inPlot)
   // Wide breathing room in the centre. Old trees cast distinct pools
   // of shade at the edge, in addition to the tree beside the stele.
   for(const [x,z,h,kind,a,variant]of [
      [-550.342,82.691,7.161,'cedar',1.485,1],
      [-531.331,74.945,6.493,'apple',1.863,2],
      [-523.735,78.428,10.486,'scholar',.744,1],
      [-542.416,102.331,6.139,'apple',.221,0],
      [-538.965,102.442,4.983,'ginkgo',.813,2],
      [-570.889,104.311,8.74,'plane',.659,2],
      [-562.177,100.613,7.181,'scholar',.217,1],
      [-563.852,83.037,8.743,'cedar',2.546,1],
      [-569.446,90.817,5.945,'apple',1.551,2]
   ])ctx.trees.push({x,z,h,kind,a,variant})
   const rd=random(9861471)
   group(ctx,north,g=>{
      for(let i=0;i<ring.length;i++){
         const a=ring[i],b=ring[(i+1)%ring.length]
         const pos=({0:.547,5:.522,8:.412,13:.493,14:.48})[i]
         along(g,a,b,L=>{
            const x=(pos-.5)*L
            if(pos!==undefined&&L>5.666){
               lace(g,-L*.5,x-1.986)
               lace(g,x+1.986,L*.5)
               alcove(g,ctx,garden,rd,x,i)
               grassy(garden,rd,g,-L*.5,x-2.039,round((L*.5+x-2)*2))
               grassy(garden,rd,g,x+2.039,L*.5,round((L*.5-x-2)*2))
            }else{
               lace(g,-L*.5,L*.5)
               grassy(garden,rd,g,-L*.5,L*.5,round(L*2.3))
            }
         })
      }
   },133,226)
   for(let i=0;i<281;i++){
      const x=-554+rd()*46,z=68+rd()*39
      if(!inPlot(x,z))continue
      const w=cos(.49*z+x*.431)+.173*cos(1.38*x)+.61*sin(z*.693-x*.117)
      if(w<-.38||rd()<.16)continue
      if(w>.517){
         for(let j=0;j<3;j++){
            const u=x+rd()-.5,v=z+rd()-.5
            garden.herb(rd,u,v,.002,.148+.237*rd(),rd()<.08?4:3)
         }
      }
      if(w>.594||rd()<.218)garden.leaf(rd,x,z,.008,.623+.461*rd())
   }
}
function seat(g,x,z,a,L,y=.03){
   g.frame(x,z,a,()=>{
      for(const s of sides)bevel(g,L*.373*s,y-.181,0,.174,.637,.348,F.putty,.017)
      bevel(g,0,y+.433,0,L,.115,.481,0xd1c7b4,.021)
   })
}
function edge(ctx,garden){
   avoid(ctx.skipGrass||[],lower,7.238,-1.311,12.299,3.912,.55)
   avoid(ctx.skipTree,lower,6.249,-3.215,13.232,8.342,.46)
   avoid(ctx.skipLamp,lower,6.251,-1.461,11.639,4.093,.071)
   avoid(ctx.skipTree,lower,6.827,-5.144,8.416,6.437,.31)
   const r=random(14617)
   group(ctx,lower,g=>{
      // The stone marker looks across a rectangle of irregular paving.
      // Behind the knee-high green railing, three stone seats turn with
      // the waterline. The middle slab rises very slightly at its joint.
      const court=[[1.696,-.193],[2.273,-2.724],[5.896,-5.226],[10.817,-4.033],[12.072,-.689],[9.733,-.113]]
      g.extrude([court],-.061,.129,F.ash,'stone')
      flagTiles(g,court,.066,.899,0x948c82,71722)
      lace(g,2.479,10.71,0x2f625b,-.586,.074)
      for(const [x,z,a,L]of [[3.749,.049,-.196,2.197],[6.045,-.068,.084,2.267],[8.288,-.044,-.038,2.162]])
          seat(g,x,z,a,L,.089)
      rubbish(g,6.145,.086,-1.217,-.079)
      bench(g,9.653,.088,-1.341,.036,2.461,0xae7043)
      pavers(g,12.896,.037,-1.813,2.779,1.134,F.putty,.714,.498,.33)
      bench(g,12.896,.055,-1.813,.024,2.473,0xae7043)
      for(let j=0;j<46;j++){
         const x=5.739+r()*6.111,z=-5.054+.18*(x-6)-r()*.712
         const [X,,Z]=g.p([x,.01,z])
         if(!canGrow(X,Z,.381))continue
         if(j%6===0)garden.shrub(r,X,Z,.014,.556+.29*r(),1)
         if(j%5===0)garden.stone(r,X,Z,-.086,.489+.323*r())
         garden.herb(r,X,Z,.011,.344+.677*r(),j%4===1?6:3)
      }
      for(let j=0;j<24;j++){
         const x=2.612+r()*7.982
         const [X,,Z]=g.p([x,0,-.487+.331*r()])
         garden.herb(r,X,Z,.062,.437+.37*r(),j%7===0?5:3)
         if(j%4===0)garden.leaf(r,X,Z,.095,.539+.312*r())
      }
   },132,239)
   const b={x:-467.07,z:142.69,a:atan2(5.44,-19.21),i:'lotusSeat'}
   group(ctx,b,g=>{
      // The flat benches on the opposite bank can be seen through
      // the white posts from the outside of the bridge.
      for(const x of [1.82,4.452,9.476]){
         seat(g,x,.576,-.041+.032*x,2.323,.038)
         for(let j=0;j<6;j++){
            const [X,,Z]=g.p([x+r()*2.-1.,0,.979+.316*r()])
            garden.herb(r,X,Z,.015,.427+.417*r(),j===0?7:3)
         }
      }
      for(const x of [3.19,6.827,14.511]){
         const [X,,Z]=g.p([x,0,2.36])
         if(canGrow(X,Z,.581))garden.shrub(r,X,Z,.004,.876+.391*r(),1)
      }
   },128,209)
}
export function walk(ctx,garden){
   grass(ctx,garden)
   edge(ctx,garden)
}
