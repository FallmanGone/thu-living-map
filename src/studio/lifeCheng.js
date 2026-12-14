// Cheng Yu Tung Medical Building. Its entry is cut across the SE
// corner. The opening photograph shows the fourth storey stepping back
// behind the sunshades on the right and the little glazed gable below.
import {
 Q,PI,BOTH,k,lab,row,round,area,ring,port,bead,slab,box,top,post,skin,segment,M,L,roof,
 ribbon,steps,foyer,sideDoor,rails,downlight,title,plantRoom,towers,cowls,trunkMain,
 condensers,lane,square,margin,bed,parking,trees,iron,steel,trim,chalk
} from './lifeKit.js'
import {laboratory,blank,slit,parapetLine,crest,medTrim,medicalBrick} from './lifeMedicalFaces.js'

const H=15.102,red=0xbd7453,amber=0xbf7b56,flint=0xafa69b,blue=0x5c7f91
const floor=[
  [-36.98,-21.29],[-36.98,21.31],[27.18,21.31],[36.98,7.82],
  [36.71,-9.5],[15.68,-10.39],[15.7,-21.31]]
const side=[floor[3],floor[4],floor[5],[15.68,7.82]]
const upper=[floor[0],floor[1],floor[2],floor[3],[15.68,7.82],floor[6]]
const corner=(g,callback)=>port(g,floor[2],floor[3],callback)
function porch(ctx,g){
 const w=5.738,h=3.681,y=.592,Z=3.791
 steps(g,0,-.847,8.219,y,3,.388,5.094,.138,flint)
 foyer(ctx,g,0,y,.019,6.679,2.995,4,medTrim,blue,0x633f58)
 for(const s of BOTH){
    const X=s*(w*.5-.244)
    for(const d of [.39,Z-.353]){
      post(g,X,y,d,.511,h-y,.565,red,k.brick)
      M(g,()=>bead(g,X,y+.029,d,.547,.175,.646,0x978779))
    }
    const A=[s*w*.5,3.933,-.012],B=[s*w*.5,3.933,Z-.057]
    const C=[0,5.219,Z-.057],D=[0,5.219,-.012]
    g.quad(A,B,C,D,0x58828c,k.glass)
    g.tri(B,C,[0,3.929,Z-.057],0x53757c,k.glass)
    segment(g,B,C,.153,iron,k.metal)
    segment(g,A,B,.129,trim,k.metal)
    M(g,()=>{
       row(3,1.031,u=>segment(g,[s*w*.5,3.987,1.836+u],[0,5.277,1.836+u],.077,trim,k.metal))
       g.beam([s*1.378,4.01,Z-.006],[s*1.378,4.541,Z-.006],.047,iron,4,k.metal)
    })
    box(g,X,3.416,Z*.5,.537,.558,Z,amber,k.brick)
    downlight(ctx,g,s*1.96,3.381,2.973,.42,.139)
 }
 box(g,0,3.352,Z-.257,w,.616,.539,red,k.brick)
 bead(g,0,3.943,Z-.257,w+.094,.117,.636,0xd2c4ab)
 for(const s of BOTH)slab(g,s*(w*.5-.229),3.369,Z-.219,.456,.579,.492,0xdccfb6)
 title(g,'郑裕彤医学楼',0,3.655,Z+.022,4.224,.489,0xf7ce87)
 segment(g,[0,5.216,-.04],[0,5.226,Z+.038],.161,medTrim,k.metal)
 // Bronze dedication tablet, paired rails and separate water channels.
 slab(g,3.89,1.716,.085,.666,.743,.139,0xc6954c,k.gold)
 L(g,()=>row(5,.084,u=>skin(g,3.887,2.09+u,.163,.421,.031,0xac7540,k.gold)))
 for(const s of BOTH){
    rails(g,s*3.817,y,.017,s*3.817,y,4.179,3,steel,.796,.041,2)
    rails(g,s*3.817,y,4.179,s*3.817,.148,5.426,1,steel,.796,.041,2)
    top(g,s*4.427,.176,3.286,.298,4.607,0x746d62,k.metal)
 }
}
function entrance(ctx,g,w){
 const W=6.397,stile=(w-W)*.5
 // Stone triangular inset is part of the curtain wall above the glass
 // porch. The strip windows on either side are only one sash wide.
 for(const s of BOTH)g.frame(s*(W+stile)*.5,0,0,()=>{
   slit(g,stile,H,4,s>0?.588:.469,s*.067)
   for(const y of [1.051,4.458,8.071,11.588])skin(g,0,y,.045,stile,.261,0xb76749,k.brick)
 })
 g.facade(0,3.524,-.313,W,H-3.524,3,3,medTrim,0,
    {kind:'wall',style:'curtain',glass:blue,trim:medTrim,ww:.991,wh:.969})
 for(const X of [-W*.5,W*.5])post(g,X,.153,-.151,.199,H-.154,.316,medTrim,k.metal)
 for(const x of [-2.19,-1.543,1.543,2.19])post(g,x,3.492,-.264,.083,H-3.492,.122,medTrim,k.metal)
 for(const y of [3.736,7.367,8.199,11.346,12.036])bead(g,0,y,-.219,W,.093,.169,medTrim,k.metal)
 for(const s of BOTH){
   const X=s*2.67
   post(g,X,4.801,-.181,.578,2.403,.248,red,k.brick)
   bead(g,X,7.426,-.177,.612,.701,.236,red,k.brick)
   segment(g,[s*1.536,8.224,-.082],[0,8.873,-.086],.119,trim,k.metal)
 }
 g.tri([-1.512,8.216,-.103],[1.512,8.216,-.103],[0,8.881,-.103],chalk,k.stone)
 bead(g,0,7.426,-.168,3.113,.701,.242,red,k.brick)
 M(g,()=>{
    row(7,W/8,u=>skin(g,u,3.693,-.246,.043,H-3.729,trim,k.metal))
    row(3,.168,u=>skin(g,0,11.794+u,-.11,W,.047,medTrim,k.metal))
 })
 parapetLine(g,w,H)
 porch(ctx,g)
}
function wall(ctx,g,w,i){
 if(i===2)return entrance(ctx,g,w)
 if(i===3){
   const side=2.936
   g.frame(-(w-side)*.5,0,0,()=>slit(g,side,crest,3,.323))
   g.frame(side*.5,0,0,()=>laboratory(g,w-side,5,{louvres:true,c:red,jamb:.391}))
   parapetLine(g,w)
 }else if(i===4){
   laboratory(g,w,6,{c:amber,jamb:.591})
   parapetLine(g,w)
 }else if(i===1){
   const end=5.44,W=w-end*2
   g.frame(-(w-end)*.5,0,0,()=>blank(g,end,1.017,H,red))
   g.frame((w-end)*.5,0,0,()=>slit(g,end,H,4,.694))
   laboratory(g,W,15,{H,floors:4,c:red,light:blue,depth:.319,jamb:.618})
   parapetLine(g,w,H)
 }else if(i===0||i===6){
   const d=w/3
   row(3,d,u=>{
      g.frame(u-1.702,0,0,()=>laboratory(g,d-3.404,i===0?3:4,
        {H,floors:4,c:medicalBrick,face:false,jamb:.587}))
      g.frame(u+(d-3.404)*.5,0,0,()=>slit(g,3.404,H,4,.473))
   })
   parapetLine(g,w,H)
 }else{
   laboratory(g,w,3,{H,floors:4,c:red})
   parapetLine(g,w,H)
 }
}
function plant(ctx,g){
 const y=H+.067
 roof(g,upper,y,0x999186)
 roof(g,side,crest+.067,0x948c7e)
 for(const [a,b] of [[floor[3],[15.68,7.82]],[[15.68,7.82],floor[5]]])port(g,a,b,w=>{
   // The upper wall closes the low equipment terrace.
   skin(g,0,crest+.009,0,w,H-crest,0xaa694e,k.brick)
   ribbon(g,0,crest+.606,.037,w-.561,2.281,Math.round(w/2.673),{glass:blue,division:.709})
   parapetLine(g,w,H)
 })
 plantRoom(g,-25.431,y+.039,-7.552,12.081,17.853,2.451,5,0,0xa98a76)
 plantRoom(g,5.461,y+.056,-15.938,12.947,6.691,2.215,4,0,0xb29480)
 plantRoom(g,21.619,y+.029,13.978,7.637,6.422,2.362,3,0,0xb4886a)
 // The service gallery in the aerial photograph fills the centre of the
 // roof, with two combs of extraction stacks between parallel headers.
 towers(ctx,g,-5.914,y+.011,4.239,6,2,0,1.028)
 towers(ctx,g,-5.826,y+.021,-11.26,6,2,0,.885)
 for(const X of [-16.807,4.577]){
    trunkMain(g,[[X,-17.746],[X,-4.682],[X+2.936,-4.682],[X+2.936,9.695],[X-8.653,9.695]],y,.984,.794)
 }
 for(const z of [-5.547,-2.691]){
    trunkMain(g,[[-15.214,z],[9.529,z],[9.529,z+5.144]],y,.711,.683)
 }
 trunkMain(g,[[-32.149,16.651],[-32.149,4.386],[-22.114,4.386],[-22.114,10.708],[-26.886,10.708]],y,.877,.566)
 trunkMain(g,[[14.286,4.117],[12.504,4.117],[12.504,16.781],[-18.617,16.781]],y,.852,.604)
 cowls(ctx,g,-8.245,y+.033,13.306,10,0,1.264,1.707)
 cowls(ctx,g,-33.545,y+.054,-8.276,6,Q,1.224,2.157)
 condensers(ctx,g,-8.83,y+.067,-17.129,8)
 condensers(ctx,g,-20.302,y+.064,13.745,5,Q,.897)
 condensers(ctx,g,11.822,y+.071,-4.337,7,Q)
 for(const x of [18.719,31.611])condensers(ctx,g,x,crest+.173,-.526,8,Q,.952)
 towers(ctx,g,25.392,crest+.113,-3.73,3,2,0,.877)
 trunkMain(g,[[19.921,5.623],[27.841,5.623],[27.841,1.582]],crest+.117)
 cowls(ctx,g,23.911,crest+.141,2.698,3,0,.917)
}
function links(ctx,g){
 // A short glazed connection spans the break between the two south
 // wings. The strip below stays open to the adjacent service walk.
 const x=-6.911,z=-24.268,w=7.801,d=6.452
 for(const s of BOTH)g.frame(x+s*w*.5,z,-s*Q,()=>{
   ribbon(g,0,4.224,0,d,6.813,4,{rows:2,glass:0x4f6e72,casework:medTrim,division:.723})
   for(const y of [3.918,7.091,10.831])bead(g,0,y,.086,d,.413,.441,red,k.brick)
 })
 top(g,x,3.956,z,w,d,flint)
 slab(g,x,11.188,z,w+.377,.36,d,0xac9d89)
 roof(g,area(x,z,w,d-.307),11.562,0x98907e)
 downlight(ctx,g,x,3.935,z,.364)
 // The narrow return at the east end joins the third floor of the
 // earlier building and leaves a step in the parapet.
 slab(g,29.414,.014,-11.105,10.018,11.316,3.338,red,k.brick)
 slab(g,29.414,11.326,-11.105,10.073,.476,3.426,flint)
}
function yard(ctx,g){
 corner(g,()=>{
   square(ctx,g,0,9.917,17.642,20.137,.129,0xb8aa93,0,1.951)
   square(ctx,g,0,12.052,7.846,14.917,.151,0xbcb09d,0,1.536)
   for(const s of BOTH){
      top(g,s*3.68,.177,12.167,.117,14.749,0x897d6e)
      bed(ctx,g,s*6.143,3.379,4.861,2.446,Q,s<0?2:1,.961,.384,.122)
      ctx.garden.pole(g,s*5.687,7.897,.144)
   }
   ctx.garden.stops(g,0,16.423,5,0,1.693,.158)
 })
 square(ctx,g,42.862,8.457,11.661,37.26,.121,0xb3a793)
 square(ctx,g,40.389,25.867,15.891,14.85,.126,0xb6a998)
 square(ctx,g,3.439,24.446,78.182,6.107,.132,0xb1a692)
 lane(ctx,g,[46.532,26.162],[58.161,24.627],5.881,.148,0xb3a894,1.623)
 lane(ctx,g,[-42.202,24.568],[-28.177,24.248],4.428,.138)
 sideDoor(ctx,g,-18.332,21.316,3.62)
 sideDoor(ctx,g,-36.958,-1.781,3.729,Q)
 square(ctx,g,-39.403,-1.816,5.71,5.387,.152)
 square(ctx,g,-39.048,2.593,3.988,43.802,.105)
 parking(ctx,g,42.967,-2.671,18,Q,{y:.151,space:.621})
 parking(ctx,g,4.419,23.378,20,0,{y:.153})
 margin(ctx,g,15.747,23.107,7.698,2.137,0,.816,3)
 margin(ctx,g,-7.683,23.084,8.492,2.254,0,.838,1)
 margin(ctx,g,46.819,-.928,13.941,2.572,Q,1.037,2)
 margin(ctx,g,21.271,29.742,9.467,3.197,0,.834,2)
 ctx.garden.seat(g,42.172,8.757,0,.157)
 ctx.garden.pot(g,-14.969,25.213,PI,.153)
 ctx.garden.pole(g,-22.137,23.94,.156)
 trees(ctx,g,[[13.725,30.283,10.236,'ginkgo',1,.691],[25.56,29.622,7.824,'apple',0],
   [-5.398,31.753,11.578,'scholar',2,1.071],[45.651,35.824,12.117,'ginkgo',1,1.047],
   [53.738,6.419,12.832,'ginkgo',2,.846],[53.717,15.38,8.799,'apple',1,.864],
   [47.174,-3.875,10.734,'plane',1,.841],[33.904,36.225,9.432,'apple',0,.877]])
}
export function cheng(ctx){
 const g=lab(ctx,382),terrace=lab(ctx,382,'roof'),site=lab(ctx,382,'paving')
 ring(g,floor,(w,i)=>wall(ctx,g,w,i))
 links(ctx,g)
 g.emit()
 plant(ctx,terrace)
 terrace.emit()
 yard(ctx,site)
 site.emit()
}
