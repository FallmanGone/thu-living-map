// Towers 1 and 2 stand on Mingde Road. Their facing entrances, right-
// and left-handed, leave a stone shoulder visible at the outer corners.
// 3 and 4 have a second face against the eastern service court.
import {
 k,Q,PI,BOTH,row,list,ring,M,L,N,middle,tint,vary,level,area,slab,post,bead,
 box,skin,top,door,ribbon,foyer,socle,bays,steps,downlight,title,segment,
 rails,seams,deck,parapet,roof,blades
} from './techKit.js'
import {
 base,crown,H,stone,cap,joint,plinth,glass,metal,pipe,dark,alum,blank,
 stoneGrid,wallField,portal,louvers
} from './techZqFaces.js'
import {zqRoof} from './techZqTop.js'
const deep=2.141,brow=55.782,ledge=7.276
function slot(ctx,g,w,topY=H){
 const pitch=(topY-base)/12
 bays(g,w,base,topY-base,12,1,{c:stone,metal,glass,depth:.442,ww:.789,wh:.711,style:'curtain',seam:0})
 bays(g,w,.012,base,1,1,{c:stone,metal,glass,depth:.418,ww:.793,wh:.83,style:'curtain',seam:0})
 M(g,()=>{
   row(12,pitch,y=>{
      const v=y+(base+topY)*.5
      skin(g,0,v+.804,-.32,w*.837,.081,metal,k.metal)
      skin(g,0,v-1.136,-.192,w*.812,.247,0x676765,k.metal)
   })
   bead(g,0,4.111,-.222,w*.85,.283,.389,metal,k.metal)
 })
 bead(g,0,base-.278,.038,w+.013,.101,.123,joint,k.stone)
 socle(g,w,.517,plinth)
}
function endText(g,x,name,num){
 const ink=0xf2e1bd
 if(name){
    title(g,name,x,15.411,.186,1.368,name.length*1.642,ink,true,0x534536)
    title(g,'清华大学自强科技楼',x-.98,15.483,.164,.346,4.543,0x978363,true,0x48392d)
 }
 if(num){
    title(g,String(num),x-.421,6.943,.204,.812,1.897,ink)
    title(g,'号楼',x+.454,6.977,.184,.632,1.356,ink,true)
 }
}
function airStack(g,w,rows=12){
 const limit=H-2.521,start=1.877
 const h=limit-start,step=h/rows
 blank(g,w,0,H,0xd3c6b5)
 row(rows,step,y=>{
    const Y=start+h*.5+y-step*.414
    louvers(g,0,Y,.064,w-.844,step*.837)
    skin(g,0,Y-.162,.072,w-.472,.094,0xf0e0cc,k.stone)
 })
 M(g,()=>{
    for(const s of BOTH)post(g,s*(w*.5-.21),.271,.127,.314,limit-.047,.271,0xd1c2ae,k.stone)
 })
}
function westEntrance(ctx,g,w,id){
 const dir=id===713?1:-1
 const shoulder=ledge,chase=10.889,field=w-shoulder-chase
 const core=dir*(shoulder-chase)*.5
 // First and second towers mirror the service joint. The recessed
 // outer face contains one line of windows and the name of Baichuan.
 g.frame(core,0,0,()=>{
    wallField(ctx,g,field,16,10,{entry:{x:dir*1.156,width:8.112,depth:3.381,h:5.163,level:.524}})
    for(const s of BOTH){
       const X=s*(field-.728)*.5
       post(g,X,.089,-.718,.814,H-.091,1.596,stone,k.wall)
       M(g,()=>seams(g,X,.673,.103,.806,H-.709,stone,{step:1.061,vertical:false,fade:.112}))
    }
 })
 const x=-dir*(w-shoulder)*.5
 g.frame(x,-deep,0,()=>{
    const slotW=2.616,blankW=shoulder-slotW
    g.frame(-dir*slotW*.5,0,0,()=>{
       blank(g,blankW,0,brow)
       if(id===695)endText(g,.241,'百川楼',1)
    })
    g.frame(dir*blankW*.5,0,0,()=>slot(ctx,g,slotW,brow))
 })
 g.frame(-dir*(w*.5-shoulder),-deep*.5,dir*Q,()=>blank(g,deep+.011))
 const ventX=dir*(w-chase)*.5
 g.frame(ventX,-1.193,0,()=>{
    airStack(g,chase-.018,12)
    post(g,dir*(chase*.5-.194),.019,.332,.453,H,1.913,stone,k.stone)
 })
 g.frame(dir*(w*.5-chase),-.604,-dir*Q,()=>blank(g,1.221))
 // A grille in a low projecting airwell is a useful landmark beside
 // each entrance. It also defines the limit of the bicycle strip.
 g.frame(core-dir*(field*.5-5.168),0,0,()=>{
    const h=id===695?5.728:4.583
    slab(g,0,.076,.987,6.836,h,2.188,0xd9ceba,k.stone)
    for(const s of BOTH)g.frame(s*3.429,1.119,-s*Q,()=>louvers(g,0,.663,.022,1.287,h-1.411))
    louvers(g,0,.673,2.116,5.561,h-1.413)
    slab(g,0,h+.076,1.098,6.921,.148,2.217,0xc9bca8)
    for(const s of BOTH)post(g,s*.928,.666,2.198,.087,h-1.369,.068,alum,k.metal)
 })
}
function outerWest(ctx,g,d){
 const span=d-4.463
 // In the west photograph the two end frames stop one small step
 // below the main walls. Each has just six lights across the gable.
 const topBand=49.075
 g.frame(0,0,0,()=>{
    stoneGrid(ctx,g,span,base,topBand,10,6,{width:.664,height:.751})
    bays(g,span,topBand,brow-topBand,1,6,{c:stone,ww:.649,wh:.742,style:'curtain',depth:.641,metal,glass,seam:0})
    bays(g,span,.038,base-.023,1,6,{c:stone,ww:.638,wh:.791,style:'curtain',depth:.483,metal,glass,seam:0})
    socle(g,span,.637,plinth)
    bead(g,0,base-.237,-.081,span,.168,.272,0xb1a89a,k.stone)
    bead(g,0,brow-.223,-.147,span,.237,.458,cap,k.stone)
    M(g,()=>{
       bead(g,0,4.164,-.268,span,.239,.217,metal,k.metal)
       bead(g,0,topBand+3.382,-.422,span,.176,.207,metal,k.metal)
       row(6,span/6,u=>{
          post(g,u,topBand+.583,-.456,.092,5.497,.173,metal,k.metal)
          post(g,u,.761,-.296,.117,base-1.341,.157,metal,k.metal)
       })
    })
 })
 for(const s of BOTH){
    const b=(d-span)*.5
    g.frame(s*(d-b)*.5,0,0,()=>blank(g,b,0,brow))
 }
}
function rear(ctx,g,w,id){
 // The rear plant core alternates between a broad strip of grilles and
 // a blue stair reveal. It does not repeat the big sheltered entrance.
 const dir=id===695?1:-1
 const strip=5.261,core=ledge,W=w-strip-core
 g.frame(dir*(core-strip)*.5,0,0,()=>{
    wallField(ctx,g,W,18,11,{small:true})
    g.frame(-dir*W*.276,.071,0,()=>{
       foyer(ctx,g,0,.198,1.017,4.639,3.617,3,metal,glass,0x956c53)
       box(g,0,3.871,.919,5.696,.197,2.093,pipe,k.metal)
       downlight(ctx,g,0,3.861,1.373,.399,.133)
    })
 })
 g.frame(-dir*(w-core)*.5,0,0,()=>{
    g.frame(-dir*1.361,0,0,()=>blank(g,core-2.722,0,brow))
    g.frame(dir*(core-2.722)*.5,0,0,()=>slot(ctx,g,2.722,brow))
    if(id===695){
       g.frame(-dir*(core*.5-.967),.114,0,()=>louvers(g,0,1.194,0,1.237,6.543))
    }
 })
 g.frame(dir*(w-strip)*.5,0,0,()=>{
    blank(g,strip)
    if(id===713)M(g,()=>bead(g,0,2.374,.083,1.263,.511,.164,joint,k.metal))
 })
}
function westTower(ctx,g,id,w,d){
 const f=d*.5,e=w*.5
 g.frame(0,id===713?f:-f,id===713?0:PI,()=>westEntrance(ctx,g,w,id))
 g.frame(0,id===713?-f:f,id===713?PI:0,()=>rear(ctx,g,w,id))
 const a=id===713?1:-1
 g.frame(-e,-a*deep*.5,Q,()=>outerWest(ctx,g,d-deep))
 g.frame(e,0,-Q,()=>{
    // Most of this return is contained inside the adjoining tower.
    blank(g,d,0,H-.19,0xd7cbb8)
    g.frame(a*(f-3.884),.527,0,()=>slot(ctx,g,2.573,H-.484))
    M(g,()=>{
       for(const x of BOTH)skin(g,a*(f-3.891)+x*1.563,.44,.152,.034,H-.622,joint,k.stone)
    })
 })
 // The shallow notches can be seen in plan from both the white stone
 // shoulder and the louvred link on the opposite side.
 const lowX=-e+ledge*.5,lowZ=-a*deep*.5
 deck(g,area(lowX,lowZ,ledge,d-deep),brow,.459,stone,{edge:i=>i!==1,clay:0x9f9b8c,cap:0xc8bba8})
 g.frame(-e+ledge,lowZ,Q,()=>blank(g,d-deep,brow,H-brow))
 M(g,()=>{
    for(const s of BOTH){
       const z=lowZ+s*(f-deep*.5-2.453)
       bead(g,lowX,brow+.063,z,4.881,.232,3.172,0x7b9395,k.dark)
       row(5,1.121,u=>top(g,lowX+u,brow+.311,z,.099,3.226,0xc7c4b0,k.metal))
    }
 })
 const outline=[[-e+ledge,f],[e-10.889,f],[e-10.889,f-1.193],
   [e,f-1.193],[e,-f],[-e+ledge,-f]].map(([x,z])=>[x,z*a])
 if(a<0)outline.reverse()
 zqRoof(ctx,g,id,outline,w,d)
}
function highCorner(ctx,g,w,id){
 const D=id===714?1:-1
 const pad=4.016,core=5.226,body=w-core-pad
 // Foreground of the Lyu Dalong photograph: paired high windows over
 // a lower continuous row, then a long bank of narrow black grilles.
 const c=D*(core-pad)*.5
 g.frame(c,0,0,()=>{
    wallField(ctx,g,body,18,11,{small:true,width:.657})
    const s=D,x=s*body*.121
    if(id===714){
       g.frame(x-3.464,.129,0,()=>{
          const W=body*.602
          slab(g,0,.05,.578,W,4.442,1.322,0xe0d3bf,k.stone)
          row(13,W/13,u=>louvers(g,u,1.219,1.253,W/13*.641,2.879))
          bead(g,0,4.471,.613,W+.114,.153,1.451,cap,k.stone)
       })
       g.frame(-body*.226,.198,0,()=>{
          ribbon(g,0,4.524,.493,8.462,3.814,6,{casework:metal,glass:0x426373,division:.768,opening:0})
          box(g,0,4.369,1.031,9.097,.263,2.262,pipe,k.metal)
          for(const s of BOTH)segment(g,[s*3.681,4.631,2.137],[s*3.704,7.902,.582],.058,alum,k.metal)
       })
    }else{
       g.frame(-body*.189,.065,0,()=>{
          foyer(ctx,g,0,.211,.973,5.134,3.742,4,metal,glass,0x97825c)
          box(g,0,3.933,1.014,5.587,.186,2.234,pipe,k.metal)
          downlight(ctx,g,0,3.932,1.436,.38)
       })
    }
 })
 g.frame(D*(w-pad)*.5,0,0,()=>{
    blank(g,pad)
    if(id===714)endText(g,.456,'吕大龙楼')
 })
 g.frame(-D*(w-core)*.5,0,0,()=>{
    g.frame(-D*.893,0,0,()=>blank(g,core-1.786))
    ribbon(g,D*(core-1.786)*.5,.064,-.306,1.921,H-.064,1,{rows:14,opening:0,jambs:0,glass:0x3e5b6e,division:0})
 })
}
function easternEnd(ctx,g,d,id){
 const D=id===714?1:-1
 const pad=5.316,field=d-pad-1.534
 g.frame(-D*(pad-1.534)*.5,0,0,()=>wallField(ctx,g,field,5,5,{small:true,width:.682,foot:id!==714}))
 g.frame(D*(d-pad)*.5,0,0,()=>blank(g,pad))
 g.frame(-D*(d-1.534)*.5,0,0,()=>blank(g,1.534))
 if(id===714){
    // Garage on the south-east corner. The short apron turns onto the
    // eastern service road, which runs close to the building here.
    const x=-2.14
    g.frame(x,0,0,()=>{
       bays(g,field,4.667,base-4.663,1,7,{c:stone,ww:.647,wh:.719,style:'normal',seam:1.442,metal,glass})
       for(const s of BOTH)post(g,s*8.719,.041,-.991,2.257,4.727,2.073,plinth,k.stone)
       bead(g,0,4.412,-.861,field,.394,1.891,plinth,k.stone)
       bead(g,0,base-.213,.027,field,.102,.138,joint,k.stone)
    })
    g.frame(x,-1.847,0,()=>{
       const h=4.671
       slab(g,0,.093,.521,15.791,h,1.413,0xbfb09c,k.stone)
       box(g,0,h-.262,.963,16.014,.674,2.023,0xb69e83,k.stone)
       for(const s of BOTH){
          louvers(g,s*6.117,.961,1.261,2.392,2.969)
          post(g,s*4.395,.099,1.494,.261,h,1.044,0xcfbda5,k.stone)
          downlight(ctx,g,s*2.591,h-.278,1.759,.43,.132)
       }
       skin(g,0,.162,1.281,8.629,4.147,0x665b50,k.metal)
       M(g,()=>{
          row(16,.241,v=>skin(g,0,2.223+v,1.329,8.492,.179,0x8a8073,k.metal))
          skin(g,-2.793,.179,1.404,1.294,2.819,0x50483e,k.metal)
          skin(g,-2.793,.206,1.419,1.129,2.71,0x73736a,k.metal)
       })
    })
 }
}
function lowerCourt(ctx,g,w,id){
 const s=id===715?1:-1,left=4.433,right=3.571,field=w-left-right
 g.frame(s*(left-right)*.5,0,0,()=>{
    wallField(ctx,g,field,17,7,{tall:true,width:.676,height:.727,small:true})
    if(id===715)M(g,()=>row(6,field/7,u=>post(g,u,crown,.292,.553,H-crown+.303,.68,stone,k.stone)))
 })
 g.frame(-s*(w-left)*.5,0,0,()=>blank(g,left))
 g.frame(s*(w-right)*.5,0,0,()=>{
    blank(g,right)
    g.frame(0,.109,0,()=>ribbon(g,0,.751,0,1.772,H-1.322,1,{rows:14,glass:0x3f6674,division:.661,casework:metal,opening:0}))
 })
}
function eastTower(ctx,g,id,w,d){
 const sign=id===714?1:-1
 g.frame(0,d*.5*sign,sign>0?0:PI,()=>highCorner(ctx,g,w,id))
 g.frame(0,-d*.5*sign,sign>0?PI:0,()=>lowerCourt(ctx,g,w,id))
 g.frame(w*.5,0,-Q,()=>easternEnd(ctx,g,d,id))
 g.frame(-w*.5,0,Q,()=>{
    blank(g,d)
    // This wall faces into the narrow step between the four towers.
    g.frame(-sign*(d*.5-3.892),.061,0,()=>{
       ribbon(g,0,.811,0,1.918,H-1.439,1,{rows:14,style:'curtain',opening:0,division:.776,casework:pipe,glass})
       skin(g,-1.791,.291,.117,.054,H-.882,joint,k.stone)
    })
 })
 zqRoof(ctx,g,id,area(0,0,w,d),w,d)
}
export function zqTower(ctx,g,id,w,d){
 if(id===713||id===695)westTower(ctx,g,id,w,d)
 else eastTower(ctx,g,id,w,d)
 g.emit()
}
