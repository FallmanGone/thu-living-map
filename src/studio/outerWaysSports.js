import {CatmullRomCurve3,Vector3} from 'three'
import ways from '../data/outerWays.json'
import {repeatProp} from './outerWaysProps.js'
import {pair,piece,sections,girder,smooth} from './railKit.js'

const white=0xe8e4d6,rope=0xc8c7b4,tube=0x5f7474,iron=0x384946
const red=0xcc522f,orange=0xe2a44c,ash=0x474e52,grass=0x70984e
const tau=Math.PI*2

// A narrow ribbon is enough to suggest a cord on the outside of a net.
function thread(g,from,to,delta,col=rope){
 const next=p=>[p[0]+delta[0],p[1]+delta[1],p[2]+delta[2]]
 g.quad(from,to,next(to),next(from),col,'metal')
}

function courts(ctx){
 const prop=(key,lod,draw)=>{
   const sites=(ways.sports[key]||[]).map(([x,z,a,s])=>[x,z,a,s,.052])
   repeatProp(ctx,'court/'+key,sites,lod,draw)
 }
 prop('goal',431,g=>{
   for(const s of pair){
     const x=3.66*s
     g.cyl(x,0,0,.069,.068,2.47,white,6,'metal')
     girder(g,[x,2.43,.014],[x,2.33,.761],.063,.068,white)
     girder(g,[x,2.33,.761],[x,.036,1.652],.058,.056,white)
     g.box(x,0,.816,.087,.069,1.652,white,0,'metal')
   }
   g.beam([-3.71,2.441,0],[3.71,2.441,0],.072,white,6,'metal')
   g.box(0,.017,1.652,7.409,.067,.062,white,0,'metal')
 })
 prop('goal',139,g=>{
   for(let i=0;i<=26;i++){
     const x=i*7.32/26-3.66
     thread(g,[x,2.44,0],[x,2.33,.761],[.018,0,0])
     thread(g,[x,2.33,.761],[x,.05,1.652],[.018,0,0])
   }
   for(let i=0;i<10;i++){
     const y=2.324-.238*i,z=.761+.092*i
     thread(g,[-3.66,y,z],[3.66,y,z],[0,.017,0])
     for(const s of pair)thread(g,[s*3.66,y,0],[s*3.66,y,z],[0,.017,0])
   }
 })
 prop('hoop',388,g=>{
   g.box(0,0,.548,.301,2.84,.318,tube,0,'metal')
   girder(g,[0,2.697,.548],[0,3.31,-1.131],.214,.193,tube)
   g.box(0,2.9,-1.164,1.818,1.066,.112,white,0,'metal')
   g.box(0,2.931,-1.223,1.714,.962,.023,0x7d999d,0,'glass')
 })
 prop('hoop',156,g=>{
   for(const s of pair){
     const x=.289*s
     thread(g,[x,3.047,-1.239],[x,3.522,-1.239],[.044,0,0],white)
     thread(g,[-.29,3.279+s*.215,-1.24],[.331,3.279+s*.215,-1.24],[0,.043,0],white)
   }
   g.box(0,3.018,-1.286,.188,.08,.19,red,0,'metal')
   const rim=(j,r,y)=>[Math.cos(j*tau/12)*r,y,-1.575+Math.sin(j*tau/12)*r]
   for(let i=0;i<12;i++){
     g.quad(rim(i,.247,3.05),rim(i+1,.247,3.05),rim(i+1,.209,3.05),rim(i,.209,3.05),red,'metal')
     if(i%2)thread(g,rim(i,.22,3.04),rim(i+1,.144,2.696),[.016,0,.014],white)
   }
 })
 prop('net',326,g=>{
   for(const s of pair){
     const x=5.963*s
     g.cyl(x,0,0,.07,.063,1.109,iron,6,'metal')
     g.cyl(x,.005,0,.165,.143,.097,tube,6,'metal')
     girder(g,[x,1.054,0],[0,.905,0],.062,.064,white)
   }
 })
 prop('net',157,g=>{
   for(let i=-27;i<=27;i++){
     const x=i*.215
     thread(g,[x,.066,0],[x,.901+Math.abs(x)*.026,0],[.022,0,0],iron)
   }
   for(const s of pair)for(let i=0;i<6;i++){
     thread(g,[0,.141*i+.059,0],[s*5.963,.141*i+.084+i*.022,0],[0,.019,0],iron)
   }
 })
 prop('bench',218,g=>{
   for(const s of pair)g.box(s*1.031,0,0,.174,.417,.382,0x9c9a8a,0,'stone')
   for(let i=-1;i<=1;i++)g.box(0,.417,.176*i,2.687,.085,.157,0x976e4d,0,'plank')
 })
}

