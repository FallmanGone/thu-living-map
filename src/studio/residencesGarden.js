// Local metre coordinates keep flower beds, seat fronts and path edges in
// register even where the original map drifts a few degrees at each block.
import {Q,TAU,duo,zero,round,max,cos,sin,ceil,sqrt,level,slab,post,top,row,from,stone,walk,
        brick,wood,grass,choose,vary,tint} from './residencesKit.js'
import {seedlings} from './forumGarden.js'
import {trained,grapeLeaves} from './residencesVines.js'
import {group} from './forumStone.js'
import {rail,pot} from './residencesProps.js'

export function landscape(ctx){
   const stock=seedlings(ctx)
   ctx.put=(g,kind,x,z,s=1,y=.028,a=TAU*g.rand())=>stock.plant(kind,...from(g,x,z),s,y,a+g.a,zero)
   ctx.line=(g,kinds,gap,points,j=.188,y=.033)=>stock.trail(kinds,gap,points.map(([x,z,h])=>[...from(g,x,z),h]),j,zero,y)
   ctx.spray=(g,kind,x,z,r,t,n,size=1,y=.029,a=0)=>{
      let p=TAU*g.rand()
      for(let i=0;i<n;i++){
         const alpha=i*2.398+p+.377*g.rand(),radius=sqrt((i+.39)/n)
         const u=r*radius*cos(alpha),v=t*radius*sin(alpha)
         const name=Array.isArray(kind)?choose(g.rand,kind):kind
         ctx.put(g,name,x+cos(a)*u-sin(a)*v,z+sin(a)*u+cos(a)*v,size*(.729+.61*g.rand()),y)
      }
   }
   ctx.vines=[]
   ctx.plant=()=>{
      stock.emit()
      grapeLeaves(ctx,ctx.vines)
   }
}
export function canopy(ctx,g,...sites){
   for(const [x,z,h,kind='scholar',variant=0,y=.017] of sites){
      const [u,v]=from(g,x,z)
      ctx.trees.push({x:u,z:v,h,a:g.a+g.rand()*TAU,kind,variant,y})
   }
}
export function verge(ctx,g,x,z,a=0,s=1,shade=0,rock=true){
   const r=g.rand
   const front=['marigold','salvia','daisy','violet','blush','coral','rose'][shade%7]
   g.frame(x,z,a,()=>{
      const d=shade%3===0?-1:1
      if(rock)group(ctx,g,.647*s,.267*s,-.352*d,s*(1.037+.294*r()),.015,shade%2===1)
      ctx.put(g,['privet','spiraea','yew','box'][shade%4],-.328*s,-.453*s,s*1.383)
      ctx.put(g,'box',-1.317*s,-.092*s,.962*s)
      ctx.put(g,shade%2?'spiraea':'privet',1.189*s,-.473*s,s*(rock?.917:1.25))
      ctx.put(g,shade%2?'hosta':'fern',.116*s,.209*s,1.336*s)
      ctx.spray(g,['sedge','grass','hosta'],-.583*s,.691*s,1.063*s,.347*s,4,1.269*s)
      ctx.spray(g,front,-1.153*s,.568*s,.749*s,.391*s,4,1.08*s)
      ctx.spray(g,['grass','carpet','sedge'],1.36*s,.593*s,.698*s,.43*s,3,1.053*s)
      if(rock)ctx.put(g,'lilac',1.787*s,-.541*s,1.052*s)
   })
}
export function thicket(ctx,g,points,tone=0,density=1.175,y=.036){
   const hedge=[['box','privet','box'],['spiraea','box','privet'],['yew','privet','box'],
                ['privet','privet','box'],['box','box','spiraea']][tone%5]
   ctx.line(g,hedge,density,points,.226,y)
}
export function ribbon(ctx,g,points,tone=0,s=.573,y=.029){
   const plants=[['sedge','oats','daisy','sedge'],['hosta','carpet','sedge'],['violet','salvia','sedge'],
      ['daisy','marigold','daisy'],['blush','blue','sedge'],['grass','carpet','sedge']][tone%6]
   ctx.line(g,plants,s,points,.243,y)
}

