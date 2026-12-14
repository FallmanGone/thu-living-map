// 176 • 建华楼. The north front belongs to the classroom building. Its
// window heads are segments of a circle, with a taller arch set back in
// the stair hall and a delicate cable wall in front of it.
import {
  atelier,PI,Q,BOTH,row,k,tint,vary,M,L,box,bead,skin,slab,post,top,area,face,reveal,rect,opening,
  arch,bow,segment,roof,coping,ribbon,foyer,downlight,roofHatch,alum,duct
} from './sceneEastKit.js'
import {skylight} from './sceneEastLanterns.js'
import {courses} from './sceneEastPanels.js'
import {xlab,eastArm,walkBridge} from './sceneEastXLab.js'
const burnt=0xb45138,terracotta=0xc36244,shadow=0x773323,revealColor=0x813f32,
 casing=0x423e42,bronze=0x825e46,vermilion=0x912e25,pale=0xd6ccc1,glass=0x527c92,
 gold=0xe7c792,sun=0xbc9c69,pitch=6.918,facade=79.52,high=23.611,low=13.829
function name(g,text,x,y,z,w,h){
 for(const s of [0,1])g.sign(text,x+.037*(1-s),y-.057*(1-s),z+s*.067,w,h,s?gold:0x492619)
}
function crown(x,y,w,rise,n=14){
 const r=(w*w*.25+rise*rise)/(2*rise),a=Math.acos(w/(2*r))
 return {rim:bow(x,y+rise-r,r,r,n,a,PI-a),r,a}
}
function tallLights(g,x,w){
 const h=high,b=.924,m=10.692,j=12.131,t=21.576
 const rise=1.275,s=t-rise
 const {rim,r,a}=crown(x,s,w,rise)
 const window=[[x-w*.5,j],[x+w*.5,j],...rim]
 const c=vary(g,burnt,.046),d=.66
 const panel=rect(x,b,w,m-b)
 face(g,rect(x,.032,pitch,h-.034),[panel,window],0,c,k.wall)
 for(const opening of [window,panel])reveal(g,opening,0,d,revealColor,k.wall)
 for(const [y,H] of [[b,m-b],[j,t-j]]){
   ribbon(g,x,y,-d,w,H,4,{rows:2,casework:casing,glass,division:.624,jambs:2,opening:0})
   bead(g,x,y-.046,-d*.495,w+.038,.053,d+.061,casing,k.metal)
   for(const v of BOTH){
     const t=x+v*(w*.5-.065)
     post(g,t,y,-.448,.108,y===j?s-j:H,.316,casing,k.metal)
   }
   M(g,()=>row(3,w*.25,u=>post(g,x+u,y,-.57,.086,H,.151,casing,k.metal)))
   M(g,()=>row(4,H*.231,v=>skin(g,x,y+H*.512+v,-.546,w,.093,casing,k.metal)))
 }
 M(g,()=>{
    arch(g,x,t-r,.046,r,r,.073,.381,0xce7352,k.wall,14,a,PI-a)
    arch(g,x,t-r,-.38,r-.154,r-.154,.164,.232,casing,k.metal,14,a,PI-a)
    for(const s of BOTH){
       const u=x+s*(w*.25+pitch*.25),b=(pitch-w)*.5
       row(22,h/23,v=>skin(g,u,h*.5+v,.011,b,.023,shadow,k.wall))
       L(g,()=>row(3,b/4,v=>skin(g,u+v,.035,.016,.022,h-.104,tint(c,.768),k.wall)))
    }
    for(const [p,l] of [[.049,b-.054],[m,j-m],[t+.074,h-t-.094]]){
      courses(g,x,p,0,w,l,c,1.019,.318,.029)
    }
 })
}
function landingHall(ctx,g){
 const w=18.47,topY=21.641,soffit=3.832,spring=12.36,r=4.788
 const D=-.911
 // The lower pane sits behind the stone arch and two flights of stairs.
 // In front of them a separate cable grid picks up the sky.
 reveal(g,rect(0,.132,w,topY-.155),0,1.248,revealColor,k.wall)
 ribbon(g,0,soffit,-1.173,w,topY-soffit,11,{rows:4,casework:0x456070,glass:0x52748a,division:0,jambs:0,opening:0})
 for(const s of BOTH){
   post(g,s*(r+.293),soffit,D,.593,spring-soffit,.426,0xb4c1c2,k.metal)
   for(let i=0;i<3;i++){
      const u=s*6.98
      skin(g,u,7.466+i*5.496,D,4.531,1.028,0x738a8e,k.dark)
      M(g,()=>skin(g,u,7.27+i*5.496,D+.028,4.547,.13,0x354752,k.metal))
   }
   segment(g,[0,6.507,-.786],[s*4.624,8.617,-.786],.43,0x37424a,k.metal)
   segment(g,[0,6.394,-.801],[s*4.624,4.032,-.801],.411,0x383d42,k.metal)
   segment(g,[0,6.591,-.767],[s*4.5,8.721,-.767],.072,0x718593,k.metal)
   ribbon(g,s*6.918,.164,-.778,4.61,3.665,3,{rows:1,casework:casing,glass:0x465860,division:0,opening:0})
   post(g,s*4.804,.158,-.587,.472,3.761,.521,alum,k.metal)
 }
 arch(g,0,spring,-.764,r,r,.57,.312,0xb7c4c7,k.metal,20)
 M(g,()=>{
   const h=topY-soffit
   row(10,w/11,u=>skin(g,u,soffit,-.086,.047,h,0x283941,k.metal))
   row(12,h/13,v=>skin(g,0,soffit+h*.5+v,-.067,w,.054,0x2f424e,k.metal))
   L(g,()=>row(10,w/11,x=>row(12,h/13,v=>{
     skin(g,x,soffit+h*.5+v-.056,-.044,.127,.123,0xc2c7c6,k.metal)
   })))
 })
 slab(g,0,.132,.138,9.437,.036,2.136,vermilion,k.wall)
 foyer(ctx,g,0,.191,-.127,9.128,3.502,8,casing,0x324a54,0)
 box(g,0,3.678,.929,20.311,.426,4.134,0x41454a,k.metal)
 bead(g,0,3.73,3.016,20.358,.391,.126,0x514f4e,k.metal)
 M(g,()=>row(11,1.831,x=>bead(g,x,4.087,1.01,.064,.064,3.916,0x777570,k.metal)))
 row(4,4.314,x=>downlight(ctx,g,x,3.69,1.81,.498,.156))
 const b=facade-8*pitch
 for(const s of BOTH){
    const u=(w+b)*.25*s
    skin(g,u,.026,0,(b-w)*.5,topY,terracotta,k.wall)
    courses(g,u,.111,0,(b-w)*.5,topY-.122,terracotta,1.038,.318,.031)
    if(s<0){
       slab(g,u,2.62,.058,.867,.568,.119,bronze,k.metal)
       L(g,()=>row(4,.087,y=>skin(g,u,2.891+y,.131,.685,.034,sun,k.metal)))
    }else{
       name(g,'建华楼',u,2.76,.081,1.651,.579)
       M(g,()=>skin(g,u,2.328,.091,1.299,.05,sun,k.metal))
    }
 }
 skin(g,0,topY,0,b,high-topY,terracotta,k.wall)
 courses(g,0,topY,0,b,high-topY,terracotta,1.03,.324,.026)
 name(g,'清华大学 经济管理学院',0,22.857,.102,10.995,1.006)
 name(g,'School of Economics and Management   Tsinghua University',0,22.053,.099,10.94,.337)
 top(g,0,high+.017,-.096,facade,.421,0xc66e4f,k.metal)
}
function hall(ctx,g){
 g.frame(-27.402,-59.636,PI,()=>{
    const end=(facade-pitch)*.5
    for(const s of BOTH)for(let i=0;i<4;i++)tallLights(g,(end-pitch*i)*s,5.564)
    landingHall(ctx,g)
    // Dark recessed base across the two banks of windows.
    for(const s of BOTH)bead(g,s*24.851,.044,.013,29.81,.36,.17,0x844c3e)
 })
 // The east return is a solid plane of terra cotta with the school
 // name in small brass letters just above the ground.
 for(const s of BOTH)g.frame(s>0?12.355:-67.157,-55.254,-Q*s,()=>{
    const w=8.773
    skin(g,0,.028,0,w,high-.03,terracotta,k.wall)
    courses(g,0,.108,0,w,high-.117,terracotta,1.643,1.71,.033)
    if(s>0){
       name(g,'清华大学',0,5.521,.126,2.676,.787)
       name(g,'经济管理学院',0,4.612,.119,4.344,.793)
       g.sign('School of Economics and Management',0,3.841,.156,5.731,.379,gold)
       g.sign('Tsinghua University',0,3.373,.142,3.219,.349,gold)
    }
 })
 const light=area(-27.373,-55.329,79.511,8.489)
 roof(g,light,high-.181,0xb48168)
 coping(g,light,high-.181,.22,terracotta,{cap:0xc88665})
 skylight(g,-27.212,high-.149,-55.313,13.943,5.864,.581,0,0x6a8a9c,{lift:.135})
 for(const s of BOTH){
    duct(g,-27.36+21.726*s,high-.163,-52.391,22.684,.485,.305,0xaf8b77)
    roofHatch(g,-27.346+s*34.283,high-.172,-55.422,2.103,4.773,.627,0xb48d71,0xbea58a)
 }
}
function teachingWall(ctx,g,w,n,doors=[],color=burnt){
 const p=w/n
 skin(g,0,.054,-.762,w,low-.062,color,k.wall)
 row(n,p,(x,i)=>{
    const hasDoor=doors.includes(i),c=vary(g,color,.044)
    const a=hasDoor?.194:1.121,j=9.951,u=11.183
    const W=p*.749
    const openings=[rect(x,a,W,j-a),rect(x,u,W,low-u-.176)]
    face(g,rect(x,.021,p,low-.021),openings,0,c,k.wall)
    for(const o of openings)reveal(g,o,0,.519,revealColor,k.wall)
    if(hasDoor){
      foyer(ctx,g,x,.162,.034,W,3.213,W<3?2:4,casing,glass,0)
      ribbon(g,x,3.401,-.533,W,j-3.402,3,{rows:1,casework:casing,glass,division:.52,opening:0})
      M(g,()=>bead(g,x,3.251,.021,W+.093,.254,.983,casing,k.metal))
    }else ribbon(g,x,a,-.522,W,j-a,4,{rows:2,casework:casing,glass,division:.64,jambs:2,opening:.036})
    ribbon(g,x,u,-.542,W,low-u-.162,3,{rows:1,casework:casing,glass,division:0,jambs:1})
    M(g,()=>{
       bead(g,x,u-.062,-.218,W+.041,.072,.655,tint(c,.791),k.wall)
       if(!hasDoor)bead(g,x,a-.059,-.231,W+.071,.084,.603,casing,k.metal)
       row(11,1.117,v=>{
          for(const s of BOTH)skin(g,x+s*(W+p)*.25,6.81+v,.013,(p-W)*.5,.019,shadow,k.wall)
       })
    })
 })
}
function sideRooms(ctx,g){
 // The recessed east wall frames a cut-through below the high bridge.
 g.frame(12.359,-40.882,-Q,()=>teachingWall(ctx,g,20.246,4,[3]))
 g.frame(14.792,-30.789,PI,()=>teachingWall(ctx,g,4.841,1,[],terracotta))
 g.frame(17.209,-21.583,-Q,()=>{
    const d=18.541
    skin(g,0,.044,0,d,low-.04,burnt,k.wall)
    courses(g,0,.121,0,d,low-.133,burnt,1.21,1.48)
    bead(g,0,.031,.038,d,.427,.183,revealColor)
 })
 g.frame(-23.886,-12.348,0,()=>teachingWall(ctx,g,82.212,14,[2,7,10],terracotta))
 g.frame(-64.979,-31.702,Q,()=>teachingWall(ctx,g,38.667,7,[3]))
 g.frame(-66.038,-51.033,0,()=>skin(g,0,.029,0,2.251,low-.029,terracotta,k.wall))
}
export function management(ctx){
 const g=atelier(ctx,176)
 hall(ctx,g)
 sideRooms(ctx,g)
 xlab(ctx,g)
 g.emit()
 const arm=atelier(ctx,176)
 eastArm(ctx,arm)
 walkBridge(ctx,arm)
 arm.emit()
}
