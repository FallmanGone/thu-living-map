// Short stretches of street furniture at the two gate junctions. Work in
// survey metres. A vehicle points along local +z, a signal faces local +z.
import {
  k,PI,Q,BOTH,box,slab,post,skin,top,bead,row,round,max,
  middle,M,L,ink,iron,stone,cream,bone,tin,glass,slate,grit
} from './cityCraftKit.js'
import {line,ribbon} from './cityCraftGreen.js'

const paint=0xe1d8c4
// Surfaces over existing lane markings must sample the same wear map
// and wet-film material as the survey on either side of the junction.
export function surface(g,loop,y,c){
  const layer=g.layer
  g.layer='ground'
  g.cap([loop],y,c,k.road)
  g.layer=layer
}
export function stroke(g,pts,w=.158,c=paint,y=.137){
  for(let i=1;i<pts.length;i++)line(g,pts[i-1],pts[i],d=>top(g,0,y,0,d+.007,w,c,k.paint))
}
export function bars(g,a,b,n,width=3.49,pitch=.41){
  line(g,a,b,d=>{
    for(let i=0;i<n;i++){
      top(g,(i/(n-1)-.5)*d,.143,0,pitch,width,i%3?paint:0xd4c9b3,k.paint)
    }
  })
}
export function kerb(g,pts,depth=.23,y=.204){
  ribbon(g,pts,depth,y,cream,false,k.stone)
  M(g,()=>{
    for(let i=1;i<pts.length;i++)line(g,pts[i-1],pts[i],d=>{
      const n=max(1,round(d/1.71))
      row(n,d/n,x=>top(g,x,y+.008,0,.033,depth,grit))
    })
  })
}

// Rounded corners by the old approaches have a narrow tactile margin.
// The two transverse paving strips are flush with the dropped kerb.
export function pavingSeams(g,x,z,w,d,a=0,y=.165,pitch=2.413){
  g.frame(x,z,a,()=>{
    const m=max(1,round(w/pitch)),n=max(1,round(d/pitch))
    middle(g,()=>{
      row(m-1,w/m,u=>top(g,u,y,0,.042,d,grit,k.pave))
      row(n-1,d/n,v=>top(g,0,y+.006,v,w,.042,grit,k.pave))
    })
    for(const s of BOTH)top(g,0,y+.012,s*(d-.427)*.5,w,.158,cream,k.stone)
  })
}
export function bed(ctx,g,x,z,w,d,a=0,n=0,h=6.8,kind='scholar'){
  g.frame(x,z,a,()=>{
    slab(g,0,.042,0,w,.339,d,stone)
    top(g,0,.395,0,w-.294,d-.283,0x75834d,k.grass)
    const m=max(1,round(w/1.79))
    row(m,w/m,(u,i)=>{
      const r=Math.min(d*.69,1.067+g.rand()*.516)
      ctx.garden.hedge(g,i%5?'privet':'box',u,(g.rand()-.5)*d*.24,r,g.rand()*PI,.369)
    })
    if(n)row(n,w/n,(u,i)=>{
      ctx.garden.grove(g,u,0,kind,h*(.912+g.rand()*.172),i%3,.38)
      ctx.trees.at(-1).avenueGate=true
    })
    M(g,()=>row(m,w/m,u=>{
      for(const s of BOTH)top(g,u,.391,s*(d-.129)*.5,.027,.148,grit)
    }))
  })
}
export function bollards(g,a,b,n){
  middle(g,()=>line(g,a,b,d=>row(n,d/(n-1),u=>{
    g.cyl(u,.139,0,.13,.106,.677,iron,7,k.metal)
    g.cyl(u,.764,0,.114,.114,.091,cream,7,k.metal)
    M(g,()=>g.cyl(u,.158,0,.203,.147,.09,tin,7,k.metal))
  })))
}
export function divider(g,a,b){
  line(g,a,b,d=>{
    slab(g,0,.823,0,d,.076,.067,stone,k.metal)
    slab(g,0,.284,0,d,.068,.063,stone,k.metal)
    const n=round(d/3.211)
    row(n+1,d/n,u=>{
      slab(g,u,.08,0,.386,.125,.337,slate,k.metal)
      post(g,u,.18,0,.103,.76,.098,cream,k.metal)
    })
    M(g,()=>row(n*8,d/n/8,u=>skin(g,u,.315,.017,.041,.519,stone,k.metal)))
  })
}
// Builder.beam is an open tube. Close the exposed end of each tyre,
// hub and lens with a disk so the body colour cannot show through.
function disc(g,x,y,z,r,c,side=false){
  const p=i=>{
    const h=i*PI*.25,u=r*Math.cos(h),v=r*Math.sin(h)
    return side?[x,y+v,z+u]:[x+u,y+v,z]
  }
  for(let i=1;i<7;i++)g.tri(p(0),p(i),p(i+1),c,k.metal)
}
export function signal(g,x,z,a,arm=0){
  g.frame(x,z,a,()=>{
    const y=arm?5.963:3.64
    g.cyl(0,.069,0,.248,.202,.512,slate,8,k.metal)
    g.cyl(0,.565,0,.135,.081,y-.275,iron,7,k.metal)
    if(arm){
      slab(g,arm*.5,y,0,Math.abs(arm)+.195,.169,.189,iron,k.metal)
      middle(g,()=>g.beam([0,y-1.041,0],[arm*.27,y+.012,0],.051,iron,5,k.metal))
    }
    const light=(u,Y,wide)=>{
      const s=wide?.445:.371
      slab(g,u,Y-s*1.593,.177,s*1.144,s*3.174,.316,ink,k.metal)
      middle(g,()=>{
        row(3,s,(v,i)=>{
          const lens=i===2?0xcd5243:0x485150
          g.beam([u,Y+v,.323],[u,Y+v,.409],s*.395,ink,8,k.metal)
          disc(g,u,Y+v,.415,s*.37,lens)
          bead(g,u,Y+v+s*.423,.434,s,.057,.268,iron,k.metal)
        })
      })
    }
    light(arm,y,!!arm)
    if(arm)light(0,3.143,false)
  })
}

