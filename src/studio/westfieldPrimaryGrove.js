// The west corner of the primary school. An elevated dogleg
// passes over the little path through the chestnuts.
import {
  tile,base,fields,plate,spot,arc,tartan,grass,box,post,PI,Q,TAU,BOTH,F,level,orb,arch,row,bead,
  segment,line,dot,flatRoof,plumbing,lamp,vary,pick,sin,cos,abs,round,STONE,WOOD,IRON,DARK,brick,
  boundary,gardenAt,tree,settee,bikeStop,bow,face,reveal,tint
} from './westfieldKit.js'
import {
  schoolLot,air,classDoor,casement,granite,ivory,stucco,oxide,blue,lead,clay,charcoal,cordovan,
  brass,railing,ventCap,perimeter,hallSteps
} from './westfieldPrimaryKit.js'
import {primary} from './westfieldPrimary.js'
import {stairs,plaza} from './westfieldModern.js'
import {stamp,cast} from './westfieldBronze.js'
import {waste,hedge} from './westfieldYard.js'
import {fence} from './westfieldFence.js'

const ash=0x999288,cap=0xb7b9ae,coping=0xb3a999,clinker=0xa16d55,corn=0xd0aa48
const gravel=0xd6caba,red=0xc4523e,soil=0x705b48,berry=0xa33335
const bronze=0x724d39,green=0x617957,copper=0x9d5c3f,marble=0xd4cab4
const peach=0xd56243,sky=0x658caa,leaf=0x789b43
const purple=0x7d5576,bluegrey=0x556f74

