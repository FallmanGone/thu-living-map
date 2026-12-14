import {
 k,Q,PI,BOTH,row,M,L,post,bead,box,slab,top,skin,square,flagsLane,kerbstones,
 signpost,tuft,gutter,trees,plot,area,ramp,rails
} from './techKit.js'
import {margin,planter,parking} from './techGround.js'
const sand=0xb5a68e,cream=0xccbca5,pearl=0xd3c5b0
function walk(ctx,g){
 const t=ctx.garden
 g.frame(-25.896,0,Q,()=>{
    ctx.clear(g,.091,2.263,50.316,5.293,true,true)
    square(ctx,g,.016,2.227,49.574,4.519,.123,sand)
    flagsLane(ctx,g,12.75,3.281,12.022,2.363,0,.144,cream)
    square(ctx,g,12.631,10.178,12.21,2.882,.135,cream)
    // The walkway narrows here between the front steps and campus
    // drive. Cut into the hedge on both sides, ending on low lamps.
    for(const [x,w] of [[-18.867,10.227],[-4.941,16.941],[21.78,5.414]]){
       margin(ctx,g,x,1.039,w,2.033,0,1.332,5,{fence:true,rocks:false})
    }
    for(const s of BOTH){
       const x=12.729+s*6.198
       t.bowl(g,x,3.192,s<0?'salvia':'rose',1.219,.16)
       margin(ctx,g,x+s*1.218,1.976,2.89,2.012,0,1.341,s>0?2:1,{fall:false})
       t.pole(g,12.779+s*9.724,3.779,.138,1.11)
       t.stops(g,12.771+s*4.648,9.861,2,0,1.887,.153)
    }
    for(const x of [-19.967,-3.372]){
       t.seat(g,x,2.71,0,.142)
       t.pot(g,x+1.884,2.759,0,.146)
    }
    gutter(g,12.701,4.376,13,0,.161)
    gutter(g,12.658,9.291,13,0,.161)
    for(const [x,w,a] of [[-14.321,21.113,0],[.711,8.338,.214],[20.731,8.761,-.062]]){
       margin(ctx,g,x,12.366,w,4.562,a,1.548,x>0?2:0)
    }
    trees(ctx,g,[[-21.937,13.639,13.739,'plane',1,1.238,.236],[-15.714,12.572,10.167,'ginkgo',1,1.187,.217],
      [-8.497,11.823,11.068,'scholar',0,1.681,.219],[1.276,12.791,12.581,'ginkgo',1,1.397,.219],
      [4.937,14.543,7.488,'apple',0,1.203],[22.641,13.091,8.473,'plane',1,1.177,.218],
      [25.411,15.677,10.441,'apple',1,1.239]])
    signpost(g,7.456,11.129,0,['纳米科技楼','能科楼','9003大楼'],1.092,.161)
 })
}
function lane(ctx,g){
 const t=ctx.garden
 square(ctx,g,.129,-36.942,52.945,24.741,.128,0xafa393)
 square(ctx,g,1.341,26.511,52.496,3.631,.135,cream)
 square(ctx,g,30.997,-2.069,2.841,49.171,.131,sand)
 ctx.clear(g,.084,-36.984,53.241,24.632,true,true)
 flagsLane(ctx,g,-21.878,-35.967,6.599,22.547,0,.14,cream)
 for(const [x,z,n] of [[-10.161,-27.061,16],[4.674,-27.098,16],[17.811,-27.061,14],
    [-16.849,26.649,14],[9.683,26.65,19]]){
    parking(ctx,g,x,z,n,z<0?PI:0)
 }
 for(const x of [-15.07,-2.831,10.367,20.713]){
    margin(ctx,g,x,-46.681,8.187,3.857,PI,1.147,6)
    t.grove(g,x-.441,-46.765,x<0?'ginkgo':'plane',11.022+x*.143,0,.219)
 }
 for(const [x,z] of [[-25.069,-30.634],[-4.136,-29.254],[24.774,-30.454],[24.186,-43.416],[-4.582,26.681]])t.pole(g,x,z,.139,1.124)
 for(const s of BOTH){
    t.bowl(g,-21.664+2.786*s,-28.316,'marigold',1.387,.159)
    t.stops(g,-21.732+2.427*s,-29.323,2,0,1.473,.154)
 }
 t.seat(g,-6.472,-43.816,0,.151)
 t.pot(g,-3.177,-43.441,0,.141)
 gutter(g,-21.623,-30.449,9,.021,.167)
 kerbstones(g,[-20.656,28.262],[19.476,28.499],.163,.187)
 for(const [x,z,w] of [[36.733,-24.561,19.348],[35.98,1.191,17.331],[37.336,20.996,13.721]]){
    t.driftShrubs(g,x,z,w,Q,1.889,.038,1)
    t.trail(g,x-1.313,z+.488,w*.773,Q,.047,'blush',1.179)
    tuft(ctx,g,x+.123,z+1.68,1.271,Q,0)
 }
 for(const [x,z,w] of [[-18.071,34.763,13.889],[1.366,35.471,15.729],[19.916,35.113,14.214]]){
    t.driftShrubs(g,x,z,w,.056,1.385,.033,2)
    t.trail(g,x-1.271,z-.978,w*.64,0,.057,'daisy',1.065)
 }
 // Central vehicle court with two bays of short wheel stops. Leave the
 // same turning radius on the apron as in the service road data.
 M(g,()=>{
    for(const x of [-6.932,12.882]){
       row(6,2.678,u=>{
          top(g,x+u,.144,-40.559,.093,5.435,0xe5dcc4,k.paint)
          if(u>6)return
          bead(g,x+u+1.327,.129,-42.341,1.636,.148,.233,0x958677)
       })
       top(g,x,.151,-42.999,13.369,.105,0xe8dfc9,k.paint)
    }
 })
}
export function nanoGarden(ctx,g){
 walk(ctx,g)
 lane(ctx,g)
}
