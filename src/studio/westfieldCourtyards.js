// The smaller clay and grass courts in the residential district. The
// long side of a tennis court and its net always use the survey axis.
import {
  tile,base,plate,arc,paving,tartan,F,PI,Q,BOTH,box,post,orb,level,row,segment,IRON,WOOD,STONE,
  vary,sin,cos,gardenAt,bikeStop,boundary,tree,settee
} from './westfieldKit.js'
import {layout} from './westfieldPaint.js'
import {courtSet} from './westfieldCourts.js'
import {miniGoal,exercise} from './westfieldPractice.js'
import {fence,kiosk,netNotice} from './westfieldFence.js'
import {hedge,waste} from './westfieldYard.js'
import {training,cones} from './westfieldPitch.js'
import {plaza} from './westfieldModern.js'
import {rails} from './westfieldStands.js'

const terra=0xb57656,flare=0xba5941,cedar=0x406458,marking=0xf4e8cc
const foundry=0x526268,glass=0x618fa3
const marble=0xc9b99e,concrete=0xada391,walnut=0x87573b,white=0xeee3cd,ink=0x4e4641
const stone=0xbfb29c,red=0xba4033

function schoolTennis(ctx,id){
   const wide=id===25
   const W=wide?32.973:19.713,D=wide?38.713:38.278
   const s=courtSet(ctx,id,wide?'Xiong clay courts':'Xinlin court',wide?0xb49870:0xbca384)
   const {g,f,b,tennis,cage,line,emit}=s
   const Y=.122
   const clay=wide?0xc5a97e:0xc7b293
   if(wide){
      tennis(-7.892,-.417,clay)
      tennis(7.941,-.391,0xc4aa84)
      // A half-height landing fence between the practice surfaces.
      for(const e of BOTH)line(.0,2.281*e,.0,19.077*e,2.117)
      hedge(ctx,g,-14.069,20.893,-5.157,20.985,1.079,1.454)
      tree(ctx,g,11.821,20.927,10.633,'plane')
      tree(ctx,g,-6.217,21.717,13.852,'scholar')
      tree(ctx,g,-12.931,21.654,10.176,'plane',1)
   }else{
      tennis(.132,-.674,clay)
      tree(ctx,g,-13.926,-6.162,11.113,'plane')
      hedge(ctx,g,-11.696,-8.982,-11.818,-17.221,1.019)
      tree(ctx,g,-12.953,12.781,9.517,'scholar',1)
      tree(ctx,g,-10.536,21.709,13.384,'plane')
   }
   cage(W,D,3.916,.0,.0,2.842)
   for(const e of BOTH){
      const x=e*(W*.5-.978)
      settee(ctx,g,x,-1.951,e*Q,Y)
      settee(ctx,g,x,1.651,e*Q,Y)
      if(e===1||!wide)training(ctx,g,x,.136,e*Q,Y,'tennis')
      const u=e*(W/2+1.436)
      for(const z of wide?[9.768,17.653]:[13.557,17.416,-11.624]){
         gardenAt(ctx,g,u,z,1.127+.337*g.rand(),e>0?0:6)
      }
      if(e>0||wide)tree(ctx,g,u,-15.271,10.373+g.rand()*3.163,'poplar',1)
   }
   // Worn patches at the ends of the courts blend into the sand.
   level(f,105,()=>row(61,.397,(u,i)=>{
      const x=(g.rand()-.5)*(W-1.923),z=(i%2?1:-1)*(12.127+g.rand()*5.659)
      plate(f,x,z,.196+g.rand()*1.139,.046+g.rand()*.139,vary(f,clay,.093),16,.126,-.149+.36*g.rand())
   }))
   netNotice(g,-2.846,D*.5,.0,'网球场',1.339,cedar)
   waste(ctx,g,2.492,D*.5+.771,.0,Y)
   plaza(f,.0,D*.5+1.797,5.764,3.789,marble,.114,1.218)
   if(!wide)bikeStop(ctx,g,5.417,20.983,5,.066,Y)
   emit()
}