// The rollers and banking are part of the asphalt cross section. Adjacent
// sections use the same local tangent, including the seam of a closed lap.
function circuit(g,knots,hw,rollers){
 const loop=new CatmullRomCurve3(knots.map(([x,z])=>new Vector3(x,0,z)),true)
 const steps=rollers*13,points=loop.getSpacedPoints(steps).map(p=>[p.x,p.z,0])
 const path=sections([points[steps-1],...points,points[1]]).slice(1,-1)
 for(let i=0;i<=steps;i++){
   const p=path[i],a=path[(i+steps-1)%steps],b=path[(i+1)%steps]
   const turn=Math.tanh((a.c*b.s-a.s*b.c)*3.18)
   const bank=smooth(.19,.95,Math.abs(turn))
   p.fall=turn*(.44+.267*bank)
   p.y=.153+(.5-.5*Math.cos(tau*i/13))*(.664-.381*bank)+.322*bank
 }
 const point=(p,u,offset)=>{
   const y=offset===null?.049:p.y+offset+Math.max(0,Math.sign(u)*p.fall)*u*u
   return [p.x+p.c*u*hw,y,p.z+p.s*u*hw]
 }
 for(let i=1;i<path.length;i++){
   const a=path[i-1],b=path[i]
   const face=(l,h,r,H,col,kind)=>g.quad(point(a,l,h),point(b,l,h),point(b,r,H),point(a,r,H),col,kind)
   for(const s of pair){
     face(0,0,s*.771,0,ash,'asphalt')
     face(s*.771,0,s*.859,0,orange,'paint')
     face(s*.859,0,s,0,ash,'asphalt')
     face(s,0,s*1.082,.044,grass,'court')
     face(s*1.082,.044,s*1.464,null,grass,'grass')
   }
   if(i%39===1)g.detail(()=>{
     for(const s of pair){
       g.quad(point(a,s*.471,.023),point(b,0,.023),point(b,s*.122,.023),point(a,s*.582,.023),orange,'paint')
     }
   })
 }
}

function pump(g){
 const boundary=[[-11.98,-25.84],[-11.39,26.72],[-7.88,29.97],[8.41,29.94],
                 [11.79,27.78],[11.98,-26.89],[9.76,-29.97],[-6.39,-29.97]]
 g.cap([boundary],.048,0x76a254,'court')
 g.box(-15.67,.006,-23.85,11.04,.055,3.987,0xb5a790,0,'paving')
 circuit(g,[[-8.1,-16],[-7.81,-22],[-4.67,-25.89],[.02,-27.14],[5.11,-25.56],
    [8.2,-22],[8.51,-15],[7.06,-8],[8.51,-2],[7.67,7],[8.42,15],[7.94,21],
    [5.61,24.66],[.19,27.09],[-4.19,26.03],[-7.61,22.94],[-8.38,17.25],[-7.09,10],
    [-8.52,3],[-7.25,-4]],1.472,19)
 circuit(g,[[-2.91,-14.44],[-2.26,-19.4],[0,-21.11],[2.92,-18.11],[3.03,-12],
    [1.78,-6],[3.15,.27],[2.61,7.7],[3.21,16],[1.64,20.26],[-.86,20.43],
    [-3.12,17.12],[-3.19,10],[-1.84,4],[-3.32,-4]],1.151,14)
 g.detail(()=>{
   // A break next to the west service path acts as the entrance.
   const fence=[[-11.12,-21.96],[-10.86,26.29],[-7.61,29.18],[8.07,29.24],
          [11.06,27.23],[11.18,-26.64],[9.19,-29.26],[-5.99,-29.26],[-10.54,-25.74]]
   for(let i=1;i<fence.length;i++){
     const a=fence[i-1],b=fence[i]
     const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.973)
     girder(g,[a[0],1.071,a[1]],[b[0],1.071,b[1]],.083,.092,orange)
     girder(g,[a[0],.261,a[1]],[b[0],.261,b[1]],.127,.384,0xcb9750)
     for(let j=0;j<n;j++){
       g.cyl(a[0]+(b[0]-a[0])*j/n,.027,a[1]+(b[1]-a[1])*j/n,.046,.043,1.074,orange,5,'metal')
     }
   }
   g.frame(-10.88,-23.854,Math.PI*.5,()=>{
     for(const s of pair)g.box(s*1.922,0,0,.167,3.327,.154,orange,0,'metal')
     g.box(0,2.591,0,4.229,.777,.234,orange,0,'metal')
     g.sign('UPARK',0,2.981,.123,2.71,.686,ash)
   })
 })
}

export function sports(ctx){
 courts(ctx)
 piece(ctx,'upark',{x:1066.82,z:1243.79,a:-.02724,i:103},pump)
}
