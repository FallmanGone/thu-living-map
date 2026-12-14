import {
   F,B,box,post,row,level,tint,port,abs,min,max,round,PI,Q,BOTH,brick,IRON,STONE,trim,plumbing,
   rect,seat,stand,pot,pad,tree,canopy,verge,thicket,edgeFlowers,beacon
} from './southernKit.js'
import {tag,sash,cas,entrance,skirts,wallLamp,landing} from './southernBrick.js'
import {stretch,felt,air,boundary} from './southernLane.js'
import {flue,unit,column,penthouse,revealBands} from './southernPanels.js'
import {step,stack} from './southernLoggias.js'

const frame=0x48433d,sand=0xc1b9a8,paint=0xdfdbcb,slate=0x908677,lead=0x585751
function lodgePart(ctx,g,ring,door,h=6.816,stone=false){
   const two=h>4.412,skin=stone?0xb3ada0:paint
   const roof=stone?0x8c877b:0x988f82
   const bays=(length,ground,entry)=>{
      const arr=[],n=max(1,round(length/3.326)),cell=length/n
      row(n,cell,(u,k)=>{
         if(entry!==null&&abs(entry-u)<2.156)return
         const w=min(2.128,cell-.764)
         if(w>.661)arr.push(cas(u,ground+.934,w,1.916,w>1.492?1:0,frame))
      })
      return arr
   }
   g.cap([ring],h+.071,roof,9)
   for(let j=0;j<ring.length;j++){
      const A=ring[j],D=ring[(j+1)%ring.length]
      port(g,A,D,W=>{
         const doorAt=(door===j?0:null)
         const holes=bays(W,0,doorAt)
         if(two)holes.push(...bays(W,3.109,null))
         sash(g,W,.0,h,skin,holes,{omit:doorAt!==null?[rect(0,.377,1.476,2.482)]:[],kind:stone?brick:10,depth:.19,heads:false,coat:0xc8bcaa})
         skirts(g,W,.359,slate)
         F(g,0,h-.143,.091,W+.077,.34,stone?sand:paint,STONE)
         if(doorAt!==null){
            entrance(g,0,.377,1.476,2.482,0x785039,.417,2,true)
            box(g,0,2.918,.819,2.945,.184,1.831,0xcac1ad,STONE)
            box(g,0,.064,.666,2.193,.312,1.476,slate)
            landing(g,0,1.356,2.212,.377,2,.113)
            wallLamp(ctx,g,1.021,2.275,.081,.307)
            g.threshold(0,.762,1.526,1.707,0,2.947)
            pot(ctx,g,-1.537,.892,.127,.911,'hosta')
         }
         level(g,184,()=>{
            g.flat(0,h+.207,-.061,W+.19,.327,tint(skin,.984),0,STONE)
            if(two)F(g,0,3.349,.073,W,.125,sand,STONE)
            for(const [u,y,w,H] of holes){
               if(y<3.815||w<1.617)continue
               F(g,u,y+.589,.052,w,.063,lead,IRON)
               row(6,w/6,x=>F(g,u+x,y,.057,.041,.617,lead,IRON))
            }
         })
         if(W>6.441)plumbing(g,-W*.5+.236,.219,.173,h-.131)
      })
   }
}
function oldWing(ctx,g,b){
   const [A,B,C,D,E,F0,G,J,K,L]=b.rings[0]
   // This footprint includes the southern recess, still legible on the
   // official campus plan. Reopen it as a walled garden below its own eaves.
   lodgePart(ctx,g,[A,[-16.177,3.273],[-10.612,3.273],[-10.612,4.332],[-3.58,4.332],[-3.58,3.415],[1.447,3.415],D,E,F0,G,J,K,L],9)
   lodgePart(ctx,g,[[-16.177,3.273],B,[-10.612,18.661],[-10.612,3.273]],2,6.422,true)
   lodgePart(ctx,g,[[-3.58,3.415],[-3.58,18.662],C,[1.447,3.415]],null,3.589)
   flue(ctx,g,-13.561,4.187,6.497)
   flue(ctx,g,-9.279,.247,6.877)
   flue(ctx,g,9.611,-14.659,6.881)
   ctx.thin(g,-5.358,3.824,25.674,39.794)
   boundary(ctx,g,-7.077,18.558,7.468,.005,1.834,0xc3b9aa)
   pad(ctx,g,-9.253,11.635,2.568,13.233,0xc1b6a3,.149)
   pad(ctx,g,-7.452,11.932,5.914,2.443,0xb7a78f,.132)
   tree(ctx,g,-6.316,8.311,6.421,'apple')
   verge(ctx,g,-5.779,15.446,.029,1.121,3)
   seat(ctx,g,-5.551,6.618,PI,.041)
   thicket(ctx,g,[[-3.433,-4.454,.757],[2.992,-4.571,1.087],[7.763,-5.134,.873]],2,1.354)
   edgeFlowers(ctx,g,[[-1.557,-3.341,.768],[3.117,-3.779,1.202],[5.622,-4.017,.693]],3)
   stretch(ctx,g,-18.913,-11.028,-18.946,23.556,2.183,.117)
   stretch(ctx,g,-19.042,-10.713,.045,-23.128,2.084,.114)
   stretch(ctx,g,-18.921,21.739,22.683,21.663,2.511,.113)
   stretch(ctx,g,3.879,21.74,4.165,-2.434,2.358,.119)
   stretch(ctx,g,2.218,-4.878,4.239,-2.396,1.941,.124)
   canopy(ctx,g,[11.552,-4.213,11.829,'plane'],[17.411,-7.886,9.721,'ginkgo'],[7.143,13.471,7.613,'apple'],[-18.371,16.117,9.557,'scholar'])
   verge(ctx,g,7.419,14.913,.201,1.312,2,false)
   verge(ctx,g,-6.933,19.846,.083,1.142,0)
}
function little(ctx,g,b){
   lodgePart(ctx,g,b.rings[0],1,6.511,true)
   flue(ctx,g,4.184,-3.447,6.59)
   ctx.thin(g,0,0,b.w+3.114,b.d+3.149)
   pad(ctx,g,0,6.532,16.761,3.073,0xbcb599,.117)
   stretch(ctx,g,.121,7.226,.047,15.806,2.112,.114)
   stretch(ctx,g,-12.971,8.955,-.013,8.963,1.793,.103)
   tree(ctx,g,7.564,10.73,9.437,'scholar')
   verge(ctx,g,-5.741,9.971,.19,1.282,3)
   seat(ctx,g,4.078,8.763,PI,.016)
   air(ctx,g,4.116,.521,5.113,.913)
}