function gateField(g){
   for(const e of BOTH){
      plate(g,e*10,.0,.091,15.074,marking,17,.039)
      plate(g,.0,e*7.5,20.071,.096,marking,17,.039)
      level(g,146,()=>{
         plate(g,e*10.559,.0,.057,16.181,marble,17,.043)
         plate(g,.0,e*8.056,21.197,.055,marble,17,.043)
      })
   }
   level(g,184,()=>{
      for(const x of [7,9])plate(g,x,7.786,.093,.577,marking,17,.045)
      g.cyl(.0,.0,.0,.047,.051,.312,white,8,IRON)
      for(const [x,z,a,n] of [[8,3.5,0,1],[-2,-5.5,Q,2],[0,5.5,-Q,3]]){
         g.frame(x,z,a,()=>{
            for(const e of BOTH)post(g,e*.158,.0,.0,.037,.247,.037,white)
            box(g,.0,.234,.0,.352,.034,.037,white,IRON)
            F(g,.0,.251,.0,.158,.112,flare,IRON)
            for(const e of BOTH)row(n,.029,u=>F(g,u,.274,.006*e,.017,.073,marking,17))
         })
      }
   })
}
function gateShelter(g){
   const W=2.878,D=15.341
   for(const e of BOTH){
      row(5,D/4,z=>{
         post(g,.5*e,0,z,.094,2.701,.093,foundry)
         level(g,146,()=>{
            box(g,.5*e,.0,z,.172,.278,.168,concrete)
            segment(g,[.536*e,2.027,z],[1.327*e,2.514,z],.084,foundry)
         })
      })
      g.frame(0,0,Q,()=>F(g,.0,2.324,e*W/2,D+.202,.139,foundry,IRON))
      const A=(x,z)=>[x*e,2.793-x*.241,z]
      g.quad(A(0,-D/2-.127),A(W*.5,-D/2-.127),A(W*.5,D/2+.127),A(0,D/2+.127),glass,IRON)
      level(g,146,()=>row(23,D/22,z=>segment(g,A(.0,z),A(W/2,z),.054,marble)))
   }
   for(const z of [-5.538,.0,5.538]){
      const X=1.831
      box(g,.0,.416,z,X,.083,2.958,walnut,WOOD)
      box(g,.0,.692,z,.103,.357,2.927,walnut,WOOD)
      for(const e of BOTH){
         box(g,.0,.0,z+e*1.073,1.572,.427,.167,foundry,IRON)
         level(g,105,()=>row(3,.184,x=>g.flat((x+.516)*e,.507,z,.164,2.951,0xac754a,0,WOOD)))
      }
   }
}
function gateball(ctx){
   const d=courtSet(ctx,21,'corner gateball',0xbba487)
   const {g,f,emit}=d
   const y=.137
   // Four separate courts. The two blue roofs do not line up in the
   // aerial. They leave a little paved crossing in the middle.
   for(const s of BOTH){
      const shelf=s<0?-.745:1.221,Z=s*11.003
      for(const e of BOTH){
         const X=shelf+e*10.493
         plate(f,X,Z,17.312,21.567,vary(f,0x44814e,.092),17,y)
         ctx.repeat('gateball markings',gateField,g,X,y,Z,Q,.986)
         level(f,184,()=>row(7,2.483,(x,j)=>{
            plate(f,X+x,Z+.136,.039,20.472,0x446d48,17,y+.011)
         }))
         if(e===s){
            level(g,84,()=>{
               for(const [u,v,c] of [[-4.7,3.432,white],[3.282,-6.072,red],[-4.381,2.892,red],[.419,-4.307,white]]){
                  orb(g,X+u,y+.081,Z+v,.081,c,17,7)
               }
               g.frame(shelf+1.038*e,Z+1.826,.11*e,()=>{
                  post(g,0,.163,.0,.053,.974,.052,walnut,WOOD)
                  box(g,0,.132,.0,.412,.109,.109,ink,WOOD)
                  post(g,0,.981,.0,.061,.196,.071,marble,WOOD)
               })
            })
         }
      }
      ctx.repeat('gateball shelters',gateShelter,g,shelf,.129,Z)
      for(const e of BOTH){
         const x=s*22.309,z=e*21.996
         fence(ctx,g,.0,z,x,z,2.117)
         fence(ctx,g,x,z,x,e*1.629,2.117)
      }
   }
   for(const [x,z,h,t] of [[-23.277,-12.455,13.324,'plane'],[-23.123,-4.931,10.133,'scholar'],
      [-24.127,14.974,9.486,'apple'],[-20.241,23.46,11.342,'scholar'],[-7.225,24.147,12.175,'plane'],
      [15.512,23.719,10.413,'plane'],[22.983,19.316,12.728,'poplar'],[23.73,7.611,10.683,'plane'],
      [23.257,-16.427,13.974,'plane'],[23.664,-9.831,14.961,'scholar'],[21.862,-23.446,11.479,'scholar'],
      [6.977,-23.841,13.342,'plane'],[-12.127,-23.889,11.248,'plane']]){
      tree(ctx,g,x,z,h,t)
      if(h>11.7)gardenAt(ctx,g,x+.556,z,1.517,0)
   }
   // Gate and announcement board face the service lane east of the lawn.
   plaza(f,24.977,.0,6.992,3.114,marble,.127,1.073)
   kiosk(g,22.648,-3.941,-Q,'门球场')
   waste(ctx,g,22.942,2.241,-Q)
   hedge(ctx,g,22.966,4.106,23.216,18.192,1.151)
   hedge(ctx,g,22.971,-5.561,23.491,-19.821,.913)
   settee(ctx,g,25.413,-5.213,-Q)
   bikeStop(ctx,g,25.371,9.258,8,-Q)
   gardenAt(ctx,g,23.737,3.716,1.166)
   emit()
}

