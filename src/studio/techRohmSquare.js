// The public forecourt ends at the two carriageways. The other face of
// the same drum gives onto a lawn and a much quieter, higher terrace.
import {
 Q,PI,k,BOTH,row,M,L,top,slab,bead,skin,box,trees,courtPine,square,plot,
 gutter,kerbstones,area,signpost,flagsLane,condensers,rails,ramp,steps
} from './techKit.js'
import {margin,planter,parking} from './techGround.js'
import {rockGarden} from './techRohmRock.js'
const edge=0xc5b79e,paver=0xb5a995,limestone=0xd2c3ab
function corner(ctx,g){
 const t=ctx.garden
 square(ctx,g,32.673,32.292,31.706,30.856,.138,0xcbbea7,0,1.771)
 rockGarden(ctx,g)
 g.frame(16.446,16.811,-PI/4,()=>{
   // Rings in the paving follow the curve of the glass. The inner band
   // starts against the end of the ramp, the outer turns in at the kerb.
   const pt=(a,r,y=.153)=>[Math.sin(a)*r,y,Math.cos(a)*r]
   for(const r of [23.837,30.762]){
      const n=27,delta=PI/(2*n)
      for(let i=0;i<n;i++){
        const a=-PI/4+i*delta,b=a+delta
        g.quad(pt(a,r),pt(b,r),pt(b,r+.317),pt(a,r+.317),0xb5a592,k.stone)
        M(g,()=>g.quad(pt(a,r+.487),pt(b,r+.487),pt(b,r+.562),pt(a,r+.562),0x998e7f,k.stone))
      }
   }
   gutter(g,0,21.067,20,0,.169)
   for(const s of BOTH){
      const u=s*10.26
      t.bowl(g,u,19.372,s<0?'rose':'daisy',1.633,.147)
      t.pole(g,s*12.436,27.952,.152,1.051)
   }
 })
 for(const [x,z,a] of [[25.937,46.269,0],[47.102,25.866,-Q]]){
    t.stops(g,x,z,6,a,2.327,.155)
    gutter(g,x,z,20,a,.169)
 }
}
function street(ctx,g){
 const t=ctx.garden
 square(ctx,g,-10.899,40.978,61.753,13.457,.126,paver)
 square(ctx,g,41.169,-8.286,14.711,58.562,.125,paver)
 // The low accessible ramp on the east returns by the corner column.
 g.frame(37.189,16.711,-Q,()=>{
    slab(g,1.031,.041,-.738,3.837,1.041,4.446,0xbab1a2)
    ramp(g,2.881,.257,2.316,12.433,1.076,.145,edge,-Q,.116)
    rails(g,2.872,1.072,1.414,-.762,1.072,1.414,3,0x595854,.943)
    steps(g,-.561,-.983,3.466,1.078,6,.393,.153,.149,0xc0b5a4)
 })
 margin(ctx,g,37.772,-10.971,22.154,5.633,-Q,1.524,1)
 margin(ctx,g,41.146,7.211,17.514,3.488,-Q,1.353,2)
 margin(ctx,g,-7.227,39.104,37.228,8.343,0,1.761,1)
 margin(ctx,g,-35.101,37.461,9.942,4.386,0,1.344,0)
 trees(ctx,g,[
   [-39.136,36.242,13.728,'scholar',1,1.213,.224],[-34.172,38.249,8.631,'apple',0,1.012,.237],
   [-22.511,38.416,8.677,'apple',1,1.421,.229],[-11.118,40.801,9.184,'scholar',0,1.793,.233],
   [-6.657,37.433,12.492,'plane',1,1.184,.223],[.859,41.947,7.891,'apple',0,.791,.219],
   [6.722,41.625,10.383,'ginkgo',1,1.111,.223],[9.149,37.064,8.222,'apple',0,1.077,.227],
   [37.854,-15.975,10.911,'ginkgo',1,1.358,.232],[37.214,-9.827,9.347,'apple',0,1.176,.229],
   [41.167,6.712,7.119,'apple',1,.849,.229],[41.171,13.41,9.531,'ginkgo',1,1.127,.229]
 ])
 for(const [x,z,n,a] of [[45.073,-20.986,19,-Q],[44.987,-3.843,16,-Q],[-32.711,42.616,15,0],
    [38.369,-29.286,12,-Q]])parking(ctx,g,x,z,n,a)
 for(const [x,z,a] of [[.147,44.121,0],[-15.022,44.036,0],[41.76,-13.114,-Q],[42.715,-33.117,-Q]]){
    t.seat(g,x,z,a,.154)
    t.pot(g,x+Math.cos(a)*1.927,z+Math.sin(a)*1.927,a,.151)
 }
 for(const [x,z] of [[-39.263,44.786],[46.381,-34.754],[46.291,-10.727],[-14.94,46.779]])t.pole(g,x,z,.139,1.12)
 kerbstones(g,[-41.036,47.547],[16.643,47.519],.166,.227,edge)
 kerbstones(g,[48.471,-37.381],[48.441,17.778],.166,.239,edge)
 signpost(g,11.828,44.913,0,['电子工程馆','蒙民伟科技大楼'],1.183,.167)
}
function court(ctx,g){
 const t=ctx.garden
 // Leave the centre of the lawn open. The path from the north crosses
 // its eastern side, turning towards the stairs at the clipped corner.
 square(ctx,g,-12.981,-10.816,57.303,53.633,.127,paver)
 square(ctx,g,-37.311,25.109,8.633,19.173,.118,0xae9d83)
 square(ctx,g,23.971,-36.035,21.473,3.158,.119,0xafa394)
 const turf=[[-31.916,-33.881],[5.049,-33.729],[5.051,-4.712],[-7.273,8.919],[-31.969,8.983]]
 plot(g,turf,.179,0x778440,edge,.173)
 const mode=g.layer
 g.layer='ground'
 g.cap([turf],.188,0x8e9b4d,k.grass)
 g.layer=mode
 flagsLane(ctx,g,9.961,-17.998,3.219,34.891,0,.151,0xc7bba7)
 flagsLane(ctx,g,-17.715,12.003,3.259,35.197,-Q,.148,0xc7bba7)
 for(const [x,z,w,a,variant] of [[-23.529,-30.964,14.177,0,0],[-12.003,-31.982,6.547,0,6],
   [-30.296,-6.067,21.428,Q,2],[-13.726,7.311,11.454,PI,1]]){
    t.driftShrubs(g,x,z,w,a,1.426,.199,variant%3)
    t.trail(g,x-.117,z-.177,.811*w,a,.204,variant===1?'coral':'daisy',1.123)
 }
 trees(ctx,g,[[-28.118,-25.722,12.473,'plane',1,1.587,.196],[-22.471,-32.176,9.333,'scholar',0,.727,.198],
   [-29.433,-13.061,11.298,'scholar',0,1.171,.192],[-28.732,-6.326,7.473,'apple',1,1.288,.198],
   [-24.759,-2.917,6.121,'apple',0,0,.196],[-18.327,-11.631,7.613,'apple',1,0,.196],
   [-29.663,6.224,13.346,'willow',0,.936,.198],[2.241,-19.341,6.739,'apple',0,0,.187],
   [-3.837,-30.631,6.948,'apple',1,0,.187]])
 for(const [x,z,a] of [[6.221,-27.816,-Q],[6.257,-11.376,-Q],[-18.213,9.876,0],[-32.876,-19.381,Q]]){
    t.seat(g,x,z,a,.15)
    t.pot(g,x+1.88*Math.cos(a),z+1.88*Math.sin(a),a,.152)
 }
 for(const [x,z] of [[-34.71,7.794],[-33.216,-26.94],[-7.14,9.822],[6.309,-5.134],[6.642,-31.823]])t.pole(g,x,z,.149,1.091)
 t.stops(g,-35.237,14.231,3,.172,2.786,.148)
 margin(ctx,g,-39.173,-14.898,18.333,4.482,Q,1.761,1)
 margin(ctx,g,-39.681,4.284,11.726,3.97,Q,1.597,2)
 margin(ctx,g,14.079,-19.338,22.516,2.457,-Q,1.061,5,{fence:true,rocks:false})
 margin(ctx,g,-21.436,14.867,21.653,2.313,0,1.203,0,{fence:true,rocks:false})
 trees(ctx,g,[[-39.744,-17.142,14.143,'willow',0,1.046,.229],[-39.601,-10.091,9.471,'apple',1,.913,.224],
   [-39.536,4.553,12.629,'ginkgo',1,1.029,.223]])
 parking(ctx,g,-38.914,24.393,16,Q)
 parking(ctx,g,-11.639,-35.852,17,PI)
 parking(ctx,g,3.336,-35.897,17,PI)
 for(const [x,z,a] of [[-7.449,14.131,PI],[13.997,-3.267,Q]]){
   g.frame(x,z,a,()=>{
     slab(g,0,.127,0,4.462,.322,1.277,0xb3aa9d)
     condensers(ctx,g,0,.451,.011,3,0,.934)
   })
 }
}
export function rohmSquare(ctx,g){
 ctx.clear(g,3.163,5.013,91.176,86.219,true,true)
 street(ctx,g)
 corner(ctx,g)
 court(ctx,g)
 g.emit()
}
