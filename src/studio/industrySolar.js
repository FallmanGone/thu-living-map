// The chemical engineering department places its solar demonstration
// building east of the automobile institute. Two separate rows of panels
// leave a central aisle and a small clear area at the north-east corner.
import {
 k,PI,Q,TAU,BOTH,M,L,row,area,ring,skin,top,bead,post,slab,box,
 bays,roof,roofHatch,title,entrance,foyer,air,segment,square,
 flagsLane,gutter,kerbstones,cos,sin
} from './techKit.js'
import {margin,parking} from './techGround.js'
import {stopped} from './residencesCars.js'
import {facility,roofline,rainwater,ivory,smoke} from './industryKit.js'

const h=7.428,aluminium=0xb2b6b0,iron=0x4d5957,wall=0xd3d2c9,
  tile=0xc1c1b7,slate=0x5d797f,blue=0x608697,frame=0x778380
const w=31.84,d=12.756
function panel(g){
 const u=1.473,v=1.956
 const p=(x,z,dy=0)=>[x,.996-.328*z+dy,z]
 const pane=(l,r,b,t,up,c,kind=k.metal)=>g.quad(p(l,t,up),p(r,t,up),p(r,b,up),p(l,b,up),c,kind)
 pane(-u,u,-v,v,0,aluminium)
 pane(-u+.056,u-.056,-v+.082,v-.082,.019,0x567686,k.dark)
 for(const s of BOTH){
    g.quad(p(-u,v*s),p(u,v*s),p(u,v*s,-.097),p(-u,v*s,-.097),aluminium,k.metal)
    g.quad(p(u*s,-v),p(u*s,v),p(u*s,v,-.097),p(u*s,-v,-.097),iron,k.metal)
    const a=1.167*s
    post(g,a,.04,-1.599,.107,1.464,.131,frame,k.metal)
    post(g,a,.04,1.627,.107,.393,.131,frame,k.metal)
    M(g,()=>{
       g.beam([a,.06,-1.616],[a,.851,.061],.044,aluminium,4,k.metal)
       for(const z of [-1.599,1.627])slab(g,a,0,z,.37,.096,.372,tile)
       pane(s*.489-.031,s*.489+.035,-v+.039,v-.039,.028,aluminium)
    })
 }
 pane(-u,u,-.048,.049,.038,aluminium)
 M(g,()=>{
   row(3,.977,x=>pane(x-.081,x+.078,-v+.068,v-.068,.043,0x65838d,k.dark))
   for(const s of BOTH)pane(-u+.036,u-.036,s*.98-.014,s*.98+.014,.046,0x97a49e)
 })
 L(g,()=>row(8,.328,x=>pane(x-.009,x+.009,-v+.039,v-.039,.05,0x9caeaf)))
}
function collectors(ctx,g){
 roof(g,area(0,0,w,d),h,0x7e7f74)
 for(const [x,z,n] of [[-7.929,-3.772,5],[6.418,-3.772,4],[-7.929,3.744,5],[7.929,3.744,5]]){
    row(n,2.983,u=>ctx.stock.put('industry-pv',panel,g,x+u,h,z))
 }
 roofHatch(g,13.869,h,-3.987,2.113,3.151,1.116,wall,aluminium)
 M(g,()=>{
   for(const z of [-1.428,1.401])bead(g,0,h+.009,z,w-.888,.151,.112,frame,k.metal)
   row(7,1.456,u=>top(g,-.031,h+.018,u,.518,1.313,0xafa89b,k.stone))
   for(const x of [-14.479,14.479])slab(g,x,h,0,.813,.294,.743,aluminium,k.metal)
 })
}
function laboratory(ctx,g){
 const glass={metal:frame,glass:smoke,kind:k.brick,c:wall,seam:0,wh:.513,ww:.612,
      grain:.019,depth:.222,horizontal:true,base:0}
 ring(g,area(0,0,w,d),(W,i)=>{
    if(i===0){
       const D=4.383,l=(W-D)*.5
       for(const s of BOTH)bays(g,l,.033,h-.032,2,4,{...glass,x:s*(l+D)*.5})
       entrance(ctx,g,0,.088,D,3.494,{metal:iron,glass:slate,doorCount:2,depth:2.019,
          wing:.385,risers:2,blade:tile,base:.157})
       bays(g,D,3.521,h-3.516,1,1,{...glass,ww:.487,wh:.577})
       bead(g,0,3.424,2.287,4.036,.575,.148,0x56706e,k.metal)
       title(g,'化学工程实验楼',0,3.68,2.376,3.377,.381,ivory)
       for(const s of BOTH){
          rainwater(g,s*9.039,h,.196)
          air(ctx,g,s*11.244,3.763,.088)
       }
    }else if(i===1){
       const D=2.943,l=(W-D)*.5
       for(const s of BOTH)bays(g,l,.03,3.664,1,2,{...glass,x:s*(l+D)*.5})
       foyer(ctx,g,0,.148,0,D,3.548,2,iron,smoke)
       box(g,0,3.529,.581,D+.346,.201,1.456,aluminium)
       bays(g,W,3.693,h-3.689,1,4,glass)
       rainwater(g,5.736,h,.176)
    }else if(i===2){
       bays(g,W,.017,h-.014,2,9,glass)
       for(const s of BOTH){
          rainwater(g,s*8.824,h,.168)
          air(ctx,g,s*6.416,3.381,.037)
       }
    }else{
       // The pale tile return behind the photographed display boards.
       const core=4.383
       skin(g,(core-W)*.5,0,0,core,h+.016,tile,k.brick)
       bays(g,W-core,.029,h-.012,2,2,{...glass,x:core*.5,ww:.557})
       rainwater(g,-1.913,h,.188)
    }
    roofline(g,W,h,tile,{up:.378,edge:aluminium,drop:.214})
    if(i!==0&&i!==1)bead(g,0,.012,.022,W,.511,.178,0x9c8e80)
    M(g,()=>{
       if(i!==0)bead(g,0,h*.5-.081,.017,W,.152,.134,0xb6b5ae,k.metal)
       skin(g,0,h-.362,.022,W,.068,0x959790)
    })
 })
 collectors(ctx,g)
}
function exhibit(g,x){
 // A framed information panel, reduced to bands and thumbnail blocks.
 g.frame(x,0,0,()=>{
    slab(g,0,.949,0,2.402,1.237,.178,frame,k.metal)
    skin(g,0,1.031,.103,2.262,1.071,0xe3e4da,k.metal)
    M(g,()=>{
       skin(g,0,1.91,.113,2.253,.096,0x61708b,k.metal)
       for(const s of BOTH){
          skin(g,.916*s,2.027,.118,.361,.061,0x7194a3,k.metal)
          skin(g,.568*s,1.136,.122,.524,.297,s>0?slate:blue,k.metal)
          row(5,.056,v=>skin(g,.569*s,1.688+v,.129,.943,.024,frame,k.metal))
          row(4,.063,v=>skin(g,.918*s,1.306+v,.126,.183,.031,slate,k.metal))
       }
       for(const z of [1.163,1.456])skin(g,0,z,.113,.417,.205,0x919790,k.metal)
    })
 })
}
function display(ctx,g){
 const t=ctx.garden
 g.frame(-15.92,0,Q,()=>{
    square(ctx,g,0,2.087,14.516,4.287,.149,0xb7ab98,0,1.196)
    // The circular tree well, board with a shallow cover and pale
    // cabinet come from the university photograph of the project.
    const x=-1.452,z=1.684
    g.cyl(x,.147,z,1.145,1.139,.709,0x9b5940,24,k.brick)
    g.cyl(x,.851,z,.998,1.003,.034,0x6c5644,22,k.stone)
    t.grove(g,x,z,'cedar',9.82,0,.844)
    M(g,()=>row(5,.127,y=>{
       for(let j=0;j<22;j++){
          const point=i=>[x+1.144*cos(TAU*i/22),y+.503,z+1.144*sin(TAU*i/22)]
          segment(g,point(j),point(j+1),.024,0xb69172,k.stone)
       }
    }))
    g.frame(-1.632,2.941,0,()=>{
       box(g,0,2.467,.063,5.381,.092,.682,0x98a6a2,k.metal)
       row(3,2.487,u=>{
          slab(g,u,.157,0,.177,2.338,.176,aluminium,k.metal)
          slab(g,u,.148,0,.286,.126,.269,0x8a8d82,k.metal)
       })
       for(const s of BOTH)exhibit(g,s*1.244)
    })
    g.frame(2.462,1.667,0,()=>{
       slab(g,0,.133,0,2.479,.298,1.654,0x929287)
       slab(g,0,.399,0,2.304,2.248,1.413,0xb8c8c7,k.metal)
       slab(g,0,2.623,0,2.465,.114,1.566,0xd1d5cd,k.metal)
       for(const s of BOTH){
          skin(g,s*.553,.548,.712,1.049,1.884,0xc4d3cf,k.metal)
          skin(g,s*.135,1.239,.723,.057,.194,iron,k.metal)
          M(g,()=>row(4,.082,v=>skin(g,s*.554,.848+v,.744,.626,.036,frame,k.metal)))
       }
    })
    // Yellow curb stripe along the display, kept on the walkway.
    for(const v of [3.319,4.025])top(g,-.171,.174,v,10.778,.084,0xd9ac52,k.paint)
    for(const u of [-5.559,5.218])top(g,u,.173,3.676,.103,.752,0xd9ac52,k.paint)
    t.grove(g,5.225,1.694,'cedar',9.613,1,.159)
    t.cycle(g,4.061,2.448,.885,.167,2)
    t.cycle(g,4.835,2.422,.941,.165,0)
    t.cycle(g,5.619,2.506,.978,.169,3)
 })
}
function court(ctx,g){
 const t=ctx.garden
 square(ctx,g,1.113,8.478,37.767,4.391,.122,0xb7ab98)
 flagsLane(ctx,g,.025,8.496,6.063,4.404,0,.156,0xc5b9a6)
 gutter(g,0,9.757,6,0,.176)
 margin(ctx,g,-9.233,8.599,10.553,2.388,0,1.057,0,{rocks:false})
 margin(ctx,g,8.863,8.131,9.558,2.414,0,1.023,5,{fence:true,rocks:false})
 t.bowl(g,-2.922,7.664,'rose',.891,.158)
 t.bowl(g,2.939,7.636,'rose',.918,.162)
 display(ctx,g)
 square(ctx,g,19.843,-1.698,8.561,23.529,.131,0xada795,0,2.781)
 kerbstones(g,[23.944,-13.355],[23.944,9.437],.178,.184,0xb1a89c)
 square(ctx,g,1.949,-7.976,40.661,3.367,.121,0xbab19f)
 parking(ctx,g,8.525,-8.129,11,PI,{space:.635,miss:.317})
 t.driftShrubs(g,25.851,-3.979,15.326,Q,1.159,.023,2)
 t.pole(g,23.527,-7.933,.16,.956)
 // A marked charging place beside the side entrance.
 g.frame(20.743,4.246,0,()=>{
    for(const u of [-1.318,1.318])top(g,u,.158,0,.111,5.316,0xe7dac0,k.paint)
    top(g,0,.161,-2.617,2.702,.109,0xe7dac0,k.paint)
    slab(g,0,.137,-3.176,.719,1.591,.407,0xc0ccc5,k.metal)
    skin(g,0,1.069,-2.964,.527,.433,0x497076,k.dark)
    bead(g,0,1.651,-3.177,.755,.153,.442,0x69977e,k.metal)
    stopped({parts:{repeat:ctx.stock.put}},g,0,.061,Q,.994,0,.156)
 })
}
export function chemical(ctx){
 const g=facility(ctx,669)
 laboratory(ctx,g)
 court(ctx,g)
 g.emit()
}