// Child-size running loops, painted over their rectangular apron. All
// arcs use the same y as their straight and share end points.
function oval(f,h,r,lanes,w,c,Y=.127,n=18){
   plate(f,0,0,r*2,h*2,c,tartan,Y)
   for(const e of BOTH){
      const p=i=>[r*cos(PI*i/n),Y,e*(h+r*sin(PI*i/n))]
      for(let j=0;j<n;j++)f.tri([.0,Y,e*h],p(j),p(j+1),c,tartan)
   }
   for(let j=0;j<=lanes;j++){
      const R=r+j*w
      const chalk=0xead0a8,t=w*.105
      for(const e of BOTH){
         const start=e>0?.0:PI
         arc(f,.0,e*h,R,start,PI+start,chalk,Y+.023,t,n,tartan)
         plate(f,e*R,.0,t,2*h,chalk,tartan,Y+.023)
      }
   }
}
// Small track at the kindergarten in Yandong Yuan.
function young(ctx){
   const d=courtSet(ctx,40,'Yandong tiny court',0xd19968)
   const {g,f,b,emit}=d
   oval(f,5.503,3.953,2,.616,0xc79465)
   d.basket(.0,.0,[0x4c8579,0xcb945c],7.407,13.574)
   // Each window-sized picket is painted separately.
   for(const e of BOTH){
      level(g,184,()=>row(28,.651,(u,i)=>{
         const col=[terra,white,glass,white][i%4]
         box(g,5.712*e,.091,u,.116,.73+.114*cos(i*.34),.552,col,WOOD)
      }))
      box(g,5.691*e,.251,.0,.168,.082,18.23,stone,WOOD)
      box(g,5.691*e,.553,.0,.171,.069,18.23,white,WOOD)
   }
   tree(ctx,g,8.796,-7.614,11.456,'plane')
   gardenAt(ctx,g,-6.531,8.347,1.238,4)
   hedge(ctx,g,6.982,-8.736,6.951,7.846,1.148,.943)
   settee(ctx,g,-6.972,1.641,Q)
   emit()
}
function yandong(ctx){
   const b=layout(259),g=tile(ctx,b,'Yandong oval'),f=base(ctx,b,'Yandong steps')
   for(const what of ['skipGrass','skipTree'])boundary(ctx,b,-22.181,-42.269,31.459,44.586,what)
   for(const e of BOTH)miniGoal(ctx,g,.0,e*b.length,e<0?PI:.0,.94)
   // A narrow, pale bank of concrete steps follows the east straight.
   // The western straight ends at the tree line along the school wall.
   g.frame(23.476,1.907,Q,()=>{
      const stone=0xbeb5a6
      for(const e of BOTH){
         const L=26.473,X=e*14.851
         for(let i=0;i<4;i++){
            const y=.264*i,z=-i*.697
            box(g,X,.051,z,L,.269+y,.703,stone)
            level(g,184,()=>{
               g.flat(X,.33+y,z-.056,L,.616,vary(g,white,.064),.0,STONE)
               row(12,L/12,u=>g.flat(X+u,.347+y,z,.049,.71,concrete,.0,STONE))
            })
         }
         rails(g,X,1.107,-2.354,L,.973,foundry,2.618,false)
         for(const t of BOTH)g.frame(X+t*L*.5,-1.259,Q,()=>rails(g,.0,1.103,.0,2.134,.947,foundry,1.106))
      }
   })
   plate(f,25.397,2.417,6.788,71.743,0xb5ab96,paving,.111)
   plate(f,20.68,-37.468,15.062,11.373,0xa87763,tartan,.109)
   exercise(ctx,g,20.788,-35.856,.0,.112,.941)
   for(const z of [-32.088,-14.222,4.967,24.218])gardenAt(ctx,g,29.451,z,1.414,0)
   fence(ctx,g,29.167,-40.112,29.167,41.039)
   hedge(ctx,g,30.016,-38.214,30.21,-16.346,1.413)
   hedge(ctx,g,30.527,4.926,30.61,37.663,1.187)
   for(const z of [-20.21,-16.734,22.498])settee(ctx,g,27.991,z,Q)
   for(const [x,z,h,k] of [[-24.246,-30.533,12.676,'plane'],[-24.864,-21.783,13.201,'plane'],
      [-24.819,-6.431,15.383,'plane'],[-25.938,1.376,11.508,'cedar'],
      [-23.751,30.96,15.113,'scholar'],[-23.204,39.76,12.183,'plane'],[-17.918,46.18,10.257,'cedar'],
      [-6.21,47.19,15.803,'poplar'],[1.407,48.543,14.903,'poplar'],[11.163,45.925,9.113,'apple'],
      [22.83,43.52,11.713,'scholar'],[29.982,-28.773,14.811,'plane'],[31.443,-14.316,9.846,'cedar'],
      [31.743,13.946,9.986,'cedar'],[30.247,28.473,12.663,'poplar']]){
      tree(ctx,g,x,z,h,k)
      if(h>12.4)gardenAt(ctx,g,x+.363,z,1.613,5)
   }
   cones(ctx,g,-6.231,-34.769,.116,5,1.204)
   training(ctx,g,-15.313,6.963,Q,.114)
   waste(ctx,g,25.731,33.127,Q)
   g.emit();f.emit()
   young(ctx)
}
function zhongguancun(ctx){
   const d=courtSet(ctx,29,'Lanying yard',0xbd835f)
   const {g,f,emit}=d
   f.frame(.0,.0,Q,()=>oval(f,25.784,14.932,4,.949,0x46827a,.123,28))
   const blue=0x518b84
   for(const x of [-17.996,-.327,17.416])d.basket(x,-.177,[blue,0xc16b4a],14.652,26.823)
   g.frame(-30.914,-.258,.0,()=>d.panel(6.088,13.275,9,0x61938c))
   d.cage(93.611,41.201,3.916,.0,.0,3.882)
   // Small practice nets are stored at the ends of the loop.
   miniGoal(ctx,g,-41.631,.0,Q,.969)
   miniGoal(ctx,g,41.632,.0,-Q,.968)
   plate(f,-44.163,.0,5.899,26.243,0x718f73,tartan,.122)
   for(const z of [-13.611,-9.682,11.498])settee(ctx,g,45.462,z,Q)
   exercise(ctx,g,-45.232,-6.884,-Q,.13,.907)
   training(ctx,g,38.687,10.312,.0,.145,'basket')
   cones(ctx,g,-42.762,4.091,Q,5,1.007)
   for(const z of [-17.732,-11.146,-4.253,9.621,16.912]){
      const x=50.119+.512*g.rand()
      tree(ctx,g,x,z,8.782+4.268*g.rand(),z<2?'plane':'scholar')
      gardenAt(ctx,g,x-.876,z,1.337,z>10?4:0)
   }
   hedge(ctx,g,48.682,-18.036,48.527,-4.971,1.123)
   hedge(ctx,g,48.689,4.127,48.217,16.731,1.337)
   emit()
}
export function courtyards(ctx){
   schoolTennis(ctx,17)
   schoolTennis(ctx,25)
   gateball(ctx)
   yandong(ctx)
   zhongguancun(ctx)
}
