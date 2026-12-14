// Fifth Classroom. Five interlocking raked halls, not one low bar.
// The 5105 stack reaches 5305, with a short extra flight inside the
// landing. Every green wall has a separate winter skeleton round its sills.
import {
 shop,level,L,M,N,k,PI,Q,TAU,min,max,round,BOTH,cos,sin,abs,hypot,area,along,ring,port,row,
 slab,post,bead,box,skin,panel,top,ribbon,seams,parapet,roof,roofHatch,condensers,rails,
 steps,door,label,downlight,ash,limestone,putty,sand,slate,steel,grout,night,blue,
 alum,brass,ivory,chrome,tint,vary,zinc
} from './civilKit.js'
import {creeper} from './schoolVines.js'
import {gutter} from './civilGarden.js'

const sockle=0x866859,wall=0xa6533c,russet=0x904534,chestnut=0x754138,teak=0x523533
const buff=0xddc7a9,pale=0xe9dcc2,ochre=0xa17154,glass=0x516674,pitch=4.112
const sill=.526,westY=8.144,eaves=8.952,strongY=12.977,linkY=4.462
// The taught rooms differ by 1.26 degrees from the OSM enclosing rectangle.
const line=[[-24.17,25.17],[-12.11,25.17],[-12.11,28.09],[-1.6,28.09],[-1.6,12.78],
 [10.44,12.78],[10.44,-.75],[-2.76,-.75],[-2.76,-11.24],[6.12,-11.24],
 [6.12,-13.89],[13.94,-13.89],[13.94,-16.19],[20.05,-16.19],[21.82,-14.12],
 [25.73,-18.33],[23.21,-20.65],[23.21,-27.85],[3.45,-27.85],[3.45,-23.48],
 [-5.41,-23.48],[-5.41,-28.48],[-16.3,-28.48],[-16.3,-12.52],[-25.05,-12.52],
 [-25.05,.51],[-15.66,.51],[-15.66,12.82],[-24.17,12.82]]
const north=[[3.45,-11.24],[6.12,-11.24],[6.12,-13.89],[13.94,-13.89],[13.94,-16.19],
 [20.05,-16.19],[21.82,-14.12],[25.73,-18.33],[23.21,-20.65],[23.21,-27.85],
 [3.45,-27.85],[3.45,-23.48],[1.983,-21.961],[1.983,-12.84]]
