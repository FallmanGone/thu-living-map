// The east and west walks bend outwards from the great lawn. Let the
// canopy rise around four small glades and sink towards the crossings.
// Only the measured stems pass here. The individually drawn specimen
// trees on the square, in the sculpture garden and on the axis are fixed.
import {distance2} from './grove.js'
import plan from '../data/geo.json'
const {sin,cos,sqrt,min,max,hypot,abs}=Math
const windows=[
   [653,235.1,11.8,8.4,.48],[636.8,269.5,15.3,10.9,.61],[685.8,259.4,11.2,13.6,.93],
   [611.3,256.2,8.1,9.8,-.09],[659.8,263.3,7.5,7.7,.28],
   [439.1,231.9,11.6,9.1,-.06],[462.7,254.1,9.8,7.1,-.38],[473.4,279.4,8.7,12.6,.71],
   [466.9,222.6,8.3,11.2,.52]
].map(([u,v,w,d,a])=>[u,v,1/w,1/d,cos(a),sin(a)])
const specimens=[
   [667.2,235.15,17.71,0],[701.35,261.3,18.51,1],[647.1,281.7,17.4,1],
   [637.35,250.9,15.46,0],[672.2,242.35,10.6,0],[623.1,283.55,12.3,1],
   [655.75,236.35,12.4,0]
]
const project=new Map(specimens.map(([x,z,h,variant])=>[x+z*2048,{kind:'cedar',variant,h}]))
const walks=[326,327,328,329,339,342,343].map(j=>plan.roads[j][0])
const clamp=x=>min(1,max(0,x))
function lane(x,z){
 let dd=1e4
 for(const route of walks)for(let j=1;j<route.length;j++)dd=min(dd,distance2(x,z,route[j-1],route[j]))
 return sqrt(dd)
}
export function slopes(x,z,h,kind,variant,a){
 const point={x,z,h,kind,variant,a}
 if(x<390||x>717||z<195||z>311||x>510&&x<576)return point
 const keep=project.get(x+z*2048)
 if(keep)return Object.assign(point,keep)
 let r=1.6
 for(const [u,v,w,d,c,s] of windows){
    const A=x-u,B=z-v
    if(abs(A)>28||abs(B)>28)continue
    r=min(r,hypot((A*c+B*s)*w,(B*c-A*s)*d))
 }
 const walk=lane(x,z)
 const seed=a/6.283185
 const edge=clamp((r-.413-.167*seed)*1.02)
 const level=clamp(.647+.223*sin(x*.188+z*.073)+.245*cos(z*.201-x*.091))
 if(r<.55+.25*seed||walk<2.393&&seed>.55)return null
 let sprout=clamp((walk-2.2)/4.86)
 const factor=.421+.414*edge+.184*level+.164*(seed-.39)
 const sway=(.632+.423*sprout)*factor
 point.h=max(2.81,h*sway)
 if(walk<3.8||edge<.25){
    point.kind=seed>.56?'apple':seed>.26?'ginkgo':'cypress'
    point.variant=0
 }else if(kind==='cypress'&&h>10&&seed>.65&&sprout>.93){
    point.kind='cedar';point.h=min(16.13,h*1.079)
    point.variant=0
 }else if(level<.356&&h<6.71&&seed>.236){
    point.kind=seed>.59?'apple':'scholar';point.variant=0
 }else if((kind==='cypress'||kind==='apple')&&level>.76&&h>=8.349&&seed<.618){
    point.kind='ginkgo';point.variant=0
 }
 return point
}
