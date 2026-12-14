// A span is the height of the image plane in world metres. At a tilt of
// 30º one vertical screen metre covers two metres along the ground.
import atlas from './data/geo.json'
import {clamp} from './environment.js'
import {machine} from './device.js'
// Phones keep the old ceiling: their streaming catchment stops at 960 m and
// the full campus would not fit in memory.
const phone=typeof navigator!=='undefined'&&machine('',navigator).mobile
export const cameraRules=Object.freeze({
  start:-.412, increment:Math.PI/4, tilt:.524,
  // Desktops: the far limit frames the whole campus and its edge of the city (the first view).
  nearest:43.6, farWidth:phone?1420:2350, farHeight:phone?845:1300, padding:26
})
export const wrapAngle=a=>a-2*Math.PI*Math.round(a/(2*Math.PI))
export const bearing=a=>cameraRules.start+Math.round((a-cameraRules.start)/cameraRules.increment)*cameraRules.increment
export const spanLimit=()=>Math.max(cameraRules.nearest,Math.min(cameraRules.farHeight,cameraRules.farWidth*innerHeight/innerWidth))
export const spanHome=()=>50.4*clamp(1.1*innerHeight/innerWidth,1,2.7)
const cross=([x,z],[u,v],[a,b])=>(u-x)*(b-z)-(v-z)*(a-x)
const halfHull=points=>{
  const p=[]
  for(const q of points){
    while(p.length>1&&cross(p[p.length-2],p[p.length-1],q)<=0)p.pop()
    p.push(q)
  }
  return p.slice(0,-1)
}
const pts=atlas.boundary[0].concat([[1081,1134],[1081,996],[1152,374],[1251,-473],[1251,-944],[1034,-994],[-939,943],[-953,405],[-943,165],[-922,-711],[-454,1109]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])
const hull=halfHull(pts).concat(halfHull(pts.reverse()))
// Keep a single convex excursion envelope for all eight angles. Snapping
// the camera centre to a different rectangle each time it turns breaks
// orientation at the gates. Even a flight across campus stays inside.
export function constrain(v){
  v.tilt=cameraRules.tilt
  v.scale=clamp(v.scale,cameraRules.nearest,spanLimit())
  v.y=clamp(v.y,0,Math.max(3,Math.min(63,(840-v.scale)*.45)))
  let nearest=Infinity,dx,dz,inside=true
  for(let i=0;i<hull.length;i++){
    const [a,b]=hull[i],[c,d]=hull[(i+1)%hull.length]
    const x=c-a,z=d-b,u=v.x-a,w=v.z-b
    if(x*w-z*u<0)inside=false
    const f=clamp((x*u+z*w)/(x*x+z*z))
    const X=u-x*f,Z=w-z*f,s=X*X+Z*Z
    if(s<nearest){nearest=s;dx=X;dz=Z}
  }
  if(!inside&&nearest>cameraRules.padding**2){
    const r=1-cameraRules.padding/Math.sqrt(nearest)
    v.x-=dx*r;v.z-=dz*r
  }
  // The view can rotate while zooming. This ground-space circumradius
  // covers every intermediate angle, plus the height of the focal plane.
  const margin=2.2+v.y/Math.tan(v.tilt)+.5*v.scale*Math.hypot(innerWidth/innerHeight,1/Math.sin(v.tilt))
  v.x=clamp(v.x,-2046+margin,2216-margin)
  v.z=clamp(v.z,-2365+margin,2277-margin)
  return v
}
export function finish(v){
  v.angle=wrapAngle(bearing(v.angle))
  return constrain(v)
}