const upper=[
 [[-24.17,25.17],[-12.11,25.17],[-10.592,23.494],[-10.592,14.354],[-12.11,12.816],[-24.17,12.816]],
 [[-7.581,12.78],[10.44,12.78],[10.44,-.75],[-7.581,-.75],[-9.131,.798],[-9.131,11.232]],
 [[-25.05,.51],[-12.876,.51],[-11.158,-1.209],[-11.158,-10.98],[-12.736,-12.52],[-25.05,-12.52]],
 [[-10.237,-12.521],[-1.064,-12.521],[.606,-14.191],[.606,-21.863],[-.997,-23.49],[-10.237,-23.49],[-11.774,-21.941],[-11.774,-14.032]]
]
function bay(g,x,y,w=4.282,count=4,opening=.074,h=2.086){
 const glassTone=vary(g,glass,.114)
 ribbon(g,x,y,.058,w,h,count,{casework:teak,bar:.117,division:.538,opening,glass:glassTone,brown:russet})
 slab(g,x,y+h-.019,.147,w+.338,.149,.356,buff)
 M(g,()=>{
   bead(g,x,y-.125,.129,w+.164,.147,.298,chestnut,k.brick)
   for(const s of BOTH)post(g,x+s*w*.5,y-.032,.096,.107,h+.093,.201,chestnut,k.brick)
   bead(g,x,y+h+.071,.171,w+.372,.067,.376,tint(pale,.916))
 })
 L(g,()=>bead(g,x,y-.064,.121,w+.218,.041,.319,tint(ochre,.89)))
}
function wing(g,vines,w,i){
 const f=i>=10&&i<=18?3:2
 const gap=[],palette=i%5===0?russet:wall
 panel(g,0,.012,0,w+.012,westY-.01,palette,k.brick)
 const wallLength=(x,W)=>{
   slab(g,x,.012,.022,W,.497,.171,sockle)
   M(g,()=>bead(g,x,.455,.041,W,.117,.214,tint(ochre,.977),k.stone))
 }
 const hr=(options={})=>{
   const {count=2,length=w-.833,shift=0,split=4,ratio=.872,nfloor=f,up=.912,stagger=false,y=pitch,small=false}=options
   const width=length/count
   for(let j=0;j<nfloor;j++){
      const a=sill+up+j*y
      row(count,width,(u,r)=>{
         const x=u+shift,Y=a+(stagger&&r===count-1?.19:0)
         const W=width*ratio,H=small?1.639:2.148
         bay(g,x,Y,W,split,.091,H)
         gap.push([x,Y,W,H])
      })
   }
 }
 if(![2,5,7,14].includes(i))wallLength(0,w+.024)
 if(i===2||i===7)return
 switch(i){
  case 0: // Blackboard end of room 5101
   hr({count:1,length:2.327,shift:3.296,split:2,ratio:.832,small:true,up:1.311})
   break
  case 1:case 3:case 19:case 20:case 24:case 26:
   if(i===3)hr({count:3,length:w-1.647,shift:0,split:2,ratio:.437,y:3.732})
   else if(w>3.061)hr({count:w>6?2:1,length:w-1.406,split:w>6?3:2,ratio:.776,y:3.699})
   break
  case 4:case 6:case 10:case 16:case 27:case 28:
   hr({count:2,ratio:.903,stagger:true})
   break
  case 5:{
    const X=.601
    for(let j=0;j<2;j++){
       const y=j?linkY:sill
       const x=X+1.471
       door(g,x,y,.087,2.58,2.432,{trim:teak,glass:0x445966})
       ribbon(g,x,y+2.425,.073,2.659,.757,2,{casework:teak,division:0,glass})
       gap.push([x,y,2.799,3.192])
       if(j===0)steps(g,x,0,3.07,y,3,.347,.563,.156,putty)
    }
    gap.push([0,3.349,6.417,4.633])
    hr({count:1,shift:-4.827,length:2.312,split:2,nfloor:1,up:1.42})
    for(const s of BOTH)wallLength(s*4.977,3.586)
    break
  }
  case 8:
   hr({count:2,length:w-.949,split:3,ratio:.804,y:3.763})
   break
  case 12:
   hr({count:1,length:w-1.36,split:3,ratio:.895})
   break
  case 14:
   for(let j=0;j<3;j++){
      const y=sill+j*pitch
      if(!j){
        door(g,0,y,.024,2.416,2.492,{trim:teak})
        gap.push([0,y,2.728,2.712])
        steps(g,0,0,2.908,sill,3,.312,.493,.124,apron)
      }else{
        const a=(j-.5)*pitch
        for(const s of BOTH){
          const x=s*.624
          ribbon(g,x,a+s*.529,.058,.973,1.561,1,{casework:teak,division:.575,opening:0})
          gap.push([x,a+s*.529,1.133,1.561])
        }
      }
   }
   break
  case 17:
   hr({count:3,ratio:.898,stagger:true})
   break
  case 22:
   hr({count:3,ratio:.694,split:3})
   break
  case 25:
   hr({count:1,ratio:.744,split:5})
   break
  default:
   if(w>4.587)hr({count:1,length:3.173,split:3,small:true})
 }
 // Concentrate the broad leaves around the moist recesses nearest the
 // glazed walk and the lush southwest corner. Keep the high corner clear.
 const m=[.686,.832,0,.731,.844,.596,.734,0,.593,.636,.476,.578,.501,.439,.251,
           .321,.441,.47,.542,.414,.588,.53,.687,.891,.769,.791,.954,.844,.843][i]
 const top=f===3?strongY:westY
 vines.cover(g,w-.119,.284,top-.218,gap,{name:i+831,depth:.167,grade:1.229,edge:.048,
    amount:(x,y)=>m*(1-.25*y/top)+.172*sin(y*.478+x*.646)})
}
const apron=0xbcae98
function masses(g){
 // Warm raised classrooms and a darker service spine. Keep a pale
 // continuous rim so the stepped plan still reads through the vines.
 roof(g,line,westY+.009,0x958878)
 const stone=[0xae9c83,0xb09c82,0xa9977e,0xa2927d]
 for(const [j,loop] of upper.entries()){
    ring(g,loop,(w,i)=>{
      panel(g,0,westY-.011,0,w+.025,eaves-westY+.013,wall,k.brick)
      slab(g,0,eaves-.419,-.069,w+.101,.417,.381,buff)
      M(g,()=>bead(g,0,eaves-.494,.031,w,.085,.152,tint(russet,.619),k.brick))
      parapet(g,w,eaves,.359,pale,{cap:putty})
    })
    roof(g,loop,eaves+.012,stone[j])
 }
 // North stair landing, lit from the south over 5203. This short raised
 // return is visible between the high hall and the adjacent pair.
 const head=[[-5.841,-11.242],[4.174,-11.242],[4.174,-23.482],[-5.841,-23.482]]
 roof(g,head,12.751,0x9e8e77)
 ring(g,head,(w,i)=>{
   if(i===1)return
   panel(g,0,westY,-.081,w,12.751-westY,russet,k.brick)
   if(i===0)bay(g,-.381,9.516,5.434,4,.046,2.341)
   else if(i===3)bay(g,.073,10.289,2.837,2,.023,1.571)
   parapet(g,w,12.738,.348,buff)
 })
 ring(g,north,(w,i)=>{
   const hidden=i===11||i===12||i===13
   if(!hidden)panel(g,0,westY-.033,-.005,w+.018,strongY-westY+.032,wall,k.brick)
   slab(g,0,strongY-.432,-.067,w+.062,.427,.384,buff)
   parapet(g,w,strongY,.518,pale,{cap:putty})
 })
 roof(g,north,strongY+.024,0xab9980)
 const extra=[1,2,3,7,19,20,21,22,26]
 for(const i of extra)port(g,line[i],line[i+1],w=>parapet(g,w,westY,.373,buff))
}
function porches(ctx,g,vines){
 // Full-height lantern above the south garden exit. Narrow facets meet
 // the two inturned shoulders of the stair. The door sits inside the glass.
 port(g,line[2],line[3],w=>{
   const x=-.569
   door(g,x,sill,.032,3.216,2.728,{trim:0xa09280,n:3,sash:0x81557f,glass:0x48646e})
   ribbon(g,x,sill+2.693,.031,3.216,.945,3,{casework:teak,division:0})
   const segments=[[x-2.941,.008],[x-1.937,.879],[x+1.937,.879],[x+2.941,.008]]
   ring(g,segments,(u,i)=>{
      ribbon(g,0,4.127,.017,u,3.882,i===1?4:1,{rows:3,casework:teak,jambs:1,glass:0x546f79,division:0,opening:0})
      post(g,u*.5,4.12,.021,.163,3.939,.194,teak,k.metal)
      bead(g,0,3.989,0,u+.076,.212,.359,buff)
      bead(g,0,7.894,0,u+.079,.312,.363,buff)
   },false)
   g.cap([segments],8.213,apron,k.stone)
   g.cap([segments],4.05,buff,k.stone)
   steps(g,x,0,4.718,sill,3,.317,1.047,.138,limestone)
   bead(g,x,sill+2.642,.153,3.343,.142,.211,alum,k.metal)
   for(const s of BOTH){
      post(g,x+s*1.679,sill,.104,.127,3.521,.218,buff)
      const u=x+s*3.01
      slab(g,u,.017,.169,.708,westY,.616,wall,k.brick)
      downlight(ctx,g,x+s*1.037,4.073,.516,.277,.127)
   }
   label(g,'第五教室楼',x+2.863,2.289,.487,1.471,.793)
   vines.cover(g,w-.373,.341,7.978,[[x,sill,5.856,7.584],[x+2.853,1.92,1.544,.844]],{amount:.918,depth:.162,grade:1.136})
 })
 // Main entrance at the elbow, two glazed doors in a charcoal frame,
 // purple waist bands and a shallow, suspended glazed canopy.
 port(g,line[7],line[8],w=>{
   const x=-.123
   const gaps=[]
   for(const s of BOTH){
      const u=x+s*1.43
      door(g,u,sill,.126,2.417,2.664,{trim:teak,glass:0x465f66,sash:0x614774})
      ribbon(g,u,sill+2.603,.104,2.416,.621,2,{division:0,opening:0,casework:teak})
      slab(g,x+s*2.914,.01,.158,.656,westY,.435,wall,k.brick)
      bay(g,x+s*1.429,5.031,2.409,2,.013,2.237)
      gaps.push([u,sill,2.859,6.902])
      downlight(ctx,g,u,3.861,1.209,.289,.131)
      g.beam([x+s*2.957,3.912,2.337],[x+s*2.957,4.884,.238],.042,steel,6,k.metal)
   }
   const n=6,p=1.077
   row(n,p,u=>top(g,x+u,3.899,1.381,p-.041,2.743,0x77969a,k.dark))
   row(n+1,p,v=>bead(g,x+v,3.789,1.386,.091,.151,2.786,steel,k.metal))
   bead(g,x,3.792,2.712,n*p+.148,.148,.149,steel,k.metal)
   bead(g,x,3.798,1.289,n*p+.164,.133,.118,steel,k.metal)
   steps(g,x,0,7.657,sill,3,.358,2.289,.132,apron)
   for(const s of BOTH)rails(g,x+3.682*s,sill,2.419,x+3.682*s,.154,3.446,2,steel,.789,.037)
   top(g,x,sill+.012,.931,4.194,1.212,0x4f4740,k.metal)
   gutter(g,x,3.561,11,0,.18)
   label(g,'第五教室楼',x+3.973,2.449,.081,1.506,.866)
   gaps.push([x+3.977,1.681,1.783,1.679])
   vines.cover(g,w-.231,.312,8.027,gaps,{amount:.739,depth:.161})
 })
}
export function fifth(ctx){
 const g=shop(ctx,425),vines=creeper(ctx)
 g.frame(0,0,-.022,()=>{
   ring(g,line,(w,i)=>wing(g,vines,w,i))
   masses(g)
   porches(ctx,g,vines)
   // Services follow the exposed spine between raised halls.
   for(const [x,z,n,a] of [[-14.111,-23.747,3,Q],[-7.911,-25.673,4,PI],[-14.13,5.379,4,Q],[-4.44,15.461,3,0]]){
      condensers(ctx,g,x,westY,z,n,a,.816)
   }
   roofHatch(g,-13.557,-.01+westY,-16.942,3.129,4.888,.937,ochre,putty,PI)
   roofHatch(g,-5.629,westY,20.194,6.147,2.334,1.172,wall,ash,0)
   M(g,()=>{
     for(const [x,y,z,n] of [[-22.81,eaves,-11.161,4],[-17.17,eaves,23.949,3],
        [19.11,strongY,-26.485,3],[-10.423,westY,4.915,3]]){
       row(n,.562,u=>{
         g.cyl(x+u,y,z,.101,.112,.667,steel,8,k.metal)
         g.cyl(x+u,y+.648,z,.221,.134,.174,alum,8,k.metal)
       })
     }
   })
 })
 g.emit()
 vines.finish()
}
// In the 2019 refit folding glass, roof louvres and a place to study were
// added on the bridge. Leave a pair of the doors stacked at each end.
export function studyWalk(ctx){
 const g=shop(ctx)
 port(g,[57.272,40.993],[75.641,42.223],w=>{
   const y=linkY,h=2.876,d=5.527,X=w/2,Z=d/2
   box(g,0,y-.517,0,w+.114,.526,d,pale)
   top(g,0,y+.021,0,w-.119,d-.161,0xb69c7b)
   for(const s of BOTH){
      const x=s*(X-1.293)
      for(const t of BOTH){
         post(g,x,.06,t*2.193,.536,y-.584,.537,pale)
         slab(g,x,0,t*2.193,.676,.351,.653,putty)
      }
      box(g,x,3.617,0,.677,.381,d-.437,sand)
      // Afternoon sun reaches the table through a partly folded panel.
      const a=s>0?0:PI
      g.frame(0,s*Z,a,()=>{
         box(g,0,y-.158,0,w+.019,.827,.298,buff)
         bead(g,0,y+.609,.012,w,.118,.349,pale)
         bead(g,0,y+.687,.027,w,.083,.269,teak,k.wood)
         bead(g,0,y+.041,.071,w,.123,.172,putty)
         for(let j=0;j<5;j++){
            const n=w/5,x=(j-2)*n
            post(g,x-n*.5,y+.641,.009,.128,h-.593,.154,teak,k.metal)
            if(j!==1&&j!==3){
               ribbon(g,x,y+.731,-.052,n-.127,h-.751,4,
                 {casework:teak,jambs:1,opening:0,division:0,glass:0x69848a})
               continue
            }
            const b=n*.24
            for(const t of BOTH)for(let i=0;i<2;i++){
               g.frame(x+t*(n/2-.137-.192*i),-.497,t*(i===0?.421:2.721)*PI,()=>{
                  panel(g,0,y+.779,.029,b,h-.789,0x678490,k.dark)
                  for(const p of BOTH)post(g,p*b*.5,y+.752,.032,.054,h-.75,.089,teak,k.metal)
               })
            }
            rails(g,x-n*.481,y+.644,.034,x+n*.481,y+.644,.034,3,alum,.424,.033,1)
         }
         post(g,X,y+.641,.009,.128,h-.593,.154,teak,k.metal)
         bead(g,0,y+h-.017,0,w+.03,.219,.214,steel,k.metal)
         L(g,()=>{
            row(6,w/6,u=>{
               const v=-.519
               slab(g,u,y+.779,v,w/6-.023,.107,.783,0xb0895d,k.wood)
               for(const t of BOTH)post(g,u+t*.911,y+.031,v,.095,.777,.348,night,k.metal)
               const r=-1.31
               slab(g,u,y+.51,r,.511,.085,.53,0x705243,k.wood)
               post(g,u,y+.025,r,.262,.509,.224,steel,k.metal)
               slab(g,u,y+.53,r-.277,.512,.423,.084,0xa26b4e,k.wood)
            })
         })
      })
   }
   row(5,w/5,u=>downlight(ctx,g,u,3.934,.238,.167,.142))
   // Three strips of roof. The north half of the blinds is drawn.
   const Y=y+h+.169
   top(g,0,Y-.037,0,w+.062,d+.059,0x7b9499,k.dark)
   for(const s of BOTH){
      bead(g,0,Y-.017,s*Z,w+.095,.131,.154,alum,k.metal)
      bead(g,0,Y-.022,s*Z*.374,w+.043,.102,.126,zinc,k.metal)
      box(g,s*X,Y-.051,0,.269,.174,d+.184,steel,k.metal)
   }
   row(11,w/10,u=>slab(g,u,Y-.011,0,.129,.171,d+.227,alum,k.metal))
   M(g,()=>{
     row(77,w/77,(u,i)=>{
        const pull=i<31||i>62
        const len=pull?d-.439:d*.379
        top(g,u,Y+.031,pull?0:-d*.271,.148,len,0xb9b9a7,k.metal)
     })
     row(5,w/5,u=>slab(g,u,Y-.219,0,.141,.148,d-.026,steel,k.metal))
   })
 })
 g.emit()
}



