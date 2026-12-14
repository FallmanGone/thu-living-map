// The Third Building. Blocks 1 and 2 share the western door. The third
// entrance looks south across a piazza to their bronze inscription.
import {
 shop,level,M,L,N,k,PI,Q,TAU,BOTH,max,min,round,cos,sin,abs,list,row,along,arc,ring,port,
 box,post,slab,bead,skin,top,panel,board,seams,area,rect,face,reveal,roof,parapet,ribbon,label,
 door,glyphs,downlight,steps,rails,roofHatch,condensers,lamp,tint,vary,steel,chrome,blue,
 alum,ink,slate,night,ash,grey,grout,limestone,sand,zinc,ivory,putty
} from './civilKit.js'
import {gutter,strip} from './civilGarden.js'

const chalk=0xe0c9a8,pale=0xe1d2b9,caseStone=0xc6b094,stone=0xcfbc9e,light=0xeadac0
const tobacco=0x92594a,pewter=0x665553,charcoal=0x3e3838,base=0x9d8d7b,marble=0xe2e0d5
const thirdY=19.338,courtY=13.179,lobby=.924
const narrow=2.619
function joints(g,x,y,z,w,h,c,step=1.125){
 const n=max(1,round(h/step))
 level(g,146,()=>row(n-1,h/n,v=>skin(g,x,y+h*.5+v,z+.013,w,.026,tint(c,.774),k.wall)))
}
function cutStone(g,x,y,z,w,h,d,c=stone,step=1.184){
 slab(g,x,y,z-d*.5,w,h,d,c,k.wall)
 joints(g,x,y,z,w,h,c,step)
 L(g,()=>{
   for(const a of BOTH)skin(g,x+a*(w-.043)*.5,y,z+.009,.036,h,a<0?tint(c,1.099):tint(c,.934),k.wall)
 })
}
function cornice(g,x,y,z,w,h,d,c=chalk){
 slab(g,x,y,z-d*.5,w,h,d,c,k.wall)
 level(g,146,()=>row(max(0,round(w/2.612)-1),w/max(1,round(w/2.612)),u=>skin(g,x+u,y,z+.012,.024,h,tint(c,.784),k.wall)))
 M(g,()=>{
    bead(g,x,y+h-.044,z-d*.5+.021,w+.054,.063,d+.044,tint(c,1.114))
    bead(g,x,y-.038,z-.163,w,.043,.216,tint(c,.616))
 })
}
function bronzePlate(g,x,y,z,j){
 slab(g,x,y-.402,z,1.137,.804,.096,0xa56034,k.metal)
 M(g,()=>{
   panel(g,x,y-.375,z+.052,1.094,.763,0xbf7950,k.gold)
   g.sign('第三教室楼',x,y+.107,z+.066,.933,.281,0x352d2c)
 })
 N(g,()=>{
    if(j)g.sign(j===3?'三段':'一、二段',x,y-.208,z+.067,j===3?.226:.493,.104,ink)
    row(12,.053,u=>skin(g,x+u,y-.096,z+.064,.039,.061,0x69523d,k.metal))
 })
}
function poster(g,x,y,z,s=1){
 M(g,()=>{
    slab(g,x,y,z,.761*s,1.185*s,.118*s,pewter,k.metal)
    panel(g,x,y+.039*s,z+.062*s,.692*s,1.118*s,0xede2c9)
    panel(g,x,y+.91*s,z+.069*s,.667*s,.211*s,0x78465a)
    row(7,.078*s,u=>skin(g,x,y+.569*s+u,z+.072*s,.518*s,.021*s,0x967e6b,k.stone))
 })
}
function portico(ctx,g,x,z,three){
 g.frame(x,z,0,()=>{
   const w=three?12.646:17.86,h=4.414,r=three?2.973:3.347
   const roofW=three?w+.359:w+3.726
   // Black doors, narrow fixed sidelights, purple safety strip. The door
   // panels occur in three equal sets only at the entrance to 1 and 2.
   panel(g,0,.01,.014,w,h,stone)
   const n=three?2:3,p=three?3.33:3.493
   row(n,p,(X,i)=>{
     const d=p-.286
     panel(g,X,lobby-.047,.108,d+.113,3.354,night,k.metal)
     door(g,X,lobby,.132,d-.18,2.621,{n:three?2:4,trim:charcoal,glass:0x3f5660})
     ribbon(g,X,lobby+2.607,.118,d-.133,.621,three?2:3,{casework:ink,division:0,opening:0,glass:0x475760})
     for(const s of BOTH)post(g,X+s*d*.5,lobby,.152,.116,3.258,.202,charcoal,k.metal)
     L(g,()=>row(8,.171,v=>skin(g,X+v,lobby+1.137,.246,.049,.038,light,k.stone)))
   })
   for(const s of BOTH){
      const u=s*(w+n*p)*.25,W=(w-n*p)*.5
      board(g,u,.089,.148,W-.043,h-.071,chalk,{step:1.438,width:1.173,fade:.101})
      cutStone(g,s*(w*.5-.211),.017,.324,.491,h,.529,chalk)
      slab(g,s*(w*.5-.26),0,.582,.624,.843,1.214,caseStone)
      if(three)cutStone(g,s*4.047,lobby,r-.474,.67,h-lobby,.769,stone)
   }
   bronzePlate(g,-n*p*.5-(three?1.251:1.853),2.961,.26,three?3:1)
   poster(g,n*p*.5+.846,1.694,.239,.843)
   cornice(g,0,h,r,roofW,.798,r+.221,pale)
   top(g,0,h+.814,r*.5,roofW-.287,r-.139,0xb8b1a2,k.stone)
   row(three?4:6,three?2.433:2.425,(u,i)=>downlight(ctx,g,u,h+.022,r*.488,i%2===1?.349:.093,.189))
   const run=.353,landing=three?2.531:1.478,count=5
   slab(g,0,.031,landing*.5,three?10.671:13.127,lobby-.035,landing,0xbdb3a6)
   g.flat(0,lobby+.006,.849,n*p+.326,1.431,0x716e68,0,k.metal)
   row(n,p,u=>top(g,u,lobby+.013,.724,p-.14,1.214,0x514a43,k.metal))
   for(let j=0;j<count;j++){
      const a=landing+(j+.5)*run,v=lobby-j*(lobby-.137)/count,span=(three?10.417:13.359)+j*.298
      slab(g,0,.078,a,span,v-.107,run+.009,0xb4aba3)
      bead(g,0,v-.052,a+.016,span+.031,.055,run+.061,marble)
      L(g,()=>row(10,span/10,u=>top(g,u,v+.008,a+.012,span/10-.014,run+.019,vary(g,marble,.06))))
   }
   top(g,0,.301,landing+count*run-.044,three?11.111:14.281,.08,0xe2b646,k.paint)
   gutter(g,0,landing+count*run+.326,three?16:21,0,.179)
   if(three){
     // Accessible side approach on the west side of the south door.
     const u=-5.031,v=1.009,end=-14.273
     for(const s of BOTH){
       const a=v+s*.909
       g.quad([end,0,a],[u,0,a],[u,lobby,a],[end,.168,a],ash,k.stone)
       rails(g,end,.162,a,u,lobby,a,6,alum,.927,.037,2)
     }
     g.quad([end,.16,v-.909],[end,.16,v+.909],[u,lobby,v+.909],[u,lobby,v-.909],limestone,k.stone)
   }
 })
}
// Stone piers across several floors, between terracotta spandrels made of
// many narrow vertical reeds. Their side returns are deeper at the west door.
function piers(g,x,z,w,y,h,n,Nfloor,opt={}){
 const {width=.493,depth=.652,trim=chalk,color=tobacco,close=false,
      glazing=0x5a7480,profile=charcoal,split=3,crown=.813,apron=.872}=opt
 const p=(w-width)/n,d=(h-y-crown+.331)/Nfloor,bay=p-width+.066,back=z-depth
 panel(g,x,y,back-.074,w,h-y,0x63544c,k.wall)
 g.frame(x,back,0,()=>{
   for(let j=0;j<Nfloor;j++){
     const Y=y+d*j,foot=j===0?apron:d*.313,start=Y+foot
     const topY=y+(j+1)*d-.202
     panel(g,0,Y,-.002,w-.034,foot+.081,color,k.wall)
     row(n,p,(u,i)=>{
       const glass=topY-start
       if(glass>.208)ribbon(g,u,start,.029,bay,glass,split,{casework:profile,glass:glazing,
           opening:close?0:.06,jambs:0,division:.673,bar:.054,foot:false})
       if(j===Nfloor-1)panel(g,u,topY,.011,bay,.457,color,k.wall)
       L(g,()=>{
          const ribs=max(4,round(bay/.159))
          row(ribs,bay/ribs,v=>skin(g,u+v,Y+.011,.019,.026,foot,vary(g,tint(color,.829)),k.wall))
          row(split-1,bay/split,v=>post(g,u+v,start,.041,.078,glass,.115,profile,k.metal))
          bead(g,u,start-.085,.109,bay+.093,.095,.277,tint(color,.858),k.wall)
       })
     })
   }
   row(n+1,p,(u,i)=>{
     cutStone(g,u,y,depth,width,h-y,depth+.138,trim,1.116)
     if(i%4===0&&i>0&&i<n)M(g,()=>skin(g,u,y,depth+.017,.037,h-y,tint(trim,.676),k.wall))
   })
   cornice(g,0,h-crown,depth+.017,w+.056,crown,depth+.18,trim)
 })
}
// Horizontal lintel and sill courses on the other elevations. Narrow
// stone uprights divide the groups of windows into threes.
function bands(g,x,z,w,y,h,n,f,opts={}){
 const {group=3,shank=.394,glass=0x617986,color=stone,piers=.553,trim=charcoal,
  ratio=.549,lower=.252,split=3,cap=.521,slit=false,offset=.047}=opts
 const p=(w-piers)/n,d=(h-y-cap)/f
 g.frame(x,z,0,()=>{
   board(g,0,y,-.173,w+.023,h-y,color,{step:1.317,width:2.411,fade:.133})
   for(let j=0;j<f;j++){
      const Y=y+j*d,a=Y+d*lower,H=d*ratio
      const s=(d-H)*.5
      slab(g,0,Y,-.113,w+.031,d*lower,.247,color,k.wall)
      slab(g,0,a+H,-.083,w+.011,d-H-d*lower,.248,color,k.wall)
      row(n,p,(u,i)=>{
         const b=p-shank,sill=slit?b*.82:b
         const c=slit&&i===n-1?u-.124:u
         ribbon(g,c,a,-.101,sill,H,split,{casework:trim,glass,jambs:0,division:slit?0:.714,opening:.063})
         level(g,146,()=>{
           bead(g,c,a-.053,.03,sill+.092,.093,.278,tint(color,1.077))
           if(!slit)row(split-1,sill/split,v=>skin(g,c+v,a,-.031,.061,H,trim,k.metal))
         })
         if(i>0&&i%group!==0)post(g,u-p*.5,a-.031,.014,shank+.026,H+.063,.263,color,k.wall)
      })
      M(g,()=>skin(g,0,Y+.053,.043,w,.031,tint(color,.758),k.stone))
   }
   row(n+1,p,(u,i)=>{
     if(i%group===0||i===n)cutStone(g,u,y,offset,piers,h-y,.276,chalk,1.243)
   })
   cornice(g,0,h-cap,.052,w+.076,cap,.291,chalk)
 })
}
function lineRoof(g,x,z,w,d,h,col=0xb4ada0,details=false){
 const a=area(x,z,w,d)
 g.slab([a],h-.277,.282,ash,k.wall)
 roof(g,a,h+.018,col)
 ring(g,a,(W,i)=>{
   parapet(g,W,h-.039,.465,stone,{cap:pale,d:.247,over:.036,joint:2.281})
   if(details&&i%2===0){
      M(g,()=>{
        bead(g,0,h+.109,-.52,W-.496,.031,.18,grout,k.stone)
        row(4,W/4,u=>g.cyl(u,h+.083,-.556,.124,.126,.082,slate,8,k.metal))
      })
   }
 })
}
function memory(g){
 // Keep the footprint and the bronze shadow of the small memorial inset.
 // The text and a low central relief are legible individually at close zoom.
 const w=3.076,h=2.786
 slab(g,0,1.348,0,w,h,.134,0xbdaf9d,k.wall)
 slab(g,0,1.422,.034,w-.116,h-.169,.173,0xd4c7b5,k.stone)
 M(g,()=>{
    panel(g,0,2.531,.141,1.431,1.396,0xad9881)
    slab(g,0,2.688,.169,1.161,1.143,.098,0x83634c,k.metal)
    g.sign('施滉',0,3.256,.225,.896,.532,0x463426)
    row(5,.083,v=>skin(g,0,2.021+v,.137,2.41+.266*g.rand(),.028,0x514947,k.wall))
    row(4,.613,u=>slab(g,u,1.281,.289,.478,.083,.831,caseStone))
 })
}
function west(ctx,g){
 g.frame(-29.596,0,Q,()=>{
   board(g,0,.028,-.827,45.112,courtY-.036,stone)
   for(const s of BOTH){
     const u=s<0?-19.451:19.174,w=s<0?6.212:6.767
     cutStone(g,u,0,.043,w,courtY,.914,pale,1.373)
     level(g,146,()=>row(2,w/3,v=>skin(g,u+v,.012,.061,.019,courtY-.036,caseStone,k.wall)))
     if(s<0)g.frame(u,.093,0,()=>memory(g))
     else for(const a of BOTH){
       const name=a>0?'严谨勤奋':'求实创新',v=u+a*.839
       level(g,267,()=>glyphs(g,name,v,a>0?8.136:6.933,.11,1.161,7.818,0x423933,true))
     }
   }
   const w=32.132
   piers(g,-.29,.012,w,.04,courtY,13,3,{color:0x94574b,depth:.771,width:.493,trim:pale,crown:1.008})
   portico(ctx,g,4.868,.282,false)
   // Return walls and a transparent service door on the quiet side.
   for(const s of BOTH)g.frame(4.868+s*8.927,.119,-s*Q,()=>panel(g,0,.085,0,1.863,4.421,stone))
   cutStone(g,-6.036,.054,.114,1.278,4.336,.907,stone)
   bead(g,-10.021,.052,.047,10.417,.357,.341,base)
   post(g,-15.843,.09,.106,.136,courtY-.13,.189,tint(chalk,.858),k.metal)
 })
}
function easternEnd(g,z,d,n,wing){
 g.frame(wing===1?29.59:29.232,z,-Q,()=>{
    const x=-d*.183,W=d*.578,v=d*.313
    board(g,0,.02,0,d,courtY,stone,{step:1.067,width:1.882})
    for(let j=0;j<n;j++){
       const h=wing===1?4.111:3.876
       const y=1.192+j*h
       ribbon(g,x,y,.062,W,.574*h,3,{casework:charcoal,glass:0x576f7b,division:.653,opening:.157})
       ribbon(g,v,y+.41,.023,d*.226,1.37,3,{casework:charcoal,division:0})
       M(g,()=>{
         bead(g,x,y-.113,.113,W+.138,.107,.227,tint(stone,1.104))
         bead(g,v,y+.311,.119,d*.229,.084,.247,tint(stone,1.131))
       })
    }
    for(const a of BOTH)cutStone(g,a*(d*.5-.319),.087,.227,.649,courtY,.389,pale)
    cornice(g,0,courtY-.717,.194,d+.055,.758,.511)
    M(g,()=>{
        const u=d*.134
        post(g,u,.111,.139,.163,courtY,.264,tint(stone,.947),k.metal)
        row(2,.624,v=>{
           panel(g,-d*.455,.829+v,.246,.857,.475,charcoal,k.metal)
           row(4,.103,h=>skin(g,-d*.455,.831+v+h,.259,.847,.029,pewter,k.metal))
        })
        slab(g,-d*.374,.513,.251,.37,.412,.124,0xad3f33,k.metal)
        row(3,.07,u=>skin(g,-d*.374+u,.641,.322,.049,.188,0xe9cfaa,k.stone))
    })
 })
}
function firstAndSecond(ctx){
 const g=shop(ctx,428)
 west(ctx,g)
 g.emit()
 g.frame(0,22.551,0,()=>{
    bands(g,0,0,59.118,.07,courtY,18,3,{group:3,shank:.465,piers:.871,split:3})
    bead(g,0,.011,.139,59.19,.377,.296,base)
    for(const a of BOTH){
       post(g,a*27.384,.104,.239,.14,courtY-.16,.168,tint(chalk,.826),k.metal)
       row(4,2.817,v=>bead(g,a*27.384,v,.219,.184,.066,.186,pewter,k.metal),5.923)
    }
 })
 easternEnd(g,13.533,18.038,3,1)
 // On the two sides of the inner garden the classroom and auditorium
 // windows differ in length. A flight of steps leads out of the west lobby.
 g.frame(5.135,4.512,PI,()=>bands(g,0,0,48.931,.052,courtY,15,3,{group:3,color:caseStone,split:3}))
 g.frame(-19.323,-1.746,-Q,()=>{
    bands(g,0,-.237,12.514,.046,courtY,4,3,{group:2,color:stone})
    slab(g,0,.012,-.142,6.517,4.124,.593,stone,k.wall)
    door(g,0,lobby,.211,4.253,2.921,{n:4,trim:charcoal})
    cornice(g,0,3.984,1.772,6.934,.44,1.958,pale)
    downlight(ctx,g,0,3.984,.826,.433)
    steps(g,0,.22,4.568,lobby,5,.381,1.385,.133,pale)
 })
 g.emit()
 g.frame(4.961,-8.023,0,()=>{
   const h=12.984
   piers(g,0,.031,48.571,.046,h,15,2,{color:0xbe9c81,depth:.513,width:.581,trim:chalk,crown:.961,apron:1.263})
   for(const s of BOTH){
     cutStone(g,10.143*s,.043,.087,1.113,h,.778,stone)
     cutStone(g,23.879*s,.043,.087,.824,h,.778,stone)
   }
   cornice(g,0,h-.124,.154,48.665,.398,.773,stone)
 })
 easternEnd(g,-15.27,14.536,3,2)
 g.frame(-.179,-22.564,PI,()=>{
    board(g,0,.07,-.277,58.812,courtY-.079,stone)
    for(const s of BOTH){
        const x=s*11.528
        bands(g,x,0,21.512,.062,courtY,7,2,{group:4,ratio:.712,lower:.125,piers:.7})
        cutStone(g,s*23.091,.071,.028,1.228,courtY,.471,chalk)
        bands(g,s*26.559,.062,5.709,.046,courtY,2,3,{split:2,color:stone})
    }
    cutStone(g,0,.016,.691,1.741,courtY-.041,.976,stone)
 })
 g.emit()
 const outline=[[-29.59,22.55],[29.59,22.55],[29.59,4.51],[-19.32,4.51],[-19.32,-8.018],[29.232,-8.018],[29.232,-22.56],[-29.59,-22.56]]
 g.slab([outline],courtY-.18,.184,stone,k.wall)
 roof(g,outline,courtY+.017,0xb6aea2)
 ring(g,outline,w=>parapet(g,w,courtY-.019,.427,pale,{d:.245,cap:0xd8c6af}))
 // Two low humps above the sloping lecture rooms, with a short steel
 // skylight between them. Ventilation follows the orthophotograph.
 for(const [x,d] of [[-12.41,16.331],[12.106,12.817]]){
    const z=-18.969,y=courtY+.013
    const w=d*.5
    slab(g,x,y,z,d,.796,6.683,stone,k.wall)
    g.quad([x-w,y+1.941,z-3.342],[x+w,y+1.941,z-3.342],[x+w,y+.803,z+3.342],[x-w,y+.803,z+3.342],0xbfb3a0,k.roof)
    for(const q of BOTH)g.tri([x+w*q,y+.792,z-3.342],[x+w*q,y+1.939,z-3.342],[x+w*q,y+.792,z+3.342],base,k.wall)
    slab(g,x,y+.786,z-3.264,d,1.144,.154,caseStone,k.wall)
    M(g,()=>row(6,d/6,u=>g.beam([x+u,y+.843,z+3.342],[x+u,y+1.97,z-3.34],.037,pale,4,k.metal)))
 }
 slab(g,.712,courtY,-18.858,9.481,.861,5.564,grey,k.metal)
 top(g,.712,courtY+.887,-18.858,9.148,5.218,0x7b9299,k.dark)
 M(g,()=>row(9,.988,u=>bead(g,.712+u,courtY+.907,-18.858,.062,.074,5.422,alum,k.metal)))
 roofHatch(g,-25.196,courtY,-.016,7.881,4.613,1.86,stone,pale,Q)
 roofHatch(g,18.472,courtY,9.771,11.216,4.587,1.112,putty,ash)
 for(const s of BOTH)condensers(ctx,g,18.811,courtY,10.013+s*3.975,7,s<0?PI:0,.879)
 condensers(ctx,g,-24.474,courtY,-6.489,3,PI)
 g.emit()
}
function northWing(ctx){
 const g=shop(ctx,424),w=66.494,d=16.62,x=-8.076
 const west=x-w*.5,east=x+w*.5
 g.frame(x,8.311,0,()=>{
   // At the southern door one pair of large stone posts carries the slab.
   // Window trios on the upper floors are split by slender ivory jambs.
   bands(g,0,.007,w,.062,thirdY,24,5,{group:4,shank:.391,piers:.751,split:2,cap:.573,ratio:.601})
   portico(ctx,g,-17.789,.464,true)
   for(const a of BOTH){
      cutStone(g,a*(w*.5-2.047),.043,.138,3.901,thirdY,.41,chalk)
      ribbon(g,a*(w*.5-2.052),2.314,.152,2.341,14.641,2,{rows:4,division:.736,glass:0x50666e})
   }
   bead(g,0,0,.143,w,.311,.346,base)
   for(const u of [-9.284,18.984])post(g,u,.097,.158,.138,thirdY,.186,ash,k.metal)
 })
 g.emit()
 g.frame(x,-8.311,PI,()=>{
   bands(g,0,0,w,.067,thirdY,20,5,{group:4,shank:.369,piers:.759,split:3,ratio:.578})
   for(const s of BOTH){
     cutStone(g,s*16.238,.034,.073,.874,thirdY,.436,pale)
     post(g,s*17.025,.033,.156,.156,thirdY,.227,putty,k.metal)
   }
 })
 for(const s of BOTH)g.frame(s<0?west:east,0,-s*Q,()=>{
    const left=s<0?-1:1
    board(g,0,.025,.048,d,thirdY,stone,{step:1.574,width:2.521})
    cutStone(g,left*3.498,.041,.198,1.043,thirdY,.371,chalk)
    row(5,3.686,(v,j)=>{
       const y=1.348+j*3.686
       ribbon(g,-left*2.998,y,.119,6.413,1.767,4,{casework:charcoal,division:.7,opening:.054})
       ribbon(g,left*5.42,y+.193,.101,2.257,1.559,2,{casework:charcoal,division:0})
       M(g,()=>{
         bead(g,-left*2.998,y-.061,.182,6.49,.099,.251,tint(chalk,1.083))
         panel(g,0,y+2.379,.095,d,.064,ash)
       })
    })
    cornice(g,0,thirdY-.539,.161,d+.038,.548,.414)
 })
 g.emit()
 lineRoof(g,x,0,w,d,thirdY,0xb1ab9c,true)
 roofHatch(g,1.738,thirdY,-5.131,15.584,4.278,2.094,stone,ash)
 roofHatch(g,-23.892,thirdY,3.993,2.913,2.867,1.252,caseStone,ash,-Q)
 condensers(ctx,g,1.833,thirdY,-1.447,9)
 // The east end stops several storeys below the main roof.
 const X=33.147,width=16.321,D=13.644,H=8.19
 for(const s of BOTH)g.frame(X,s*D*.5,s<0?PI:0,()=>{
    bands(g,0,0,width,.068,H,4,2,{group:2,split:3,color:caseStone})
    bead(g,0,.061,.063,width,.302,.269,base)
 })
 g.frame(41.311,0,-Q,()=>{
   bands(g,0,0,D,.074,H,4,2,{group:2,split:3})
   slab(g,0,.029,.235,6.369,4.287,.47,caseStone)
   door(g,0,.551,.506,4.347,2.934,{n:4})
   cornice(g,0,3.623,1.886,6.511,.438,1.712)
   steps(g,0,.423,4.514,.551,3,.341,.875,.127,pale)
   downlight(ctx,g,0,3.633,1.237,.386)
 })
 lineRoof(g,X,0,width,D,H,0xbfb1a1)
 roofHatch(g,32.421,H,-4.667,3.841,2.861,1.182,caseStone,pale,PI)
 g.emit()
}
function walkway(ctx){
 const g=shop(ctx)
 // A covered crossing between the two rows of cedars. Through it one can
 // see the western end of the sixth classroom on the far side of the road.
 port(g,[198.841,-13.001],[199.554,5.856],w=>{
    const h=4.076,width=4.669
    slab(g,0,h-.332,0,w,.461,width,stone,k.wall)
    slab(g,0,h+.113,0,w,.297,width-.11,ash)
    top(g,0,h+.421,0,w,width-.292,0xb2a69a,k.stone)
    for(const s of BOTH){
      const z=s*width*.5
      g.frame(0,z,s>0?0:PI,()=>{
        cornice(g,0,h-.474,.061,w,.894,.284,pale)
        for(const i of BOTH){
          const x=i*(w*.5-4.022)
          cutStone(g,x,0,-.242,.606,h,.611,stone)
          slab(g,x,0,-.559,.688,.576,.741,base)
        }
        parapet(g,w,h+.409,.288,stone,{d:.188,cap:pale})
        rails(g,-w*.5,h+.643,-.121,w*.5,h+.643,-.121,13,pewter,.743,.031,2)
      })
    }
    for(const u of [-.317*w,0,.317*w])downlight(ctx,g,u,h-.334,0,u===0?.473:.183,.173)
    g.frame(0,0,Q,()=>strip(g,0,0,width+.653,w,.143,0xb2a48a))
 })
 g.emit()
}
export function third(ctx){
 firstAndSecond(ctx)
 northWing(ctx)
 walkway(ctx)
}

