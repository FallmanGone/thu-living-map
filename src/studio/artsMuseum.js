// Four floors from the section, with a true cut between the two eastern
// wings. The roof plan, notch and both long walls meet in survey space.
import {
  workshop,k,BOTH,PI,Q,row,ring,L,M,top,skin,slab,box,bead,post,ribbon,downlight,ash,
  zinc,steel,lamp
} from './artsKit.js'
import {
  head,soffit,ledge,crown,breast,west,east,back,south,north,inlet,inside,outside,
  middle,iron,deck,hearth,lights,size,grid,panel,side,ceiling,lightWell,pier,
  pierColumn,label,tam
} from './artsGranite.js'
import {museumRoof} from './artsMuseumRoof.js'
import {exhibition} from './artsMuseumBase.js'

const westJoint=-57.321,eastJoint=65.334,depth=4.438
const center=(eastJoint+westJoint)*.5
const spacing=(eastJoint-westJoint-1.594)/15

// Inside each of the sixteen scores the dressed stone wings converge
// towards a narrow dark inset. The bars under these windows are real
// returns, so they remain visible from the edges of the circular pool.
function oriel(g){
  const dx=2.788,tail=3.801
  const plan=[[-dx,0],[dx,0],[tail,-depth],[-tail,-depth]]
  ring(g,plan,(w,i)=>{
    if(i===2)return
    panel(g,0,soffit,0,w,crown-soffit)
    M(g,()=>{
      skin(g,0,soffit+.011,.022,w,.07,0x965f56,k.stone)
      skin(g,0,crown-.044,.018,w,.054,0xf2d0b5,k.stone)
    })
  })
  g.cap([plan],soffit-.013,hearth,k.stone)
  g.cap([plan],crown,0xc5a790,k.stone)
  M(g,()=>{
    for(const s of BOTH)bead(g,s*(dx-.113),crown-.051,-depth*.499,.119,.146,depth-.033,0xb49884,k.metal)
    row(3,1.239,v=>top(g,0,soffit-.032,v-2.243,2*dx+.301,.037,0x7a5849,k.stone))
    for(const s of BOTH)post(g,(tail+.123)*s,soffit-.311,-depth+.048,.19,6.436,.181,iron,k.metal)
  })
  L(g,()=>row(6,.879,u=>top(g,u,soffit-.038,-2.272,.045,depth-.098,0x764e46,k.stone)))
}
function longSide(ctx,g,s){
  const end=s>0?east:back,z=s>0?south:north
  const face=(a,b,y,Y,d=0)=>side(g,s>0?a:b,z-s*d,s>0?b:a,z-s*d,y,Y)
  face(west,end,ledge,head)
  face(west,westJoint,soffit,ledge)
  face(eastJoint,end,soffit,ledge)
  // The top lintel is continuous. Down the back of the central recess
  // is one long glass wall, interrupted by the teeth of stone.
  const Y=breast
  g.frame(center,z,s<0?PI:0,()=>{
    const w=eastJoint-westJoint
    ceiling(g,0,-depth*.5,w,depth,ledge)
    ribbon(g,0,soffit,-depth-.076,w,ledge-soffit,60,{division:.639,casework:iron,
      glass:0x375465,bar:.105,opening:0,jambs:2,rows:2})
    const a=8.19
    ribbon(g,s*((a+westJoint)*.5-center),Y,-depth-.076,a-westJoint,soffit-Y,32,
      {division:0,casework:iron,glass:0x384b57,opening:0,jambs:2})
    for(const q of BOTH)g.frame(q*w*.5,-depth*.5,q*Q,()=>panel(g,0,soffit,0,depth,ledge-soffit))
    row(15,spacing,u=>ctx.series.put('657:oriel',oriel,g,u,0,0))
    M(g,()=>{
      for(const h of [soffit-.156,crown+.217])bead(g,0,h,-depth+.138,w,.169,.457,iron,k.metal)
      row(15,spacing,u=>{
        lightWell(g,u,-1.022,ledge)
        top(g,u,ledge-.032,-depth*.634,.093,depth*.684,0x775b4f,k.stone)
      })
    })
  })
  // Above the portico the gap below the projections is open to the
  // side. Set this horizontal return only over the heavy lower volume.
  const U=8.21
  face(westJoint,U,breast,soffit,depth+.352)
  ceiling(g,(westJoint+U)/2,z-s*depth/2,U-westJoint,depth,breast+.021,0xbd9584)
  if(s===1){
    g.frame(-67.875,z,0,()=>{
      tam(g,-5.213,22.609,4.382)
      label(g,.607,22.579,7.411,.722)
    })
  }
}
function corners(ctx,g){
  // Inner sides of the slot face one another, with an additional return
  // across the short wall at the back of the incision.
  side(g,east,south,east,inside,soffit,head)
  side(g,back,outside,back,north,soffit,head)
  side(g,west,north,west,south,soffit,head)
  side(g,east,inside,inlet,inside,soffit,head)
  side(g,inlet,outside,back,outside,soffit,head)
  side(g,inlet,inside,inlet,outside,soffit,head)
  g.frame(east,0,-Q,()=>tam(g,-9.883,22.483,6.381))
  g.frame(back,0,-Q,()=>label(g,13.876,22.43,10.529,1.042))
  for(const z of [inside,outside]){
    const s=z===inside?1:-1
    g.frame((inlet+back)*.5,z,s>0?PI:0,()=>{
      M(g,()=>{
        bead(g,0,soffit+.032,.041,back-inlet,.13,.163,0xa27a69,k.metal)
        row(13,3.371,u=>post(g,u,soffit+.129,.089,.038,.147,.162,iron,k.metal))
      })
    })
  }
}
function portico(ctx,g){
  const uplight=(x,y,z,p)=>{
    M(g,()=>{
      slab(g,x,y,z,.311,.128,.237,iron,k.metal)
      top(g,x,y+.133,z,.229,.133,0xffe0ac,k.glow)
    })
    lamp(ctx,g,x,y+1.097,z,p,1)
  }
  for(const s of BOTH){
    const end=s>0?east:back,lo=s>0?inside:north+depth,hi=s>0?south-depth:outside
    // Split the underside at the end of the slot and at the end panels
    // so no slab crosses the void or the splayed front of an oriel.
    ceiling(g,(end+inlet)*.5,(lo+hi)*.5,end-inlet,hi-lo)
    ceiling(g,(end+eastJoint)*.5,s*(south-depth*.5),end-eastJoint,depth)
    const z=s*24.457
    row(8,size,(u,i)=>{
      const x=grid(5.5)+u
      ctx.series.put('657:piers',pierColumn,g,x,0,z)
      if(i===3||i===4){
        // Both shafts pass into the south pool. Their stainless cuffs
        // are visible just above the water, only on this side.
        if(s>0)M(g,()=>{
          g.cyl(x,.256,z,.881,.887,.343,0xadaba3,18,k.metal)
          g.cyl(x,.503,z,.889,.89,.052,lights,18,k.metal)
        })
      }
      // Pool and entry read as two groups of piers. Keep the western
      // and northern stretches quiet beyond the main runs of glazing.
      if(i%2===1||s>0&&i===4){
        const wet=s>0&&(i===3||i===4)
        if(wet)lamp(ctx,g,x-.131,.983,z+1.392,.842,1)
        else uplight(x-.424,deck+.025,z+s*1.457,s>0?.627:.434)
      }
      lightWell(g,x,s*20.15)
    })
    const zCore=s>0?10.649:-13.872
    const inner=s>0?6.041:-9.281
    for(const j of [5,6,9])ctx.series.put('657:piers',pierColumn,g,grid(j),0,inner)
    uplight(grid(9)+1.118,deck+.027,inner,.659)
    for(const q of BOTH)uplight(grid(7.5)+5.047,deck+.027,zCore+q*2.612,.712)
    // One stair core is integrated into the glazed entrance, the other
    // stands alone among the more slender round piers.
    pier(g,grid(7.5),zCore,8.434,8.891,.087,soffit-.019)
    row(6,size,(v,i)=>{
      const x=grid(6.5)+v
      for(const d of [4.282,15.817])lightWell(g,x,s*d+middle*.914)
      if(i===0||i===3)downlight(ctx,g,x,soffit-.087,s*15.817,.416,.19)
    })
    M(g,()=>{
      for(const n of [3,4,5,6,7,8,9]){
        const x=grid(n)-.053
        for(const a of BOTH){
          g.frame(x,s*24.446,0,()=>{
            const u=a*.813
            slab(g,u,deck,.233,.147,.171,.274,0x4d4844,k.metal)
            skin(g,u,.297,.384,.089,.071,0xffdfb2,k.glow)
          })
        }
      }
    })
  }
  ceiling(g,20.025,0,23.773,2*(south-depth))
  // Set a darker timber ceiling on the west reading garden.
  ceiling(g,-67.416,0,20.085,58.139,soffit,0x926855)
  for(const s of BOTH)for(const x of [-73.337,-65.317,-59.082])lightWell(g,x,24.256*s)
}

