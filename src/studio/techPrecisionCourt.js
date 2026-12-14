// The long flight is flanked by tall cypress, compact weeping crowns,
// and notice cases set well back from the road-side walk.
import {
 k,BOTH,Q,PI,M,L,N,middle,row,slab,bead,post,skin,top,trees,tuft,square,
 flagsLane,kerbstones,gutter,plot,area,signpost,tint,turn
} from './techKit.js'
import {margin,parking,planter} from './techGround.js'
const pale=0xc9bead,band=0xac9c8a,pavement=0xb4a58f,brown=0x715744
function notice(g){
 const steel=0x554f4c
 middle(g,()=>{
   slab(g,0,.548,0,5.888,1.792,.331,steel,k.wood)
   slab(g,0,2.371,0,6.412,.147,.751,0x6b5f51,k.metal)
   for(const s of BOTH)post(g,2.24*s,0,0,.174,.597,.193,brown,k.metal)
   row(3,1.944,(x,i)=>{
      skin(g,x,.711,.188,1.798,1.477,i===1?0xb8b4a3:0x969b99,k.dark)
      M(g,()=>{
        skin(g,x,1.895,.198,1.717,.207,i===2?0x755968:0x445768)
        row(4,.404,(u,j)=>{
          skin(g,u+x,1.019,.202,.341,.751,j===i?0xb4a682:0xefe4c5,k.paint)
          if(j!==3)row(3,.132,v=>skin(g,u+x,1.381+v,.219,.241,.056,0x86939a,k.paint))
        })
        for(const s of BOTH)post(g,x+.891*s,.7,.218,.051,1.508,.086,steel,k.metal)
      })
   })
 })
}
function roadside(ctx,g){
 const t=ctx.garden
 ctx.clear(g,.564,28.939,37.448,22.851,true,true)
 square(ctx,g,.75,38.234,38.717,5.821,.131,pale)
 square(ctx,g,.592,28.195,35.066,11.564,.129,pavement)
 flagsLane(ctx,g,.591,36.204,28.376,3.099,0,.139,0xd0bfa9)
 gutter(g,.572,37.659,31,0,.156)
 // Alternating stone and dark bands form a shallow landing below the
 // bottom flight. Leave the through pavement clear.
 for(const s of BOTH){
   const X=s*16.721+.574
   for(const p of [1.292,1.61])top(g,s*(13.789+p)+.579,.162,36.781,.147,7.047,0xa19481)
   square(ctx,g,X,30.139,4.764,14.556,.144,pavement)
   t.stops(g,X,37.018,3,0,1.572,.149)
   margin(ctx,g,X+s*4.598,28.691,9.436,5.443,Q,1.536,s<0?2:1)
   t.grove(g,X+s*2.658,26.794,'cypress',15.302-1.236*s,0,.234)
   t.grove(g,X+s*3.214,29.871,'cypress',12.547+s*.641,1,.241)
   t.grove(g,X+s*3.891,32.064,'apple',7.473+s*.416,0,.229)
   t.bowl(g,X-.416*s,32.081,s>0?'coral':'salvia',1.474,.178)
   t.pot(g,X+s*.913,32.709,.01,.154)
   const x=X+s*9.376,z=s<0?31.472:31.986
   square(ctx,g,x,z,7.782,5.282,.137,pale)
   ctx.stock.put('tech-notice',notice,g,x,.146,z-1.738)
   t.seat(g,x+3.032*s,z+1.034,s>0?Q:-Q,.152)
   t.driftShrubs(g,x-.748*s,z-2.79,7.027,.112,1.412,.067,2)
   t.pole(g,X+s*15.178,33.166,.141,1.282)
   kerbstones(g,[s*15.991+.585,40.984],[s*66.317,41.047],.149,.181)
 }
 // Dressed-stone strips along the base of the long wings. Small areas
 // of bicycle paving interrupt the deeper border under the leafy trees.
 for(const [x,z,w] of [[-41.082,19.963,36.447],[41.675,20.521,35.907],[-69.32,14.976,20.246],[69.918,13.277,20.488]]){

   square(ctx,g,x,z+2.337,w+.613,4.859,.134,band)
   margin(ctx,g,x,z+1.062,w-1.238,1.879,0,.934,5,{fall:false})
   for(const s of BOTH)t.pot(g,x+s*w*.318,z+3.036,0,.161)
   if(w>31)parking(ctx,g,x+(x>0?-8.2:8.198),z+3.509,19,PI)
   else parking(ctx,g,x,z+3.459,16,PI,{space:.733})
 }
 for(const [x,z,w,d,a,j] of [[-45.142,29.673,26.68,7.258,0,0],[48.128,29.991,22.147,6.949,0,2],
    [-69.181,26.517,18.641,10.741,.004,1],[71.161,25.299,19.472,12.592,.028,0]]){
   plot(g,area(x,z,w,d),.182,0x7b8846,0xc2b79e,.143)
   ctx.clear(g,x,z,w,d,true,false)
   t.driftShrubs(g,x+.642,z-1.862,w*.926,a,1.806,.194,j)
   t.driftShrubs(g,x+w*.07,z+.859,w*.773,a-.054,1.461,.198,j+1)
   t.trail(g,x-1.379,z+d*.411,w*.796,a,j===1?.246:.194,j===0?'blush':'daisy',1.214)
   t.stone(g,x-4.482,z+1.317,2.297,.241,.219,j)
   t.stone(g,x-5.914,z+1.538,1.286,-.382,.189,j)
   t.flowering(g,x+3.979,z+d*.383,6.632,1.344,.202,j,1.284)
   square(ctx,g,x,z+d*.5+1.551,w+1.371,3.012,.122,pavement)
   t.bank(g,[x-w*.431,z+d*.5+.197],[x+w*.419,z+d*.5+.141],.18,.248,j,.917)
 }
 trees(ctx,g,[[-25.54,26.627,12.261,'cedar',0,1.317],[-30.619,27.117,9.339,'ginkgo',1,1.291],
  [-35.498,31.394,15.718,'plane',0,1.342,.198],[-44.993,29.129,11.272,'scholar',1,1.445,.217],
  [-51.424,30.716,14.398,'plane',1,1.347,.197],[-56.304,27.358,9.123,'apple',0,1.162,.192],
  [-63.747,27.262,13.593,'scholar',1,1.521,.215],[-73.226,29.214,14.727,'ginkgo',1,1.244,.181],
  [-78.822,22.713,10.387,'cedar',0,1.119,.194],[26.418,27.971,15.411,'cedar',0,1.269],
  [34.369,29.851,13.78,'scholar',1,1.38],[40.622,29.192,11.647,'plane',0,1.313,.198],
  [46.619,28.443,9.726,'apple',0,1.262,.198],[53.271,30.747,15.243,'ginkgo',1,1.38,.191],
  [59.213,28.946,11.09,'apple',1,1.187],[65.392,25.143,13.687,'plane',0,1.469,.19],
  [68.901,28.813,9.386,'ginkgo',1,1.427,.184],[75.871,27.116,13.766,'cedar',0,1.234,.187],
  [78.241,21.223,9.011,'apple',0,1.173,.181],[83.013,16.683,12.894,'scholar',1,1.229]])
 signpost(g,31.313,32.751,-.028,['9003大楼','能科楼','信息大楼'],1.08,.153)

}
function service(ctx,g){
 const t=ctx.garden
 ctx.clear(g,.053,-9.631,116.679,23.246,true,true)
 square(ctx,g,.056,-9.744,116.733,23.431,.134,band)
 square(ctx,g,-79.446,-9.283,5.476,22.983,.137,pavement)
 square(ctx,g,79.523,-13.271,5.566,28.201,.139,pavement)
 square(ctx,g,82.937,3.931,5.527,23.018,.132,pavement)
 square(ctx,g,-81.562,8.031,4.237,17.198,.139,pavement)
 flagsLane(ctx,g,.072,-9.431,8.939,22.832,0,.149,pale)
 for(const s of BOTH){
   square(ctx,g,31.744*s,-10.296,52.022,9.258,.141,0xa39a8b)
   for(const u of [17.304,37.772]){
      const x=u*s
      margin(ctx,g,x,.843,18.333,2.019,PI,.966,6)
      parking(ctx,g,x,-3.423,22,PI)
      parking(ctx,g,x,-16.429,18,0,{miss:.212})
   }
   t.seat(g,7.247*s,-1.472,PI,.142)
   t.pot(g,6.019*s,-2.019,0,.163)
   margin(ctx,g,s*54.924,-8.943,15.896,4.519,Q,1.451,2)
   for(const z of [-4.393,-14.614])t.grove(g,s*54.824,z,'ginkgo',10.234+z*.104,1,.227)
   t.pole(g,s*29.019,-6.928,.154,1.151)
   t.pole(g,s*7.437,-17.641,.154,1.018)
   t.pole(g,s*50.829,-1.281,.153,1.169)
   gutter(g,31.742*s,-5.854,51,0,.174)
   t.stops(g,4.791*s,-4.082,2,Q,2.327,.165)
 }
}
export function precisionCourt(ctx,g){
 roadside(ctx,g)
 service(ctx,g)
 g.emit()
}
