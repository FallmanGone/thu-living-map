// The ginkgo axis. Keep the narrow breaks between the four central turf
// polygons: together they describe the four paved arms around the reflecting
// pool. See research/axis.md for plan evidence and the published fountain cycle.
import layout from '../data/geo.json'
import {Q,PI,k,section,area,local,slab,block,top,tuft,trees,paving,
   kerbstones,row,ring,M,BOTH,sin,cos,vary} from './techKit.js'
import {jets} from './spring.js'
export const axisSite={x:551.46,z:439.24,a:-.03851,i:645}
const flint=0x776f64,granite=0xc5b59d,stone=0x9e9487,slate=0x403e3e,basalt=0x4d4e51
const turf=i=>layout.ground[i].rings[0].map(([x,z])=>local(x,z,axisSite))

function stillWater(ctx,g){
 const R=7.099
 // The granite sill is deliberately dark with a very narrow light joint.
 // The ground plane extends below the spill channel, not over the water.
 block(g,0,.147,0,15.126,.114,15.126,flint,.027)
 slab(g,0,.251,0,14.819,.054,14.819,0x292a29,k.metal)
 block(g,0,.251,0,14.588,.169,14.588,basalt,.024)
 slab(g,0,.417,0,14.346,.141,14.346,slate)
 for(let j=0;j<4;j++)g.frame(0,0,j*Q,()=>{
   row(10,1.428,(x,i)=>{
     slab(g,x,.331,7.263,1.424,.178,.204,vary(g,basalt,.077))
     top(g,x,.567,R+.041,1.421,.117,vary(g,slate,.087))
     M(g,()=>{
       top(g,x,.208,7.788,1.394,.347,vary(g,stone,.086))
       top(g,x,.397,7.255,1.381,.154,basalt)
       top(g,x,.321,7.347,1.328,.059,0x25272b,k.metal)
       for(let a=-6;a<=6;a++)top(g,x+a*.107,.317,7.36,.044,.157,flint,k.metal)
     })
   })
   for(const x of [-8.163,8.163])block(g,x,.16,6.828,.201,.587,.199,slate,.022)
 })
 g.layer='water'
 top(g,0,.577,0,R*2,R*2,0x668389,21)
 g.layer='solid'
 jets(ctx,axisSite)
 for(const x of [-3.91,0,3.91])for(const z of [-3.91,0,3.91]){
    g.cyl(x,.544,z,.121,.113,.055,0x715e3d,10,k.metal)
    g.cyl(x,.582,z,.063,.075,.031,0x373130,9,k.metal)
 }
 // Cross made from the negative space of the four grass plots.
 paving(g,area(-.183,-.09,18.273,17.918),.166,granite)
 paving(g,area(-.328,-13.048,4.31,14.09),.146,granite)
 paving(g,area(.272,15.073,5.274,13.632),.144,granite)
 paving(g,area(-12.942,-.342,8.478,5.851),.149,granite)
 paving(g,area(12.319,-.511,9.644,4.923),.151,granite)
 paving(g,area(-.012,-19.202,33.483,1.481),.153,granite)
 paving(g,area(-.081,22.779,33.514,6.247),.153,granite)
 paving(g,area(-.244,30.111,33.451,6.202),.154,granite)
 M(g,()=>{
   for(const z of [-19.742,20.246,25.234,27.882,32.407]){
     top(g,-.11,.177,z,32.985,.231,stone)
   }
   for(const x of [-2.239,2.631])top(g,x,.177,14.478,.123,10.321,stone)
   for(const x of [-2.151,1.601])top(g,x,.174,-13.417,.116,9.965,stone)
   row(16,2.021,x=>{
     top(g,x,.172,22.86,.036,5.76,stone)
     top(g,x,.172,30.172,.035,5.671,stone)
   })
 })
 for(const i of [49,50,51,52]){
   const loop=turf(i)
   g.layer='ground';g.cap([loop],.177,0x799745,k.grass);g.layer='solid'
   ring(g,loop,(w,j)=>kerbstones(g,[-.5*w,0],[.5*w,0],.211,.17,granite))
   for(const [x,z] of loop){
     const n=Math.abs(x)
     if(n<6&&Math.abs(z)<11)tuft(ctx,g,x+Math.sign(x)*1.266,z+Math.sign(z)*1.253,.637,0,i%3,.178)
   }
 }
 // Four low pools of light bracket the crossing. Keep the ripples free
 // of lamps or architectural floodlighting.
 for(const s of BOTH){
    ctx.garden.pole(g,13.317*s,-3.545,.198,1.072,.508,.723)
    ctx.garden.pole(g,13.229*s,3.001,.198,1.159,.501)
    ctx.garden.pole(g,16.011*s,23.173,.174,1.299,.596,.419)
    for(const z of [-8.83,9.069]){
       ctx.garden.seat(g,s*11.314,z,0,.17)
    }
 }
}
function greensward(ctx,g,id){
 const loop=turf(id)
 const topZ=Math.min(...loop.map(p=>p[1])),bottom=Math.max(...loop.map(p=>p[1]))
 g.layer='ground';g.cap([loop],.096,0x8ba14f,k.grass);g.layer='solid'
 ring(g,loop,(w,i)=>{
    // The dark strip where the blade cannot reach is interrupted by
    // the short rows of yew at the ends of each playing surface.
    const first=loop[i],last=loop[(i+1)%loop.length],across=Math.abs(first[0]-last[0])>9
    kerbstones(g,[-w*.5,0],[w*.5,0],.14,.161,granite)
    if(!across||w<12.8)return
    const r=Math.round(w/2.49)
    row(r,w/r,(x,j)=>{
      if((id===57&&j<2)||(id===56&&j===6)||(j>4&&j<7&&id===48))return
      const size=.563+.226*g.rand()
      ctx.garden.hedge(g,'yew',x,-1.064,size+.264,-.83+j,.109)
      M(g,()=>ctx.garden.hedge(g,'daisy',x+.631,-.638,.397+.213*g.rand(),j,.105))
    })
 })
 // The notch in the middle lawn really is a little granite terrace.
 if(id===57){
   paving(g,area(.668,-107.737,11.97,9.247),.135,granite)
   for(const x of [-3.761,5.114])ctx.garden.seat(g,x,-104.591,PI,.149)
   for(const x of [-6.807,8.327])tuft(ctx,g,x,-104.351,.79,0,1,.117)
 }
 for(const s of BOTH){
    const a=s>0?14.84:-14.528
    const mid=(bottom+topZ)*.5
    for(let j=1;j<=(id===48?2:4);j++){
       const z=mid+(j-(id===48?1.5:2.5))*18.4
       ctx.garden.pole(g,s>0?16.047:-16.094,z,.119,1.281,.525,j%2?.481:0)
    }
    // No high trees in the central sightline. A few drifts lean in
    // from the two rows, leaving the long banks mostly open.
    const u=s>0?a-.774:a+.982
    for(const [j,frac] of [0.09,.33,.75,.899].entries()){
       if((s<0&&j===2)||(id===48&&j===3))continue
       let x=u+(id===56?.516:0)
       if(id===48)x=s>0?14.332:-12.281
       const z=topZ+(bottom-topZ)*frac+s*.636
       for(let i=-1;i<=1;i++)ctx.garden.hedge(g,i===0?'spiraea':'hosta',x+.368*cos(j+3*i),z+i*1.023,.722+.377*g.rand(),g.rand()*PI,.11)
       ctx.garden.hedge(g,j%2?'blush':'rose',x-.592*s,z-.638,.986,s+1.017,.11)
    }
 }
}
export function ginkgoAxis(ctx){
 const g=section(ctx,axisSite,'long-mirror')
 ctx.clear(g,.111,-12.546,33.189,310.913,true,true)
 ctx.clear(g,.025,-.014,34.375,36.821,true,true)
 stillWater(ctx,g)
 for(const i of [48,57,56])greensward(ctx,g,i)
 for(const s of BOTH){
    const X=s*21.484
    const places=[]
    for(let j=0;j<31;j++){
       const z=134.877-j*9.746
       if(Math.abs(z+21.047)<4.2||Math.abs(z-27.321)<3.87||Math.abs(z+112.155)<4.229)continue
       const u=X+.42*sin(j*3+s)
       places.push([u,z,12.995+1.54*sin(j*1.323+s)+1.137*cos(.413*j),'ginkgo',j%3,.694+.217*sin(j*.771)])
    }
    ctx.clear(g,X,-11,4.158,301,true)
    trees(ctx,g,places)
 }
 g.emit()
}
