// 734 • The red door frames sit on gridded grey stone, outside the
// bright northern lobby. The other side of the arcade is quieter.
import {
  atelier,PI,Q,BOTH,row,k,max,M,L,box,skin,slab,top,area,ring,buildings,paving,kerbstones,plot,gutter,
  tuft,rack,bed,trees
} from './sceneEastKit.js'
const greyFlag=0x9e958a,whiteFlag=0xc7beaa,pavingLight=0xb1a48f,pale=0xd9ceba
const yard=[[-107.683,-43.586],[-100.712,-44.911],[-30.13,-60.084],[-25.179,-60.89],[102.167,-60.447],
 [102.571,-51.002],[99.84,-51.124],[69.651,-54.846],[30.941,-54.871],[-11.879,-51.07],
 [-18.673,-49.467],[-18.68,-36.127],[-100.122,-36.065],[-100.097,-29.536],[-107.687,-29.524]]
function outline(g){
 const p=2.007
 // Stop the light lines precisely at the angled cycle path. A second
 // comb of smaller joints appears between them at the closest scale.
 M(g,()=>{
   for(let j=0;j<36;j++){
     const x=-105.017+p*j,v=-44.87-.215*(x+100.712)
     const len=-36.24-v
     top(g,x,.167,v+len*.5,.111,len,whiteFlag,k.pave)
     L(g,()=>row(3,p/4,x0=>top(g,x+x0+p*.5,.163,v+len*.5,.021,len,0x776f69,k.pave)))
   }
   for(let j=0;j<12;j++){
     const v=-36.513-p*j,x=max(-106.243,(-44.87-v)/.215-100.712)
     const u=-34.698
     if(x>=u)continue
     top(g,(x+u)*.5,.168,v,u-x,.119,whiteFlag,k.pave)
     L(g,()=>row(3,p/4,z0=>top(g,(x+u)*.5,.164,v+z0+p*.5,u-x,.019,0x766c64,k.pave)))
   }
   for(let j=0;j<56;j++){
     const x=-14.378+p*j
     const v=x<31?-51.3-.089*(x+10):x>69?-54.753+.12*(x-69):-54.786
     const len=60.393+v
     top(g,x,.167,-60.393+len*.5,.119,len,whiteFlag,k.pave)
   }
   row(3,2.007,v=>top(g,41.956,.168,-57.48+v,116.661,.124,whiteFlag,k.pave))
 })
}
function redFrame(g,x,z,a,h=5.924){
 const v=.166,w=2.958,red=0xbe3026,dark=0x8e251d
 g.frame(x,z,a,()=>{
    for(const s of BOTH){
       slab(g,s*(w-.241)*.5,v,0,.243,h,.294,red,k.metal)
       slab(g,0,s>0?h-.069:v,0,w-.451,.239,.291,red,k.metal)
       M(g,()=>{
         skin(g,s*(w-.228)*.5,v+.09,.151,.224,h-.093,0xc5362a,k.metal)
         top(g,0,h+.178,0,w,.288,0xeb6243,k.metal)
         for(const y of [.24,h-.072]){
            skin(g,s*(w-.224)*.5,y,.151,.205,.035,dark,k.metal)
         }
         box(g,s*(w-.296)*.5,v,.015,.406,.069,.483,dark,k.metal)
       })
    }
 })
}
function walkThrough(ctx,g){
 const path=[[-34.833,-47.476],[-37.116,-27.981],[-36.686,13.247],[-29.436,13.27],[-29.375,-27.961],[-27.636,-47.51]]
 g.cap([path],.176,0x7a7976,k.metal)
 ctx.walk(g,-32.266,-11.351,11.331,48.323,.143,greyFlag)
 ctx.walk(g,-31.802,-34.84,13.808,23.292,.146,greyFlag)
 ctx.clear(g,-31.489,-14.873,11.338,59.217,true,true)
 for(const [x,z] of [[-37.091,-28.026],[-29.456,-27.977]]){
   kerbstones(g,[x,z],[x+.024,12.973],.184,.193,whiteFlag)
 }
 gutter(g,-32.856,9.112,11,0,.184)
 gutter(g,-32.109,-39.095,11,-.067,.183)
 // Six short pale stone blocks in the threshold of the arcade.
 for(const s of BOTH)row(3,.889,u=>{
    const x=-31.769+5.174*s+u,z=-41.229-.134*u
    slab(g,x,.177,z,.412,.492,.47,0xbdb2a3)
    M(g,()=>slab(g,x,.634,z,.439,.064,.503,pale))
 })
}
function northYard(ctx,g){
 const t=ctx.garden
 ctx.clear(g,-3.359,-48.431,210.631,27.328,true,true)
 paving(g,yard,.153,greyFlag)
 outline(g)
 walkThrough(ctx,g)
 // Two pairs of red frames, each pair left partly open to the other.
 for(const [x,z,a] of [[-78.339,-44.647,.176],[-71.477,-45.897,PI+.221]]){
   g.frame(x,z,a,()=>{
     redFrame(g,0,0,-.188)
     redFrame(g,1.874,1.192,1.187)
   })
 }
 // Pale gravel, kept in a straight line by a thin concrete edging.
 plot(g,area(-85.531,-37.642,26.513,2.513),.212,0x716945,0xbbae9e,.129)
 row(7,3.723,(u,i)=>{
    const x=-85.417+u
    t.hedge(g,i%3===0?'yew':'box',x,-37.636,1.386+g.rand()*.428,g.rand()*PI,.215)
    if(i%3!==2){
      t.hedge(g,'fern',x-.872,-37.945,.93,1.331,.219)
      t.hedge(g,'sedge',x+.716,-37.951,.881,.751,.218)
    }
 })
 for(const [x,z,w] of [[3.689,-54.607,4.056],[12.674,-55.513,9.334],[33.066,-57.126,14.139],
     [55.153,-57.238,11.585],[75.259,-55.917,7.664],[92.368,-54.138,12.297]]){
    bed(ctx,g,x,z,w,1.823,x<24?-.091:x>72?.13:0,x>22?6:4,1.173,.294)
 }
 t.bowl(g,-50.944,-40.252,'salvia',1.184,.17)
 t.bowl(g,-66.283,-39.789,'coral',1.125,.175)
 t.bowl(g,-8.172,-52.478,'salvia',1.241,.174)
 t.pot(g,-68.776,-39.614,PI,.182,1.094)
 t.pot(g,-19.362,-56.042,PI,.166)
 t.pole(g,-97.017,-43.352,.173,1.317)
 t.pole(g,-61.233,-50.495,.163,1.244)
 t.pole(g,-40.981,-56.531,.155,1.238)
 t.pole(g,4.397,-59.816,.178,1.154)
 t.pole(g,48.217,-59.963,.173,1.156)
 t.pole(g,87.603,-58.531,.158,1.213)
 t.seat(g,-92.377,-39.814,PI,.175)
 t.seat(g,-88.942,-39.895,PI,.175)
 t.seat(g,18.724,-56.47,PI,.175)
 t.seat(g,63.671,-57.836,PI,.178)
 t.bank(g,[-98.118,-42.673],[-75.007,-47.823],.181,.237,2,.397)
 t.bank(g,[7.493,-60.042],[48.296,-59.942],.181,.281,1,.366)
 rack(ctx,g,77.413,-58.943,14,0,.661,.185,.194)
 rack(ctx,g,92.847,-57.739,11,.057,.753,.178,.227)
}
function aprons(ctx,g){
 const t=ctx.garden
 ctx.walk(g,-103.685,-5.824,8.292,51.028,.134,0xb5a18a)
 ctx.walk(g,-67.495,14.761,65.197,4.853,.145,0xb4a58f)
 ctx.walk(g,-50.071,22.287,6.942,10.432,.136,pavingLight)
 ctx.walk(g,-22.146,32.647,7.133,43.986,.137,pavingLight)
 ctx.walk(g,-26.812,24.831,4.916,18.741,.132,pavingLight)
 ctx.walk(g,-24.636,22.974,7.788,9.787,.152,0xb9ad98)
 ctx.walk(g,40.693,56.199,118.841,2.781,.127,0xb0a58f)
 ctx.walk(g,100.923,1.91,2.937,110.972,.144,0xb3a491)
 // Avoid taking the corner off the little north-south cut-through.
 ctx.walk(g,-23.861,15.591,9.969,6.507,.126,pavingLight)
 for(const x of [-92.812,-81.612,-68.516,-42.638])bed(ctx,g,x,13.558,8.721,1.57,0,x<-78?1:6,1.038)
 for(const [z,w,theme] of [[-21.864,6.876,4],[-5.124,5.691,2],[10.344,4.317,2]]){
    bed(ctx,g,-101.492,z,w,1.889,Q,theme,1.176)
 }
 for(const [x,z,w] of [[-6.338,55.865,10.927],[21.658,55.811,7.281],[50.337,55.832,10.856],[86.469,55.867,11.338]]){
   bed(ctx,g,x,z,w,1.489,0,6,1.08)
 }
 for(const z of [-40.557,-19.891,-4.183,18.977,35.844,48.809])
   bed(ctx,g,100.708,z,7.222,1.412,-Q,4,1.094)
 rack(ctx,g,-105.875,-27.221,14,Q,.69,.161)
 rack(ctx,g,-105.653,6.441,13,Q,.677,.164)
 rack(ctx,g,-21.34,35.372,11,Q,.658,.172)
 rack(ctx,g,-21.631,47.914,14,Q,.647,.171)
 rack(ctx,g,-90.174,25.033,13,0,.645,.171)
 rack(ctx,g,-58.911,25.143,15,0,.669,.17)
 rack(ctx,g,8.238,56.203,12,0,.701,.165)
 rack(ctx,g,69.398,56.241,11,0,.67,.152)
 t.pot(g,-102.581,-18.514,Q,.148)
 t.pot(g,-48.483,15.312,0,.161)
 t.pot(g,-20.42,29.544,Q,.149)
 t.bowl(g,-20.759,19.939,'rose',1.236,.16)
 t.bowl(g,-20.632,29.169,'salvia',1.212,.17)
 t.seat(g,-56.926,16.816,0,.165)
 t.seat(g,-79.163,16.623,0,.16)
 t.seat(g,-103.667,-3.849,Q,.158)
 t.seat(g,-19.871,16.109,Q,.154)
 t.pole(g,-106.233,-13.288,.147,1.173)
 t.pole(g,-98.774,15.95,.15,1.193)
 t.pole(g,-51.673,25.726,.168,1.102)
 t.pole(g,-21.558,16.728,.141,1.187)
 t.pole(g,-24.153,30.295,.155,1.051)
 t.pole(g,42.143,56.516,.144,1.018)
 t.pole(g,101.948,8.624,.153,1.018)
 // South of the workshop a narrow but deep strip of trees survives.
 trees(ctx,g,[[-105.287,-35.521,9.786,'plane',0,.813,.154],[-106.911,-6.696,8.172,'ginkgo',1,.927,.139],
   [-102.622,16.433,14.185,'scholar',1,1.173,.143],[-97.618,22.161,10.971,'ginkgo',0,1.062],
   [-47.071,21.492,9.821,'ginkgo',0,1.14],[-42.918,24.419,8.343,'scholar',1,1.086],
   [-24.922,43.134,8.512,'apple',0,.814,.149]])
 t.driftShrubs(g,-91.481,17.841,13.472,-.021,1.217,.056,2)
 t.driftShrubs(g,-68.326,19.973,15.262,.113,1.449,.058,1)
 t.flowering(g,-77.427,24.927,9.778,1.968,.062,2,1.112,1)
 tuft(ctx,g,-57.624,19.348,1.469,.131,2)
 tuft(ctx,g,-42.067,19.279,1.66,1.418,0)
 t.bank(g,[-93.877,16.817],[-52.876,16.912],.16,.064,2,.763)
 kerbstones(g,[-103.644,17.18],[-53.774,17.134],.189,.185)
 kerbstones(g,[-46.317,17.156],[-38.793,17.069],.185,.171)
 bed(ctx,g,-25.038,35.079,7.316,1.88,Q,1,1.157)
}
function wells(ctx,g){
 const t=ctx.garden
 // Each of the four wells has its own threshold and seat. The long
 // south court also has a walk along the projecting studio windows.
 for(const r of buildings[734].rings.slice(1)){
   paving(g,r,.145,pavingLight)
   ring(g,r,(w,i)=>ctx.clear(g,0,0,w,3.521,true,true))
 }
 ctx.clear(g,17.327,11.548,50.579,16.086,true,true)
 ctx.clear(g,62.451,9.718,25.812,23.661,true,true)
 ctx.clear(g,62.134,-23.73,16.513,30.803,true,true)
 ctx.clear(g,-23.814,-20.981,19.912,18.411,true,true)
 bed(ctx,g,-19.412,-27.755,7.048,2.918,0,4,1.361)
 bed(ctx,g,-21.31,-14.647,10.53,3.111,0,1,1.248)
 t.seat(g,-18.835,-24.851,0,.163)
 t.pole(g,-24.162,-13.682,.282,1.081)
 t.bowl(g,-15.958,-17.744,'coral',1.154,.157)
 bed(ctx,g,6.458,9.31,19.448,4.459,0,6,1.242)
 bed(ctx,g,33.416,9.046,10.76,3.352,0,0,1.37)
 t.flowering(g,9.783,10.511,7.421,1.631,.296,1,1.123,8)
 t.seat(g,1.438,12.411,0,.164)
 t.seat(g,4.612,12.375,0,.167)
 t.seat(g,32.486,11.811,0,.164)
 t.seat(g,37.164,11.781,0,.171)
 t.pole(g,20.818,6.862,.167,1.22)
 t.pole(g,-5.541,14.049,.161,1.067)
 t.pot(g,26.813,15.928,0,.167)
 t.bowl(g,21.932,17.78,'salvia',1.332,.166)
 t.bowl(g,27.848,17.641,'rose',1.215,.159)
 bed(ctx,g,54.841,14.069,9.568,7.31,.017,4,1.546)
 bed(ctx,g,65.774,1.253,8.481,3.673,.053,1,1.216)
 t.driftShrubs(g,53.572,16.169,5.117,.18,1.197,.313)
 t.seat(g,60.921,13.871,-Q,.163)
 t.seat(g,60.737,17.028,-Q,.16)
 t.seat(g,67.016,4.097,0,.171)
 t.pole(g,59.263,4.578,.153,1.108)
 t.pole(g,67.423,18.534,.154,1.094)
 bed(ctx,g,63.364,-14.994,7.281,3.414,Q,2,1.247)
 bed(ctx,g,63.667,-31.838,7.689,3.617,-Q,4,1.329)
 t.seat(g,60.984,-30.872,Q,.157)
 t.seat(g,60.678,-15.484,Q,.154)
 t.pole(g,67.714,-23.767,.163,1.09)
 t.pot(g,56.216,-29.089,-Q,.164)
 trees(ctx,g,[[-19.216,-27.803,10.788,'scholar',1,.984,.297],[-23.629,-14.542,8.072,'apple',0,.791,.298],
   [.671,9.038,12.831,'plane',1,1.137,.286],[10.751,8.974,9.277,'ginkgo',1,.948,.286],
   [36.669,9.189,13.783,'scholar',1,1.164,.291],[54.284,13.538,14.86,'plane',0,1.143,.292],
   [66.524,1.215,8.842,'apple',1,.696,.278],[63.731,-32.696,13.72,'ginkgo',0,1.071,.291],
   [63.562,-14.864,10.576,'scholar',1,1.034,.284]])
}
export function artCourt(ctx){
 const g=atelier(ctx,734,'734-court')
 northYard(ctx,g)
 aprons(ctx,g)
 wells(ctx,g)
 g.emit()
}
