// The entrance of 何添楼 is the south-east cut corner, not the end
// of either wing. A shorter, faceted bay projects in front of it.
// Two accessible ramps turn back along the brick walls to street level.
import {
 PI,Q,BOTH,row,tint,vary,close,middle,far,box,B,F,bead,rect,face,port,
 reveal,line,trim,plinth,flecks,nameplate,plenum,flatRoof,lamp,brick,IRON,STONE,GLASS,DARK
} from './memorialBrick.js'
import {wall,earth,collar,chalk,stone,lead,steel,cap,shade,sill,step,high,strip} from './memorialHetianWall.js'

const top=18.643,plaza=.172,floor=.739,depth=2.373,project=3.018
const other=3.678,offset=1.577,width=4.573,yBand=4.002,bandHeight=1.084
function tower(g,w){
 const x=w*.5,k=3.446,head=18.172
 const shape=[[-x,.016],[x,.016],[x,head],[k,head],[k,top],[-k,top],[-k,head],[-x,head]]
 const pier=3.624
 const bay=rect(0,14.312,5.902,1.688)
 const door=rect(0,floor,width,yBand-floor)
 const holes=[door,bay]
 for(const s of BOTH)holes.push(strip(g,4.647*s,true))
 face(g,shape,holes,0,wall,brick)
 reveal(g,shape,0,.284,wall,brick)
 face(g,shape,[],-.556,earth,brick)
 flecks(g,0,0,0,w,head,wall,holes,.066)
 reveal(g,bay,.063,.254,shade,brick)
 F(g,0,14.312,-.152,5.911,1.692,0x7c8887,DARK)
 row(6,5.881/5,x=>bead(g,x,14.31,-.048,.092,1.688,.15,lead,IRON))
 bead(g,0,16.023,.056,6.078,.253,.189,collar,brick)
 bead(g,0,top-.132,.061,k*2+.082,.248,.506,chalk)
 for(const s of BOTH){
    const u=pier*s
    box(g,u,.648,.094,.903,16.392,.361,earth,brick)
    box(g,u,.108,.147,.956,1.454,.366,stone)
    B(g,u,17.013,.133,1.16,.269,.462,chalk,.024)
    bead(g,u,16.388,.312,.486,.576,.121,stone)
    bead(g,u,16.886,.387,.578,.131,.186,chalk)
    bead(g,s*(k+x)*.5,head-.148,.051,x-k+.027,.274,.464,chalk)
    box(g,s*(x-.216),.646,.094,.441,16.477,.327,earth,brick)
    box(g,s*(x-.216),17.073,.089,.536,.198,.395,chalk)
    box(g,s*(x-.531),.081,.024,1.083,.749,.294,stone)
    // Fold the high backing wall down into the lower roof skirt.
    g.frame(s*(x-.194),-2.608,-s*Q,()=>{
       box(g,0,15.096,0,5.307,3.113,.329,wall,brick)
       box(g,0,18.034,0,5.357,.272,.438,chalk)
       bead(g,-s*1.917,16.404,.189,.463,1.531,.218,earth,brick)
       bead(g,-s*1.917,17.901,.237,.583,.153,.297,stone)
    })
    middle(g,()=>{
       for(const q of BOTH)bead(g,u+q*.29,13.369,.351,.109,3.607,.137,collar,brick)
       F(g,u,13.681,.28,.361,2.699,shade,brick)
       F(g,u,16.493,.346,.283,.042,0xb99d78)
    })
 }
 box(g,0,16.681,-2.701,w-.692,1.278,4.874,earth,brick)
 flatRoof(g,0,17.969,-2.674,w-.667,4.952,0x968678)
}
function lobby(ctx,g){
 const z=-.413
 reveal(g,rect(0,floor,width,yBand-floor),.204,.66,0x81503e,brick)
 F(g,0,floor,z,width,yBand-floor,0x364044,DARK)
 row(4,width/4,(x,i)=>{
    const w=width*.25
    trim(g,x,floor,z+.066,w-.018,2.645,.145,lead,.097,IRON)
    F(g,x,floor+.164,z+.113,w-.192,2.302,i===1||i===2?0x394544:0x455658,DARK)
    F(g,x,floor+.082,z+.132,w-.155,.179,0x433c35,IRON)
    if(i===1||i===2){
       B(g,x*.311,1.477,z+.212,.049,.991,.052,0xc1a073,.015,IRON)
       F(g,x,1.779,z+.135,.584,.047,0xc8ad88)
    }
 })
 bead(g,0,3.366,z+.183,width,.134,.267,lead,IRON)
 bead(g,0,3.827,z+.199,width,.195,.264,steel,IRON)
 B(g,0,.649,.847,width+.923,.143,2.783,0xb3a285,.018)
 for(const s of BOTH){
   box(g,s*2.643,.631,.249,.742,3.404,.646,wall,brick)
   box(g,s*1.458,3.927,1.374,.359,.096,.377,0xffeab5,6)
    lamp(ctx,g,s*1.458,3.732,1.374,.563,1)
 }
 // A pair of downlights cast a small pool of warm light across the doors.
 for(const s of BOTH)bead(g,s*1.047,3.671,-.106,.237,.077,.239,0xffdead,6)
 lamp(ctx,g,0,4.091,2.979,.553,0)
 box(g,0,3.963,.948,5.551,.217,2.712,0x755343)
 g.threshold(0,2.248,width,3.429,0,yBand)
}
function glassTop(g,w,center){
 const y=yBand+bandHeight,H=7.563
 for(let j=0;j<2;j++){
    const Y=y+3.765*j
    F(g,0,Y,-.086,w,3.772,center?j?0x76949b:0x617b82:0x445b61,center&&j===0?GLASS:DARK)
    F(g,0,Y,-.062,w,1.105,j?0x738382:0x68797a,DARK)
    bead(g,0,Y+1.042,.02,w,.102,.179,lead,IRON)
    if(j)bead(g,0,Y-.166,.027,w,.38,.131,lead,IRON)
 }
 bead(g,0,y+H-.063,.051,w,.128,.189,lead,IRON)
 if(center){
    for(const s of BOTH){
       const x=.229*w*s
       bead(g,x,y,.113,.111,H+.596,.231,lead,IRON)
       middle(g,()=>F(g,x-.02,y,.119,.033,H+.577,cap,IRON))
    }
    // The inscription runs left to right on the new building.
    row(3,1.112,(x,i)=>{
       const text='何添楼'[i]
       g.sign(text,x+.028,4.498,.117,.798,.78,0x92795a)
       g.sign(text,x,4.536,.136,.799,.781,0x403532)
    })
 }
}
function oriel(g){
 const front=([x,z],[u,v],center=false)=>port(g,[x,z],[u,v],w=>{
    const span=center?width:w-.119
    const glass=rect(0,yBand+bandHeight,span,7.576)
    const all=rect(0,yBand,w,10.657)
    face(g,all,[glass],0,earth,brick)
    reveal(g,glass,0,.198,shade,brick)
    glassTop(g,span,center)
    bead(g,0,yBand,.101,w+.075,bandHeight,.317,chalk)
    bead(g,0,14.598,.081,w+.095,.261,.498,chalk)
    middle(g,()=>{
       bead(g,0,4.948,.104,w+.071,.057,.144,0xf4e4c8)
       bead(g,0,12.735,.012,span+.071,.203,.147,collar,brick)
       F(g,0,14.291,.019,w,.079,shade,brick)
    })
 })
 front([-project,depth],[project,depth],true)
 for(const s of BOTH){
    const A=[s*other,offset],D=[s*project,depth],E=[s*other,.071]
    if(s<0){front(E,A);front(A,D)}else{front(D,A);front(A,E)}
    const x=s*(project-.357)
    box(g,x,.739,depth-.089,.702,13.261,.537,wall,brick)
    box(g,x,.191,depth-.066,.847,1.381,.641,stone)
    B(g,x,14.037,depth-.071,.837,.233,.673,chalk,.014)
    const poly=[[s*other,offset],[s*project,depth],[s*(width*.5),depth],
      [s*(width*.5),depth-.548],[s*(other-.439),offset-.194],[s*(other-.439),0],[s*other,0]]
    g.slab([poly],.653,3.383,earth,brick)
    g.slab([poly.map(([u,v])=>[u*1.016,v*1.02])],.181,1.404,stone,STONE)
 }
 const upper=[[-other,0],[-other,offset],[-project,depth],[project,depth],[other,offset],[other,0]]
 g.slab([upper],14.533,.124,0x937e67,STONE)
 middle(g,()=>row(5,.936,x=>g.flat(x,14.666,1.037,.019,1.994,0x75644e,0,STONE)))
}
function approach(g){
 const H=(floor-plaza)/3,Z=3.011
 for(let j=0;j<3;j++){
    const a=5.784+j*.271,z=Z+j*.343,y=floor-j*H
    const poly=[[-a,.019],[-a,z-.634],[.939-a,z],[a-.939,z],[a,z-.634],[a,.019]]
    g.slab([poly],y-H-.01,H-.044,0xb2a38a,STONE)
    g.slab([poly.map(([u,v])=>[u*1.008,v+.023])],y-.064,.069,0xd1bea0,STONE)
    middle(g,()=>row(7,1.273,u=>g.flat(u,y+.011,z-.137,.021,.304,0x958168,0,STONE)))
 }
 for(const s of BOTH){
    const a=s*5.691,b=s*10.873,d1=.386,d2=2.121
    const h=plaza+.016
    g.quad([a,floor,d1],[b,h,d1],[b,h,d2],[a,floor,d2],stone,STONE)
    for(const z of [d1,d2]){
       g.quad([a,.144,z],[b,.144,z],[b,h,z],[a,floor,z],0x918977,STONE)
       for(const y of [.057,.628,1.031]){
          g.beam([a,y+floor,z],[b,y+h,z],y<.08?.082:.041,y<.08?stone:0xa69f90,5,IRON)
       }
       for(let j=0;j<=4;j++){
          const u=a+(b-a)*j*.25,y=floor+(h-floor)*j*.25
          g.cyl(u,y,z,.044,.044,1.047,0x948d80,5,IRON)
          middle(g,()=>g.cyl(u,y,z,.091,.087,.116,cap,6,IRON))
       }
    }
    // Low spotlights on the landing, just past the tall sidelights.
    B(g,s*4.091,.716,1.197,.176,.163,.198,cap,.018,IRON)
    g.flat(s*4.091,.884,1.197,.126,.114,0xffdb91,0,6)
 }
}
export function hetianGate(ctx,g,A,D){
 port(g,A,D,w=>{
    tower(g,w)
    lobby(ctx,g)
    oriel(g)
    approach(g)
 })
}