// A compact pair completed in the same year. The upper stair gives each
// roof a small, recognisable return instead of a tower block with a flat cap.
const top=.584+step*6
function compact(ctx,g,site){
   const north=site.i===263,W=site.w,D=site.d-2.64,Z=D*.5
   const b={...site,floors:6,base:.584,step,H:top,trim:0xd9c9af,wall:north?0xb78f70:0xb48262,
      plinth:0x9e907b,kind:brick,age:2,apron:0xe5d4ba,cover:0x8b8073}
   g.frame(0,Z,0,()=>{
      const spine=4.317
      for(const s of BOTH){
         const A=(W-spine)*.25
         const X=s*(W+spine)*.25
         const pair=3.329,other=A*2-pair
         stack(ctx,g,b,X+s*(A-pair*.5),1)
         column(ctx,g,b,X-s*(A-other*.5),other,6,{af:.479,garden:true})
         post(g,s*(W*.5-.157),.069,.024,.288,b.H-.163,.241,tint(b.wall,.883),brick)
         g.frame(s*spine*.5,1.093,-s*Q,()=>F(g,0,0,0,2.222,top,b.wall,brick))
      }
      g.frame(0,2.181,0,()=>{
         column(ctx,g,b,0,spine,7,{start:b.base+b.step-.751,first:1,count:5,bottom:.0,end:b.H,sill:.661,af:0,blind:.144,open:.0,c:tint(b.wall,.914)})
         unit(ctx,g,2)
         for(const s of BOTH)post(g,s*(spine*.5-.153),.064,.047,.289,top,.209,b.trim,STONE)
         tag(g,0,4.047,.135,north?'中7楼':'中8楼',2.081,.869,0x3c6970)
         revealBands(g,b,spine)
         g.flat(0,top+.151,-1.191,spine+.371,2.576,0x898673,0,9)
      })
      revealBands(g,b,W)
   })
   g.frame(0,-Z,PI,()=>{
      row(6,W/6,(u,j)=>column(ctx,g,b,u,W/6,j===3||j===2?1:2,{af:.275,garden:j===5}))
      revealBands(g,b,W)
      for(const s of BOTH)plumbing(g,s*(W*.5-.281),.272,.16,b.H-.482)
   })
   for(const s of BOTH)g.frame(s*W*.5,0,-s*Q,()=>{
      row(3,D/3,(u,j)=>{
         if(j===1)stack(ctx,g,b,u,0)
         else column(ctx,g,b,u,D/3,2,{side:true,af:.469})
      })
      revealBands(g,b,D)
      tag(g,-s*(D*.5-1.946),5.12,.176,north?'中7楼':'中8楼',2.083,.978,0x406573)
   })
   box(g,0,.017,0,W+.128,.527,D+.094,b.plinth)
   felt(g,0,0,W+.277,D+.297,top+.36,b.cover)
   penthouse(g,north?.919:-.774,-.417,top+.381,4.831,4.482,2.873,tint(b.wall,.945),b.cover)
   for(const s of BOTH){
      flue(ctx,g,s*6.735,-3.233,top+.411,true)
      flue(ctx,g,s*5.914,2.957,top+.411)
   }
   ctx.thin(g,.0,.319,W+6.662,D+8.996)
   ctx.thin(g,-.349,Z+10.671,12.371,14.173)
   pad(ctx,g,0,0,W+4.129,D+2.139,0xb4a18b,.099)
   pad(ctx,g,0,Z+4.218,3.569,5.186,0xbfae99,.117)
   pad(ctx,g,0,Z+6.834,W+9.039,2.539,0xad9982,.103)
   stand(ctx,g,5.744,Z+4.751,.103,5,.114,.144)
   pad(ctx,g,5.664,Z+4.865,4.766,2.473,0xb59d7e,.117)
   tree(ctx,g,-8.823,Z+3.373,north?11.138:9.224,north?'ginkgo':'scholar')
   tree(ctx,g,9.339,Z+8.937,8.172,'apple')
   verge(ctx,g,-6.425,Z+3.118,.084,1.273,north?1:2)
   thicket(ctx,g,[[3.043,Z+2.106,.716],[5.313,Z+2.137,1.391],[8.945,Z+2.33,.819]],2)
   seat(ctx,g,-5.743,Z+5.291,.048,.031)
   pot(ctx,g,2.087,Z+3.617,.057,1.042,'salvia')
   beacon(ctx,g,3.821,Z+8.816,.031,.773)
   if(north){
      stretch(ctx,g,-14.674,-16.883,-14.211,43.117,2.413,.114)
      stretch(ctx,g,13.889,-13.514,16.428,35.117,2.453,.113)
      stretch(ctx,g,-14.079,-12.457,13.881,-12.491,2.313,.114)
   }else stretch(ctx,g,13.913,12.383,13.727,-17.774,2.568,.112)
}
export const squareHeights={242:21.48,263:21.48,264:7.59,265:7.29}
export function square(ctx){
   ctx.draw(242,compact)
   ctx.draw(263,compact)
   ctx.draw(264,oldWing)
   ctx.draw(265,little)
}
