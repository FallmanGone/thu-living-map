// The three 2008–09 institute buildings and the two-storey western wing.
// Each is modelled in its surveyed frame. The four ground plans rotate
// by slightly different angles; only the common court uses one frame.
import {
 section,Q,BOTH,k,row,M,ring,area,deck,bays,bead,slab,post,top,skin,ribbon,entrance,
 door,alum,downlight
} from './techKit.js'
import {towers,trunkMain,cowls,plantRoom} from './techMechanical.js'
import {
 H,stone,cap,concrete,grey,casework,glass,frontGrid,rearGrid,sideBands
} from './techHgdGrid.js'
import {hgdGarden} from './techHgdGarden.js'

function bigFan(g){
 const panel=0xc7c7ba,metal=0xa9b0ac
 g.cyl(0,0,0,1.901,1.862,1.889,panel,16,k.metal)
 g.cyl(0,1.86,0,1.864,1.109,.611,0xd8d6c9,16,k.metal)
 g.cyl(0,2.452,0,1.138,1.104,.159,metal,16,k.metal)
 g.cyl(0,2.615,0,1.008,1.016,.065,casework,16,k.metal)
 M(g,()=>{
    g.cyl(0,.295,0,1.954,1.932,.146,metal,16,k.metal)
    row(20,Math.PI/10,a=>g.frame(0,0,a,()=>{
       skin(g,0,.491,1.892,.15,1.323,metal,k.metal)
       skin(g,0,.521,1.896,.049,1.276,0xe1d9c1,k.metal)
    }))
    row(6,Math.PI/3,a=>g.frame(0,0,a,()=>{
       g.quad([.173,2.708,.071],[.943,2.702,.155],[.947,2.684,-.086],[.175,2.727,-.128],0x92958b,k.metal)
    }))
    g.cyl(0,2.689,0,.226,.208,.079,panel,8,k.metal)
 })
}
function topLiu(ctx,g){
 plantRoom(g,-25.586,H,-5.614,9.634,6.588,3.123,3,0,concrete)
 plantRoom(g,2.233,H,-5.581,7.564,6.534,2.849,3,0,stone)
 // The four large open bays sit between the two plant rooms.
 const start=-11.142
 slab(g,start,H,-5.731,17.763,.233,7.379,0x95897e,k.metal)
 row(5,4.353,u=>slab(g,start+u,H+.148,-5.766,.228,2.913,7.358,0xcec7b4,k.wall))
 slab(g,start,H,-9.361,17.732,3.173,.286,0xbfb6a6,k.wall)
 row(4,4.353,x=>towers(ctx,g,start+x,H+.238,-5.742,1,2,0,1.082))
 cowls(ctx,g,-36.649,H,-6.788,2,0,1.082)
 cowls(ctx,g,7.385,H,.932,2,Q,1.534)
 cowls(ctx,g,-13.515,H,.568,2,Q,1.319)
 trunkMain(g,[[-39.43,-5.372],[-29.533,-5.372]],H,1.057,.663)
 trunkMain(g,[[-25.621,-2.608],[-25.621,.073],[-3.771,.073],[-3.771,-3.615]],H,.671,.529)
 trunkMain(g,[[3.123,-2.475],[3.123,3.844],[7.353,3.844]],H,.779,.469)
}
function topYing(ctx,g){
 // A perimeter of low parapets keeps the central runs of ducts legible.
 plantRoom(g,-13.314,H,-6.778,6.389,6.763,3.173,2,0,stone)
 plantRoom(g,7.639,H,-6.914,4.714,6.428,2.956,1,0,concrete)
 towers(ctx,g,-3.252,H,-6.39,4,2,0,1.037)
 towers(ctx,g,12.491,H,-6.158,1,2,0,1.207)
 towers(ctx,g,-2.68,H,7.463,7,1,0,1.058)
 towers(ctx,g,-3.716,H,3.231,7,1,0,1.122)
 towers(ctx,g,11.695,H,6.471,2,1,Q,.926)
 towers(ctx,g,15.638,H,4.389,3,1,Q,.865)
 cowls(ctx,g,-15.939,H,4.918,3,Q,.996)
 trunkMain(g,[[-15.544,4.35],[-15.544,-1.912],[14.882,-1.912],[14.882,-8.211]],H,1.137,.969)
 trunkMain(g,[[-14.412,9.241],[-14.412,.381],[11.789,.381],[11.789,3.687]],H,.937,.881)
 row(4,5.196,x=>trunkMain(g,[[x-2.321,-4.984],[x-2.321,5.621]],H,.661,.663))
}
function topWei(ctx,g){
 plantRoom(g,-5.871,H,-6.634,17.798,7.011,3.075,4,0,concrete)
 trunkMain(g,[[-12.401,-1.775],[12.499,-1.775],[12.499,-10.575]],H,1.426,.692)
 for(const u of [-9.514,-2.541]){
   slab(g,u,H+3.209,-6.782,4.931,.254,4.833,grey,k.stone)
   ctx.stock.put('chem-water',bigFan,g,u,H+3.46,-6.756,0,.984)
   trunkMain(g,[[u,-3.632],[u,-.313]],H,1.618,1.204)
 }
 ctx.stock.put('chem-water',bigFan,g,7.729,H,-4.158,0,.943)
 towers(ctx,g,7.36,H,-9.121,2,1,0,.987)
 towers(ctx,g,1.277,H,1.358,2,1,0,.898)
 plantRoom(g,12.688,H,-7.337,4.819,7.143,2.739,1)
 cowls(ctx,g,-12.966,H,-.066,2,0,1.164)
}

