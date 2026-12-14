import {
   B,bead,box,post,port,level,row,rect,segment,plumbing,STONE,WOOD,PI,Q,BOTH,max,round,tint,
   verge,thicket,edgeFlowers,beacon,bulletin,pot,tree,stand,seat,apron,pad
} from './southernKit.js'
import {cas,sash,skirts,pitch,entrance,tag,faces,wallLamp,stove} from './southernBrick.js'
import {stretch,lodge,boundary,air,lineRack} from './southernLane.js'
import {flue} from './southernPanels.js'

const stone=0xa69783,brickRed=0xac775b,ash=0x8b8176,cream=0xe1cdb1,
  sage=0x49665c,red=0x854939,ink=0x413f3c,grey=0x6d6b63,glass=0x536768
// The historic placename refers to the fourteen added flats. Today the
// southern block of the site includes a separate emergency-care building.
// Preserve the four roof outlines north of it without assigning house numbers.
const rooms=[
   // id, x, z, length, depth, ridge height, front doors, masonry
   [332,-.119,2.948,30.059,8.676,1.721,3,0xa07b61],
   [333,.053,2.287,12.351,6.823,1.584,1,0xab8c73],
   [334,-.002,2.122,28.579,5.289,1.47,3,0xa67960],
   [335,.0,-2.928,16.321,5.836,1.368,2,0x9f7d65]
]
function home(ctx,g,b,room){
   const [i,x,z,w,d,Y,n,c]=room,H=i===332?3.711:3.475,Z=d/2
   g.frame(x,z,0,()=>{
      faces(g,w,d,(W,s,end)=>{
         const wood=s===1?red:sage
         if(s===1&&!end){
            row(n,w/n,(u,k)=>g.frame(u,0,0,()=>{
               const bays=[]
               const pitch=w/n
               const p=k%2?1:-1,X=p*.374
               for(const t of BOTH){
                  const width=p*t<0?2.052:1.75
                  bays.push(cas(t*pitch*.291,1.071,width,1.657,2,p*t<0?sage:wood))
               }
               sash(g,pitch,0,H,c,bays,{open:.194,omit:[rect(X,.303,1.146,2.372)]})
               entrance(g,X,.303,1.146,2.372,wood,.438,1,true)
               skirts(g,pitch,.303,ash,true)
               box(g,X,.113,.299,1.357,.191,.749,stone)
               box(g,X,2.832,.42,1.932,.136,1.248,0xa3937b)
               for(const t of BOTH)level(g,146,()=>segment(g,[X+t*.764,2.434,.031],[X+t*.764,2.818,.813],.059,wood,WOOD))
               if(k%2===0)wallLamp(ctx,g,X-.847,2.273,.079,.297)
               g.threshold(X,.313,1.179,1.137,0,2.68)
               if(k===1)air(ctx,g,p*2.363,.321,.011,.904)
               else pot(ctx,g,X-1.251,.766,.128,.716,'salvia')
            }))
         }else{
            const openings=[]
            const m=max(1,round(W/3.814))
            row(m,W/m,u=>openings.push(cas(u,end?1.336:1.208,1.427,1.417,1,wood)))
            sash(g,W,0,H,c,openings)
            skirts(g,W,.527,ash)
            if(!end)plumbing(g,W*.5-.418,.171,.118,H-.211)
         }
      })
      pitch(g,w,d,H,Y,c,b.i%2===1?0x766d66:0x6e695e,{eave:.511,side:.428,wood:0x644433})
      row(n,(w-4)/n,(u,j)=>{
         stove(g,u+(j%2?1.882:-1.456),-1.632,H+Y-1.216,.512,1.361,tint(c,.939))
      })
      pad(ctx,g,0,Z+1.717,w+.976,2.891,0xb09e83,.114)
      verge(ctx,g,w*.5-2.432,Z+3.491,.078,1.063,i%6)
      tree(ctx,g,i===335?-2.144:-w*.5+1.346,Z+3.648,8.513,'apple')
   })
   ctx.thin(g,.193,.341,b.w+3.188,b.d+3.376)
   if(i===332){
      lodge(ctx,g,-12.571,-4.461,5.061,5.97,3.336,Q,0x987f68,0x79776c,true)
      lodge(ctx,g,7.402,-3.65,15.093,4.443,3.077,PI,0x95877b,0x7b827e,true)
      lineRack(ctx,g,2.347,10.829,.05,.039)
      stand(ctx,g,-7.267,9.124,.159,4,.18,.127,false)
   }else if(i===334){
      lodge(ctx,g,-13.417,-2.581,7.794,4.217,3.261,PI,0xa6856c,0x877868,true)
      lodge(ctx,g,13.746,-3.251,7.318,5.847,3.016,-Q,0x958b83,0x73807d,true)
      lodge(ctx,g,15.792,1.661,3.177,4.577,2.963,-Q,0x9d876f,0x807669,true)
      lodge(ctx,g,-3.747,-7.883,8.791,5.647,2.976,PI,0x968879,0x7b877d,true)
      edgeFlowers(ctx,g,[[-10.717,8.431,.989],[-6.515,8.373,1.362],[-3.649,8.496,.89]],0,.591)
      seat(ctx,g,2.419,8.547,PI,.021)
      lineRack(ctx,g,-11.427,-7.662,.018,.014)
   }else if(i===333){
      lodge(ctx,g,3.641,-3.275,5.282,5.089,2.828,-Q,0xa38669,0x746e62,true)
   }else{
      lodge(ctx,g,-6.147,2.869,4.136,5.831,3.211,Q,0x9f8068,0x877a6c,true)
      stand(ctx,g,4.891,1.433,.056,3,.026,.127,false)
   }
}
function fourteenYard(ctx,g){
   // Irregular side rooms and the broken lane between the two southern rows.
   for(const [x,z,X,Z,W] of [[-18.497,-61.799,-18.596,11.813,2.457],
      [-18.322,9.428,18.483,9.173,2.644],[18.594,9.446,18.671,-39.133,2.217],
      [-18.551,-14.652,24.671,-14.291,2.231],[2.488,-14.831,2.456,-39.912,1.984],
      [-18.625,-39.828,23.672,-39.977,2.521],[-18.527,-47.043,22.901,-47.337,2.529],
      [19.833,-46.948,19.997,-39.884,2.092],[-2.017,-23.714,-2.136,-14.719,1.963],
      [12.12,-18.375,12.34,-14.494,1.74],[-4.07,-39.789,-4.411,-47.118,1.766]]){
      stretch(ctx,g,x,z,X,Z,W,.105,0xb19d80)
   }
   boundary(ctx,g,-20.891,-22.745,85.919,Q,1.761,0x9b8c7c,3.544)
   lodge(ctx,g,-16.824,-36.171,7.304,3.433,2.912,.013,0x8a7866,0x767b76,true)
   lodge(ctx,g,10.962,-35.866,8.744,3.195,2.742,.011,0x958071,0x8e8171,true)
   for(const [x,z,H,k] of [[-14.276,-11.224,11.848,'plane'],[-11.657,-41.614,7.839,'apple'],
      [5.486,-56.316,9.844,'ginkgo'],[17.187,-33.749,11.516,'scholar'],[-18.081,-23.122,12.437,'plane'],
      [15.137,-10.943,10.965,'scholar'],[4.681,-12.118,7.615,'ginkgo'],[-4.788,-17.101,9.614,'apple']]){
      tree(ctx,g,x,z,H,k)
      verge(ctx,g,x+.333,z-.413,.061,.966,round(H)%6,H>10)
   }
   thicket(ctx,g,[[-16.372,-43.322,1.217],[-10.112,-43.503,.961],[-5.933,-43.331,1.314]],4,1.277)
   thicket(ctx,g,[[3.149,-11.267,.943],[10.117,-10.638,1.093],[15.638,-11.491,.776]],1)
   seat(ctx,g,6.145,-42.213,.021,.027)
   seat(ctx,g,6.173,-11.973,PI,.03)
   lineRack(ctx,g,2.791,-43.637,.036,.037)
   for(const [x,z] of [[17.136,10.751],[-16.791,-15.922],[.671,-38.107],[15.638,-43.668]])beacon(ctx,g,x,z,.03,.818)
}

