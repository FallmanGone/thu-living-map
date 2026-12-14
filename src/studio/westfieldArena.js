// Tsinghua Comprehensive Gymnasium. The twin arches rise beyond the
// stone platform, whose southern face folds down into spectator stairs.
import {
  tile,base,buildings,plate,paving,B,F,PI,Q,BOTH,box,post,level,row,bead,segment,face,IRON,WOOD,
  STONE,GLASS,DARK,tint,vary,lamp,gardenAt,bikeStop,boundary,tree,settee
} from './westfieldKit.js'
import {arenaRoof} from './westfieldDome.js'
import {medalGarden,arenaBronzes} from './westfieldBronze.js'
import {wicket,rails} from './westfieldStands.js'
import {hedge,waste} from './westfieldYard.js'
import {kiosk} from './westfieldFence.js'
import {
  alabaster,ledge,shell,sock,taupe,linen,steel,chrome,pane,shadowGlass,vent,entry,gallery,stairs,
  slantRail,granite,plaza
} from './westfieldModern.js'

const H=5.873,W=49.318,front=33.627,rear=-45.683,FZ=46.237
const pink=0xc2aa90,cap=0xe0d5c2,walnut=0x7f725e

function deck(g){
   box(g,0,0,(front+rear)/2,W*2,H-.439,front-rear,0xb3a58f)
   box(g,0,H-.488,(front+rear)/2,W*2+.473,.327,front-rear+.372,ledge)
   box(g,0,H-.173,(front+rear)/2,W*2+.767,.173,front-rear+.514,shell)
   row(31,3.184,v=>{
      g.flat(v,H+.007,(front+rear)/2,.043,front-rear+.494,0x9d907c,0,STONE)
   })
   level(g,146,()=>{
      row(25,3.125,v=>g.flat(0,H+.013,v-6.16,W*2+.194,.033,0xb3a08f,0,STONE))
   })
   for(const s of BOTH){
      g.frame(s*W,(front+rear)/2,-Q*s,()=>{
         const L=front-rear
         // Lower workshop windows are set well back under the smooth coping.
         row(13,L/13,(X,i)=>{
            if(i===7||i===5){
               vent(g,X,1.434,.053,2.233,1.617)
               return
            }
            if(i===3||i===10){
               level(g,146,()=>{
                  B(g,X,.079,.118,2.018,2.773,.366,sock,.047)
                  vent(g,X,2.042,.366,1.882,.651,.163)
               })
               wicket(g,X,.134,.341,1.854,1.978,pane,2,GLASS)
            }else{
               wicket(g,X,1.174,.038,1.272,1.918,shadowGlass,2,DARK,0)
            }
            level(g,146,()=>row(4,L/52,u=>F(g,X+u,.392,.016,.022,H-.93,0x938875,STONE)))
         })
         box(g,0,.082,.105,L+.122,.516,.264,sock)
         gallery(g,0,H,.201,L,1.132,.196,shell)
         box(g,0,H-.919,.119,L,.206,.276,0x9a907f)
         level(g,146,()=>{
            row(5,.79,v=>F(g,0,2.979+v,.025,L,.034,0x9a8d7a,STONE))
         })
      })
   }
}
function forecourt(g,ctx){
   // The single dark route for the players' entrance passes under the
   // roof between the two staircases. Above it is a belvedere.
   const opening=8.882,stairWidth=8.266,run=FZ-front
   const p=opening/2
   const Z=37.14
   box(g,0,.015,(Z+front)/2,opening,H-.118,Z-front+.091,shell)
   entry(ctx,g,0,.188,Z,6.728,'',true,2.821)
   box(g,0,.076,(FZ+Z)/2,opening,.099,FZ-Z+.161,sock)
   for(const s of BOTH){
      box(g,s*(p-.198),.113,(Z+FZ)/2,.459,3.302,FZ-Z+.182,taupe)
      box(g,s*(p-.431),.257,(Z+FZ)/2,.214,.448,FZ-Z,walnut)
      bead(g,s*(p-.224),.133,FZ+.082,.494,3.191,.432,shell)
      box(g,s*(p+.042),.051,(front+FZ)/2,.238,3.441,run,taupe)
      lamp(ctx,g,s*2.116,2.977,43.328,.876)
      g.frame(s*(p+.127),front,Q,()=>{
         const outer=[[.037,.143],[run+.042,.143],[run+.042,1.039],[.137,H+.835],[.037,H+.835]]
         for(const t of BOTH)face(g,outer,[],t*.153,shell,STONE)
         segment(g,[run+.034,1.073,.003],[.073,H+.854,.003],.326,cap,STONE)
      })
   }
   const y=3.331
   box(g,0,y-.049,(front+FZ)/2,opening,.264,run,sock)
   box(g,0,y+.014,(front+FZ)/2,opening,.772,run,shell)
   box(g,0,y+.749,(front+FZ)/2,opening+.181,.123,run+.121,alabaster)
   // A shorter, sloped upper flight reaches the viewing platform.
   const v=FZ-2.789
   box(g,0,y+.77,(v+front)/2,opening,H-y-.782,v-front,cap)
   g.quad([-p,y+.873,FZ],[p,y+.873,FZ],[p,H,v],[-p,H,v],shell,STONE)
   for(const s of BOTH)g.tri([s*p,H,v],[s*p,y+.864,FZ],[s*p,y+.864,v],shell,STONE)
   row(7,1.121,x=>segment(g,[x,y+.875,FZ],[x,H+.019,v],.026,ledge,STONE))
   granite(g,0,y-.016,FZ+.043,opening,.768,.16,shell,1.265,.762)
   g.sign('综合体育馆',0,y+.366,FZ+.142,2.451,.364,0x86745c)
   gallery(g,0,H,v-.112,opening,1.073,.203)
   level(g,105,()=>{
      row(5,1.654,x=>box(g,x,3.184,42.969,.464,.153,.467,linen,6))
      row(5,1.542,x=>g.flat(x,.189,40.994,.216,2.657,walnut,0,STONE))
   })
   for(const s of BOTH){
      stairs(g,s*(p+.259+stairWidth/2),front+.051,stairWidth,H,run,.146,0xbea791)
      const start=p+.259+stairWidth,w=W-start
      gallery(g,s*(W+start)/2,H,front+.066,w,1.069,.756)
      box(g,s*(start+w/2),H-.454,front+.21,w,.42,.622,alabaster)
      // Long, shallow bleachers flank the centre. Their upper landing
      // hides the joint to the plinth on the smaller end flights.
      const n=14
      const lo=.144,h=(H-lo-.498)/n,d=run/n
      for(let i=0;i<n;i++){
         const y=lo+i*h,z=FZ-i*d
         const c=vary(g,i<6?taupe:pink,.073)
         F(g,s*(start+w/2),y,z,w,h+.001,c,STONE)
         g.flat(s*(start+w/2),y+h,z-d/2,w,d+.013,tint(c,1.086),0,STONE)
         for(const u of [start,W]){
            g.quad([u*s,.119,z],[u*s,y+h,z],[u*s,y+h,z-d],[u*s,.119,z-d],shell,STONE)
         }
         level(g,146,()=>{
            g.flat(s*(start+w/2),y+h+.019,z-.054,w,.117,cap,0,STONE)
            row(16,w/16,v=>F(g,s*(start+w/2+v),y,z+.014,.039,h,0x958572,STONE))
         })
      }
      // A seven-bay pair of low edge wings steps down to the square.
      for(let i=0;i<5;i++){
         const X=(W-7.573)*s,z=FZ-i*2.17,Y=.747+i*.977
         box(g,X,.064,z-.936,14.746,Y,1.951,0xae9c85)
         box(g,X,Y,z-.973,14.833,.124,2.048,cap)
      }
      const a=W*s
      post(g,a,.128,front,.416,H,.438,shell,STONE)
      slantRail(g,(start+.069)*s,.199,front,H-.572,run,.747,.073,chrome)
   }
}
function rearDoor(ctx,g){
   g.frame(0,rear,PI,()=>{
      const p=2*W/17
      row(17,p,(x,i)=>{
         if(i===8||i===1||i===15){
            entry(ctx,g,x,.244,.117,p-.648,i===8?'综合体育馆':'',true)
            box(g,x,.077,.687,p-.594,.151,1.549,taupe)
            box(g,x,3.628,.812,p+.154,.241,2.01,cap)
            for(const s of BOTH)post(g,x+(p/2-.233)*s,.214,.832,.284,3.434,.337,cap,STONE)
         }else{
            wicket(g,x,1.142,.037,3.117,1.878,pane,3,DARK)
            vent(g,x,3.252,.021,3.119,.687)
            box(g,x,.013,.131,p,.283,.339,taupe)
         }
      })
      gallery(g,0,H,.194,W*2,1.208,.662,shell)
      row(2,73.437,x=>{
         box(g,x,H-1.117,-3.587,9.341,4.181,7.382,0xc0b7a6)
         box(g,x,H+3.064,-3.564,9.794,.289,7.971,cap)
         vent(g,x,H+1.558,.162,5.457,1.116)
         rails(g,x,H+3.329,-3.287,4.471,.686,steel,1.969)
      })
   })
}
function frontSquare(ctx,g,f){
   plaza(f,-1.29,60.609,108.577,32.587,0xc1ad90,.128,3.594)
   for(const s of BOTH){
      for(const k of [4.426,19.237,36.149]){
         const x=k*s-1.38
         for(let i=0;i<5;i++){
            const z=48.517+i*6.216
            plate(f,x,z,1.114,1.17,0x938775,paving,.145)
         }
      }
      const x=s>0?53.778:-55.307
      for(let j=0;j<3;j++){
         const z=49.617+8.892*j
         tree(ctx,g,x+.55*g.rand(),z,7.264+3.721*g.rand(),j%2?'ginkgo':'scholar')
         gardenAt(ctx,g,x-.264,z+1.097,1.716,j%2?6:5,.132)
      }
      hedge(ctx,g,x-s*1.83,48.122,x-s*1.813,66.938,1.343,2.133,.131)
      bikeStop(ctx,g,x-s*4.373,51.531,8,Q,.161)
      settee(ctx,g,x-s*3.442,59.935,s*Q,.159)
      settee(ctx,g,x-s*3.412,63.467,s*Q,.159)
      waste(ctx,g,x-s*3.411,66.117,s*Q,.142)
      for(const q of [8.98,18.33,20.83,23.33]){
         const X=s*q-1.21,Z=74.138
         g.cyl(X,.141,Z,.176,.129,.737,steel,7,IRON)
         g.cyl(X,.737,Z,.133,.133,.097,cap,7,IRON)
      }
      const p=s*24.588-1.22
      B(g,p,.144,51.243,3.732,.433,1.687,0xad957a,.079)
      B(g,p,.551,51.243,3.817,.11,1.852,shell,.042)
      g.flat(p,.663,51.243,3.403,1.476,0x614b32,0,WOOD)
      gardenAt(ctx,g,p,51.214,1.127,5,.664)
   }
   kiosk(g,12.653,49.517,.049,'综合体育馆')
   waste(ctx,g,-15.081,49.005,0,.148)
}
function edges(ctx,g,f){
   const b=buildings[649]
   boundary(ctx,b,-60.785,-47.596,55.817,77.455)
   boundary(ctx,b,-56.639,-48.541,54.718,76.989,'skipGrass')
   plate(f,-1.506,-46.99,101.478,3.354,0xb6a48c,paving,.12)
   // West promenade past the discus. The road on either side stays clear.
   boundary(ctx,b,-94.266,-4.291,-68.475,68.113)
   boundary(ctx,b,-94.142,27.719,-66.172,33.788,'skipGrass')
   plate(f,-80.48,30.51,28.772,4.316,0xbaaa8d,paving,.127)
   for(const s of BOTH){
      const x=s>0?52.198:-55.751
      plate(f,x,.561,9.111,90.873,0xada188,paving,.124)
      for(const z of [-34.438,-29.247,-1.141,21.711,34.258,40.139]){
         const U=x+s*1.566
         tree(ctx,g,U,z,6.759+g.rand()*3.74,z<0?'cedar':'ginkgo')
         gardenAt(ctx,g,U,z+.476,1.434,z>0?4:0,.127)
      }
      for(const i of [0,1]){
         const z=i?37.392:-37.281
         bikeStop(ctx,g,x-s*1.251,z,12,Q,.144)
      }
      settee(ctx,g,x-s*1.782,14.083,-s*Q,.129)
      hedge(ctx,g,x+s*1.434,13.152,x+s*1.605,28.757,1.117,1.228,.126)
   }
   for(const [x,z,h,species] of [[-90.875,6.95,10.113,'plane'],[-90.415,15.517,8.473,'ginkgo'],[-84.332,11.223,8.137,'apple'],[-78.227,15.016,11.881,'plane'],[-72.363,8.913,10.223,'scholar'],[-91.723,23.077,7.633,'apple'],[-74.23,21.161,6.246,'ginkgo'],[-90.625,44.821,7.853,'scholar'],[-79.383,50.122,7.368,'apple'],[-73.211,46.916,8.186,'plane']]){
      tree(ctx,g,x,z,h*.93,species)
      gardenAt(ctx,g,x+.547,z+1.164,1.479+g.rand()*.676,5)
   }
   for(const s of BOTH){
      gardenAt(ctx,g,-80.636+s*4.187,27.673,1.246,4)
      hedge(ctx,g,-91.477,30.5+s*5.19,-74.874,30.5+s*5.21,1.114)
      settee(ctx,g,-88.386,30.5+s*1.644,s>0?PI:0,.142)
   }
}
export function arena(ctx){
   const b=buildings[649],g=tile(ctx,b,'b649 platform'),f=base(ctx,b,'b649 promenade')
   g.frame(-1.524,0,0,()=>{
      deck(g)
      forecourt(g,ctx)
      rearDoor(ctx,g)
   })
   frontSquare(ctx,g,f)
   edges(ctx,g,f)
   arenaBronzes(ctx,g,f)
   g.emit();f.emit()
   arenaRoof(ctx)
   medalGarden(ctx)
}