function drum(g){
   const y=2.847,r=1.079,n=24
   const p=(j,R,t)=>[R*sin(j*TAU/n),y+R*cos(j*TAU/n),t]
   for(const s of BOTH){
      const u=s*.731
      for(let i=0;i<n;i++){
         g.quad(p(i,r,u),p(i+1,r,u),p(i+1,r+.168,.0),p(i,r+.168,.0),i%3?red:berry,WOOD)
      }
      dot(g,.0,y,u,r,bronze,26,WOOD)
      dot(g,.0,y,u+.021*s,r-.064,0xe8c897,28,STONE)
      level(g,105,()=>row(28,1,(x,i)=>{
         const pt=p(i*n/28,r-.027,u+.029*s)
         dot(g,...pt,.028,brass,4,IRON)
      }))
      const X=s*1.348
      post(g,X,.612,.0,.132,2.217,.143,berry,WOOD)
      box(g,X,.602,.0,.207,.171,1.081,red,WOOD)
      segment(g,[X,1.946,.0],[s*.661,2.116,.0],.183,red,WOOD)
   }
   for(const y of [1.24,1.881])box(g,.0,y,.0,2.656,.122,.114,red,WOOD)
   row(12,.223,x=>F(g,x,1.346,.017,.059,.568,red,WOOD))
   box(g,.0,1.441,.101,.616,.273,.094,brass,IRON)
}
function pavilion(ctx){
   const {g,f,b,emit}=schoolLot(ctx,233,'Drum pavilion')
   const R=2.574,t=.78,r=R-t,spring=4.647,height=6.747,base=.673
   box(g,.0,.121,0,5.527,base-.12,5.534,granite)
   box(g,.0,base-.136,0,5.564,.169,5.563,ivory)
   for(const a of [0,Q,PI,-Q])g.frame(0,0,a,()=>{
      stairs(g,0,2.757,3.378,base,1.317,.127,gravel,false,3)
      const white=0xecdac1
      const archHead=[[-R,spring],...bow(0,spring,r,r,18).reverse(),[R,spring],[R,height],[-R,height]]
      for(const s of BOTH){
         F(g,.5*(R+r)*s,base,R,t,spring-base,clay,brick)
         F(g,.5*(R+r)*s,base,r,t,spring-base,ivory,STONE)
         g.frame(s*r,R-t/2,s*Q,()=>F(g,.0,base,.0,t,spring-base,white,STONE))
      }
      face(g,archHead,[],R,clay,brick)
      face(g,archHead,[],r,stucco,STONE)
      arch(g,.0,spring,R+.021,r,r,.101,t+.047,ash,STONE,18)
      F(g,.0,spring+r,R+.039,.101,height-spring-r,0x544c46,STONE)
      box(g,0,height-.013,R-.377,R*2+.076,.148,.846,ivory)
      for(const s of BOTH)post(g,s*(R-.031),.697,R+.077,.067,height-.723,.061,ivory)
   })
   F(g,-2.127,2.884,R+.033,.334,.756,ivory,STONE)
   level(g,105,()=>row(3,.182,(u,i)=>g.sign('鸣鼓亭'[i],-2.129,3.272-u,R+.077,.193,.18,oxide)))
   box(g,.0,6.486,.0,3.819,.18,3.831,0x7b9993,DARK)
   g.frame(.0,.0,-.086,()=>drum(g))
   lamp(ctx,g,.0,4.859,.0,.42)
   plaza(f,.0,5.217,2.69,14.663,0xb3987a,.143,1.342)
   emit()
}
function teachers(g){
   const stone=0xb5b1a1,p=.273
   const edge=[[-1.497,.271],[-1.944,1.512],[-2.107,2.999],[-1.887,4.059],[-1.622,4.589],[-.694,4.794],
      [-.359,4.672],[.713,5.134],[1.417,4.835],[1.981,4.177],[2.122,3.194],[1.61,.289]]
   const opening=[[-.722,2.783],[-.706,3.078],[-.312,3.411],[-.157,3.722],[.493,3.977],[.921,3.834],[1.002,3.289],[.338,2.973]]
   box(g,.0,.113,.0,3.664,.242,1.172,ash)
   face(g,edge,[opening],p,stone,STONE)
   face(g,edge,[opening],-p,stone,STONE)
   reveal(g,edge,p,p*2,coping,STONE)
   reveal(g,opening,p,p*2,granite,STONE)
   level(g,146,()=>{
      row(14,.228,(x,i)=>{
         const y=2.184+.312*sin(i*.723)
         line(g,x,.363,x*.931,y,.295,.039,.101,marble,STONE)
         dot(g,x*.931,y,.317,.136,ivory,7,STONE)
      })
      row(6,.527,(x,i)=>{
         const y=2.015+.214*cos(i*1.037)
         cast(g,i%2?marble:gravel,[[x,.34,.366,.156,.113],[x,.714,.372,.21,.161],
            [x,y-.346,.361,.238,.217],[x,y-.114,.37,.082,.138]],7,.094)
         orb(g,x,y,.463,.152,ivory,STONE,6)
      })
      for(let j=0;j<4;j++)line(g,-1.646,3.051+.31*j,-.517,4.214+.136*j,.281,.059,.066,marble,STONE)
      stamp(g,-2.081,.123,1.417,'诸子论道')
   })
}
function chestnut(ctx){
   const {g,b,f,emit}=schoolLot(ctx,237,'Chestnut avenue')
   const p=b.rings[0]
   g.cap([p],3.951,0xadaba2,STONE)
   g.cap([p],3.437,0xbeb299,STONE)
   perimeter(g,p,(j,W)=>{
      // The span over the path remains open below. Narrow return ends
      // coincide with the existing walls of the two schools.
      F(g,.0,3.424,.0,W,.531,stucco,STONE)
      if(j===5||j===10)return
      box(g,.0,3.868,-.134,W,.781,.241,clay,brick)
      box(g,.0,4.612,-.107,W+.076,.081,.327,ivory)
      railing(g,.0,4.667,-.123,W,cordovan,.446)
   })
   for(const [x,z] of [[-4.8,-6.27],[-1.091,-10.886],[1.417,-8.731],[.996,-.913],[4.66,-.063],
         [-4.661,5.913],[-.787,5.914],[1.571,11.111],[3.673,9.258]]){
      post(g,x,.137,z,.501,3.342,.508,charcoal,brick)
      box(g,x,.147,z,.614,.266,.603,granite)
      box(g,x,3.227,z,.601,.227,.631,ivory)
   }
   for(const [x,z] of [[-.128,-7.021],[-.991,3.128],[1.054,8.533]]){
      box(g,x,3.319,z,.614,.124,.283,0xf4e6c7,6)
      lamp(ctx,g,x,3.041,z,.341)
   }
   emit()
}
function rehearsal(ctx){
   const {g,b,emit}=schoolLot(ctx,235,'rehearsal room')
   const W=10.321,D=12.114,Y=4.753
   box(g,.0,.123,0,W,Y-.121,D,0x8e8a7e,brick)
   box(g,.0,Y-.418,.0,W+.369,.422,D+.321,ivory)
   flatRoof(g,.0,Y+.012,.0,W+.266,D+.286,0x9ba69d)
   for(const a of [0,Q,PI,-Q]){
      const w=a%PI?D:W,z=(a%PI?W:D)/2
      g.frame(.0,.0,a,()=>{
         row(3,w/3,(x,i)=>{
            if(i===1&&a===0)classDoor(ctx,g,x,.224,z+.019)
            else casement(ctx,g,x,1.628,z+.021,1,false,true)
         })
         bead(g,.0,.143,z+.09,w,.335,.124,granite)
         if(a===0){
            g.frame(.0,z,0,()=>{
               hallSteps(g,.0,.0,2.619,.239,.371)
               box(g,.0,3.373,.397,3.977,.226,1.04,ivory)
               g.sign('金帆民乐队排练室',.0,3.951,.063,3.68,.336,stucco)
            })
         }
         if(a===Q||a===PI)air(ctx,g,2.121,1.093,z+.171)
         plumbing(g,w/2-.389,.128,z+.222,Y-.124)
      })
   }
   ventCap(ctx,g,2.673,-3.287,Y+.03)
   emit()
}
function flowerRail(g,x,z,W){
   const n=round(W/.919)
   level(g,146,()=>row(n,W/n,(u,i)=>{
      const X=u+x
      post(g,X-W/n/2,.158,z,.043,.389,.052,purple)
      F(g,X,.219,z,W/n,.036,purple,IRON)
      for(const s of BOTH)line(g,X,.229,X+.421*s,.478,z,.041,.055,purple,IRON)
      arch(g,X,.254,z,.267,.161,.034,.077,purple,IRON,6)
   }))
}
function grounds(ctx){
   const g=tile(ctx,primary,'chestnut garden'),f=base(ctx,primary,'chestnut paths')
   for(const what of ['skipTree','skipGrass'])boundary(ctx,primary,-121.336,54.717,-71.253,94.449,what)
   for(const [x,z,h] of [[-116.879,78.773,12.937],[-105.361,64.361,11.147],[-93.344,65.676,14.281],[-82.992,59.813,10.532],
        [-86.456,78.143,12.133],[-76.967,69.593,11.738],[-94.293,81.338,11.097],[-108.163,83.493,10.073],
        [-97.493,91.286,8.228],[-111.749,91.916,11.337],[-78.376,92.029,10.551]]){
      tree(ctx,g,x,z,h,x< -100?'plane':'scholar')
      gardenAt(ctx,g,x+1.049,z-1.043,1.337,5,.142)
      gardenAt(ctx,g,x-.737,z+.267,1.142,0,.137)
   }
   g.frame(-88.109,72.437,.091,()=>teachers(g))
   plaza(f,-116.174,81.476,4.043,11.132,0xaa9887,.117,1.147)
   plaza(f,-85.167,86.372,15.317,3.021,0xb4a899,.119,1.632)
   plaza(f,-82.116,71.539,3.737,23.888,0xb5a28a,.113,1.768)
   for(const [x,z,w] of [[-109.441,85.327,12.118],[-91.985,84.571,11.831],[-89.747,75.284,6.196]]){
      flowerRail(g,x,z,w)
      hedge(ctx,g,x-w/2,z-.737,x+w/2,z-.801,.562,.977)
   }
   for(const x of [-108.641,-96.051])hedge(ctx,g,x-3.166,78.539,x+2.416,78.637,.752,1.28)
   for(const x of [-112.011,-93.097])settee(ctx,g,x,84.978,0,.134)
   fence(ctx,g,-119.64,61.181,-86.616,58.934,2.117)
   fence(ctx,g,-121.558,61.259,-120.213,94.378,2.117)
   fence(ctx,g,-119.943,95.106,-119.253,122.883,2.117)
   bikeStop(ctx,g,-110.473,59.693,12,PI,.132)
   g.emit();f.emit()
}