function community(ctx,g,b){
   const H=3.828,c=0xb9997b
   g.cap(b.rings,H+.019,0x8b8170,9)
   const pts=b.rings[0]
   for(let j=0;j<pts.length;j++){
      port(g,pts[j],pts[(j+1)%pts.length],W=>{
         const openings=[]
         if(!j){
            for(const p of [-8.971,-5.445,2.738,5.981,8.957])openings.push(cas(p,.851,2.056,1.942,2,sage))
            sash(g,W,.0,H,c,openings,{omit:[rect(-1.338,.343,2.127,2.586)]})
            entrance(g,-1.338,.343,2.127,2.586,sage,.42,2,true)
            skirts(g,W,.331,ash)
            box(g,-1.338,.073,.553,2.945,.281,1.279,0xb9a58e)
            box(g,-1.338,3.087,.988,4.492,.229,2.259,0xcab999)
            B(g,-1.338,2.817,2.104,4.572,.727,.131,0x8e4335,.034,WOOD)
            g.sign('东楼社区',-1.338,3.198,2.201,2.986,.51,0xffe4a7)
            for(const s of BOTH){
               post(g,-1.338+s*1.812,.081,1.534,.211,3.129,.221,0x98745d,STONE)
               wallLamp(ctx,g,-1.338+s*1.277,2.228,.131,.314)
            }
            g.threshold(-1.338,1.08,2.184,1.324,0,2.731)
            pot(ctx,g,1.411,1.432,.127,.942,'salvia')
            pot(ctx,g,-3.928,1.448,.129,.938,'blush')
            tag(g,-2.871,1.482,.075,'东楼社区',.728,.283,0x985145)
         }else{
            const n=round(W/3.224)
            row(n,W/n,u=>openings.push(cas(u,1.096,1.753,1.582,1,0x70584a)))
            sash(g,W,0,H,c,openings)
            skirts(g,W,.493,stone)
            if(W>10.517)air(ctx,g,3.112,.433,.067,.938)
         }
         box(g,0,H-.177,.051,W+.138,.333,.186,sand)
         level(g,146,()=>bead(g,0,H+.158,.193,W+.273,.064,.368,cream,STONE))
      })
   }
   flue(ctx,g,-3.869,7.541,H+.144)
   flue(ctx,g,-1.231,-8.021,H+.096)
   ctx.thin(g,.0,.0,b.w+3.716,b.d+5.68)
   pad(ctx,g,-6.462,-.326,2.338,22.933,0xb7a78f,.111)
   stretch(ctx,g,-6.681,-1.391,-8.214,-1.542,2.927,.12)
   ctx.clear(g,-11.173,-1.673,5.217,4.641,false,false,true)
   apron(ctx,g,-.537,13.536,11.622,5.196,false,.121)
   stand(ctx,g,-.723,13.933,.024,5,.181,.129,true)
   bulletin(ctx,g,3.752,12.653,Q,.131)
   seat(ctx,g,-4.886,13.168,-Q,.125)
   stretch(ctx,g,-5.496,14.489,-6.308,14.561,2.263,.113)
   stretch(ctx,g,-7.579,-11.462,-.719,-12.799,2.101,.116)
   tree(ctx,g,7.987,4.431,11.292,'ginkgo')
   tree(ctx,g,-3.893,-13.932,8.165,'apple')
   verge(ctx,g,6.851,8.491,-Q,1.098,3)
   thicket(ctx,g,[[4.091,-10.339,1.117],[4.647,-7.845,.786],[5.137,-4.081,1.266]],0)
}
const sand=0xbda88c
export const fourteenHeights={332:5.57,333:5.18,334:5.08,335:4.99,336:4.73}
export function fourteen(ctx){
   for(const room of rooms)ctx.draw(room[0],(ctx,g,b)=>home(ctx,g,b,room))
   ctx.draw(332,fourteenYard,'Fourteen courts')
   ctx.draw(336,community)
}
