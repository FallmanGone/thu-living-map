// Workshop south of Wennan. The two long roofs straddle the short
// north wing, with a low daylight lantern in the middle of the yard.
import {
 section,k,PI,Q,BOTH,row,M,middle,post,bead,skin,slab,top,box,tint,bays,door,skylight,plumbing,
 square,flagsLane,light,parking,margin,planter,title,graniteGrey,apron,ash,downlight,vary,gable,
 trees,entrance,roofTile
} from './commonKit.js'

const oldRed=0xa7664e,brownstone=0x98634a,corn=0xd8bc90,eaves=0xe7d5b1,leaf=0x537267,
     zinc=0x968369,glass=0x657c83,iron=0x4b4a48
function steelGate(ctx,g,w){
 const n=4,p=w/n
 row(n,p,(x,j)=>{
    slab(g,x,.118,.114,p-.027,4.031,.196,vary(g,leaf,.063),k.metal)
    skin(g,x,2.694,.217,p-.212,.989,0x59707b,k.glass)
    M(g,()=>{
      for(const s of BOTH){
        skin(g,x+s*(p*.5-.021),.232,.232,.064,3.844,iron,k.metal)
        bead(g,x,3.145+s*.529,.219,p-.026,.081,.061,iron,k.metal)
        skin(g,x+s*p*.127,2.634,.236,.062,1.087,iron,k.metal)
      }
      row(4,.438,v=>bead(g,x,1.361+v,.217,p-.081,.049,.04,tint(leaf,.692),k.metal))
      g.beam([x-p*.4,.316,.231],[x+p*.4,2.471,.231],.052,tint(leaf,1.111),5,k.metal)
      if(j>0&&j<3)slab(g,x+(j===1?1:-1)*(p*.5-.165),1.114,.251,.071,.491,.104,iron,k.metal)
    })
 })
 slab(g,0,4.109,.194,w+.508,.338,.453,eaves)
 box(g,0,4.403,.773,w+.686,.156,1.946,zinc,k.metal)
 top(g,0,.172,.733,w+.357,1.544,0xad9b80)
 for(const s of BOTH){
    post(g,s*(w*.5+.082),.119,.196,.261,4.219,.417,corn)
    g.beam([s*w*.441,4.523,1.437],[s*w*.441,5.296,.105],.043,iron,5,k.metal)
 }
 downlight(ctx,g,0,4.399,.944,.358)
}
function tallWindows(g,w,n,h,varyDoor=false){
 const pitch=w/n
 bays(g,w,.009,h,1,n,{c:oldRed,glass,metal:iron,ww:.697,wh:.62,kind:k.brick,depth:.229,seam:0,base:.768})
 row(n,pitch,(u,i)=>{
   M(g,()=>{
     for(const s of BOTH)skin(g,u+s*pitch*.115,1.527,-.133,.061,h-3.091,iron,k.metal)
     row(4,1.147,y=>skin(g,u,h*.5+y,-.125,pitch*.687,.073,iron,k.metal))
     bead(g,u,1.449,.072,pitch*.716,.118,.325,corn)
   })
 })
 row(n+1,pitch,u=>{
    post(g,u,.154,.063,.497,h-.169,.413,brownstone,k.brick)
    slab(g,u,.1,.096,.598,.752,.477,graniteGrey)
    bead(g,u,h-.831,.099,.558,.224,.469,corn)
 })
 bead(g,0,h-.458,.162,w+.321,.284,.374,eaves)
 if(varyDoor)plumbing(g,w*.5-.519,.126,.264,h-.287)
}
function shop(ctx,g,s){
 const w=s===1?16.927:16.724,d=30.041,h=s>0?8.191:8.723
 const finish=s>0?0xb19872:0xba9d74
 g.frame(s*26.191,-.115,0,()=>{
   for(const dir of BOTH){
      g.frame(0,dir*d*.5,dir===1?0:PI,()=>{
         tallWindows(g,w,4,h,true)
         if(dir===1){
           // Close the two middle lights to form a real front lintel.
           skin(g,0,.338,.334,7.272,4.227,oldRed,k.brick)
           g.frame(0,.379,0,()=>steelGate(ctx,g,s>0?5.542:5.072))
           bead(g,0,6.239,.064,w-.643,.167,.363,corn)
         }
         M(g,()=>{
           slab(g,0,h+.073,.121,3.352,.853,.257,iron,k.metal)
           row(5,.14,y=>bead(g,0,h+.474+y,.287,3.236,.081,.10,0x7d7562,k.metal))
         })
      })
      g.frame(dir*w*.5,0,-dir*Q,()=>{
         tallWindows(g,d,7,h)
         if(dir===s){
           g.frame(dir*-6.421,.392,0,()=>steelGate(ctx,g,4.983))
           for(const X of [-12.414,12.414])plumbing(g,X,.131,.319,h)
         }
      })
   }
   g.frame(0,0,Q,()=>gable(g,0,h,0,d+.873,w+.876,2.237,finish,{
     metal:true,header:oldRed,facing:eaves,over:.433,wide:1.234,rolls:false
   }))
   // Short ridge vents, following the long west eave.
   for(const z of s>0?[4.081]:[-7.792,7.021]){
     slab(g,-.041,h+2.024,z,1.577,.659,2.927,0x776b5d,k.metal)
     slab(g,-.041,h+2.674,z,1.771,.111,3.149,0xa49173,k.metal)
     M(g,()=>row(3,.113,y=>bead(g,-.037,h+2.372+y,z,1.622,.044,2.981,iron,k.metal)))
   }
 })
}
function shed(ctx){
 const g=section(ctx,623),y=3.817
 for(const s of BOTH){
   g.frame(0,4.932*s,s>0?0:PI,()=>{
      bays(g,22.659,0,y,1,9,{c:0xd0b792,metal:iron,glass,ww:.641,wh:.448,seam:0,kind:k.brick})
      if(s<0)door(g,6.451,.136,.09,3.356,2.841,{n:3,trim:iron})
   })
   g.frame(11.322*s,0,-s*Q,()=>bays(g,9.856,0,y,1,3,{c:0xd0b792,metal:iron,ww:.52,wh:.431,seam:0}))
 }
 gable(g,0,y,0,23.461,10.399,1.384,0x74878a,{metal:true,facing:ash,header:0xbeaa8c,over:.337,rolls:false})
 g.emit()
}
export function motor(ctx){
 const g=section(ctx,183)
 for(const s of BOTH)shop(ctx,g,s)
 const h=7.331
 for(const s of BOTH){
   g.frame(0,s===1?-4.093:-15.036,s===1?0:PI,()=>{
      bays(g,36.313,.018,h,2,10,{c:0xc8a37c,kind:k.brick,metal:leaf,glass,ww:.652,wh:.611,seam:0,head:true})
      for(const y of [3.481,6.843])bead(g,0,y,.045,36.396,.257,.336,eaves)
      if(s===1){
        entrance(ctx,g,-11.451,.217,4.487,3.244,{metal:leaf,glass,doorCount:3,risers:2,blade:eaves,depth:1.34})
        slab(g,-11.451,3.234,1.351,6.299,.896,.287,0x70574b,k.wood)
        title(g,'动力机械',-11.451,3.669,1.557,4.227,.684,0xf3ddae)
        door(g,12.492,.15,.148,2.374,2.917,{trim:leaf,glass})
        for(const x of [-15.91,9.497])plumbing(g,x,.026,.165,h)
      }
   })
 }
 gable(g,0,h,-9.562,36.162,11.313,1.666,0x967c5e,{...roofTile,header:oldRed,facing:corn,rolls:false})
 // Low return made of framed glass. Keep the opening on its west cheek.
 g.frame(.362,.591,0,()=>{
   for(const s of BOTH)g.frame(s*7.486,0,-s*Q,()=>{
     bays(g,9.562,.011,4.292,1,4,{c:brownstone,glass,metal:iron,ww:.863,wh:.637,kind:k.brick,seam:0})
     if(s===-1)door(g,.703,.171,.143,2.339,2.781,{trim:leaf})
   })
   bays(g,14.97,.011,4.291,1,5,{z:4.777,c:oldRed,kind:k.brick,glass,ww:.855,wh:.643,metal:iron,seam:0})
   apron(g,0,0,15.146,9.562,4.27,corn,0x897668)
   skylight(g,0,4.344,.047,13.251,5.428,.986,0,0x83a1a2,{n:9,panes:3})
 })
 motorYard(ctx,g)
 g.emit()
 shed(ctx)
}

