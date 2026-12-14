import {
  tile,base,west,box,B,F,PI,Q,BOTH,max,round,sin,cos,port,row,level,vary,boundary,bikeStop,tree,
  gardenAt,xz,plate,cut,settee,post,orb,IRON,WOOD,STONE,paving
} from './westfieldKit.js'
import {kiosk} from './westfieldFence.js'
import {training} from './westfieldPitch.js'

const sand=0xbda88b,flint=0x988673,cream=0xe0c6a2
const grey=0x706e66,galvanised=0x9ea198
// Short lengths of edging stone have small differences in gauge. The
// paving face is continuous, so the joints don't fill with distant grass.
export function edging(g,x1,z1,x2,z2,y=.151,r=.227,h=.193,c=sand,unit=.974){
   port(g,[x1,z1],[x2,z2],L=>{
      const n=max(1,round(L/unit)),p=L/n
      box(g,0,y-h,0,L,h,r,flint)
      level(g,146,()=>{
         row(n,p,X=>box(g,X,y-.076,0,p-.031,.114,r+.039,vary(g,c,.091),STONE))
      })
   })
}
export function hedge(ctx,g,x1,z1,x2,z2,h=1.104,width=1.114,y=.078){
   port(g,[x1,z1],[x2,z2],L=>{
      const r=g.rand
      const n=max(1,round(L/(h*.937))),p=L/n
      row(n,p,(x,i)=>{
         const size=h*(.667+.183*r()+.161*sin(i*1.144)+.121*sin(.85+i*.267))
         ctx.patch.shrub(r,...xz(g,x+(r()-.5)*p*.34,(r()-.5)*.38*width),y,size,i%4===2?2:0)
         if(i%3!==2)ctx.patch.shrub(r,...xz(g,x+p*.361,width*.37*(r()>.41?1:-1)),y,size*.657,i%4?3:1)
         if(r()<.704)ctx.patch.herb(r,...xz(g,x+.327,width*.511),y,.656+r()*.478,i%3===1?4:3)
      })
   })
}
function bin(g){
   level(g,105,()=>recycling(g))
   level(g,-105,()=>{
      post(g,.0,.013,.0,1.08,.998,.569,0x526867)
      g.flat(.0,1.076,.0,1.167,.713,0x887d69,.0,IRON)
      F(g,.0,.837,.287,1.019,.183,0x454849,IRON)
   })
}
function recycling(g){
   box(g,0,0,0,1.083,.088,.537,grey,IRON)
   for(const s of BOTH){
      post(g,s*.503,.087,0,.067,.953,.327,grey)
      B(g,s*.234,.102,0,.434,.721,.518,s<0?0x5c746a:0x547682,.037,IRON)
      B(g,s*.234,.788,0,.452,.049,.506,0x43474a,.014,IRON)
      level(g,84,()=>{
         F(g,s*.234,.447,.262,.199,.102,0xebe5c9,IRON)
         F(g,s*.234,.324,.262,.243,.039,0xd8cdac,IRON)
      })
   }
   B(g,0,1.011,0,1.167,.111,.69,0x867959,.024,IRON)
}
export function waste(ctx,g,x,z,a=0,y=.115){
   ctx.repeat('recycling',bin,g,x,y,z,a)
}
function panel(g){
   const x=.467,z=.391
   for(const s of BOTH){
      post(g,x*s,0,0,.079,1.124,.101,grey)
      box(g,x*s,.022,0,.131,.057,.645,galvanised,IRON)
   }
   B(g,0,.431,0,.901,.644,.078,0x4c6373,.016,IRON)
   level(g,105,()=>{
      F(g,0,.673,.044,.694,.043,cream,IRON)
      F(g,0,.561,.044,.551,.038,cream,IRON)
      F(g,0,.831,.046,.712,.123,0xdfc379,IRON)
   })
}
function baluster(g){
   g.cyl(0,0,0,.174,.133,.149,flint,8,STONE)
   g.cyl(0,.116,0,.102,.073,.552,grey,8,IRON)
   g.cyl(0,.542,0,.089,.086,.064,cream,8,IRON)
   orb(g,0,.704,0,.111,grey,IRON,7)
}
function doorPaving(ctx,g,f){
   const b=west
   boundary(ctx,b,35.898,-38.033,43.427,55.62,'skipGrass')
   boundary(ctx,b,35.447,-38.03,42.996,54.488)
   // Keep the centre of the long terrace clear. The racks sit in the
   // shallower north and south pockets at the ends of the colonnade.
   f.cap([[[36.688,-37.021],[42.689,-37.021],[41.663,36.046],[36.488,36.046]]],.123,0xbaab91,paving)
   edging(g,42.590,-37.021,41.689,36.025,.162,.13,.119,0xe0cbb0,1.428)
   edging(g,41.688,36.021,41.449,55.887,.162,.13,.119,0xe0cbb0,1.428)
   plate(f,39.425,-1.3,4.39,71.321,0xc6b49b,paving,.13)
   for(const s of BOTH){
      const z=s>0?24.475:-25.73,X=s>0?36.34:36.81
      const edge=s>0?41.716:42.214
      plate(f,(edge+X)/2,z,edge-X,20.945,0xc0ad92,paving,.132)
      plate(f,(edge+X)/2,z,edge-X,5.897,0xcab79d,paving,.137)
      for(const t of BOTH){
         const u=z+t*2.324
         cut(f,X,u,edge,u,.173,0x988574,paving,.143)
         cut(f,X,u+t*.223,edge,u+t*.223,.087,0xd8c298,paving,.143)
         level(g,146,()=>ctx.repeat('bollard',baluster,g,41.213,.142,u))
      }
   }
   for(const [x,z,n] of [[39.556,-31.795,6],[40.244,-19.844,5],[39.414,19.482,4],[39.38,30.746,6]]){
      bikeStop(ctx,g,x,z,n,Q,.148,.718)
   }
   for(const [x,z,h] of [[37.344,33.973,1.286],[37.762,-34.142,1.442],[37.981,-16.772,.914],[37.361,15.793,.979]]){
      box(g,x,.113,z,1.169,.469,1.297,sand)
      B(g,x,.561,z,1.321,.127,1.464,cream,.026)
      g.flat(x,.699,z,1.079,1.224,0x664e3b,0,WOOD)
      ctx.patch.shrub(g.rand,...xz(g,x+.078,z),.69,h*.779,3)
      for(let i=0;i<6;i++)ctx.patch.herb(g.rand,...xz(g,x+.449*cos(i),z+.483*sin(i)),.691,.517,i%2?1:5)
   }
   for(const z of [-16.743,14.195]){
      waste(ctx,g,40.422,z,-Q,.14)
      ctx.repeat('portable sign',panel,g,41.672,.124,z,-Q+z*.013)
   }
   // The chapel-sized wing casts a long shadow here. A very short return
   // of path links the west door to the old shaded cross-campus walk.
   plate(f,-42.994,.563,4.622,3.33,0xb39b82,paving,.142)
   boundary(ctx,b,-45,-1.483,-40,2.343,'skipGrass')
}
function alley(ctx,g,f){
   const b=west
   // Axis of the new side door meets the branch at the point where the
   // surveyed footpath bends, without straightening the latter.
   boundary(ctx,b,-14.099,20.13,-11.174,34.879,'skipGrass')
   boundary(ctx,b,-32.196,20.059,16.92,34.345)
   plate(f,-12.689,28.085,2.657,12.732,0x998c74,paving,.081)
   edging(g,-14.004,22.218,-14.004,33.12,.123,.136,.122)
   edging(g,-11.381,22.37,-11.381,33.376,.123,.139,.122)
   level(f,184,()=>{
      row(10,1.063,(z,i)=>{
         const w=2.294+.106*f.rand()
         plate(f,-12.707,z,w,1.018,vary(f,sand,.062),paving,.104)
         if(i%3)cut(f,-12.971+i*.037,z-.496,-12.971+i*.037,z+.504,.043,flint,paving,.112)
      },27.807)
   })
   settee(ctx,g,-17.646,30.363,.356,.062)
   settee(ctx,g,-7.016,32.69,.028,.057)
   settee(ctx,g,6.707,35.979,-2.951,.069)
   settee(ctx,g,-25.553,33.293,PI,.064)
   waste(ctx,g,-20.135,29.654,.192,.075)
   training(ctx,g,-7.609,33.186,-.427,.064)
   for(const [x,z] of [[-17.645,30.308],[-7.016,32.652],[6.708,35.933],[-25.544,33.314]])plate(f,x,z,3.396,1.237,0xa8966e,paving,.058)
   hedge(ctx,g,-33.866,21.896,-25.341,21.896,1.258)
   hedge(ctx,g,-20.81,22.107,-14.816,22.107,.964)
   hedge(ctx,g,-10.415,21.743,.033,21.864,1.047)
   hedge(ctx,g,4.223,21.933,9.717,21.885,1.167)
   hedge(ctx,g,18.078,25.396,17.957,32.413,1.316)
   hedge(ctx,g,16.923,36.77,29.699,36.799,1.082)
   hedge(ctx,g,32.864,36.362,35.764,36.638,.764)
   hedge(ctx,g,36.865,36.64,36.846,46.181,1.187)
   for(const [x,z,h,t] of [
      [-31.12,25.51,7.629,'ginkgo'],[-28.249,26.477,5.25,'apple'],[-26.958,24.539,3.86,'cypress'],
      [-18.328,26.289,4.367,'apple'],[-15.641,24.83,8.25,'plane'],[-8.974,28.633,4.16,'cypress'],
      [-6.762,29.933,3.214,'apple'],[8.437,28.488,7.611,'ginkgo'],[10.701,26.109,5.332,'apple'],
      [14.821,25.376,8.615,'cedar'],[16.241,26.932,4.037,'cypress'],[14.226,28.814,5.327,'scholar']
   ])tree(ctx,g,x,z,h,t)
   // Groups have more height and mass near corners. There are quiet,
   // low patches beside the masonry where window light can reach the path.
   for(const [x,z,k,f] of [
      [-32.45,24.34,1.53,4],[-29.96,26.21,1.24,2],[-24.636,22.366,1.39,5],[-22.943,22.8,.894,1],
      [-19.729,28.344,1.124,4],[-17.494,28.293,1.257,2],[-15.604,23.231,.894,3],
      [-10.393,22.752,1.127,5],[-7.526,25.87,.954,2],[-9.24,28.32,1.272,4],[-5.629,29.785,1.422,5],
      [-.603,24.949,.994,3],[4.437,23.014,1.683,2],[7.02,25.8,1.782,3],[8.862,28.71,1.38,4],
      [14.44,31.04,1.241,4],[16.325,29.936,1.389,5],[16.112,24.621,1.78,1],[17.176,37.79,1.613,4],
      [27.887,37.401,1.36,3],[31.244,38.211,1.623,1],[32.396,37.631,.856,5],[35.728,41.789,1.3,3]
   ])gardenAt(ctx,g,x,z,k,f)
}
function north(ctx,g,f){
   boundary(ctx,west,10.478,-39.498,15.534,-23.973,'skipGrass')
   boundary(ctx,west,-22.374,-40,-19.718,-36.52,'skipGrass')
   cut(f,13.274,-25.409,13.481,-39.787,2.557,0xb8a07e,paving,.088)
   cut(f,-20.893,-37.033,-20.812,-39.741,2.317,0xb19a7c,paving,.099)
   hedge(ctx,g,-9.614,-26.231,10.684,-26.024,1.227)
   hedge(ctx,g,16.247,-35.822,29.015,-36.242,1.215)
   for(const [x,z,h] of [[-8.543,-32.386,8.183],[6.736,-30.824,6.039],[2.953,-34.739,6.842],[16.402,-29.699,4.237],[31.619,-37.492,7.013]])tree(ctx,g,x,z,h,x>25?'scholar':'apple')
   for(const x of [-6.573,2.387,8.122,16.387,33.627])gardenAt(ctx,g,x,x>28?-36.549:-28.316,1.387,x>6?4:5)
   settee(ctx,g,1.463,-37.959,PI,.078)
   settee(ctx,g,24.376,-38.362,PI,.078)
}
export function cottageGarden(ctx){
   const g=tile(ctx,west,'b506 paths'),f=base(ctx,west,'b506 paving')
   doorPaving(ctx,g,f)
   alley(ctx,g,f)
   north(ctx,g,f)
   // Parking is kept on the side opposite the Ma Yuehan lawn.
   plate(f,39.403,45.663,4.207,20.726,0xb2a18b,paving,.124)
   edging(g,37.382,36.327,37.384,55.891)
   edging(g,37.382,55.887,41.667,55.887)
   bikeStop(ctx,g,39.116,41.436,10,Q,.135)
   bikeStop(ctx,g,39.194,50.209,8,Q,.135)
   kiosk(g,37.904,54.873,-Q,'西体育馆')
   gardenAt(ctx,g,36.493,54.441,1.163,3)
   gardenAt(ctx,g,38.596,56.712,.942,4)
   tree(ctx,g,34.872,48.93,7.39,'ginkgo')
   tree(ctx,g,32.40,52.079,8.246,'scholar')
   tree(ctx,g,13.967,41.8,5.971,'apple')
   g.emit()
   f.emit()
}
