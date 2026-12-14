// Yuyuan Building, A. On the long elevations the red brise-soleil is a
// deep outer structure. The real windows and blue-grey spandrels sit back
// behind it. The wedge's third edge is cut away to admit a semicircle.
import {
  shop,level,M,L,N,k,PI,TAU,Q,cos,sin,abs,min,max,round,hypot,atan2,list,row,BOTH,
  area,arc,along,ring,port,block,box,post,bead,slab,top,panel,skin,face,reveal,rect,
  tint,vary,blend,turn,board,seams,parapet,ribbon,downlight,door,rails,steps,
  label,glyphs,roof,roofHatch,condensers,lamp,relative,lerp,ink,night,steel,alum,
  chrome,zinc,grey,ash,grout,putty,sand,limestone,brass,blue,ivory,slate
} from './civilKit.js'
import {terracotta,oxide,apricot,brown,bronze,portals,slat,wallLamp} from './civilSixCraft.js'

const sTip=[-24.23,60.77],sShoulder=[24.69,14.69],eShoulder=[24.73,-9.49],eTip=[-24.13,-60.77]
const X=-24.17,Z=1.06,R=11.83
const fan=arc(X,Z,R,-Q,Q,24),rim=[sTip,sShoulder,eShoulder,eTip,...fan]
const terrace=2.041,ledge=5.824,height=24.953,topY=25.528
const dyes=[0x768f97,0x77919e,0x607f90,0x638096]
const enamel=0x8b9ba1,concrete=0xd7cabc

