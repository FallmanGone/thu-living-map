import {Q,PI,duo,round,row,batch,level,slab,skin,post,top,lip,belt,tint,phase,vary,lineBetween,
        brick,stone,roof,zinc,glass} from './residencesKit.js'
import {sideWall,column,footing,back,sunny} from './residencesMasonry.js'
import {flatRoof,slope} from './residencesRoof.js'
import {whiteHouse} from './residencesWhite.js'

// The three point blocks are quite close to one another in floor area. Their
// increments follow the angle of the western boundary, not a rotated grid.
function pointRoof(g,b,w,join){
 const {H,front:f,trim:c,cover:k}=b
 const l=w*.5+.246,L=b.w*.5+.246,z=-b.d*.5-.289
 const corners=[[-L,z],[L,z],[L,join+.221],[l,join+.221],[l,f+.241],[-l,f+.241],[-l,join+.221],[-L,join+.221]]
 g.slab([corners],H-.247,.234,c,stone)
 g.cap([corners],H,k,roof)
 const r=phase(b,46)
 for(let j=0;j<corners.length;j++){
   lineBetween(g,...corners[j],...corners[(j+1)%corners.length],width=>{
      slab(g,0,H-.011,.105,width,.359,.211,c,stone)
      level(g,146,()=>{
         const n=Math.ceil(width/1.669)
         row(n,width/n,X=>top(g,X,H+.363,.092,width/n-.034,.268,vary(r,c,.072),stone))
      })
   })
 }
 level(g,146,()=>{
    const n=round((f-z)/.968)
    row(n,(f-z)/n,Z=>{
       const width=(Z>join?w:b.w)-.143
       top(g,0,H+.017,Z,width,(f-z)/n-.036,vary(r,k,.069),roof)
    },(f+z)*.5)
 })
 // Bright caps crossing in the middle of the roof are visible in all
 // three aerials. The centre line of the cross shifts with the longer arm.
 const flues={
   21:[[-.019,-3.28,.81],[-2.441,-.614,.93],[2.39,-1.259,1.1],[.094,.938,.787]],
   24:[[-.139,-3.61,.94],[-3.476,-1.876,1.126],[2.783,-1.821,1.034],[-.261,.331,.87]],
   25:[[-.111,-3.061,1.036],[-2.996,-1.146,.92],[2.675,-1.418,1.113],[.123,.481,.761]]
 }
 for(const [x,y,q] of flues[b.i]){
    const h=.513+.211*q
    slab(g,x,H,y,.981*q,h,.953*q,vary(r,0xb59d83),stone)
    slab(g,x,H+h-.232,y,.993*q,.237,.848*q,0x62534c,zinc)
    slab(g,x,H+h,y,1.263*q,.156,1.074*q,vary(r,0xdac5a8,.121),stone)
    level(g,146,()=>{
       top(g,x,H+h+.169,y,.932*q,.706*q,0x877770,roof)
       top(g,x,H+.031,y,1.647*q,1.461*q,tint(k,.706),roof)
       for(const s of duo)for(const v of duo)post(g,x+s*.454*q,H+h-.247,y+v*.437*q,.069,.274,.079,b.trim,stone)
    })
 }
 const [x,Z]=b.i===24?[-4.802,-4.287]:b.i===21?[3.453,-4.956]:[3.568,-3.833]
 level(g,184,()=>{
    slab(g,x,H+.03,Z,1.34,.228,1.258,0x867b6b,stone)
    slab(g,x,H+.245,Z,1.485,.074,1.384,0xb0a288,zinc)
    top(g,x,H+.329,Z,1.231,1.11,0x696764,zinc)
    for(const m of duo){
       const X=m*(l-.61)
       top(g,X,H+.037,f-.498,.418,.426,0x594e46,roof)
       top(g,X,H+.042,f-.498,.296,.316,0x2f3838,zinc)
       for(const n of duo)top(g,X+n*.067,H+.054,f-.498,.034,.354,0xa38f79,zinc)
    }
 })
 level(g,105,()=>{
    for(const v of duo){
       top(g,x+.145,H+.344,Z+v*.352,1.09,.064,0x959484,zinc)
       top(g,x-.411,H+.35,Z+v*.367,.117,.176,0xa3957c,zinc)
       const X=v*(L-.272)
       for(const z0 of [z+.344,join-.061])post(g,X,H+.274,z0,.047,.947,.047,0x676255,zinc)
    }
 })
}

