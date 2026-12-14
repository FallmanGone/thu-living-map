// Walk from the canal towards the front of West 44 and turn along the old
// boundary. The little dogleg between the two southern courts stays intact.
import {zero,layout,duo,PI,round,max,batch,level,row,skin,slab,top,brick,zinc,stone,ink,vary,
        lineBetween,choose} from './residencesKit.js'
const wall=0x907c69,shadow=0x6a655e,cap=0xb2a186
function pier(g){
   slab(g,0,.013,0,.526,2.361,.523,0x9e8b74,brick)
   slab(g,0,2.366,0,.647,.14,.644,0xb7a589,stone)
   level(g,146,()=>{
      slab(g,0,.036,0,.617,.427,.619,shadow,stone)
      slab(g,0,2.289,0,.579,.105,.585,0x827669,stone)
      slab(g,0,2.502,0,.53,.062,.533,0x9c886e,stone)
      for(const s of duo)skin(g,0,1.895,s*.267,.299,.186,0x857261,brick)
   })
}
function grille(g){
   const w=3.772
   level(g,146,()=>{
      row(17,w/17,x=>skin(g,x,0,.006,.054,.579,0x495454,zinc))
      for(const y of [.119,.386])slab(g,0,y,0,w,.053,.059,ink,zinc)
   })
   level(g,-146,()=>skin(g,0,.172,0,w,.202,0x424b49,zinc))
}
function span(ctx,g,length,index){
   const count=max(1,round(length/4.261)),pitch=length/count
   const iron=index<2,topY=iron?1.648:2.109
   const r=g.rand
   // Keep horizontal courses continuous instead of stretching the pier caps.
   slab(g,0,.0,0,length,topY,.344,wall,brick)
   slab(g,0,topY,-.008,length,.126,.478,cap,stone)
   slab(g,0,.004,0,length,.381,.416,shadow,stone)
   ctx.clear(g,0,0,length,.624,true)
   level(g,184,()=>{
      for(const s of duo)skin(g,0,.353,s*.209,length,.099,0xa7967b,stone)
      slab(g,0,topY-.101,0,length,.105,.385,0x766b60,stone)
   })
   row(count,pitch,(x,j)=>{
      ctx.parts.repeat('boundary-pier',pier,g,x-pitch*.5,.0,0)
      if(iron)ctx.parts.repeat('boundary-bars',grille,g,x,topY+.11,.0,0,(pitch-.493)/3.772)
      const c=vary(r,wall)
      level(g,146,()=>{
         row(4,(pitch-.497)/4,t=>top(g,x+t,topY+.137,0,(pitch-.497)/4-.029,.491,vary(r,cap,.092),stone))
         for(const s of duo)skin(g,x,.465,s*.176,pitch-.491,topY-.601,c,brick)
      })
      if(index!==3&&r()>.523){
         const s=index===2?1:(r()<.43?1:-1)
         const w=1.173+r()*.415
         ctx.put(g,choose(r,['privet','box','yew']),x+.272*r(),s*.79,w+.166)
         ctx.put(g,'spiraea',x+1.386,s*1.144,w*.79)
         if(j%3!==0){
            const a=s<0?PI:0
            ctx.put(g,'ivy',x,s*.212,1.119,topY-1.416+.123*r(),a)
            ctx.put(g,'ivy',x-.874,s*.203,.744,topY-1.293+.073*r(),a)
         }
         if(j%3===0)ctx.spray(g,['sedge','daisy','hosta'],x+.372,s*1.707,1.894,.559,5,1.081)
      }
   })
   if(index===4)ctx.parts.repeat('boundary-pier',pier,g,length*.5,.0,0)
}
export function campusWall(ctx){
   const points=layout.boundary[0].filter(([x,z])=>x< -615&&z>390).reverse()
   for(let i=1;i<points.length;i++){
      const g=batch(ctx,{...zero,i:13180+i},'wall')
      lineBetween(g,...points[i-1],...points[i],L=>span(ctx,g,L,i-1))
      g.emit()
   }
}