// Ground and solid batches use different shaders. All objects in one garden
// share a single frame stack so that even rotated yards need no new builder.
export function surface(g,fn){
   const saved=g.layer
   g.layer='ground'
   try{fn()}finally{g.layer=saved}
}
export const sandstone=0xc8b494,puttyTile=0xb8a88e,silverTile=0xb4ada0,ironTile=0x8e877b
export function pad(ctx,g,x,z,w,d,c=puttyTile,h=.114,k=walk,tree=true){
   if(w<=.008||d<=.008)return
   ctx.clear(g,x,z,w,d,tree)
   surface(g,()=>slab(g,x,.001,z,w,h-.001,d,c,k))
}
export function kerb(g,x,z,w,a=0,y=.094,h=.097,c=0xbaa990,d=.159){
   if(w<.068)return
   g.frame(x,z,a,()=>{
      slab(g,0,.0,0,w,y+h,d,tint(c,.873),stone)
      level(g,184,()=>top(g,0,y+h+.006,0,w,d,c,stone))
      level(g,84,()=>{
         const n=max(1,round(w/.938)),p=w/n
         row(n,p,X=>top(g,X,y+h+.017,0,p-.029,d+.016,vary(g.rand,c,.067),stone))
      })
   })
}
export function apron(ctx,g,x,z,w,d,alt=false,y=.114){
   const c=alt?0xb3ab9d:0xb79e80
   pad(ctx,g,x,z,w,d,c,y)
   surface(g,()=>{
      const edge=alt?0x996a58:0x80766a
      for(const s of duo){
         top(g,x,y+.009,z+s*(d*.5-.149),w,.297,edge,walk)
         top(g,x+s*(w*.5-.144),y+.009,z,.287,d-.594,edge,walk)
      }
      level(g,146,()=>{
         // Long stripes of clay brick follow the edge of the exercise mat.
         const n=round(w/3.471)
         row(n,(w-.535)/n,p=>top(g,x+p,y+.014,z,.179,d-.712,0xb0735a,walk))
         for(const s of duo)top(g,x,y+.018,z+s*(d*.5-.464),w-.728,.138,0xd1b99a,walk)
      })
   })
}
export function patch(ctx,g,x,z,w,d,rise=.32,c=0xad8465,install=false){
   g.frame(x,z,0,()=>{
      ctx.clear(g,0,0,w+.143,d+.144,true)
      slab(g,0,.002,0,w,rise-.001,d,c,brick)
      surface(g,()=>top(g,0,rise+.008,0,w-.147,d-.151,0x776147,wood))
      for(const s of duo){
         slab(g,0,rise-.051,s*(d*.5-.025),w+.076,.096,.221,0xc6b598,stone)
         slab(g,s*(w*.5-.026),rise-.051,0,.222,.096,d-.252,0xc6b598,stone)
      }
      if(install){
         rail(g,0,d*.5-.039,w,0,rise+.043,.776)
         rail(g,-w*.5,.008,d,Q,rise+.043,.776)
      }
   })
}
export function flagstones(ctx,g,x,z,a,n,w=.863,d=.644,y=.114){
   g.frame(x,z,a,()=>{
      row(n,w+.058,t=>{
         const u=g.rand()-.5
         pad(ctx,g,t,.106*u,w,d+.144*u,vary(g.rand,0xc2b596),y+.033*u,stone)
      })
   })
}
export function backyard(ctx,g,x,z,w,d,type=1){
   // The low sill of each private garden is deliberately incomplete at
   // the entrance. The edge left open varies from one household to another.
   const soil=type===1?0x877354:0x7c774d
   const h=.243+type*.032,s=type%2?1:-1
   g.frame(x,z,0,()=>{
      ctx.clear(g,0,0,w+.066,d+.084,true)
      slab(g,0,.006,0,w,h-.026,d,0xa27255,brick)
      surface(g,()=>top(g,0,h-.011,0,w-.078,d-.091,soil,wood))
      kerb(g,0,-d*.5,w,0,0,h,0xb89e80,.162)
      for(const v of duo)kerb(g,v*w*.5,0,d+.053,Q,0,h+.057,0xb69b7c,.182)
      const left=type===1?-.773:0
      const width=w-1.234+left
      const off=w*.5-width*.5
      kerb(g,s*off,d*.5,width,0,.137,h+.048,0xc7ac8b,.223)
      rail(g,s*off,d*.5,width,0,h+.177,.837,type===2?0x557270:0x605948)
      rail(g,s*w*.5,0,d,Q,h+.069,.736)
      if(type!==1)rail(g,-s*w*.5,0,d,Q,h+.069,.691)
      const gate=-s*(w*.5-.541)
      pad(ctx,g,gate,d*.331,.872,d*.307,puttyTile,h+.028)
      if(type===1||type===4){
         // An old vine frame with slotted ends, top chords and strings.
         const len=w*.716,cy=2.476
         const a0=.391*s
         level(g,184,()=>{
            for(const v of duo){
               post(g,a0+v*len*.5,h,-.617,.125,cy-h,.126,0x785438,wood)
               slab(g,a0+v*len*.5,cy-.119,-.566,.118,.131,1.834,0x967345,wood)
            }
            for(const z of [-1.203,.098])slab(g,a0,cy,z,len+.664,.145,.148,0xa27a49,wood)
            row(ceil(len/.681),.684,u=>slab(g,a0+u,cy+.113,-.566,.106,.113,1.791,0xa57a49,wood))
         })
         for(const v of duo){
            ctx.put(g,'lilac',a0+v*(len*.5-.421),-.584,1.331,h)
            ctx.put(g,'ivy',a0+v*(len*.5-.013),-.556,1.092,h+.531,.313*v*g.rand())
         }
         trained(ctx,g,a0,cy+.208,-.566,len,.632,h)
      }
      thicket(ctx,g,[[-w*.421,-d*.247,.906],[-w*.128,-d*.237,1.373],[w*.315,-d*.237,.832],[w*.423,-d*.163,1.402]],type,1.092,h)
      ctx.line(g,['rose','daisy','hosta','blush'],.727,[[s*(-w*.5+1.718),.081,1.088],[s*(w*.117),.187,1.261],[s*(w*.413),.124,.963]],.303,h)
      const mask=type%2?['coral','sedge','ground']:['violet','salvia','daisy']
      ctx.line(g,mask,.485,[[s*(-w*.5+1.952),d*.383,1.22],[s*w*.336,d*.359,1.033]],.313,h)
      if(type===1||type===2)pot(ctx,g,s*(w*.5-.351),d*.5+.377,.093,.952,type===2?'daisy':'rose')
   })
}
