import {
   B,F,bead,box,pane,post,plumbing,level,row,turn,trim,segment,port,WOOD,IRON,STONE,GLASS,DARK,
   PI,Q,BOTH,max,pick,round,vary,tint,verge,thicket,edgeFlowers,beacon,bulletin,litter,pot,tree,
   stand,seat,pad,apron,fitness
} from './southernKit.js'
import {cas,sash,skirts,wallLamp,tag,faces} from './southernBrick.js'
import {stretch,boundary,air} from './southernLane.js'
import {column,unit,penthouse,flue,revealBands} from './southernPanels.js'
import {gallery} from './residencesWindows.js'

// The measured outlines step back twice on the north elevation and forward
// twice to the sunny stair lobby. A taller base and 18 ordinary floors give
// the 19 storeys reported for this pair of towers in the Zhonglou community.
const step=2.791,floors=18,base=3.427,H=base+step*floors,top=H+4.227
const portland=0xc6b49d,paint=0xe4d2b4,jade=0x46605d,seal=0x435457,roof=0x8e877b,shade=0x68645f
function foyer(ctx,g,b,W){
   const c=b.i===202?0xa28a76:0x9f8c79
   F(g,0,.0,-.014,W,base,c,STONE)
   unit(ctx,g,2)
   for(const s of BOTH){
      const x=s*2.967
      g.frame(x,0,0,()=>{
         pane(g,0,.933,.031,1.948,1.682,{wood:seal,bars:2,high:.726,k:DARK})
         bead(g,0,.798,.179,2.127,.147,.196,tint(c,1.17))
         level(g,146,()=>{
            trim(g,0,.851,.089,2.169,1.83,.127,tint(c,1.317),.111)
            row(6,.265,x=>F(g,x,.872,.158,.044,1.756,seal,IRON))
            F(g,0,1.413,.177,2.071,.054,seal,IRON)
         })
         wallLamp(ctx,g,s*1.123,2.212,.087,.347)
      })
      post(g,s*2.12,.089,1.723,.371,3.054,.384,tint(c,1.237),STONE)
      box(g,s*2.12,.102,1.723,.527,.455,.547,0x83766c)
      pot(ctx,g,s*2.648,1.936,.141,.978,s<0?'salvia':'box')
      level(g,146,()=>{
         bead(g,s*2.121,2.919,2.013,.565,.212,.571,b.trim)
         F(g,s*2.121,.694,1.926,.209,1.927,tint(c,.934),STONE)
      })
   }
   box(g,0,3.017,1.345,5.844,.337,2.81,b.trim)
   g.flat(0,3.373,1.387,5.731,2.706,roof,0,9)
   bead(g,0,3.022,2.794,5.91,.094,.226,0x805f4e,WOOD)
   B(g,0,3.033,2.887,2.455,.673,.136,milk,.048,IRON)
   F(g,0,3.068,2.963,2.369,.592,seal,IRON)
   g.sign(b.name,0,3.368,2.982,2.017,.474,0xfff3d1)
}
const milk=0xeee2ca
function highGable(ctx,g,b,W,s){
   // Six flats per typical floor. End rooms turn and pick up the side
   // light beyond the broader south-facing glass enclosures.
   const center=s*.642,left=(W-3.326)*.5+center,right=W-left-3.326
   const L=-W*.5
   const w=left-1.437,u=L+w*.5
   column(ctx,g,b,u,w,2,{side:true,af:.133,prob:.401,sill:.867})
   F(g,L+w+.719,base,.002,1.437,H-base,b.wall,10)
   gallery(ctx,g,b,center,3.326,.899,{start:0,pair:false,closed:true,returns:false,cover:roof})
   const x=center+1.663
   column(ctx,g,b,x+right*.336,right*.672,1,{side:true,af:.271,prob:.366})
   F(g,x+right*.836,base,.0,right*.328,H-base,b.wall,10)
   level(g,184,()=>{
      for(const u of [L+w,x+right*.672])post(g,u,base,.032,.072,H-base,.083,tint(b.wall,.851),STONE)
   })
   tag(g,s*(W*.5-1.476),5.962,.079,b.name,2.094,.87,0x3d6573)
   plumbing(g,-s*(W/2-.386),.204,.113,H-.323)
}
function projected(ctx,g,b,W,side){
   const i=b.i
   const wide=side===0
   const D=wide?1.276:i===202?1.139:1.026
   const width=wide?W-.363:W*.546
   const x=wide?0:side*(W-width-.432)*.5
   // The end faces of the concrete slabs are not perfectly continuous.
   const start=wide?1:0
   if(wide){
      row(2,W*.5,u=>column(ctx,g,b,u,W*.5,3,{first:0,count:1,af:0,prob:.478,sill:.823}))
      for(const s of BOTH)F(g,s*(W+width)*.25,base+step,.0,(W-width)*.5,H-base-step,b.wall,10)
   }else{
      const q=W-width-.216
      column(ctx,g,b,-side*(width+.216)*.5,q,3,{af:.563,garden:true})
      F(g,side*(W-.216)*.5,base,0,.216,H-base,b.wall,10)
   }
   gallery(ctx,g,b,x,width,D,{start,pair:true,closed:true,low:true,cover:b.cover})
   for(const t of BOTH)level(g,267,()=>{
      const X=x+t*(width*.5-.084)
      F(g,X,base+start*step,D+.081,.179,H-base-start*step,b.trim,STONE)
   })
   // A narrow exposed rainwater pipe and a joint through the warm panel.
   if(!wide)plumbing(g,x-side*(width*.5+.199),.157,.114,H-.127)
}
function rear(ctx,g,b,W,j){
   if(j===3){
      const mid=3.274,w=(W-mid)*.5
      for(const s of BOTH){
         column(ctx,g,b,s*(W+mid)*.25,w,1,{af:.189,prob:.29})
         post(g,s*(mid*.5-.091),base,.128,.187,H-base,.312,b.trim)
      }
      column(ctx,g,b,0,mid,4,{c:tint(b.wall,.921),sill:.067,af:0,blind:0,open:0,prob:.187})
      return
   }
   if(j===2||j===4){
      column(ctx,g,b,0,W,0,{c:tint(b.wall,.868),af:0,blind:.132,prob:.224})
      return
   }
   if(j===8||j===10){
      F(g,0,base,.0,W,H-base,b.wall,10)
      return
   }
   row(2,W*.5,(x,k)=>column(ctx,g,b,x,W*.5,(j+k)%2?1:0,{af:.274,prob:.291,sill:(j+k)%2?.883:1.151}))
   level(g,146,()=>F(g,0,base,.024,.069,H-base,tint(b.wall,.837),STONE))
}
function edge(ctx,g,b,W,j){
   if(j===9)foyer(ctx,g,b,W)
   else{
      const n=j===2||j===4?0:max(1,round(W/3.724)),bays=[]
      if(n)row(n,W/n,(x,k)=>bays.push(cas(x,.992,1.661,1.573,2,0x766b5f,{k:k%3===1?GLASS:DARK})))
      sash(g,W,0,base,0xa48d75,bays,{open:0,depth:.194,fleck:.027})
      skirts(g,W,.433,0x7d7264)
      level(g,184,()=>{
         for(const [x,y,w,h] of bays){
            row(7,.192,u=>F(g,x+u,y+.024,.071,.043,h-.057,iron,IRON))
            F(g,x,y+.671,.08,w,.057,iron,IRON)
         }
      })
      if(W>8)air(ctx,g,W*.356,.251,.042,.938)
   }
   if(j===9||j===7||j===11)projected(ctx,g,b,W,j===9?0:j===7?-1:1)
   else if(j===0||j===6)highGable(ctx,g,b,W,j===0?1:-1)
   else rear(ctx,g,b,W,j)
   revealBands(g,b,W,{base,noBase:true,prefab:true,top:H})
   level(g,267,()=>{
      for(let k=1;k<b.floors;k++)F(g,0,base+b.step*k-.16,.038,W,.056,tint(b.wall,.807),STONE)
      for(const s of BOTH)post(g,s*(W-.161)*.5,.269,.041,.143,H-.272,.126,tint(b.trim,.929),STONE)
   })
   bead(g,0,base-.217,.183,W+.267,.207,.222,tint(b.trim,.978))
   F(g,0,H,.103,W+.171,.673,b.trim,STONE)
   level(g,184,()=>{
      box(g,0,H+.618,.0,W+.237,.134,.354,tint(b.trim,1.092))
      F(g,0,H-.113,.171,W+.207,.136,0x978c7b,IRON)
      F(g,0,H,-.091,W,.626,tint(b.wall,.866),STONE)
   })
}
const iron=0x554f49
function liftRoom(ctx,g,b){
   const main=b.i===202
   g.cap(b.rings,H+.027,b.cover,9)
   penthouse(g,main?-1.762:1.047,-1.937,H+.029,11.619,7.229,3.096,0xcbbca2,0x898379)
   penthouse(g,main?.516:-1.164,-2.457,H+3.171,6.181,4.046,.989,0xb7b1a4,0x948e82)
   for(const s of BOTH){
      const x=10.146*s
      penthouse(g,x,-3.141,H+.053,3.462,4.993,1.181,0xb7b1a4,0x85887f)
      row(3,2.459,z=>flue(ctx,g,x+.472*s,z+2.746,H+.041,true,Q,.911))
      row(2,2.471,u=>flue(ctx,g,x+u,-7.427,H+.043,false,0,1.193))
      level(g,184,()=>{
         const A=H+.179
         segment(g,[x,A,-.578],[x,A,5.573],.102,0xd4cdbb,IRON)
         segment(g,[x,A,4.173],[s*1.348,A,4.173],.116,0xd4cdbb,IRON)
         segment(g,[x,A,-1.709],[.0,A,-1.709],.104,0xa99782,IRON)
         g.flat(x,H+.041,-.154,7.464,13.145,tint(b.cover,.949),0,9)
      })
   }
   for(const [x,z] of [[2.112,7.194],[-2.072,5.786],[1.941,4.897]])flue(ctx,g,x,z,H+.044,false)
   level(g,105,()=>{
      // Short roof parapet bars and the inspection walk to the stairs.
      g.flat(-.537,H+.073,5.515,1.371,6.087,0xb4ac9f,0,STONE)
      row(9,.631,u=>g.flat(-.542,H+.081,5.394+u,1.252,.569,vary(g,0xa59a86,.061),0,STONE))
      for(const s of BOTH)post(g,s*.779-.544,H+.046,8.267,.087,.992,.089,iron,IRON)
   })
}
function tower(ctx,g,site){
   const A=site.i===202,
       b={...site,H,floors,base,step,wall:A?0xc9b399:0xcbb69c,kind:10,trim:A?0xe6d6ba:0xdfd2bb,
           apron:A?0xdac9a9:0xd1c1a9,cover:A?0x888577:0x808079}
   const p=b.rings[0]
   for(const [j,A] of p.entries())port(g,A,p[(j+1)%p.length],W=>edge(ctx,g,b,W,j))
   liftRoom(ctx,g,b)
   ctx.thin(g,0,0,33.692,25.384)
   if(!A)ctx.thin(g,-.141,27.443,12.283,18.551)
   ctx.thin(g,-6.415,-15.278,16.483,5.692)
   pad(ctx,g,0,-.081,30.141,20.291,0xb5a289,.071)
   const z=(p[9][1]+p[10][1])*.5,x=(p[9][0]+p[10][0])*.5
   apron(ctx,g,x,z+2.831,12.487,5.964,!A,.132)
   stretch(ctx,g,x,z+5.618,x,A?21.053:16.122,4.293,.119,0xb9ab93)
   stretch(ctx,g,14.471,-10.034,14.631,12.157,2.084,.117)
   stretch(ctx,g,-15.298,-9.973,-15.126,12.392,2.221,.117)
   stretch(ctx,g,-15.817,12.397,15.564,12.779,2.323,.122)
   stretch(ctx,g,14.719,12.369,A?24.96:21.532,12.441,2.159,.118)
   stretch(ctx,g,-15.665,-11.342,A?-5.026:22.119,-11.577,2.323,.115)
   for(const s of BOTH){
      const u=s*10.074
      pad(ctx,g,u,10.128,6.154,3.12,0xac9f8d,.127)
      stand(ctx,g,u,10.217,.011,s<0?5:4,.107,.137)
      beacon(ctx,g,s*6.527,14.669,.074,.934)
      thicket(ctx,g,[[s*6.125,8.462,.737],[s*9.087,8.267,1.244],[s*13.619,8.232,.888]],s<0?1:0,1.015)
      tree(ctx,g,s*13.115,14.989,s<0?9.134:10.717,A?'plane':'ginkgo')
      verge(ctx,g,s*10.574,14.867,.164,1.121,s<0?1:3,true)
      if(s>0)litter(ctx,g,6.434,11.166,Q,.114)
      if(!A||s<0){
         seat(ctx,g,16.938*s,.032,Q*s,.042)
         tree(ctx,g,17.387*s,3.176,13.714,s<0?'plane':'scholar')
         verge(ctx,g,17.524*s,4.776,-s*Q,1.279,2,true)
      }
   }
   if(A){
      bulletin(ctx,g,-6.774,17.227,.057,.129)
      seat(ctx,g,4.41,17.814,PI,.072)
      tree(ctx,g,9.717,19.114,8.142,'apple')
      tree(ctx,g,-16.885,-12.388,11.411,'ginkgo')
      verge(ctx,g,5.831,19.038,.013,1.143,5,true)
      stretch(ctx,g,15.131,-9.137,24.073,-9.163,1.937,.116)
      stretch(ctx,g,20.034,-12.877,20.717,11.682,2.314,.118)
      ctx.thin(g,18.819,.401,7.083,22.947)
      thicket(ctx,g,[[17.582,-5.164,.774],[17.331,.691,1.261],[17.81,6.578,.749]],3)
      edgeFlowers(ctx,g,[[18.47,-4.897,.816],[18.198,1.012,1.252],[18.734,6.431,.869]],2)
      for(const [x,z,h] of [[-18.627,-6.577,9.143],[17.732,6.221,10.434],[18.113,-11.838,8.104],[-12.829,-17.682,12.427]])tree(ctx,g,x,z,h,'scholar')
   }
}
function yard(ctx,g){
   // The two slim roofed strips stand north-east of the second block.
   for(const [x,z,w,d,c] of [[8.84,-28.181,5.416,24.913,0x9c9d91],[15.651,-26.749,5.061,23.771,0x828d92]]){
      pad(ctx,g,x,z,w+.619,d+.721,0xaa9d87,.121)
      g.frame(x,z,Q,()=>{
         const W=d,D=w,H=2.621
         for(const s of BOTH){
            g.quad([-W*.5,H,s*D*.5],[W*.5,H,s*D*.5],[W*.5,H+.417,.0],[-W*.5,H+.417,.0],c,IRON)
            row(7,(W-.613)/6,u=>post(g,u,.124,s*(D*.5-.321),.104,H-.121,.109,lead,IRON))
            box(g,0,H-.083,s*(D*.5-.086),W,.113,.161,shade,IRON)
            level(g,105,()=>{
               row(27,W/27,u=>segment(g,[u,H+.019,s*D*.5],[u,H+.436,.0],.044,tint(c,1.146),IRON))
            })
         }
         if(x<10){
            stand(ctx,g,0,-.961,.047,17,.23,.124)
            stand(ctx,g,0,1.161,PI,13,.18,.124)
         }else{
            stand(ctx,g,-3.837,.524,.114,9,.163,.128)
            stand(ctx,g,7.294,-1.006,PI,5,.156,.128)
         }
      })
   }
   stretch(ctx,g,3.494,-39.187,3.817,-12.256,3.872,.114)
   stretch(ctx,g,3.793,-13.616,22.786,-13.467,2.411,.113)
   stretch(ctx,g,-21.573,-16.822,2.73,-17.267,2.417,.112)
   stretch(ctx,g,-20.018,-16.937,-19.912,9.331,2.114,.112)
   apron(ctx,g,-10.916,-15.239,13.315,5.023,true,.127)
   for(const [x,z,h,k] of [[-24.611,-18.838,10.777,'ginkgo'],[-19.417,-13.738,8.411,'apple'],[1.47,-16.228,11.343,'plane'],
      [-22.817,-1.917,13.428,'scholar'],[19.882,-13.847,11.782,'plane'],[20.478,-25.423,10.126,'ginkgo'],
      [1.421,-26.973,7.363,'apple'],[-3.332,-38.826,9.816,'plane'],[17.135,-41.041,14.035,'scholar']]){
      tree(ctx,g,x,z,h,k)
      if(h>10)verge(ctx,g,x,z+.241,-.173,1.167,2,true)
   }
   for(const [u,k] of [[-15.116,0],[-11.273,1],[-7.239,2]])fitness(ctx,g,u,-14.923,.143,.142,k)
   seat(ctx,g,-4.926,-14.897,Q,.141)
   beacon(ctx,g,18.915,-19.571,.032,.929)
   bulletin(ctx,g,-17.658,8.069,-Q)
   boundary(ctx,g,20.756,-30.136,19.648,Q,1.37)
   thicket(ctx,g,[[-14.976,-11.811,.845],[-11.313,-11.834,1.192],[-5.861,-11.926,.752]],0)
   edgeFlowers(ctx,g,[[-12.281,-12.401,.89],[-7.229,-12.477,1.116]],3,.518)
}
const lead=0x566568
export const towerHeights={153:+top.toFixed(2),202:+top.toFixed(2)}
export function highTowers(ctx){
   ctx.draw(202,tower)
   ctx.draw(153,tower)
   ctx.draw(153,yard)
}
