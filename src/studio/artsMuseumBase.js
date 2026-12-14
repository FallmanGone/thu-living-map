// The podium steps back twice, once below the upper gallery and once
// more at the glazed corners. Keep the entrances genuinely recessed.
import {
  k,BOTH,Q,PI,abs,row,round,max,L,M,top,skin,post,bead,box,ribbon,door,downlight,zinc,
  ivory,slate
} from './artsKit.js'
import {
  soffit,breast,west,south,north,inlet,middle,blush,iron,deck,grid,panel,side,ceiling,
  lightWell,pier
} from './artsGranite.js'
import {gutter} from './civilGarden.js'

const outer=-64.981,joint=-57.321,notch=-69.131,inner=8.19
const walk=[-55.681,-39.722],opening=4.496
const dark=0x3f3b3a
export function curtain(g,w,y,h,rows=4,n=round(w/2.107)){
  const d=w/n,H=h/rows
  // Reflections deepen in the openings of the lower exhibition hall.
  // Two solid spandrels interrupt the floor-height transparent bays.
  ribbon(g,0,y,-.11,w,h,n,{glass:0x345363,opening:0,jambs:1,casework:iron,division:0,rows,bar:.126,style:'ribbon'})
  row(n+1,d,(u,i)=>{
    post(g,u,y,-.04,.102,h,.174,dark,k.metal)
    if(i%4===0)bead(g,u,y+.011,.038,.174,h-.022,.223,0x48474b,k.metal)
  })
  for(let j=1;j<rows;j++){
    const v=y+j*H
    bead(g,0,v-.061,.04,w,.123,.192,iron,k.metal)
    M(g,()=>{
      skin(g,0,v-.181,.019,w,.119,0x475050,k.metal)
      if(j===2||j===rows-1)skin(g,0,v-.477,-.038,w,.357,0x41515a,k.metal)
      row(n,d,u=>skin(g,u,v+.009,.148,d-.094,.03,0x758183,k.metal))
    })
  }
  M(g,()=>bead(g,0,y+.047,.09,w,.113,.128,zinc,k.metal))
  L(g,()=>{
    for(const s of BOTH)post(g,s*(w*.5-.081),y,.065,.115,h,.157,iron,k.metal)
    row(n+1,d,x=>row(rows,H,v=>{
      const Y=y+h*.5+v
      skin(g,x,Y,.094,.058,.121,slate,k.metal)
    }))
  })
}
function lowerEntrance(ctx,g,w){
  curtain(g,w,deck,opening-deck,2,max(4,round(w/2.121)))
  const step=3.917
  row(2,step,(u,i)=>{
    door(g,u,deck,.172,step-.15,2.934,{trim:0x483d36,sash:0x806139,glass:i?0x45606a:0x4b656e,light:i===0,n:4})
    box(g,u,3.14,.345,step,.171,.931,iron,k.metal)
    downlight(ctx,g,u,3.113,.568,.307,.112)
    M(g,()=>{
      top(g,u,deck+.021,.833,step-.17,1.392,0x504448,k.wood)
      row(14,step/15,v=>top(g,u+v,deck+.037,.827,.036,1.324,0x876f5a,k.wood))
    })
  })
}
function street(ctx,g,s){
  const z=s>0?south:north
  const wall=(u,v,y,Y,d=0)=>side(g,s>0?u:v,z-s*d,s>0?v:u,z-s*d,y,Y)
  // Small step above the south-west corner, where the podium window
  // goes all the way round to the west garden.
  wall(notch,outer,.063,6.167)
  wall(outer,joint,.063,soffit)
  wall(joint,walk[0],.063,breast)
  wall(walk[1],inner,.063,breast)
  wall(walk[0],walk[1],opening,breast)
  const at=(a,b,depth,fn)=>g.frame((a+b)*.5,z-s*depth,s<0?PI:0,()=>fn(b-a))
  at(...walk,3.417,w=>{
    if(s>0)lowerEntrance(ctx,g,w)
    else{
      curtain(g,w,deck,opening-deck,2,8)
      box(g,0,deck+.038,.227,5.893,3.874,.405,0x46464b,k.metal)
      row(2,2.933,u=>{
        skin(g,u,.479,.491,2.841,3.362,0x6d6764,k.metal)
        M(g,()=>row(13,.234,v=>bead(g,u,2.127+v,.511,2.829,.059,.098,0x514d4d,k.metal)))
      })
      downlight(ctx,g,-5.117,4.437,.717,.343)
    }
    ceiling(g,0,1.697,w,3.451,opening)
    for(const q of BOTH)g.frame(q*w*.5,1.715,q*Q,()=>panel(g,0,.066,0,3.455,opening-.066))
  })
  for(const [u,v] of [[notch,walk[0]],[walk[1],inner]])at(u,v,0,w=>bead(g,0,.122,.027,w,.924,.169,0xcdac98))
  at(west+4.274,outer,4.451,w=>{
    curtain(g,w,deck,soffit-deck,5,6)
    M(g,()=>{
      row(3,1.914,x=>{
        post(g,x,7.259,.036,.086,.707,.127,zinc,k.metal)
        bead(g,x,7.109,.139,1.796,.067,.292,0x889295,k.metal)
      })
    })
  })
  for(const [x,y,Y,span] of [[joint,breast,soffit,4.473],[outer,6.167,soffit,4.454],[notch,.116,6.167,4.459]]){
    g.frame(x,z-s*span*.5,x===joint?-Q:Q,()=>panel(g,0,y,0,span,Y-y))
  }
  ceiling(g,(outer+notch)*.5,z-s*2.222,outer-notch,4.454,6.177,blush)
}
function westWall(ctx,g){
  g.frame(west,0,Q,()=>{
    const a=24.648,mid=8.154
    curtain(g,mid*2,deck,soffit-deck,5,8)
    for(const s of BOTH){
      g.frame(s*(mid+a)*.5,-4.274,0,()=>curtain(g,a-mid,deck,soffit-deck,5,7))
      g.frame(s*mid,-2.21,-s*Q,()=>panel(g,0,deck,0,4.423,soffit-deck))
      g.frame(s*16.487,-4.337,0,()=>{
        pier(g,0,0,7.472,3.286,deck,soffit-.037)
      })
      g.frame(s*4.129,0,0,()=>{
        door(g,0,deck,.081,3.736,2.961,{n:4,trim:iron,sash:0xb18b63,glass:0x405560})
        box(g,0,3.075,.508,3.916,.183,1.213,iron,k.metal)
        downlight(ctx,g,0,3.059,.89,.274)
      })
    }
  })
}
function doorway(ctx,g,t){
  // Main glazed lobby between the paired rectangular towers. At the
  // doors the roof of the vestibule is almost full width.
  g.frame(inlet,middle,-Q,()=>{
    const w=15.364
    curtain(g,w,deck,soffit-deck,5,8)
    box(g,0,3.917,.642,w+.27,.278,1.856,iron,k.metal)
    bead(g,0,3.932,1.591,w+.259,.201,.11,0xae997c,k.metal)
    row(3,4.609,(u,i)=>{
      door(g,u,deck,.198,4.472,3.339,{n:4,trim:0x59473b,sash:0x8a734c,glass:i?0x476475:0x54636a,light:i===1})
      downlight(ctx,g,u,3.906,1.216,.438,.157)
      M(g,()=>{
        top(g,u,deck+.027,1.175,4.462,1.796,0x5d4943,k.wood)
        row(20,.208,x=>top(g,u+x,deck+.043,1.168,.053,1.746,0x7c644f,k.wood))
      })
    })
    gutter(g,0,2.187,21,0,deck+.044)
    for(const s of BOTH){
      t.bowl(g,s*7.062,1.048,'blush',1.384,deck+.005)
      // Dark bracing is visible behind the triangular bars of the bridge.
      for(const a of BOTH){
        g.beam([s*3.781,4.342,.085],[s*3.781+a*3.689,8.539,.101],.083,0x36383c,5,k.metal)
      }
    }
  })
}
function foyer(ctx,g,t,s){
  const z=s>0?10.649:-13.872
  const a=grid(3.5),w=8.53,d=8.904,z0=s>0?8.17:-8.177
  pier(g,a,z,w,d,.071,soffit-.03)
  const end=a-w/2
  g.frame((inner+end)*.5,z0,s<0?PI:0,()=>{
    curtain(g,end-inner,opening,soffit-opening,4,8)
    lowerEntrance(ctx,g,end-inner)
    for(const q of BOTH){
      const u=(end-inner)*.5*q
      g.frame(u,-.076,Q,()=>panel(g,0,deck,0,.243,soffit-deck))
    }
  })
  // The lobby turns south towards the pool. Cafe furniture sits under
  // the colonnade, set back from the line of columns and the entry ramp.
  const x=inner,z1=s*24.549
  g.frame(x,(z0+z1)*.5,-Q,()=>{
    const w=abs(z1-z0)
    curtain(g,w,deck,soffit-deck,5,8)
    const name=s>0?'艺博咖啡':'艺术商店'
    const offset=.615*s
    door(g,offset,deck,.066,3.547,3.189,{n:4,trim:iron,sash:0x977351,glass:0x526471,light:true})
    box(g,offset,3.53,.015,4.048,.847,.314,0x59433a,k.wood)
    g.sign(name,offset,3.984,.186,2.926,.651,ivory)
    M(g,()=>{
      for(const q of BOTH){
        lightWell(g,offset+q*1.293,.524,3.417)
        post(g,offset+q*1.821,.234,.245,.116,3.269,.151,0x776354,k.metal)
      }
    })
  })
  // The outer junction of the curtain and podium remains solid below
  // the raised strip of glass in the upper gallery.
  const l=abs(s*south-z1)
  g.frame(x,(z1+s*south)*.5,-Q,()=>panel(g,0,.056,0,l,breast-.056))
  g.frame(x-.079,(z1+s*south)*.5,-Q,()=>panel(g,0,breast,0,l,soffit-breast))
}
export function exhibition(ctx,g,t){
  for(const s of BOTH){
    street(ctx,g,s)
    foyer(ctx,g,t,s)
  }
  westWall(ctx,g)
  doorway(ctx,g,t)
}
