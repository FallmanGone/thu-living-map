// A reading court shaded by mature trees and a bronze miniature of the
// old gate. The book rooms sit behind white columns on two sides.
import {
  plate,paving,grass,box,post,PI,Q,TAU,BOTH,F,level,arch,row,segment,line,dot,flatRoof,plumbing,
  lamp,vary,pick,sin,cos,STONE,WOOD,IRON,brick,boundary,gardenAt,tree,settee,bikeStop
} from './westfieldKit.js'
import {
  schoolLot,air,classDoor,casement,slate,ivory,stucco,oxide,lead,clay,cordovan,top,floorY,railing,
  ventCap,courses,rooms,nameBrick,balcony,perimeter
} from './westfieldPrimaryKit.js'
import {plaza} from './westfieldModern.js'
import {stamp,cast} from './westfieldBronze.js'

const ash=0x999288,cap=0xb7b9ae,coping=0xb3a999,clinker=0x8d6653,corn=0xd0aa48
const gravel=0xd6caba,soil=0x705b48
const green=0x617957,copper=0x9d5c3f
const wood=0x915c3e,teal=0x448074,sky=0x658caa,leaf=0x789b43
const patina=0x52877e,gilt=0x8eaa84

function table(g){
   // The lime children's reading tables are a distinctive strip of
   // colour below the white gallery.
   const c=0x93a746,h=.591
   level(g,184,()=>{
      box(g,0,h,.0,.919,.113,.672,c,WOOD)
      for(const s of BOTH){
         for(const t of BOTH)post(g,s*.371,.0,t*.243,.095,h,.084,green,WOOD)
         const X=s*.716
         box(g,X,.297,.0,.44,.097,.452,leaf,WOOD)
         box(g,X+s*.203,.329,.0,.084,.381,.347,c,WOOD)
         for(const t of BOTH)post(g,X,.0,t*.162,.223,.313,.081,teal,WOOD)
      }
   })
}
function bookBoards(ctx,g,x,y,z){
   const c=pick(g.rand,[sky,corn,0x6f9987,0xc98776])
   F(g,x,y,z,.633,2.242,ivory,STONE)
   F(g,x,y+1.942,z+.012,.627,.238,c,STONE)
   level(g,105,()=>{
      for(let j=0;j<5;j++){
         const v=y+.124+j*.357
         F(g,x-.098,v,z+.031,.292,.225,vary(g,c,.277),STONE)
         row(3,.062,u=>F(g,x+.183,v+u+.077,z+.034,.147,.027,slate,STONE))
      }
   })
}
function gallery(ctx,g,L,N){
   const D=2.188
   balcony(ctx,g,L,2,D,L/N,cordovan,N)
   row(N,L/N,(u,i)=>{
      if(i%4===2){
         classDoor(ctx,g,u,floorY,.027,leaf)
         classDoor(ctx,g,u,top(1),.031,oxide)
      }else{
         for(const y of [floorY,top(1)])casement(ctx,g,u,y+.811,.046,3)
      }
      if(i%3===1)ctx.repeat('library reading table',table,g,u,floorY,D-.684,.0)
      if(i%4===0)lamp(ctx,g,u,3.393,1.473,.434)
   })
   const t=(L-.398)/N
   row(N-1,t,(x,i)=>{
      if(i%3)bookBoards(ctx,g,x,.458,D+.041)
   })
   level(g,105,()=>{
      for(const v of [2.319,5.882]){
         F(g,L/2-.909,v,.154,.741,.623,teal,WOOD)
         F(g,L/2-.909,v+.216,.163,.619,.167,ivory,WOOD)
      }
   })
}
function bronzeGate(g){
   // The surrounding stream is cut into the bronze. On its crown
   // stands a tiny model with three open arches.
   const alloy=0x66958a,lip=0x5d756b
   box(g,.0,.141,.0,3.104,.099,2.774,0x433f37)
   cast(g,teal,[[.0,.237,.0,1.113,1.073],[.0,.304,.0,1.351,1.186],[.0,.539,.0,1.503,1.432],
      [.0,.938,.0,1.443,1.39],[.0,1.144,.0,1.236,1.187],[.0,1.187,.0,.562,.562]],22,.068)
   for(let i=0;i<13;i++)g.frame(0,0,i*TAU/13,()=>{
      let last
      for(let j=0;j<13;j++){
         const u=j/12,t=u*TAU*1.096,r=.043+.289*u
         const p=[r*cos(t),.763+r*sin(t),1.413+sin(PI*u)*.096]
         if(last)segment(g,last,p,.06,i%3?lip:gilt)
         last=p
      }
   })
   for(let i=0;i<3;i++){
      const x=(i-1)*.346,h=i===1?.518:.307,r=i===1?.136:.083
      for(const s of BOTH)post(g,x+s*(r+.044),1.166,.0,.092,h,.204,alloy)
      arch(g,x,1.179+h,.097,r,r,.081,.197,patina,IRON,7)
      box(g,x,1.177+h+r,.0,r*2+.21,.114,.244,alloy,IRON)
      box(g,x,1.276+h+r,.0,r*2+.27,.051,.306,teal,IRON)
   }
   stamp(g,.0,.142,1.973,'清源')
}
function circularBench(g,r=1.639,treePit=.951){
   g.cyl(.0,.118,.0,treePit+.099,treePit+.073,.211,coping,16,STONE)
   g.cyl(.0,.316,.0,treePit,treePit,.032,soil,16,grass)
   const n=24
   for(let j=0;j<n;j++){
      const a=j*TAU/n
      g.frame(.0,.0,a,()=>{
         const t=TAU*(r+treePit)/2/n
         if(j%4===1)post(g,.0,.134,(r+treePit)*.5,.082,.353,.292,metal)
         box(g,.0,.476,(r+treePit)*.5,t-.017,.131,r-treePit,vary(g,clinker,.149),WOOD)
         if(j>2&&j<17)box(g,.0,.587,treePit,t-.081,.286,.129,wood,WOOD)
      })
   }
}
const metal=0x62544d
function yard(ctx,g,f){
   const X=-1.826,Z=-.724
   g.frame(X,Z,Q,()=>level(g,184,()=>bronzeGate(g)))
   plaza(f,-.736,-1.078,40.699,15.182,0xa39887,.128,1.688)
   for(const z of [-6.161,4.285])plate(f,-.718,z,39.016,.273,clinker,paving,.145)
   for(const [x,z,r] of [[-15.717,-5.183,1.439],[-16.032,3.643,1.421],[8.174,-4.778,1.61],[10.751,3.047,1.424]]){
      tree(ctx,g,x,z,8.931+g.rand()*2.337,'plane',0,.269)
      if(x<0&&z>0){
         box(g,x,.138,z,2.8,.221,2.88,coping)
         plate(f,x,z,2.511,2.55,soil,paving,.371)
         for(const s of BOTH)box(g,x,.369,z+s*1.261,3.419,.183,.471,clinker,WOOD)
      }else g.frame(x,z,-.332,()=>circularBench(g,r))
      if(x>0)gardenAt(ctx,g,x+.517,z,.477,5,.35)
   }
   for(const x of [-8.216,12.766])settee(ctx,g,x,-4.231,.041,.147)
   // Small painted boards and framed drawings hang at eye level.
   g.frame(16.89,-.976,Q,()=>{
      row(6,1.918,(u,i)=>{
         const c=pick(g.rand,[sky,leaf,copper,ash])
         F(g,u,.961,.089,1.38,1.859,ivory,STONE)
         F(g,u,1.042,.107,1.208,1.685,c,STONE)
         level(g,105,()=>{
            for(const s of BOTH)F(g,u+.319*s,1.396,.139,.226,1.075,gravel,STONE)
            dot(g,u,1.92,.133,.296,0xeee4d4,6,STONE)
         })
      })
      railing(g,.0,top(1),.118,14.97,cordovan)
   })
}
function library(ctx){
   const {b,g,f,emit}=schoolLot(ctx,193,'Dingxiang')
   const p=b.rings[0].map(([x,z],j)=>[x,z+(j===1||j===2?2.152:j===3||j===4?-2.14:0)])
   const Y=top(2)
   for(const what of ['skipTree','skipGrass'])boundary(ctx,b,-22.376,-18.571,21.873,18.938,what)
   g.cap([p],Y,0xa4a99d,STONE)
   perimeter(g,p,(j,W)=>{
      F(g,.0,.054,.0,W,Y-.053,clay,brick)
      if(j===1||j===3)gallery(ctx,g,W,j===1?7:8)
      else if(j===2){
         courses(g,W,2)
         rooms(ctx,g,W,1,{style:2,base:top(1),count:5})
      }else{
         courses(g,W,2)
         if(j===0){
            nameBrick(g,'丁香书苑',3.702,5.787,.058,.426)
            classDoor(ctx,g,-1.864,top(1),.027)
            casement(ctx,g,-1.864,1.181,.027,2)
         }else if(j!==4)rooms(ctx,g,W,2,{style:j===7?2:1,pitch:j===7?3.996:4.293,door:j===7?3:-1,coolers:4})
      }
   })
   for(const z of [-14.423,14.211]){
      flatRoof(g,z<0?.037:2.41,Y+.016,z,z<0?42.261:37.214,7.27,0x939c8f)
      row(6,5.274,x=>ventCap(ctx,g,x,z+Math.sign(z)*1.847,Y+.016),2.784)
   }
   for(const s of BOTH)for(const j of [0,1]){
      box(g,j?12.436:-11.213,Y+.057,s*13.142,5.132,.257,2.382,cap)
      box(g,j?12.436:-11.213,Y+.293,s*13.142,5.219,.114,2.449,ivory)
      F(g,j?12.436:-11.213,Y+.117,s*13.142+1.21,4.721,.142,slate,IRON)
   }
   yard(ctx,g,f)
   emit()
}
function motto(g){
   const W=30.958,Y=8.312
   // Thin vertical blades are backed by paired diagonal stays.
   for(const y of [Y,Y+.851,Y+1.761])box(g,.0,y,-.188,W,.127,.144,oxide,IRON)
   row(16,W/15,(x,i)=>{
      post(g,x,Y-.314,-.153,.094,2.173,.119,cordovan)
      if(i%2)segment(g,[x,Y+.523,-.216],[x+.679,Y-.758,-1.493],.111,lead)
      if(i&&i%2)line(g,x-W/15,Y,x,Y+1.767,-.191,.084,.106,cordovan,IRON)
   })
   level(g,184,()=>row(107,W/106,x=>F(g,x,Y,.061,.092,1.798,cordovan,IRON)))
   row(8,2.666,(x,i)=>{
      const letter='立人为本成志于学'[i]
      g.sign(letter,x+.028,Y+.881,.119,1.173,1.144,lead)
      g.sign(letter,x,Y+.913,.155,1.173,1.144,stucco)
   },0)
}
function offices(ctx){
   const {g,b,f,emit}=schoolLot(ctx,203,'Boya')
   const Y=top(2),p=b.rings[0]
   g.cap([p],Y,0x938e83,STONE)
   perimeter(g,p,(j,W)=>{
      F(g,.0,.065,.0,W,Y-.064,clay,brick)
      courses(g,W,2)
      if(j===6){
         const n=10
         row(n,3.217,x=>{
            for(const y of [1.213,4.812])casement(ctx,g,x,y,.044,1)
         })
         for(const x of [-15.981,-12.097,-10.834,-6.946,-3.749,-2.574,.733,4.122,5.363,11.413]){
            air(ctx,g,x,3.616,.171)
         }
         for(const x of [-8.037,8.031])plumbing(g,x,.153,.142,Y)
         nameBrick(g,'博雅楼',-15.937,6.114,.063,.416)
         motto(g)
      }else if(j===4){
         classDoor(ctx,g,.0,top(1),.041)
         classDoor(ctx,g,.0,floorY,.029)
      }else if(j<4)rooms(ctx,g,W,2,{style:1,pitch:3.933,door:j===3?2:-1})
   })
   for(const x of [-13.673,-9.158,-4.643,.115,4.433,8.948,13.463])ventCap(ctx,g,x,-2.692,Y)
   bikeStop(ctx,g,-17.264,.132,11,Q,.137)
   plaza(f,-1.627,-9.388,29.768,2.617,0xb5a891,.113,1.363)
   for(const what of ['skipTree','skipGrass'])boundary(ctx,b,-18.865,-10.11,16.781,8.363,what)
   emit()
}
export function primaryBooks(ctx){
   library(ctx)
   offices(ctx)
}
