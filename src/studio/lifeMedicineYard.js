// The diagonal walk is cut across a paved rectangle. The glass
// pyramids sit in alternating squares, on both sides of that diagonal.
import {
 Q,PI,BOTH,row,k,lab,slab,top,skin,bead,segment,vary,tint,M,L,margin,square,parking,trees,
 lane,bed,rails,lamp,alum,lime,steel,trim
} from './lifeKit.js'
import {portX,portZ,pivot} from './lifeRotunda.js'
const grout=0x928570,curb=0xc1b8a7,path=0xb4aa97
function pyramid(g){
 const r=1.293,h=1.543,base=.572
 slab(g,0,.003,0,2.331,.491,2.331,0xb7a994,k.stone)
 slab(g,0,.464,0,2.584,.131,2.584,0x675f52,k.metal)
 for(let j=0;j<4;j++)g.frame(0,0,j*Q,()=>{
   const A=[-r,base,r],B=[r,base,r],T=[0,h,0]
   g.tri(A,B,T,j%2?0x6e9899:0x708e83,k.glass)
   segment(g,A,T,.103,0x54605a,k.metal)
   M(g,()=>{
      segment(g,[0,base,r],T,.046,0x9caca5,k.metal)
      bead(g,0,base+.007,r,2.605,.067,.077,alum,k.metal)
      L(g,()=>row(2,1.421,u=>skin(g,u,.102,1.174,.037,.316,0x887666,k.stone)))
   })
 })
 g.cyl(0,h-.064,0,.14,.12,.096,0xb8b5a9,6,k.metal)
}
function grass(ctx,g,x,z,d,i,j){
 const W=d-.537,H=.275
 const c=vary(g,0x8b9f54,.081)
 slab(g,x,.106,z,W,H-.107,W,curb)
 const mode=g.layer
 g.layer='ground'
 top(g,x,H,z,W-.248,W-.248,c,k.grass)
 g.layer=mode
 if(i%2===0&&j%2===0){
   ctx.stock.put('atrium-glass',pyramid,g,x,H-.013,z)
   for(const s of BOTH)M(g,()=>top(g,x,H+.011,z+s*(W*.5-.107),W,.169,lime))
   if(i===2||j===2)lamp(ctx,g,x,H+.712,z,.098,1)
 }else if(i+j===7||i+j===4){
   ctx.garden.trail(g,x,z-.764,W*.704,.024,H+.018,'daisy',.489)
 }
 M(g,()=>{
   for(const a of [0,Q])g.frame(x,z,a,()=>{
     for(const s of BOTH){
       top(g,0,H+.009,s*(W*.5-.059),W,.142,tint(curb,1.087))
       top(g,.013,H+.017,s*(W*.5-.068),.034,.142,grout)
     }
   })
 })
}
function plaza(ctx,g){
 square(ctx,g,22.431,25.934,45.967,53.477,.122,path)
 square(ctx,g,46.362,26.057,4.843,53.219,.128,0xa99f8e)
 ctx.clear(g,23.921,26.621,48.719,53.21,true,true)
 const pitch=4.903
 for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(Math.abs(j-i)>1)
    grass(ctx,g,9.204+i*pitch,9.688+j*pitch,pitch,i,j)
 g.frame(portX,portZ,pivot,()=>{
    const n=19,d=2.621,L=n*d
    top(g,0,.153,3.7+L*.5,7.349,L,0xa19483,k.stone)
    M(g,()=>{
       row(n*2-1,d*.5,v=>top(g,0,.159,3.7+L*.5+v,7.33,.043,0x7e7364))
       row(9,.803,u=>top(g,u,.161,3.7+L*.5,.033,L,0x8f826f))
    })
    for(const s of BOTH){
       top(g,3.522*s,.166,3.7+L*.5,.212,L,curb)
       top(g,1.388*s,.167,3.7+L*.5,.175,L,0xd2c5a9)
       M(g,()=>top(g,1.524*s,.166,3.7+L*.5,.061,L,0x877869))
    }
    row(n,d,v=>top(g,0,.173,3.7+L*.5+v,7.33,.119,0xc5b698))
 })
 // A paved aisle at each side, leading to the street and passage.
 for(const z of [6.381,43.051])lane(ctx,g,[.071,z],[50.316,z],2.551,.136,0xbdb19f)
 for(const x of [5.768,42.183])lane(ctx,g,[x,.264],[x,43.313],2.487,.131,0xb5ab99)
 parking(ctx,g,19.193,2.147,24,0,{y:.149,space:.708})
 parking(ctx,g,31.561,2.187,9,0,{y:.148,space:.685})
 parking(ctx,g,2.127,21.393,29,Q,{y:.158,space:.704})
 // Trench covers at the door. Keep the middle clear even at night.
 for(const s of BOTH)g.frame(portX,portZ,pivot,()=>{
   bed(ctx,g,s*6.583,3.656,3.591,1.473,Q,2,.748,.348,.123)
   const D=3.336*s
   top(g,D,.189,7.211,.414,2.802,0x6d655a,k.metal)
   L(g,()=>row(19,.139,u=>top(g,D,.198,7.211+u,.387,.037,alum,k.metal)))
 })
 for(const [x,z,a] of [[10.153,47.526,PI],[18.237,47.526,PI],[46.367,12.148,Q],[46.382,26.832,Q]]){
    ctx.garden.seat(g,x,z,a,.138)
    ctx.garden.pole(g,x+1.346,z+1.246,.132,.981)
 }
 ctx.garden.pot(g,37.644,4.371,0,.137)
 for(const z of [9.644,23.414,37.182]){
   for(const x of [44.102])M(g,()=>{
      slab(g,x,.131,z,.138,3.281,.109,steel,k.metal)
      for(const s of BOTH)slab(g,x+s*.126,2.786,z,.094,.627,.166,lime,k.lamp)
   })
   lamp(ctx,g,44.102,3.166,z,.267)
 }
 for(const x of [11.141,22.096,32.291]){
    margin(ctx,g,x,49.974,8.76,3.125,PI,.776,2,{fence:true,y:.319})
 }
 for(const [x,z,n,a] of [[46.817,47.925,4,Q],[46.611,34.438,5,Q],[35.241,45.561,5,0]])
    ctx.garden.stops(g,x,z,n,a,1.717,.143)
}
function courts(ctx,g){
 // Two recesses between the laboratory wings. Paved service strips
 // surround the four narrow planted rectangles in each recess.
 for(const [Z,d] of [[-62.626,18.934],[-26.983,19.532]]){
   square(ctx,g,26.852,Z,42.359,d,.117,0xb6a999)
   square(ctx,g,27.456,Z,44.406,3.139,.135,0xc6baa4,0,1.767)
   ctx.clear(g,27.352,Z,43.619,d,true,true)
   for(const s of BOTH){
      for(const X of [16.498,31.185]){
         const v=Z+4.88*s
         margin(ctx,g,X,v,12.581,4.963,0,.801,s<0?5:2,{y:.223,trim:.177,rocks:false})
         if(X<22||s>0)trees(ctx,g,[[X-3.033,v,8.283+(s>0?1.503:0),s>0?'ginkgo':'apple',0,.612,.22]])
      }
      ctx.garden.pole(g,24.022,Z+3.086*s,.139)
      ctx.garden.seat(g,23.93,Z+5.963*s,s>0?-Q:Q,.131)
   }
   parking(ctx,g,41.632,Z-5.433,7,Q,{y:.141,space:.66})
   ctx.garden.pot(g,42.262,Z+4.713,0,.142)
 }
 // The projecting end windows sit on a low granite ledge.
 for(const [x,z] of [[38.929,-79.271],[39.214,-45.117],[41.446,-8.771]]){
   square(ctx,g,x+2.697,z,6.332,15.882,.128,0xb5a48f)
   slab(g,x+1.723,.071,z,3.803,.19,10.389,0x978f80)
   slab(g,x+1.724,.26,z,3.899,.061,10.578,curb)
   for(const s of BOTH){
      margin(ctx,g,x+1.593,z+5.742*s,4.433,2.337,0,.803,3,{trim:.116,rocks:false,y:.349})
      rails(g,x+3.621,.292,z+s*1.207,x+3.621,.287,z+s*4.891,3,0x6d7270,.746,.034,1)
   }
   for(const s of BOTH)trees(ctx,g,[[46.384,z+s*5.763,10.472,'ginkgo',s>0?1:0,.857]])
 }
 for(const z of [-88.631,-57.273,-31.788,-1.437,15.933,33.618,48.594,68.151])
    trees(ctx,g,[[54.481,z,13.863+.614*g.rand(),'ginkgo',1,.63]])
 margin(ctx,g,47.092,-74.72,12.317,1.71,Q,.891,2)
 margin(ctx,g,46.511,-35.141,12.756,1.929,Q,.821,0)
}
function service(ctx,g){
 square(ctx,g,-46.641,-43.472,9.316,87.525,.121,0xb0a493)
 for(const z of [-29.287,-60.373]){
    square(ctx,g,-48.391,z,11.88,5.461,.138,0xb8ad98)
    ctx.garden.stops(g,-48.819,z+3.36,4,0,1.693,.153)
 }
 for(const z of [-77.442,-46.723,-12.572]){
   margin(ctx,g,-49.712,z,13.615,3.387,Q,1.184,0)
   parking(ctx,g,-44.853,z,14,Q)
   trees(ctx,g,[[-49.66,z-3.16,10.173,'scholar',1,.581],[-49.668,z+4.072,9.15,'ginkgo',0,.786]])
 }
 for(const X of [-30.218,-1.452,26.382]){
    margin(ctx,g,X,-90.641,20.483,4.634,PI,1.124,4)
    trees(ctx,g,[[X-4.337,-90.65,11.638,'scholar',0,.941],[X+4.681,-90.712,11.184,'plane',1,.913]])
 }
 square(ctx,g,-33.469,14.234,6.488,6.336,.162,0xb2a38b)
 square(ctx,g,-7.629,43.468,15.791,10.137,.151,0x998c78,0,1.657)
 lane(ctx,g,[-36.083,42.954],[1.312,42.961],3.94,.164,0xb6aa99)
 for(const s of BOTH){
    const Z=43.154+s*5.281
    margin(ctx,g,-21.351,Z,11.47,3.629,0,.871,1)
    ctx.garden.seat(g,-21.416,43.159+s*2.317,s>0?PI:0,.116)
 }
 trees(ctx,g,[[-30.128,37.458,10.723,'scholar',1,1.213],[-31.986,50.792,9.867,'apple',2,1.041],
   [-40.737,22.887,14.741,'plane',1,.897],[-39.057,8.671,14.341,'plane',0,1.041],
   [-32.14,64.12,10.668,'ginkgo',1,.941]])
 square(ctx,g,47.169,67.896,4.172,33.244,.116,0xb6a891)
 // Narrow planted ramp along the two buildings' common boundary.
 square(ctx,g,-4.731,73.267,63.819,5.821,.118,0xb4a894)
 for(const X of [-21.813,3.856]){
   bed(ctx,g,X,71.814,17.517,1.818,0,5,.867)
   ctx.garden.pole(g,X+9.679,72.272,.124)
 }
}
export function medicineYard(ctx){
 const a=lab(ctx,375,'plaza'),b=lab(ctx,375,'gardens')
 plaza(ctx,a)
 a.emit()
 courts(ctx,b)
 service(ctx,b)
 b.emit()
}