function easternPlant(ctx,g){
 // A darker podium projects to the east beyond the tall north range.
 const w=31.147,x=26.745,d=22.746,h=21.341
 g.frame(x,.011,0,()=>{
   const a=area(0,0,w,d)
   ring(g,a,(width,i)=>{
     if(i===3)return
     if(i===1){
        sideBands(g,width,5,2,h)
     }else{
        bays(g,width-.926,.021,h-.531,5,8,{
           style:'ribbon',c:concrete,glass,metal:casework,depth:.271,ww:.867,wh:.583,base:.657
        })
        for(const s of BOTH)post(g,s*(width*.5-.24),0,-.157,.481,h,.542,stone)
        bead(g,0,h-.544,-.059,width,.546,.513,stone)
        if(i===0){
           entrance(ctx,g,9.381,.129,4.253,3.749,{base:.151,depth:1.953,doorCount:3})
        }
     }
   })
   deck(g,a,h,.591,concrete,{clay:0x9e9a8c,edge:i=>i!==3})
   towers(ctx,g,11.336,h,.264,4,1,Q,1.261)
   plantRoom(g,-7.812,h,-5.261,10.618,8.09,2.758,3)
   trunkMain(g,[[-6.88,-1.408],[-6.88,2.508],[11.004,2.508]],h,1.068,.764)
   trunkMain(g,[[5.347,-8.089],[5.347,7.248]],h,.856,.554)
   cowls(ctx,g,-4.268,h,7.026,3,0,.942)
 })
}
function range(ctx,id,x,w,d,n,start,fn){
 const g=section(ctx,id)
 g.frame(x,0,0,()=>{
   const outline=area(0,0,w,d)
   ring(g,outline,(length,i)=>{
      if(i===0)frontGrid(ctx,g,w,n,start,id)
      if(i===2)rearGrid(ctx,g,w,n,id)
      if(i===1||i===3)sideBands(g,length,11,i===3&&id===663?1:id===664?2:0)
   })
   deck(g,outline,H,.497,stone,{clay:id===662?0xada99d:id===663?0xb9b0a1:0xa69e8f,cap,depth:.407})
 })
 fn(ctx,g)
 if(id===662)easternPlant(ctx,g)
 g.emit()
}
function westWing(ctx,g){
 const h=9.369,d=10.905,s=7.479,X=12.72
 const outline=[[-X,d],[X,d],[X,3.441],[s,3.441],[s,-d],[-X,-d]]
 ring(g,outline,(w,i)=>{
   if(i!==3&&i!==1){
      const n=i===2?1:i===5?6:i===4?5:6
      bays(g,w,.061,h-.423,2,n,{ww:.43,wh:.639,metal:casework,glass,c:concrete,depth:.382,base:.741,horizontal:true})
      bead(g,0,h-.415,-.06,w+.071,.427,.483,cap)
      if(i===5)entrance(ctx,g,-1.886,.14,3.687,3.492,{risers:2,base:.142,depth:1.101,doorCount:2})
      if(i===0)M(g,()=>row(6,w/6,(x,j)=>{
         if(j!==1&&j!==4)return
         post(g,x,.41,-.251,.091,8.656,.087,casework,k.metal)
         for(const v of [1.262,5.481])bead(g,x,v,-.294,1.868,.093,.272,alum,k.metal)
      }))
   }else{
      // Deep open passage underneath a row of narrow stair windows.
      const n=i===1?2:4
      bays(g,w,4.559,h-4.599,1,n,{ww:.327,wh:.631,metal:casework,glass,c:stone,depth:.518})
      top(g,0,4.571,-1.637,w,3.291,concrete)
      top(g,0,.311,-1.641,w,3.296,grey)
      ribbon(g,0,.271,-3.181,w,4.28,n*2,{glass,casework,opening:0})
      for(const sign of BOTH){
        const x=sign*w*.5
        g.quad([x,.121,-3.197],[x,.121,.002],[x,4.593,.002],[x,4.593,-3.197],concrete,k.stone)
      }
      row(n+1,w/n,(x,j)=>post(g,x+(j===0?.268:j===n?-.268:0),.103,-.311,.578,4.49,.718,stone))
      if(i===3)door(g,-1.753,.312,-3.153,3.016,3.244,{sash:0})
      row(n,w/n,x=>downlight(ctx,g,x,4.496,-.48,.229,.101))
   }
 })
 deck(g,outline,h,.523,stone,{cap,clay:0xbfb8a7})
 const small=[[-11.413,9.93],[-6.182,9.93],[-6.182,-7.041],[-11.413,-7.041]]
 slab(g,-8.798,h,1.444,5.231,1.066,16.97,grey)
 deck(g,small,h+1.068,.183,cap,{clay:0x9ba6a5})
 row(8,2.06,v=>bead(g,-8.799,h+1.082,1.462+v,4.97,.119,.131,alum,k.metal))
 cowls(ctx,g,4.772,h,-3.946,4,Q,.852)
 g.emit()
}
function walkovers(ctx,g){
 // At the north end of the bamboo walk a low two-storey frame meets
 // Liuqing. Preserve the east-west path below at full nominal width.
 const length=10.052,w=5.331,h=9.185
 g.frame(-39.49,-12.422,0,()=>{
   for(const s of BOTH)g.frame(s*w*.5,0,-s*Q,()=>{
      bays(g,length,4.67,h-4.684,1,3,{c:stone,glass,ww:.351,wh:.642,depth:.374})
   })
   top(g,0,4.661,0,w,length,concrete,k.stone)
   deck(g,area(0,0,w,length),h,.296,stone,{edge:i=>i%2===1})
   row(2,4.161,z=>downlight(ctx,g,.192,4.658,z,.321,.183))
 })
 // The freestanding lintel beside Yingshi continues the sheltered
 // approach. Retain the pale piers and omit enclosed accommodation.
 for(const [x,z,width,len] of [[-20.537,10.137,4.573,2.761],[8.284,13.162,9.21,4.179]]){
   const y=9.493
   g.frame(x,z,0,()=>{
      for(const s of BOTH){
        post(g,s*(width*.5-.347),.021,0,.701,y-.049,.747,stone,k.wall)
        slab(g,s*(width*.5-.347),.091,0,.793,.442,.841,grey)
      }
      top(g,0,y-.682,0,width,len,concrete,k.stone)
      slab(g,0,y-.681,0,width,.671,len,stone,k.wall)
      deck(g,area(0,0,width,len),y+.006,.145,cap)
      bead(g,0,4.713,.016,width-.414,.253,.649,concrete,k.wall)
      M(g,()=>{
         for(const s of BOTH){
            const X=s*(width*.5-.344)
            row(7,.989,v=>skin(g,X,4.438+v,.394,.7,.026,grey,k.wall))
         }
      })
      M(g,()=>row(4,(width-.23)/4,x=>skin(g,x,y-.584,len*.5+.018,.031,.587,grey,k.stone)))
      downlight(ctx,g,-.526,y-.703,.117,.343,.162)
   })
 }
 g.emit()
}
export function hgd(ctx){
 range(ctx,662,-16.166,54.695,22.311,13,5,topLiu)
 range(ctx,663,0,36.702,22.892,9,1,topYing)
 range(ctx,664,0,33.297,26.012,8,1,topWei)
 westWing(ctx,section(ctx,694))
 walkovers(ctx,section(ctx,663,'frames'))
 hgdGarden(ctx,section(ctx,663,'bamboo'))
}
