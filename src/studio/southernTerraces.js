import {buildings,brick,blend,tint} from './southernKit.js'
import {step} from './southernLoggias.js'

// West-to-east. A secondary span contains its own stairs and shifts as a whole,
// including both cornices and the cap. The last number is the lift mask. A
// negative mask means a bright external head at every entrance of that row.
// Compare review/southernRefs/{center,east,south,southwest}Strips.jpg.
// roof accessory 1 = dark rectangular well, 2 = hatch, 3 = exposed stack.
// balcony 0 = shared pair, 1 = both wings, 2 = alternate singles, 3 = wide pair.
const center=[
  // River edge. West 13 is on the official campus map as apartment 13.
  [89,4,5,0xb88766,1,3],[87,4,5,0xb9916f,1,3],
  [90,3,4,0xb28c70,0,-1],[88,4,5,0xbb916f,1,3],
  [85,3,5,0xad7d62,0,3],[84,4,5,0xb78868,2,3,-1],
  [86,3,5,0xb78867,1,3],[83,3,5,0xb48668,0,3],
  [82,3,5,0xbc8967,0,3,-1],[81,3,5,0xbd876a,0,3,-1]
]
const south=[
  [116,4,5,0xb68e71,1,3,-1],[115,4,5,0xaf8068,0,3,-1],
  [113,4,5,0xc39a79,2,3],[114,4,5,0xbe9378,2,3],[117,4,5,0xb88d74,2,3],
  [125,5,5,0xb98462,0,3,-1,[3,47.057,-1.441]],
  [122,5,5,0xad7759,0,3,0,[3,47.193,-1.231]],
  [123,5,5,0xbd8963,0,3,-1],
  [127,4,5,0xb17c62,0,3,-1],[126,4,5,0xb78364,0,3],
  [124,3,5,0xc39773,2,3],
  [119,5,5,0xb68b6b,1,3,-1],[118,5,5,0xb07f60,1,3,-1],[120,5,5,0xb57c59,1,3,-1]
]
const east=[
  [139,2,6,0xb88c6b,1,3],[134,2,6,0xae7b60,1,3],
  [137,2,6,0xae795e,1,3,-1],[140,2,6,0xb68667,1,3,-1],[135,2,6,0xb78668,1,1,-1],
  [128,5,6,0xb88262,0,3,0,[2,31.433,1.224]],
  [129,5,6,0xbd8c68,0,3,0,[2,31.576,1.246]],
  [136,5,6,0xb18162,3,1,0,[3,41.327,-1.563]],
  [138,4,6,0xaf795b,3,1,-1],
  [130,5,6,0xb28463,0,2,0,[3,38.118,2.148]],
  [133,5,6,0xb78160,0,2,0,[3,38.211,2.059]],
  [131,6,6,0xaf8065,0,2,0,[3,40.237,.737]],
  [132,7,6,0xb68969,0,2,0,[3,38.883,1.009]]
]
const west=[
  [163,3,4,0xaf8369,0,-1],[103,2,4,0xbf9977,2,-2],
  [100,2,4,0xb8916f,2,-2],[102,2,4,0xc29d7c,2,-2],
  [105,3,6,0xb37e5c,0,3],[97,4,6,0xb78466,0,3,14,[1,17.046,1.455]],
  [99,4,6,0xad7c5e,0,3,-1],[98,4,6,0xc1926f,0,3,-1],
  [101,4,6,0xb38667,1,3,-1],[104,4,6,0xb58767,0,3,-1],
  [149,3,5,0xb18768,1,3,-1],[148,3,5,0xb48365,1,3],[146,3,5,0xb88967,1,3],
  [143,2,5,0xb88968,1,3],[142,2,5,0xafa084,1,3,-1],
  [144,2,5,0xbc8a6a,1,3],[141,2,5,0xb18468,1,3],
  [161,2,5,0xb08464,0,3],[162,2,5,0xb98968,1,3,-1],
  [151,6,6,0xbb815d,1,3,0,[2,27.165,-1.501]],
  [145,6,6,0xb07a5b,1,3,0,[2,27.894,-1.782]],
  [150,6,6,0xba8866,1,3,0,[2,27.147,-1.882]],
  [147,6,6,0xb08062,1,3,0,[2,27.332,-.876]],
  [186,6,6,0xba815d,1,3,0,[3,40.972,-.714]],
  [152,5,6,0xbc926e,0,3,0,[2,29.621,.964]]
]
function terrace([i,n,floors,wall,arrangement,top,lifts=0,shift=null],district){
   const b=buildings[i],age=top<0||i===114||i===113||i===117||i<90?1:2
   const base=top<0?.614:.513,H=base+floors*step
   const trim=blend(wall,0xf9eed9,age===1?.497:.623)
   const apron=blend(trim,0xece0cc,age===1?.374:.627)
   const plinth=tint(blend(wall,0xb6af9b,.681),.873)
   const cover=top<0?(top===-2?0x736f63:0x807363):[0x877e6c,0x80786a,0x857c72,0x747367,0x7b766d][i%5]
   const rise=top===-1?3.293:top===-2?2.784:top===2?2.241:top===1?1.562:1.159
   const ht=Number((H+rise+(top<0?.18:.056)).toFixed(2))
   const D=b.d-(shift?Math.abs(shift[2]):0)-(top<0?.496:1.267)-(i===138?1.46:0)
   const narrow=i===118||i===138,reach=narrow?1.937:i===84||i===119||i===115||i===123?3.134:3.813
   const spans=[{X:0,Z:0,W:b.w,D,n,j:0}]
   if(shift){
      const [m,w,dz]=shift
      spans.splice(0,1,{X:(w-b.w)*.5,Z:-dz*.5,W:w,D,n:m,j:0},{X:w*.5,Z:dz*.5,W:b.w-w,D,n:n-m,j:m})
   }
   return {...b,kind:brick,base,H,step,wall,floors,plinth,trim,apron,cover,n,arrangement,top,age,district,lifts,narrow,reach,spans,rise,ht}
}
export const districts={center:center.map(a=>terrace(a,'center')),east:east.map(a=>terrace(a,'east')),
   south:south.map(a=>terrace(a,'south')),west:west.map(a=>terrace(a,'west'))}
export const blockHeights=Object.fromEntries(Object.values(districts).flat().map(b=>[b.i,b.ht]))
