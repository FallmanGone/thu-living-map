// The grid of roof lights is interrupted by the stair towers. The
// narrow central cut leaves the truss of the eastern bridge visible.
import {
  workshop,k,BOTH,PI,Q,row,round,max,L,M,ring,top,skin,slab,bead,post,roof,ash,steel,
  slate,zinc,buildings
} from './artsKit.js'
import {head,inlet,inside,outside,size,grid} from './artsGranite.js'

const surface=head-.619,tin=0x9a9d99,metal=0xa7a599,cap=0xcfcbc1,glass=0x637675
const sill=.191,apex=2.099
function roofLight(g){
  // North-facing glass and a folded surface sloping to the south.
  const x=1.981,z=1.707,hi=apex
  const side=(s,y,d)=>[s*x,y,d*z]
  const nw=side(-1,hi,-1),ne=side(1,hi,-1),sw=side(-1,sill,1),se=side(1,sill,1)
  slab(g,0,.004,0,4.143,sill+.037,3.697,0x837f78,k.metal)
  g.quad(nw,ne,se,sw,0x98988b,k.metal)
  for(const s of BOTH)g.tri(side(s,sill,-1),side(s,hi,-1),side(s,sill,1),0xb5b2a4,k.metal)
  skin(g,0,sill,-z,2*x,hi-sill,glass,k.dark)
  M(g,()=>{
    for(const s of BOTH){
      g.beam(side(s,hi,-1),side(s,sill,1),.098,cap,4,k.metal)
      bead(g,0,(s<0?hi:sill)-.027,1.704*s,2*x+.242,.116,.157,cap,k.metal)
      post(g,x*s,sill,-z,.134,hi-sill,.131,metal,k.metal)
    }
    row(3,.973,u=>post(g,u,sill,-z-.041,.062,hi-sill,.109,zinc,k.metal))
    bead(g,0,sill+.605,-z-.043,2*x,.066,.11,tin,k.metal)
  })
  L(g,()=>{
    row(4,.774,u=>g.beam([u,hi+.018,-z],[u,sill+.019,z],.032,0xc1bcb4,5,k.metal))
    for(const s of BOTH){
      slab(g,1.661*s,.009,1.529,.226,.311,.471,zinc,k.metal)
      top(g,1.651*s,.338,1.528,.099,.323,slate,k.metal)
    }
  })
}
function tower(g){
  const a=8.661,h=1.819
  slab(g,0,-.057,0,a,h,a,0xb3ab99,k.stone)
  top(g,0,h-.042,0,a-.237,a-.237,0xbfc1b3,k.roof)
  for(let j=0;j<4;j++)g.frame(0,0,j*Q,()=>{
    bead(g,0,h-.107,a*.5-.109,a+.057,.289,.332,cap,k.metal)
    M(g,()=>{
      bead(g,0,.261,a*.5+.08,a+.136,.153,.298,0xa59a8d,k.metal)
      row(4,1.987,u=>skin(g,u,.184,a*.5+.032,.081,h-.306,0x828178,k.metal))
      top(g,0,h-.019,a*.5-.467,a-.572,.208,0x999386,k.metal)
    })
  })
  M(g,()=>row(6,1.103,v=>top(g,0,h-.028,v,7.529,.031,0x9e9c91,k.metal)))
  L(g,()=>{
    for(const s of BOTH)slab(g,2.148*s,h-.148,3.336,.496,.191,.424,0x90887d,k.metal)
  })
}
function ventilators(g){
  const base=.541
  slab(g,0,0,0,6.781,base,6.733,0x8b8174,k.roof)
  slab(g,0,base-.056,0,5.262,1.326,5.586,0x817e73,k.metal)
  slab(g,0,base+1.266,0,5.412,.147,5.727,0xa0998a,k.metal)
  g.cyl(0,base+1.405,0,2.105,2.109,.244,0x524e4d,18,k.metal)
  M(g,()=>{
    g.cyl(0,base+1.622,0,1.929,1.963,.108,0x302f30,20,k.metal)
    g.cyl(0,base+1.738,0,.48,.47,.151,metal,10,k.metal)
    row(6,PI/3,a=>g.frame(0,0,a,()=>{
      g.quad([-.38,base+1.742,1.731],[-.191,base+1.771,.305],[.149,base+1.772,.279],[.42,base+1.749,1.527],0x777671,k.metal)
    }))
    for(let i=0;i<4;i++)g.frame(0,0,Q*i,()=>{
      skin(g,0,base+.174,2.821,4.718,.953,0x625a54,k.metal)
      row(5,.177,y=>bead(g,0,base+.605+y,2.841,4.708,.081,.127,0xaba492,k.metal))
    })
  })
  L(g,()=>{
    row(14,.241,t=>{
      const w=2*Math.sqrt(1.862**2-t**2)
      top(g,t,base+1.916,0,.041,w,0xa7a89d,k.metal)
      top(g,0,base+1.921,t,w,.036,0xaaa595,k.metal)
    })
  })
}
function plant(ctx,g){
  for(const s of BOTH){
    const z=20.128*s
    for(const x of [-70.858,-63.366])ctx.series.put('657:vent',ventilators,g,x,surface,z)
    const u=-71.429,v=12.037*s
    slab(g,u,surface,v,4.346,1.486,5.786,0xb9b3a2,k.metal)
    M(g,()=>{
      for(const q of BOTH)slab(g,u+q*2.181,surface+1.29,v,.147,.326,5.993,cap,k.metal)
      top(g,u,surface+1.491,v,3.932,5.444,0xd6d0bc,k.metal)
      g.frame(u+2.156,v,-Q,()=>{
        skin(g,0,surface+.244,.066,5.34,.827,steel,k.metal)
        row(7,.112,y=>bead(g,0,surface+.599+y,.088,5.224,.067,.147,ash,k.metal))
      })
      slab(g,-66.832,surface,z-.458*s,14.572,.391,.672,0x847f70,k.metal)
      slab(g,-64.253,surface,14.77*s,1.658,.341,5.157,metal,k.metal)
    })
  }
  L(g,()=>{
    for(const s of BOTH){
      slab(g,-66.43,surface+.032,s*7.319,16.343,.118,.441,0x958c7c,k.metal)
      row(9,1.453,u=>top(g,u-66.181,surface+.163,s*7.326,.066,.374,steel,k.metal))
    }
  })
}
function roofEdge(g,plan){
  // The crown of the granite is the documented eave height. The
  // skylights project past that line by their own individual heights.
  ring(g,plan,w=>{
    skin(g,0,surface-.051,-.241,w+.046,head-surface+.051,0xb99887,k.stone)
    top(g,0,head+.006,-.128,w+.379,.393,0xdbc4ae,k.stone)
    M(g,()=>{
      bead(g,0,head-.083,-.171,w+.217,.096,.317,0xccb8a9,k.metal)
      top(g,0,surface+.009,-.461,w,.418,0x87796e,k.roof)
      const n=max(1,round(w/1.703))
      row(n-1,w/n,u=>top(g,u,head+.023,-.116,.023,.343,0x997461,k.metal))
    })
  })
}
export function museumRoof(ctx){
  const g=workshop(ctx,657,'657:northlight')
  const plan=[...buildings[657].rings[0]].reverse()
  roof(g,plan,surface,0xbba98f)
  roofEdge(g,plan)
  // The actual notch is centred a little north of the grid centre.
  for(let i=0;i<16;i++){
    const x=grid(i-6.5),stair=i%4===2
    for(let j=0;j<6;j++){
      const z=(j-2.5)*size
      if(x>inlet&&z>outside&&z<inside)continue
      if(stair&&(j===1||j===4))ctx.series.put('657:tower',tower,g,x,surface,z)
      else ctx.series.put('657:light',roofLight,g,x,surface,z)
    }
    M(g,()=>{
      for(const s of BOTH){
        // Small raised smoke vents at the ends of the short beams.
        let z=s*26.288
        if(i%3===0){
          slab(g,x,surface,z,2.401,.612,1.814,metal,k.metal)
          top(g,x,surface+.634,z,2.106,1.467,0x575954,k.metal)
          L(g,()=>row(6,.227,v=>top(g,x,surface+.651,z+v,2.169,.092,ash,k.metal)))
        }
        if(i%4===1){
          slab(g,x,surface,s*22.443,.611,.219,9.317,0xa99d89,k.metal)
          slab(g,x,surface,s*19.261,6.516,.271,.624,0xa09482,k.metal)
        }
      }
    })
  }
  plant(ctx,g)
  g.emit()
}
