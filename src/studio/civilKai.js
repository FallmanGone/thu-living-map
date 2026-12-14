// Mario Botta's humanities library. The drum is not a cylinder with a
// pattern wrapped onto it. Each stone jamb slopes outward, the glass
// stands upright and the wedge of sky between the two grows toward the head.
import {
 shop,k,level,M,L,N,PI,Q,TAU,BOTH,sin,cos,min,max,abs,round,ceil,floor,hypot,port,row,ring,area,
 arc,along,list,pick,put,block,turn,orb,rect,face,reveal,panel,box,slab,skin,top,bead,post,ribbon,
 roof,board,door,parapet,coping,downlight,label,glyphs,rails,steps,condensers,roofHatch,lamp,
 ash,grey,sand,grout,steel,slate,ivory,alum,ink,bronze,chrome,putty,brass,limestone,tint,vary,zinc,blend
} from './civilKit.js'
import {dot} from './schoolCraft.js'
import {gutter} from './civilGarden.js'
export const axis=[-20.647,2.391],plate=.616
const base=4.112,head=20.474,drum=26.248,low=22.738,floors=3,sill=4.936,pitch=4.685,slot=3.693
const count=64,step=TAU/count,turn0=-.0126
const body=0xc88d6a,clay=0xbb8062,lintel=0xc88f6c,light=0xd59d78,
  revealTone=0x995d42,red=0x9f654b,cap=0x9c8e80,slabC=0xbcab98,
  gray=0x887d74,dark=0x3d3834,steelGray=0x5e5956,black=0x30333a,
  glass=0x536c76,signal=0x784f71,gold=0xe3ba76
