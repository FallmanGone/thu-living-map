// Tsinghua–Foxconn • a tall double window over the south end of the
// west walk. A second, shorter entrance tucks under the north corner.
import {
 section,k,BOTH,Q,PI,row,M,L,N,middle,detail,cos,sin,TAU,round,area,ring,
 box,skin,bead,slab,post,top,socle,ribbon,bays,flags,courses,
 steps,rails,foyer,downlight,entrance,segment,blades,title,deck,parapet,roof,
 lamp,turn,tint,vary,alum,chrome,brass
} from './techKit.js'
import {nanoRoof} from './techNanoRoof.js'
import {nanoGarden} from './techNanoGarden.js'
const sandstone=0xd2ad80,umber=0xba8c5f,seam=0x997853,silver=0xdad9ca,
      frame=0x666257,smoke=0x4c717a,dark=0x384650,cream=0xece0c8
const W=51.792,D=49.491,x=W*.5,z=D*.5
const h=22.237,H=25.368,axis=12.746,core=16.632
const walls={c:sandstone,glass:smoke,metal:frame,wh:.632,ww:.566,depth:.285,seam:1.433,style:'normal'}
function letters(g){
 // Each round rivet of the symbol has its own silhouette.
 const baseX=18.073,baseY=22.896
 for(const i of [-1,1])for(let j=0;j<7;j++){
    const a=.296*j-1.117
    if(i===1&&j===3)continue
    const p=[baseX+a,baseY+i*a*.893]
    g.beam([p[0],p[1],.091],[p[0],p[1],.287],.112+j*.005,0xd6d5ca,8,k.metal)
    L(g,()=>skin(g,p[0]-.031,p[1]+.014,.298,.061,.038,0xf9f3d8,k.metal))
 }
 title(g,'TFNRC',21.914,22.634,.222,5.151,1.311,0xf6f0dd,false,0x7f6146)
 title(g,'清华—富士康纳米科技研究中心',20.521,5.387,.221,7.89,.714,cream,false,0x776048)
 M(g,()=>title(g,'Tsinghua–Foxconn Nanotechnology Research Center',20.542,4.751,.228,7.741,.299,cream,false,0x56442f))
}
function shades(g,w,y,Y,split){
 const p=split?w/4.4:w/5.43,mid=(y+Y)*.5
 g.facade(0,y,-.46,w,Y-y,1,Math.round(w/2.468),frame,0,{kind:'metal',style:'curtain',glass:smoke,trim:dark,ww:1,wh:1})
 // The sunshade has a continuous folded top and a deep sill. It gains
 // smaller slats only when more than about two pixels separate them.
 for(const [b,c] of [[y+.324,0xa39886],[Y-.311,silver]])bead(g,0,b-.093,-.123,w,.211,.986,c,k.metal)
 row(5,(Y-y-.996)/5,v=>skin(g,0,mid+v-.063,.146,w,.142,0x898879,k.metal))
 M(g,()=>{
    row(5,(Y-y-.996)/5,v=>{
       const b=mid+v
       top(g,0,b+.081,-.026,w,.383,0xaca692,k.metal)
       skin(g,0,b-.272,.144,w,.072,0x9b9a8d,k.metal)
    })
    row(3,w/4,v=>post(g,v,y+.334,.078,.083,Y-y-.668,.16,frame,k.metal))
    skin(g,0,mid+.033,-.134,w,.069,dark,k.metal)
    L(g,()=>row(9,(Y-y-.833)/9,u=>skin(g,0,mid+u+.067,.166,w,.036,0xccc0a7,k.metal)))
 })
}
function entranceLamp(ctx,g,x,z,y){
 const c=0x4b4947
 slab(g,x,y,z,.318,.999,.307,c,k.metal)
 turn(g,x,y+.949,z,[[0,.17],[.677,.42],[.739,.411],[.838,.049]],5,c,k.metal)
 M(g,()=>{
    turn(g,x,y+.967,z,[[.107,.252],[.554,.415]],5,0xffe1a3,k.glow)
    for(let i=0;i<5;i++){
       const a=.4*PI*i
       g.beam([x+.196*cos(a),y+1.031,z+.196*sin(a)],[x+.396*cos(a),y+1.677,z+.396*sin(a)],.044,c,5,k.metal)
    }
 })
 lamp(ctx,g,x,y+1.416,z,.36)
}
function entranceWest(ctx,g){
 const w=7.819,base=1.609
 g.frame(axis,.018,0,()=>{
    foyer(ctx,g,0,base,-.036,w,2.928,6,dark,0x48616b,0x8f6763)
    ribbon(g,0,4.631,-.724,w,7.786,4,{casework:frame,glass:0x567d83,division:.572,opening:0,bar:.066,style:'curtain'})
    bead(g,0,4.512,-.154,w+.131,.197,1.339,dark,k.metal)
    for(const s of BOTH)post(g,s*(w*.5-.141),4.672,-.257,.243,7.696,.894,silver,k.metal)
    // Eight treads beneath a suspended glass canopy.
    steps(g,0,-.861,8.324,base,8,.309,2.381,.153,0xc8b9a2)
    for(const s of BOTH){
      for(const x of [4.25,5.412]){
        const a=s*x
        const A=[a,base+.661,1.521],B=[a,.717,4.024]
        const x0=a-.171,x1=a+.171
        for(const t of [x0,x1])g.quad([t,.038,A[2]],[t,A[1],A[2]],[t,B[1],B[2]],[t,.041,B[2]],sandstone,k.stone)
        g.quad([x0,A[1],A[2]],[x1,A[1],A[2]],[x1,B[1],B[2]],[x0,B[1],B[2]],cream,k.stone)
        slab(g,a,.049,.731,.382,base+.607,1.587,sandstone)
        slab(g,a,.044,4.111,.391,.731,.393,cream)
      }
      for(const a of [4.246,5.419])entranceLamp(ctx,g,a*s,1.324,base+.624)
      downlight(ctx,g,s*2.718,4.727,2.492,.664,.167)
    }
    box(g,0,4.712,1.524,9.299,.166,3.884,0x628692,k.dark)
    row(7,1.552,u=>bead(g,u,4.737,1.589,.127,.147,3.737,frame,k.metal))
    for(const u of [1.041,2.218,3.437])bead(g,0,4.783,u,9.542,.147,.121,silver,k.metal)
    M(g,()=>row(3,3.181,u=>{
       const q=[u,7.621,-.421]
       for(const s of BOTH)g.beam(q,[u+s*1.273,4.911,3.343],.037,frame,6,k.metal)
       for(const s of BOTH)bead(g,u+s*.739,4.948,1.523,.041,.063,3.302,frame,k.metal)
    }))
 })
}
function west(ctx,g){
 g.frame(-x,0,Q,()=>{
    const W0=z+core,w=W0/6,m0=(core-z)*.5
    const a=axis-3.91,b=a+z
    ribbon(g,a-b*.5,1.508,-.492,b,4.082,15,{casework:frame,division:.729,glass:smoke,opening:0})
    socle(g,b,1.508,0xa58668,a-b*.5)
    M(g,()=>row(8,.132,u=>skin(g,a-b*.5,.837+u,.161,b,.071,0xccb594)))
    entranceWest(ctx,g)
    const wide=core-a
    for(const [i,y,Y] of [[0,5.487,8.223],[1,8.223,12.631],[2,12.631,17.139],[3,17.139,h]]){
      const begin=-z,end=i<2?a:core
      const n=i<2?5:6
      const p=(end-begin)/n
      row(n,p,u=>g.frame(u+(begin+end)*.5,0,0,()=>shades(g,p-.038,y,Y,i<2)))
      bead(g,(begin+end)*.5,y-.241,.024,end-begin+.182,.427,.794,silver,k.metal)
      if(i===1)bead(g,m0,Y-.252,.002,W0+.071,.576,.947,silver,k.metal)
    }
    for(const [first,last,o] of [[-z,core,h],[-z,a,12.511]]){
       const n=first===-z&&last===core?6:5,p=(last-first)/n,Y=n===6?12.434:5.246
       row(n+1,p,u=>{
          const X=u+(first+last)*.5
          post(g,X,Y,.037,.238,o-Y,.822,silver,k.metal)
          M(g,()=>{
             skin(g,X,Y,.466,.059,o-Y,frame,k.metal)
             for(const s of BOTH)skin(g,X+s*.086,Y,.463,.039,o-Y,cream,k.metal)
          })
       })
    }
    const w0=z-core,center=(z+core)*.5
    slab(g,center,.012,-.224,w0,H-.012,.642,sandstone,k.wall)
    courses(g,center,.061,.103,w0,H-.197,sandstone,.527,1.743)
    for(const y of [1.617,6.897,11.412,16.173,20.731,H-.177]){
       bead(g,center,y,.088,w0,.083,.173,0xa07851)
       M(g,()=>skin(g,center,y+.083,.178,w0,.041,0xe6c28e))
    }
    letters(g)
    socle(g,w0,.754,0x9c8065,center)
 })

}
function north(ctx,g){
 g.frame(0,-z,PI,()=>{
   const last=x-8.173
   const m=(last-x)*.5,w=x+last
   g.frame(m,0,0,()=>{
     bays(g,w,.013,5.531,1,6,{...walls,ww:.572,wh:.383,base:1.28,depth:.367})
     bays(g,w,5.488,h-5.487,4,11,{...walls,ww:.524,wh:.544,pillar:.136,depth:.26})
     row(3,4.168,v=>bead(g,0,v+13.837,.068,w,.143,.326,0xb68e63))
     box(g,0,5.297,-.248,w,.394,1.448,sandstone,k.wall)
     post(g,-w*.5+.578,.19,-.071,1.162,h-.191,.496,sandstone,k.wall)
   })
   g.frame((x+last)*.5,.026,0,()=>{
      const side=8.172
      bays(g,side,.01,5.477,1,1,{...walls,ww:.703,wh:.619})
      entrance(ctx,g,.264,.106,3.861,4.371,{risers:6,depth:1.793,wing:.427,metal:frame,doorCount:3})
      for(const s of BOTH)post(g,s*3.483,.031,-.097,1.174,h-.031,.356,sandstone,k.wall)
      for(const [y,Y] of [[5.486,8.222],[8.222,12.626],[12.626,17.13],[17.13,h]]){
         shades(g,5.883,y,Y)
         slab(g,0,y-.279,-.122,7.246,.682,.696,sandstone,k.wall)
      }
   })
 })
}
function southEast(ctx,g){
 g.frame(0,z,0,()=>{
    const p=33.571
    for(const s of BOTH){
       const width=x-p*.5,X=s*(p+width)*.5
       bays(g,width,.024,h-.011,5,2,{...walls,x:X,ww:s>0?.527:.213,wh:.569})
    }
    ribbon(g,0,.696,-.439,p,h-.696,14,{casework:frame,glass:smoke,rows:5,division:.725,opening:.032})
    for(const [y,b] of [[.004,1.278],[5.144,1.087],[9.071,1.284],[13.428,1.417],[17.754,1.177],[h-.389,.427]]){
       bead(g,0,y,-.11,p+.223,b,.836,silver,k.metal)
       M(g,()=>skin(g,0,y+.133,.324,p,.056,0xafa28b))
    }
    row(8,p/7,u=>post(g,u,.147,.096,.237,h-.147,.886,silver,k.metal))
 })
 g.frame(x,0,-Q,()=>{
    bays(g,D,.018,h-.023,5,12,{...walls,ww:.587,wh:.576,base:.941,horizontal:true})
    row(4,h/5,v=>bead(g,0,v+h*.5,.029,D+.115,.158,.197,0xb18e67))
    socle(g,D,.638,0xa08363)
 })
}
export function nano(ctx){
 const shell=section(ctx,63),ground=section(ctx,63,'court')
 west(ctx,shell)
 north(ctx,shell)
 southEast(ctx,shell)
 nanoRoof(ctx,shell,h,H)
 shell.emit()
 nanoGarden(ctx,ground)
 ground.emit()
}
