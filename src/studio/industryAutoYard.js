// The arched blue bike shelter and the clipped hedge sit on the narrow
// strip between the brick elevation and the existing south service lane.
import {
 k,PI,Q,BOTH,row,M,cos,sin,slab,post,bead,
 square,trees,gutter,steel,chrome,alum,kerbstones,
 downlight,signpost
} from './techKit.js'
import {margin,parking} from './techGround.js'
import {facility} from './industryKit.js'
import {stopped} from './residencesCars.js'

function shelter(ctx,g){
 const w=10.22,h=2.214,r=1.242,t=1.015,n=12
 g.frame(-7.912,36.358,0,()=>{
    const point=(x,j,off=0)=>{
       const theta=j*PI/n
       return [x,h+(t+off)*sin(theta),(r+off)*cos(theta)]
    }
    row(4,w/3,(x,i)=>{
       for(const s of BOTH){
          const z=s*.913
          post(g,x,.142,z,.084,h+.398,.096,steel,k.metal)
          slab(g,x,.141,z,.199,.218,.197,0x968d80)
          M(g,()=>g.beam([x,h-.298,z],[x,h+.627,s*.378],.039,alum,4,k.metal))
       }
       for(let j=0;j<n;j++)g.beam(point(x,j,.025),point(x,j+1,.025),.046,chrome,4,k.metal)
       if(i===1||i===2)downlight(ctx,g,x,h+t-.127,.104,.149,.072)
    })
    for(let j=0;j<n;j++){
       g.quad(point(-w/2,j),point(w/2,j),point(w/2,j+1),point(-w/2,j+1),
          j<5?0x3c80a3:j<8?0x458bb4:0x396b89,k.metal)
       M(g,()=>bead(g,0,h+t*sin(j*PI/n),r*cos(j*PI/n),w+.047,.046,.052,0x5492b0,k.metal))
    }
    ctx.garden.park(g,0,-.051,14,0,.163,{spacing:.656,turn:1.405,miss:.245,mark:false})
 })
}
function doors(ctx,g){
 const t=ctx.garden
 square(ctx,g,-3.397,36.262,53.242,4.171,.133,0xb7aa99)
 square(ctx,g,-19.661,36.496,9.996,4.214,.145,0xc4b6a1,0,1.23)
 // The automatic pole at the centre of the public door would block
 // two leaves. Move it to the west corner just beyond the pots.
 ctx.clear(g,-19.739,37.358,6.72,2.471,false,true)
 t.pole(g,-24.641,37.524,.153,.924,.389)
 square(ctx,g,-6.755,36.697,13.879,3.284,.158,0xaa9d8f)
 gutter(g,-19.674,37.63,13,0,.171)
 margin(ctx,g,-27.112,36.901,4.713,1.767,0,1.003,5,{fence:true,rocks:false})
 margin(ctx,g,10.931,36.584,21.444,2.274,0,1.095,5,{fence:true,rocks:false})
 t.trail(g,10.819,37.393,17.483,0,.237,'daisy',.813)
 t.bowl(g,-24.381,35.202,'rose',.919,.159)
 t.pot(g,-14.637,35.351,.118,.148)
 t.seat(g,-1.411,35.547,0,.164)
 t.grove(g,7.839,36.241,'ginkgo',9.678,1,.235)
 t.grove(g,15.128,36.296,'scholar',8.168,0,.228)
 shelter(ctx,g)
 // White stone joints return toward the large paved court from the
 // far side of the road. No painted paving is laid over the carriageway.
 square(ctx,g,-15.23,44.311,34.438,3.289,.113,0xb7aea1,0,2.838)
 kerbstones(g,[-29.741,42.881],[1.476,42.525],.178,.175,0xc7beae)
 // The clipped hedge in the vehicle laboratory portrait is across
 // the lane. Leave a walk at each end leading onto the square.
 margin(ctx,g,-21.798,44.414,14.734,1.892,0,1.161,5,{fence:true,rocks:false})
 square(ctx,g,6.715,40.645,9.368,9.367,.128,0xb7ae9f)
 margin(ctx,g,7.663,42.217,6.888,3.391,0,.979,2)
 trees(ctx,g,[[8.852,42.161,10.986,'plane',0,.995,.227]])
 signpost(g,1.754,42.624,-.559,['汽车研究所','碰撞实验室','高压馆'],.942,.132)
 // Existing striped parking spaces on the east edge of 汽研所广场.
 // Leave the central paved court and the northernmost stall empty.
 const vehicles={parts:{repeat:ctx.stock.put}}
 for(const [i,model] of [[1,0],[2,1],[4,1],[7,0],[11,0],[12,1]]){
    stopped(vehicles,g,.604+i*.0458,47.662+i*2.8396,(i%3?PI:0)-.0161,1,model,.029)
 }
}
function inner(ctx,g){
 const t=ctx.garden
 // Short service strips at the ends of each bay. The lower lane is an
 // existing road in the survey and keeps its original paved width.
 square(ctx,g,-7.376,-14.261,51.356,11.686,.127,0xaba090,0,3.234)
 square(ctx,g,-7.57,5.844,51.796,1.549,.119,0xb1a795)
 square(ctx,g,-7.607,15.963,51.122,10.013,.139,0xb7aa98,0,3.332)
 square(ctx,g,14.681,8.796,6.179,5.196,.124,0xb1a495)
 for(const z of [-14.112,12.85])gutter(g,16.547,z,6,Q,.16)
 for(const [x,z,w] of [[-26.22,18.686,5.57],[10.787,18.524,9.2],[-6.723,-17.731,7.931]]){
     margin(ctx,g,x,z,w,2.573,PI,1.162,x>0?1:6,{rocks:false})
     t.grove(g,x,z,x>0?'apple':'scholar',x>0?7.1:8.92,1,.238)
 }
 t.pole(g,-22.147,-10.113,.158,.887)
 t.pole(g,4.732,17.113,.146,.959)
 parking(ctx,g,-13.533,18.767,14,PI,{miss:.308,y:.155})
 t.seat(g,13.356,16.729,PI,.158)
 t.pot(g,15.316,16.698,.1,.141)
 for(const [x,z] of [[9.418,-12.326],[-20.147,15.691]])t.drift(g,x,z,.153,.376,1.073,2)
}
export function autoYard(ctx){
 const g=facility(ctx,650,'court'),t=ctx.garden
 doors(ctx,g)
 inner(ctx,g)
 square(ctx,g,-31.341,1.175,2.463,73.966,.12,0xbaac96)
 square(ctx,g,26.299,29.827,7.435,17.387,.12,0xaba493)
 square(ctx,g,-28.951,-32.778,5.027,5.383,.122,0xaaa291)
 margin(ctx,g,26.496,33.842,3.946,5.763,0,1.041,2)
 t.grove(g,26.342,34.473,'apple',7.981,0,.224)
 t.seat(g,24.287,27.846,Q,.138)
 parking(ctx,g,-31.167,27.371,13,Q,{miss:.169,rails:false,space:.642,turn:1.23})
 // Existing tall trees line the western lane. Let the survey supply
 // the crowns, reserving our geometry for the understory and low curb.
 for(const [x,z,w,j] of [[-39.94,26.643,19.763,2],[-40.536,-2.747,19.424,0],
                          [-42.145,-22.773,14.873,6],[-40.646,10.665,5.635,1]]){
    margin(ctx,g,x,z,w,4.176,-Q,1.397,j)
    t.driftShrubs(g,x-.98,z,w*.858,Q,1.16,.239,1)
 }
 t.trail(g,-44.729,25.693,14.344,Q,.026,'violet',.882)
 t.pole(g,-31.276,-18.114,.132,.961)
 g.emit()
}