// The inner radius follows the open court. The daylight strip widens,
// bends and runs straight on the outside, as in the orthophotograph.
function skylight(g){
 const A=[[-16.23,-31.91],[6.42,-9.19],[6.18,1.086],[11.16,9.47],[-16.31,34.136]]
 const heights=[1.4,.69,1.1,.67,1.51],div=[13,5,4,14]
 const sections=[]
 for(let j=0;j<4;j++)for(let i=0;i<div[j]+(j===3);i++){
   const t=i/div[j],p=along(A[j],A[j+1],t),a=atan2(p[1]-Z,p[0]-X)
   const q=[X+20.84*cos(a),Z+20.84*sin(a)]
   const y=height+.416+lerp(heights[j],heights[j+1],t)
   const line=(u,dy=0)=>[lerp(p[0],q[0],u),lerp(y,height+3.084,u)+dy,lerp(p[1],q[1],u)]
   sections.push(line)
 }
 const last=sections.length-1
 const foot=p=>[p[0],height-.116,p[2]]
 const thick=(a,b,t,col)=>g.beam(a,b,t,col,4,k.metal)
 for(let i=0;i<last;i++){
   const f=sections[i],l=sections[i+1]
   const primary=[0,13,18,22].includes(i)
   for(const s of [0,1]){
     const p=f(s),q=l(s)
     g.quad(p,q,foot(q),foot(p),s?steel:slate,k.metal)
     thick(p,q,.133,s?alum:zinc)
     M(g,()=>thick(f(s,-.282),l(s,-.282),.065,0x46515b))
   }
   const c=blend(0x6e98a2,0x92acac,(sin(i*.383)+1)*.42)
   g.quad(f(0),l(0),l(1),f(1),vary(g,c,.057),k.dark)
   level(g,267,()=>{
     thick(f(0,.06),f(1,.06),primary?.114:.072,primary?chrome:0xc2c8be)
     for(const t of [.337,.672])thick(f(t,.046),l(t,.046),.039,0xb3c3c5)
   })
   L(g,()=>{
     for(const t of [.17,.506,.837]){
       const p=f(t,.025),q=l(t,.025)
       thick(p,q,.022,zinc)
     }
     const t=(i%3)*.336
     if(g.rand()<.326){
       const slide=(s,h)=>f(s,h).map((v,j)=>v*.849+l(s,h)[j]*.151)
       g.quad(f(t+.014,.016),slide(t+.014,.016),slide(t+.312,.016),f(t+.312,.016),0x87a4a7,k.glass)
     }
     for(const t of [0,1])thick(f(t,.111),f(t,.178),.061,chrome)
   })
 }
 for(const i of [0,last]){
   const d=sections[i],p=d(0),q=d(1)
   g.quad(p,q,foot(q),foot(p),steel,k.metal)
   thick(p,q,.146,alum)
   M(g,()=>{
     for(let j=0;j<4;j++)thick(d(j/4),foot(d(j/4)),.116,zinc)
   })
 }
}
function roofPlan(ctx,g){
 roof(g,rim,height,0xab9e8c,[],-.754,.832)
 ring(g,rim,(w,i)=>{
   const c=i>=4&&i<28?oxide:terracotta
   parapet(g,w,height-.056,topY-height+.056,c,{cap:0xccab91,d:.327,over:i>=4&&i<28?.094:.013})
 })
 skylight(g)
 // Maintenance recesses and roof services occupy the small gaps between
 // the continuous clerestory and the opaque perimeter.
 roofHatch(g,-18.47,height,18.58,5.71,5.17,1.36,0xad8a73,ash,-.214)
 roofHatch(g,-17.69,height,-16.81,6.429,5.24,1.732,0xb09781,ash,.287)
 roofHatch(g,18.327,height,3.684,5.421,8.618,1.102,0xaa8e79,putty,.013)
 condensers(ctx,g,-15.94,height,42.181,3,-.703,.914)
 condensers(ctx,g,-16.668,height,-41.84,4,.861,1.112)
 condensers(ctx,g,16.88,height,-6.04,3,Q,.93)
 for(const [x,z,a,w] of [[-11.23,34.31,-.735,11.5],[-10.72,-31.85,.785,15.42],[13.33,2.126,Q,10.4]]){
   g.frame(x,z,a,()=>{
      level(g,267,()=>{
        slab(g,0,height+.067,0,w,.436,.741,0x968b7e,k.metal)
        top(g,0,height+.514,0,w,.697,0xbdb19e,k.metal)
      })
      L(g,()=>row(round(w/1.61),1.54,u=>slab(g,u,height+.038,0,.059,.512,.773,zinc,k.metal)))
   })
 }
 for(const [x,z] of [[-21.868,54.13],[-22.358,-55.104],[22.886,12.54],[23.28,-7.097]]){
   level(g,146,()=>{
     g.cyl(x,height,z,.168,.159,.391,grey,6,k.metal)
     g.cyl(x,height+.371,z,.046,.017,1.329,chrome,6,k.metal)
   })
 }
}
function sillBlade(g,x,y,z,w,h,d,col=terracotta){
 box(g,x,y,z,w,h,d,col,k.wall)
 M(g,()=>{
   bead(g,x,y+h-.038,z+.011,w+.023,.055,d+.032,tint(col,1.123),k.metal)
   panel(g,x,y+.036,z+d*.5+.006,w-.042,.046,tint(col,.856))
   if(h>1.218)skin(g,x,y+h*.495,z+d*.5+.011,w-.047,.021,tint(col,.868),k.wall)
 })
 L(g,()=>row(max(1,round(w/2.615)-1),2.573,u=>skin(g,x+u,y+.05,z+d*.5+.009,.025,h-.114,tint(col,.849),k.wall)))
}
function sunshade(g,u,length,s){
 const x=u+s*1.719
 board(g,u,0,.018,length,topY-.541,terracotta,{step:1.074,width:2.588})
 const w=length*.54
 const dx=u+s*(length/2-w/2-.068)
 panel(g,dx,2.69,.056,w-.139,18.601,oxide)
 for(let j=0;j<8;j++){
   const y=2.232+j*2.647
   if(j!==7)ribbon(g,dx,y+.781,.085,w-.29,1.623,4,{casework:brown,glass:0x4b6069,opening:0,division:0})
   sillBlade(g,x,y,.791,length*.684,1.132,1.539,j%2?terracotta:0xc46b50)
   M(g,()=>row(3,length*.211,v=>{
     post(g,x+v,y+.776,.891,.131,.671,.823,oxide,k.wall)
     slab(g,x+v,y+.317,.369,.205,.451,.85,tint(oxide,1.21),k.wall)
   }))
 }
}
function classroom(g,w,x,i){
 const p=w-.43,portion=p*.364
 const D=-1.078
 for(let j=0;j<3;j++){
   const y=7.294+4.144*j
   const paint=dyes[(j+2*i)%4]
   // Recessed central screen, with a deep angled terracotta cheek at
   // either end. The grey-blue spandrels belong to the glass structure.
   for(const s of BOTH){
     const u=x+s*(p-portion)*.5
     panel(g,u,y,D,portion+.054,4.212,vary(g,enamel,.064),k.metal)
     ribbon(g,u,y+.373,D+.051,portion-.079,2.96,3,{glass:paint,casework:0x514342,opening:.482,division:.735})
     M(g,()=>{
       for(const dy of [.213,3.551])bead(g,u,y+dy,D+.072,portion-.011,.081,.176,alum,k.metal)
       row(2,portion/3,v=>post(g,u+v,y,D+.094,.061,4.14,.153,zinc,k.metal))
       slat(g,u,y+2.677,D+.401,portion+.038,.776,3,0xbac1bb)
     })
   }
   const inner=p-portion*2
   board(g,x,y,-.684,inner+.045,4.191,terracotta)
   for(const s of BOTH){
     const u=x+inner*.5*s
     g.quad([u,y,-.694],[u+s*.389,y,D-.082],[u+s*.389,y+4.171,D-.082],[u,y+4.171,-.694],0xa55441,k.wall)
     M(g,()=>slab(g,u,y+.026,-.668,.127,4.098,.146,apricot,k.wall))
   }
 }
 // Back wall of the loggia, seen through the open top slots.
 ribbon(g,x,19.631,D-.091,p,4.771,4,{glass:0x718e97,casework:brown,division:.643})
 M(g,()=>rails(g,x-p/2,20.311,-.401,x+p/2,20.311,-.401,6,steel,.798,.027,1))
}
function flank(ctx,g,w,s){
 const side=21.37,end=9.269
 const u=t=>(t-w*.5)*s
 const pitch=(w-side-end)/3
 // A dark inner plane closes the wedge. It is nearly two metres behind
 // the leading edge of the beams and stays below the parapet.
 panel(g,0,0,-1.352,w,height,night)
 g.flat(0,height-.038,-.796,w,1.724,oxide,0,k.wall)
 for(const sign of BOTH)g.frame(sign*(w/2-.018),-.664,-sign*Q,()=>panel(g,0,0,0,1.341,height,sign===-s?terracotta:oxide))
 sunshade(g,u(side*.5),side,s)
 const d=w-side-end
 row(3,pitch,(q,i)=>classroom(g,pitch,u(side+d*.5)+q,i))
 // Silver round posts under the classroom wall meet a sloping lawn.
 const n=6
 row(n,d/n,(dx,i)=>{
   const x=u(side+d/2)+dx
   panel(g,x,.034,-.969,d/n+.018,5.861,0x686365)
   if(i===2||i===5){
      ribbon(g,x,3.198,-.868,d/n-.19,2.361,4,{casework:steel,opening:0})
      door(g,x,.551,-.843,3.614,2.656,{n:4,trim:ink})
      steps(g,x,.031,3.921,.531,3,.312,.204,.119,ash)
      downlight(ctx,g,x,5.832,-.363,.446)
   }else{
      ribbon(g,x,.429,-.861,d/n-.102,5.128,4,{glass:0x4f6469,casework:brown,division:.586})
   }
   M(g,()=>{
     g.cyl(x,.038,-.347,.239,.236,5.836,0xa1a29b,9,k.metal)
     slab(g,x,.128,.144,.414,1.624,.756,0xada89a)
   })
 })
 // The upper ribbon remains open. A long reveal separates its horizontal
 // slots from the three full-height window recesses below them.
 for(const [y,h,t] of [[5.814,1.673,1.473],[19.422,1.249,1.572],[22.937,2.016,1.512]]){
   sillBlade(g,u((w+side-end)*.5),y,-.028,d+.063,h,t)
 }
 const columnX=i=>u(side+i*pitch)
 for(let i=0;i<=3;i++){
   const x=columnX(i)
   box(g,x,7.161,-.28,.694,12.297,2.27,terracotta,k.wall)
   M(g,()=>{
     for(const s of BOTH)post(g,x+.31*s,7.323,.812,.059,12.064,.141,tint(terracotta,1.139),k.wall)
     seams(g,x,7.368,.867,.664,12.036,terracotta,{vertical:false})
   })
 }
 row(6,d/6,dx=>post(g,u(side+d/2)+dx,20.531,-.201,.36,2.541,1.749,terracotta,k.wall))
 // The east and south bands turn the corner and continue over the door.
 const uEnd=u(w-end*.5)
 panel(g,uEnd,0,-.463,end+.02,height,brown)
 ribbon(g,uEnd,.544,-.394,end-.036,5.571,6,{style:'curtain',casework:steel})
 for(let j=0;j<4;j++){
   const y=ledge+j*4.167
   ribbon(g,uEnd,y+.849,-.328,end-.041,3.437,5,{glass:0x6a858f,casework:steel,opening:.19})
   sillBlade(g,uEnd+.051*s,y,-.132,end+.189,1.594,.96)
   M(g,()=>slat(g,uEnd,y+3.913,.125,end-.084,.854,4,0xbcbeb4))
 }
 sillBlade(g,uEnd+.061*s,22.317,-.149,end+.174,2.638,.981)
 const mid=u(side+1.565*pitch)
 M(g,()=>{
   for(const sign of BOTH)g.frame(mid+sign*.183*d,.143,0,()=>rails(g,-d*.171,.551,0,d*.171,.551,0,8,alum,.767,.033,1))
   for(const x of [u(side+.078),u(w-end-.024)])g.cyl(x,0,.461,.342,.312,5.84,concrete,9,k.stone)
 })
}
function outerCorner(g,w,s){
 const middle=9.041,rest=(w-middle)/2,x=s*(middle+rest)*.5
 panel(g,x,0,-.483,rest+.139,height,brown)
 ribbon(g,x,terrace,-.397,rest+.083,ledge-terrace+.111,4,{casework:steel,style:'curtain',glass:0x60808a})
 for(let j=0;j<4;j++){
   const y=ledge+j*4.167
   ribbon(g,x,y+1.324,-.272,rest+.042,3.054,4,{casework:steel,glass:0x607d87,opening:.031})
   sillBlade(g,x+s*.061,y,-.016,rest+.267,1.594,.741)
   M(g,()=>slat(g,x,y+3.98,.273,rest-.049,1.061,5,0xcbc9c3))
 }
 sillBlade(g,x+s*.061,22.326,-.031,rest+.266,2.627,.771)
}
function foyer(ctx,g,w){
 for(const s of BOTH)outerCorner(g,w,s)
 const face=9.195
 board(g,0,ledge,.412,face,height-ledge,terracotta,{step:1.028,width:2.306,fade:.147})
 box(g,0,ledge,-.46,face-.021,height-ledge-.038,1.72,oxide,k.wall)
 M(g,()=>{
   glyphs(g,'第六教学楼',2.351,6.861,.478,4.341,.967,brass)
   glyphs(g,'裕元楼',2.348,6.248,.473,1.671,.429,0xd4ae7a)
 })
 panel(g,0,.009,-1.681,face,ledge,0x413f41,k.wall)
 ribbon(g,0,terrace+2.816,-1.563,face-.031,.991,6,{style:'curtain',casework:steel})
 door(g,0,terrace,-1.484,face-.132,2.838,{n:8,trim:steel,light:true})
 for(const s of BOTH){
    const u=s*face*.5
    g.frame(u,-.927,-s*Q,()=>ribbon(g,0,terrace,0,1.222,ledge-terrace,1,{casework:steel,opening:0}))
    g.cyl(s*3.483,terrace,-.37,.497,.489,ledge-terrace+.03,chrome,16,k.metal)
    L(g,()=>{
      for(const y of [.024,1.041,2.418,3.746])g.cyl(s*3.483,terrace+y,-.37,.501,.5,.024,zinc,16,k.metal)
      slab(g,s*3.482,terrace,-.37,1.017,.042,1.022,steel,k.metal)
    })
 }
 box(g,0,ledge-.064,-.602,face,.148,2.195,0xc9b396,k.metal)
 row(5,1.431,(x,i)=>downlight(ctx,g,x,ledge-.066,-.388,i%2?.391:0,.197))
 g.flat(0,terrace+.016,-.726,6.319,1.531,0x434043,0,k.metal)
 L(g,()=>{
   row(10,.573,u=>top(g,u,terrace+.022,-.659,.227,1.363,0x5f5a55,k.metal))
   const x=-2.878,z=.109
   g.cyl(x,terrace,z,.319,.311,.069,bronze,12,k.gold)
   g.cyl(x,terrace+.038,z,.039,.039,.931,brass,8,k.gold)
   block(g,x,terrace+.923,z,.744,.507,.119,0xd2ad62,.031,k.gold)
   skin(g,x,terrace+.985,z+.067,.664,.381,ivory,k.stone)
   row(4,.049,v=>skin(g,x,terrace+1.184+v,z+.079,.541,.011,grey,k.wall))
 })
 const landing=3.156,run=.422,n=13,d=run*n
 steps(g,0,-1.69,w-.018,terrace,n,run,landing+1.69,.125,0xccad90)
 // The pale deck has two changes of grain at the top of the flight.
 M(g,()=>{
   row(17,w/17,(x,i)=>{
     for(let j=0;j<4;j++)top(g,x,terrace+.008,-1.618+1.183*(j+.5),w/17-.023,1.166,vary(g,0xc4b399,.058))
     if(i===0||i===16)slab(g,x,.072,landing+d*.5,w/17,.124,d+.082,0xab937e)
   })
   for(const s of BOTH){
     const x=s*(w*.5-.256),u=s*9.731
     rails(g,x,terrace,-.238,x,terrace,landing,4,alum,.966,.036,2)
     rails(g,x,terrace,landing,u,terrace,landing,2,alum,.964,.036,2)
     for(const p of [x,u]){
       rails(g,p,terrace,landing,p,.196,landing+d,5,chrome,.937,.039,2)
       rails(g,p,.192,landing+d,p,.151,landing+d+.419,1,chrome,.937,.039,1)
     }
   }
 })
}
function aisle(ctx,g,p,q,isSouth){
 port(g,p,q,w=>{
   const s=isSouth?1:-1
   const tail=11.142,slot=w-tail
   const x=s*(w-tail)*.5,u=-s*tail*.5
   board(g,x,.016,0,tail+.037,height-.016,terracotta,{width:2.263,step:1.072})
   // Four tiny square stair lights at each landing are one of the few
   // openings in the thick end wall.
   for(let j=0;j<4;j++){
     const y=7.408+4.173*j
     for(const a of BOTH)for(const b of BOTH){
       const v=x+s*.481+a*.491
       const Y=y+b*.482
       panel(g,v,Y,.029,.562,.564,ink,k.dark)
       L(g,()=>{
         post(g,v-.264,Y,.073,.046,.584,.096,oxide,k.wall)
         bead(g,v,Y-.026,.086,.578,.069,.111,0xb47659,k.wall)
       })
     }
   }
   level(g,267,()=>glyphs(g,'A区',x+s*2.541,5.631,.056,2.376,1.323,0xe3d9c6))
   board(g,u,.02,-.158,slot,height-.026,terracotta)
   portals(ctx,g,u-s*1.329,.082,-.086,slot-3.146,isSouth?'第六教学楼':'',1.094)
   row(4,4.171,(y,j)=>{
     const v=7.191+j*4.189
     const width=slot-2.13,px=width/3
     row(3,px,(dx,i)=>{
       const q=u+dx
       ribbon(g,q,v,-.113,px-.813,2.843,5,{casework:brown,glass:0x567c83,opening:.19})
       M(g,()=>{
         slat(g,q,v+2.181,.363,px-.576,.748,4,0xc8c8bd)
         bead(g,q,v-.121,-.031,px-.629,.129,.393,oxide,k.wall)
         post(g,q-px*.5,v-.711,.076,.584,4.203,.504,terracotta,k.wall)
       })
     })
   })
 })
}
function court(ctx,g){
 // A sunken centre read by relative height. The paving of the diagonal
 // cycleway remains at survey grade. The galleries stand on a higher plinth.
 ring(g,fan,(w,i)=>{
   board(g,0,.025,-.027,w+.043,height-.017,0xb9664e,{vertical:false,step:1.073})
   if(i===0||i===23)return
   if(i===11||i===12){
     door(g,0,.918,.025,w-.041,2.69,{trim:brown})
     downlight(ctx,g,0,3.682,.245,i===12?.532:0)
   }else{
     ribbon(g,0,.998,.022,w-.139,2.482,1,{casework:brown,opening:0})
   }
   for(let j=0;j<5;j++){
     const y=3.802+j*4.154
     ribbon(g,0,y,.054,w+.012,2.616,1,{glass:dyes[(i+j)%4],casework:brown,opening:.173})
     M(g,()=>bead(g,0,y-.127,.171,w+.086,.176,.389,0xbf9e86,k.wall))
   }
   if(i%4===0)post(g,w*.5,0,.172,.364,height-.218,.462,terracotta,k.wall)
 },false)
 const inner=(r,z=Z)=>arc(X,z,r,-Q,Q,24)
 for(let i=0;i<6;i++){
   const outR=R-.118-.32*i,inR=outR-.338,y=.912-.132*i
   g.slab([[...inner(outR),...inner(inR).reverse()]],.057,y-.057,0xb7a18b,k.stone)
   M(g,()=>g.cap([[...inner(outR),...inner(inR+.012).reverse()]],y+.013,tint(limestone,.96+i*.013),k.stone))
 }
 const pad=inner(9.847)
 g.slab([pad],.052,.083,0xbcad98,k.pave)
 for(const s of BOTH){
   const P=a=>[X+9.844*cos(a),Z+9.844*sin(a)]
   const p=P(s*.403),q=P(s*1.035)
   M(g,()=>rails(g,p[0],.264,p[1],q[0],.264,q[1],4,alum,.862,.034,2))
 }
}
export function sixA(ctx){
 const g=shop(ctx,426)
 // Separate bounds allow the glazing and the equipment on one long wall
 // to leave the frame independently when reading the door plaque.
 roofPlan(ctx,g);g.emit()
 port(g,sTip,sShoulder,w=>flank(ctx,g,w,1));g.emit()
 port(g,eShoulder,eTip,w=>flank(ctx,g,w,-1));g.emit()
 port(g,sShoulder,eShoulder,w=>foyer(ctx,g,w));g.emit()
 aisle(ctx,g,eTip,fan[0],false)
 aisle(ctx,g,fan.at(-1),sTip,true)
 court(ctx,g)
 g.emit()
}