function motorYard(ctx,g){
 square(ctx,g,.039,6.097,35.563,20.52,.142,0xb3a18e,0,2.011)
 square(ctx,g,.361,-22.611,36.757,14.94,.129,0xac9d88,0,2.178)
 square(ctx,g,-40.647,-10.793,11.973,39.083,.137,0xb2a188,0,2.843)
 square(ctx,g,-31.882,-22.577,32.821,14.817,.144,0xb2a188,0,2.393)
 square(ctx,g,26.779,-22.719,18.141,14.981,.14,0xb4a48c)
 square(ctx,g,40.82,-6.299,12.403,10.664,.14,0xb3a089)
 flagsLane(ctx,g,-11.74,18.743,4.459,15.184,-.161)
 square(ctx,g,3.903,14.961,60.128,4.073,.15,0xb7a887)
 for(const s of BOTH){
    const x=s*26.191
    square(ctx,g,x,18.192,8.443,6.368,.154,0xb9aa99,0,2.091)
    margin(ctx,g,x+s*6.317,17.736,3.427,2.864,0,.94,1)
    margin(ctx,g,x-s*6.624,17.872,4.492,3.196,0,1.131,3)
    trees(ctx,g,[[x-s*8.371,18.661,7.519,'scholar',s+1]])
    light(ctx,g,x+s*4.711,19.478)
 }
 flagsLane(ctx,g,35.414,18.231,3.092,25.438,-Q)
 // Walks meet the asphalt at both ends. Keep one wedge of grass by
 // the east wall and the two cast shadows of the short trees.
 flagsLane(ctx,g,-9.459,31.768,3.228,13.984,-.161,.151,0xb1a38d)
 square(ctx,g,-26.839,22.102,8.717,2.978,.153,0xc0ae94)
 margin(ctx,g,-26.581,24.685,9.527,2.112,0,1.026,4)
 margin(ctx,g,-32.556,-25.474,15.373,3.655,0,.986,2)
 margin(ctx,g,27.749,-25.621,9.657,3.571,.094,1.188,1)
 margin(ctx,g,7.239,-19.716,9.734,2.603,0,.815,2,{fence:true})
 parking(ctx,g,16.961,-26.676,8)
 planter(ctx,g,31.121,-25.516,10.147,'scholar',2)
 planter(ctx,g,-31.587,-25.131,8.624,'ginkgo',1)
 planter(ctx,g,-21.386,-22.425,6.467,'scholar',2)
 light(ctx,g,11.024,-25.472)
 light(ctx,g,-35.717,-16.311)
 square(ctx,g,37.694,-14.43,6.49,6.813,.139,0xb4a18c)
 margin(ctx,g,-42.633,5.181,8.794,3.612,Q,.836,0)
 trees(ctx,g,[[41.478,6.153,8.21,'scholar',0],[-41.633,5.119,7.088,'ginkgo',2]])
 parking(ctx,g,-40.873,-18.463,19,Q)
 parking(ctx,g,-1.417,8.162,14)
 margin(ctx,g,-.02,11.637,11.544,3.238,0,1.15,1)
 margin(ctx,g,14.613,3.739,8.763,3.639,-Q,1.06,3)
 margin(ctx,g,-15.516,8.823,8.396,2.719,Q,1.137,0)
 planter(ctx,g,14.757,6.189,7.892,'ginkgo',1)
 planter(ctx,g,-15.679,10.382,6.144,'scholar',2)
 light(ctx,g,8.386,6.612)
 ctx.sight(g,1.151,26.439,29.184,13.437)
 ctx.garden.driftShrubs(g,3.689,22.441,11.692,.131,1.12,.024,2)
 ctx.garden.stone(g,8.827,21.514,2.73,.153,.021,2)
}

