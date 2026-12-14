import {
 PI,Q,BOTH,k,max,row,round,abs,skin,slab,top,bead,post,segment,rails,M,L,ribbon,skylight,
 plantRoom,condensers,trunkMain,ash,alum,steel,tint,vary
} from './lifeKit.js'
import {blocks,floorLevel,porcelain,metal,anthracite,glacier,oak} from './lifeVankeShell.js'

export function wood(g,x,y,z,w,d,colour=oak){
 top(g,x,y,z,w,d,colour,k.wood)
 const n=max(1,round(w/.234))
 M(g,()=>row(n-1,w/n,u=>top(g,x+u,y+.018,z,.022,d,tint(colour,.713),k.wood)))
 L(g,()=>{
   row(n,w/n,(u,i)=>{
     if(i%5===1||i%3===2)top(g,x+u,y+.011,z,w/n-.036,d,vary(g,colour,.046),k.wood)
   })
 })
}
export function parapet(g,w,Y,h=1.054){
 slab(g,0,Y-.031,0,w+.032,h,.249,porcelain)
 bead(g,0,Y+h-.111,0,w+.043,.123,.332,metal,k.metal)
 M(g,()=>{
   skin(g,0,Y+h-.173,.143,w,.043,0xb8aa9f,k.stone)
   const n=max(1,round(w/1.783))
   row(n-1,w/n,u=>top(g,u,Y+h+.021,0,.021,.336,ash,k.metal))
 })
}
function rail(g,w,Y){
 // The slope leaves a gap behind the handrail. Keep the glass dark so
 // the top of the red wall is visible from the lower terrace.
 bead(g,0,Y+.948,-.319,w,.087,.083,steel,k.metal)
 row(round(w/1.814),1.816,u=>post(g,u,Y,-.319,.073,.951,.071,alum,k.metal))
 M(g,()=>bead(g,0,Y+.492,-.319,w,.038,.044,steel,k.metal))
}
function edge(g,b,index){
 const H=floorLevel(b),w=b.w-2.117
 wood(g,b.x,H,b.z,w,b.d,index===0?0x806c5a:0x93604a)
 for(const s of BOTH){
    g.frame(b.x+s*w*.5,b.z,s>0?-Q:Q,()=>{
       if(index===2)parapet(g,b.d,H,.391)
       else if(index===1)parapet(g,b.d,H,.172)
       else parapet(g,b.d,H,.584)
       rail(g,b.d,H)
    })
    const exit=index===1&&s>0?3.721:index===2&&s<0?12.604:0
    if(exit){
       const spans=[[b.x-b.w*.5,exit-1.391],[exit+1.391,b.x+b.w*.5]]
       for(const [u,v] of spans)g.frame((u+v)*.5,b.z+s*(b.d-.219)*.5,s>0?0:PI,()=>parapet(g,v-u,H,1.227))
    }else g.frame(b.x,b.z+s*(b.d-.219)*.5,s>0?0:PI,()=>parapet(g,b.w,H,1.227))
 }
}
function stairs(g,x,z,width,Y,H,n,d,angle){
 const depth=d/n,span=H-Y
 g.frame(x,z,angle,()=>{
   row(n,depth,(v,i)=>{
      const h=H-span*i/n
      slab(g,0,Y-.011,v,width,h-Y+.019,depth+.006,0x92634a,k.wood)
      M(g,()=>bead(g,0,h-.032,v,width+.024,.068,depth+.012,0xbb8465,k.wood))
   })
   for(const s of BOTH){
      const u=s*(width+.19)*.5
      const a=[u,H+1.103,-d*.5],b=[u,Y+1.103,d*.5]
      g.quad([u,Y-.023,-d*.5],[u,Y-.023,d*.5],b,a,porcelain,k.wall)
      const v=u-s*.237
      g.quad([v,Y-.019,-d*.5],[v,Y-.019,d*.5],[v,b[1],b[2]],[v,a[1],a[2]],metal,k.wall)
      segment(g,[u-s*.118,a[1]-.053,a[2]],[u-s*.118,b[1]-.053,b[2]],.261,metal,k.stone)
      post(g,u-s*.118,Y,d*.5,.241,1.116,.031,porcelain)
      M(g,()=>g.beam([v-s*.091,H+.851,-d*.5],[v-s*.091,Y+.851,d*.5],.044,steel,6,k.metal))
   }
 })
}
// Timber tiers around the third lightwell double as broad steps and
// seating. The strips are staggered all the way round the glass house.
function steppedLight(g,b){
 const y=floorLevel(b),x=b.x,z=b.z-1.74
 for(let j=0;j<4;j++){
    const n=4-j,d=1.057,layer=y+j*.311
    row(2*n+1,d,(u,i)=>{
        const X=x+u,D=(n-.51-Math.abs(i-n)*.543)*2*d+3.327
        slab(g,X,layer,z,d-.018,.326,D,vary(g,oak,.048),k.wood)
        M(g,()=>row(4,.213,v=>top(g,X+v,layer+.337,z,.018,D,0x66342b,k.wood)))
    })
 }
 slab(g,x,y+.948,z,4.712,1.718,5.012,porcelain)
 ribbon(g,x,y+1.323,z+2.523,4.142,1.226,3,{casework:anthracite,glass:glacier,division:0,opening:0})
 skylight(g,x,y+2.644,z,4.593,4.754,.194,0,0x71999b,{n:4,lift:.178,strut:metal,panes:2})
}
function skyLobby(ctx,g,b){
 const Y=floorLevel(b)
 const X=b.x-.686,Z=b.z,w=4.184,d=9.743
 slab(g,X,Y-.026,Z,w,2.583,d,porcelain)
 slab(g,X,Y+2.539,Z,w+.314,.173,d+.353,metal)
 skylight(g,X,Y+2.718,Z,d-.883,w-.658,.237,Q,0x799294,{n:6,lift:.166,panes:2})
 for(const s of BOTH)g.frame(X+s*w*.5,Z,-s*Q,()=>{
    ribbon(g,0,Y+.268,.043,d-.812,2.157,6,{casework:0xa4a3a0,division:0,opening:0})
    bead(g,0,Y+.144,.039,d-.799,.204,.272,0xb8bab2)
 })
}
function north(ctx,g,b){
 const H=floorLevel(b)
 skylight(g,b.x,H,b.z,8.798,3.774,.528,Q,0x6e8f94,{n:6,lift:.644,strut:metal})
 plantRoom(g,b.x-.626,H+.011,b.z-6.531,8.778,4.099,2.237,3,0,porcelain)
 condensers(ctx,g,b.x-5.548,H+.093,b.z+1.622,6,Q,.843)
 trunkMain(g,[[b.x-4.376,b.z-4.984],[b.x-4.376,b.z+6.512],[b.x-1.963,b.z+6.512]],H,.571,.33,alum)
 for(const s of BOTH){
   rails(g,b.x+s*5.441,H,b.z-8.047,b.x+s*5.441,H,b.z-4.514,2,steel,.948,.036,2)
 }
}
// Metal sunshades above the cafe and the riverside walk. The v-shaped
// perforated sheets are parted at the folds to cast striped shadows.
export function screen(g,x,y,z,w,d,a=0,cols=true,topGrid=false){
 g.frame(x,z,a,()=>{
    const m=max(3,round(w/.866)),step=w/m
    row(m,step,(u,i)=>{
       const l=u-step*.44,r=u+step*.44
       for(const s of BOTH){
          const X=s<0?l:r,Y=y+(s<0?.026:.021)
          g.quad([u,y+.318,-d*.5],[u,y+.318,d*.5],[X,Y,d*.5],[X,Y,-d*.5],s<0?0xd6d9ce:0xbfc1b9,k.metal)
          L(g,()=>row(4,.152,v=>{
             const Z=v+.413
             top(g,u+s*Z*.408,y+.337-Z*.25,0,.026,d-.267,0xa8a7a0,k.metal)
          }))
       }
    })
    for(const s of BOTH){
       slab(g,0,y-.094,s*d*.5,w+.079,.534,.138,metal,k.metal)
       slab(g,s*w*.5,y-.103,0,.148,.533,d,porcelain,k.metal)
    }
    if(topGrid){
       row(5,w/5,u=>bead(g,u,y+.416,0,.148,.187,d+.055,metal,k.metal))
       row(4,d/4,v=>bead(g,0,y+.419,v,w+.106,.188,.137,metal,k.metal))
    }
    if(cols){
       for(const s of BOTH)row(4,w/4,u=>g.cyl(u,y-3.367,s*(d*.5-.431),.122,.104,3.392,porcelain,7,k.metal))
    }
 })
}
export function terrace(ctx,g){
 blocks.forEach((b,i)=>edge(g,b,i))
 north(ctx,g,blocks[0])
 skyLobby(ctx,g,blocks[1])
 steppedLight(g,blocks[2])
 // An outside flight climbs from the south deck to the connecting
 // landing. Its parapet continues as one long handrail across the top.
 const Y=floorLevel(blocks[2]),H=floorLevel(blocks[1])
 stairs(g,8.174,10.155,2.542,Y,H,18,5.896,-Q)
 g.frame(2.154,11.535,0,()=>parapet(g,6.132,H,1.14))
 g.frame(13.714,8.682,PI,()=>parapet(g,5.204,Y,1.096))
 // The two short returns stop beside the louvres. They close the
 // landing at each end without running across either roof exit.
 g.frame(-.961,9.992,Q,()=>parapet(g,3.298,H,1.14))
 g.frame(16.031,10.127,-Q,()=>parapet(g,3.189,Y,1.096))
}
