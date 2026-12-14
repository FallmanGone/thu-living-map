import {
   F,box,post,level,row,bead,segment,slope,PI,Q,BOTH,brick,IRON,STONE,DARK,max,round,tint,pad,
   verge,thicket,lamp,stand,tree,scaleIds,buildings
} from './southernKit.js'
import {stretch} from './southernLane.js'
import {wallLamp} from './southernBrick.js'

// Long, low roof stripes between the southwest rows. Their functions are
// not named in the map. Leave room for storage and covered cycle parking.
const slate=0x52727b,wall=0x938b7e,postGrey=0x52615f,closed=0x866957
const narrow=[342,343,344,346]
function shedShape(site){
   const {i,w,d}=site
   const tight=narrow.includes(i)
   const D=d-(tight?1.146:.411)
   const H=2.682+i%3*.128
   const rise=.551+D*.039
   return {W:w-.284,D,H,rise,dz:tight?-.632:.0}
}
function bay(ctx,g,p,D,H,solid,j,t,back){
   const c=j%3===2?0x8e8171:tint(wall,.934)
   const n=back?1:0
   if(solid){
      F(g,0,.071,.016,p,H-.056,c,brick)
      if(j%2===0||j===1){
         F(g,-.226,.156,.048,1.626,2.193,postGrey,IRON)
         level(g,184,()=>{
            for(const s of BOTH)F(g,-.226+s*.391,.192,.063,.751,2.173,t?0x617475:0x7e7160,IRON)
            F(g,-.164,.947,.084,.166,.096,0xdcaf75,IRON)
            for(const y of [.424,1.914])for(const s of BOTH)F(g,-.224+s*.722,y,.077,.172,.059,postGrey,IRON)
            F(g,1.078,1.63,.091,.981,.564,0x4b5652,DARK)
            F(g,1.078,1.633,.098,.059,.511,0xbeb09e,IRON)
            bead(g,1.078,1.526,.147,1.186,.111,.153,0xc1b7a6,STONE)
         })
         if(j%3===1)wallLamp(ctx,g,.778,2.324,.051,.219)
         if(j===1)g.threshold(-.226,.116,1.531,1.334,0,2.242)
      }else{
         F(g,.0,1.434,.059,p*.583,.848,0x404a49,DARK)
         level(g,184,()=>row(4,p*.113,u=>F(g,u,1.465,.077,.064,.799,postGrey,IRON)))
      }
      return
   }
   level(g,-184,()=>F(g,0,.089,-.121,p-.041,H-.362,0x493f37,DARK))
   level(g,184,()=>{
      box(g,0,H-.283,-.103,p,.134,.16,postGrey,IRON)
      F(g,0,H-.377,-.111,p-.094,.141,0xb9b7a2,IRON)
      for(const s of BOTH)segment(g,[s*p*.228,H-.131,-.032],[s*p*.474,H-.889,-.071],.064,postGrey)
      if(j%3===0)box(g,0,H-.308,-.917,1.211,.104,.16,0xe1cc97,6)
   })
   const count=max(3,round((p-.313)/.786))
   stand(ctx,g,0,-1.264,.032,count,.083,.149,false)
   if(j%2===1&&D>5.741)stand(ctx,g,0,-D+1.171,PI+.037,count-1,.137,.149,false)
}
function shed(ctx,g,b){
   const {W,D,H,rise,dz}=shedShape(b),i=b.i,k=i%3,c=[0x56747e,0x658285,0x5a737c][k]
   const z=D*.5,w=W*.5,m=round(W/4.332),p=W/m
   const tight=narrow.includes(i),a=tight?PI:0
   g.frame(0,dz,a,()=>{
      pad(ctx,g,0,.0,W+.787,D+.491,0x9e9687,.143)
      ctx.thin(g,0,.0,W+1.523,D+.934)
      for(const s of BOTH){
         g.frame(0,0,s===1?0:PI,()=>{
            const X=w+.347,Z=z+.283
            slope(g,[-X,H,Z],[X,H,Z],[X,H+rise,0],[-X,H+rise,0],c,{warm:false,metal:true,nose:false})
            F(g,0,H-.189,Z,W+.712,.187,tint(c,.841),IRON)
            level(g,146,()=>F(g,0,H-.088,Z+.073,W+.748,.062,tint(c,1.28),IRON))
         })
         g.frame(s*w,0,-s*Q,()=>{
            F(g,0,.081,.0,D,H-.067,wall,brick)
            g.tri([-z,H,.0],[z,H,.0],[0,H+rise,.0],wall,brick)
            F(g,.0,.057,.036,D,.367,tint(wall,.689),STONE)
            F(g,.0,1.483,.026,D*.467,.647,0x425555,DARK)
            level(g,146,()=>{
               row(4,D*.093,u=>F(g,u,1.483,.036,.051,.657,0xaea694,IRON))
               bead(g,0,1.381,.124,D*.509,.113,.129,0xae9b88)
            })
         })
      }
      box(g,0,H+rise-.082,0,W+.733,.149,.196,tint(c,.811),IRON)
      g.frame(0,-z,PI,()=>{
         F(g,0,.048,0,W,H,0x83796e,brick)
         F(g,0,.119,.027,W,.282,0x675c52,STONE)
         level(g,184,()=>row(m,p,(u,j)=>{
            if(j%3!==1){
               F(g,u,1.898,.054,1.824,.547,0x435253,DARK)
               F(g,u,1.913,.067,.067,.535,0xbeb099,IRON)
            }
            post(g,u-p*.5,.027,.013,.153,H,.193,postGrey,IRON)
         }))
      })
      g.frame(0,z,0,()=>{
         row(m,p,(x,j)=>{
            const solid=j===0||j===m-1&&k!==1||k===2&&j%3===0
            g.frame(x,0,0,()=>bay(ctx,g,p,D,H,solid,j,k,0))
            if(j>0){
               const u=x-p*.5
               post(g,u,.132,-.024,.133,H-.074,.152,postGrey,IRON)
               level(g,146,()=>box(g,u,.129,-.019,.301,.311,.286,0xab9b84,STONE))
            }
         })
         if(!tight&&i!==345)stretch(ctx,g,-w-1.392,1.032,w+1.515,1.042,1.815,.121,0xb3a188)
         if(i%2===0)lamp(ctx,g,0,H-.436,-.731,.263)
      })
      verge(ctx,g,w+1.726,-.524,-Q,1.079,i%5,false)
      if(!tight){
         thicket(ctx,g,[[-w-1.484,-z+.339,.693],[-w-1.594,.697,1.234],[-w-.878,z-.816,.814]],k)
         if(i===341||i===339||i===347)tree(ctx,g,-w-1.974,-1.066,10.791,'scholar')
      }
   })
}
const ids=scaleIds(337,348)
export const shedHeights=Object.fromEntries(ids.map(i=>{
   const {H,rise}=shedShape(buildings[i])
   return [i,+(H+rise+.067).toFixed(2)]
}))
export function sheds(ctx){
   for(const i of ids)ctx.draw(i,shed)
}
