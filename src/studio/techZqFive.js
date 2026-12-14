// No. 5. Fourteen tall slots face the lawn. The side wings are deeper
// than the central atrium and have different footprints on the survey.
import {
 k,Q,PI,BOTH,row,ring,M,L,N,middle,tint,vary,area,slab,post,bead,box,skin,top,
 door,ribbon,foyer,socle,bays,steps,downlight,title,segment,rails,seams,deck,
 parapet,roof,signpost,kerbstones
} from './techKit.js'
import {
 stone,cap,plinth,joint,glass,metal,dark,alum,stoneGrid,louvers,portal
} from './techZqFaces.js'
import {plantRoom,towers,cowls,trunkMain} from './techMechanical.js'
const high=21.427,shallow=18.588,under=17.879
const w=43.687
function entrance(ctx,g){
 const n=14,W=w-2.623,p=W/n
 const y=.409,wallH=high-3.024
 const reveal=.677
 // Keep the external fins uninterrupted from landing to top. The four
 // curtains inside read as one dark light behind the stone.
 g.facade(0,y,-reveal,W,wallH-y,4,n,metal,0,{ww:1,wh:1,style:'curtain',kind:'metal',trim:metal,glass})
 for(const s of BOTH){
    post(g,s*(w*.5-.779),.017,-.371,1.619,high-.023,.852,stone,k.stone)
    seams(g,s*(w*.5-.771),.037,.061,1.604,high-.089,stone,{step:.974,vertical:false,fade:.127})
 }
 row(n+1,p,(x,j)=>{
   const width=.994
   post(g,x,.093,-.327,width,wallH+.109,.731,vary(g,stone,.027),k.stone)
   M(g,()=>{
     for(const s of BOTH)skin(g,x+s*(width*.5-.075),.186,.071,.033,wallH-.198,0xcdc2b2,k.stone)
     row(18,wallH/19,y=>skin(g,x,wallH*.5+y,.081,width,.028,joint,k.stone))
   })
 })
 for(let j=0;j<4;j++){
   const H=(wallH-y)/4,Y=y+j*H
   bead(g,0,Y-.037,-.514,W,.419,.267,0x535456,k.metal)
   M(g,()=>{
      for(const h of [1.411,2.891])skin(g,0,Y+h,-.436,W,.077,0x5b6465,k.metal)
      row(n,p,x=>post(g,x+.112,Y,-.527,.062,H,.116,0x49545b,k.metal))
   })
 }
 socle(g,w,.537,0xb3a996)
 slab(g,0,wallH-.074,-.411,w,high-wallH+.073,.891,stone,k.stone)
 seams(g,0,wallH+.037,.057,w,high-wallH-.111,stone,{step:.899,width:1.828})
 skin(g,0,high-1.183,.083,w,.125,0x928979,k.metal)
 bead(g,0,high-.133,-.188,w+.109,.161,.714,0xcabca7,k.metal)
 // Sliding doors and a dark canopy sit at the end of the main walk.
 const d=1.769
 foyer(ctx,g,0,.358,.948,6.011,4.131,4,metal,glass,0x905341)
 ribbon(g,0,4.358,.109,6.489,1.879,4,{glass,casework:metal,division:0,opening:0})
 for(const s of BOTH){
    post(g,s*3.214,.38,.249,.346,5.923,.883,stone,k.stone)
    segment(g,[s*2.663,4.669,d-.022],[s*2.719,6.021,.133],.047,alum,k.metal)
    downlight(ctx,g,s*1.933,4.368,1.108,.469,.133)
 }
 box(g,0,4.317,d*.5,7.318,.221,d+.297,metal,k.metal)
 top(g,0,4.549,d*.531,7.041,d-.212,0x697476,k.metal)
 steps(g,0,-.617,8.127,.361,2,.214,1.073,.137,plinth)
 M(g,()=>{
    row(6,1.142,u=>bead(g,u,4.494,d*.518,.082,.103,d+.117,0x949088,k.metal))
    top(g,0,.382,.822,3.537,.692,0x6c4b3b,k.pave)
 })
}
function side(ctx,g,w,h,n,service=false){
 const first=service?5.179:.092
 stoneGrid(ctx,g,w,first,h-.029,service?3:4,n,{stock:false,width:.693,height:.788,depth:.314})
 socle(g,w,.431,plinth)
 if(service){
    slab(g,0,.019,-.371,w,first,.739,0xd7cab4,k.stone)
    const p=w/n
    row(n,p,x=>louvers(g,x,.863,.023,p*.732,3.878))
    bead(g,0,first-.297,.017,w+.127,.271,.376,0xb9ab93,k.stone)
 }
 bead(g,0,h-.374,.013,w+.064,.378,.228,0xe8dcc6,k.stone)
 bead(g,0,h-.871,.048,w+.072,.156,.18,0xad9d8b,k.metal)
 M(g,()=>row(n,pitch(w,n),u=>skin(g,u,h-.898,.149,.047,.158,0x766755,k.metal)))
}
const pitch=(w,n)=>w/n
function wing(ctx,g,west){
 const d=west?w:45.68,width=west?10.611:14.492
 const h=west?high:shallow
 const x=west?-22.171:21.341,z=west?-.314:0
 g.frame(x,z,0,()=>{
   if(west)g.frame(-width*.5,0,Q,()=>entrance(ctx,g))
   else g.frame(width*.5,0,-Q,()=>{
      side(ctx,g,d,h,14,true)
      g.frame(-6.084,.204,0,()=>{
        slab(g,0,.141,.37,8.417,4.374,.986,plinth)
        louvers(g,0,1.119,.941,6.974,2.885)
        box(g,0,4.521,.76,8.732,.22,1.743,metal,k.metal)
        for(const s of BOTH)downlight(ctx,g,s*2.254,4.49,1.196,.353,.116)
      })
   })
   for(const s of BOTH){
      g.frame(0,d*.5*s,s>0?0:PI,()=>{
         if(west){
            const offset=-s*.212*width
            skin(g,0,.151,-.078,width,h-.156,stone,k.stone)
            seams(g,0,.168,-.052,width,h-.214,stone,{step:1.159,width:2.68,fade:.094})
            g.frame(-offset,.045,0,()=>{
                ribbon(g,0,.591,.081,2.554,h-2.237,2,{rows:4,opening:0,division:.712,casework:metal,glass})
            })
            socle(g,width,.611,plinth)
         }else side(ctx,g,width,h,4,true)
      })
   }
   g.frame(west?width*.5:-width*.5,0,west?-Q:Q,()=>{
      skin(g,0,.037,.004,d,h-.032,0xc8baa3,k.stone)
      if(west)row(2,28.33,v=>louvers(g,v,under+.247,.027,7.751,1.68))
      else row(2,34.723,v=>louvers(g,v,2.982,.023,4.26,6.463,2))
   })
   deck(g,area(0,0,width,d),h,.418,stone,{clay:0x958c7b,depth:.315,cap:0xbbad98})
   if(west){
      plantRoom(g,0,h+.033,-14.131,8.513,8.786,1.596,2,0,0xc3b6a1)
      trunkMain(g,[[-.173,-9.337],[-.173,15.014],[2.983,15.014]],h,.677,.551)
      cowls(ctx,g,2.563,h+.027,4.677,5,Q,.824,3.013)
   }else{
      plantRoom(g,.354,h+.031,-14.174,10.483,10.034,1.977,3)
      towers(ctx,g,.693,h+.033,1.23,3,4,0,.901)
      cowls(ctx,g,-3.727,h+.022,14.426,4,Q,.932)
      trunkMain(g,[[6.093,-14.197],[6.093,18.693],[1.172,18.693]],h,1.09,.804)
   }
 })
}
function atrium(ctx,g){
 const w=31.791,d=30.613
 g.frame(-1.322,.722,0,()=>{
    for(const s of BOTH){
       g.frame(0,s*d*.5,s>0?0:PI,()=>side(ctx,g,w,under,10,true))
    }
    deck(g,area(0,0,w,d),under,.42,stone,{edge:i=>i%2===0,clay:0x948a7b})
    // The long skylight crosses the roof. It is split in section with a
    // small ridge and deep steel frames rather than a flat blue plane.
    const len=27.672,D=9.134,y=under+.796
    slab(g,0,under,.045,len+.651,.788,D+.374,0xb1a894,k.stone)
    for(const s of BOTH){
       const v=s*D*.5
       g.quad([-len*.5,y,v],[len*.5,y,v],[len*.5,y+.763,0],[-len*.5,y+.763,0],0x79a1a7,k.dark)
       for(const j of BOTH){
          const x=j*len*.5
          g.tri([x,y-.034,v],[x,y-.031,0],[x,y+.755,0],0x829492,k.dark)
       }
       row(17,len/16,u=>segment(g,[u,y,v],[u,y+.802,0],.117,0xc3c7bc,k.metal))
       bead(g,0,y-.127,v,len+.297,.167,.217,alum,k.metal)
       M(g,()=>bead(g,0,y+.4,v*.5,len+.157,.093,.081,alum,k.metal))
    }
    bead(g,0,y+.743,0,len+.196,.149,.267,alum,k.metal)
    for(const s of BOTH){
       trunkMain(g,[[-11.542,s*11.057],[-11.542,s*7.133],[12.317,s*7.133]],under+.02,.717,.548)
       M(g,()=>row(13,2.111,u=>top(g,u,under+.013,s*10.46,.044,7.912,0x847863,k.metal)))
    }
 })
}
export function zqFive(ctx,g){
 wing(ctx,g,true)
 wing(ctx,g,false)
 atrium(ctx,g)
 g.emit()
}