function pointHome(ctx,g,b){
 const rear=-b.d*.5,join=rear+b.wing,d=b.front-join,w=b.w-2*b.inset
 footing(g,b,b.w,b.wing,rear+b.wing*.5)
 footing(g,b,w,d,(b.front+join)*.5)
 for(const s of duo){
    g.frame(s*w*.5,(b.front+join)*.5,-s*Q,()=>{
       column(ctx,g,b,-s*d*.25,d*.5,{width:1.874})
       column(ctx,g,b,s*d*.25,d*.5,{side:true,width:1.425})
       skin(g,0,b.base,-.189,d,b.H-b.base,0x765c4e,brick)
    })
    g.frame(s*(b.w-b.inset)*.5,join,0,()=>{
       skin(g,0,b.base,0,b.inset,b.H-b.base,b.wall,b.kind)
       for(let j=1;j<b.floors;j++){
          const y=b.base+b.step*j
          skin(g,0,y+1.079,.028,.984,1.241,0x465961,glass)
          skin(g,0,y+1.069,.038,.059,1.245,0xbdb3a3,zinc)
          lip(g,0,y+.982,.111,1.253,.117,.176,b.trim,stone)
       }
    })
    g.frame(s*b.w*.5,rear+b.wing*.5,-s*Q,()=>sideWall(ctx,g,b,b.wing,s))
 }
 g.frame(0,rear,PI,()=>back(ctx,g,b,b.w,1))
 g.frame(0,b.front,0,()=>sunny(ctx,g,b,w))
 pointRoof(g,b,w,join)
}

function slabHome(ctx,g,b){
 const d=b.d-b.out,z=-b.out*.5,w=b.w
 footing(g,b,w,d,z)
 for(const s of duo)g.frame(s*w*.5,z,-s*Q,()=>sideWall(ctx,g,s===b.blind?{...b,blank:true}:b,d,s))
 g.frame(0,-b.d*.5,PI,()=>back(ctx,g,b,w,b.n))
 g.frame(0,b.front,0,()=>sunny(ctx,g,b,w))
 if(!b.retro)flatRoof(ctx,g,b,w,d,z)
 else slope(ctx,g,b,w,d,z)
 belt(g,w,d,b.H-.512,.158,.109,tint(b.trim,.925),stone,z)
}

export function wings(b,fn){
   const part=(x,z,a,w,d,values)=>{
      const section={...b,...values,w,d}
      section.H=section.base+section.floors*section.step
      section.front=d*.5-section.out
      fn(section,x,z,a)
   }
   if(b.i===22){
      part(-5.335,-8.12,0,29.11,9.88,{blind:1})
      part(14.477,4.546,-Q,17.03,10.795,{...b.annex,blind:1})
   }else{
      part(8.35,2.317,0,90.28,15.403,{blind:-1})
      part(-45.669,-3.446,0,15.641,13.149,{...b.annex,blind:1})
   }
}

function joinedHome(ctx,g,b){
   wings(b,(section,x,z,a)=>g.frame(x,z,a,()=>slabHome(ctx,g,section)))
   if(b.i===23){
      const H=b.H
      // The western annex meets the longer ridge at a step in both facades.
      slab(g,-37.317,.043,-1.143,1.078,H-.041,8.522,b.wall,brick)
      slab(g,-37.317,H-.247,-1.143,1.421,.27,8.814,b.trim,stone)
      top(g,-37.317,H+.037,-1.143,1.372,8.814,0x72655b,roof)
   }
}

export function build(ctx,b){
 const g=batch(ctx,b)
 if(b.white)whiteHouse(ctx,g,b)
 else if(b.join)joinedHome(ctx,g,b)
 else if(b.tower)pointHome(ctx,g,b)
 else slabHome(ctx,g,b)
 g.emit()
}