function crossing(ctx,g){
  const a=56.732,b=64.764,width=inside-outside,roofY=14.028,base=9.714
  g.frame((a+b)*.5,middle,-Q,()=>{
    const d=b-a
    box(g,0,base,0,width+.121,.459,d,0x373438,k.metal)
    box(g,0,roofY-.167,0,width+.026,.209,d,0x958776,k.metal)
    for(const s of BOTH)g.frame(0,s*d*.5,s<0?PI:0,()=>{
      const r=width*.5,low=base+.406,h=roofY-low
      ribbon(g,0,low,-.147,width,h,4,{glass:0x476682,casework:iron,division:0,opening:0})
      for(const q of BOTH){
        g.beam([0,low,.108],[q*(r-.118),roofY-.084,.108],.123,lights,6,k.metal)
        post(g,q*(r-.14),base+.013,.057,.208,roofY-base,.241,iron,k.metal)
      }
      post(g,0,base-.035,.119,.097,roofY-base+.081,.121,zinc,k.metal)
      bead(g,0,low,.071,width,.127,.18,lights,k.metal)
      bead(g,0,roofY-.094,.05,width,.163,.156,lights,k.metal)
      M(g,()=>row(3,width*.25,x=>{
        g.cyl(x,low+.073,.11,.103,.104,.089,steel,7,k.metal)
        post(g,x,low,.047,.064,h,.124,0x49545a,k.metal)
      }))
    })
    for(const v of BOTH){
      bead(g,0,base-.064,d*.485*v,width,.112,.171,iron,k.metal)
      post(g,width*.481*v,base-.048,0,.117,.052,d,iron,k.metal)
      downlight(ctx,g,width*.341*v,base-.118,2.647,.571,.148)
    }
    M(g,()=>{
      row(4,width/5,x=>slab(g,x,roofY+.029,0,.126,.132,d,zinc,k.metal))
      row(4,d/4,v=>slab(g,0,roofY+.046,v,width,.128,.106,lights,k.metal))
      row(4,d/5,v=>slab(g,0,base-.091,v,width,.122,.119,iron,k.metal))
    })
  })
  // A second, transparent shelter at the door. Its steel perimeter and
  // glazing bars are separate, leaving sky between the raised wings.
  g.frame(39.733,middle,-Q,()=>{
    const d=15.734
    top(g,0,9.671,0,width,d,0x466579,k.dark)
    for(const s of BOTH)slab(g,width*.496*s,9.418,0,.173,.371,d,iron,k.metal)
    row(5,width/6,u=>slab(g,u,9.566,0,.092,.158,d,ash,k.metal))
    row(7,d/6,v=>slab(g,0,9.522,v,width,.197,.114,steel,k.metal))
    for(const s of BOTH)for(const z of [-d*.5,d*.5]){
      g.beam([s*(width*.5-.078),9.71,z],[s*(width*.5-.018),soffit,z],.045,steel,5,k.metal)
    }
  })
}

export function museum(ctx,t){
  const base=workshop(ctx,657,'657:base')
  exhibition(ctx,base,t)
  base.emit()
  const g=workshop(ctx,657)
  for(const s of BOTH)longSide(ctx,g,s)
  corners(ctx,g)
  portico(ctx,g)
  crossing(ctx,g)
  g.emit()
  museumRoof(ctx)
}
