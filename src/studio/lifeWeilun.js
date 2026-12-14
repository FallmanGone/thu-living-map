// Life Sciences, 512. The brick fold running down the west wall is
// expressed again in the saw-like row of dormers. This face contains a
// notice recess, then four split bays. Five granite blocks give the name.
import {
 Q,PI,BOTH,row,middle,M,L,max,round,k,ring,top,slab,bead,post,skin,vary,block,segment,title,
 roof,brickwork,unit,grille,bond,copingLip,metalRoof,condensers,cowls,plantRoom,trunkMain,
 socle,lab,sideDoor,inkstone,clay,umber,lime,verdi,square,lane,trees,margin,bed,parking,
 downlight
} from './lifeKit.js'
import {lantern} from './lifeTower.js'
const H=14.282,brick=0xb9714f,cast=0xc5b6a0,faceX=-26.883
const plan=[
 [-14.19,-35.26],[-14.19,-16.29],[-2.307,-16.29],[-2.307,-22.74],[8.849,-22.74],
 [8.849,-11.153],[3.108,-11.153],[3.108,-7.614],[-12.281,-7.614],
 [-18.769,-3.786],[faceX,-.414],[faceX,29.671],[-20.172,35.309],
 [26.681,35.309],[26.681,21.944],[-11.028,21.944],[-11.028,5.883],
 [-7.091,3.148],[26.681,3.148],[26.681,-35.26]
]
function dormer(g){
 const E=17.833,Z=.336,D=6.608,V=18.479
 slab(g,0,H+.117,-D*.5,3.414,E-H-.118,D+.449,brick,k.brick)
 for(const s of BOTH){
   post(g,s*1.658,H+.174,.172,.238,E-H-.072,.357,cast,k.stone)
   const X=s*1.769
   g.quad([X,E,Z],[X,E,-D],[0,V,-D],[0,V,Z],0x809586,k.metal)
   g.tri([X,E,Z],[0,E,Z],[0,V,Z],clay,k.brick)
   g.tri([X,E,-D],[0,E,-D],[0,V,-D],clay,k.brick)
   g.quad([X,E-.301,Z+.058],[X,E+.041,Z+.058],[0,V+.041,Z+.058],[0,V-.301,Z+.058],cast,k.stone)
   segment(g,[X,E+.026,Z+.07],[0,V+.022,Z+.07],.113,lime,k.metal)
   middle(g,()=>{
     bead(g,X,E-.066,-3.128,.107,.118,7.127,cast,k.metal)
     row(5,1.226,u=>segment(g,[X,E+.034,u-3.128],[0,V+.034,u-3.128],.057,verdi,k.metal))
   })
 }
 bead(g,0,V-.02,-3.138,.133,.108,7.073,0x9faca1,k.metal)
 M(g,()=>g.cyl(0,V+.073,.231,.031,.023,.439,ironGrey,5,k.metal))
}
const ironGrey=0x605b57
function notice(ctx,g,w){
 const h=4.134
 for(const s of BOTH)post(g,s*(w-.457)*.5,.299,-.677,.458,h-.298,1.36,brick,k.brick)
 top(g,0,h,-.584,w,1.581,inkstone)
 skin(g,0,.393,-1.361,w,h,0x784632,k.brick)
 bead(g,0,.024,-1.129,w,1.379,.511,0x9a8a7b)
 for(let j=0;j<3;j++)slab(g,0,.029,.289-j*.542,w,.206+j*.153,.567,0xb4a797)
 M(g,()=>{
   row(4,.922,(u,j)=>{
     slab(g,u,2.487,-1.289,.782,.482,.105,j===1?0xc9b386:0xb98d59,k.gold)
     L(g,()=>row(3,.09,v=>skin(g,u,2.708+v,-1.229,.514,.043,0x7d5735,k.gold)))
   })
 })
 downlight(ctx,g,0,h,-.724,.193,.117)
}
function gallery(ctx,g,w){
 const pitch=5.833,left=-w*.5,entry=w-4*pitch
 g.frame(left+entry*.5,0,0,()=>{
    notice(ctx,g,entry)
    brickwork(g,entry,4.134,H-4.134,2,2,brick,{ww:.347,wh:.529,depth:.221})
    for(const y of [5.741,10.396])row(3,1.032,u=>unit(ctx,g,-.976+u,y,.048,.846))
    copingLip(g,entry,H,.753,cast)
 })
 row(4,pitch,(u,j)=>{
   g.frame(u+entry*.5,0,0,()=>{
     const a=3.553
     brickwork(g,pitch,1.387,H-1.387,3,2,brick,{ww:.468,wh:.544,depth:.264})
     // A green shade at the bottom of each pilaster, and a small pair
     // of openings between the projecting heads.
     const x=-.293
     post(g,x,4.673,.089,a,H-4.667,.633,vary(g,brick,.044),k.brick)
     slab(g,x,4.729,.092,a+.084,.724,.763,cast)
     grille(g,x,1.422,.304,a-.203,3.259,8,7,0xba7051)
     for(const s of BOTH){
        post(g,x+s*(a-.095)*.5,1.361,.121,.177,3.451,.493,brick,k.brick)
        const X=s<0?x-a*.5-.323:x+a*.5+.675
        M(g,()=>skin(g,X,5.357,.034,s<0?.61:1.33,.049,umber,k.brick))
     }
     socle(g,pitch,1.404,0xaea090,0,.003,.117)
     for(const Y of [5.687,10.372])unit(ctx,g,2.064,Y,.052,.896)
     if(j%2===0){
        for(const Y of [3.047,4.212])unit(ctx,g,2.354,Y,.082,.823)
        middle(g,()=>g.cyl(2.721,1.204,.123,.072,.073,11.803,0xd1c4a5,6,k.metal))
     }
     // The paired rows of upright bricks turn out onto each pier.
     g.frame(x,.418,0,()=>{
       for(const y of [5.511,5.839,9.442,9.77])bond(g,a,y,brick)
     })
     copingLip(g,pitch,H,.751,cast)
     bead(g,x,H,.248,a+.088,.759,.696,cast)
     g.frame(x,.161,0,()=>dormer(g))
   })
 })
 for(const y of [5.511,5.839,9.442,9.77])bond(g,w,y,brick)
}
function wall(ctx,g,w,i){
 if(i===8||i===9)return // Faces abut the lantern.
 if(i===10)return gallery(ctx,g,w)
 if(i===11||i===16){
   skin(g,0,0,0,w,H,brick,k.brick)
   if(i===11){
     grille(g,0,1.349,.289,w-2.271,3.521,12,8)
     for(const y of [6.12,10.665])brickwork(g,w-.717,y,2.766,1,3,brick,{z:.347,ww:.478,wh:.821})
   }
 }else{
   const rear=i===18||i===19||i===13
   const n=max(1,round(w/(rear?3.516:3.882)))
   brickwork(g,w,.009,H,3,n,brick,{ww:rear?.532:.485,wh:.556,pillar:.028})
   if(i===0||i===7||i===17){
     const dx=w/n
     row(n,dx,(u,j)=>{
       if(j%3!==0)return
       post(g,u+.084,4.611,.141,dx*.947,H-4.607,.478,brick,k.brick)
       slab(g,u+.08,4.646,.09,dx*.984,.643,.681,cast)
       grille(g,u+.079,1.417,.276,dx*.861,3.178,7,7)
       for(const v of [5.645,10.377])unit(ctx,g,u+.728,v,.368,.842)
     })
   }
   if(w>7.131){
     row(n,w/n,(u,J)=>{
       if((J+i)%3===0){
         for(const y of [5.816,10.422])unit(ctx,g,u-w/n*.316,y,.022,.929)
       }
       if((J+i)%6===2)middle(g,()=>{
         const X=u+w/n*.429
         g.cyl(X,.456,.134,.081,.082,H-.691,0x9b9083,6,k.metal)
         L(g,()=>row(4,3.16,y=>g.cyl(X,6.978+y,.134,.128,.128,.094,ironGrey,6,k.metal)))
       })
     })
   }
 }
 for(const y of [5.323,9.588])bond(g,w,y,brick,.039)
 socle(g,w,1.317,0xad9e89,0,.014,.016)
 copingLip(g,w,H,.742,cast)
}
function plant(ctx,g){
 roof(g,plan,H+.003,0x998e80)
 metalRoof(g,-18.994,H+.823,14.938,35.388,15.14,2.693,Q,0x689884,{left:0,right:5.557})
 metalRoof(g,-5.021,H+.831,-2.133,28.931,10.717,2.512,0,0x79a68e,{left:0,right:4.062})
 // Gutters follow the east parapet and the return of the northern court.
 plantRoom(g,17.662,H+.012,-8.863,6.922,6.13,2.529,3,0,0xb2977e)
 plantRoom(g,-8.116,H+.018,-27.841,7.336,6.461,1.668,3,0,0xa9927c)
 trunkMain(g,[[-1.69,-29.616],[17.014,-29.616],[17.014,-14.571],[24.049,-14.571]],H,.719,.579)
 trunkMain(g,[[-6.039,26.713],[15.283,26.713],[15.283,31.237],[21.736,31.237]],H,.554,.378)
 cowls(ctx,g,-1.649,H+.011,31.644,4,0,.817,2.416)
 cowls(ctx,g,12.072,H+.011,-18.519,4,Q,.897,2.263)
 cowls(ctx,g,22.676,H+.011,-1.895,3,0,.783,2.413)
 condensers(ctx,g,21.729,H+.072,32.061,5)
 condensers(ctx,g,7.438,H+.072,-31.199,6)
 condensers(ctx,g,21.878,H+.082,-23.154,4,Q)
 condensers(ctx,g,13.069,H+.072,-4.698,3,Q)
 M(g,()=>{
   for(const s of BOTH){
     top(g,s*17.07+7.267,H+.023,28.626,.13,11.237,0x84796c,k.metal)
     top(g,17.217+s*6.718,H+.023,-16.307,.133,34.311,0x827a70,k.metal)
   }
 })
}
function blocks(g){
 // Individual granite name stones on the west lawn. The taller second
 // one rests on a small cube and all five lean in slightly different ways.
 const text='生命科学馆'
 g.frame(-33.468,1.904,Q+.039,()=>{
    row(5,1.228,(u,i)=>{
       const h=[1.24,1.374,1.217,1.193,1.302][i],y=[.102,.337,.148,.077,.164][i]
       const roll=[-.045,.031,-.026,.072,-.05][i],z=[-.11,.116,.017,.133,-.08][i]
       block(g,u,0,z,.719,y+.076,.662,0x958872,.087,k.stone,0,true)
       block(g,u,y,z,1.173,h,.918,vary(g,0xcfbfa3,.072),.126,k.stone,roll,true)
       title(g,text[i],u,y+h*.52,z+.479,.824,.876,0x8e4329,false,0xe3c4a2)
    })
 })
}
function court(ctx,g){
 // The west entrance reaches surveyed paths 637 and 858. Leave the
 // planted wedge next to the dark notices clear of parked bicycles.
 square(ctx,g,-28.208,-3.618,6.55,11.534,.142,0xb8a88e,0,1.042)
 lane(ctx,g,[-28.698,-7.466],[-22.561,-13.653],6.732,.148,0xbead91,1.342)
 square(ctx,g,-21.916,-12.984,9.051,4.29,.137,0xbdab97)
 lane(ctx,g,[-29.803,-3.027],[-34.674,-1.061],3.92,.156,0xc3b297)
 ctx.clear(g,-34.81,-1.914,18.49,16.812,true,true)
 blocks(g)
 margin(ctx,g,-29.01,9.011,8.375,1.861,Q,.824,1,{fence:true,trim:0,y:.116})
 margin(ctx,g,-29.043,21.841,14.523,1.917,Q,1.123,2,{trim:.142})
 margin(ctx,g,-38.629,-3.478,8.394,2.041,.036,1.115,0,{fence:true,trim:0,y:.101})
 margin(ctx,g,-17.308,-14.538,6.133,2.516,.023,.831,3,{trim:.133})
 bed(ctx,g,-34.594,8.179,5.204,1.996,Q+.156,4,.958)
 trees(ctx,g,[[-41.021,-16.357,11.519,'scholar',1,1.039],
    [-45.317,-7.092,13.225,'ginkgo',0,1.02],[-37.413,17.675,8.217,'apple',1,1.125],
    [-34.348,28.563,13.456,'plane',0,1.113],[-17.274,-33.432,13.157,'ginkgo',2,.944],
    [-18.941,-23.791,7.167,'apple',0,.742]])
 ctx.garden.pole(g,-32.591,9.751)
 ctx.garden.seat(g,-34.627,12.179,-Q,.053)
 ctx.garden.pole(g,-25.036,-17.999)
 // A small utility court between the wings, with a side door on the
 // north face of the lower arm and a clear exit to the eastern lane.
 square(ctx,g,10.131,11.584,42.435,17.334,.118,0xada18d)
 square(ctx,g,33.114,12.315,13.599,5.13,.126,0xb8ab93)
 square(ctx,g,29.212,-16.834,5.627,43.921,.123,0xb9aa94)
 square(ctx,g,34.009,-15.826,10.89,5.724,.134,0xbbad9d)
 sideDoor(ctx,g,6.762,21.892,3.87,PI)
 square(ctx,g,6.741,19.967,6.038,4.027,.147)
 sideDoor(ctx,g,26.641,-15.907,3.816,-Q)
 margin(ctx,g,13.277,5.216,19.727,3.592,0,.797,3,{y:.264,rocks:false})
 margin(ctx,g,18.993,19.513,13.076,3.825,PI,.957,0)
 margin(ctx,g,-1.776,19.67,9.557,3.431,PI,.817,5)
 trees(ctx,g,[[11.413,5.189,9.781,'ginkgo',2],[21.632,19.749,8.861,'apple',1],
    [34.615,-31.627,12.671,'plane',1,.913],[33.191,29.819,10.811,'ginkgo',2,1.017],
    [33.131,-5.826,8.314,'apple',1,1.024]])
 parking(ctx,g,-8.463,12.193,13,Q,{space:.682,y:.149})
 ctx.garden.pole(g,28.736,7.626,.137)
 ctx.garden.seat(g,16.117,7.554,0,.128)
 ctx.garden.seat(g,19.864,17.077,PI,.137)
 // The small slot in the upper arm is an open service garden.
 square(ctx,g,2.998,-15.221,10.849,14.927,.145)
 lane(ctx,g,[-15.826,-10.771],[-.653,-10.794],2.699,.151)
 sideDoor(ctx,g,2.804,-22.667,3.067)
 bed(ctx,g,4.782,-15.058,5.514,3.429,Q,2,.882,.372,.143)
 trees(ctx,g,[[4.947,-15.573,8.169,'apple',1]])
 // Low parking strip against the river, outside the continuous path.
 parking(ctx,g,-4.916,36.977,18,0,{y:.122,turn:1.137})
 parking(ctx,g,10.191,36.991,21,0,{y:.122,turn:1.264})
 margin(ctx,g,21.634,36.915,7.552,1.946,0,.827,2)
 parking(ctx,g,17.776,-38.666,18,PI)
 margin(ctx,g,-2.617,-38.117,20.941,2.918,PI,1.06,1)
 trees(ctx,g,[[-4.218,-38.251,9.741,'scholar',0],[25.863,-41.61,10.816,'ginkgo',1,1.037]])
}
export function weilun(ctx){
 const wallSite=lab(ctx,512),gate=lab(ctx,512,'lantern'),yard=lab(ctx,512,'court')
 ring(wallSite,plan,(w,i)=>wall(ctx,wallSite,w,i))
 plant(ctx,wallSite)
 wallSite.emit()
 lantern(ctx,gate)
 gate.emit()
 court(ctx,yard)
 yard.emit()
}