function wheels(g,z,width,r,y){
  const h=y+r
  for(const s of BOTH){
    g.beam([s*(width-.28),h,z],[s*width,h,z],r,ink,8,k.dark)
    disc(g,s*(width+.009),h,z,r,ink,true)
    L(g,()=>disc(g,s*(width+.024),h,z,r*.489,tin,true))
  }
}
function coupe(g,col,estate,y){
  const shoulder=y+.744,H=y+(estate?1.679:1.403),tail=estate?-1.607:-.911
  // A folded roof, raked glass and flush sides keep the car small at
  // street scale. The profile tapers at both ends rather than drawing a
  // rectangular block with a rectangular window.
  const a=[[-2.157,y+.643,.792],[-1.796,shoulder,.899],[tail,H,.686],
    [.514,H,.686],[1.267,shoulder,.886],[2.18,y+.593,.787]]
  const p=(i,s)=>[s*a[i][2],a[i][1],a[i][0]]
  const q=(i,s)=>[s*(i===0||i===5?.792:.891),Math.min(shoulder,a[i][1]),a[i][0]]
  const b=(i,s)=>[q(i,s)[0],y+.189,a[i][0]]
  for(let i=1;i<a.length;i++){
    const j=i-1
    g.quad(p(j,1),p(j,-1),p(i,-1),p(i,1),i===2||i===4?glass:col,k.metal)
    for(const s of BOTH){
      g.quad(b(j,s),b(i,s),q(i,s),q(j,s),col,k.metal)
      if(i===3)g.quad(q(j,s),q(i,s),p(i,s),p(j,s),glass,k.dark)
      if(i===2)g.tri(q(j,s),q(i,s),p(i,s),glass,k.dark)
      if(i===4)g.tri(q(j,s),q(i,s),p(j,s),glass,k.dark)
    }
  }
  for(const i of [0,5])g.quad(b(i,1),b(i,-1),p(i,-1),p(i,1),col,k.metal)
  middle(g,()=>{
    for(const s of BOTH){
      wheels(g,1.345*s,.91,.311,y)
      g.beam([s*.898,shoulder,-.168],[s*.69,H,-.216],.038,col,4,k.metal)
      slab(g,s*.889,shoulder+.028,.799,.231,.129,.145,col,k.metal)
      g.frame(s*.894,0,-s*Q,()=>{
        skin(g,0,y+.223,.011,1.994,.091,slate,k.metal)
        skin(g,0,y+.691,.014,2.43,.047,iron,k.metal)
      })
      skin(g,s*.562,y+.425,2.191,.372,.119,bone,k.metal)
      skin(g,s*.577,y+.458,-2.17,.314,.131,0x965b4d,k.metal)
    }
    skin(g,0,y+.268,2.196,.714,.179,iron,k.metal)
  })
}
function coach(g,y){
  slab(g,0,y+.272,0,2.44,.822,10.97,stone,k.metal)
  slab(g,0,y+1.085,0,2.386,1.772,10.874,glass,k.dark)
  box(g,0,y+2.842,0,2.442,.271,11.022,cream,k.metal)
  slab(g,0,y+3.112,-1.48,1.799,.341,4.787,tin,k.metal)
  middle(g,()=>{
    for(const s of BOTH){
      wheels(g,s*3.372,1.244,.521,y)
      g.frame(s*1.192,0,-s*Q,()=>row(8,1.392,u=>skin(g,u,y+1.067,.011,.102,1.821,stone,k.metal)))
      g.cyl(s*.461,y+3.45,-2.326,.371,.367,.065,iron,10,k.metal)
      skin(g,s*.886,y+.606,5.497,.423,.182,bone,k.metal)
      skin(g,s*1.051,y+.579,-5.498,.172,.418,0xad5542,k.metal)
      slab(g,s*1.323,y+1.962,5.201,.212,.415,.235,iron,k.metal)
    }
    g.frame(-1.226,0,Q,()=>{
      for(const x of [4.481,-.64]){
        skin(g,x,y+.36,.017,1.437,2.33,iron,k.metal)
        for(const s of BOTH)skin(g,x+s*.347,y+.504,.046,.626,2.015,glass,k.dark)
      }
    })
    for(const s of BOTH)g.frame(s*1.224,0,-s*Q,()=>{
      skin(g,0,y+.994,.015,10.903,.102,slate,k.metal)
      skin(g,0,y+1.195,.021,10.936,.087,tin,k.metal)
    })
    skin(g,0,y+.493,5.501,.795,.198,ink,k.dark)
    row(3,.142,v=>skin(g,0,y+.614+v,-5.498,1.787,.066,iron,k.metal))
    top(g,0,y+3.14,2.414,1.114,1.41,slate,k.metal)
    skin(g,0,y+2.348,5.449,2.401,.481,ink,k.dark)
  })
}
export function car(ctx,g,x,z,a,model=0,y=.084){
  const c=[cream,slate,tin,0x717f85][model%4]
  ctx.stock.put('avenue-car-'+model,B=>model===4?coach(B,0):coupe(B,c,model===2,0),g,x,y,z,a)
}