const R=y=>low+(y-base)*(drum-low)/(head-base)
const P=(a,r,y)=>[r*sin(a),y,r*cos(a)]
const X=(a,y,d=0)=>P(a,R(y)+d,y)
function shell(g,a,b,y,Y,c,offset=0){
 g.quad(X(a,y,offset),X(b,y,offset),X(b,Y,offset),X(a,Y,offset),c,k.wall)
}
function course(g,a,b,y,Y,c,opts={}){
 const {rows=max(1,round((Y-y)/.341)),split=1,offset=0}=opts
 shell(g,a,b,y,Y,c,offset)
 L(g,()=>{
   const h=(Y-y)/rows,shade=tint(c,.757)
   for(let j=0;j<rows;j++){
      const v=y+h*j
      if(j>0)shell(g,a,b,v,v+.016,shade,offset+.011)
      for(let i=0;i<split;i++){
         const u=a+(b-a)*(i+(j%2?.716:.214))/split
         shell(g,u,u+.00062,v+.011,v+h-.007,tint(c,.802),offset+.023)
      }
   }
 })
}
function drumWall(g){
 const o=step*.294,p=step*.5
 for(let i=0;i<count;i++){
    const a=turn0+step*i,u=a-o,v=a+o
    // The back third passes inside the long study wing. Keep the round
    // parapet above it but spend no window geometry on the hidden wall.
    const concealed=cos(a)<-.516
    if(concealed){
       const lo=cos(a)<-.926?base:15.843
       shell(g,a-p,a+p,lo,head,body)
       continue
    }
    let from=base
    for(let j=0;j<floors;j++){
       const y=sill+j*pitch,Y=y+slot,c=vary(g,body,.032),d=R(y)-.387
       course(g,a-p,a+p,from,y,c,{split:2})
       course(g,a-p,u,y,Y,c)
       course(g,v,a+p,y,Y,c)
       const A=X(u,y),B=X(v,y),C=X(v,Y),D=X(u,Y)
       const L=P(u,d,y),T=P(v,d,y),S=P(v,d,Y),W=P(u,d,Y)
       // Back is vertical. This short return at the head gives the window
       // a dark upper edge even very early on a bright summer morning.
       g.quad(A,L,W,D,tint(revealTone,.941),k.wall)
       g.quad(T,B,C,S,revealTone,k.wall)
       g.quad(D,W,S,C,0x784736,k.wall)
       g.quad(A,B,T,L,lintel,k.wall)
       const width=2*sin(o)*d
       g.frame((L[0]+T[0])*.5,(L[2]+T[2])*.5,-a,()=>{
         const c=pick(g.rand,[0x526e78,0x40596a,0x465e65,0x394e5c])
         g.facade(0,y-.002,-.009,width+.038,slot+.014,1,1,dark,0,{kind:'wall',glass:c,trim:dark,ww:.94,wh:.989,style:'ribbon'})
         M(g,()=>{
            for(const q of [.219,.741])skin(g,0,y+slot*q,.027,width,.079,black,k.metal)
            for(const s of BOTH)panel(g,s*(width*.5-.037),y,.019,.085,slot,dark,k.metal)
            bead(g,0,y-.057,.173,width+.064,.118,.439,0x8b583f,k.stone)
            if(i%7===2||i%11===9)skin(g,-.074,y+.148,.038,.041,slot-.277,ink,k.metal)
         })
         level(g,84,()=>{
            if((i+2*j)%5===0){
               skin(g,.019,Y-.72,.028,width-.24,.593,0x8b8376,k.wall)
               row(4,.11,t=>skin(g,.021,Y-.444+t,.039,width-.233,.023,0x746f64,k.metal))
            }
         })
       })
       // Staggered thin-bed stone joints continue into the reveal.
       level(g,84,()=>{
          for(const angle of [u,v])for(let j=1;j<11;j++){
             const a=angle+(angle===u?.00061:-.00061),d1=y+slot*j/11
             g.quad(X(a,d1,.006),P(a,d,d1),P(a,d,d1+.023),X(a,d1+.023,.006),0x6f4232,k.wall)
          }
       })
       from=Y
    }
    course(g,a-p,a+p,from,head,body,{split:2})
 }
 for(let i=0;i<count;i++){
    const a=turn0+step*(i-.5),b=a+step
    g.quad(X(a,base),X(b,base),P(b,18.703,base),P(a,18.703,base),0x715143,k.wall)
    g.quad(X(a,head),X(b,head),P(b,drum-.404,head),P(a,drum-.404,head),cap,k.metal)
    g.quad(P(a,drum-.417,19.647),P(a,drum-.417,head),P(b,drum-.417,head),P(b,drum-.417,19.647),tint(cap,.784),k.roof)
    M(g,()=>{
       g.quad(X(a,head-.082,.019),X(b,head-.082,.019),X(b,head,.019),X(a,head,.019),gray,k.metal)
       g.quad(X(a,base,.021),X(b,base,.021),X(b,base+.117,.021),X(a,base+.117,.021),tint(red,.797),k.wall)
    })
 }
}
function drumGlass(ctx,g){
 const glassR=19.504,m=48,p=TAU/m
 for(let i=0;i<m;i++){
   const a=p*i+turn0,w=2*glassR*sin(p*.5),r=glassR*cos(p*.5)
   if(cos(a)<-.576)continue
   g.frame(sin(a)*r,cos(a)*r,-a,()=>{
      ribbon(g,0,plate-.012,0,w+.025,base-plate+.021,1,
         {casework:black,glass:vary(g,0x42616d),division:.762,opening:0,foot:true})
      M(g,()=>{
         post(g,-w*.5,plate,.041,.103,base-plate,.125,black,k.metal)
         skin(g,0,plate+1.233,.043,w,.101,black,k.metal)
      })
   })
 }
 for(let i=0;i<20;i++){
    const a=TAU*i/20+turn0,x=sin(a)*21.443,z=cos(a)*21.443
    if(cos(a)<-.581)continue
    g.cyl(x,plate-.076,z,.449,.443,base-plate+.081,steelGray,12,k.stone)
    M(g,()=>{
       g.cyl(x,plate-.082,z,.491,.479,.238,0x4f4b49,14,k.stone)
       g.cyl(x,base-.168,z,.489,.554,.178,dark,14,k.metal)
       g.cyl(x,plate+.172,z,.451,.46,.052,slate,14,k.metal)
    })
    const b=a+PI*.05
    if(i%2===0||i===19)downlight(ctx,g,sin(b)*21.04,base,cos(b)*21.04,.304,.133)
 }
 const edge=arc(0,0,22.99,0,TAU,count).slice(0,-1)
 g.slab([edge],.039,plate-.054,0x857972,k.stone)
 roof(g,edge,plate,0x9a8879,[],0,.553)
}
function lantern(g){
 const outer=arc(0,0,drum-.383,0,TAU,count).slice(0,-1),
     inner=arc(0,0,9.588,0,TAU,48).slice(0,-1)
 const levelY=19.837
 roof(g,outer,levelY,0xb0a08f,[inner],0,1.294)
 // Thin radial roofing lines over the two ring paths stop at the lip.
 for(let j=0;j<count;j++){
    const a=step*(j-.5),b=a+step
    for(const [r,width,y,c] of [[9.817,.713,levelY+.014,0xbdb4a0],[14.943,1.218,levelY+.028,0x9f9383],
       [24.91,.591,levelY+.041,0x897d70]]){
       g.quad(P(b,r,y),P(a,r,y),P(a,r-width,y),P(b,r-width,y),c,k.stone)
    }
    M(g,()=>{
       for(const r of [14.09,23.8]){
         g.quad(P(a,r,levelY+.066),P(a+.0011,r,levelY+.066),
           P(a+.0011,r-3.237,levelY+.066),P(a,r-3.237,levelY+.066),0x807665,k.metal)
       }
    })
 }
 turn(g,0,levelY,0,[[0,9.61],[.644,9.61],[.741,9.51],[.741,9.147],[.511,9.002]],48,0x726a60,k.metal)
 const m=32,p=TAU/m
 const geo=(r,t)=>P(t,r,levelY+.667+1.379*(1-(r/9.191)**2))
 const radii=[0,1.523,3.088,4.624,6.122,7.619,9.203]
 for(let j=0;j<m;j++){
    const a=j*p,b=a+p
    for(let i=1;i<radii.length;i++){
       const r=radii[i],f=radii[i-1],A=geo(f,a),B=geo(r,a),C=geo(r,b),D=geo(f,b)
       const color=vary(g,0x557279,.113)
       if(i===1)g.tri(A,B,C,color,k.dark)
       else g.quad(A,B,C,D,color,k.dark)
       M(g,()=>{
          g.beam(B,C,.046,steelGray,4,k.metal)
          if(i>2||j%2===0)g.beam(A,B,.051,0x526267,4,k.metal)
          if((i+j)%3===1&&i>1)g.beam(A,C,.016,0x839399,4,k.metal)
       })
    }
 }
 g.cyl(0,levelY+2.029,0,.594,.428,.147,slate,16,k.metal)
 // Small plant enclosure on the trailing edge of the curved roof.
 roofHatch(g,.417,levelY,16.173,9.476,2.117,1.413,gray,ash,PI)
 M(g,()=>{
   slab(g,-.051,levelY+.008,14.832,9.217,.454,.873,steel,k.metal)
   g.cyl(-3.889,levelY+.619,16.51,.057,.04,3.518,zinc,8,k.metal)
   row(7,1.176,u=>top(g,u,levelY+1.566,16.17,.941,1.017,vary(g,0x817d72),k.metal))
 })
}
const barH=18.578,barTop=18.035,barGround=3.981,rear=-28.452,front=-7.027,west=-50.5,east=50.476
// Wide stone courses with a broken joint. Only a few stones pop out
// enough to cast a separate shadow when grazing light reaches the wall.
function stoneFacing(g,x,y,z,w,h,c=clay,unit=1.299){
 panel(g,x,y,z,w,h,c)
 const rows=max(1,round(h/.345)),columns=max(1,round(w/unit)),dy=h/rows,p=w/columns
 level(g,146,()=>row(rows-1,dy,t=>skin(g,x,y+h*.5+t,z+.012,w,.019,tint(c,.772),k.wall)))
 L(g,()=>{
   row(rows,dy,(v,j)=>{
      const Y=y+h*.5+v-dy*.5
      row(columns,p,(u,i)=>{
         const a=x+u+(j%2?p*.406:0)
         if(a<x+w*.5-.057)skin(g,a,Y,z+.011,.016,dy,tint(c,.82),k.wall)
         if(i===0||i===columns-1||g.rand()>.118)return
         skin(g,a+p*.5,Y+.013,z+.009,p-.027,dy-.019,vary(g,c,.069),k.wall)
      })
   })
 })
}
function footlights(g,w,x,n,z,y=plate,h=barGround-plate){
 ribbon(g,x,y,z,w,h,n,{casework:black,glass:0x45626d,division:.736,opening:0,bar:.075,jambs:1,foot:true})
 M(g,()=>skin(g,x,y+1.087,z+.076,w,.092,signal,k.wall))
}
function loopDoors(g,x,y,z,w){
 door(g,x,y,z,w,2.533,{n:2,trim:black,glass:0x384e55,sash:signal})
 M(g,()=>{
    let a
    for(let i=0;i<=21;i++){
       const b=TAU*i/21,c=[x+.346*cos(b),y+1.147+.347*sin(b),z+.173]
       if(a)g.beam(a,c,.023,alum,5,k.metal)
       a=c
    }
    for(const s of BOTH)g.beam([x+s*.345,y+1.141,z+.173],[x+s*.345,y+1.141,z+.087],.021,chrome,5,k.metal)
 })
}
function fins(ctx,g){
 const l=4.632,w=east-l,c=(east+l)/2,d=2.063,t=3.281,wide=(w-3*t)/4
 const first=l+wide/2,p=wide+t
 // Four flush stone tablets cast a square-edged T on the recessed glazing.
 g.frame(0,front,0,()=>{
   ribbon(g,c,barGround-.087,-d,w,barTop-barGround,22,
     {rows:3,glass:0x485a60,division:.612,opening:0,casework:black,jambs:2})
   stoneFacing(g,c,16.791,0,w,barH-16.791,body)
   top(g,c,barH,0,w,.237,cap)
   box(g,c,16.731,-d/2,w,.111,d,0x59483d)
   for(let j=0;j<4;j++){
      const x=first+j*p,slot=.762,C=body,h=13.946
      const lowerWidth=wide-.047,b=wide*.5
      // Four sides of the slit, cut right through the projecting face.
      const stem=1.921
      let left=x-b
      for(const q of BOTH){
         const v=x+q*.819,u=v-slot/2,a=6.171,B=12.676
         stoneFacing(g,(left+u)*.5,barGround,0,u-left,h-barGround,C)
         stoneFacing(g,v,barGround,0,slot,a-barGround,C)
         stoneFacing(g,v,B,0,slot,h-B,C)
         ribbon(g,v,a,-.468,slot,B-a,1,{rows:2,division:.564,opening:0,casework:black,glass:0x4f6871})
         for(const side of BOTH){
            const X=v+side*slot*.5
            g.quad([X,a,0],[X,a,-.482],[X,B,-.482],[X,B,0],revealTone,k.wall)
         }
         top(g,v,a,-.234,slot,.465,lintel)
         top(g,v,B,-.234,slot,.465,revealTone)
         left=u+slot
      }
      stoneFacing(g,(left+x+b)*.5,barGround,0,x+b-left,h-barGround,C)
      const upperLeft=x-b+(j===0?0:stem),upperRight=x+b-(j===3?0:stem)
      stoneFacing(g,(upperLeft+upperRight)*.5,h,0,upperRight-upperLeft,16.791-h,C)
      box(g,x,barGround-.061,-d*.5,wide,.072,d,dark)
      for(const s of BOTH){
         const X=x+s*b,X2=s>0?upperRight:upperLeft
         g.quad([X,barGround,0],[X,barGround,-d],[X,h,-d],[X,h,0],revealTone,k.wall)
         if(abs(X-X2)>.177){
            g.quad([X2,h,0],[X2,h,-d],[X2,16.795,-d],[X2,16.795,0],revealTone,k.wall)
            top(g,(X+X2)*.5,h,-d*.5,abs(X-X2),d,red)
         }
      }
   }
   // The lower glass wall contains the reading room door and a dark step.
   footlights(g,w-1.411,c-.057,24,-1.279)
   for(const [x,b] of [[first+1.265,3.116],[first+p*2+.621,3.062]]){
      loopDoors(g,x,plate,-1.081,b)
      downlight(ctx,g,x,barGround-.066,-.369,.424,.168)
      label(g,'人文社科图书馆',x-2.176,2.726,-1.124,1.102,.673)
      top(g,x,plate+.021,-.094,b+.417,1.981,0x574943,k.metal)
   }
   slab(g,c,.037,-.481,w+.185,plate-.039,3.836,0x80776f)
   steps(g,c,1.421,w,plate,3,.398,.082,.137,0x9b8b7d)
   gutter(g,c,2.984,59,0,.165)
 })
}
function bar(ctx,g){
 const W=east-west
 // Circular edge of the axial body where it touches the drum.
 const r=R(barTop)+.042,a=Math.asin((axis[1]-front)/r)
 const neck=[ [west,-6.079],[-43.965,-11.354],...arc(...axis,r,-PI+.565,-a,26),[east,front],[east,rear],[west,rear] ]
 roof(g,neck,barTop,0x92877a)
 for(const [p,q] of [[[east,front],[east,rear]],[[east,rear],[west,rear]],[[west,rear],[west,-6.079]]]){
    port(g,p,q,w=>parapet(g,w,barTop,barH-barTop,body,{cap:gray}))
 }
 parapet(g,east-4.61,barTop,.499,body,{x:(east+4.617)*.5,z:front-.036,cap:gray})
 const leftBack=[west,-6.079],corner=[-40.341,-14.289]
 port(g,leftBack,corner,w=>{
    stoneFacing(g,0,.095,0,w,barH-.095,clay)
    for(const s of BOTH)for(const y of [6.742,11.449,16.204])dot(g,s*.615,y,.036,.226,black,13,k.metal)
 })
 // The deep shade between the circular reading room and the stack wing.
 port(g,[-41.536,-13.379],[-31.952,-19.132],w=>{
    stoneFacing(g,0,0,0,w,barH,clay)
    footlights(g,w,0,5,.054,.123,3.66)
 })
 port(g,[-6.449,-15.562],[4.69,-15.615],w=>{
    ribbon(g,0,.32,0,w,barTop-.29,6,{rows:4,division:.749,casework:black,opening:0})
    for(const s of BOTH)post(g,s*(w*.5-.185),.176,.024,.471,barTop,.46,dark)
 })
 port(g,[2.113,front],[4.719,front],w=>{
    for(let i=0;i<16;i++){
      const a=i*Q/16,b=(i+1)*Q/16
      const A=[-w*.5+w*sin(a),14.078+4.367*cos(a),0]
      const B=[-w*.5+w*sin(b),14.078+4.367*cos(b),0]
      g.quad(A,B,[B[0],barH,0],[A[0],barH,0],clay,k.wall)
      g.quad(A,[A[0],A[1],-5.176],[B[0],B[1],-5.176],B,revealTone,k.wall)
    }
 })
 g.frame(4.668,front,-Q,()=>{
   stoneFacing(g,4.279,plate,0,8.611,barH-plate,clay)
   for(const s of BOTH)for(const y of [6.126,11.219,15.994])dot(g,1.668+s*.603,y,.042,.232,black,12,k.metal)
 })
 // Side elevations, a low cut for the cafe and paired circular vents.
 port(g,[west,rear],[west,-6.079],w=>{
    stoneFacing(g,0,.034,0,w,barTop-.034,body)
    for(const x of [-8.17,1.139])post(g,x,.121,.062,.167,barTop-.116,.199,red,k.stone)
    M(g,()=>{
       glyphs(g,'凯风楼',w*.5-2.06,14.969,.048,1.129,3.848,0x644029,true)
       glyphs(g,'凯风楼',w*.5-2.093,15.019,.086,1.109,3.857,brass,true)
    })
    slab(g,-6.173,.078,.421,6.02,plate-.089,1.401,gray)
    footlights(g,5.185,-6.28,5,.069)
    loopDoors(g,-6.382,plate,.172,2.082)
    steps(g,-6.121,1.042,5.821,plate,3,.329,.039,.131,gray)
    box(g,-6.211,3.611,.683,6.263,.166,1.459,steelGray,k.metal)
    downlight(ctx,g,-6.05,3.623,.889,.419,.133)
 })
 port(g,[east,front],[east,rear],w=>{
    stoneFacing(g,0,.017,0,w,barTop-.017,body)
    for(const s of BOTH){
       const X=s*4.694
       ribbon(g,X,5.619,.039,1.403,9.976,1,{casework:dark,rows:3,division:.177,opening:0,glass})
       post(g,X+.771,5.591,.069,.144,10.053,.22,clay)
    }
    footlights(g,8.037,-5.389,5,.041)
 })
 g.frame(0,rear,PI,()=>{
   // North return along the grove. Keep its plan quiet and largely blind,
   // with vertical stacks of narrow lights above the dark entrance band.
   stoneFacing(g,0,.016,0,W,barTop-.013,clay)
   for(let i=0;i<9;i++){
      const x=(i-4)*10.868
      for(const s of BOTH){
         if(i===3||i===7)continue
         const u=x+s*.782
         ribbon(g,u,5.277,.032,.941,10.925,1,{rows:3,casework:dark,division:.764,opening:0,glass})
         M(g,()=>{
           for(const a of BOTH)post(g,u+a*.491,5.236,.106,.064,11.017,.271,revealTone)
         })
      }
      if(i!==4)footlights(g,8.023,x,5,.049)
      else{
         ribbon(g,x,plate,.032,9.277,barTop-plate-.673,6,{rows:4,casework:black,division:.739,opening:0})
         loopDoors(g,x,plate,.141,3.741)
         steps(g,x,0,11.461,plate,3,.383,1.847,.145,putty)
         box(g,x,barGround,.993,10.053,.392,2.132,slabC)
         downlight(ctx,g,x,barGround,1.202,.581,.163)
      }
      L(g,()=>post(g,x+5.372,.018,.026,.113,17.926,.13,0x89563e,k.wall))
   }
   slab(g,0,.009,.072,W,.534,.214,gray)
 })
 // Back row of vents and a narrow service court behind the skylight.
 roofHatch(g,-20.428,barTop,-25.389,20.711,4.362,1.663,red,cap,PI)
 condensers(ctx,g,46.112,barTop,-18.361,8,Q,.945)
 for(const x of [-28.823,-12.682])condensers(ctx,g,x,barTop,-25.543,3,0,.722)
 M(g,()=>{
    for(const x of [9.841,32.035,41.827]){
       slab(g,x,barTop,-19.114,1.874,.318,1.923,ash)
       top(g,x,barTop+.329,-19.116,1.486,1.491,slate,k.metal)
    }
    row(6,6.021,u=>top(g,23.823+u,barTop+.023,-16.671,.048,18.323,0x746a61,k.metal))
 })
 fins(ctx,g)
}
export function library(ctx){
 const g=shop(ctx,520)
 g.frame(...axis,0,()=>{
   drumGlass(ctx,g)
   drumWall(g)
   lantern(g)
 })
 bar(ctx,g)
 g.emit()
}