function sandPit(g){
   const n=58,h=.568,r=2.716,w=TAU*r/n
   g.cyl(.0,.125,.0,r-.286,r-.298,.112,0xe6bd7b,34,STONE)
   for(let j=0;j<n;j++)g.frame(0,0,j*TAU/n,()=>{
      const C=vary(g,clinker,.166),a=.478*w
      const A=s=>[s*a,.162,r+.522],D=s=>[s*a,h+.147,r],E=s=>[s*a,.177,r-.729]
      g.quad(A(-1),D(-1),D(1),A(1),C,WOOD)
      g.quad(D(-1),E(-1),E(1),D(1),tint(C,.827),WOOD)
      level(g,146,()=>segment(g,[-a-.009,h+.207,r],[a+.009,h+.207,r],.079,marble))
   })
   for(const x of [-1.167,-.878,1.423]){
      g.cyl(x,.244,.219,.137,.17,.183,vary(g,corn,.067),8,WOOD)
      g.cyl(x,.413,.219,.178,.169,.034,copper,8,WOOD)
   }
}
function seesaw(g){
   const yellow=0xe7b337
   for(const s of BOTH)g.frame(0,s*.293,.0,()=>{
      segment(g,[-.417,.137,.0],[.0,.467,.0],.116,berry)
      segment(g,[.417,.137,.0],[.0,.467,.0],.116,berry)
      box(g,.0,.149,.0,.936,.119,.116,berry,IRON)
   })
   segment(g,[-1.833,.203,0],[1.833,.728,0],.178,yellow)
   for(const s of BOTH){
      const x=1.588*s,y=.491+.214*s
      box(g,x,y+.074,.0,.457,.096,.471,yellow,IRON)
      post(g,x-.366*s,y-.012,.0,.067,.431,.068,yellow)
      box(g,x-.366*s,y+.404,.0,.088,.096,.598,red,IRON)
   }
}
function paintedWall(g,L){
   const n=round(L/3.63)
   box(g,0,.112,-.277,L,3.409,.56,ivory)
   box(g,.0,3.44,-.251,L+.069,.156,.736,cap)
   row(n,L/n,(x,i)=>{
      if(i%3===1){
         F(g,x,.136,.047,1.193,2.539,stucco,STONE)
         F(g,x,1.479,.067,1.031,1.041,bluegrey,DARK)
      }else{
         F(g,x,1.647,.053,1.678,.919,stucco,STONE)
         F(g,x,1.755,.068,1.446,.692,blue,DARK)
         F(g,x,1.75,.077,.107,.771,ivory,STONE)
      }
      level(g,146,()=>row(6,.557,(u,j)=>{
         if(i%3===1&&abs(u)<.666)return
         const h=.478+g.rand()*.723,X=x+u
         const c=pick(g.rand,[leaf,corn,purple,peach,red,sky])
         F(g,X,.162,.074,.061,h-.111,green,STONE)
         const s=g.rand()<.5?1:-1
         g.tri([X,.294,.081],[X,h*.741,.081],[X+s*.261,h*.729,.081],leaf,STONE)
         dot(g,X,h,.081,.132+g.rand()*.116,c,6,STONE)
         dot(g,X,h,.094,.083,ivory,5,STONE)
      }))
   })
}
function climbingWall(g){
   const n=11
   for(let i=0;i<n;i++){
      const x=(i-n/2)*.697,y=2.91+.233*sin(i*1.328),z=.141+.118*sin(i*.869)
      const right=(i+1-n/2)*.697,Y=2.91+.233*sin((i+1)*1.328),Z=.141+.118*sin((i+1)*.869)
      const A=[x,.146,.0],B=[right,.146,.0],C=[right,Y,Z],D=[x,y,z],E=[x+.316,1.432,.364]
      for(const [P,Q] of [[A,B],[B,C],[C,D],[D,A]])g.tri(P,Q,E,vary(g,0xd28c41,.041),STONE)
      level(g,146,()=>row(4,.573,u=>{
         orb(g,x+.034+.497*g.rand(),1.616+u,.357,.093,pick(g.rand,[copper,red,lead,berry]),IRON,6)
      }))
   }
}
function play(ctx){
   const b=fields[41],g=tile(ctx,b,'playground under the plane'),f=base(ctx,b,'playground sand')
   for(const what of ['skipTree','skipGrass'])boundary(ctx,b,-15.839,-7.916,15.067,8.358,what)
   plate(f,.0,.0,29.161,13.691,0xd6ae73,tartan,.133)
   g.frame(.0,6.537,PI,()=>paintedWall(g,28.917))
   g.frame(-14.196,.0,-Q,()=>paintedWall(g,13.374))
   arc(f,5.444,-.174,5.461,-1.619,3.741,0x965b4f,.142,.587,28,tartan)
   g.frame(-7.011,-.391,.0,()=>sandPit(g))
   g.frame(9.187,5.968,PI,()=>climbingWall(g))
   for(const [x,z,s] of [[1.481,-3.381,.167],[6.984,-1.547,-.166],[2.677,2.138,.033]]){
      g.frame(x,z,s,()=>seesaw(g))
   }
   for(const x of [-1.577,1.121,3.681,6.303])post(g,x,.139,4.513,.107,1.847,.133,0x4a73af)
   for(let j=0;j<3;j++)box(g,-.219+j*2.611,1.474+.163*j,4.514,2.654,.072,.076,corn,IRON)
   const ring=(x,z,r,h)=>{
      g.cyl(x,.141,z,r,r,.336,purple,17,STONE)
      spot(f,x,z,r-.176,soil,.494,16,grass)
      tree(ctx,g,x,z,h,'plane',0,.494)
      gardenAt(ctx,g,x-.243,z+.187,.684,4,.508)
   }
   ring(-10.637,2.578,1.934,17.683)
   ring(11.774,-1.466,1.368,9.62)
   settee(ctx,g,8.374,-4.883,.067,.154)
   waste(ctx,g,-2.577,-5.112,PI,.14)
   g.emit();f.emit()
}
export function primaryGrove(ctx){
   pavilion(ctx)
   chestnut(ctx)
   rehearsal(ctx)
   grounds(ctx)
   play(ctx)
}
