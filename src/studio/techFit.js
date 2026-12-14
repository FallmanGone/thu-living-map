// 信息科学技术大楼 • from the southeast gate four folds lead to the
// red cast-metal letters on the east wall. Each fold carries four belts
// of glazing and five thin blades per storey, continuous round the corner.
import {
 section,k,Q,PI,TAU,BOTH,M,L,N,middle,row,max,round,area,ring,port,box,
 skin,bead,slab,post,top,trim,segment,bays,ribbon,blades,foyer,socle,
 entrance,steps,rails,title,downlight,granite,anodised,alum,chrome,
 steel,brass,tint,vary,courses,kerbstones,flags
} from './techKit.js'
import {fitRoof,atrium} from './techFitRoof.js'
const skinC=0xe1d9cf,pale=0xede7db,seam=0xb8aea1,graphite=0x3e5058,
 smoky=0x4d7383,casing=0x6b7172,rail=0xa1a29b,coral=0xc53931
const Y=4.431,dy=4.097,H=Y+dy*4,T=H+1.331,west=16.721
const facade={c:skinC,glass:smoky,depth:.254,metal:casing,ww:.851,wh:.716,
  style:'ribbon',seam:1.443,fillet:false,head:true}
function castFit(g){
 // Letter strokes stand proud of the stone grid and cast a shallow
 // shadow even when other building labels have been turned off.
 const text=[
   [-1.354,.721,1.085,.226],[-1.762,.01,.262,1.643],[-1.454,.079,.824,.238],
   [-.256,.005,.273,1.638],[1.178,.721,1.408,.226],[1.187,.016,.266,1.641]
 ]
 g.frame(3.361,.132,0,()=>{
    for(const [x,y,w,h] of text){
       box(g,x,T-.89+y-h*.5,.164,w,h,.189,coral,k.metal)
       L(g,()=>{
          skin(g,x,T-.89+y-h*.5+.018,.268,w-.011,h-.043,0xec4b3f,k.metal)
          skin(g,x,T-.89+y+h*.5-.044,.273,w,.032,0xff7261,k.metal)
       })
    }
    title(g,'Future Internet Technology Research Center',4.374,H-2.003,.343,13.357,.717,0xd3cabe,false,graphite)
 })
}
// The lift-out rails are outside the panes. Front edges are retained as
// a broad line from the district view and gain folded cap returns nearby.
function corner(g,w){
 const n=max(2,round(w/2.138))
 bays(g,w,.022,Y-.014,1,max(2,round(w/3.481)),{...facade,wh:.612,ww:.803,base:.772})
 for(let j=0;j<4;j++){
    const b=Y+dy*j,c=vary(g,skinC,.031),glassH=2.876
    g.facade(0,b+.574,-.063,w,glassH,1,n,graphite,0,{kind:'metal',glass:smoky,trim:casing,ww:1,wh:1,style:'curtain'})
    for(const [y,h] of [[b,.58],[b+3.448,.649]]){
       bead(g,0,y,.002,w+.123,h,.217,c,k.wall)
       L(g,()=>row(n*2-1,w/(n*2),u=>skin(g,u,y,.124,.022,h,tint(c,.791),k.wall)))
    }
    for(const y of [b+.631,b+3.371]){
       bead(g,0,y,.011,w+.122,.093,.292,casing,k.metal)
    }
    // A little amber reflection on the upper edge of each sunshade.
    row(5,.496,u=>{
      const y=b+1.991+u
      skin(g,0,y-.036,.323,w+.604,.077,0xa0a19b,k.metal)
      top(g,0,y+.041,.128,w+.598,.391,0xa4a89e,k.metal)
      M(g,()=>skin(g,0,y-.037,.328,w+.61,.025,0x626b6c,k.metal))
    })
    M(g,()=>row(n-1,w/n,u=>post(g,u,b+.591,.016,.073,2.801,.149,graphite,k.metal)))
    L(g,()=>row(n-1,w/n,u=>row(5,.497,v=>top(g,u,b+2.095+v,.123,.109,.393,casing,k.metal))))
 }
 parapetBand(g,w)
}
function parapetBand(g,w){
 bead(g,0,H-.013,.013,w+.139,T-H+.031,.231,skinC,k.wall)
 courses(g,0,H,.137,w,T-H,skinC,.652,1.384)
 M(g,()=>{
    skin(g,0,H-.014,.137,w,.052,seam)
    bead(g,0,T-.121,.059,w+.141,.113,.232,pale,k.wall)
 })
}
function lightFrames(g,x,w,n,exposed=true){
 const p=w/n
 bays(g,w,Y,H-Y,4,n,{...facade,x,ww:.843,wh:.72,depth:.338,style:'curtain'})
 row(4,dy,v=>{
    const y=v+(Y+H)*.5
    bead(g,x,y-.834,-.076,w,.087,.117,casing,k.metal)
    M(g,()=>{
       row(3,.16,u=>skin(g,x,y-1.064+u,-.085,w,.048,0x898f8e,k.metal))
       if(exposed)row(n,p,u=>{
          const X=x+u
          for(const t of BOTH)skin(g,X+t*p*.298,y-1.37,-.018,.061,.546,casing,k.metal)
          if(g.rand()>.244)return
          // A vent panel swings just out of the dark ribbon.
          const a=X-.854,b=X+.371,j=y-.049,h=y+1.316
          g.quad([a,j,.201],[b,j,.201],[b,h,-.176],[a,h,-.176],0x697c7f,k.dark)
          L(g,()=>{
            for(const u of [a,b])segment(g,[u,j,.21],[u,h,-.169],.069,chrome,k.metal)
            bead(g,X-.251,j,.227,1.291,.073,.068,chrome,k.metal)
          })
       })
    })
 })
}
function eastWall(g){
 g.frame(57.083,19.369,-Q,()=>{
   g.frame(7.243,0,0,()=>corner(g,14.486))
   const w=63.819-14.486,x=14.486+w*.5
   lightFrames(g,x,w,11)
   bays(g,w,.014,Y-.014,1,11,{...facade,x,ww:.783,wh:.639,base:.624})
   g.frame(x,0,0,()=>parapetBand(g,w))
   castFit(g)
 })
}
function south(ctx,g){
 g.frame(-40.88,44.45,0,()=>{
   const width=73.601,glass=15.209,w=width-glass,d=8.627,x=29.321
   g.frame(width-glass*.5,0,0,()=>corner(g,glass))
   lightFrames(g,w*.5,w,13)
   g.frame(w*.5,0,0,()=>parapetBand(g,w))
   for(const [a,b] of [[0,x-d*.5],[x+d*.5,w]]){
      bays(g,b-a,.012,Y-.012,1,6,{...facade,x:(a+b)*.5,base:.871,ww:.72})
   }
   entrance(ctx,g,x,0,d,3.763,{risers:3,doorCount:6,depth:2.651,wing:1.031,metal:graphite,blade:0xb9b7ab})
   bead(g,x,3.983,.016,d+.072,.457,.371,skinC,k.wall)
   title(g,'信息科学技术大楼',x,4.203,.213,5.274,.483,graphite,false,0xccc5b8)
 })
}
function westDoor(ctx,g){
 g.frame(-57.082,-3.624,Q,()=>{
    const w=30.989,d=12.839
    for(const s of BOTH){
       const b=(w-d)*.5
       const X=s*(w+d)*.25
       bays(g,b,.029,west-.029,4,2,{...facade,x:X,ww:.861,depth:.148,wh:.741})
       post(g,s*(d*.5+.073),.081,-.037,.76,west,.461,skinC,k.wall)
       socle(g,b,.636,seam,X)
    }
    ribbon(g,0,4.992,-.288,d,west-5.648,7,{casework:graphite,glass:smoky,rows:3,division:0,opening:0})
    row(4,d/3,u=>slab(g,u,4.957,-.121,.204,west-4.951,.416,casing,k.metal))
    bead(g,0,west-.668,-.08,d,.684,.331,pale,k.wall)
    steps(g,0,-.78,d+.719,.672,3,.368,3.442,.153,0xc9c1b1)
    foyer(ctx,g,0,.687,-.152,d-.143,3.59,8,graphite,0x547480,0x674466)
    bead(g,0,4.239,-.197,d,.879,.491,steel,k.metal)
    box(g,0,4.751,1.738,d+1.288,.184,4.352,0x607b83,k.dark)
    bead(g,0,4.459,3.887,d+1.433,.773,.269,0xa8a69e,k.metal)
    title(g,'清华大学 信息科学技术大楼',0,4.887,4.047,8.679,.722,graphite,false,0xcfc8b8)
    for(const s of BOTH){
       box(g,s*6.298,.664,3.161,.309,4.213,.341,alum,k.metal)
       rails(g,s*6.747,.664,2.601,s*6.747,.148,3.866,2,steel)
       downlight(ctx,g,s*3.714,4.762,3.283,.581,.166)
    }
    row(9,1.639,u=>{
       bead(g,u,4.88,1.839,.113,.141,4.419,alum,k.metal)
       M(g,()=>g.beam([u,4.938,3.61],[u,6.131,-.073],.034,casing,6,k.metal))
    })
    M(g,()=>row(3,.976,v=>bead(g,0,4.934,1.773+v,d+1.517,.101,.094,alum,k.metal)))
 })
 for(const z of [-19.115,11.871])g.frame(-52.731,z,z>0?0:PI,()=>{
   bays(g,8.789,.022,west-.022,4,2,facade)
 })
}
const edges=[
  [32.72,44.45],[32.7,34.52],[40.6,34.53],[40.59,26.77],[49.58,26.76],[49.57,19.37],[57.09,19.37]
]
function returns(ctx,g){
 ring(g,edges,w=>corner(g,w),false)
 const turn=[[ -48.34,-19.12],[-48.36,-44.45],[57.06,-44.45]]
 g.frame(4.352,-44.448,PI,()=>{
    const w=105.415,core=9.979
    for(const s of BOTH){
       const b=(w-core)*.5,X=s*(w+core)*.25
       bays(g,b,.014,H-.014,5,11,{...facade,x:X,ww:.818,wh:.677})
    }
    bays(g,core,Y,H-Y,4,2,{...facade,ww:.811,wh:.681})
    entrance(ctx,g,0,0,core,4.193,{risers:1,depth:2.187,metal:casing,blade:alum,doorCount:4})
    bead(g,0,4.231,0,core,.254,.36,skinC,k.wall)
    parapetBand(g,w)
 })
 for(const [x,z,w,a] of [[-48.35,-31.786,25.33,Q],[-40.884,38.671,11.561,Q],
     [-44.696,32.886,7.609,0],[-48.491,22.379,21.039,Q]]){
    g.frame(x,z,a,()=>{
      bays(g,w,0,H,5,round(w/4.211),{...facade,ww:.697})
      parapetBand(g,w)
    })
 }
 // The part of the west bar on either side of the low assembly hall
 // only needs upper windows where the two roof lines overlap.
 for(const [x,z,w,a] of [[-38.935,-19.134,18.887,0],[-38.931,11.796,19.041,PI]]){
   g.frame(x,z,a,()=>{
     bays(g,w,west,H-west,1,4,{...facade,ww:.686,wh:.583})
     parapetBand(g,w)
   })
 }
}
function gardenFaces(ctx,g){
 for(const [x,z,w,a,n] of [[6.962,-22.437,72.753,0,16],[43.337,-5.311,34.102,Q,8],
     [6.952,11.674,72.769,PI,16],[-29.414,-20.806,3.359,-Q,1]]){
   g.frame(x,z,a,()=>{
     const entry=n>15
     if(entry){
       const d=8.884
       for(const s of BOTH)bays(g,(w-d)*.5,.029,Y-.029,1,7,{...facade,x:s*(w+d)*.25,ww:.866})
       entrance(ctx,g,0,.01,d,4.196,{risers:1,depth:1.626,metal:casing,doorCount:4})
       bead(g,0,4.271,.011,d,.187,.391,skinC,k.wall)
     }else bays(g,w,.02,Y-.021,1,n,facade)
     bays(g,w,Y,H-Y,4,n,{...facade,ww:.844,wh:.686,horizontal:true})
     parapetBand(g,w)
   })
 }
}
export function fit(ctx){
 const g=section(ctx,730)
 south(ctx,g)
 eastWall(g)
 westDoor(ctx,g)
 returns(ctx,g)
 gardenFaces(ctx,g)
 g.emit()
 const sky=section(ctx,730,'crown')
 fitRoof(ctx,sky,H,T)
 atrium(ctx,sky,west)
 sky.emit()
}
