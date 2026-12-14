// The east-axis ensemble. Keep every measured orientation; the apparent
// "mirror" wings differ in plan by as much as one whole bay.
import {shop,block,line,level,orb,turn,crest} from './gateKit.js'
import {tint,blend,vertex,indices} from './auditorium.js'
import {random} from '../geometry.js'
import buildings from '../data/buildings.json'
import layout from '../data/geo.json'
export {block,line,level,orb,turn,crest,tint,blend,vertex,indices,buildings,layout,random}
export const {abs,sin,cos,atan2,max,min,sqrt,floor,round,ceil,hypot,PI}=Math
export const Q=PI*.5,TAU=PI*2,duo=[-1,1]
export const row=(n,p,fn,x=0)=>{for(let i=0;i<n;i++)fn(x+(i-(n-1)*.5)*p,i)}
export const clamp=(v,l=0,h=1)=>min(h,max(l,v))
export const mix=(a,b,t)=>a+(b-a)*t
export const vary=(g,c,scale=.053)=>tint(c,1+(2*g.rand()-1)*scale)
export const zero={x:0,z:0,a:0,i:1645}
export const main=buildings[645]
export const dais=3.843
export const plaza={x:544.98,z:208.10,a:-.03546,i:4158}
export const c={
   honey:0xe2c5a8,sand:0xdcc8af,flax:0xf0dabc,ochre:0xb59983,
   biscuit:0xe7d0b2,linen:0xf4e5cf,china:0xfff9ec,bone:0xded5c2,clay:0xcbb8a4,
   slate:0x79777b,grout:0x807369,quartz:0xaba394,shadow:0x464144,
   onyx:0x363847,steel:0x6c787d,iron:0x4c5356,zinc:0xa1a5a4,brass:0xc5975d,
   graphite:0x484c4f,plum:0x574273,open:0x4d6065,dark:0x313846,
   pane:0x729096,blue:0x729ba9,blue2:0x5e8594,gold:0xffda83
}
export const k={metal:3,glass:4,timber:5,glow:6,shade:7,stone:8,roof:9,wall:10,
  grass:11,paving:13,road:14,walk:15,mark:18,lamp:19,bronze:27,leaf:28}
export function world(x,z,b=main){
 const C=cos(b.a),S=sin(b.a)
 return [b.x+C*x-S*z,b.z+C*z+S*x]
}
export function local(x,z,b=main){
 const C=cos(b.a),S=sin(b.a)
 return [(x-b.x)*C+(z-b.z)*S,(z-b.z)*C-(x-b.x)*S]
}
export function from(g,x,z){
 return [g.x+g.c*x-g.s*z,g.z+g.c*z+g.s*x]
}
export function lamp(ctx,g,x,y,z,power,cold=0){
 const [u,v]=from(g,x,z)
 ctx.lights.push([u,y,v,power,cold])
}
export function tree(ctx,site,x,z,kind,h,a=0,variant=0,y=0){
 const [u,v]=world(x,z,site)
 ctx.trees.push({x:u,z:v,h,kind,variant,a:a+site.a,y})
}
export function bench(ctx,site=main,part='shell',motion=146,ground='solid'){
 const params={signs:ctx.signs,movingRange:motion,add:(geo,type,dist,_,__,sites)=>{
    const custom=ctx.coat?.(part,type)||null
    const m=ctx.add(geo,type,dist,custom,null,sites)
    geo.userData.forum=part
    return m
 }}
 return shop(params,site,ground)
}
export function siteList(){
 const units=new Map()
 function repeat(key,f,g,x,y,z,angle=0,scale=1){
   if(!units.has(key))units.set(key,{f,sites:[]})
   const [a,b]=from(g,x,z)
   units.get(key).sites.push([a,b,g.a+angle,scale,y])
 }
 function finish(ctx){
   for(const [key,{f,sites}] of units){
     const g=bench(ctx,zero,key,108)
     f(g,ctx)
     g.emit(sites)
   }
 }
 return {repeat,finish}
}
// A cut through the elevation. Do not leave the underside face in a dark
// crack behind the course, where it would flicker on a moving camera.
export function skin(g,x,y,z,w,h,dye,kind=k.wall){
 const X=w*.5
 g.quad([x-X,y,z],[x+X,y,z],[x+X,y+h,z],[x-X,y+h,z],dye,kind)
}
export function top(g,x,y,z,w,d,dye,kind=k.stone){
 const X=w*.5,Z=d*.5
 g.quad([x-X,y,z+Z],[x+X,y,z+Z],[x+X,y,z-Z],[x-X,y,z-Z],dye,kind)
}
export function slab(g,x,y,z,w,h,d,dye,kind=k.stone){
 // Omit bottom. The front, two returns and the reveal of each step meet
 // independently; this 5-face stone can be used at the edge of a roof.
 const X=w*.5,Z=d*.5
 top(g,x,y+h,z,w,d,dye,kind)
 for(const s of duo){
    g.quad([x-X*s,y,z+Z*s],[x+X*s,y,z+Z*s],[x+X*s,y+h,z+Z*s],[x-X*s,y+h,z+Z*s],dye,kind)
    g.quad([x+X*s,y,z+Z*s],[x+X*s,y,z-Z*s],[x+X*s,y+h,z-Z*s],[x+X*s,y+h,z+Z*s],dye,kind)
 }
}
export function bead(g,x,y,z,w,h,d,dye,kind=k.stone){
 // Four long sides of a nickel strip. Ends are covered by the stiles.
 const X=w*.5,Z=d*.5
 top(g,x,y+h,z,w,d,dye,kind)
 skin(g,x,y,z+Z,w,h,dye,kind)
 for(const s of duo)g.quad([x+X*s,y,z+Z*s],[x+X*s,y,z-Z*s],[x+X*s,y+h,z-Z*s],[x+X*s,y+h,z+Z*s],dye,kind)
}
export function post(g,x,y,z,w,h,d,dye,kind=k.wall){
 const X=w*.5,Z=d*.5
 for(const s of duo){
    g.quad([x-X*s,y,z+Z*s],[x+X*s,y,z+Z*s],[x+X*s,y+h,z+Z*s],[x-X*s,y+h,z+Z*s],dye,kind)
    g.quad([x+X*s,y,z+Z*s],[x+X*s,y,z-Z*s],[x+X*s,y+h,z-Z*s],[x+X*s,y+h,z+Z*s],dye,kind)
 }
}
export function perimeter(g,x,z,w,d,fn){
 for(const s of duo){
   g.frame(x,z+s*d/2,s<0?PI:0,()=>fn(w,s,true))
   g.frame(x+s*w/2,z,-s*Q,()=>fn(d,s,false))
 }
}
export function rail(g,x1,y1,z1,x2,y2,z2,m,casing,rad=.038,count=3,u=.795){
 g.beam([x1,y1+u,z1],[x2,y2+u,z2],rad,casing,6,m)
 g.beam([x1,y1+.223,z1],[x2,y2+.223,z2],rad*.669,casing,5,m)
 for(let i=0;i<=count;i++){
   const t=i/count,x=mix(x1,x2,t),y=mix(y1,y2,t),z=mix(z1,z2,t)
   g.cyl(x,y,z,rad*.948,rad*.918,u,casing,5,m)
 }
}
export function ellipse(g,x,y,z,w,h,dye,kind=3,n=18){
 for(let i=0;i<n;i++){
   const p=j=>[x+w*cos(j*TAU/n),y+h*sin(j*TAU/n),z]
   g.tri([x,y,z],p(i),p(i+1),dye,kind)
 }
}
