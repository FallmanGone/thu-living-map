// Forecourt, threshold and cafe. The paving continues underneath both
// suspended arms. The gate walk remains open to the central glass doors.
import campus from '../data/geo.json'
import {
  workshop,buildings,local,suppress,k,PI,Q,TAU,BOTH,max,row,round,random,ring,M,L,
  level,top,post,slab,bead,skin,turn,orb,tint,lamp,steel,ivory,brass,stoneField
} from './artsKit.js'
import {deck,iron} from './artsGranite.js'
import {paving,kerbstones,gutter,signpost} from './civilGarden.js'
import {tables,terrace} from './artsGardens.js'

const flag=0xbdaa96,pebble=0xac9b87,greige=0xbfb19d
export const turf=.267
export function grassPatch(g,id){
  const shape=campus.ground[id].rings[0].map(([x,z])=>{
    const [u,v]=local(x,z,buildings[657])
    // On the plan the edge of the lawn would split the two end columns.
    // The photographs show a slender paved strip under the entire pier.
    return [(id===232||id===233)&&u>70&&u<76?74.463:u,v]
  })
  const layer=g.layer
  g.layer='ground'
  g.cap([shape],turf,0x738646,k.grass)
  g.layer=layer
  ring(g,shape,w=>kerbstones(g,[-w*.5,0],[w*.5,0],turf+.031,.196,0xb6a797))
}
// Thin joints and local patches are enough for the largest slabs. Reserve
// the small, individually cut flags for approaches visible at eye level.
function courses(g,x1,z1,x2,z2,c,y=deck){
  const w=x2-x1,d=z2-z1,x=(x1+x2)*.5,z=(z1+z2)*.5
  const n=max(1,round(w/2.842)),m=max(1,round(d/1.613)),dx=w/n,dz=d/m
  slab(g,x,.019,z,w,y-.026,d,tint(c,.832),k.stone)
  top(g,x,y,z,w,d,c,k.stone)
  M(g,()=>{
    row(m-1,dz,v=>top(g,x,y+.018,z+v,w,.024,0x968776,k.stone))
    row(n-1,dx,u=>top(g,x+u,y+.017,z,.026,d,0x9c8c7e,k.stone))
    const rng=random(round(x1*7913+z1*5413+x2*103))
    row(n,dx,u=>row(m,dz,v=>{
      const seed=rng()
      if(seed>.216)return
      top(g,x+u,y+.011,z+v,dx-.038,dz-.043,tint(c,.929+.577*seed),k.stone)
    }))
  })
  L(g,()=>{
    row(m,dz,v=>top(g,x,y+.021,z+v,w,.019,0xad9d8b,k.stone))
    row(n,dx,u=>top(g,x+u,y+.021,z,.026,d,0xb6a894,k.stone))
  })
}
function surface(ctx,g){
  courses(g,7.804,-32.714,76.521,50.989,greige)
  courses(g,-81.477,29.027,7.804,50.989,flag)
  courses(g,-91.538,-31.047,-69.876,29.027,0xb1a38f)
  courses(g,-74.892,-32.714,7.804,-28.846,pebble)
  // Recessed opening on each long elevation.
  for(const s of BOTH)terrace(g,-47.709,s*27.149,16.396,4.081,deck+.007,greige)
  // OSM approach 1060 has a near-level landing. White edging and a
  // stone band distinguish the walking route from the surrounding slab.
  const path=[[31.963,-6.072],[63.297,-6.081],[72.473,-4.079],[93.848,-4.186],
    [93.846,3.146],[71.774,3.191],[63.307,2.366],[31.96,2.348]]
  stoneField(g,path,deck+.027,0xbdb2a1,63.293,-1.739)
  for(const z of [-3.648,1.224]){
    top(g,62.21,deck+.055,z,60.424,.213,0xa69b8a,k.stone)
    top(g,62.21,deck+.056,z+.193,60.426,.041,0xd8c8ae,k.stone)
  }
  top(g,62.863,deck+.057,-1.739,61.288,.078,0x8d7d6e,k.stone)
  gutter(g,86.149,-.486,11,Q,deck+.063)
  // Close the edges down to the municipal service road. The public way
  // beyond the kerb keeps the paving and markings of the base map.
  paving(g,[[72.004,-34.992],[76.016,49.193],[93.456,49.307],[93.797,-58.388],
    [11.627,-58.754],[11.691,-34.86]],.135,pebble)
  paving(g,[[7.911,50.974],[75.891,50.938],[75.881,49.27],[94.002,49.265],
    [94.041,51.871],[-97.212,52.269],[-97.238,50.922]],.138,greige)
  paving(g,[[-102.121,-32.981],[-91.217,-33.357],[-91.219,28.883],[-81.348,29.004],
    [-81.478,50.788],[-99.455,50.829],[-102.109,47.869]],.141,0xb1a38f)
  paving(g,[[-91.822,-31.789],[-74.878,-33.155],[-74.781,-29.047],[-91.539,-28.103]],.142,pebble)
  for(const u of [8.571,70.828])top(g,u,deck+.032,37.343,.22,26.641,0xa39384,k.stone)
  top(g,39.471,deck+.024,49.832,62.753,.27,0x958579,k.stone)
  top(g,39.468,deck+.027,49.523,62.749,.049,0xe4d3b9,k.stone)
  for(const s of BOTH){
    const a=s>0?25.171:-25.173
    for(const x of [15.892,23.977,63.753,71.482]){
      const z=a
      g.frame(x,z,0,()=>{
        // Low square fixtures at grade pick out the rhythm of the piers.
        slab(g,0,deck+.029,0,.276,.19,.264,0x535051,k.metal)
        top(g,0,deck+.224,0,.208,.213,0xffdaad,k.glow)
        lamp(ctx,g,0,.547,0,.236)
      })
    }
  }
}
function lowGate(g,t){
  // Low lift-out barriers interrupt the long walk in the winter view.
  // Leave the continuous two-metre right of way clear through the middle.
  for(const s of BOTH)M(g,()=>{
    g.frame(90.977,-1.044+2.199*s,-Q,()=>{
      for(const u of BOTH)slab(g,u*.321,.187,.014,.078,.571,.183,steel,k.metal)
      bead(g,0,.721,.031,.734,.074,.132,steel,k.metal)
      slab(g,0,.31,.069,.677,.382,.079,0x8a6437,k.metal)
      skin(g,0,.326,.127,.585,.323,0xe0ad48,k.paint)
      for(let j=-1;j<=1;j++){
        const x=.173*j
        g.quad([x-.048,.349,.135],[x+.038,.349,.135],[x+.124,.627,.135],[x+.041,.627,.135],iron,k.metal)
      }
    })
  })
  t.drift(g,83.216,-3.42,deck+.078,.872,1.164,1)
  t.drift(g,79.742,1.956,deck+.076,-.168,1.147,2)
  t.drift(g,65.332,-5.041,deck+.059,1.081,.901,1)
}
function umbrella(g){
  // Folded canvas parasols, tucked against the cafe glazing.
  level(g,184,()=>{
    slab(g,0,.017,0,.858,.113,.855,0x6a625d,k.metal)
    post(g,0,.101,0,.088,2.942,.093,steel,k.metal)
    turn(g,0,0,0,[[.877,.38],[1.117,.323],[1.957,.19],[2.264,.166],[2.396,.107],
      [2.826,.146],[3.134,.037]],9,ivory,k.stone,.893)
    g.cyl(0,1.942,0,.237,.223,.104,0xb19676,9,k.wood)
  })
  L(g,()=>{
    row(8,TAU/8,a=>g.frame(0,0,a,()=>{
      g.quad([-.093,.783,.389],[.109,.872,.412],[.047,2.936,.112],[-.024,3.094,.054],
        g.rand()<.485?0xc6baab:0xddd2bd,k.stone)
      g.beam([.071,.887,.332],[.015,1.962,.174],.031,0xb7ac95,4,k.stone)
    }))
    orb(g,0,3.146,0,.071,brass,k.metal,6)
  })
}
function amenities(ctx,g,t){
  tables(ctx,g,[[11.363,20.843,.161],[11.281,17.978,.63],[13.791,19.563,1.635],
    [11.394,14.968,.048],[12.761,23.372,-.017]],deck+.035)
  for(const [x,z] of [[10.211,22.335],[10.713,16.527],[14.596,21.569]])
    ctx.series.put('court:parasol',umbrella,g,x,deck+.039,z)
  t.bowl(g,9.472,13.278,'rose',1.133,deck+.028)
  t.bowl(g,9.468,24.284,'blue',1.321,deck+.027)
  t.pot(g,15.933,18.997,Q,deck+.031)
  t.pot(g,10.878,-23.183,-Q,deck+.019)
  t.seat(g,15.721,-21.269,PI,deck+.027)
  t.seat(g,18.748,-21.269,PI,deck+.027)
  t.seat(g,57.103,16.627,0,deck+.027)
  t.seat(g,60.28,16.627,0,deck+.027)
  for(const x of [12.942,20.415])t.bowl(g,x,10.019,'daisy',1.449,deck+.03)
  for(const x of [19.984,25.343,60.449])t.drift(g,x,31.874,deck+.037,1.393,1.249,1)
  // Rear of the museum, beside the service bay. The public path meets
  // a short run of fixed cycle stands, then rejoins the car park.
  t.park(g,-86.872,-12.713,9,Q,deck+.027,{spacing:.745,turn:1.379})
  t.park(g,-83.166,-12.744,9,Q,deck+.026,{spacing:.762,turn:1.477})
  t.pole(g,-89.321,-15.791,deck+.021,.939,.538)
  t.pole(g,-79.067,-24.867,deck+.019,1.046,.644)
  t.pot(g,-80.317,-16.857,Q,deck+.019)
  t.drift(g,-82.736,-4.743,deck+.027,.39,1.33,1)
  // Short granite seats on either side of the west opening.
  for(const z of [-6.918,6.519]){
    slab(g,-85.281,deck,z,.609,.471,3.748,0x8d8072)
    slab(g,-85.281,deck+.437,z,.766,.137,3.974,0xcfbca1)
  }
  signpost(g,-87.545,2.511,Q,['艺术博物馆','主楼','清华路'],1.078,deck+.031)
  t.stops(g,-89.485,-1.964,3,Q,2.093,deck+.028)
  t.pot(g,-43.241,29.998,0,deck+.017)
  t.bowl(g,-39.239,30.104,'blush',1.35,deck+.031)
  t.bowl(g,-56.245,30.125,'rose',1.26,deck+.024)
  t.drift(g,-58.399,35.981,deck+.029,.847,1.273)
  signpost(g,-54.519,34.649,-.13,['艺术博物馆','清华路','西主楼'],.932,deck+.017)
  t.seat(g,-43.923,35.091,0,deck+.038)
  t.seat(g,-41.078,35.091,0,deck+.033)
  t.seat(g,-19.997,34.645,0,deck+.024)
  t.seat(g,-16.81,34.587,0,deck+.024)
}
export function museumWalk(ctx,t){
  const g=workshop(ctx,657,'museum:landing')
  const mask=(x,z)=>{
    if(x<697||x>911||z<47||z>170)return false
    const [u,v]=local(x,z,buildings[657])
    return v> -60.728&&v<52.438&&u> -102.754&&u<93.916
  }
  suppress(ctx,mask)
  surface(ctx,g)
  lowGate(g,t)
  amenities(ctx,g,t)
  g.emit()
}
