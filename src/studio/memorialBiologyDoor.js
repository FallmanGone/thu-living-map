// 北门. Looking south from the little bridge, the carved stone piers
// sit over the road-facing entrance. In the opposite view the polygonal
// lecture bay projects over the garden, where no such pediment exists.
import {
 PI,Q,TAU,BOTH,row,list,tint,abs,cos,sin,level,close,middle,far,turn,orb,line,trim,
 studs,flights,dot,box,B,F,bead,area,face,reveal,rect,crest,candle,lamp,joinery,
 nameplate,elevation,plumbing,brick,steel,coal,buff,ivory,brown,STONE,IRON,WOOD
} from './memorialBrick.js'
import {framedLettering,tablet,cornerPad} from './memorialLab.js'
const warm=0xd2b696,stone=0xd7bea1,limestone=0xe3cba9,corn=0xc5a785,
      shadow=0xae9379,rose=0xb37656,earth=0xc57b55,wood=0x493b32,iron=0x726455

// Coiled ribs and segmented mouldings. Both the finial and medallion
// catch light on the smooth central surface and on the cut edge.
function carvedPier(g){
 const Y=2.047
 cornerPad(g,0,0,1.898,1.577,Y,1.531,corn)
 B(g,0,3.492,0,1.703,.446,1.446,stone,.023)
 B(g,0,3.938,-.034,1.509,5.188,1.336,stone,.035)
 B(g,0,9.05,-.07,1.516,.161,1.391,limestone,.023)
 B(g,0,9.171,-.08,1.302,.248,1.261,0xc2a181,.019)
 middle(g,()=>{
    for(const y of [2.593,3.277])F(g,0,y,.811,1.529,.026,0x997d61,STONE)
    for(const y of [4.558,5.62,6.737,7.624,8.761])F(g,0,y,.642,1.496,.019,0xb59b7f,STONE)
    for(const x of [-.349,0,.349]){
       F(g,x,4.018,.655,.153,3.121,0xa98b6f,STONE)
       g.cyl(x,4.063,.674,.059,.059,3.059,limestone,7,STONE)
       close(g,()=>row(19,.157,v=>line(g,x-.061,5.53+v,x+.054,5.641+v,.729,.036,.051,corn,STONE)))
    }
 })
 for(const [r,z,c] of [[.501,.681,shadow],[.443,.719,limestone],[.362,.782,0xd5b796]]){
   g.beam([0,8.268,z-.107],[0,8.268,z],r,c,13,STONE)
   dot(g,0,8.268,z+.009,r,c,13,STONE)
 }
 close(g,()=>row(8,TAU/8,a=>{
    const x=.259*cos(a),y=.259*sin(a)
    line(g,x*.43,8.268+y*.43,x,8.268+y,.809,.066,.049,limestone,STONE)
 }))
 B(g,0,5.134,.763,1.209,.861,.147,0xd1b888,.044,27)
 F(g,0,5.194,.846,1.092,.744,0x454844,IRON)
 middle(g,()=>{
    for(const y of [5.351,5.419,5.62])F(g,0,y,.863,y>5.5?.718:.871,.036,0xc8bca5,27)
    for(const s of BOTH)F(g,s*.42,5.759,.871,.081,.071,0xd3c4a6,27)
 })
 turn(g,0,9.338,-.029,[[0,.402],[.13,.401],[.201,.299],[.248,.284],[.324,.504],[.483,.604],[.607,.566],[.729,.424],[.802,0]],13,corn,STONE)
 middle(g,()=>{
    row(12,TAU/12,(a,j)=>{
       const u=cos(a),v=sin(a)
       g.beam([.409*u,9.654,.409*v-.029],[.549*u,9.827,.549*v-.029],.068,j%2?stone:limestone,5,STONE)
       g.beam([.549*u,9.827,.549*v-.029],[.339*u,10.106,.339*v-.029],.071,j%2?stone:limestone,5,STONE)
    })
 })
}
function stalk(g){
 B(g,0,.061,.059,1.254,1.927,.186,0xc4a484,.021)
 close(g,()=>trim(g,0,.105,.163,1.166,1.787,.056,0xb49376,.054))
 F(g,0,.177,.152,.91,1.688,0xc8aa89,STONE)
 for(const s of BOTH)line(g,0,.34,s*.317,.513,.202,.094,.053,limestone)
 for(let i=1;i<5;i++){
    const y=.251+i*.307
    for(const s of BOTH)line(g,0,y,s*(.432+.019*i),y+.236,.215,.107,.082,limestone)
 }
 bead(g,0,.216,.214,.099,1.611,.076,stone,STONE)
}
function door(ctx,g){
 const opening=rect(0,3.11,2.312,3.644)
 face(g,rect(0,3.076,4.828,4.485),[opening],0,0xc09c79,STONE)
 trim(g,0,3.147,.019,2.798,3.928,.11,0xb28b66,.079)
 trim(g,0,3.112,.068,2.462,3.688,.132,0xd4b898,.071)
 reveal(g,opening,.051,.246,0x98745c,STONE)
 B(g,0,3.125,-.24,2.318,3.622,.221,wood,.021,WOOD)
 joinery(g,0,3.156,-.084,2.269,3.532,wood,0,2)
 close(g,()=>{
    for(const s of BOTH){
      const X=s*.508
      for(const a of BOTH)F(g,X+.203*a,3.51,.003,.343,.473,0x524e40,7)
      line(g,s*.122,4.878,s*.474,4.348,.102,.057,.053,0xc5b9ae,IRON)
      F(g,s*.363,3.328,.019,.049,2.336,0x422f24,WOOD)
    }
 })
 for(const s of BOTH){
    const x=s*3.157
    g.stock.place(g,'bio-carving',carvedPier,x,1e-3,1.278)
    B(g,s*2.688,2.776,.328,1.237,5.62,.898,corn,.047)
    candle(ctx,g,s*2.003,5.828,.084,.747)
    // The sprung, two-step shoulders below the inscribed lintel.
    B(g,s*2.151,7.181,1.223,.912,.806,1.195,warm,.087)
    g.beam([2.023*s,7.396,1.563],[2.023*s,7.396,1.901],.223,limestone,9,STONE)
    middle(g,()=>dot(g,2.023*s,7.396,1.94,.089,corn,9,STONE))
 }
 B(g,0,7.545,.837,4.981,1.357,2.043,warm,.055)
 B(g,0,8.834,.833,5.186,.179,2.233,limestone,.032)
 framedLettering(g,'生物學館',0,8.159,1.786,4.679,1.116,stone,0x403534)
 lamp(ctx,g,0,6.916,1.309,.593)
}
function steps(g,bed){
 // A flight across the entire bay turns into a shorter, narrower one
 // directly under the lintel. The pots sit on the broad top landing.
 B(g,0,.057,1.623,13.422,1.948,3.844,shadow,.058)
 B(g,0,1.924,1.619,13.499,.182,3.939,stone,.047)
 flights(g,0,3.547,13.592,.155,2.115,11,3.193,0xc1b3a0)
 B(g,0,2.064,.398,4.752,1.077,1.133,0xb7a793,.029)
 flights(g,0,.906,4.133,2.108,3.154,6,1.999,0xbdb2a6,.289)
 for(const s of BOTH){
    const x=5.434*s
    bed.bowl(g,x,2.463,s<0?'rose':'coral',1.421,2.118)
    B(g,s*6.571,2.111,.772,.773,.252,1.411,stone,.062)
    close(g,()=>row(2,1.126,u=>g.flat(s*4.404+u,2.114,2.853,.017,1.429,0x917860,0,STONE)))
 }
 g.threshold(0,1.016,2.317,2.051,0,3.589)
}
export function bioDoor(ctx,g,bed){
 // The shoulder windows continue upwards through the projecting stone
 // lintel band into the high central attic. Scales derived from the doors.
 const sides=[]
 for(const s of BOTH){
    for(const y of [4.063,8.162,12.326])sides.push([4.689*s,y,1.023,2.429])
    g.frame(4.698*s,0,0,()=>{
       const bays=sides.slice(-3).map(([,y,w,h])=>[0,y,w,h])
       elevation(g,3.329,3.69,7.512,earth,bays.slice(0,2),[],{wood,sill:stone,strip:0})
       elevation(g,3.329,11.172,4.719,stone,bays.slice(2),[],{wood,sill:stone,kind:STONE,strip:0})
       for(const y of [6.514,10.672]){
          bead(g,0,y,.076,1.263,1.591,.139,stone)
          B(g,0,y+.268,.109,1.023,.938,.107,warm,.013)
          middle(g,()=>trim(g,0,y+.281,.214,1.039,.927,.091,tint(stone,1.059),.065))
       }
       box(g,0,.029,-.018,3.301,3.799,.389,shadow)
       B(g,0,3.723,.128,3.394,.184,.522,lightStone,.019)
       B(g,0,15.768,-.168,3.144,.157,.723,lightStone,.025)
       B(g,1.012*s,11.088,.043,1.146,5.018,.717,stone,.028)
       B(g,1.018*s,15.994,.089,1.197,.215,.801,limestone,.029)
       B(g,-1.488*s,10.974,.132,.759,5.277,.727,stone,.031)
       B(g,-1.488*s,16.19,-.239,.901,1.067,1.482,stone,.032)
       B(g,-1.483*s,17.158,-.164,.98,.181,1.439,limestone,.021)
    })
 }
 for(const s of BOTH){
    g.frame(s*6.34,-.309,-s*Q,()=>{
       box(g,0,10.888,-.281,.703,5.081,.586,stone)
       B(g,0,15.893,-.157,.729,.183,.723,lightStone,.023)
    })
    box(g,s*5.647,11.26,-.937,1.342,4.559,2.101,corn)
 }
 // Three tablets like ears of grain stop just short of the crest.
 const slots=[]
 row(3,1.347,x=>{
    slots.push([x,8.926,1.181,1.663])
    slots.push([x,12.34,1.181,2.481])
    g.stock.place(g,'bio-stalk',stalk,x,15.264,.054)
    B(g,x,10.664,.117,1.213,1.365,.272,stone,.018)
    B(g,x,10.927,.281,.982,.716,.094,warm,.018)
 })
 elevation(g,6.266,7.369,3.913,earth,slots.filter(a=>a[1]<11),[],{wood,sill:stone,strip:0,opening:0})
 elevation(g,6.274,11.047,6.351,stone,slots.filter(a=>a[1]>11),[],{wood,sill:stone,strip:0,kind:STONE})
 for(const s of BOTH){
    B(g,s*2.281,8.469,.148,.473,8.882,.468,stone,.031)
    B(g,s*.686,8.947,.093,.128,8.311,.368,corn,.024)
 }
 B(g,0,17.312,-.348,6.476,.183,1.152,limestone,.026)
 B(g,0,17.411,-.471,3.868,.224,1.236,stone,.028)
 door(ctx,g)
 steps(g,bed)
}
const lightStone=0xe1c9aa
